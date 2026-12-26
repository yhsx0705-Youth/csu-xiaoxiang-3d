(()=>{var gp=0,ff=1,xp=2;var df=1,tu=2,Fr=3,jr=0,Wn=1,Sn=2,ss=0,ao=1,os=2,pf=3,mf=4,yp=5,Is=100,vp=101,_p=102,bp=103,Mp=104,Sp=200,wp=201,Tp=202,Ap=203,Ac=204,Ec=205,Ep=206,Cp=207,Rp=208,Ip=209,Pp=210,Lp=211,Dp=212,Up=213,kp=214,nu=0,iu=1,ru=2,lo=3,su=4,ou=5,au=6,lu=7,vl=0,Np=1,Fp=2,as=0,Bp=1,Op=2,zp=3,cu=4,Vp=5,Gp=6,Hp=7,Qh="attached",Wp="detached",gf=300,xo=301,yo=302,uu=303,hu=304,_l=306,Cc=1e3,Rs=1001,Rc=1002,Bi=1003,Xp=1004;var bl=1005;var Hi=1006,fu=1007;var Ns=1008;var wr=1009,xf=1010,yf=1011,da=1012,du=1013,Fs=1014,sr=1015,Bs=1016,pu=1017,mu=1018,pa=1020,vf=35902,_f=1021,bf=1022,Ii=1023,aa=1026,ma=1027,gu=1028,xu=1029,Mf=1030,yu=1031;var vu=1033,Ml=33776,Sl=33777,wl=33778,Tl=33779,_u=35840,bu=35841,Mu=35842,Su=35843,wu=36196,Tu=37492,Au=37496,Eu=37808,Cu=37809,Ru=37810,Iu=37811,Pu=37812,Lu=37813,Du=37814,Uu=37815,ku=37816,Nu=37817,Fu=37818,Bu=37819,Ou=37820,zu=37821,Al=36492,Vu=36494,Gu=36495,Sf=36283,Hu=36284,Wu=36285,Xu=36286;var Ka=2300,Ic=2301,Tc=2302,ef=2400,tf=2401,nf=2402;var qp=3200,$p=3201;var El=0,Yp=1,ls="",Mn="srgb",Qr="srgb-linear",Ja="linear",an="srgb";var oo=7680;var rf=519,Zp=512,Kp=513,Jp=514,wf=515,jp=516,Qp=517,e0=518,t0=519,sf=35044,ga=35048;var Tf="300 es",br=2e3,ja=2001;var es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nd=1234567,qa=Math.PI/180,co=180/Math.PI;function vo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[n&255]+pi[n>>8&255]+pi[n>>16&255]+pi[n>>24&255]+"-"+pi[e&255]+pi[e>>8&255]+"-"+pi[e>>16&15|64]+pi[e>>24&255]+"-"+pi[t&63|128]+pi[t>>8&255]+"-"+pi[t>>16&255]+pi[t>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function Af(n,e){return(n%e+e)%e}function I1(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function P1(n,e,t){return n!==e?(t-n)/(e-n):0}function $a(n,e,t){return(1-t)*n+t*e}function L1(n,e,t,i){return $a(n,e,1-Math.exp(-t*i))}function D1(n,e=1){return e-Math.abs(Af(n,e*2)-e)}function U1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function k1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function N1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function F1(n,e){return n+Math.random()*(e-n)}function B1(n){return n*(.5-Math.random())}function O1(n){n!==void 0&&(Nd=n);let e=Nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function z1(n){return n*qa}function V1(n){return n*co}function G1(n){return(n&n-1)===0&&n!==0}function H1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function W1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function X1(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),p=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function sa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ai(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pn={DEG2RAD:qa,RAD2DEG:co,generateUUID:vo,clamp:Vt,euclideanModulo:Af,mapLinear:I1,inverseLerp:P1,lerp:$a,damp:L1,pingpong:D1,smoothstep:U1,smootherstep:k1,randInt:N1,randFloat:F1,randFloatSpread:B1,seededRandom:O1,degToRad:z1,radToDeg:V1,isPowerOfTwo:G1,ceilPowerOfTwo:H1,floorPowerOfTwo:W1,setQuaternionFromProperEuler:X1,normalize:Ai,denormalize:sa},pt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],p=s[o+0],f=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(u!==y||c!==p||l!==f||h!==g){let d=1-a,m=c*p+l*f+h*g+u*y,S=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let M=Math.sqrt(w),v=Math.atan2(M,m*S);d=Math.sin(d*v)/M,a=Math.sin(a*v)/M}let x=a*S;if(c=c*d+p*x,l=l*d+f*x,h=h*d+g*x,u=u*d+y*x,d===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],p=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*f-l*p,e[t+1]=c*g+h*p+l*u-a*f,e[t+2]=l*g+h*f+a*p-c*u,e[t+3]=h*g-a*u-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),p=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u+p*f*g;break;case"YZX":this._x=p*h*u+l*f*g,this._y=l*f*u+p*h*g,this._z=l*h*g-p*f*u,this._w=l*h*u-p*f*g;break;case"XZY":this._x=p*h*u-l*f*g,this._y=l*f*u-p*h*g,this._z=l*h*g+p*f*u,this._w=l*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],p=i+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new q,Fd=new Bn,Ct=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],p=i[2],f=i[5],g=i[8],y=r[0],d=r[3],m=r[6],S=r[1],w=r[4],x=r[7],M=r[2],v=r[5],E=r[8];return s[0]=o*y+a*S+c*M,s[3]=o*d+a*w+c*v,s[6]=o*m+a*x+c*E,s[1]=l*y+h*S+u*M,s[4]=l*d+h*w+u*v,s[7]=l*m+h*x+u*E,s[2]=p*y+f*S+g*M,s[5]=p*d+f*w+g*v,s[8]=p*m+f*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,p=a*c-h*s,f=l*s-o*c,g=t*u+i*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(r*l-h*i)*y,e[2]=(a*i-r*o)*y,e[3]=p*y,e[4]=(h*t-r*c)*y,e[5]=(r*s-a*t)*y,e[6]=f*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new Ct;function Ef(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function n0(){let n=Qa("canvas");return n.style.display="block",n}var Bd={};function uo(n){n in Bd||(Bd[n]=!0,console.warn(n))}function i0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Od=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q1(){let n={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===an&&(r.r=Jr(r.r),r.g=Jr(r.g),r.b=Jr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===an&&(r.r=oa(r.r),r.g=oa(r.g),r.b=oa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ls?Ja:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return uo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return uo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qr]:{primaries:e,whitePoint:i,transfer:Ja,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:an,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}var Jt=q1();function Jr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qo,Pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qo===void 0&&(qo=Qa("canvas")),qo.width=e.width,qo.height=e.height;let r=qo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Jr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Jr(t[i]/255)*255):t[i]=Jr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$1=0,la=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=vo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Eh(r[o].image)):s.push(Eh(r[o]))}else s=Eh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Eh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Y1=0,Ch=new q,Ei=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Rs,r=Rs,s=Hi,o=Ns,a=Ii,c=wr,l=n.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=vo(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cc:e.x=e.x-Math.floor(e.x);break;case Rs:e.x=e.x<0?0:1;break;case Rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cc:e.y=e.y-Math.floor(e.y);break;case Rs:e.y=e.y<0?0:1;break;case Rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ei.DEFAULT_IMAGE=null;Ei.DEFAULT_MAPPING=gf;Ei.DEFAULT_ANISOTROPY=1;var Yt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],p=c[1],f=c[5],g=c[9],y=c[2],d=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(g+d)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(f+1)/2,M=(m+1)/2,v=(h+p)/4,E=(u+y)/4,R=(g+d)/4;return w>x&&w>M?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=v/i,s=E/i):x>M?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=v/r,s=R/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=E/s,r=R/s),this.set(i,r,s,t),this}let S=Math.sqrt((d-g)*(d-g)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(S)<.001&&(S=1),this.x=(d-g)/S,this.y=(u-y)/S,this.z=(p-h)/S,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Ei(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new la(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nr=class extends Lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},el=class extends Ei{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends Ei{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xr):xr.fromBufferAttribute(s,o),xr.applyMatrix4(e.matrixWorld),this.expandByPoint(xr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nc.copy(i.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xr),xr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oa),ic.subVectors(this.max,Oa),$o.subVectors(e.a,Oa),Yo.subVectors(e.b,Oa),Zo.subVectors(e.c,Oa),Ss.subVectors(Yo,$o),ws.subVectors(Zo,Yo),no.subVectors($o,Zo);let t=[0,-Ss.z,Ss.y,0,-ws.z,ws.y,0,-no.z,no.y,Ss.z,0,-Ss.x,ws.z,0,-ws.x,no.z,0,-no.x,-Ss.y,Ss.x,0,-ws.y,ws.x,0,-no.y,no.x,0];return!Rh(t,$o,Yo,Zo,ic)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,$o,Yo,Zo,ic))?!1:(rc.crossVectors(Ss,ws),t=[rc.x,rc.y,rc.z],Rh(t,$o,Yo,Zo,ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qr=[new q,new q,new q,new q,new q,new q,new q,new q],xr=new q,nc=new oi,$o=new q,Yo=new q,Zo=new q,Ss=new q,ws=new q,no=new q,Oa=new q,ic=new q,rc=new q,io=new q;function Rh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){io.fromArray(n,s);let a=r.x*Math.abs(io.x)+r.y*Math.abs(io.y)+r.z*Math.abs(io.z),c=e.dot(io),l=t.dot(io),h=i.dot(io);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Z1=new oi,za=new q,Ih=new q,Ci=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Z1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(za,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(Ih)),this.expandByPoint(za.copy(e.center).sub(Ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$r=new q,Ph=new q,sc=new q,Ts=new q,Lh=new q,oc=new q,Dh=new q,ts=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($r.copy(this.origin).addScaledVector(this.direction,t),$r.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ph.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(Ph);let s=e.distanceTo(t)*.5,o=-this.direction.dot(sc),a=Ts.dot(this.direction),c=-Ts.dot(sc),l=Ts.lengthSq(),h=Math.abs(1-o*o),u,p,f,g;if(h>0)if(u=o*c-a,p=o*a-c,g=s*h,u>=0)if(p>=-g)if(p<=g){let y=1/h;u*=y,p*=y,f=u*(u+o*p+2*a)+p*(o*u+p+2*c)+l}else p=s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;else p=-s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;else p<=-g?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+p*(p+2*c)+l):p<=g?(u=0,p=Math.min(Math.max(-s,-c),s),f=p*(p+2*c)+l):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+p*(p+2*c)+l);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ph).addScaledVector(sc,p),f}intersectSphere(e,t){$r.subVectors(e.center,this.origin);let i=$r.dot(this.direction),r=$r.dot($r)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,$r)!==null}intersectTriangle(e,t,i,r,s){Lh.subVectors(t,e),oc.subVectors(i,e),Dh.crossVectors(Lh,oc);let o=this.direction.dot(Dh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,e);let c=a*this.direction.dot(oc.crossVectors(Ts,oc));if(c<0)return null;let l=a*this.direction.dot(Lh.cross(Ts));if(l<0||c+l>o)return null;let h=-a*Ts.dot(Dh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,p,f,g,y,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,p,f,g,y,d)}set(e,t,i,r,s,o,a,c,l,h,u,p,f,g,y,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=g,m[11]=y,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ko.setFromMatrixColumn(e,0).length(),s=1/Ko.setFromMatrixColumn(e,1).length(),o=1/Ko.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*h,f=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=p-y*l,t[9]=-a*c,t[2]=y-p*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,f=c*u,g=l*h,y=l*u;t[0]=p+y*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,f=c*u,g=l*h,y=l*u;t[0]=p-y*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,f=o*u,g=a*h,y=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=p*l+y,t[1]=c*u,t[5]=y*l+p,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=y-p*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=p-y*u}else if(e.order==="XZY"){let p=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=p*u+y,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=y*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K1,e,J1)}lookAt(e,t,i){let r=this.elements;return Vi.subVectors(e,t),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),As.crossVectors(i,Vi),As.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),As.crossVectors(i,Vi)),As.normalize(),ac.crossVectors(Vi,As),r[0]=As.x,r[4]=ac.x,r[8]=Vi.x,r[1]=As.y,r[5]=ac.y,r[9]=Vi.y,r[2]=As.z,r[6]=ac.z,r[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],p=i[9],f=i[13],g=i[2],y=i[6],d=i[10],m=i[14],S=i[3],w=i[7],x=i[11],M=i[15],v=r[0],E=r[4],R=r[8],b=r[12],_=r[1],A=r[5],N=r[9],B=r[13],z=r[2],G=r[6],T=r[10],U=r[14],D=r[3],$=r[7],Q=r[11],be=r[15];return s[0]=o*v+a*_+c*z+l*D,s[4]=o*E+a*A+c*G+l*$,s[8]=o*R+a*N+c*T+l*Q,s[12]=o*b+a*B+c*U+l*be,s[1]=h*v+u*_+p*z+f*D,s[5]=h*E+u*A+p*G+f*$,s[9]=h*R+u*N+p*T+f*Q,s[13]=h*b+u*B+p*U+f*be,s[2]=g*v+y*_+d*z+m*D,s[6]=g*E+y*A+d*G+m*$,s[10]=g*R+y*N+d*T+m*Q,s[14]=g*b+y*B+d*U+m*be,s[3]=S*v+w*_+x*z+M*D,s[7]=S*E+w*A+x*G+M*$,s[11]=S*R+w*N+x*T+M*Q,s[15]=S*b+w*B+x*U+M*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],p=e[10],f=e[14],g=e[3],y=e[7],d=e[11],m=e[15];return g*(+s*c*u-r*l*u-s*a*p+i*l*p+r*a*f-i*c*f)+y*(+t*c*f-t*l*p+s*o*p-r*o*f+r*l*h-s*c*h)+d*(+t*l*u-t*a*f-s*o*u+i*o*f+s*a*h-i*l*h)+m*(-r*a*h-t*c*u+t*a*p+r*o*u-i*o*p+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],p=e[10],f=e[11],g=e[12],y=e[13],d=e[14],m=e[15],S=u*d*l-y*p*l+y*c*f-a*d*f-u*c*m+a*p*m,w=g*p*l-h*d*l-g*c*f+o*d*f+h*c*m-o*p*m,x=h*y*l-g*u*l+g*a*f-o*y*f-h*a*m+o*u*m,M=g*u*c-h*y*c-g*a*p+o*y*p+h*a*d-o*u*d,v=t*S+i*w+r*x+s*M;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/v;return e[0]=S*E,e[1]=(y*p*s-u*d*s-y*r*f+i*d*f+u*r*m-i*p*m)*E,e[2]=(a*d*s-y*c*s+y*r*l-i*d*l-a*r*m+i*c*m)*E,e[3]=(u*c*s-a*p*s-u*r*l+i*p*l+a*r*f-i*c*f)*E,e[4]=w*E,e[5]=(h*d*s-g*p*s+g*r*f-t*d*f-h*r*m+t*p*m)*E,e[6]=(g*c*s-o*d*s-g*r*l+t*d*l+o*r*m-t*c*m)*E,e[7]=(o*p*s-h*c*s+h*r*l-t*p*l-o*r*f+t*c*f)*E,e[8]=x*E,e[9]=(g*u*s-h*y*s-g*i*f+t*y*f+h*i*m-t*u*m)*E,e[10]=(o*y*s-g*a*s+g*i*l-t*y*l-o*i*m+t*a*m)*E,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*f-t*a*f)*E,e[12]=M*E,e[13]=(h*y*r-g*u*r+g*i*p-t*y*p-h*i*d+t*u*d)*E,e[14]=(g*a*r-o*y*r-g*i*c+t*y*c+o*i*d-t*a*d)*E,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*p+t*a*p)*E,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,p=s*l,f=s*h,g=s*u,y=o*h,d=o*u,m=a*u,S=c*l,w=c*h,x=c*u,M=i.x,v=i.y,E=i.z;return r[0]=(1-(y+m))*M,r[1]=(f+x)*M,r[2]=(g-w)*M,r[3]=0,r[4]=(f-x)*v,r[5]=(1-(p+m))*v,r[6]=(d+S)*v,r[7]=0,r[8]=(g+w)*E,r[9]=(d-S)*E,r[10]=(1-(p+y))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ko.set(r[0],r[1],r[2]).length(),o=Ko.set(r[4],r[5],r[6]).length(),a=Ko.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],yr.copy(this);let l=1/s,h=1/o,u=1/a;return yr.elements[0]*=l,yr.elements[1]*=l,yr.elements[2]*=l,yr.elements[4]*=h,yr.elements[5]*=h,yr.elements[6]*=h,yr.elements[8]*=u,yr.elements[9]*=u,yr.elements[10]*=u,t.setFromRotationMatrix(yr),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=br,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),p=(t+e)/(t-e),f=(i+r)/(i-r),g,y;if(c)g=s/(o-s),y=o*s/(o-s);else if(a===br)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===ja)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=br,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),p=-(t+e)/(t-e),f=-(i+r)/(i-r),g,y;if(c)g=1/(o-s),y=o/(o-s);else if(a===br)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===ja)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ko=new q,yr=new Et,K1=new q(0,0,0),J1=new q(1,1,1),As=new q,ac=new q,Vi=new q,Vd=new Et,Gd=new Bn,Gn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j1=0,Hd=new q,Jo=new Bn,Yr=new Et,lc=new q,Va=new q,Q1=new q,e2=new Bn,Wd=new q(1,0,0),Xd=new q(0,1,0),qd=new q(0,0,1),$d={type:"added"},t2={type:"removed"},jo={type:"childadded",child:null},Uh={type:"childremoved",child:null},un=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Gn,i=new Bn,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ct}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jo.setFromAxisAngle(e,t),this.quaternion.multiply(Jo),this}rotateOnWorldAxis(e,t){return Jo.setFromAxisAngle(e,t),this.quaternion.premultiply(Jo),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(qd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lc.copy(e):lc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yr.lookAt(Va,lc,this.up):Yr.lookAt(lc,Va,this.up),this.quaternion.setFromRotationMatrix(Yr),r&&(Yr.extractRotation(r.matrixWorld),Jo.setFromRotationMatrix(Yr),this.quaternion.premultiply(Jo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($d),jo.child=e,this.dispatchEvent(jo),jo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(t2),Uh.child=e,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($d),jo.child=e,this.dispatchEvent(jo),jo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,Q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};un.DEFAULT_UP=new q(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vr=new q,Zr=new q,kh=new q,Kr=new q,Qo=new q,ea=new q,Yd=new q,Nh=new q,Fh=new q,Bh=new q,Oh=new Yt,zh=new Yt,Vh=new Yt,_r=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),vr.subVectors(e,t),r.cross(vr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){vr.subVectors(r,t),Zr.subVectors(i,t),kh.subVectors(e,t);let o=vr.dot(vr),a=vr.dot(Zr),c=vr.dot(kh),l=Zr.dot(Zr),h=Zr.dot(kh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,f=(l*c-a*h)*p,g=(o*h-a*c)*p;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Kr)===null?!1:Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Kr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Kr.x),c.addScaledVector(o,Kr.y),c.addScaledVector(a,Kr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Oh.setScalar(0),zh.setScalar(0),Vh.setScalar(0),Oh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oh,s.x),o.addScaledVector(zh,s.y),o.addScaledVector(Vh,s.z),o}static isFrontFacing(e,t,i,r){return vr.subVectors(i,t),Zr.subVectors(e,t),vr.cross(Zr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vr.subVectors(this.c,this.b),Zr.subVectors(this.a,this.b),vr.cross(Zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Qo.subVectors(r,i),ea.subVectors(s,i),Nh.subVectors(e,i);let c=Qo.dot(Nh),l=ea.dot(Nh);if(c<=0&&l<=0)return t.copy(i);Fh.subVectors(e,r);let h=Qo.dot(Fh),u=ea.dot(Fh);if(h>=0&&u<=h)return t.copy(r);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Qo,o);Bh.subVectors(e,s);let f=Qo.dot(Bh),g=ea.dot(Bh);if(g>=0&&f<=g)return t.copy(s);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ea,a);let d=h*g-f*u;if(d<=0&&u-h>=0&&f-g>=0)return Yd.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(Yd,a);let m=1/(d+y+p);return o=y*m,a=p*m,t.copy(i).addScaledVector(Qo,o).addScaledVector(ea,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},r0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},cc={h:0,s:0,l:0};function Gh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ot=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Jt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Jt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Jt.workingColorSpace){if(e=Af(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Gh(o,s,e+1/3),this.g=Gh(o,s,e),this.b=Gh(o,s,e-1/3)}return Jt.colorSpaceToWorking(this,r),this}setStyle(e,t=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let i=r0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return Jt.workingToColorSpace(mi.copy(this),e),Math.round(Vt(mi.r*255,0,255))*65536+Math.round(Vt(mi.g*255,0,255))*256+Math.round(Vt(mi.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jt.workingColorSpace){Jt.workingToColorSpace(mi.copy(this),t);let i=mi.r,r=mi.g,s=mi.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Jt.workingColorSpace){return Jt.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=Mn){Jt.workingToColorSpace(mi.copy(this),e);let t=mi.r,i=mi.g,r=mi.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(cc);let i=$a(Es.h,cc.h,t),r=$a(Es.s,cc.s,t),s=$a(Es.l,cc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new ot;ot.NAMES=r0;var n2=0,Mr=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n2++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=ao,this.side=jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Ec,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(i.blending=this.blending),this.side!==jr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ac&&(i.blendSrc=this.blendSrc),this.blendDst!==Ec&&(i.blendDst=this.blendDst),this.blendEquation!==Is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oo&&(i.stencilFail=this.stencilFail),this.stencilZFail!==oo&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==oo&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ut=class extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nn=new q,uc=new pt,i2=0,ln=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=sr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=sa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ai(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ai(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ai(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ai(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ai(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ai(t,this.array),i=Ai(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ai(t,this.array),i=Ai(i,this.array),r=Ai(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ai(t,this.array),i=Ai(i,this.array),r=Ai(r,this.array),s=Ai(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sf&&(e.usage=this.usage),e}};var ho=class extends ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var tl=class extends ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},r2=0,er=new Et,Hh=new un,ta=new q,Gi=new oi,Ga=new oi,jn=new q,Wt=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ef(e)?tl:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return er.makeRotationFromQuaternion(e),this.applyMatrix4(er),this}rotateX(e){return er.makeRotationX(e),this.applyMatrix4(er),this}rotateY(e){return er.makeRotationY(e),this.applyMatrix4(er),this}rotateZ(e){return er.makeRotationZ(e),this.applyMatrix4(er),this}translate(e,t,i){return er.makeTranslation(e,t,i),this.applyMatrix4(er),this}scale(e,t,i){return er.makeScale(e,t,i),this.applyMatrix4(er),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Gi.setFromBufferAttribute(s),this.morphTargetsRelative?(jn.addVectors(this.boundingBox.min,Gi.min),this.boundingBox.expandByPoint(jn),jn.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(jn)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(Gi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ga.setFromBufferAttribute(a),this.morphTargetsRelative?(jn.addVectors(Gi.min,Ga.min),Gi.expandByPoint(jn),jn.addVectors(Gi.max,Ga.max),Gi.expandByPoint(jn)):(Gi.expandByPoint(Ga.min),Gi.expandByPoint(Ga.max))}Gi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)jn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(jn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jn.fromBufferAttribute(a,l),c&&(ta.fromBufferAttribute(e,l),jn.add(ta)),r=Math.max(r,i.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new q,c[R]=new q;let l=new q,h=new q,u=new q,p=new pt,f=new pt,g=new pt,y=new q,d=new q;function m(R,b,_){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,_),p.fromBufferAttribute(s,R),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,_),h.sub(l),u.sub(l),f.sub(p),g.sub(p);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(A),d.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[R].add(y),a[b].add(y),a[_].add(y),c[R].add(d),c[b].add(d),c[_].add(d))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,b=S.length;R<b;++R){let _=S[R],A=_.start,N=_.count;for(let B=A,z=A+N;B<z;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new q,x=new q,M=new q,v=new q;function E(R){M.fromBufferAttribute(r,R),v.copy(M);let b=a[R];w.copy(b),w.sub(M.multiplyScalar(M.dot(b))).normalize(),x.crossVectors(v,b);let A=x.dot(c[R])<0?-1:1;o.setXYZW(R,w.x,w.y,w.z,A)}for(let R=0,b=S.length;R<b;++R){let _=S[R],A=_.start,N=_.count;for(let B=A,z=A+N;B<z;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let r=new q,s=new q,o=new q,a=new q,c=new q,l=new q,h=new q,u=new q;if(e)for(let p=0,f=e.count;p<f;p+=3){let g=e.getX(p+0),y=e.getX(p+1),d=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,d),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,d),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,p=new l.constructor(c.length*h),f=0,g=0;for(let y=0,d=c.length;y<d;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let m=0;m<h;m++)p[g++]=l[f++]}return new ln(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let p=l[h],f=e(p,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zd=new Et,ro=new ts,hc=new Ci,Kd=new q,fc=new q,dc=new q,pc=new q,Wh=new q,mc=new q,Jd=new q,gc=new q,st=class extends un{constructor(e=new Wt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){mc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Wh.fromBufferAttribute(u,e),o?mc.addScaledVector(Wh,h):mc.addScaledVector(Wh.sub(t),h))}t.add(mc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(s),ro.copy(e.ray).recast(e.near),!(hc.containsPoint(ro.origin)===!1&&(ro.intersectSphere(hc,Kd)===null||ro.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Zd.copy(s).invert(),ro.copy(e.ray).applyMatrix4(Zd),!(i.boundingBox!==null&&ro.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ro)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let d=p[g],m=o[d.materialIndex],S=Math.max(d.start,f.start),w=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let x=S,M=w;x<M;x+=3){let v=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);r=xc(this,m,e,i,l,h,u,v,E,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let d=g,m=y;d<m;d+=3){let S=a.getX(d),w=a.getX(d+1),x=a.getX(d+2);r=xc(this,o,e,i,l,h,u,S,w,x),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let d=p[g],m=o[d.materialIndex],S=Math.max(d.start,f.start),w=Math.min(c.count,Math.min(d.start+d.count,f.start+f.count));for(let x=S,M=w;x<M;x+=3){let v=x,E=x+1,R=x+2;r=xc(this,m,e,i,l,h,u,v,E,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let d=g,m=y;d<m;d+=3){let S=d,w=d+1,x=d+2;r=xc(this,o,e,i,l,h,u,S,w,x),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function s2(n,e,t,i,r,s,o,a){let c;if(e.side===Wn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===jr,a),c===null)return null;gc.copy(a),gc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(gc);return l<t.near||l>t.far?null:{distance:l,point:gc.clone(),object:n}}function xc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,fc),n.getVertexPosition(c,dc),n.getVertexPosition(l,pc);let h=s2(n,e,t,i,fc,dc,pc,Jd);if(h){let u=new q;_r.getBarycoord(Jd,fc,dc,pc,u),r&&(h.uv=_r.getInterpolatedAttribute(r,a,c,l,u,new pt)),s&&(h.uv1=_r.getInterpolatedAttribute(s,a,c,l,u,new pt)),o&&(h.normal=_r.getInterpolatedAttribute(o,a,c,l,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new q,materialIndex:0};_r.getNormal(fc,dc,pc,p.normal),h.face=p,h.barycoord=u}return h}var Zt=class n extends Wt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function g(y,d,m,S,w,x,M,v,E,R,b){let _=x/E,A=M/R,N=x/2,B=M/2,z=v/2,G=E+1,T=R+1,U=0,D=0,$=new q;for(let Q=0;Q<T;Q++){let be=Q*A-B;for(let ue=0;ue<G;ue++){let ee=ue*_-N;$[y]=ee*S,$[d]=be*w,$[m]=z,l.push($.x,$.y,$.z),$[y]=0,$[d]=0,$[m]=v>0?1:-1,h.push($.x,$.y,$.z),u.push(ue/E),u.push(1-Q/R),U+=1}}for(let Q=0;Q<R;Q++)for(let be=0;be<E;be++){let ue=p+be+G*Q,ee=p+be+G*(Q+1),le=p+(be+1)+G*(Q+1),j=p+(be+1)+G*Q;c.push(ue,ee,j),c.push(ee,le,j),D+=6}a.addGroup(f,D,b),f+=D,p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _o(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function yi(n){let e={};for(let t=0;t<n.length;t++){let i=_o(n[t]);for(let r in i)e[r]=i[r]}return e}function o2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jt.workingColorSpace}var s0={clone:_o,merge:yi},a2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a2,this.fragmentShader=l2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=o2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},nl=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=br,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cs=new q,jd=new pt,Qd=new pt,Fn=class extends nl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-e/Cs.z)}getViewSize(e,t){return this.getViewBounds(e,jd,Qd),t.subVectors(Qd,jd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},na=-90,ia=1,Uc=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fn(na,ia,e,t);r.layers=this.layers,this.add(r);let s=new Fn(na,ia,e,t);s.layers=this.layers,this.add(s);let o=new Fn(na,ia,e,t);o.layers=this.layers,this.add(o);let a=new Fn(na,ia,e,t);a.layers=this.layers,this.add(a);let c=new Fn(na,ia,e,t);c.layers=this.layers,this.add(c);let l=new Fn(na,ia,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===br)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},il=class extends Ei{constructor(e=[],t=xo,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kc=class extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new il(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Zt(5,5,5),s=new gi({name:"CubemapFromEquirect",uniforms:_o(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:ss});s.uniforms.tEquirect.value=t;let o=new st(r,s),a=t.minFilter;return t.minFilter===Ns&&(t.minFilter=Hi),new Uc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Dt=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},c2={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,i),m=this._getHandJoint(l,y);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},rl=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sl=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ep=new q,tp=new Yt,np=new Yt,u2=new q,ip=new Et,yc=new q,Xh=new Ci,rp=new Et,qh=new ts,ol=class extends st{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new Et,this.bindMatrixInverse=new Et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingBox.expandByPoint(yc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ci),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,yc),this.boundingSphere.expandByPoint(yc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(r),e.ray.intersectsSphere(Xh)!==!1&&(rp.copy(r).invert(),qh.copy(e.ray).applyMatrix4(rp),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Yt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;tp.fromBufferAttribute(r.attributes.skinIndex,e),np.fromBufferAttribute(r.attributes.skinWeight,e),ep.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=np.getComponent(s);if(o!==0){let a=tp.getComponent(s);ip.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(u2.copy(ep).applyMatrix4(ip),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ha=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},fo=class extends Ei{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Bi,h=Bi,u,p){super(null,o,a,c,l,h,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sp=new Et,h2=new Et,al=class n{constructor(e=[],t=[]){this.uuid=vo(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:h2;sp.multiplyMatrices(a,t[s]),sp.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new fo(t,e,e,Ii,sr);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ha),this.bones.push(o),this.boneInverses.push(new Et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},Ps=class extends ln{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new Et,op=new Et,vc=[],ap=new oi,f2=new Et,Ha=new st,Wa=new Ci,Sr=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,f2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),ap.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(ap)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ra),Wa.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(Wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(i),e.ray.intersectsSphere(Wa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ra),op.multiplyMatrices(i,ra),Ha.matrixWorld=op,Ha.raycast(e,vc);for(let o=0,a=vc.length;o<a;o++){let c=vc[o];c.instanceId=s,c.object=this,t.push(c)}vc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new fo(new Float32Array(r*this.count),r,this.count,gu,sr));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$h=new q,d2=new q,p2=new Ct,tr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=$h.subVectors(i,t).cross(d2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta($h),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||p2.getNormalMatrix(e),r=this.coplanarPoint($h).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},so=new Ci,m2=new pt(.5,.5),_c=new q,fa=class{constructor(e=new tr,t=new tr,i=new tr,r=new tr,s=new tr,o=new tr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=br,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],p=s[6],f=s[7],g=s[8],y=s[9],d=s[10],m=s[11],S=s[12],w=s[13],x=s[14],M=s[15];if(r[0].setComponents(l-o,f-h,m-g,M-S).normalize(),r[1].setComponents(l+o,f+h,m+g,M+S).normalize(),r[2].setComponents(l+a,f+u,m+y,M+w).normalize(),r[3].setComponents(l-a,f-u,m-y,M-w).normalize(),i)r[4].setComponents(c,p,d,x).normalize(),r[5].setComponents(l-c,f-p,m-d,M-x).normalize();else if(r[4].setComponents(l-c,f-p,m-d,M-x).normalize(),t===br)r[5].setComponents(l+c,f+p,m+d,M+x).normalize();else if(t===ja)r[5].setComponents(c,p,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),so.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),so.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(so)}intersectsSprite(e){so.center.set(0,0,0);let t=m2.distanceTo(e.center);return so.radius=.7071067811865476+t,so.applyMatrix4(e.matrixWorld),this.intersectsSphere(so)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(_c.x=r.normal.x>0?e.max.x:e.min.x,_c.y=r.normal.y>0?e.max.y:e.min.y,_c.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_c)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ls=class extends Mr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lp=new Et,of=new ts,bc=new Ci,Mc=new q,ns=class extends un{constructor(e=new Wt,t=new Ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(r),bc.radius+=s,e.ray.intersectsSphere(bc)===!1)return;lp.copy(r).invert(),of.copy(e.ray).applyMatrix4(lp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=p,y=f;g<y;g++){let d=l.getX(g);Mc.fromBufferAttribute(u,d),cp(Mc,d,c,r,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=p,y=f;g<y;g++)Mc.fromBufferAttribute(u,g),cp(Mc,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function cp(n,e,t,i,r,s,o){let a=of.distanceSqToPoint(n);if(a<t){let c=new q;of.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xi=class extends Ei{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ll=class extends Ei{constructor(e,t,i=Fs,r,s,o,a=Bi,c=Bi,l,h=aa,u=1){if(h!==aa&&h!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var po=class n extends Wt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new q,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=i+u/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dn=class n extends Wt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],f=[],g=0,y=[],d=i/2,m=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(f,2));function S(){let x=new q,M=new q,v=0,E=(t-e)/i;for(let R=0;R<=s;R++){let b=[],_=R/s,A=_*(t-e)+e;for(let N=0;N<=r;N++){let B=N/r,z=B*c+a,G=Math.sin(z),T=Math.cos(z);M.x=A*G,M.y=-_*i+d,M.z=A*T,u.push(M.x,M.y,M.z),x.set(G,E,T).normalize(),p.push(x.x,x.y,x.z),f.push(B,1-_),b.push(g++)}y.push(b)}for(let R=0;R<r;R++)for(let b=0;b<s;b++){let _=y[b][R],A=y[b+1][R],N=y[b+1][R+1],B=y[b][R+1];(e>0||b!==0)&&(h.push(_,A,B),v+=3),(t>0||b!==s-1)&&(h.push(A,N,B),v+=3)}l.addGroup(m,v,0),m+=v}function w(x){let M=g,v=new pt,E=new q,R=0,b=x===!0?e:t,_=x===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,d*_,0),p.push(0,_,0),f.push(.5,.5),g++;let A=g;for(let N=0;N<=r;N++){let z=N/r*c+a,G=Math.cos(z),T=Math.sin(z);E.x=b*T,E.y=d*_,E.z=b*G,u.push(E.x,E.y,E.z),p.push(0,_,0),v.x=G*.5+.5,v.y=T*.5*_+.5,f.push(v.x,v.y),g++}for(let N=0;N<r;N++){let B=M+N,z=A+N;x===!0?h.push(z,z+1,B):h.push(z+1,z,B),R+=3}l.addGroup(m,R,x===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},is=class n extends dn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ir=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],p=i[r+1]-h,f=(o-h)/p;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new pt:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,r=[],s=[],o=[],a=new q,c=new Et;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new q)}s[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Vt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Vt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cl=class extends ir{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new pt){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*u+this.aX,l=p*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nc=class extends cl{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let p=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;p*=h,f*=h,r(o,a,p,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Sc=new q,Yh=new Rf,Zh=new Rf,Kh=new Rf,Ds=class extends ir{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new q){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Sc.subVectors(r[0],r[1]).add(r[0]),l=Sc);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Sc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),d<1e-4&&(d=y),Yh.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,g,y,d),Zh.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,g,y,d),Kh.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,g,y,d)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),Zh.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),Kh.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return i.set(Yh.calc(c),Zh.calc(c),Kh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function up(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function g2(n,e){let t=1-n;return t*t*e}function x2(n,e){return 2*(1-n)*n*e}function y2(n,e){return n*n*e}function Ya(n,e,t,i){return g2(n,e)+x2(n,t)+y2(n,i)}function v2(n,e){let t=1-n;return t*t*t*e}function _2(n,e){let t=1-n;return 3*t*t*n*e}function b2(n,e){return 3*(1-n)*n*n*e}function M2(n,e){return n*n*n*e}function Za(n,e,t,i,r){return v2(n,e)+_2(n,t)+b2(n,i)+M2(n,r)}var Fc=class extends ir{constructor(e=new pt,t=new pt,i=new pt,r=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pt){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Za(e,r.x,s.x,o.x,a.x),Za(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bc=class extends ir{constructor(e=new q,t=new q,i=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Za(e,r.x,s.x,o.x,a.x),Za(e,r.y,s.y,o.y,a.y),Za(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oc=class extends ir{constructor(e=new pt,t=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zc=class extends ir{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends ir{constructor(e=new pt,t=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pt){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ya(e,r.x,s.x,o.x),Ya(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends ir{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ya(e,r.x,s.x,o.x),Ya(e,r.y,s.y,o.y),Ya(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends ir{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pt){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(up(a,c.x,l.x,h.x,u.x),up(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pt().fromArray(r))}return this}},S2=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Ds,CubicBezierCurve:Fc,CubicBezierCurve3:Bc,EllipseCurve:cl,LineCurve:Oc,LineCurve3:zc,QuadraticBezierCurve:Vc,QuadraticBezierCurve3:ul,SplineCurve:Gc});var hl=class n extends Wt{constructor(e=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Vt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new q,p=new pt,f=new q,g=new q,y=new q,d=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:d=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-d,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:d=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-d,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(g)}for(let S=0;S<=t;S++){let w=i+S*h*r,x=Math.sin(w),M=Math.cos(w);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*x,u.y=e[v].y,u.z=e[v].x*M,o.push(u.x,u.y,u.z),p.x=S/t,p.y=v/(e.length-1),a.push(p.x,p.y);let E=c[3*v+0]*x,R=c[3*v+1],b=c[3*v+0]*M;l.push(E,R,b)}}for(let S=0;S<t;S++)for(let w=0;w<e.length-1;w++){let x=w+S*e.length,M=x,v=x+e.length,E=x+e.length+1,R=x+1;s.push(M,v,R),s.push(E,R,v)}this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(a,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var gn=class n extends Wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,p=t/c,f=[],g=[],y=[],d=[];for(let m=0;m<h;m++){let S=m*p-o;for(let w=0;w<l;w++){let x=w*u-s;g.push(x,-S,0),y.push(0,0,1),d.push(w/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<a;S++){let w=S+l*m,x=S+l*(m+1),M=S+1+l*(m+1),v=S+1+l*m;f.push(w,x,v),f.push(x,M,v)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},fl=class n extends Wt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=e,p=(t-e)/r,f=new q,g=new pt;for(let y=0;y<=r;y++){for(let d=0;d<=i;d++){let m=s+d/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=p}for(let y=0;y<r;y++){let d=y*(i+1);for(let m=0;m<i;m++){let S=m+d,w=S,x=S+i+1,M=S+i+2,v=S+1;a.push(w,x,v),a.push(x,M,v)}}this.setIndex(a),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ai=class n extends Wt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new q,p=new q,f=[],g=[],y=[],d=[];for(let m=0;m<=i;m++){let S=[],w=m/i,x=0;m===0&&o===0?x=.5/t:m===i&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let v=M/t;u.x=-e*Math.cos(r+v*s)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(r+v*s)*Math.sin(o+w*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),d.push(v+x,1-w),S.push(l++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){let w=h[m][S+1],x=h[m][S],M=h[m+1][S],v=h[m+1][S+1];(m!==0||o>0)&&f.push(w,x,v),(m!==i-1||c<Math.PI)&&f.push(x,M,v)}this.setIndex(f),this.setAttribute("position",new St(g,3)),this.setAttribute("normal",new St(y,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rr=class n extends Wt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new q,u=new q,p=new q;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let y=g/r*s,d=f/i*Math.PI*2;u.x=(e+t*Math.cos(d))*Math.cos(y),u.y=(e+t*Math.cos(d))*Math.sin(y),u.z=t*Math.sin(d),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let y=(r+1)*f+g-1,d=(r+1)*(f-1)+g-1,m=(r+1)*(f-1)+g,S=(r+1)*f+g;o.push(y,d,S),o.push(d,m,S)}this.setIndex(o),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var dl=class n extends Wt{constructor(e=new ul(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,c=new q,l=new pt,h=new q,u=[],p=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(f,2));function y(){for(let w=0;w<t;w++)d(w);d(s===!1?t:0),S(),m()}function d(w){h=e.getPointAt(w/t,h);let x=o.normals[w],M=o.binormals[w];for(let v=0;v<=r;v++){let E=v/r*Math.PI*2,R=Math.sin(E),b=-Math.cos(E);c.x=b*x.x+R*M.x,c.y=b*x.y+R*M.y,c.z=b*x.z+R*M.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=t;w++)for(let x=1;x<=r;x++){let M=(r+1)*(w-1)+(x-1),v=(r+1)*w+(x-1),E=(r+1)*w+x,R=(r+1)*(w-1)+x;g.push(M,v,R),g.push(v,E,R)}}function S(){for(let w=0;w<=t;w++)for(let x=0;x<=r;x++)l.x=w/t,l.y=x/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new S2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Xt=class extends Mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Hn=class extends Mr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ri=class extends Mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hc=class extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wc=class extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function w2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var mo=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xc=class extends mo{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ef,endingEnd:ef}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tf:s=e,a=2*t-i;break;case nf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tf:o=e,c=2*i-t;break;case nf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),y=g*g,d=y*g,m=-p*d+2*p*y-p*g,S=(1+p)*d+(-1.5-2*p)*y+(-.5+p)*g+1,w=(-1-f)*d+(1.5+f)*y+.5*g,x=f*d-f*y;for(let M=0;M!==a;++M)s[M]=m*o[h+M]+S*o[l+M]+w*o[c+M]+x*o[u+M];return s}},qc=class extends mo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let p=0;p!==a;++p)s[p]=o[l+p]*u+o[c+p]*h;return s}},$c=class extends mo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wc(t,this.TimeBufferType),this.values=wc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wc(e.times,Array),values:wc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ka:t=this.InterpolantFactoryMethodDiscrete;break;case Ic:t=this.InterpolantFactoryMethodLinear;break;case Tc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&w2(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Tc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,p=u-i,f=u+i;for(let g=0;g!==i;++g){let y=t[u+g];if(y!==t[p+g]||y!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,p=o*i;for(let f=0;f!==i;++f)t[p+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Wi.prototype.ValueTypeName="";Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=Ic;var Us=class extends Wi{constructor(e,t,i){super(e,t,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Ka;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends Wi{constructor(e,t,i,r){super(e,t,i,r)}};Yc.prototype.ValueTypeName="color";var Zc=class extends Wi{constructor(e,t,i,r){super(e,t,i,r)}};Zc.prototype.ValueTypeName="number";var Kc=class extends mo{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Bn.slerpFlat(s,0,o,l-a,o,l,c);return s}},pl=class extends Wi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Wi{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ka;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Wi{constructor(e,t,i,r){super(e,t,i,r)}};Jc.prototype.ValueTypeName="vector";var jc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},o0=new jc,Qc=class{constructor(e){this.manager=e!==void 0?e:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ml=class extends go{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jh=new Et,hp=new q,fp=new q,gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=wr,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fp),t.updateMatrixWorld(),Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},af=class extends gl{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=co*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xl=class extends go{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new af}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dp=new Et,Xa=new q,jh=new q,lf=class extends gl{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Xa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Xa),jh.copy(i.position),jh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(jh),i.updateMatrixWorld(),r.makeTranslation(-Xa.x,-Xa.y,-Xa.z),dp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp,i.coordinateSystem,i.reversedDepth)}},Xi=class extends go{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yl=class extends nl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cf=class extends gl{constructor(){super(new yl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new cf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var eu=class extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var If="\\[\\]\\.:\\/",T2=new RegExp("["+If+"]","g"),Pf="[^"+If+"]",A2="[^"+If.replace("\\.","")+"]",E2=/((?:WC+[\/:])*)/.source.replace("WC",Pf),C2=/(WCOD+)?/.source.replace("WCOD",A2),R2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pf),I2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pf),P2=new RegExp("^"+E2+C2+R2+I2+"$"),L2=["material","materials","bones","map"],uf=class{constructor(e,t,i){let r=i||bn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T2,"")}static parseTrackName(e){let t=P2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);L2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=uf;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eb=new Float32Array(1);var pp=new Et,rs=class{constructor(e,t,i=0,r=1/0){this.ray=new ts(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(e,t=!0,i=[]){return hf(e,this,i,t),i.sort(mp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)hf(e[r],this,i,t);return i.sort(mp),i}};function mp(n,e){return n.distance-e.distance}function hf(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)hf(s[o],e,t,!0)}}function Lf(n,e,t,i){let r=D2(i);switch(t){case _f:return n*e;case gu:return n*e/r.components*r.byteLength;case xu:return n*e/r.components*r.byteLength;case Mf:return n*e*2/r.components*r.byteLength;case yu:return n*e*2/r.components*r.byteLength;case bf:return n*e*3/r.components*r.byteLength;case Ii:return n*e*4/r.components*r.byteLength;case vu:return n*e*4/r.components*r.byteLength;case Ml:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wl:case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bu:case Su:return Math.max(n,16)*Math.max(e,8)/4;case _u:case Mu:return Math.max(n,8)*Math.max(e,8)/2;case wu:case Tu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ku:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Al:case Vu:case Gu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sf:case Hu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wu:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D2(n){switch(n){case wr:case xf:return{byteLength:1,components:1};case da:case yf:case Bs:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case Fs:case du:case sr:return{byteLength:4,components:1};case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function I0(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function z2(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],y=u[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,u[p]=y)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let y=u[f];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var V2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G2=`#ifdef USE_ALPHAHASH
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
#endif`,H2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$2=`#ifdef USE_AOMAP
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
#endif`,Y2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z2=`#ifdef USE_BATCHING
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
#endif`,K2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bg=`PhysicalMaterial material;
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
#endif`,Og=`struct PhysicalMaterial {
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
}`,zg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tx=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ux=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define LAMBERT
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
}`,ry=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,oy=`#define NORMAL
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
}`,ay=`#define NORMAL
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
}`,ly=`#define PHONG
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
}`,cy=`#define PHONG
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
}`,uy=`#define STANDARD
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
}`,hy=`#define STANDARD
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
}`,fy=`#define TOON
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
}`,dy=`#define TOON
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
}`,py=`uniform float size;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,yy=`uniform float rotation;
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
}`,vy=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:V2,alphahash_pars_fragment:G2,alphamap_fragment:H2,alphamap_pars_fragment:W2,alphatest_fragment:X2,alphatest_pars_fragment:q2,aomap_fragment:$2,aomap_pars_fragment:Y2,batching_pars_vertex:Z2,batching_vertex:K2,begin_vertex:J2,beginnormal_vertex:j2,bsdfs:Q2,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:rg,clipping_planes_vertex:sg,color_fragment:og,color_pars_fragment:ag,color_pars_vertex:lg,color_vertex:cg,common:ug,cube_uv_reflection_fragment:hg,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:xg,colorspace_pars_fragment:yg,envmap_fragment:vg,envmap_common_pars_fragment:_g,envmap_pars_fragment:bg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Dg,envmap_vertex:Sg,fog_vertex:wg,fog_pars_vertex:Tg,fog_fragment:Ag,fog_pars_fragment:Eg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Rg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Pg,lights_pars_begin:Lg,lights_toon_fragment:Ug,lights_toon_pars_fragment:kg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Fg,lights_physical_fragment:Bg,lights_physical_pars_fragment:Og,lights_fragment_begin:zg,lights_fragment_maps:Vg,lights_fragment_end:Gg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:Xg,logdepthbuf_vertex:qg,map_fragment:$g,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:jg,morphinstance_vertex:Qg,morphcolor_vertex:ex,morphnormal_vertex:tx,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:rx,normal_fragment_maps:sx,normal_pars_fragment:ox,normal_pars_vertex:ax,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:fx,iridescence_pars_fragment:dx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:yx,dithering_pars_fragment:vx,roughnessmap_fragment:_x,roughnessmap_pars_fragment:bx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:Sx,shadowmap_vertex:wx,shadowmask_pars_fragment:Tx,skinbase_vertex:Ax,skinning_pars_vertex:Ex,skinning_vertex:Cx,skinnormal_vertex:Rx,specularmap_fragment:Ix,specularmap_pars_fragment:Px,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Ux,transmission_pars_fragment:kx,uv_pars_fragment:Nx,uv_pars_vertex:Fx,uv_vertex:Bx,worldpos_vertex:Ox,background_vert:zx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Hx,cube_vert:Wx,cube_frag:Xx,depth_vert:qx,depth_frag:$x,distanceRGBA_vert:Yx,distanceRGBA_frag:Zx,equirect_vert:Kx,equirect_frag:Jx,linedashed_vert:jx,linedashed_frag:Qx,meshbasic_vert:ey,meshbasic_frag:ty,meshlambert_vert:ny,meshlambert_frag:iy,meshmatcap_vert:ry,meshmatcap_frag:sy,meshnormal_vert:oy,meshnormal_frag:ay,meshphong_vert:ly,meshphong_frag:cy,meshphysical_vert:uy,meshphysical_frag:hy,meshtoon_vert:fy,meshtoon_frag:dy,points_vert:py,points_frag:my,shadow_vert:gy,shadow_frag:xy,sprite_vert:yy,sprite_frag:vy},at={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},Br={basic:{uniforms:yi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:yi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:yi([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:yi([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:yi([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new ot(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:yi([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:yi([at.points,at.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:yi([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:yi([at.common,at.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:yi([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:yi([at.sprite,at.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:yi([at.common,at.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:yi([at.lights,at.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Br.physical={uniforms:yi([Br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var qu={r:0,b:0,g:0},bo=new Gn,_y=new Et;function by(n,e,t,i,r,s,o){let a=new ot(0),c=s===!0?0:1,l,h,u=null,p=0,f=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function y(w){let x=!1,M=g(w);M===null?m(a,c):M&&M.isColor&&(m(M,1),x=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(w,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===_l)?(h===void 0&&(h=new st(new Zt(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:_o(Br.backgroundCube.uniforms),vertexShader:Br.backgroundCube.vertexShader,fragmentShader:Br.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),bo.copy(x.backgroundRotation),bo.x*=-1,bo.y*=-1,bo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bo.y*=-1,bo.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(bo)),h.material.toneMapped=Jt.getTransfer(M.colorSpace)!==an,(u!==M||p!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,p=M.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new st(new gn(2,2),new gi({name:"BackgroundMaterial",uniforms:_o(Br.background.uniforms),vertexShader:Br.background.vertexShader,fragmentShader:Br.background.fragmentShader,side:jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(M.colorSpace)!==an,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,p=M.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,x){w.getRGB(qu,Cf(n)),i.buffers.color.setClear(qu.r,qu.g,qu.b,x,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:y,addToRenderList:d,dispose:S}}function My(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,o=!1;function a(_,A,N,B,z){let G=!1,T=u(B,N,A);s!==T&&(s=T,l(s.object)),G=f(_,B,N,z),G&&g(_,B,N,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(_,A,N,B),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,A,N){let B=N.wireframe===!0,z=i[_.id];z===void 0&&(z={},i[_.id]=z);let G=z[A.id];G===void 0&&(G={},z[A.id]=G);let T=G[B];return T===void 0&&(T=p(c()),G[B]=T),T}function p(_){let A=[],N=[],B=[];for(let z=0;z<t;z++)A[z]=0,N[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:N,attributeDivisors:B,object:_,attributes:{},index:null}}function f(_,A,N,B){let z=s.attributes,G=A.attributes,T=0,U=N.getAttributes();for(let D in U)if(U[D].location>=0){let Q=z[D],be=G[D];if(be===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(be=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(be=_.instanceColor)),Q===void 0||Q.attribute!==be||be&&Q.data!==be.data)return!0;T++}return s.attributesNum!==T||s.index!==B}function g(_,A,N,B){let z={},G=A.attributes,T=0,U=N.getAttributes();for(let D in U)if(U[D].location>=0){let Q=G[D];Q===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor));let be={};be.attribute=Q,Q&&Q.data&&(be.data=Q.data),z[D]=be,T++}s.attributes=z,s.attributesNum=T,s.index=B}function y(){let _=s.newAttributes;for(let A=0,N=_.length;A<N;A++)_[A]=0}function d(_){m(_,0)}function m(_,A){let N=s.newAttributes,B=s.enabledAttributes,z=s.attributeDivisors;N[_]=1,B[_]===0&&(n.enableVertexAttribArray(_),B[_]=1),z[_]!==A&&(n.vertexAttribDivisor(_,A),z[_]=A)}function S(){let _=s.newAttributes,A=s.enabledAttributes;for(let N=0,B=A.length;N<B;N++)A[N]!==_[N]&&(n.disableVertexAttribArray(N),A[N]=0)}function w(_,A,N,B,z,G,T){T===!0?n.vertexAttribIPointer(_,A,N,z,G):n.vertexAttribPointer(_,A,N,B,z,G)}function x(_,A,N,B){y();let z=B.attributes,G=N.getAttributes(),T=A.defaultAttributeValues;for(let U in G){let D=G[U];if(D.location>=0){let $=z[U];if($===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),$!==void 0){let Q=$.normalized,be=$.itemSize,ue=e.get($);if(ue===void 0)continue;let ee=ue.buffer,le=ue.type,j=ue.bytesPerElement,ce=le===n.INT||le===n.UNSIGNED_INT||$.gpuType===du;if($.isInterleavedBufferAttribute){let se=$.data,W=se.stride,de=$.offset;if(se.isInstancedInterleavedBuffer){for(let F=0;F<D.locationSize;F++)m(D.location+F,se.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let F=0;F<D.locationSize;F++)d(D.location+F);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let F=0;F<D.locationSize;F++)w(D.location+F,be/D.locationSize,le,Q,W*j,(de+be/D.locationSize*F)*j,ce)}else{if($.isInstancedBufferAttribute){for(let se=0;se<D.locationSize;se++)m(D.location+se,$.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let se=0;se<D.locationSize;se++)d(D.location+se);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let se=0;se<D.locationSize;se++)w(D.location+se,be/D.locationSize,le,Q,be*j,be/D.locationSize*se*j,ce)}}else if(T!==void 0){let Q=T[U];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(D.location,Q);break;case 3:n.vertexAttrib3fv(D.location,Q);break;case 4:n.vertexAttrib4fv(D.location,Q);break;default:n.vertexAttrib1fv(D.location,Q)}}}}S()}function M(){R();for(let _ in i){let A=i[_];for(let N in A){let B=A[N];for(let z in B)h(B[z].object),delete B[z];delete A[N]}delete i[_]}}function v(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let N in A){let B=A[N];for(let z in B)h(B[z].object),delete B[z];delete A[N]}delete i[_.id]}function E(_){for(let A in i){let N=i[A];if(N[_.id]===void 0)continue;let B=N[_.id];for(let z in B)h(B[z].object),delete B[z];delete N[_.id]}}function R(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:d,disableUnusedAttributes:S}}function Sy(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,p){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*p[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function wy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Ii&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===Bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==wr&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==sr&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:M,maxSamples:v}}function Ty(n){let e=this,t=null,i=0,r=!1,s=!1,o=new tr,a=new Ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||r;return r=p,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,y=u.clipIntersection,d=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!d)s?h(null):l();else{let S=s?0:i,w=S*4,x=m.clippingState||null;c.value=x,x=h(g,p,w,f);for(let M=0;M!==w;++M)x[M]=t[M];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,p,f,g){let y=u!==null?u.length:0,d=null;if(y!==0){if(d=c.value,g!==!0||d===null){let m=f+y*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(d===null||d.length<m)&&(d=new Float32Array(m));for(let w=0,x=f;w!==y;++w,x+=4)o.copy(u[w]).applyMatrix4(S,a),o.normal.toArray(d,x),d[x+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}function Ay(n){let e=new WeakMap;function t(o,a){return a===uu?o.mapping=xo:a===hu&&(o.mapping=yo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===uu||a===hu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new kc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ya=4,a0=[.125,.215,.35,.446,.526,.582],wo=20,Df=new yl,l0=new ot,Uf=null,kf=0,Nf=0,Ff=!1,So=(1+Math.sqrt(5))/2,xa=1/So,c0=[new q(-So,xa,0),new q(So,xa,0),new q(-xa,0,So),new q(xa,0,So),new q(0,So,-xa),new q(0,So,xa),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Ey=new q,Zu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Ey}=s;Uf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=f0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uf,kf,Nf),this._renderer.xr.enabled=Ff,e.scissorTest=!1,$u(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xo||e.mapping===yo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hi,minFilter:Hi,generateMipmaps:!1,type:Bs,format:Ii,colorSpace:Qr,depthBuffer:!1},r=u0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=u0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cy(s)),this._blurMaterial=Ry(s,e,t)}return r}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,Df)}_sceneToCubeUV(e,t,i,r,s){let c=new Fn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(l0),u.toneMapping=as,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let y=new Ut({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),d=new st(new Zt,y),m=!1,S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,m=!0):(y.color.copy(l0),m=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[w],s.y,s.z)):x===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[w]));let M=this._cubeSize;$u(r,x*M,w>2?M:0,M,M),u.setRenderTarget(r),m&&u.render(d,c),u.render(e,c)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=f,u.autoClear=p,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===xo||e.mapping===yo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=f0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;$u(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Df)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=c0[(r-s-1)%c0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new st(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*wo-1),y=s/g,d=isFinite(s)?1+Math.floor(h*y):wo;d>wo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${wo}`);let m=[],S=0;for(let E=0;E<wo;++E){let R=E/y,b=Math.exp(-R*R/2);m.push(b),E===0?S+=b:E<d&&(S+=2*b)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;p.envMap.value=e.texture,p.samples.value=d,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=g,p.mipInt.value=w-i;let x=this._sizeLods[r],M=3*x*(r>w-ya?r-w+ya:0),v=4*(this._cubeSize-x);$u(t,M,v,3*x,2*x),c.setRenderTarget(t),c.render(u,Df)}};function Cy(n){let e=[],t=[],i=[],r=n,s=n-ya+1+a0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ya?c=a0[o-n+ya-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,y=3,d=2,m=1,S=new Float32Array(y*g*f),w=new Float32Array(d*g*f),x=new Float32Array(m*g*f);for(let v=0;v<f;v++){let E=v%3*2/3-1,R=v>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(b,y*g*v),w.set(p,d*g*v);let _=[v,v,v,v,v,v];x.set(_,m*g*v)}let M=new Wt;M.setAttribute("position",new ln(S,y)),M.setAttribute("uv",new ln(w,d)),M.setAttribute("faceIndex",new ln(x,m)),e.push(M),r>ya&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function u0(n,e,t){let i=new nr(n,e,t);return i.texture.mapping=_l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $u(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ry(n,e,t){let i=new Float32Array(wo),r=new q(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:wo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:$f(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function h0(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$f(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function f0(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$f(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function $f(){return`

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
	`}function Iy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===uu||c===hu,h=c===xo||c===yo;if(l||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Zu(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Zu(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Py(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&uo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ly(n,e,t,i){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let f=s.get(p);f&&(e.remove(f),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(u){let p=u.attributes;for(let f in p)e.update(p[f],n.ARRAY_BUFFER)}function l(u){let p=[],f=u.index,g=u.attributes.position,y=0;if(f!==null){let S=f.array;y=f.version;for(let w=0,x=S.length;w<x;w+=3){let M=S[w+0],v=S[w+1],E=S[w+2];p.push(M,v,v,E,E,M)}}else if(g!==void 0){let S=g.array;y=g.version;for(let w=0,x=S.length/3-1;w<x;w+=3){let M=w+0,v=w+1,E=w+2;p.push(M,v,v,E,E,M)}}else return;let d=new(Ef(p)?tl:ho)(p,1);d.version=y;let m=s.get(u);m&&e.remove(m),s.set(u,d)}function h(u){let p=s.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Dy(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,f){n.drawElements(i,f,s,p*o),t.update(f,i,1)}function l(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,p*o,g),t.update(f,i,g))}function h(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,g);let d=0;for(let m=0;m<g;m++)d+=f[m];t.update(d,i,1)}function u(p,f,g,y){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<p.length;m++)l(p[m]/o,f[m],y[m]);else{d.multiDrawElementsInstancedWEBGL(i,f,0,s,p,0,y,0,g);let m=0;for(let S=0;S<g;S++)m+=f[S]*y[S];t.update(m,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Uy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ky(n,e,t){let i=new WeakMap,r=new Yt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==u){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let x=a.attributes.position.count*w,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let v=new Float32Array(x*M*4*u),E=new el(v,x,M,u);E.type=sr,E.needsUpdate=!0;let R=w*4;for(let _=0;_<u;_++){let A=d[_],N=m[_],B=S[_],z=x*M*4*_;for(let G=0;G<A.count;G++){let T=G*R;f===!0&&(r.fromBufferAttribute(A,G),v[z+T+0]=r.x,v[z+T+1]=r.y,v[z+T+2]=r.z,v[z+T+3]=0),g===!0&&(r.fromBufferAttribute(N,G),v[z+T+4]=r.x,v[z+T+5]=r.y,v[z+T+6]=r.z,v[z+T+7]=0),y===!0&&(r.fromBufferAttribute(B,G),v[z+T+8]=r.x,v[z+T+9]=r.y,v[z+T+10]=r.z,v[z+T+11]=B.itemSize===4?r.w:1)}}p={count:u,texture:E,size:new pt(x,M)},i.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function Ny(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var P0=new Ei,d0=new ll(1,1),L0=new el,D0=new Dc,U0=new il,p0=[],m0=[],g0=new Float32Array(16),x0=new Float32Array(9),y0=new Float32Array(4);function _a(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=p0[r];if(s===void 0&&(s=new Float32Array(r),p0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ju(n,e){let t=m0[e];t===void 0&&(t=new Int32Array(e),m0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Fy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xn(t,e))return;n.uniform2fv(this.addr,e),qn(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xn(t,e))return;n.uniform3fv(this.addr,e),qn(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xn(t,e))return;n.uniform4fv(this.addr,e),qn(t,e)}}function Vy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qn(t,e)}else{if(Xn(t,i))return;y0.set(i),n.uniformMatrix2fv(this.addr,!1,y0),qn(t,i)}}function Gy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qn(t,e)}else{if(Xn(t,i))return;x0.set(i),n.uniformMatrix3fv(this.addr,!1,x0),qn(t,i)}}function Hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qn(t,e)}else{if(Xn(t,i))return;g0.set(i),n.uniformMatrix4fv(this.addr,!1,g0),qn(t,i)}}function Wy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xn(t,e))return;n.uniform2iv(this.addr,e),qn(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xn(t,e))return;n.uniform3iv(this.addr,e),qn(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xn(t,e))return;n.uniform4iv(this.addr,e),qn(t,e)}}function Yy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xn(t,e))return;n.uniform2uiv(this.addr,e),qn(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xn(t,e))return;n.uniform3uiv(this.addr,e),qn(t,e)}}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xn(t,e))return;n.uniform4uiv(this.addr,e),qn(t,e)}}function jy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(d0.compareFunction=wf,s=d0):s=P0,t.setTexture2D(e||s,r)}function Qy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||D0,r)}function e3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||U0,r)}function t3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||L0,r)}function n3(n){switch(n){case 5126:return Fy;case 35664:return By;case 35665:return Oy;case 35666:return zy;case 35674:return Vy;case 35675:return Gy;case 35676:return Hy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return $y;case 5125:return Yy;case 36294:return Zy;case 36295:return Ky;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return e3;case 36289:case 36303:case 36311:case 36292:return t3}}function i3(n,e){n.uniform1fv(this.addr,e)}function r3(n,e){let t=_a(e,this.size,2);n.uniform2fv(this.addr,t)}function s3(n,e){let t=_a(e,this.size,3);n.uniform3fv(this.addr,t)}function o3(n,e){let t=_a(e,this.size,4);n.uniform4fv(this.addr,t)}function a3(n,e){let t=_a(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function l3(n,e){let t=_a(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function c3(n,e){let t=_a(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function u3(n,e){n.uniform1iv(this.addr,e)}function h3(n,e){n.uniform2iv(this.addr,e)}function f3(n,e){n.uniform3iv(this.addr,e)}function d3(n,e){n.uniform4iv(this.addr,e)}function p3(n,e){n.uniform1uiv(this.addr,e)}function m3(n,e){n.uniform2uiv(this.addr,e)}function g3(n,e){n.uniform3uiv(this.addr,e)}function x3(n,e){n.uniform4uiv(this.addr,e)}function y3(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||P0,s[o])}function v3(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||D0,s[o])}function _3(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||U0,s[o])}function b3(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Xn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||L0,s[o])}function M3(n){switch(n){case 5126:return i3;case 35664:return r3;case 35665:return s3;case 35666:return o3;case 35674:return a3;case 35675:return l3;case 35676:return c3;case 5124:case 35670:return u3;case 35667:case 35671:return h3;case 35668:case 35672:return f3;case 35669:case 35673:return d3;case 5125:return p3;case 36294:return m3;case 36295:return g3;case 36296:return x3;case 35678:case 36198:case 36298:case 36306:case 35682:return y3;case 35679:case 36299:case 36307:return v3;case 35680:case 36300:case 36308:case 36293:return _3;case 36289:case 36303:case 36311:case 36292:return b3}}var Of=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=n3(t.type)}},zf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M3(t.type)}},Vf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function v0(n,e){n.seq.push(e),n.map[e.id]=e}function S3(n,e,t){let i=n.name,r=i.length;for(Bf.lastIndex=0;;){let s=Bf.exec(i),o=Bf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){v0(t,l===void 0?new Of(a,n,e):new zf(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Vf(a),v0(t,u)),t=u}}}var va=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);S3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function _0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var w3=37297,T3=0;function A3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var b0=new Ct;function E3(n){Jt._getMatrix(b0,Jt.workingColorSpace,n);let e=`mat3( ${b0.elements.map(t=>t.toFixed(4))} )`;switch(Jt.getTransfer(n)){case Ja:return[e,"LinearTransferOETF"];case an:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function M0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+A3(n.getShaderSource(e),a)}else return s}function C3(n,e){let t=E3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function R3(n,e){let t;switch(e){case Bp:t="Linear";break;case Op:t="Reinhard";break;case zp:t="Cineon";break;case cu:t="ACESFilmic";break;case Gp:t="AgX";break;case Hp:t="Neutral";break;case Vp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Yu=new q;function I3(){Jt.getLuminanceCoefficients(Yu);let n=Yu.x.toFixed(4),e=Yu.y.toFixed(4),t=Yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function L3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Cl(n){return n!==""}function S0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function w0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(n){return n.replace(U3,N3)}var k3=new Map;function N3(n,e){let t=Ot[e];if(t===void 0){let i=k3.get(e);if(i!==void 0)t=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gf(t)}var F3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(n){return n.replace(F3,B3)}function B3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function A0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function O3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===df?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fr&&(e="SHADOWMAP_TYPE_VSM"),e}function z3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case xo:case yo:e="ENVMAP_TYPE_CUBE";break;case _l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function V3(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case yo:e="ENVMAP_MODE_REFRACTION";break}return e}function G3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vl:e="ENVMAP_BLENDING_MULTIPLY";break;case Np:e="ENVMAP_BLENDING_MIX";break;case Fp:e="ENVMAP_BLENDING_ADD";break}return e}function H3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function W3(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=O3(t),l=z3(t),h=V3(t),u=G3(t),p=H3(t),f=P3(t),g=L3(s),y=r.createProgram(),d,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cl).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cl).join(`
`),m.length>0&&(m+=`
`)):(d=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),m=[A0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==as?"#define TONE_MAPPING":"",t.toneMapping!==as?Ot.tonemapping_pars_fragment:"",t.toneMapping!==as?R3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,C3("linearToOutputTexel",t.outputColorSpace),I3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cl).join(`
`)),o=Gf(o),o=S0(o,t),o=w0(o,t),a=Gf(a),a=S0(a,t),a=w0(a,t),o=T0(o),a=T0(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,d=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",t.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=S+d+o,x=S+m+a,M=_0(r,r.VERTEX_SHADER,w),v=_0(r,r.FRAGMENT_SHADER,x);r.attachShader(y,M),r.attachShader(y,v),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function E(A){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(y)||"",B=r.getShaderInfoLog(M)||"",z=r.getShaderInfoLog(v)||"",G=N.trim(),T=B.trim(),U=z.trim(),D=!0,$=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,M,v);else{let Q=M0(r,M,"vertex"),be=M0(r,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+Q+`
`+be)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(T===""||U==="")&&($=!1);$&&(A.diagnostics={runnable:D,programLog:G,vertexShader:{log:T,prefix:d},fragmentShader:{log:U,prefix:m}})}r.deleteShader(M),r.deleteShader(v),R=new va(r,y),b=D3(r,y)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(y,w3)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=T3++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=v,this}var X3=0,Hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wf(e),t.set(e,i)),i}},Wf=class{constructor(e){this.id=X3++,this.code=e,this.usedTimes=0}};function q3(n,e,t,i,r,s,o){let a=new ca,c=new Hf,l=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,_,A,N,B){let z=N.fog,G=B.geometry,T=b.isMeshStandardMaterial?N.environment:null,U=(b.isMeshStandardMaterial?t:e).get(b.envMap||T),D=U&&U.mapping===_l?U.image.height:null,$=g[b.type];b.precision!==null&&(f=r.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=Q!==void 0?Q.length:0,ue=0;G.morphAttributes.position!==void 0&&(ue=1),G.morphAttributes.normal!==void 0&&(ue=2),G.morphAttributes.color!==void 0&&(ue=3);let ee,le,j,ce;if($){let xt=Br[$];ee=xt.vertexShader,le=xt.fragmentShader}else ee=b.vertexShader,le=b.fragmentShader,c.update(b),j=c.getVertexShaderID(b),ce=c.getFragmentShaderID(b);let se=n.getRenderTarget(),W=n.state.buffers.depth.getReversed(),de=B.isInstancedMesh===!0,F=B.isBatchedMesh===!0,Ke=!!b.map,ke=!!b.matcap,Y=!!U,Te=!!b.aoMap,ye=!!b.lightMap,Ae=!!b.bumpMap,ae=!!b.normalMap,Ee=!!b.displacementMap,pe=!!b.emissiveMap,Je=!!b.metalnessMap,ct=!!b.roughnessMap,Mt=b.anisotropy>0,H=b.clearcoat>0,L=b.dispersion>0,ne=b.iridescence>0,Re=b.sheen>0,Pe=b.transmission>0,Z=Mt&&!!b.anisotropyMap,$e=H&&!!b.clearcoatMap,Ue=H&&!!b.clearcoatNormalMap,Ye=H&&!!b.clearcoatRoughnessMap,He=ne&&!!b.iridescenceMap,Ne=ne&&!!b.iridescenceThicknessMap,je=Re&&!!b.sheenColorMap,dt=Re&&!!b.sheenRoughnessMap,it=!!b.specularMap,ze=!!b.specularColorMap,oe=!!b.specularIntensityMap,V=Pe&&!!b.transmissionMap,Me=Pe&&!!b.thicknessMap,Ce=!!b.gradientMap,Oe=!!b.alphaMap,Le=b.alphaTest>0,ge=!!b.alphaHash,Qe=!!b.extensions,Ve=as;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let ht={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:ee,fragmentShader:le,defines:b.defines,customVertexShaderID:j,customFragmentShaderID:ce,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:F,batchingColor:F&&B._colorsTexture!==null,instancing:de,instancingColor:de&&B.instanceColor!==null,instancingMorph:de&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Qr,alphaToCoverage:!!b.alphaToCoverage,map:Ke,matcap:ke,envMap:Y,envMapMode:Y&&U.mapping,envMapCubeUVHeight:D,aoMap:Te,lightMap:ye,bumpMap:Ae,normalMap:ae,displacementMap:p&&Ee,emissiveMap:pe,normalMapObjectSpace:ae&&b.normalMapType===Yp,normalMapTangentSpace:ae&&b.normalMapType===El,metalnessMap:Je,roughnessMap:ct,anisotropy:Mt,anisotropyMap:Z,clearcoat:H,clearcoatMap:$e,clearcoatNormalMap:Ue,clearcoatRoughnessMap:Ye,dispersion:L,iridescence:ne,iridescenceMap:He,iridescenceThicknessMap:Ne,sheen:Re,sheenColorMap:je,sheenRoughnessMap:dt,specularMap:it,specularColorMap:ze,specularIntensityMap:oe,transmission:Pe,transmissionMap:V,thicknessMap:Me,gradientMap:Ce,opaque:b.transparent===!1&&b.blending===ao&&b.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Le,alphaHash:ge,combine:b.combine,mapUv:Ke&&y(b.map.channel),aoMapUv:Te&&y(b.aoMap.channel),lightMapUv:ye&&y(b.lightMap.channel),bumpMapUv:Ae&&y(b.bumpMap.channel),normalMapUv:ae&&y(b.normalMap.channel),displacementMapUv:Ee&&y(b.displacementMap.channel),emissiveMapUv:pe&&y(b.emissiveMap.channel),metalnessMapUv:Je&&y(b.metalnessMap.channel),roughnessMapUv:ct&&y(b.roughnessMap.channel),anisotropyMapUv:Z&&y(b.anisotropyMap.channel),clearcoatMapUv:$e&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:je&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:dt&&y(b.sheenRoughnessMap.channel),specularMapUv:it&&y(b.specularMap.channel),specularColorMapUv:ze&&y(b.specularColorMap.channel),specularIntensityMapUv:oe&&y(b.specularIntensityMap.channel),transmissionMapUv:V&&y(b.transmissionMap.channel),thicknessMapUv:Me&&y(b.thicknessMap.channel),alphaMapUv:Oe&&y(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ae||Mt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Ke||Oe),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:W,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:ue,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ke&&b.map.isVideoTexture===!0&&Jt.getTransfer(b.map.colorSpace)===an,decodeVideoTextureEmissive:pe&&b.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(b.emissiveMap.colorSpace)===an,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Sn,flipSided:b.side===Wn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&b.extensions.multiDraw===!0||F)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function m(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)_.push(A),_.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(S(_,b),w(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function S(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function w(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let _=g[b.type],A;if(_){let N=Br[_];A=s0.clone(N.uniforms)}else A=b.uniforms;return A}function M(b,_){let A;for(let N=0,B=h.length;N<B;N++){let z=h[N];if(z.cacheKey===_){A=z,++A.usedTimes;break}}return A===void 0&&(A=new W3(n,_,b,s),h.push(A)),A}function v(b){if(--b.usedTimes===0){let _=h.indexOf(b);h[_]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:x,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:h,dispose:R}}function $3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Y3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function E0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function C0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,p,f,g,y,d){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:y,group:d},n[e]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=y,m.group=d),e++,m}function a(u,p,f,g,y,d){let m=o(u,p,f,g,y,d);f.transmission>0?i.push(m):f.transparent===!0?r.push(m):t.push(m)}function c(u,p,f,g,y,d){let m=o(u,p,f,g,y,d);f.transmission>0?i.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function l(u,p){t.length>1&&t.sort(u||Y3),i.length>1&&i.sort(p||E0),r.length>1&&r.sort(p||E0)}function h(){for(let u=e,p=n.length;u<p;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Z3(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new C0,n.set(i,[o])):r>=s.length?(o=new C0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function K3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new ot};break;case"SpotLight":t={position:new q,direction:new q,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function J3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var j3=0;function Q3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ev(n){let e=new K3,t=J3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let r=new q,s=new Et,o=new Et;function a(l){let h=0,u=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,y=0,d=0,m=0,S=0,w=0,x=0,M=0,v=0,E=0;l.sort(Q3);for(let b=0,_=l.length;b<_;b++){let A=l[b],N=A.color,B=A.intensity,z=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=N.r*B,u+=N.g*B,p+=N.b*B;else if(A.isLightProbe){for(let T=0;T<9;T++)i.probe[T].addScaledVector(A.sh.coefficients[T],B);E++}else if(A.isDirectionalLight){let T=e.get(A);if(T.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,D=t.get(A);D.shadowIntensity=U.intensity,D.shadowBias=U.bias,D.shadowNormalBias=U.normalBias,D.shadowRadius=U.radius,D.shadowMapSize=U.mapSize,i.directionalShadow[f]=D,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=A.shadow.matrix,S++}i.directional[f]=T,f++}else if(A.isSpotLight){let T=e.get(A);T.position.setFromMatrixPosition(A.matrixWorld),T.color.copy(N).multiplyScalar(B),T.distance=z,T.coneCos=Math.cos(A.angle),T.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),T.decay=A.decay,i.spot[y]=T;let U=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,U.updateMatrices(A),A.castShadow&&v++),i.spotLightMatrix[y]=U.matrix,A.castShadow){let D=t.get(A);D.shadowIntensity=U.intensity,D.shadowBias=U.bias,D.shadowNormalBias=U.normalBias,D.shadowRadius=U.radius,D.shadowMapSize=U.mapSize,i.spotShadow[y]=D,i.spotShadowMap[y]=G,x++}y++}else if(A.isRectAreaLight){let T=e.get(A);T.color.copy(N).multiplyScalar(B),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),i.rectArea[d]=T,d++}else if(A.isPointLight){let T=e.get(A);if(T.color.copy(A.color).multiplyScalar(A.intensity),T.distance=A.distance,T.decay=A.decay,A.castShadow){let U=A.shadow,D=t.get(A);D.shadowIntensity=U.intensity,D.shadowBias=U.bias,D.shadowNormalBias=U.normalBias,D.shadowRadius=U.radius,D.shadowMapSize=U.mapSize,D.shadowCameraNear=U.camera.near,D.shadowCameraFar=U.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=A.shadow.matrix,w++}i.point[g]=T,g++}else if(A.isHemisphereLight){let T=e.get(A);T.skyColor.copy(A.color).multiplyScalar(B),T.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[m]=T,m++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==d||R.hemiLength!==m||R.numDirectionalShadows!==S||R.numPointShadows!==w||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=d,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=x+M-v,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=E,R.directionalLength=f,R.pointLength=g,R.spotLength=y,R.rectAreaLength=d,R.hemiLength=m,R.numDirectionalShadows=S,R.numPointShadows=w,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=E,i.version=j3++)}function c(l,h){let u=0,p=0,f=0,g=0,y=0,d=h.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){let w=l[m];if(w.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),u++}else if(w.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(d),f++}else if(w.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(d),o.identity(),s.copy(w.matrixWorld),s.premultiply(d),o.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(d),y++}}}return{setup:a,setupView:c,state:i}}function R0(n){let e=new ev(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function tv(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new R0(n),e.set(r,[a])):s>=o.length?(a=new R0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iv=`uniform sampler2D shadow_pass;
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
}`;function rv(n,e,t){let i=new fa,r=new pt,s=new pt,o=new Yt,a=new Hc({depthPacking:$p}),c=new Wc,l={},h=t.maxTextureSize,u={[jr]:Wn,[Wn]:jr,[Sn]:Sn},p=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:nv,fragmentShader:iv}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new st(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let m=this.type;this.render=function(v,E,R){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||v.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ss),N.buffers.depth.getReversed()?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=m!==Fr&&this.type===Fr,z=m===Fr&&this.type!==Fr;for(let G=0,T=v.length;G<T;G++){let U=v[G],D=U.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let $=D.getFrameExtents();if(r.multiply($),s.copy(D.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/$.x),r.x=s.x*$.x,D.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/$.y),r.y=s.y*$.y,D.mapSize.y=s.y)),D.map===null||B===!0||z===!0){let be=this.type!==Fr?{minFilter:Bi,magFilter:Bi}:{};D.map!==null&&D.map.dispose(),D.map=new nr(r.x,r.y,be),D.map.texture.name=U.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let Q=D.getViewportCount();for(let be=0;be<Q;be++){let ue=D.getViewport(be);o.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),N.viewport(o),D.updateMatrices(U,be),i=D.getFrustum(),x(E,R,D.camera,U,this.type)}D.isPointLightShadow!==!0&&this.type===Fr&&S(D,R),D.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(b,_,A)};function S(v,E){let R=e.update(y);p.defines.VSM_SAMPLES!==v.blurSamples&&(p.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new nr(r.x,r.y)),p.uniforms.shadow_pass.value=v.map.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(E,null,R,p,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(E,null,R,f,y,null)}function w(v,E,R,b){let _=null,A=R.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(A!==void 0)_=A;else if(_=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let N=_.uuid,B=E.uuid,z=l[N];z===void 0&&(z={},l[N]=z);let G=z[B];G===void 0&&(G=_.clone(),z[B]=G,E.addEventListener("dispose",M)),_=G}if(_.visible=E.visible,_.wireframe=E.wireframe,b===Fr?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=n.properties.get(_);N.light=R}return _}function x(v,E,R,b,_){if(v.visible===!1)return;if(v.layers.test(E.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&_===Fr)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,v.matrixWorld);let B=e.update(v),z=v.material;if(Array.isArray(z)){let G=B.groups;for(let T=0,U=G.length;T<U;T++){let D=G[T],$=z[D.materialIndex];if($&&$.visible){let Q=w(v,$,b,_);v.onBeforeShadow(n,v,E,R,B,Q,D),n.renderBufferDirect(R,null,B,Q,v,D),v.onAfterShadow(n,v,E,R,B,Q,D)}}}else if(z.visible){let G=w(v,z,b,_);v.onBeforeShadow(n,v,E,R,B,G,null),n.renderBufferDirect(R,null,B,G,v,null),v.onAfterShadow(n,v,E,R,B,G,null)}}let N=v.children;for(let B=0,z=N.length;B<z;B++)x(N[B],E,R,b,_)}function M(v){v.target.removeEventListener("dispose",M);for(let R in l){let b=l[R],_=v.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var sv={[nu]:iu,[ru]:au,[su]:lu,[lo]:ou,[iu]:nu,[au]:ru,[lu]:su,[ou]:lo};function ov(n,e){function t(){let V=!1,Me=new Yt,Ce=null,Oe=new Yt(0,0,0,0);return{setMask:function(Le){Ce!==Le&&!V&&(n.colorMask(Le,Le,Le,Le),Ce=Le)},setLocked:function(Le){V=Le},setClear:function(Le,ge,Qe,Ve,ht){ht===!0&&(Le*=Ve,ge*=Ve,Qe*=Ve),Me.set(Le,ge,Qe,Ve),Oe.equals(Me)===!1&&(n.clearColor(Le,ge,Qe,Ve),Oe.copy(Me))},reset:function(){V=!1,Ce=null,Oe.set(-1,0,0,0)}}}function i(){let V=!1,Me=!1,Ce=null,Oe=null,Le=null;return{setReversed:function(ge){if(Me!==ge){let Qe=e.get("EXT_clip_control");ge?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),Me=ge;let Ve=Le;Le=null,this.setClear(Ve)}},getReversed:function(){return Me},setTest:function(ge){ge?se(n.DEPTH_TEST):W(n.DEPTH_TEST)},setMask:function(ge){Ce!==ge&&!V&&(n.depthMask(ge),Ce=ge)},setFunc:function(ge){if(Me&&(ge=sv[ge]),Oe!==ge){switch(ge){case nu:n.depthFunc(n.NEVER);break;case iu:n.depthFunc(n.ALWAYS);break;case ru:n.depthFunc(n.LESS);break;case lo:n.depthFunc(n.LEQUAL);break;case su:n.depthFunc(n.EQUAL);break;case ou:n.depthFunc(n.GEQUAL);break;case au:n.depthFunc(n.GREATER);break;case lu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=ge}},setLocked:function(ge){V=ge},setClear:function(ge){Le!==ge&&(Me&&(ge=1-ge),n.clearDepth(ge),Le=ge)},reset:function(){V=!1,Ce=null,Oe=null,Le=null,Me=!1}}}function r(){let V=!1,Me=null,Ce=null,Oe=null,Le=null,ge=null,Qe=null,Ve=null,ht=null;return{setTest:function(xt){V||(xt?se(n.STENCIL_TEST):W(n.STENCIL_TEST))},setMask:function(xt){Me!==xt&&!V&&(n.stencilMask(xt),Me=xt)},setFunc:function(xt,Lt,tn){(Ce!==xt||Oe!==Lt||Le!==tn)&&(n.stencilFunc(xt,Lt,tn),Ce=xt,Oe=Lt,Le=tn)},setOp:function(xt,Lt,tn){(ge!==xt||Qe!==Lt||Ve!==tn)&&(n.stencilOp(xt,Lt,tn),ge=xt,Qe=Lt,Ve=tn)},setLocked:function(xt){V=xt},setClear:function(xt){ht!==xt&&(n.clearStencil(xt),ht=xt)},reset:function(){V=!1,Me=null,Ce=null,Oe=null,Le=null,ge=null,Qe=null,Ve=null,ht=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,f=[],g=null,y=!1,d=null,m=null,S=null,w=null,x=null,M=null,v=null,E=new ot(0,0,0),R=0,b=!1,_=null,A=null,N=null,B=null,z=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,U=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(D)[1]),T=U>=1):D.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),T=U>=2);let $=null,Q={},be=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),ee=new Yt().fromArray(be),le=new Yt().fromArray(ue);function j(V,Me,Ce,Oe){let Le=new Uint8Array(4),ge=n.createTexture();n.bindTexture(V,ge),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<Ce;Qe++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Le):n.texImage2D(Me+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Le);return ge}let ce={};ce[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(n.DEPTH_TEST),o.setFunc(lo),Ae(!1),ae(ff),se(n.CULL_FACE),Te(ss);function se(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function W(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function de(V,Me){return u[V]!==Me?(n.bindFramebuffer(V,Me),u[V]=Me,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Me),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function F(V,Me){let Ce=f,Oe=!1;if(V){Ce=p.get(Me),Ce===void 0&&(Ce=[],p.set(Me,Ce));let Le=V.textures;if(Ce.length!==Le.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Qe=Le.length;ge<Qe;ge++)Ce[ge]=n.COLOR_ATTACHMENT0+ge;Ce.length=Le.length,Oe=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(Ce)}function Ke(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let ke={[Is]:n.FUNC_ADD,[vp]:n.FUNC_SUBTRACT,[_p]:n.FUNC_REVERSE_SUBTRACT};ke[bp]=n.MIN,ke[Mp]=n.MAX;let Y={[Sp]:n.ZERO,[wp]:n.ONE,[Tp]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[Pp]:n.SRC_ALPHA_SATURATE,[Rp]:n.DST_COLOR,[Ep]:n.DST_ALPHA,[Ap]:n.ONE_MINUS_SRC_COLOR,[Ec]:n.ONE_MINUS_SRC_ALPHA,[Ip]:n.ONE_MINUS_DST_COLOR,[Cp]:n.ONE_MINUS_DST_ALPHA,[Lp]:n.CONSTANT_COLOR,[Dp]:n.ONE_MINUS_CONSTANT_COLOR,[Up]:n.CONSTANT_ALPHA,[kp]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(V,Me,Ce,Oe,Le,ge,Qe,Ve,ht,xt){if(V===ss){y===!0&&(W(n.BLEND),y=!1);return}if(y===!1&&(se(n.BLEND),y=!0),V!==yp){if(V!==d||xt!==b){if((m!==Is||x!==Is)&&(n.blendEquation(n.FUNC_ADD),m=Is,x=Is),xt)switch(V){case ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case os:n.blendFunc(n.ONE,n.ONE);break;case pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,w=null,M=null,v=null,E.set(0,0,0),R=0,d=V,b=xt}return}Le=Le||Me,ge=ge||Ce,Qe=Qe||Oe,(Me!==m||Le!==x)&&(n.blendEquationSeparate(ke[Me],ke[Le]),m=Me,x=Le),(Ce!==S||Oe!==w||ge!==M||Qe!==v)&&(n.blendFuncSeparate(Y[Ce],Y[Oe],Y[ge],Y[Qe]),S=Ce,w=Oe,M=ge,v=Qe),(Ve.equals(E)===!1||ht!==R)&&(n.blendColor(Ve.r,Ve.g,Ve.b,ht),E.copy(Ve),R=ht),d=V,b=!1}function ye(V,Me){V.side===Sn?W(n.CULL_FACE):se(n.CULL_FACE);let Ce=V.side===Wn;Me&&(Ce=!Ce),Ae(Ce),V.blending===ao&&V.transparent===!1?Te(ss):Te(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Oe=V.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):W(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(V){_!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),_=V)}function ae(V){V!==gp?(se(n.CULL_FACE),V!==A&&(V===ff?n.cullFace(n.BACK):V===xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):W(n.CULL_FACE),A=V}function Ee(V){V!==N&&(T&&n.lineWidth(V),N=V)}function pe(V,Me,Ce){V?(se(n.POLYGON_OFFSET_FILL),(B!==Me||z!==Ce)&&(n.polygonOffset(Me,Ce),B=Me,z=Ce)):W(n.POLYGON_OFFSET_FILL)}function Je(V){V?se(n.SCISSOR_TEST):W(n.SCISSOR_TEST)}function ct(V){V===void 0&&(V=n.TEXTURE0+G-1),$!==V&&(n.activeTexture(V),$=V)}function Mt(V,Me,Ce){Ce===void 0&&($===null?Ce=n.TEXTURE0+G-1:Ce=$);let Oe=Q[Ce];Oe===void 0&&(Oe={type:void 0,texture:void 0},Q[Ce]=Oe),(Oe.type!==V||Oe.texture!==Me)&&($!==Ce&&(n.activeTexture(Ce),$=Ce),n.bindTexture(V,Me||ce[V]),Oe.type=V,Oe.texture=Me)}function H(){let V=Q[$];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Re(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ue(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ye(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ne(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function je(V){ee.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ee.copy(V))}function dt(V){le.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),le.copy(V))}function it(V,Me){let Ce=l.get(Me);Ce===void 0&&(Ce=new WeakMap,l.set(Me,Ce));let Oe=Ce.get(V);Oe===void 0&&(Oe=n.getUniformBlockIndex(Me,V.name),Ce.set(V,Oe))}function ze(V,Me){let Oe=l.get(Me).get(V);c.get(Me)!==Oe&&(n.uniformBlockBinding(Me,Oe,V.__bindingPointIndex),c.set(Me,Oe))}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,Q={},u={},p=new WeakMap,f=[],g=null,y=!1,d=null,m=null,S=null,w=null,x=null,M=null,v=null,E=new ot(0,0,0),R=0,b=!1,_=null,A=null,N=null,B=null,z=null,ee.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:se,disable:W,bindFramebuffer:de,drawBuffers:F,useProgram:Ke,setBlending:Te,setMaterial:ye,setFlipSided:Ae,setCullFace:ae,setLineWidth:Ee,setPolygonOffset:pe,setScissorTest:Je,activeTexture:ct,bindTexture:Mt,unbindTexture:H,compressedTexImage2D:L,compressedTexImage3D:ne,texImage2D:He,texImage3D:Ne,updateUBOMapping:it,uniformBlockBinding:ze,texStorage2D:Ue,texStorage3D:Ye,texSubImage2D:Re,texSubImage3D:Pe,compressedTexSubImage2D:Z,compressedTexSubImage3D:$e,scissor:je,viewport:dt,reset:oe}}function av(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(H,L){return f?new OffscreenCanvas(H,L):Qa("canvas")}function y(H,L,ne){let Re=1,Pe=Mt(H);if((Pe.width>ne||Pe.height>ne)&&(Re=ne/Math.max(Pe.width,Pe.height)),Re<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Z=Math.floor(Re*Pe.width),$e=Math.floor(Re*Pe.height);u===void 0&&(u=g(Z,$e));let Ue=L?g(Z,$e):u;return Ue.width=Z,Ue.height=$e,Ue.getContext("2d").drawImage(H,0,0,Z,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Pe.width+"x"+Pe.height+") to ("+Z+"x"+$e+")."),Ue}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Pe.width+"x"+Pe.height+")."),H;return H}function d(H){return H.generateMipmaps}function m(H){n.generateMipmap(H)}function S(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(H,L,ne,Re,Pe=!1){if(H!==null){if(n[H]!==void 0)return n[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Z=L;if(L===n.RED&&(ne===n.FLOAT&&(Z=n.R32F),ne===n.HALF_FLOAT&&(Z=n.R16F),ne===n.UNSIGNED_BYTE&&(Z=n.R8)),L===n.RED_INTEGER&&(ne===n.UNSIGNED_BYTE&&(Z=n.R8UI),ne===n.UNSIGNED_SHORT&&(Z=n.R16UI),ne===n.UNSIGNED_INT&&(Z=n.R32UI),ne===n.BYTE&&(Z=n.R8I),ne===n.SHORT&&(Z=n.R16I),ne===n.INT&&(Z=n.R32I)),L===n.RG&&(ne===n.FLOAT&&(Z=n.RG32F),ne===n.HALF_FLOAT&&(Z=n.RG16F),ne===n.UNSIGNED_BYTE&&(Z=n.RG8)),L===n.RG_INTEGER&&(ne===n.UNSIGNED_BYTE&&(Z=n.RG8UI),ne===n.UNSIGNED_SHORT&&(Z=n.RG16UI),ne===n.UNSIGNED_INT&&(Z=n.RG32UI),ne===n.BYTE&&(Z=n.RG8I),ne===n.SHORT&&(Z=n.RG16I),ne===n.INT&&(Z=n.RG32I)),L===n.RGB_INTEGER&&(ne===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),ne===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),ne===n.UNSIGNED_INT&&(Z=n.RGB32UI),ne===n.BYTE&&(Z=n.RGB8I),ne===n.SHORT&&(Z=n.RGB16I),ne===n.INT&&(Z=n.RGB32I)),L===n.RGBA_INTEGER&&(ne===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),ne===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),ne===n.UNSIGNED_INT&&(Z=n.RGBA32UI),ne===n.BYTE&&(Z=n.RGBA8I),ne===n.SHORT&&(Z=n.RGBA16I),ne===n.INT&&(Z=n.RGBA32I)),L===n.RGB&&ne===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),L===n.RGBA){let $e=Pe?Ja:Jt.getTransfer(Re);ne===n.FLOAT&&(Z=n.RGBA32F),ne===n.HALF_FLOAT&&(Z=n.RGBA16F),ne===n.UNSIGNED_BYTE&&(Z=$e===an?n.SRGB8_ALPHA8:n.RGBA8),ne===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),ne===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(H,L){let ne;return H?L===null||L===Fs||L===pa?ne=n.DEPTH24_STENCIL8:L===sr?ne=n.DEPTH32F_STENCIL8:L===da&&(ne=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Fs||L===pa?ne=n.DEPTH_COMPONENT24:L===sr?ne=n.DEPTH_COMPONENT32F:L===da&&(ne=n.DEPTH_COMPONENT16),ne}function M(H,L){return d(H)===!0||H.isFramebufferTexture&&H.minFilter!==Bi&&H.minFilter!==Hi?Math.log2(Math.max(L.width,L.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?L.mipmaps.length:1}function v(H){let L=H.target;L.removeEventListener("dispose",v),R(L),L.isVideoTexture&&h.delete(L)}function E(H){let L=H.target;L.removeEventListener("dispose",E),_(L)}function R(H){let L=i.get(H);if(L.__webglInit===void 0)return;let ne=H.source,Re=p.get(ne);if(Re){let Pe=Re[L.__cacheKey];Pe.usedTimes--,Pe.usedTimes===0&&b(H),Object.keys(Re).length===0&&p.delete(ne)}i.remove(H)}function b(H){let L=i.get(H);n.deleteTexture(L.__webglTexture);let ne=H.source,Re=p.get(ne);delete Re[L.__cacheKey],o.memory.textures--}function _(H){let L=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let Re=0;Re<6;Re++){if(Array.isArray(L.__webglFramebuffer[Re]))for(let Pe=0;Pe<L.__webglFramebuffer[Re].length;Pe++)n.deleteFramebuffer(L.__webglFramebuffer[Re][Pe]);else n.deleteFramebuffer(L.__webglFramebuffer[Re]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[Re])}else{if(Array.isArray(L.__webglFramebuffer))for(let Re=0;Re<L.__webglFramebuffer.length;Re++)n.deleteFramebuffer(L.__webglFramebuffer[Re]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Re=0;Re<L.__webglColorRenderbuffer.length;Re++)L.__webglColorRenderbuffer[Re]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[Re]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ne=H.textures;for(let Re=0,Pe=ne.length;Re<Pe;Re++){let Z=i.get(ne[Re]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(ne[Re])}i.remove(H)}let A=0;function N(){A=0}function B(){let H=A;return H>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+r.maxTextures),A+=1,H}function z(H){let L=[];return L.push(H.wrapS),L.push(H.wrapT),L.push(H.wrapR||0),L.push(H.magFilter),L.push(H.minFilter),L.push(H.anisotropy),L.push(H.internalFormat),L.push(H.format),L.push(H.type),L.push(H.generateMipmaps),L.push(H.premultiplyAlpha),L.push(H.flipY),L.push(H.unpackAlignment),L.push(H.colorSpace),L.join()}function G(H,L){let ne=i.get(H);if(H.isVideoTexture&&Je(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&ne.__version!==H.version){let Re=H.image;if(Re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(ne,H,L);return}}else H.isExternalTexture&&(ne.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture,n.TEXTURE0+L)}function T(H,L){let ne=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ne.__version!==H.version){ce(ne,H,L);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ne.__webglTexture,n.TEXTURE0+L)}function U(H,L){let ne=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ne.__version!==H.version){ce(ne,H,L);return}t.bindTexture(n.TEXTURE_3D,ne.__webglTexture,n.TEXTURE0+L)}function D(H,L){let ne=i.get(H);if(H.version>0&&ne.__version!==H.version){se(ne,H,L);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture,n.TEXTURE0+L)}let $={[Cc]:n.REPEAT,[Rs]:n.CLAMP_TO_EDGE,[Rc]:n.MIRRORED_REPEAT},Q={[Bi]:n.NEAREST,[Xp]:n.NEAREST_MIPMAP_NEAREST,[bl]:n.NEAREST_MIPMAP_LINEAR,[Hi]:n.LINEAR,[fu]:n.LINEAR_MIPMAP_NEAREST,[Ns]:n.LINEAR_MIPMAP_LINEAR},be={[Zp]:n.NEVER,[t0]:n.ALWAYS,[Kp]:n.LESS,[wf]:n.LEQUAL,[Jp]:n.EQUAL,[e0]:n.GEQUAL,[jp]:n.GREATER,[Qp]:n.NOTEQUAL};function ue(H,L){if(L.type===sr&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Hi||L.magFilter===fu||L.magFilter===bl||L.magFilter===Ns||L.minFilter===Hi||L.minFilter===fu||L.minFilter===bl||L.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,$[L.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,$[L.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,$[L.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,Q[L.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,Q[L.minFilter]),L.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,be[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Bi||L.minFilter!==bl&&L.minFilter!==Ns||L.type===sr&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function ee(H,L){let ne=!1;H.__webglInit===void 0&&(H.__webglInit=!0,L.addEventListener("dispose",v));let Re=L.source,Pe=p.get(Re);Pe===void 0&&(Pe={},p.set(Re,Pe));let Z=z(L);if(Z!==H.__cacheKey){Pe[Z]===void 0&&(Pe[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),Pe[Z].usedTimes++;let $e=Pe[H.__cacheKey];$e!==void 0&&(Pe[H.__cacheKey].usedTimes--,$e.usedTimes===0&&b(L)),H.__cacheKey=Z,H.__webglTexture=Pe[Z].texture}return ne}function le(H,L,ne){return Math.floor(Math.floor(H/ne)/L)}function j(H,L,ne,Re){let Z=H.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,ne,Re,L.data);else{Z.sort((Ne,je)=>Ne.start-je.start);let $e=0;for(let Ne=1;Ne<Z.length;Ne++){let je=Z[$e],dt=Z[Ne],it=je.start+je.count,ze=le(dt.start,L.width,4),oe=le(je.start,L.width,4);dt.start<=it+1&&ze===oe&&le(dt.start+dt.count-1,L.width,4)===ze?je.count=Math.max(je.count,dt.start+dt.count-je.start):(++$e,Z[$e]=dt)}Z.length=$e+1;let Ue=n.getParameter(n.UNPACK_ROW_LENGTH),Ye=n.getParameter(n.UNPACK_SKIP_PIXELS),He=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let Ne=0,je=Z.length;Ne<je;Ne++){let dt=Z[Ne],it=Math.floor(dt.start/4),ze=Math.ceil(dt.count/4),oe=it%L.width,V=Math.floor(it/L.width),Me=ze,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,oe,V,Me,Ce,ne,Re,L.data)}H.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,Ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,He)}}function ce(H,L,ne){let Re=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(Re=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(Re=n.TEXTURE_3D);let Pe=ee(H,L),Z=L.source;t.bindTexture(Re,H.__webglTexture,n.TEXTURE0+ne);let $e=i.get(Z);if(Z.version!==$e.__version||Pe===!0){t.activeTexture(n.TEXTURE0+ne);let Ue=Jt.getPrimaries(Jt.workingColorSpace),Ye=L.colorSpace===ls?null:Jt.getPrimaries(L.colorSpace),He=L.colorSpace===ls||Ue===Ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Ne=y(L.image,!1,r.maxTextureSize);Ne=ct(L,Ne);let je=s.convert(L.format,L.colorSpace),dt=s.convert(L.type),it=w(L.internalFormat,je,dt,L.colorSpace,L.isVideoTexture);ue(Re,L);let ze,oe=L.mipmaps,V=L.isVideoTexture!==!0,Me=$e.__version===void 0||Pe===!0,Ce=Z.dataReady,Oe=M(L,Ne);if(L.isDepthTexture)it=x(L.format===ma,L.type),Me&&(V?t.texStorage2D(n.TEXTURE_2D,1,it,Ne.width,Ne.height):t.texImage2D(n.TEXTURE_2D,0,it,Ne.width,Ne.height,0,je,dt,null));else if(L.isDataTexture)if(oe.length>0){V&&Me&&t.texStorage2D(n.TEXTURE_2D,Oe,it,oe[0].width,oe[0].height);for(let Le=0,ge=oe.length;Le<ge;Le++)ze=oe[Le],V?Ce&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,ze.width,ze.height,je,dt,ze.data):t.texImage2D(n.TEXTURE_2D,Le,it,ze.width,ze.height,0,je,dt,ze.data);L.generateMipmaps=!1}else V?(Me&&t.texStorage2D(n.TEXTURE_2D,Oe,it,Ne.width,Ne.height),Ce&&j(L,Ne,je,dt)):t.texImage2D(n.TEXTURE_2D,0,it,Ne.width,Ne.height,0,je,dt,Ne.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){V&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,it,oe[0].width,oe[0].height,Ne.depth);for(let Le=0,ge=oe.length;Le<ge;Le++)if(ze=oe[Le],L.format!==Ii)if(je!==null)if(V){if(Ce)if(L.layerUpdates.size>0){let Qe=Lf(ze.width,ze.height,L.format,L.type);for(let Ve of L.layerUpdates){let ht=ze.data.subarray(Ve*Qe/ze.data.BYTES_PER_ELEMENT,(Ve+1)*Qe/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,Ve,ze.width,ze.height,1,je,ht)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,0,ze.width,ze.height,Ne.depth,je,ze.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Le,it,ze.width,ze.height,Ne.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Le,0,0,0,ze.width,ze.height,Ne.depth,je,dt,ze.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Le,it,ze.width,ze.height,Ne.depth,0,je,dt,ze.data)}else{V&&Me&&t.texStorage2D(n.TEXTURE_2D,Oe,it,oe[0].width,oe[0].height);for(let Le=0,ge=oe.length;Le<ge;Le++)ze=oe[Le],L.format!==Ii?je!==null?V?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,Le,0,0,ze.width,ze.height,je,ze.data):t.compressedTexImage2D(n.TEXTURE_2D,Le,it,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ce&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,ze.width,ze.height,je,dt,ze.data):t.texImage2D(n.TEXTURE_2D,Le,it,ze.width,ze.height,0,je,dt,ze.data)}else if(L.isDataArrayTexture)if(V){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Oe,it,Ne.width,Ne.height,Ne.depth),Ce)if(L.layerUpdates.size>0){let Le=Lf(Ne.width,Ne.height,L.format,L.type);for(let ge of L.layerUpdates){let Qe=Ne.data.subarray(ge*Le/Ne.data.BYTES_PER_ELEMENT,(ge+1)*Le/Ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,Ne.width,Ne.height,1,je,dt,Qe)}L.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ne.width,Ne.height,Ne.depth,je,dt,Ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,it,Ne.width,Ne.height,Ne.depth,0,je,dt,Ne.data);else if(L.isData3DTexture)V?(Me&&t.texStorage3D(n.TEXTURE_3D,Oe,it,Ne.width,Ne.height,Ne.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ne.width,Ne.height,Ne.depth,je,dt,Ne.data)):t.texImage3D(n.TEXTURE_3D,0,it,Ne.width,Ne.height,Ne.depth,0,je,dt,Ne.data);else if(L.isFramebufferTexture){if(Me)if(V)t.texStorage2D(n.TEXTURE_2D,Oe,it,Ne.width,Ne.height);else{let Le=Ne.width,ge=Ne.height;for(let Qe=0;Qe<Oe;Qe++)t.texImage2D(n.TEXTURE_2D,Qe,it,Le,ge,0,je,dt,null),Le>>=1,ge>>=1}}else if(oe.length>0){if(V&&Me){let Le=Mt(oe[0]);t.texStorage2D(n.TEXTURE_2D,Oe,it,Le.width,Le.height)}for(let Le=0,ge=oe.length;Le<ge;Le++)ze=oe[Le],V?Ce&&t.texSubImage2D(n.TEXTURE_2D,Le,0,0,je,dt,ze):t.texImage2D(n.TEXTURE_2D,Le,it,je,dt,ze);L.generateMipmaps=!1}else if(V){if(Me){let Le=Mt(Ne);t.texStorage2D(n.TEXTURE_2D,Oe,it,Le.width,Le.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,je,dt,Ne)}else t.texImage2D(n.TEXTURE_2D,0,it,je,dt,Ne);d(L)&&m(Re),$e.__version=Z.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function se(H,L,ne){if(L.image.length!==6)return;let Re=ee(H,L),Pe=L.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+ne);let Z=i.get(Pe);if(Pe.version!==Z.__version||Re===!0){t.activeTexture(n.TEXTURE0+ne);let $e=Jt.getPrimaries(Jt.workingColorSpace),Ue=L.colorSpace===ls?null:Jt.getPrimaries(L.colorSpace),Ye=L.colorSpace===ls||$e===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let He=L.isCompressedTexture||L.image[0].isCompressedTexture,Ne=L.image[0]&&L.image[0].isDataTexture,je=[];for(let ge=0;ge<6;ge++)!He&&!Ne?je[ge]=y(L.image[ge],!0,r.maxCubemapSize):je[ge]=Ne?L.image[ge].image:L.image[ge],je[ge]=ct(L,je[ge]);let dt=je[0],it=s.convert(L.format,L.colorSpace),ze=s.convert(L.type),oe=w(L.internalFormat,it,ze,L.colorSpace),V=L.isVideoTexture!==!0,Me=Z.__version===void 0||Re===!0,Ce=Pe.dataReady,Oe=M(L,dt);ue(n.TEXTURE_CUBE_MAP,L);let Le;if(He){V&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,oe,dt.width,dt.height);for(let ge=0;ge<6;ge++){Le=je[ge].mipmaps;for(let Qe=0;Qe<Le.length;Qe++){let Ve=Le[Qe];L.format!==Ii?it!==null?V?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,Ve.width,Ve.height,it,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,oe,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,Ve.width,Ve.height,it,ze,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,oe,Ve.width,Ve.height,0,it,ze,Ve.data)}}}else{if(Le=L.mipmaps,V&&Me){Le.length>0&&Oe++;let ge=Mt(je[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Oe,oe,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ne){V?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,je[ge].width,je[ge].height,it,ze,je[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,je[ge].width,je[ge].height,0,it,ze,je[ge].data);for(let Qe=0;Qe<Le.length;Qe++){let ht=Le[Qe].image[ge].image;V?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,ht.width,ht.height,it,ze,ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,oe,ht.width,ht.height,0,it,ze,ht.data)}}else{V?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,it,ze,je[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,oe,it,ze,je[ge]);for(let Qe=0;Qe<Le.length;Qe++){let Ve=Le[Qe];V?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,it,ze,Ve.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,oe,it,ze,Ve.image[ge])}}}d(L)&&m(n.TEXTURE_CUBE_MAP),Z.__version=Pe.version,L.onUpdate&&L.onUpdate(L)}H.__version=L.version}function W(H,L,ne,Re,Pe,Z){let $e=s.convert(ne.format,ne.colorSpace),Ue=s.convert(ne.type),Ye=w(ne.internalFormat,$e,Ue,ne.colorSpace),He=i.get(L),Ne=i.get(ne);if(Ne.__renderTarget=L,!He.__hasExternalTextures){let je=Math.max(1,L.width>>Z),dt=Math.max(1,L.height>>Z);Pe===n.TEXTURE_3D||Pe===n.TEXTURE_2D_ARRAY?t.texImage3D(Pe,Z,Ye,je,dt,L.depth,0,$e,Ue,null):t.texImage2D(Pe,Z,Ye,je,dt,0,$e,Ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),pe(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,Pe,Ne.__webglTexture,0,Ee(L)):(Pe===n.TEXTURE_2D||Pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Re,Pe,Ne.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(H,L,ne){if(n.bindRenderbuffer(n.RENDERBUFFER,H),L.depthBuffer){let Re=L.depthTexture,Pe=Re&&Re.isDepthTexture?Re.type:null,Z=x(L.stencilBuffer,Pe),$e=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=Ee(L);pe(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue,Z,L.width,L.height):ne?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,Z,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Z,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,$e,n.RENDERBUFFER,H)}else{let Re=L.textures;for(let Pe=0;Pe<Re.length;Pe++){let Z=Re[Pe],$e=s.convert(Z.format,Z.colorSpace),Ue=s.convert(Z.type),Ye=w(Z.internalFormat,$e,Ue,Z.colorSpace),He=Ee(L);ne&&pe(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Ye,L.width,L.height):pe(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He,Ye,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Ye,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function F(H,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Re=i.get(L.depthTexture);Re.__renderTarget=L,(!Re.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),G(L.depthTexture,0);let Pe=Re.__webglTexture,Z=Ee(L);if(L.depthTexture.format===aa)pe(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Pe,0);else if(L.depthTexture.format===ma)pe(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Pe,0);else throw new Error("Unknown depthTexture format")}function Ke(H){let L=i.get(H),ne=H.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==H.depthTexture){let Re=H.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),Re){let Pe=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,Re.removeEventListener("dispose",Pe)};Re.addEventListener("dispose",Pe),L.__depthDisposeCallback=Pe}L.__boundDepthTexture=Re}if(H.depthTexture&&!L.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");let Re=H.texture.mipmaps;Re&&Re.length>0?F(L.__webglFramebuffer[0],H):F(L.__webglFramebuffer,H)}else if(ne){L.__webglDepthbuffer=[];for(let Re=0;Re<6;Re++)if(t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[Re]),L.__webglDepthbuffer[Re]===void 0)L.__webglDepthbuffer[Re]=n.createRenderbuffer(),de(L.__webglDepthbuffer[Re],H,!1);else{let Pe=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=L.__webglDepthbuffer[Re];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,Z)}}else{let Re=H.texture.mipmaps;if(Re&&Re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),de(L.__webglDepthbuffer,H,!1);else{let Pe=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(H,L,ne){let Re=i.get(H);L!==void 0&&W(Re.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ne!==void 0&&Ke(H)}function Y(H){let L=H.texture,ne=i.get(H),Re=i.get(L);H.addEventListener("dispose",E);let Pe=H.textures,Z=H.isWebGLCubeRenderTarget===!0,$e=Pe.length>1;if($e||(Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture()),Re.__version=L.version,o.memory.textures++),Z){ne.__webglFramebuffer=[];for(let Ue=0;Ue<6;Ue++)if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer[Ue]=[];for(let Ye=0;Ye<L.mipmaps.length;Ye++)ne.__webglFramebuffer[Ue][Ye]=n.createFramebuffer()}else ne.__webglFramebuffer[Ue]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Ue=0;Ue<L.mipmaps.length;Ue++)ne.__webglFramebuffer[Ue]=n.createFramebuffer()}else ne.__webglFramebuffer=n.createFramebuffer();if($e)for(let Ue=0,Ye=Pe.length;Ue<Ye;Ue++){let He=i.get(Pe[Ue]);He.__webglTexture===void 0&&(He.__webglTexture=n.createTexture(),o.memory.textures++)}if(H.samples>0&&pe(H)===!1){ne.__webglMultisampledFramebuffer=n.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Ue=0;Ue<Pe.length;Ue++){let Ye=Pe[Ue];ne.__webglColorRenderbuffer[Ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ne.__webglColorRenderbuffer[Ue]);let He=s.convert(Ye.format,Ye.colorSpace),Ne=s.convert(Ye.type),je=w(Ye.internalFormat,He,Ne,Ye.colorSpace,H.isXRRenderTarget===!0),dt=Ee(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,je,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,ne.__webglColorRenderbuffer[Ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(ne.__webglDepthRenderbuffer=n.createRenderbuffer(),de(ne.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Re.__webglTexture),ue(n.TEXTURE_CUBE_MAP,L);for(let Ue=0;Ue<6;Ue++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ye=0;Ye<L.mipmaps.length;Ye++)W(ne.__webglFramebuffer[Ue][Ye],H,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Ye);else W(ne.__webglFramebuffer[Ue],H,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0);d(L)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let Ue=0,Ye=Pe.length;Ue<Ye;Ue++){let He=Pe[Ue],Ne=i.get(He),je=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(je=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(je,Ne.__webglTexture),ue(je,He),W(ne.__webglFramebuffer,H,He,n.COLOR_ATTACHMENT0+Ue,je,0),d(He)&&m(je)}t.unbindTexture()}else{let Ue=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ue=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ue,Re.__webglTexture),ue(Ue,L),L.mipmaps&&L.mipmaps.length>0)for(let Ye=0;Ye<L.mipmaps.length;Ye++)W(ne.__webglFramebuffer[Ye],H,L,n.COLOR_ATTACHMENT0,Ue,Ye);else W(ne.__webglFramebuffer,H,L,n.COLOR_ATTACHMENT0,Ue,0);d(L)&&m(Ue),t.unbindTexture()}H.depthBuffer&&Ke(H)}function Te(H){let L=H.textures;for(let ne=0,Re=L.length;ne<Re;ne++){let Pe=L[ne];if(d(Pe)){let Z=S(H),$e=i.get(Pe).__webglTexture;t.bindTexture(Z,$e),m(Z),t.unbindTexture()}}}let ye=[],Ae=[];function ae(H){if(H.samples>0){if(pe(H)===!1){let L=H.textures,ne=H.width,Re=H.height,Pe=n.COLOR_BUFFER_BIT,Z=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$e=i.get(H),Ue=L.length>1;if(Ue)for(let He=0;He<L.length;He++)t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer);let Ye=H.texture.mipmaps;Ye&&Ye.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let He=0;He<L.length;He++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(Pe|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(Pe|=n.STENCIL_BUFFER_BIT)),Ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,$e.__webglColorRenderbuffer[He]);let Ne=i.get(L[He]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,ne,Re,0,0,ne,Re,Pe,n.NEAREST),c===!0&&(ye.length=0,Ae.length=0,ye.push(n.COLOR_ATTACHMENT0+He),H.depthBuffer&&H.resolveDepthBuffer===!1&&(ye.push(Z),Ae.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ue)for(let He=0;He<L.length;He++){t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.RENDERBUFFER,$e.__webglColorRenderbuffer[He]);let Ne=i.get(L[He]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,$e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+He,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&c){let L=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function Ee(H){return Math.min(r.maxSamples,H.samples)}function pe(H){let L=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Je(H){let L=o.render.frame;h.get(H)!==L&&(h.set(H,L),H.update())}function ct(H,L){let ne=H.colorSpace,Re=H.format,Pe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ne!==Qr&&ne!==ls&&(Jt.getTransfer(ne)===an?(Re!==Ii||Pe!==wr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),L}function Mt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=T,this.setTexture3D=U,this.setTextureCube=D,this.rebindTextures=ke,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=W,this.useMultisampledRTT=pe}function lv(n,e){function t(i,r=ls){let s,o=Jt.getTransfer(r);if(i===wr)return n.UNSIGNED_BYTE;if(i===pu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===mu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xf)return n.BYTE;if(i===yf)return n.SHORT;if(i===da)return n.UNSIGNED_SHORT;if(i===du)return n.INT;if(i===Fs)return n.UNSIGNED_INT;if(i===sr)return n.FLOAT;if(i===Bs)return n.HALF_FLOAT;if(i===_f)return n.ALPHA;if(i===bf)return n.RGB;if(i===Ii)return n.RGBA;if(i===aa)return n.DEPTH_COMPONENT;if(i===ma)return n.DEPTH_STENCIL;if(i===gu)return n.RED;if(i===xu)return n.RED_INTEGER;if(i===Mf)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===Ml||i===Sl||i===wl||i===Tl)if(o===an)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ml)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ml)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_u||i===bu||i===Mu||i===Su)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_u)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Su)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wu||i===Tu||i===Au)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===wu||i===Tu)return o===an?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Au)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eu||i===Cu||i===Ru||i===Iu||i===Pu||i===Lu||i===Du||i===Uu||i===ku||i===Nu||i===Fu||i===Bu||i===Ou||i===zu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Eu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ru)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Iu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Du)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ku)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ou)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zu)return o===an?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===Vu||i===Gu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Al)return o===an?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sf||i===Hu||i===Wu||i===Xu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Al)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ku=class extends Ei{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,Xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ku(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gi({vertexShader:cv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qf=class extends es{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,p=null,f=null,g=null,y=new Xf,d={},m=t.getContextAttributes(),S=null,w=null,x=[],M=[],v=new pt,E=null,R=new Fn;R.viewport=new Yt;let b=new Fn;b.viewport=new Yt;let _=[R,b],A=new eu,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ce=x[j];return ce===void 0&&(ce=new ua,x[j]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(j){let ce=x[j];return ce===void 0&&(ce=new ua,x[j]=ce),ce.getGripSpace()},this.getHand=function(j){let ce=x[j];return ce===void 0&&(ce=new ua,x[j]=ce),ce.getHandSpace()};function z(j){let ce=M.indexOf(j.inputSource);if(ce===-1)return;let se=x[ce];se!==void 0&&(se.update(j.inputSource,j.frame,l||o),se.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",T);for(let j=0;j<x.length;j++){let ce=M[j];ce!==null&&(M[j]=null,x[j].disconnect(ce))}N=null,B=null,y.reset();for(let j in d)delete d[j];e.setRenderTarget(S),f=null,p=null,u=null,r=null,w=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",G),r.addEventListener("inputsourceschange",T),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),typeof XRWebGLBinding<"u"&&(u=new XRWebGLBinding(r,t)),u!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,W=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?ma:aa,W=m.stencil?pa:Fs);let F={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};p=u.createProjectionLayer(F),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new nr(p.textureWidth,p.textureHeight,{format:Ii,type:wr,depthTexture:new ll(p.textureWidth,p.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new nr(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:wr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function T(j){for(let ce=0;ce<j.removed.length;ce++){let se=j.removed[ce],W=M.indexOf(se);W>=0&&(M[W]=null,x[W].disconnect(se))}for(let ce=0;ce<j.added.length;ce++){let se=j.added[ce],W=M.indexOf(se);if(W===-1){for(let F=0;F<x.length;F++)if(F>=M.length){M.push(se),W=F;break}else if(M[F]===null){M[F]=se,W=F;break}if(W===-1)break}let de=x[W];de&&de.connect(se)}}let U=new q,D=new q;function $(j,ce,se){U.setFromMatrixPosition(ce.matrixWorld),D.setFromMatrixPosition(se.matrixWorld);let W=U.distanceTo(D),de=ce.projectionMatrix.elements,F=se.projectionMatrix.elements,Ke=de[14]/(de[10]-1),ke=de[14]/(de[10]+1),Y=(de[9]+1)/de[5],Te=(de[9]-1)/de[5],ye=(de[8]-1)/de[0],Ae=(F[8]+1)/F[0],ae=Ke*ye,Ee=Ke*Ae,pe=W/(-ye+Ae),Je=pe*-ye;if(ce.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Je),j.translateZ(pe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),de[10]===-1)j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let ct=Ke+pe,Mt=ke+pe,H=ae-Je,L=Ee+(W-Je),ne=Y*ke/Mt*ct,Re=Te*ke/Mt*ct;j.projectionMatrix.makePerspective(H,L,ne,Re,ct,Mt),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Q(j,ce){ce===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ce.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ce=j.near,se=j.far;y.texture!==null&&(y.depthNear>0&&(ce=y.depthNear),y.depthFar>0&&(se=y.depthFar)),A.near=b.near=R.near=ce,A.far=b.far=R.far=se,(N!==A.near||B!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),N=A.near,B=A.far),A.layers.mask=j.layers.mask|6,R.layers.mask=A.layers.mask&3,b.layers.mask=A.layers.mask&5;let W=j.parent,de=A.cameras;Q(A,W);for(let F=0;F<de.length;F++)Q(de[F],W);de.length===2?$(A,R,b):A.projectionMatrix.copy(R.projectionMatrix),be(j,A,W)};function be(j,ce,se){se===null?j.matrix.copy(ce.matrixWorld):(j.matrix.copy(se.matrixWorld),j.matrix.invert(),j.matrix.multiply(ce.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ce.projectionMatrix),j.projectionMatrixInverse.copy(ce.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=co*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(j){c=j,p!==null&&(p.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(A)},this.getCameraTexture=function(j){return d[j]};let ue=null;function ee(j,ce){if(h=ce.getViewerPose(l||o),g=ce,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let W=!1;se.length!==A.cameras.length&&(A.cameras.length=0,W=!0);for(let ke=0;ke<se.length;ke++){let Y=se[ke],Te=null;if(f!==null)Te=f.getViewport(Y);else{let Ae=u.getViewSubImage(p,Y);Te=Ae.viewport,ke===0&&(e.setRenderTargetTextures(w,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(w))}let ye=_[ke];ye===void 0&&(ye=new Fn,ye.layers.enable(ke),ye.viewport=new Yt,_[ke]=ye),ye.matrix.fromArray(Y.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Y.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Te.x,Te.y,Te.width,Te.height),ke===0&&(A.matrix.copy(ye.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),W===!0&&A.cameras.push(ye)}let de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let ke=u.getDepthInformation(se[0]);ke&&ke.isValid&&ke.texture&&y.init(ke,r.renderState)}if(de&&de.includes("camera-access")&&(e.state.unbindTexture(),u))for(let ke=0;ke<se.length;ke++){let Y=se[ke].camera;if(Y){let Te=d[Y];Te||(Te=new Ku,d[Y]=Te);let ye=u.getCameraImage(Y);Te.sourceTexture=ye}}}for(let se=0;se<x.length;se++){let W=M[se],de=x[se];W!==null&&de!==void 0&&de.update(W,ce,l||o)}ue&&ue(j,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),g=null}let le=new I0;le.setAnimationLoop(ee),this.setAnimationLoop=function(j){ue=j},this.dispose=function(){}}},Mo=new Gn,hv=new Et;function fv(n,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Cf(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function r(d,m,S,w,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(d,m):m.isMeshToonMaterial?(s(d,m),u(d,m)):m.isMeshPhongMaterial?(s(d,m),h(d,m)):m.isMeshStandardMaterial?(s(d,m),p(d,m),m.isMeshPhysicalMaterial&&f(d,m,x)):m.isMeshMatcapMaterial?(s(d,m),g(d,m)):m.isMeshDepthMaterial?s(d,m):m.isMeshDistanceMaterial?(s(d,m),y(d,m)):m.isMeshNormalMaterial?s(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,S,w):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Wn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Wn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let S=e.get(m),w=S.envMap,x=S.envMapRotation;w&&(d.envMap.value=w,Mo.copy(x),Mo.x*=-1,Mo.y*=-1,Mo.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Mo.y*=-1,Mo.z*=-1),d.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(Mo)),d.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,S,w){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*S,d.scale.value=w*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function p(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function f(d,m,S){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=S.texture,d.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function y(d,m){let S=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(S.matrixWorld),d.nearDistance.value=S.shadow.camera.near,d.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function dv(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,w){let x=w.program;i.uniformBlockBinding(S,x)}function l(S,w){let x=r[S.id];x===void 0&&(g(S),x=h(S),r[S.id]=x,S.addEventListener("dispose",d));let M=w.program;i.updateUBOMapping(S,M);let v=e.render.frame;s[S.id]!==v&&(p(S),s[S.id]=v)}function h(S){let w=u();S.__bindingPointIndex=w;let x=n.createBuffer(),M=S.__size,v=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,x),x}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let w=r[S.id],x=S.uniforms,M=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let v=0,E=x.length;v<E;v++){let R=Array.isArray(x[v])?x[v]:[x[v]];for(let b=0,_=R.length;b<_;b++){let A=R[b];if(f(A,v,b,M)===!0){let N=A.__offset,B=Array.isArray(A.value)?A.value:[A.value],z=0;for(let G=0;G<B.length;G++){let T=B[G],U=y(T);typeof T=="number"||typeof T=="boolean"?(A.__data[0]=T,n.bufferSubData(n.UNIFORM_BUFFER,N+z,A.__data)):T.isMatrix3?(A.__data[0]=T.elements[0],A.__data[1]=T.elements[1],A.__data[2]=T.elements[2],A.__data[3]=0,A.__data[4]=T.elements[3],A.__data[5]=T.elements[4],A.__data[6]=T.elements[5],A.__data[7]=0,A.__data[8]=T.elements[6],A.__data[9]=T.elements[7],A.__data[10]=T.elements[8],A.__data[11]=0):(T.toArray(A.__data,z),z+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,w,x,M){let v=S.value,E=w+"_"+x;if(M[E]===void 0)return typeof v=="number"||typeof v=="boolean"?M[E]=v:M[E]=v.clone(),!0;{let R=M[E];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return M[E]=v,!0}else if(R.equals(v)===!1)return R.copy(v),!0}return!1}function g(S){let w=S.uniforms,x=0,M=16;for(let E=0,R=w.length;E<R;E++){let b=Array.isArray(w[E])?w[E]:[w[E]];for(let _=0,A=b.length;_<A;_++){let N=b[_],B=Array.isArray(N.value)?N.value:[N.value];for(let z=0,G=B.length;z<G;z++){let T=B[z],U=y(T),D=x%M,$=D%U.boundary,Q=D+$;x+=$,Q!==0&&M-Q<U.storage&&(x+=M-Q),N.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=U.storage}}}let v=x%M;return v>0&&(x+=M-v),S.__size=x,S.__cache={},this}function y(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function d(S){let w=S.target;w.removeEventListener("dispose",d);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}var Ju=class{constructor(e={}){let{canvas:t=n0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),d=null,m=null,S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Mn;let v=0,E=0,R=null,b=-1,_=null,A=new Yt,N=new Yt,B=null,z=new ot(0),G=0,T=t.width,U=t.height,D=1,$=null,Q=null,be=new Yt(0,0,T,U),ue=new Yt(0,0,T,U),ee=!1,le=new fa,j=!1,ce=!1,se=new Et,W=new q,de=new Yt,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function ke(){return R===null?D:1}let Y=i;function Te(P,te){return t.getContext(P,te)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),Y===null){let te="webgl2";if(Y=Te(te,P),Y===null)throw Te(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ye,Ae,ae,Ee,pe,Je,ct,Mt,H,L,ne,Re,Pe,Z,$e,Ue,Ye,He,Ne,je,dt,it,ze,oe;function V(){ye=new Py(Y),ye.init(),it=new lv(Y,ye),Ae=new wy(Y,ye,e,it),ae=new ov(Y,ye),Ae.reversedDepthBuffer&&p&&ae.buffers.depth.setReversed(!0),Ee=new Uy(Y),pe=new $3,Je=new av(Y,ye,ae,pe,Ae,it,Ee),ct=new Ay(x),Mt=new Iy(x),H=new z2(Y),ze=new My(Y,H),L=new Ly(Y,H,Ee,ze),ne=new Ny(Y,L,H,Ee),Ne=new ky(Y,Ae,Je),Ue=new Ty(pe),Re=new q3(x,ct,Mt,ye,Ae,ze,Ue),Pe=new fv(x,pe),Z=new Z3,$e=new tv(ye),He=new by(x,ct,Mt,ae,ne,f,c),Ye=new rv(x,ne,Ae),oe=new dv(Y,Ee,Ae,ae),je=new Sy(Y,ye,Ee),dt=new Dy(Y,ye,Ee),Ee.programs=Re.programs,x.capabilities=Ae,x.extensions=ye,x.properties=pe,x.renderLists=Z,x.shadowMap=Ye,x.state=ae,x.info=Ee}V();let Me=new qf(x,Y);this.xr=Me,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let P=ye.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ye.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(P){P!==void 0&&(D=P,this.setSize(T,U,!1))},this.getSize=function(P){return P.set(T,U)},this.setSize=function(P,te,ie=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=P,U=te,t.width=Math.floor(P*D),t.height=Math.floor(te*D),ie===!0&&(t.style.width=P+"px",t.style.height=te+"px"),this.setViewport(0,0,P,te)},this.getDrawingBufferSize=function(P){return P.set(T*D,U*D).floor()},this.setDrawingBufferSize=function(P,te,ie){T=P,U=te,D=ie,t.width=Math.floor(P*ie),t.height=Math.floor(te*ie),this.setViewport(0,0,P,te)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(be)},this.setViewport=function(P,te,ie,re){P.isVector4?be.set(P.x,P.y,P.z,P.w):be.set(P,te,ie,re),ae.viewport(A.copy(be).multiplyScalar(D).round())},this.getScissor=function(P){return P.copy(ue)},this.setScissor=function(P,te,ie,re){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,te,ie,re),ae.scissor(N.copy(ue).multiplyScalar(D).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(P){ae.setScissorTest(ee=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){Q=P},this.getClearColor=function(P){return P.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(P=!0,te=!0,ie=!0){let re=0;if(P){let k=!1;if(R!==null){let he=R.texture.format;k=he===vu||he===yu||he===xu}if(k){let he=R.texture.type,ve=he===wr||he===Fs||he===da||he===pa||he===pu||he===mu,J=He.getClearColor(),xe=He.getClearAlpha(),X=J.r,me=J.g,we=J.b;ve?(g[0]=X,g[1]=me,g[2]=we,g[3]=xe,Y.clearBufferuiv(Y.COLOR,0,g)):(y[0]=X,y[1]=me,y[2]=we,y[3]=xe,Y.clearBufferiv(Y.COLOR,0,y))}else re|=Y.COLOR_BUFFER_BIT}te&&(re|=Y.DEPTH_BUFFER_BIT),ie&&(re|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),He.dispose(),Z.dispose(),$e.dispose(),pe.dispose(),ct.dispose(),Mt.dispose(),ne.dispose(),ze.dispose(),oe.dispose(),Re.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",tn),Me.removeEventListener("sessionend",_n),Tt.stop()};function Ce(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=Ee.autoReset,te=Ye.enabled,ie=Ye.autoUpdate,re=Ye.needsUpdate,k=Ye.type;V(),Ee.autoReset=P,Ye.enabled=te,Ye.autoUpdate=ie,Ye.needsUpdate=re,Ye.type=k}function Le(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ge(P){let te=P.target;te.removeEventListener("dispose",ge),Qe(te)}function Qe(P){Ve(P),pe.remove(P)}function Ve(P){let te=pe.get(P).programs;te!==void 0&&(te.forEach(function(ie){Re.releaseProgram(ie)}),P.isShaderMaterial&&Re.releaseShaderCache(P))}this.renderBufferDirect=function(P,te,ie,re,k,he){te===null&&(te=F);let ve=k.isMesh&&k.matrixWorld.determinant()<0,J=Be(P,te,ie,re,k);ae.setMaterial(re,ve);let xe=ie.index,X=1;if(re.wireframe===!0){if(xe=L.getWireframeAttribute(ie),xe===void 0)return;X=2}let me=ie.drawRange,we=ie.attributes.position,De=me.start*X,qe=(me.start+me.count)*X;he!==null&&(De=Math.max(De,he.start*X),qe=Math.min(qe,(he.start+he.count)*X)),xe!==null?(De=Math.max(De,0),qe=Math.min(qe,xe.count)):we!=null&&(De=Math.max(De,0),qe=Math.min(qe,we.count));let tt=qe-De;if(tt<0||tt===1/0)return;ze.setup(k,re,J,ie,xe);let yt,bt=je;if(xe!==null&&(yt=H.get(xe),bt=dt,bt.setIndex(yt)),k.isMesh)re.wireframe===!0?(ae.setLineWidth(re.wireframeLinewidth*ke()),bt.setMode(Y.LINES)):bt.setMode(Y.TRIANGLES);else if(k.isLine){let ft=re.linewidth;ft===void 0&&(ft=1),ae.setLineWidth(ft*ke()),k.isLineSegments?bt.setMode(Y.LINES):k.isLineLoop?bt.setMode(Y.LINE_LOOP):bt.setMode(Y.LINE_STRIP)}else k.isPoints?bt.setMode(Y.POINTS):k.isSprite&&bt.setMode(Y.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)uo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))bt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ft=k._multiDrawStarts,$t=k._multiDrawCounts,kt=k._multiDrawCount,Rn=xe?H.get(xe).bytesPerElement:1,gr=pe.get(re).currentProgram.getUniforms();for(let ii=0;ii<kt;ii++)gr.setValue(Y,"_gl_DrawID",ii),bt.render(ft[ii]/Rn,$t[ii])}else if(k.isInstancedMesh)bt.renderInstances(De,tt,k.count);else if(ie.isInstancedBufferGeometry){let ft=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,$t=Math.min(ie.instanceCount,ft);bt.renderInstances(De,tt,$t)}else bt.render(De,tt)};function ht(P,te,ie){P.transparent===!0&&P.side===Sn&&P.forceSinglePass===!1?(P.side=Wn,P.needsUpdate=!0,rn(P,te,ie),P.side=jr,P.needsUpdate=!0,rn(P,te,ie),P.side=Sn):rn(P,te,ie)}this.compile=function(P,te,ie=null){ie===null&&(ie=P),m=$e.get(ie),m.init(te),w.push(m),ie.traverseVisible(function(k){k.isLight&&k.layers.test(te.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),P!==ie&&P.traverseVisible(function(k){k.isLight&&k.layers.test(te.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let re=new Set;return P.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let he=k.material;if(he)if(Array.isArray(he))for(let ve=0;ve<he.length;ve++){let J=he[ve];ht(J,ie,k),re.add(J)}else ht(he,ie,k),re.add(he)}),m=w.pop(),re},this.compileAsync=function(P,te,ie=null){let re=this.compile(P,te,ie);return new Promise(k=>{function he(){if(re.forEach(function(ve){pe.get(ve).currentProgram.isReady()&&re.delete(ve)}),re.size===0){k(P);return}setTimeout(he,10)}ye.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let xt=null;function Lt(P){xt&&xt(P)}function tn(){Tt.stop()}function _n(){Tt.start()}let Tt=new I0;Tt.setAnimationLoop(Lt),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(P){xt=P,Me.setAnimationLoop(P),P===null?Tt.stop():Tt.start()},Me.addEventListener("sessionstart",tn),Me.addEventListener("sessionend",_n),this.render=function(P,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(te),te=Me.getCamera()),P.isScene===!0&&P.onBeforeRender(x,P,te,R),m=$e.get(P,w.length),m.init(te),w.push(m),se.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),le.setFromProjectionMatrix(se,br,te.reversedDepth),ce=this.localClippingEnabled,j=Ue.init(this.clippingPlanes,ce),d=Z.get(P,S.length),d.init(),S.push(d),Me.enabled===!0&&Me.isPresenting===!0){let he=x.xr.getDepthSensingMesh();he!==null&&Qt(he,te,-1/0,x.sortObjects)}Qt(P,te,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort($,Q),Ke=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Ke&&He.addToRenderList(d,P),this.info.render.frame++,j===!0&&Ue.beginShadows();let ie=m.state.shadowsArray;Ye.render(ie,P,te),j===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=d.opaque,k=d.transmissive;if(m.setupLights(),te.isArrayCamera){let he=te.cameras;if(k.length>0)for(let ve=0,J=he.length;ve<J;ve++){let xe=he[ve];cn(re,k,P,xe)}Ke&&He.render(P);for(let ve=0,J=he.length;ve<J;ve++){let xe=he[ve];Kt(d,P,xe,xe.viewport)}}else k.length>0&&cn(re,k,P,te),Ke&&He.render(P),Kt(d,P,te);R!==null&&E===0&&(Je.updateMultisampleRenderTarget(R),Je.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(x,P,te),ze.resetDefaultState(),b=-1,_=null,w.pop(),w.length>0?(m=w[w.length-1],j===!0&&Ue.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?d=S[S.length-1]:d=null};function Qt(P,te,ie,re){if(P.visible===!1)return;if(P.layers.test(te.layers)){if(P.isGroup)ie=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(te);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||le.intersectsSprite(P)){re&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(se);let ve=ne.update(P),J=P.material;J.visible&&d.push(P,ve,J,ie,de.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||le.intersectsObject(P))){let ve=ne.update(P),J=P.material;if(re&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),de.copy(ve.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(se)),Array.isArray(J)){let xe=ve.groups;for(let X=0,me=xe.length;X<me;X++){let we=xe[X],De=J[we.materialIndex];De&&De.visible&&d.push(P,ve,De,ie,de.z,we)}}else J.visible&&d.push(P,ve,J,ie,de.z,null)}}let he=P.children;for(let ve=0,J=he.length;ve<J;ve++)Qt(he[ve],te,ie,re)}function Kt(P,te,ie,re){let k=P.opaque,he=P.transmissive,ve=P.transparent;m.setupLightsView(ie),j===!0&&Ue.setGlobalState(x.clippingPlanes,ie),re&&ae.viewport(A.copy(re)),k.length>0&&An(k,te,ie),he.length>0&&An(he,te,ie),ve.length>0&&An(ve,te,ie),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function cn(P,te,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new nr(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?Bs:wr,minFilter:Ns,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let he=m.state.transmissionRenderTarget[re.id],ve=re.viewport||A;he.setSize(ve.z*x.transmissionResolutionScale,ve.w*x.transmissionResolutionScale);let J=x.getRenderTarget(),xe=x.getActiveCubeFace(),X=x.getActiveMipmapLevel();x.setRenderTarget(he),x.getClearColor(z),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),Ke&&He.render(ie);let me=x.toneMapping;x.toneMapping=as;let we=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),j===!0&&Ue.setGlobalState(x.clippingPlanes,re),An(P,ie,re),Je.updateMultisampleRenderTarget(he),Je.updateRenderTargetMipmap(he),ye.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let qe=0,tt=te.length;qe<tt;qe++){let yt=te[qe],bt=yt.object,ft=yt.geometry,$t=yt.material,kt=yt.group;if($t.side===Sn&&bt.layers.test(re.layers)){let Rn=$t.side;$t.side=Wn,$t.needsUpdate=!0,mr(bt,ie,re,ft,$t,kt),$t.side=Rn,$t.needsUpdate=!0,De=!0}}De===!0&&(Je.updateMultisampleRenderTarget(he),Je.updateRenderTargetMipmap(he))}x.setRenderTarget(J,xe,X),x.setClearColor(z,G),we!==void 0&&(re.viewport=we),x.toneMapping=me}function An(P,te,ie){let re=te.isScene===!0?te.overrideMaterial:null;for(let k=0,he=P.length;k<he;k++){let ve=P[k],J=ve.object,xe=ve.geometry,X=ve.group,me=ve.material;me.allowOverride===!0&&re!==null&&(me=re),J.layers.test(ie.layers)&&mr(J,te,ie,xe,me,X)}}function mr(P,te,ie,re,k,he){P.onBeforeRender(x,te,ie,re,k,he),P.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),k.onBeforeRender(x,te,ie,re,P,he),k.transparent===!0&&k.side===Sn&&k.forceSinglePass===!1?(k.side=Wn,k.needsUpdate=!0,x.renderBufferDirect(ie,te,re,k,P,he),k.side=jr,k.needsUpdate=!0,x.renderBufferDirect(ie,te,re,k,P,he),k.side=Sn):x.renderBufferDirect(ie,te,re,k,P,he),P.onAfterRender(x,te,ie,re,k,he)}function rn(P,te,ie){te.isScene!==!0&&(te=F);let re=pe.get(P),k=m.state.lights,he=m.state.shadowsArray,ve=k.state.version,J=Re.getParameters(P,k.state,he,te,ie),xe=Re.getProgramCacheKey(J),X=re.programs;re.environment=P.isMeshStandardMaterial?te.environment:null,re.fog=te.fog,re.envMap=(P.isMeshStandardMaterial?Mt:ct).get(P.envMap||re.environment),re.envMapRotation=re.environment!==null&&P.envMap===null?te.environmentRotation:P.envMapRotation,X===void 0&&(P.addEventListener("dispose",ge),X=new Map,re.programs=X);let me=X.get(xe);if(me!==void 0){if(re.currentProgram===me&&re.lightsStateVersion===ve)return Xe(P,J),me}else J.uniforms=Re.getUniforms(P),P.onBeforeCompile(J,x),me=Re.acquireProgram(J,xe),X.set(xe,me),re.uniforms=J.uniforms;let we=re.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(we.clippingPlanes=Ue.uniform),Xe(P,J),re.needsLights=et(P),re.lightsStateVersion=ve,re.needsLights&&(we.ambientLightColor.value=k.state.ambient,we.lightProbe.value=k.state.probe,we.directionalLights.value=k.state.directional,we.directionalLightShadows.value=k.state.directionalShadow,we.spotLights.value=k.state.spot,we.spotLightShadows.value=k.state.spotShadow,we.rectAreaLights.value=k.state.rectArea,we.ltc_1.value=k.state.rectAreaLTC1,we.ltc_2.value=k.state.rectAreaLTC2,we.pointLights.value=k.state.point,we.pointLightShadows.value=k.state.pointShadow,we.hemisphereLights.value=k.state.hemi,we.directionalShadowMap.value=k.state.directionalShadowMap,we.directionalShadowMatrix.value=k.state.directionalShadowMatrix,we.spotShadowMap.value=k.state.spotShadowMap,we.spotLightMatrix.value=k.state.spotLightMatrix,we.spotLightMap.value=k.state.spotLightMap,we.pointShadowMap.value=k.state.pointShadowMap,we.pointShadowMatrix.value=k.state.pointShadowMatrix),re.currentProgram=me,re.uniformsList=null,me}function Fe(P){if(P.uniformsList===null){let te=P.currentProgram.getUniforms();P.uniformsList=va.seqWithValue(te.seq,P.uniforms)}return P.uniformsList}function Xe(P,te){let ie=pe.get(P);ie.outputColorSpace=te.outputColorSpace,ie.batching=te.batching,ie.batchingColor=te.batchingColor,ie.instancing=te.instancing,ie.instancingColor=te.instancingColor,ie.instancingMorph=te.instancingMorph,ie.skinning=te.skinning,ie.morphTargets=te.morphTargets,ie.morphNormals=te.morphNormals,ie.morphColors=te.morphColors,ie.morphTargetsCount=te.morphTargetsCount,ie.numClippingPlanes=te.numClippingPlanes,ie.numIntersection=te.numClipIntersection,ie.vertexAlphas=te.vertexAlphas,ie.vertexTangents=te.vertexTangents,ie.toneMapping=te.toneMapping}function Be(P,te,ie,re,k){te.isScene!==!0&&(te=F),Je.resetTextureUnits();let he=te.fog,ve=re.isMeshStandardMaterial?te.environment:null,J=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Qr,xe=(re.isMeshStandardMaterial?Mt:ct).get(re.envMap||ve),X=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,me=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),we=!!ie.morphAttributes.position,De=!!ie.morphAttributes.normal,qe=!!ie.morphAttributes.color,tt=as;re.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(tt=x.toneMapping);let yt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,bt=yt!==void 0?yt.length:0,ft=pe.get(re),$t=m.state.lights;if(j===!0&&(ce===!0||P!==_)){let Jn=P===_&&re.id===b;Ue.setState(re,P,Jn)}let kt=!1;re.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==$t.state.version||ft.outputColorSpace!==J||k.isBatchedMesh&&ft.batching===!1||!k.isBatchedMesh&&ft.batching===!0||k.isBatchedMesh&&ft.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ft.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ft.instancing===!1||!k.isInstancedMesh&&ft.instancing===!0||k.isSkinnedMesh&&ft.skinning===!1||!k.isSkinnedMesh&&ft.skinning===!0||k.isInstancedMesh&&ft.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ft.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ft.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ft.instancingMorph===!1&&k.morphTexture!==null||ft.envMap!==xe||re.fog===!0&&ft.fog!==he||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==Ue.numPlanes||ft.numIntersection!==Ue.numIntersection)||ft.vertexAlphas!==X||ft.vertexTangents!==me||ft.morphTargets!==we||ft.morphNormals!==De||ft.morphColors!==qe||ft.toneMapping!==tt||ft.morphTargetsCount!==bt)&&(kt=!0):(kt=!0,ft.__version=re.version);let Rn=ft.currentProgram;kt===!0&&(Rn=rn(re,te,k));let gr=!1,ii=!1,Qi=!1,fn=Rn.getUniforms(),ri=ft.uniforms;if(ae.useProgram(Rn.program)&&(gr=!0,ii=!0,Qi=!0),re.id!==b&&(b=re.id,ii=!0),gr||_!==P){ae.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),fn.setValue(Y,"projectionMatrix",P.projectionMatrix),fn.setValue(Y,"viewMatrix",P.matrixWorldInverse);let kn=fn.map.cameraPosition;kn!==void 0&&kn.setValue(Y,W.setFromMatrixPosition(P.matrixWorld)),Ae.logarithmicDepthBuffer&&fn.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&fn.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,ii=!0,Qi=!0)}if(k.isSkinnedMesh){fn.setOptional(Y,k,"bindMatrix"),fn.setOptional(Y,k,"bindMatrixInverse");let Jn=k.skeleton;Jn&&(Jn.boneTexture===null&&Jn.computeBoneTexture(),fn.setValue(Y,"boneTexture",Jn.boneTexture,Je))}k.isBatchedMesh&&(fn.setOptional(Y,k,"batchingTexture"),fn.setValue(Y,"batchingTexture",k._matricesTexture,Je),fn.setOptional(Y,k,"batchingIdTexture"),fn.setValue(Y,"batchingIdTexture",k._indirectTexture,Je),fn.setOptional(Y,k,"batchingColorTexture"),k._colorsTexture!==null&&fn.setValue(Y,"batchingColorTexture",k._colorsTexture,Je));let si=ie.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&Ne.update(k,ie,Rn),(ii||ft.receiveShadow!==k.receiveShadow)&&(ft.receiveShadow=k.receiveShadow,fn.setValue(Y,"receiveShadow",k.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(ri.envMap.value=xe,ri.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&te.environment!==null&&(ri.envMapIntensity.value=te.environmentIntensity),ii&&(fn.setValue(Y,"toneMappingExposure",x.toneMappingExposure),ft.needsLights&&We(ri,Qi),he&&re.fog===!0&&Pe.refreshFogUniforms(ri,he),Pe.refreshMaterialUniforms(ri,re,D,U,m.state.transmissionRenderTarget[P.id]),va.upload(Y,Fe(ft),ri,Je)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(va.upload(Y,Fe(ft),ri,Je),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&fn.setValue(Y,"center",k.center),fn.setValue(Y,"modelViewMatrix",k.modelViewMatrix),fn.setValue(Y,"normalMatrix",k.normalMatrix),fn.setValue(Y,"modelMatrix",k.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Jn=re.uniformsGroups;for(let kn=0,Wr=Jn.length;kn<Wr;kn++){let Xr=Jn[kn];oe.update(Xr,Rn),oe.bind(Xr,Rn)}}return Rn}function We(P,te){P.ambientLightColor.needsUpdate=te,P.lightProbe.needsUpdate=te,P.directionalLights.needsUpdate=te,P.directionalLightShadows.needsUpdate=te,P.pointLights.needsUpdate=te,P.pointLightShadows.needsUpdate=te,P.spotLights.needsUpdate=te,P.spotLightShadows.needsUpdate=te,P.rectAreaLights.needsUpdate=te,P.hemisphereLights.needsUpdate=te}function et(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,te,ie){let re=pe.get(P);re.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),pe.get(P.texture).__webglTexture=te,pe.get(P.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ie,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,te){let ie=pe.get(P);ie.__webglFramebuffer=te,ie.__useDefaultFramebuffer=te===void 0};let rt=Y.createFramebuffer();this.setRenderTarget=function(P,te=0,ie=0){R=P,v=te,E=ie;let re=!0,k=null,he=!1,ve=!1;if(P){let xe=pe.get(P);if(xe.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(Y.FRAMEBUFFER,null),re=!1;else if(xe.__webglFramebuffer===void 0)Je.setupRenderTarget(P);else if(xe.__hasExternalTextures)Je.rebindTextures(P,pe.get(P.texture).__webglTexture,pe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let we=P.depthTexture;if(xe.__boundDepthTexture!==we){if(we!==null&&pe.has(we)&&(P.width!==we.image.width||P.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(P)}}let X=P.texture;(X.isData3DTexture||X.isDataArrayTexture||X.isCompressedArrayTexture)&&(ve=!0);let me=pe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(me[te])?k=me[te][ie]:k=me[te],he=!0):P.samples>0&&Je.useMultisampledRTT(P)===!1?k=pe.get(P).__webglMultisampledFramebuffer:Array.isArray(me)?k=me[ie]:k=me,A.copy(P.viewport),N.copy(P.scissor),B=P.scissorTest}else A.copy(be).multiplyScalar(D).floor(),N.copy(ue).multiplyScalar(D).floor(),B=ee;if(ie!==0&&(k=rt),ae.bindFramebuffer(Y.FRAMEBUFFER,k)&&re&&ae.drawBuffers(P,k),ae.viewport(A),ae.scissor(N),ae.setScissorTest(B),he){let xe=pe.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+te,xe.__webglTexture,ie)}else if(ve){let xe=te;for(let X=0;X<P.textures.length;X++){let me=pe.get(P.textures[X]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+X,me.__webglTexture,ie,xe)}}else if(P!==null&&ie!==0){let xe=pe.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,xe.__webglTexture,ie)}b=-1},this.readRenderTargetPixels=function(P,te,ie,re,k,he,ve,J=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ve!==void 0&&(xe=xe[ve]),xe){ae.bindFramebuffer(Y.FRAMEBUFFER,xe);try{let X=P.textures[J],me=X.format,we=X.type;if(!Ae.textureFormatReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=P.width-re&&ie>=0&&ie<=P.height-k&&(P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+J),Y.readPixels(te,ie,re,k,it.convert(me),it.convert(we),he))}finally{let X=R!==null?pe.get(R).__webglFramebuffer:null;ae.bindFramebuffer(Y.FRAMEBUFFER,X)}}},this.readRenderTargetPixelsAsync=async function(P,te,ie,re,k,he,ve,J=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=pe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ve!==void 0&&(xe=xe[ve]),xe)if(te>=0&&te<=P.width-re&&ie>=0&&ie<=P.height-k){ae.bindFramebuffer(Y.FRAMEBUFFER,xe);let X=P.textures[J],me=X.format,we=X.type;if(!Ae.textureFormatReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,De),Y.bufferData(Y.PIXEL_PACK_BUFFER,he.byteLength,Y.STREAM_READ),P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+J),Y.readPixels(te,ie,re,k,it.convert(me),it.convert(we),0);let qe=R!==null?pe.get(R).__webglFramebuffer:null;ae.bindFramebuffer(Y.FRAMEBUFFER,qe);let tt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await i0(Y,tt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,De),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,he),Y.deleteBuffer(De),Y.deleteSync(tt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,te=null,ie=0){let re=Math.pow(2,-ie),k=Math.floor(P.image.width*re),he=Math.floor(P.image.height*re),ve=te!==null?te.x:0,J=te!==null?te.y:0;Je.setTexture2D(P,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ie,0,0,ve,J,k,he),ae.unbindTexture()};let nt=Y.createFramebuffer(),_e=Y.createFramebuffer();this.copyTextureToTexture=function(P,te,ie=null,re=null,k=0,he=null){he===null&&(k!==0?(uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=k,k=0):he=0);let ve,J,xe,X,me,we,De,qe,tt,yt=P.isCompressedTexture?P.mipmaps[he]:P.image;if(ie!==null)ve=ie.max.x-ie.min.x,J=ie.max.y-ie.min.y,xe=ie.isBox3?ie.max.z-ie.min.z:1,X=ie.min.x,me=ie.min.y,we=ie.isBox3?ie.min.z:0;else{let si=Math.pow(2,-k);ve=Math.floor(yt.width*si),J=Math.floor(yt.height*si),P.isDataArrayTexture?xe=yt.depth:P.isData3DTexture?xe=Math.floor(yt.depth*si):xe=1,X=0,me=0,we=0}re!==null?(De=re.x,qe=re.y,tt=re.z):(De=0,qe=0,tt=0);let bt=it.convert(te.format),ft=it.convert(te.type),$t;te.isData3DTexture?(Je.setTexture3D(te,0),$t=Y.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(Je.setTexture2DArray(te,0),$t=Y.TEXTURE_2D_ARRAY):(Je.setTexture2D(te,0),$t=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,te.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,te.unpackAlignment);let kt=Y.getParameter(Y.UNPACK_ROW_LENGTH),Rn=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),gr=Y.getParameter(Y.UNPACK_SKIP_PIXELS),ii=Y.getParameter(Y.UNPACK_SKIP_ROWS),Qi=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,yt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,yt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,X),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,me),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,we);let fn=P.isDataArrayTexture||P.isData3DTexture,ri=te.isDataArrayTexture||te.isData3DTexture;if(P.isDepthTexture){let si=pe.get(P),Jn=pe.get(te),kn=pe.get(si.__renderTarget),Wr=pe.get(Jn.__renderTarget);ae.bindFramebuffer(Y.READ_FRAMEBUFFER,kn.__webglFramebuffer),ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let Xr=0;Xr<xe;Xr++)fn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,pe.get(P).__webglTexture,k,we+Xr),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,pe.get(te).__webglTexture,he,tt+Xr)),Y.blitFramebuffer(X,me,ve,J,De,qe,ve,J,Y.DEPTH_BUFFER_BIT,Y.NEAREST);ae.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(k!==0||P.isRenderTargetTexture||pe.has(P)){let si=pe.get(P),Jn=pe.get(te);ae.bindFramebuffer(Y.READ_FRAMEBUFFER,nt),ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,_e);for(let kn=0;kn<xe;kn++)fn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,si.__webglTexture,k,we+kn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,si.__webglTexture,k),ri?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Jn.__webglTexture,he,tt+kn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Jn.__webglTexture,he),k!==0?Y.blitFramebuffer(X,me,ve,J,De,qe,ve,J,Y.COLOR_BUFFER_BIT,Y.NEAREST):ri?Y.copyTexSubImage3D($t,he,De,qe,tt+kn,X,me,ve,J):Y.copyTexSubImage2D($t,he,De,qe,X,me,ve,J);ae.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ri?P.isDataTexture||P.isData3DTexture?Y.texSubImage3D($t,he,De,qe,tt,ve,J,xe,bt,ft,yt.data):te.isCompressedArrayTexture?Y.compressedTexSubImage3D($t,he,De,qe,tt,ve,J,xe,bt,yt.data):Y.texSubImage3D($t,he,De,qe,tt,ve,J,xe,bt,ft,yt):P.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,he,De,qe,ve,J,bt,ft,yt.data):P.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,he,De,qe,yt.width,yt.height,bt,yt.data):Y.texSubImage2D(Y.TEXTURE_2D,he,De,qe,ve,J,bt,ft,yt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,kt),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Rn),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,gr),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,ii),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Qi),he===0&&te.generateMipmaps&&Y.generateMipmap($t),ae.unbindTexture()},this.copyTextureToTexture3D=function(P,te,ie=null,re=null,k=0){return uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,te,ie,re,k)},this.initRenderTarget=function(P){pe.get(P).__webglFramebuffer===void 0&&Je.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Je.setTextureCube(P,0):P.isData3DTexture?Je.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Je.setTexture2DArray(P,0):Je.setTexture2D(P,0),ae.unbindTexture()},this.resetState=function(){v=0,E=0,R=null,ae.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Jt._getUnpackColorSpace()}};function N0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Wt,l=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let p=0;p<n.length;++p){let f=n[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[p].attributes.position.count}c.setIndex(u)}for(let h in s){let u=k0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][p]);let g=k0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function k0(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new ln(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<t;g++){let y=h.getComponent(p,g);a.setComponent(p+u,g,y)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Os={yuelu:[-648.25,7,-1163.61],lunan:[0,0,0],xiaoxiang:[493,.1,1139]},B0=[{id:"lushannan",a:"yuelu",b:"lunan",name:"麓山南路",shortName:"麓山南路（市政）",mode:"municipal",halfWidth:4.5,desc:"岳麓山南校门 ⇄ 麓南楚怡路北口（市政主干道 · 红绿灯与交警查头盔）",points:[[-364.55,5.1,-445.61],[-364,5.11,-438.8],[-355.5,5.14,-437.8],[-339,5.17,-441.5],[-322.5,5.22,-443.4],[-312.47,5.27,-445.5],[-262.66,5.52,-456.51],[-237.23,5.63,-461.46],[-204.07,5.7,-468.9],[-185.15,5.75,-474.3],[-165.83,5.79,-481.49],[-81.56,5.44,-523.21],[-36.49,5.21,-543.03],[-14.92,5.13,-552.2],[9.1,5.04,-560.99],[29.87,4.98,-568.4],[39.9,4.96,-571.4],[42.1,4.85,-566.8],[42.6,4.77,-562.5]]},{id:"campus_inner",a:"lunan",b:"xiaoxiang",name:"校内路线 · 问渠长廊",shortName:"校内路线（不查头盔）",mode:"campus",halfWidth:4.3,desc:"升华公寓南门直行 ⇄ 问渠长廊 / 副体育场 / 体育馆 / 鸟巢 → A/B/C/D座（校内不查头盔）",points:[[-4.4,.08,379.6],[-11.5,.11,381.4],[-22,.13,381.8],[-34,.14,381.3],[-46,.14,380.4],[-57,.15,379.6],[-67,.15,379]]},{id:"qingshui_outer",a:"lunan",b:"xiaoxiang",name:"清水路 · 后湖校外路线",shortName:"校外路线（查头盔）",mode:"municipal",halfWidth:4.9,desc:"升华南门左拐清水路 → 升华天桥 → 后湖小区（中南最大食堂）→ 靳江路红绿灯与交警 → 潇湘北二门（A座）",points:[[-4.4,.08,379.6],[4,.12,389],[22,.16,410],[54,.18,448],[102,.2,498],[164,.22,552],[238,.23,608],[320,.22,664],[398,.21,724],[456,.19,788],[485,.17,848],[492.5,.16,892],[493,.15,914]]}],To=B0.map(n=>{let e=new Ds(n.points.map(c=>new q(...c))),t=e.getLength(),i=Math.max(18,Math.ceil(t/2)),r=e.getSpacedPoints(i),s=n.halfWidth,o=r.map((c,l)=>{let h=r[Math.min(l+1,i)].clone().sub(r[Math.max(0,l-1)]).normalize();return{c,dir:h,side:new q(h.z,0,-h.x).normalize(),t:l/i}});function a(c,l){let h=1/0,u=0,p=0,f=1;for(let g=0;g<i;g++){let y=r[g],d=r[g+1],m=d.x-y.x,S=d.z-y.z,w=c-y.x,x=l-y.z;if(Math.abs(w)>28||Math.abs(x)>28)continue;let M=m*m+S*S,v=M>1e-6?pn.clamp((w*m+x*S)/M,0,1):0,E=(w-v*m)**2+(x-v*S)**2;E<h&&(h=E,u=y.y+(d.y-y.y)*v,p=(g+v)/i,f=Math.sign(S*w-m*x))}return{d:Math.sqrt(h),h:u,t:p,side:f,w:s}}return{...n,S:o,n:i,len:t,width:s,at:a,lights:[]}});function O0(n,e,t){let i=Os[n];if(!i)return[e.slice(),t.slice()];let r=[],s=[],o=To.filter(c=>c.a===n||c.b===n);for(let c=0;c<e.length;c+=5){let l=i[0]+e[c]/10,h=i[2]+e[c+2]/10;for(let u of o){let p=Math.min(u.S[0].c.z,u.S[u.n].c.z)-55,f=Math.max(u.S[0].c.z,u.S[u.n].c.z)+55;if(h<p||h>f)continue;let g=u.at(l,h);g.d<g.w+.6&&(e[c+1]=-3e4,e[c+3]=1)}}for(let c of o){let l=c.id==="campus_inner"?4:9,h=c.n-(c.id==="campus_inner"?4:7),u=c.id==="campus_inner"?6:7,p=c.id==="campus_inner"?8:11;for(let f=l;f<h;f++)for(let g of[-1,1]){if(c.id==="qingshui_outer"&&g===1&&c.S[f].t>.4&&c.S[f].t<.7)continue;let y=d=>c.S[f].c.clone().addScaledVector(c.S[f].side,g*d).sub(new q(...i));if(f%u===0){let d=y(c.width+2.5);r.push(Math.round(d.x*10),Math.round(d.y*50),Math.round(d.z*10),Math.round(740+83*Math.sin(f+g)),f%35===0?5:2)}if(f%p===1){let d=y(c.width-.75);s.push(Math.round(d.x*10),Math.round((d.y+4.6)*50),Math.round(d.z*10))}}}let a=(c,l)=>{let h=new Int16Array(c.length+l.length);return h.set(c),h.set(l,c.length),h};return[a(e,r),a(t,s)]}function F0(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new xi(i);return r.colorSpace=Mn,r}function pv(n,e){let t=new Dt,i=new Xt({color:1516884,roughness:.65}),r=new Xt({color:12513892,emissive:5078031,emissiveIntensity:.45,roughness:.4}),s=new Xt({color:16317180,roughness:.5}),o=new Xt({color:15843995,roughness:.72}),a=new st(new dn(.17,.19,.86,8),i);a.position.y=.43,t.add(a);let c=new st(new Zt(.48,.58,.28),r);c.position.y=1.14,t.add(c);let l=new st(new ai(.16,12,10),o);l.position.y=1.58,t.add(l);let h=new st(new dn(.19,.17,.11,12),s);h.position.y=1.73,t.add(h);let u=new st(new Zt(.12,.46,.12),r);u.position.set(.32,1.35,.1),u.rotation.z=-.75,t.add(u);let p=new Xt({color:16347926,emissive:8138002,emissiveIntensity:.25,roughness:.55});for(let f of[-1.2,1.2]){let g=new st(new is(.2,.55,10),p);g.position.set(-.6,.275,f),t.add(g)}return t.position.copy(n),t.rotation.y=e,t}function mv(n,e){let{S:t,width:i}=n,r=new Dt,s=t[e].c,o=t[e].dir,a=t[e].side,c=Math.atan2(o.x,o.z),l=new Xt({color:3359061,roughness:.55,metalness:.2}),h=new Xt({color:988970,roughness:.5}),u=i*2+1.2,p=new st(new Zt(u,.18,.18),l);p.position.set(0,5.2,0),r.add(p);for(let y of[-1,1]){let d=new st(new dn(.09,.13,5.3,10),l);d.position.set(y*(u/2),2.65,0),r.add(d)}let f={red:new Ut({color:3870479}),yellow:new Ut({color:3878667}),green:new Ut({color:2278750})};for(let y of[-1,1])for(let d of[-1.8,1.8]){let m=new st(new Zt(.44,1.18,.26),h);m.position.set(d,5.05,y*.16),r.add(m);let S=[["red",.34],["yellow",0],["green",-.34]];for(let[w,x]of S){let M=new st(new po(.13,14),f[w]);M.position.set(d,5.05+x,y*.3),y<0&&(M.rotation.y=Math.PI),r.add(M)}}let g=new Ut({color:15857145});for(let y=-i+.6;y<=i-.6;y+=1.05){let d=new st(new gn(.46,2.8),g);d.rotation.x=-Math.PI/2,d.position.set(y,.03,0),r.add(d)}return r.position.copy(s),r.rotation.y=c,{group:r,mats:f}}function gv(n){let{S:e,n:t,width:i}=n,r=new Dt,s=[[],[]],o=n.mode==="campus",a=o?5068379:4147022,c=14210498,l=4019292,h=(v,E=0,R=0)=>e[v].c.clone().addScaledVector(e[v].side,E).add(new q(0,R,0));function u(v,E,R=0){let b=new ot(E),_=new Float32Array(v.attributes.position.count*3);for(let A=0;A<_.length;A+=3)b.toArray(_,A);v.setAttribute("color",new ln(_,3)),v.deleteAttribute("uv"),s[R].push(v.index?v.toNonIndexed():v)}function p(v,E,R,b,_,A,N,B=0){let z=h(v,E,R),G=e[v].dir;u(new Zt(b,_,A).rotateY(Math.atan2(G.x,G.z)).translate(...z),N,B)}function f(v,E,R,b,_=0,A=t){let N=[],B=[];for(let G=_;G<=A;G++)if(N.push(...h(G,v,R),...h(G,E,R)),G!==A){let T=(G-_)*2;B.push(T,T+2,T+1,T+2,T+3,T+1)}let z=new Wt;z.setAttribute("position",new St(N,3)),z.setIndex(B),z.computeVertexNormals(),u(z,b)}f(-i,i,.01,a);for(let v of[-1,1]){f(v*(i-.22),v*(i-.1),.022,c),f(v*i,v*(i+1.9),.04,o?10396573:9866110,1,t-1),o||f(v*(i+1.9),v*(i+26),-.14,6255687,4,t-4);for(let E=2;E<t-2;E++)p(E,v*(i+.08),.03,.16,.13,1.95,c),E%10===2&&(p(E,v*(i+.26),2.35,.11,4.7,.11,l),p(E,v*(i-.34),4.7,1.25,.11,.17,l),p(E,v*(i-.86),4.6,.6,.1,.34,16773050,1)),o&&E%2===0&&E>3&&E<t-3&&p(E,v*(i-.08),.45,.09,.82,1.65,14870768)}for(let v=2;v<t-2;v++)o?v%2===0&&f(-.08,.08,.024,3462041,v,v+1):v%3===0&&f(-.07,.07,.024,16436245,v,v+1);if(o){for(let v=-i+.6;v<=i-.6;v+=1.05)p(2,v,.028,.45,.02,2.4,16317180,1),p(t-2,v,.028,.45,.02,2.4,16317180,1);p(5,0,.04,i*1.7,.06,.38,16436245),p(t-5,0,.04,i*1.7,.06,.38,16436245),p(Math.round(t*.32),i+1.35,1.35,2.2,2.7,2.4,15857145),p(Math.round(t*.32),i+1.35,2.78,2.6,.22,2.8,1013358),p(Math.round(t*.32),i+1.35,1.55,2.26,.9,1.6,3718648,1)}if(n.id==="qingshui_outer"){let v=Math.round(t*.2);p(v,0,5.35,i*2+3.8,1.15,3.2,2450411),p(v,0,6.15,i*2+3.8,.22,3.4,9684477),p(v,-(i+2),2.65,.75,5.3,2.6,6583435),p(v,i+2,2.65,.75,5.3,2.6,6583435),p(v,-(i+3.5),1.8,2.2,3.6,5.2,4674921),p(v,i+3.5,1.8,2.2,3.6,5.2,4674921);let E=[16115411,15326409,15853016,14673899,15984850],R=[15680580,16096779,1096065,3900150,15485081,16347926],b=0;for(let A=Math.round(t*.42);A<=Math.round(t*.68);A+=7){let N=E[b%E.length],B=R[b%R.length],z=7.2+b%3*2.2;p(A,i+6.2,z/2,7.4,z,10.5,N),p(A,i+2.45,3.4,.35,1.05,9.6,B,1),p(A,i+2.55,1.4,.22,2.6,8.2,16708551,1),b++}for(let A=Math.round(t*.4);A<=Math.round(t*.72);A+=2)p(A,0,.46,.12,.88,1.8,15857145);for(let A=Math.round(t*.32);A<=Math.round(t*.56);A+=12)p(A,-(i+7.5),3.2,7,6.4,11,14078929),p(A,-(i+7.5),6.6,7.4,.38,11.4,1013358);let _=Math.max(4,t-6);p(_,-(i+1.2),2.4,1.4,4.8,1.6,14078929),p(_,i+1.2,2.4,1.4,4.8,1.6,14078929),p(_,0,5,i*2+3.6,.85,1.5,805486)}for(let v=0;v<2;v++){if(!s[v].length)continue;let E=v?new Ut({vertexColors:!0}):new Xt({vertexColors:!0,side:Sn,roughness:.74}),R=new st(N0(s[v]),E);R.receiveShadow=R.castShadow=!v,R.name=v?"道灯与招牌":"联络路 · 沥青与街景",r.add(R)}function g(v,E,R,b,_,A,N){let B=F0(1024,256,(G,T,U)=>{G.fillStyle=_,G.fillRect(0,0,T,U),G.strokeStyle=A,G.lineWidth=8,G.strokeRect(12,12,T-24,U-24),G.fillStyle="#f8fffe",G.textAlign="center",G.font="bold 78px Microsoft YaHei",G.fillText(R,T/2,114),G.font="bold 46px Microsoft YaHei",G.fillStyle=N,G.fillText(b,T/2,196)}),z=new st(new gn(5.6,1.4),new Ut({map:B}));z.position.copy(h(v,0,4.85)).addScaledVector(e[v].dir,-E*.14),z.lookAt(h(Math.max(0,Math.min(t,v-E)),0,4.85)),r.add(z)}let y={lunan:"麓南校区",yuelu:"岳麓山校区",xiaoxiang:"潇湘校区"},d=n.id==="campus_inner"?[3,Math.round(t/2),t-3]:[6,Math.round(t*.5),t-6],m=new Xt({color:l,roughness:.6}),S=o?"#065f46":"#0c4a6e",w=o?"#6ee7b7":"#7dd3fc",x=o?"#a7f3d0":"#fde047",M=o?"校内路线 · 限速25 · 不查头盔":"校外市政路 · 查头盔（按U）· 罚款¥20";for(let v of d){let E=i*2+1,R=new st(new Zt(E,.16,.16),m);R.position.copy(h(v,0,4.82)),R.rotation.y=Math.atan2(e[v].dir.x,e[v].dir.z),r.add(R);for(let A of[-1,1]){let N=new st(new dn(.08,.12,4.85,9),m);N.position.copy(h(v,A*(E/2),2.42)),r.add(N)}let b=n.id==="qingshui_outer"?"↑ 潇湘北二门（直达A座）":n.id==="campus_inner"?"↑ 潇湘·问渠/体育场（校内）":"↑ "+y[n.b],_=n.id==="qingshui_outer"?"↑ 麓南·升华公寓（经后湖）":n.id==="campus_inner"?"↑ 麓南·升华南门（校内）":"↑ "+y[n.a];g(v,1,b,M,S,w,x),g(v,-1,_,M,S,w,x)}if(n.id==="qingshui_outer"){let v=Math.round(t*.55),E=F0(768,192,(b,_,A)=>{b.fillStyle="#9a3412",b.fillRect(0,0,_,A),b.strokeStyle="#fed7aa",b.lineWidth=8,b.strokeRect(10,10,_-20,A-20),b.fillStyle="#fff7ed",b.textAlign="center",b.font="bold 64px Microsoft YaHei",b.fillText("后湖小区 · 小吃街",_/2,86),b.font="42px Microsoft YaHei",b.fillStyle="#fde68a",b.fillText("“中南最大的食堂” · 前方北二门直通A座",_/2,152)}),R=new st(new gn(4.8,1.2),new Ut({map:E}));R.position.copy(h(v,i+1.9,3.6)),R.rotation.y=Math.atan2(e[v].dir.x,e[v].dir.z)-Math.PI/2,r.add(R)}if(n.lights=[],!o){let v=n.id==="qingshui_outer"?[Math.round(t*.34),Math.round(t*.78)]:[Math.round(t*.48)];for(let E of v){let R=mv(n,E);r.add(R.group),n.lights.push(R.mats);let b=h(E,i-.85,0),_=Math.atan2(-e[E].side.x,-e[E].side.z);r.add(pv(b,_))}}return r}function z0(n,e,{load:t,zone:i,cross:r,toast:s}){let o=null,a="",c=0,l=null;function h(){c++,a="",l=null,o&&(n.remove(o.root),o.dispose(),o=null);for(let m of To)m.group&&(m.group.visible=!1);e.street=null,e.campusRouteText=""}function u(m){let S=m.H.id,w=Os[S];if(w){if(!m.base){m.base=m.ground;let x=To.filter(M=>M.a===S||M.b===S);m.ground=(M,v)=>{let[E,R,b]=w,_=!1;for(let A of x){let N=A.at(M+E,v+b);if(N.d<N.w-.05)return N.h-R;N.d<N.w+1.15&&N.t>.035&&N.t<.965&&(_=!0)}return _?-999:m.base(M,v)}}for(let x of To){if(x.a!==S&&x.b!==S){x.group&&(x.group.visible=!1);continue}x.group||(x.group=gv(x),n.add(x.group)),x.group.position.set(...w).multiplyScalar(-1)}}}function p(m){if(o?.H.id===m||a===m)return;let S=++c;a=m,t(m).then(w=>{if(S!==c){w.dispose();return}o&&(n.remove(o.root),o.dispose()),o=w,a="",o.root.visible=!1,n.add(o.root)}).catch(w=>{S===c&&(a="",s("校区读取失败，请检查离线资源")),console.error(w)})}function f(m,S=null){if(!Os[e.id]||!Os[m]||e.id===m)return null;let w=e.id==="lunan"?m:"lunan",x=e.campuses.find(M=>M.id===e.id)?.places||[];if(S){let M=x.find(v=>v.to===w&&v.routeId===S);if(M)return M}return x.find(M=>M.to===w)||null}function g(m,S,w=null){let x=f(m.id,w);if(!x)return!1;l={row:m,index:S,routeId:w||x.routeId||null},e.nav=x;let M=x.routeId==="campus_inner"?"（校内路线 · 不查头盔）":x.routeId==="qingshui_outer"?"（校外清水路/后湖 · 需戴头盔）":"";return s("已导航至跨校入口："+x.name+M+" · 步行或按 G 骑车即可无缝跨校"),!0}function y(){let m=e.signalState?.color||"green";for(let S of To)if(!(!S.group?.visible||!S.lights?.length))for(let w of S.lights)w.red.color.setHex(m==="red"?15680580:3870479),w.yellow.color.setHex(m==="yellow"?16436245:3878667),w.green.color.setHex(m==="green"?2278750:998174)}function d(m,S,w,x,M){let v=e.id,E=Os[v],R=!!E&&!e.room&&!e.sky&&!e.rush;e.street=null,e.campusRouteText="",o&&(o.root.visible=!1);let b=e.x+(E?.[0]||0),_=e.z+(E?.[2]||0),A=null,N=1/0;for(let B of To){if(!B.group)continue;let z=R&&(B.a===v||B.b===v),G=B.a===v,T=G?0:B.n,U=B.S[T].c,D=z?B.at(b,_):null,$=z?Math.hypot(U.x-b,U.z-_):1/0;if(B.group.visible=z&&($<650||D.d<160),!B.group.visible)continue;let Q=G?B.b:B.a;if(($<460||D.d<110)&&$<N&&(A=Q,N=$),o?.H.id===Q&&(D.d<48||$<140)){let ce=Os[Q].map((se,W)=>se-E[W]);o.root.position.set(...ce),o.root.visible=!0,o.park.group.visible=!1,o.update(e.x-ce[0],e.z-ce[2],0,S,w,x,M)}if(D.d>=D.w+.35)continue;let be=G?D.t:1-D.t;if(D.t>.012&&D.t<.988){let ce=l?f(l.row.id,l.routeId)?.to===Q?G:!G:-Math.sin(e.yaw)*B.S[Math.round(D.t*B.n)].dir.x-Math.cos(e.yaw)*B.S[Math.round(D.t*B.n)].dir.z>=0,se=ce?B.b:B.a,W=Math.round((ce?1-D.t:D.t)*B.len),de=e.campuses.find(F=>F.id===se)?.name||se;B.mode==="municipal"?(e.street=B.name,e.roadText=`沿 ${B.name} 前往 ${de}　·　${W} m（校外路需戴头盔）`):e.campusRouteText=`校内路线（不查头盔）前往 ${de}　·　${W} m`}if(be<.5)continue;if(o?.H.id!==Q){p(Q),be>.85&&a===Q&&s("正在无缝加载 "+e.campuses.find(ce=>ce.id===Q)?.name+"，请稍候 1 秒...");continue}let ue=Os[Q],ee=i(),le=o,j=E.map((ce,se)=>ce-ue[se]);ee.root.position.set(...j),le.root.position.set(0,0,0),le.root.visible=!0,le.park.group.visible=!0,o=ee,u(le),r(le,j,B.id),l?Q===l.row.id?(e.nav=l.row.places[l.index],l=null):e.nav=f(l.row.id,l.routeId):e.nav=null,s(`已无缝进入 ${e.campus}　·　${B.name}`);break}A&&p(A),y()}return{reset:h,attach:u,update:d,navigate:g,clear:()=>{l=null},paths:To,origins:Os,specs:B0}}var Rl=Math.PI*2,ba;function Ln(){return ba=Math.imul(1664525,ba)+1013904223>>>0,ba/4294967296}function xv(){ba=608;let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");function t(r,s,o,a,c){let l=r+o*Math.cos(a),h=s+o*Math.sin(a);if(c>0&&(e.strokeStyle="#bdd594",e.lineWidth=.45+c*.29,e.beginPath(),e.moveTo(r,s),e.lineTo(l,h),e.stroke()),c>0){for(let u of[-1,1])t(l,h,o*(.62+.14*Ln()),a+u*(.15+Ln()*.8),c-1);c%2===0&&t(l,h,.73*o,a+.14*Ln(),c-1)}else for(let u=0;u<13;u++){let p=.69+Ln()*.31;e.fillStyle="rgb("+[236*p,255*p,211*p].join(",")+")",e.beginPath(),e.ellipse(l+Ln()*34-17,h+Ln()*32-16,3+5*Ln(),1.45+2.25*Ln(),a+2*Ln()-1,0,Rl),e.fill()}}for(let r=0;r<7;r++)t(128,137,33,Rl*r/7,3);let i=new xi(n);return i.anisotropy=2,i}var yv=[5534777,11877212,6522430,9085255,6916167,11290159,4745540];function vv(n,e,t=!1){ba=987+n*120;let i=[],r=[],s=[],o=[],a=new ot(yv[n]),c=new ot(7361344),l=n<=1;function h(d,m,S,w,x=0,M=0){i.push(d,m,S),r.push(w.r,w.g,w.b),s.push(x,M)}function u(d,m,S,w,x){if(t)return;let M=m.clone().sub(d).normalize(),v=new q(.18,.14,1).cross(M).normalize(),E=v.clone().cross(M),R=e===0?7:4,b,_;for(let A=0;A<=R;A++){let N=v.clone().multiplyScalar(Math.cos(Rl*A/R)).addScaledVector(E,Math.sin(Rl*A/R)),B=d.clone().addScaledVector(N,S),z=m.clone().addScaledVector(N,w);if(A)for(let G of[b,_,z,z,B,b])h(G.x,G.y,G.z,x);b=B,_=z}}function p(d,m,S,w,x,M,v){if(o.push([i.length/3,d,m,S,w,x,M]),t){for(let _=0;_<5;_++){let A=_*2.4+d*32,N=.68+.83*Ln(),B=d+w*.73*Math.cos(A),z=S+M*.73*Math.sin(A),G=m+x*(Ln()*.95-.32);for(let[T,U]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let D=T*Math.sin(A)+U*Math.cos(A)*Math.cos(N),$=-T*Math.cos(A)+U*Math.sin(A)*Math.cos(N);h(B+D*w*.94,G+U*x*1.06*Math.sin(N),z+$*M*.94,v,(T+1)/2,(U+1)/2)}}o[o.length-1].push(i.length/3);return}let E=e>=2?5:6,R=e?3:4,b;for(let _=0;_<=R;_++){let A=Math.PI*(_/R-.5),N=[];for(let B=0;B<E;B++){let z=Rl*(B+.34*_)/E,G=Math.sin(A),T=(.82+.42*Ln())*Math.cos(A),U=v.clone().multiplyScalar(.61+G*.22+Ln()*.33);N.push([d+w*T*Math.cos(z),m+x*G,S+M*T*Math.sin(z),U])}if(b)for(let B=0;B<E;B++){let z=(B+1)%E;if(_>1)for(let G of[b[B],N[B],b[z]])h(...G);if(_<R)for(let G of[N[B],N[z],b[z]])h(...G)}b=N}o[o.length-1].push(i.length/3)}let f=(d,m,S)=>new q(d,m,S);if(!l&&e!==3){let d=f(.002,.36,-.002);u(f(0,-.045,0),d,.024,.014,c),u(d,f(.015,.8,.008),.015,.005,c),e===0&&u(f(0,-.025,0),f(7e-4,.12,-7e-4),.025,.022,new ot(13684160))}if(e===3){let d=n===4?.21:.43;l||u(f(0,-.045,0),f(.013,.44,0),.027,.012,c),p(.01,l?.48:.65,0,d,l?.48:.37,d,a)}let g=e===0?l?11:26:e===1?14:e===3?0:6;for(let d=0;d<g;d++){ba=987+n*120+Math.imul(d,31943);let m=d/g,S=2.39996*d,w=(l?.35:n===4?.115:.265)*Math.sqrt(1-m)*(.6+Ln()*.65),x=Math.sin(S)*w,M=Math.cos(S)*w,v=(l?.297:n===3?.488:.526)+m*(l?.42:.36)+(Ln()-.5)*.105;e===0&&!l&&u(f(.003,.26+m*.4,0),f(x,v,M),.009,.002,c);let E=(l?.395:n===4?.133:.176)*(.89+Ln()*.39)*(e===2?1.38:1),R=n===3&&m<.44?.226:l?.32:n===4?.206:.168,b=a.clone().multiplyScalar((.64+m*.46+Ln()*.33)*(t?1.46:1));if(b.r*=.84+Ln()*.39,p(x,v,M,E,R,M?E*.96:E,b),n===3&&d<g*.55&&e===0&&!t)for(let _=0;_<12;_++){let A=x+Ln()*.17-.085,N=M+Ln()*.17-.085;u(f(A,v,N),f(A+.019,.1+.26*Ln(),N-.015),.0041,.0012,b)}}let y=new Wt;if(y.setAttribute("position",new St(i,3)),y.setAttribute("color",new St(r,3)),t&&y.setAttribute("uv",new St(s,2)),y.computeVertexNormals(),e!==3){let d=y.attributes.normal,m=new q;for(let[S,w,x,M,v,E,R,b]of o)for(let _=S;_<b;_++)m.set((i[3*_]-w)/v,(i[3*_+1]-x)/E+.18,(i[3*_+2]-M)/R).normalize(),d.setXYZ(_,m.x,m.y,m.z)}return y}function _v(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,r]of[[0,1],[.055,.87],[.12,.4],[.27,.137],[.59,.04],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+r+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new xi(n)}function V0(n,e){let t=new Dt,i={value:0},r={value:.03},s={value:0},o=xv(),a=[!1,!0].map(v=>{let E=new Ri({vertexColors:!0,side:Sn,map:v?o:null,alphaTest:v?.38:0});return E.onBeforeCompile=R=>{Object.assign(R.uniforms,{roamTime:i,wind:r,snow:s}),R.vertexShader=`uniform float roamTime,wind,snow;
`+R.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    float flex=smoothstep(.24,1.,position.y);
    transformed.x+=flex*wind*sin(2.4*roamTime+position.y*2.9+instanceMatrix[3].z);
    transformed.z+=flex*wind*.36*sin(1.78*roamTime+instanceMatrix[3].x);
    vColor.rgb=mix(vColor.rgb,vec3(.83,.91,.99),snow*flex*max(.0,normal.y*.8+.27));
   `)},E}),c=[],l=new un,h=new ot;for(let v=0;v<7;v++){let E=[154,210,385,113,[900,300,5200,600,1200,800,3600][v]];c[v]=E.map((R,b)=>{let _=new Sr(vv(v,b===3?0:b===4?3:b,b===3),a[b===3?1:0],R);_.frustumCulled=!1,_.count=0,_.castShadow=b<2,_.receiveShadow=!0;let A=new Ps(new Float32Array(R*3),3);return _.instanceColor=A,t.add(_),_})}let u=_v(),p=new Wt,f=[];for(let v=0;v<e.length;v+=3)f.push(e[v]/10,e[v+1]/50-.03,e[v+2]/10);p.setAttribute("position",new St(f,3));let g=new ns(p,new Ls({color:16764803,size:3.97,transparent:!0,depthWrite:!1,map:u,blending:os}));t.add(g);let y=Array.from({length:4},()=>new Xi(16764041,0,15,1.85));y.forEach(v=>t.add(v));let d=9999,m=9999,S=-1,w=0,x=[];function M(v,E,R,b,_,A,N){i.value=b,r.value=N,s.value=A,g.visible=_>.025,g.material.opacity=_*.78;let B=t.userData.sky||0;if(Math.abs(v-d)+Math.abs(E-m)>(B?12:4)||R!==S||B!==w){d=v,m=E,S=R,w=B,c.forEach(U=>U.forEach(D=>D.count=0));let z=[.66,1,1.26][R],G=[];for(let U=0;U<n.length;U+=5){let D=n[U]*.1,$=n[U+2]*.1,Q=Math.hypot(v-D,E-$)/z;Q<(n[U+3]<250?B?145:107:B?808:279)&&G.push([Q,U,D,$])}G.sort((U,D)=>U[0]-D[0]);let T=U=>{U.count>=U.instanceMatrix.count||(U.setMatrixAt(U.count,l.matrix),U.setColorAt(U.count++,h))};for(let[U,D,$,Q]of G){let be=n[D+3]/100,ue=n[D+4];l.position.set($,n[D+1]/50-.04,Q),l.scale.set(be*(.93+.15*Math.sin(D)),be,be),l.rotation.y=D*8.19,l.updateMatrix(),h.setRGB(.8+.32*Math.sin(D*63),.89+.18*Math.sin(D),.82+.26*Math.cos(D*.4));let ee=B?Math.hypot(U,B):U;T(c[ue][ee<34?0:ee<91?1:B&&ee>147?4:2]),R&&ee<65&&T(c[ue][3])}c.forEach(U=>U.forEach(D=>{D.visible=D.count>0,D.instanceMatrix.needsUpdate=!0,D.instanceColor.needsUpdate=!0})),x=[];for(let U=0;U<f.length;U+=3){let D=Math.abs(v-f[U])+Math.abs(E-f[U+2]);D<28&&f[U+1]<80&&x.push([D,U])}x.sort((U,D)=>U[0]-D[0]),x=x.slice(0,4)}y.forEach((z,G)=>{let T=x[G];if(z.intensity=T&&G<R+2?_*48:0,T){let U=T[1];z.position.set(f[U],f[U+1]-.38,f[U+2])}})}return{group:t,update:M,dispose(){c.forEach(v=>v.forEach(E=>{E.geometry.dispose(),E.dispose()})),o.dispose(),a.forEach(v=>v.dispose()),u.dispose(),p.dispose(),g.material.dispose()}}}var G0=()=>new Promise(n=>requestAnimationFrame(n)),H0=Promise.resolve();function bv(n){let e=H0.then(()=>Mv(n));return H0=e.catch(()=>{}),e}function Mv(n){return new Promise((e,t)=>{let i=document.createElement("script"),r=()=>{i.remove(),delete window.ROAM_ZONE};window.ROAM_ZONE=(s,o)=>{if(r(),s!==n)return t(Error("校区数据错误"));let a=atob(o),c=new Uint8Array(a.length);for(let l=0;l<a.length;l++)c[l]=a.charCodeAt(l);e(new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer())},i.src="data/"+n+".js",i.onerror=()=>{r(),t(Error("找不到 "+i.src))},document.head.appendChild(i)})}async function Yf(n,e,t){let i=new Dt,r=[];t(.08);let s=await bv(n);t(.26);let o=new DataView(s).getUint32(0,!0)+4,a=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,o-4))),{w:c,h:l,trees:h,lights:u,chunks:p,bounds:f,rate:g}=a,y=a.faceMaterials==="u16";if(y&&!Array.isArray(a.materials))throw Error("缺少校区材质表");let d=new Int16Array(s,o,c*l).slice();o+=c*l*2;let m=new Int16Array(s,o,h*5);o+=h*10;let S=new Int16Array(s,o,u*3);o+=u*6;function w(_,A){let N=Math.round((_-f[0])*g),B=Math.round((A-f[2])*g);return N<1||B<1||N>=c-1||B>=l-1?-999:d[N+B*c]/100}function x(_,A,N=.32,B=10){for(let z=0;z<B*26;z++){let G=z*2.399963,T=z===0?0:Math.sqrt(z/26*B),U=_+Math.sin(G)*T,D=A+Math.cos(G)*T,$=b.ground(U,D);if(!($<-200)&&[[N,0],[-N,0],[0,N],[0,-N]].every(([Q,be])=>Math.abs(b.ground(U+Q,D+be)-$)<.48))return[U,D,$]}return null}await G0();for(let _=0;_<p.length;_++){let[A,N,B,z,G,T,U,D]=p[_],$=new Uint16Array(s,o,A*9);o+=A*18;let Q=new Uint8Array(s,o,A*4);o+=A*4;let be=y?new Uint16Array(s,o,A):null;if(y&&(o+=A*2),N===2&&A<5)continue;let ue=new Float32Array(A*9),ee=new Uint8Array(A*12);for(let W=0,de=0,F=0;W<A;W++,F+=4)for(let Ke=0;Ke<3;Ke++){ue[de]=$[de]*T+B,ue[de+1]=$[de+1]*U+z,ue[de+2]=$[de+2]*D+G,de+=3;let ke=W*12+Ke*4;ee[ke]=Q[F],ee[ke+1]=Q[F+1],ee[ke+2]=Q[F+2],ee[ke+3]=Q[F+3]}let le=new Wt;le.setAttribute("position",new ln(ue,3)),le.setAttribute("tint",new ln(ee,4,!0)),be&&(le.userData.materialIds=be.slice(),le.userData.materialNames=a.materials),le.boundingBox=new oi(new q(B,z,G),new q(B+65535*T,z+65535*U,G+65535*D)).expandByScalar(.004),le.computeBoundingSphere();let j=new st(le,e);j.receiveShadow=!0,j.castShadow=N<2;let{center:ce,radius:se}=le.boundingSphere;i.add(j),r.push({mesh:j,x:ce.x,z:ce.z,radius:se,tier:N}),_%120===60&&(t(.3+.45*_/p.length),await G0())}if(o!==s.byteLength)throw Error("模型校验失败");t(.8);let M=V0(...O0(n,m,S)),v={time:0,wind:.03};M.group.traverse(_=>{_.isInstancedMesh&&(_.userData.parkTree=!0,_.userData.parkMotion=v)}),i.add(M.group);function E(_,A,N,B,z,G,T){let U=[.64,1,1.42][N];for(let D=0;D<r.length;D++){let $=r[D],Q=[408,156,55,129,490][$.tier]*U+$.radius;$.mesh.visible=($.x-_)**2+($.z-A)**2<Q*Q}M.update(_,A,N,B,z,G,T),v.time=B,v.wind=T}function R(){for(let _ of r)_.mesh.geometry.dispose();M.dispose(),i.clear()}let b={root:i,ground:w,near:x,update:E,dispose:R,tiles:r,park:M,grid:d,H:a};return b}var Qu=(...n)=>new q(...n),Q4=pn.clamp,X0=`
float rnd(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z); }
float noiz(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),f.x),f.y); }
float fbm(vec2 p){
 mat2 r=mat2(1.6,-1.2,1.2,1.6); float v=.5*noiz(p);p=r*p;v+=.25*noiz(p);p=r*p;v+=.125*noiz(p);p=r*p;v+=.0625*noiz(p);return v; }
`,q0=`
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
`,Sv=`varying vec3 ray;
`+X0+q0+`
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
`;function wv(n){let e=new Xt({side:Sn,flatShading:!0,roughness:.8});return e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=`attribute vec4 tint; varying vec4 trace; varying vec3 posW;
`+t.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);").replace("#include <begin_vertex>",`
   #include <begin_vertex>
   trace=tint;posW=(modelMatrix*vec4(position,1.)).xyz;
  `),t.fragmentShader=`varying vec4 trace; varying vec3 posW; uniform sampler2D reflection;uniform mat4 projector;uniform float plane,reflecting;
`+X0+q0+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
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
  `)},e}function W0(){let n=new Float32Array(11400);for(let r=0;r<n.length;r++)n[r]=(Math.random()-.5)*[32,21,32][r%3];let e=new Wt;e.setAttribute("position",new ln(n,3));let t=new gi({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},snow:{value:0},storm:{value:0},density:{value:1}},vertexShader:`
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
 }`}),i=new ns(e,t);return i.frustumCulled=!1,i.renderOrder=4,i}function $0(n,e,t){let i=new Nr(16773071,3.25),r=new ml(14216703,9277838,1.42),s=new ot,o=new ot,a=new ot,c=Qu(),l={track:0,skyHigh:s,horizon:o,sunTint:a,sunDir:c,night:0,rain:0,snow:0,dusk:0,aurora:0,storm:0,glow:1,t:0,projector:new Et,plane:-1,reflecting:0,reflection:null},h=Object.fromEntries(Object.entries(l).map(([G,T])=>[G,{value:T}])),u=new st(new ai(1250,48,24),new gi({uniforms:h,side:Wn,depthWrite:!1,vertexShader:`
  varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:Sv}));u.frustumCulled=!1,u.renderOrder=8;let p=W0(),f=W0();n.add(i,i.target,r,u,p,f),i.shadow.mapSize.set(2048,2048),i.shadow.bias=-29e-5,i.shadow.normalBias=.058,Object.assign(i.shadow.camera,{near:.4,far:240,left:-53,right:53,top:53,bottom:-53}),i.shadow.camera.updateProjectionMatrix();let g=new rl(13163755,.0029),y=wv(h),d=new xl(16773336,0,35,.39,.61,1.48);t.add(d,d.target),d.position.set(.14,-.1,-.18),d.target.position.set(0,0,-9);let m=new nr(780,438,{type:Bs}),S=new Fn,w=Qu(),x=Qu(),M=new tr(Qu(0,1,0),0),v=new Yt,E=new Yt,R=0;function b(G,T,U){let D=t.position;if(h.reflecting.value=0,!(!T||D.y<G+.08)){if(R++%(T===2?1:2)===0){let $=T===2?960:600;m.setSize($,Math.floor($/t.aspect)),S.copy(t,!1),S.position.y=G*2-D.y,t.getWorldDirection(x),x.y*=-1,S.up.copy(w.set(0,1,0).applyQuaternion(t.quaternion)),S.up.y*=-1,S.lookAt(x.add(S.position)),S.updateMatrixWorld(),h.projector.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),M.setComponents(0,1,0,-G-.045).applyMatrix4(S.matrixWorldInverse),v.set(M.normal.x,M.normal.y,M.normal.z,M.constant);let Q=S.projectionMatrix.elements;E.set((Math.sign(v.x)+Q[8])/Q[0],(Math.sign(v.y)+Q[9])/Q[5],-1,(1+Q[10])/Q[14]),v.multiplyScalar(2/v.dot(E)),Q[2]=v.x,Q[6]=v.y,Q[10]=v.z+1,Q[14]=v.w,h.reflection.value=null,e.setRenderTarget(m),e.render(n,S),e.setRenderTarget(null),h.reflection.value=m.texture}h.reflecting.value=1,h.plane.value=G}}let _,A,N,B=1;function z(G,T,U){let{weather:D,quality:$}=G,Q=[G.hour,+(D==="雨夜"||D==="雷暴"),+(D==="飘雪"),+(D==="雷暴"),+(D==="极光")];D!==_&&(A=N||Q,B=N?0:1,_=D),B=Math.min(1,B+U/1.28);let be=B*B*(3-2*B);N=Q.map((ae,Ee)=>A[Ee]+be*(ae-A[Ee]));let[ue,ee,le,j,ce]=N,se=(ue-6.28)*Math.PI/12.41,W=Math.sin(se)*.85,de=1-pn.smoothstep(W,-.166,.14),F=1-pn.smoothstep(Math.abs(W),.027,.32),Ke=j*(Math.pow(Math.max(0,Math.cos(T*.813)),1160)+.54*Math.pow(Math.max(0,Math.cos(T*.813-.135)),980)),ke=(1-ee)*(.99-.96*le)*(1-de*.92),Y=new ot;s.set(4427476).lerp(Y.set(4281990),F).lerp(Y.set(7440023),ee).lerp(Y.set(10728131),le).lerp(Y.set(464176),de),o.set(14477551).lerp(Y.set(16754793),F).lerp(Y.set(10006207),ee).lerp(Y.set(14280170),le).lerp(Y.set(3491173),de).multiplyScalar(1+Ke*4),a.set(16772559).lerp(Y.set(16750676),F*.88),c.set(Math.cos(se),W,.37+.33*Math.sin(se)).normalize();let Te=!!G.room;n.fog=Te?null:g,g.color.copy(o),g.density=(.0028+de*.0014+ee*.0051+le*.0062)*[1.48,1,.8][$],u.visible=!Te,u.position.copy(t.position),i.visible=!Te,i.castShadow=!Te&&$>0;let ye=Math.round(t.position.x),Ae=Math.round(t.position.z);i.target.position.set(ye,Math.round(t.position.y)-2,Ae),i.position.copy(i.target.position).addScaledVector(de>.65?w.set(-.67,.56,.42).normalize():c,110),i.intensity=(3.51*(1-.5*F)*(1-de)+.14*de)*(1-ee*.94)*(1-le*.74)+Ke*1.83,i.color.copy(a).lerp(Y.set(9615103),de),r.color.set(14413311).lerp(Y.set(9680114),de),r.groundColor.set(11248021).lerp(Y.set(7433874),de),r.intensity=(1.36-.3*F+.3*le)*(1-de*.56)*(1-.13*ee)+Ke*2,Te&&(r.color.set(16777215),r.groundColor.set(16774383),r.intensity=1.25),d.intensity=G.flashlight?190:0,e.toneMappingExposure=Te?1.12:1.07+de*.18;for(let[ae,Ee]of Object.entries({track:G.id==="xiaoxiang"?de:0,night:Math.min(1,de+F*.31),rain:ee,snow:le,dusk:F,storm:j,aurora:ce,glow:ke,t:T}))h[ae].value=Ee;for(let ae of[p,f]){let Ee=ae===p,pe=Ee?le:ee;ae.visible=!Te&&pe>.001;let Je=ae.material.uniforms;Je.t.value=T,Je.snow.value=+Ee,Je.storm.value=j,Je.density.value=pe}return{night:h.night.value,wind:.012+.065*j+.011*ee,snow:le,rain:ee}}return{update:z,reflect:b,material:y,U:h}}var vi=[{id:"yuelu",name:"岳麓山校区",bounds:[-791,515,-554,733],places:[{name:"南校门",x:283.5,z:720,type:"gate",to:null,yaw:.17671,pitch:.136,door:[283,716]},{name:"和平楼",x:268,z:6,type:"class",to:null,yaw:.10674,pitch:.2,door:[267.5,2]},{name:"本部图书馆",x:211,z:197,type:"library",to:null,yaw:.02381,pitch:.235,door:[211,193]},{name:"荷花池",x:42,z:-141,type:"cafe",to:null,yaw:-.48251,pitch:.04,door:[45,-143.5]},{name:"升华大道",x:9,z:24,type:"landmark",to:null,yaw:-.07677,pitch:.085,door:[9.5,20]},{name:"观云池",x:248,z:401,type:"landmark",to:null,yaw:.15326,pitch:.03,door:[247.5,400.5]},{name:"运动场",x:-153,z:-29,type:"range",to:null,yaw:-.19469,pitch:.04,door:[-152,-33]},{name:"往麓南 · 麓山南路",x:283.5,z:715,type:"lunan",to:"lunan",routeId:"lushannan",yaw:3.07917,pitch:-.03,door:[283.5,719]}]},{id:"xiaoxiang",name:"潇湘校区",bounds:[-907,837,-1252,347],places:[{name:"东门",x:771,z:-172,type:"gate",to:null,yaw:2.0452,pitch:.096,door:[767.5,-170]},{name:"九孔桥",x:415,z:-86,type:"landmark",to:null,yaw:1.8483,pitch:.05,door:[411,-85]},{name:"图书馆",x:173,z:-38,type:"library",to:null,yaw:-1.43573,pitch:.303,door:[210.8,-43.3]},{name:"D 座",x:0,z:135,type:"studio",to:null,yaw:0,pitch:.107,door:[0,131]},{name:"滨水步道",x:99,z:134,type:"landmark",to:null,yaw:-.73997,pitch:.04,door:[101.5,131]},{name:"情人坡",x:113,z:112.5,type:"landmark",to:null,yaw:-.85844,pitch:.04,door:[116,110]},{name:"一食堂",x:-114,z:-30.5,type:"cafe",to:null,yaw:2.59673,pitch:.21,door:[-116,-27]},{name:"体育场",x:-605,z:-454,type:"range",to:null,yaw:1.74703,pitch:.057,door:[-609,-453.5]},{name:"宿舍建设区",x:-386,z:98,type:"landmark",to:null,yaw:-.33324,pitch:.14,door:[-383.5,94]},{name:"A 座",x:0,z:-109,type:"class",to:null,yaw:0,pitch:.17,door:[0,-117.85]},{name:"B 座",x:23,z:-46,type:"study",to:null,yaw:0,pitch:.2,door:[23,-50]},{name:"C 座",x:-12,z:-18,type:"gallery",to:null,yaw:-2.55359,pitch:.18,door:[-10,-14.5]},{name:"数学与统计学院",x:362,z:238.5,type:"math",to:null,yaw:-1.17471,pitch:.24,door:[365.5,237]},{name:"物理学院",x:349,z:207,type:"physics",to:null,yaw:-1.1842,pitch:.24,door:[352.5,205.5]},{name:"往麓南 · 校内路线（问渠/体育场）",x:-560,z:-760,type:"lunan",to:"lunan",routeId:"campus_inner",yaw:-1.52,pitch:-.03,door:[-554,-760]},{name:"建筑与艺术学院",x:352.5,z:88.5,type:"art",to:null,yaw:-1.19746,pitch:.22,door:[366.72,82.93]},{name:"往麓南 · 校外路线（北二门/后湖）",x:0,z:-225,type:"lunan",to:"lunan",routeId:"qingshui_outer",yaw:0,pitch:-.03,door:[0,-229]}]},{id:"lunan",name:"麓南校区",bounds:[-324,384,-577,505],places:[{name:"半月湖",x:172,z:-162.5,type:"landmark",to:null,yaw:.93737,pitch:.02,door:[169,-162.5]},{name:"文法楼",x:98,z:-145,type:"class",to:null,yaw:2.973,pitch:.095,door:[97.5,-141]},{name:"荷风亭",x:165,z:-222,type:"cafe",to:null,yaw:2.5346,pitch:.006,door:[162.5,-218.5]},{name:"升华园",x:-179,z:61,type:"landmark",to:null,yaw:-1.15257,pitch:.025,door:[-175.5,59.5]},{name:"楚怡路",x:91,z:-299,type:"library",to:null,yaw:-.4869,pitch:.095,door:[93,-302.5]},{name:"南校体育场",x:201,z:-45,type:"range",to:null,yaw:-.93911,pitch:.025,door:[204,-47.5]},{name:"往岳麓山 · 麓山南路",x:43,z:-557,type:"yuelu",to:"yuelu",routeId:"lushannan",yaw:.09967,pitch:-.03,door:[42.5,-561]},{name:"往潇湘 · 校内路线（升华南门）",x:-4.4,z:379.6,type:"xiaoxiang",to:"xiaoxiang",routeId:"campus_inner",yaw:1.68,pitch:-.035,door:[-8,380]},{name:"第二教学楼",x:154,z:-285,type:"study",to:null,yaw:0,pitch:.18,door:[154,-289.5]},{name:"往潇湘 · 校外路线（清水路/后湖）",x:-2,z:382,type:"xiaoxiang",to:"xiaoxiang",routeId:"qingshui_outer",yaw:-2.42,pitch:-.035,door:[2,386]}]}];var Y0={map:"M3 5 9 3 15 6 21 4v15l-6 2-6-3-6 2ZM9 3v15m6-12v15",nav:"M20.6 3.4 3 10.7l7.3 3 3 7.3z",pin:"M19 9.6C19 15 12 21 12 21S5 15 5 9.6a7 7 0 1 1 14 0ZM14.5 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",cross:"M6 6l12 12M6 18 18 6",plus:"M5 12h14M12 5v14",minus:"M5 12h14",down:"m6 9 6 6 6-6",forward:"M4 12h15m-6-6 6 6-6 6",next:"m9 6 6 6-6 6",tick:"m4.5 12 5 5 10-10",ok:"M21 12a9 9 0 1 1-9-9q2.5 0 4 1M8 11l4 4 9-10",full:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",exit:"M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5",locate:"M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM12 2v3m0 14v3M2 12h3m14 0h3m-7 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",sound:"M11 4 6 9H3v6h3l5 5ZM15 8q4 4 0 8M18 5q6.8 7 0 14",mute:"M11 4 6 9H3v6h3l5 5ZM15 10l5 5m-5 0 5-5",sun:"M16.4 12a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 0 1 8.8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",rain:"M5.3 14A4.4 4.4 0 0 1 6 5.6a6.5 6.5 0 0 1 12.2 2.8 3.2 3.2 0 0 1 .6 6.3M9 14l-1.5 5m6-5-2 7M17 16l-1 3",snow:"M12 2v20m-3-18 3 3 3-3M9 20l3-3 3 3M3 7l18 10M3 17 21 7M3 10l4-1-1-4M18 19l-1-4 4-1M3 14l4 1-1 4M18 5l-1 4 4 1",sunset:"M2 17h20M6 21h12M6 14a6 6 0 0 1 12 0M12 3v2M4 6l2 2m12 0 2-2M2 12l1.5.5M22 12l-1.5.5",moon:"M20.7 13.4A9.1 9.1 0 0 1 10.6 3.3a9 9 0 1 0 10.1 10.1ZM18 2v6m-3-3h6",storm:"M6 16H5a4.1 4.1 0 0 1 .7-8.2 6.5 6.5 0 0 1 12.5.2A4 4 0 0 1 19 16h-2m-4-6-4 6h5l-4 6",clock:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2",tune:"M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm8 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",view:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",mouse:"M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 9.5a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1-1.5 2.1m0 2.6v.2",key:"M2 5h20v14H2ZM5 9h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4m-14 3h.4m3 0h.4m3 0h.4m3 0h.4m3 0h.4M8 15h8",coin:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM9 8l3 4 3-4M9 12h6m-6 3h6m-3-3v5",stamp:"M8 6.5a4 4 0 1 1 8 0c0 2-1.8 3.6-1.8 5.5H18q3 0 3 3v2H3v-2q0-3 3-3h3.8C9.8 10.1 8 8.5 8 6.5ZM5 21h14",target:"M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-4 1v3h3",talk:"M20 13a5 5 0 0 1-5 5h-4l-6 3 .8-4A5 5 0 0 1 3 13V9a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5ZM7.5 11h.3m3.6 0h.3m3.6 0h.3",bike:"M8 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM4 12h4l2 4h2q4 0 4-7L15 5h-3M4 8h5",scanner:"M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5M2 12h20",camera:"M3 7h4l2-3h6l2 3h4v13H3Zm13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",coffee:"M3 9h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 1h1a3 3 0 1 1 0 6h-1M6 3v2m4-2v2m4-2v2",flash:"M7 3h10v4l-2 4v10H9V11L7 7Zm0 4h10m-5 6v2",book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",gate:"M2 7h20M4 4h16M2 20h4V7H3v13m19 0h-4V7h3v13M7 7v4h10V7",art:"M2 8l10-5 10 5ZM4 11v7m5-7v7m6-7v7m5-7v7M2 21h20",leaf:"M5 17C1 7 12 8 20 3c2 11-3 20-13 16M3 21l12-10",home:"M3 11 12 3l9 8m-16-1v10h5v-6h4v6h5V10",flag:"M5 22V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0"},Rt=(n,e=20)=>`<svg aria-hidden="true" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${Y0[n]||Y0.pin}"/></svg>`,Z0=`<svg class="r-logo" viewBox="0 0 52 52" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M3 14L17 20 33 14 48 20V45L33 39 17 45 3 39ZM17 20v25m16-31v25" stroke="currentColor" stroke-width="2.25"/>
 <path d="M32 3a10 10 0 0 0-10 10c0 7 10 16 10 16s10-9 10-16A10 10 0 0 0 32 3Z" fill="var(--mint)"/><circle cx="32" cy="13" r="4.3" fill="#123445"/></svg>`,Zf={晴日:"sun",晚霞:"sunset",雨夜:"rain",飘雪:"snow",极光:"moon",雷暴:"storm"},Kf=["收起","扫描仪","AK47","运动手枪","相机","饮品"],Jf=["流畅","均衡","精致"],Tr=n=>String(n??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),eh=n=>String(n).padStart(2,"0"),jf=n=>Math.round(n*60)%1440,Il=n=>eh(Math.floor(n/60))+":"+eh(n%60),Oi=(n,e,t)=>Math.min(t,Math.max(e,n)),Qf=n=>n>999?(n/1e3).toFixed(1)+" km":Math.round(n)+" m";function qt(n,e){e=String(e??""),n.textContent!==e&&(n.textContent=e)}function Ao(n,e,t){n.classList.contains(e)!==!!t&&n.classList.toggle(e,!!t)}function Yn(n,e){n.hidden!==!!e&&(n.hidden=!!e)}function zs(n,e){Ao(n,"r-active",e),n.getAttribute("aria-pressed")!==String(!!e)&&n.setAttribute("aria-pressed",!!e)}var jt=(n,e,t,i="")=>`<button type="button" data-cmd="${n}" class="${i}" aria-label="${Tr(e)}" title="${Tr(e)}">${t}</button>`,qi=n=>`<kbd>${Tr(n)}</kbd>`;function Tv(n){let e={art:"手作",math:"建模",physics:"实验",studio:"排练",gallery:"展览",study:"自习",lunan:"通行",yuelu:"通行",xiaoxiang:"通行",class:"教室",library:"阅览室",range:"靶场",cafe:"咖啡店"}[n.type];return e?"<em>"+e+"</em>":""}function Av(n){return{gate:"gate",class:"book",library:"book",range:"target",cafe:"coffee",park:"leaf",shop:"coffee",pond:"leaf",garden:"leaf",sport:"target",stadium:"target",home:"home"}[n?.type]||(/门/.test(n?.name)?"gate":/湖|塘|池|亭|山|坡|桥|滨水/.test(n?.name)?"leaf":"art")}var Pl=(n,e,t)=>`<header class="r-titlebar"><span class="r-title-icon">${Rt(n,23)}</span><h2>${e}</h2><small>${t}</small>
  ${jt("close","关闭 (Esc)",qi("Esc")+Rt("cross"),"r-exit")}</header>`;function Ev(n){let e=["#489fdd","#855080","#243753","#738fa8","#202953","#28334a"][n],t=["#c4e9fc","#ff9c5e","#466789","#e2edf3","#5987ad","#8985a1"][n],i='<path d="M15 31q13-6 21-5c5-9 11-2 18-2 11 0 14 4 18 7M110 22q20-5 32-2l22 2" fill="white" opacity=".5"/>',r=n===3,s=n===2||n===5,o=Array.from({length:38},(a,c)=>{let l=(41*c+33+c*c*8)%164,h=(c*89+23)%76;return s?`<path d="M${l} ${h}l-4 9" stroke="#bfe8ff" stroke-width=".8"/>`:`<circle cx="${l}" cy="${h}" r="${r?c%3*.7+.5:.65}" fill="white"/>`}).join("");return`<svg class="r-sketch" viewBox="0 0 164 96" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs>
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
  </svg>`}function Cv(){let n=Array.from({length:36},(e,t)=>`<path transform="rotate(${t*10} 48 48)" d="M48 5v${t%9===0?8:t%3===0?5:2}"/>`).join("");return`<div class="r-optics" hidden>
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
      <div class="r-fold">${qi("C")}<span>隐藏</span>${jt("fold","收起相机 (Q)",qi("Q")+"收起")}</div>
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
  </div>`}function Rv(n){let e=S=>n.querySelector(S),t=e(".r-hud"),i=e(".r-optics"),r=e(".r-focal strong"),s=e(".r-photo-where span"),o=e(".r-photo-where time"),a=e(".r-shoot strong"),c=e(".r-snap"),l=e(".r-curtain"),h=e(".r-meter"),u=e(".r-surface i"),p=e(".r-surface span"),f=e(".r-surface strong"),g=e(".r-surface small"),y=0,d=0,m="";return S=>{let w=S.item===4,x=S.item===1;if(Yn(i,!w),Yn(h,!x),Ao(t,"r-camera",w),w){let M=Oi(Number(S.photoFov)||65,1,175),v=window.innerWidth/Math.max(1,window.innerHeight),E=Math.hypot(36,24)/(2*Math.tan(M*Math.PI/360)*Math.hypot(v,1));qt(r,Math.round(E)),qt(s,S.place?`${S.campus}　/　${S.place}`:S.campus),qt(o,Il(jf(S.hour))),qt(a,S.locked?"左键快门":"左键快门 · 右键锁定"),Ao(i,"r-ready",S.locked);let R=Oi(Number(S.shutter)||0,0,1);return y!==R&&(R>y&&(d=performance.now()+950),Yn(l,!R),l.style.opacity=String(.46*R),y=R),Yn(c,performance.now()>d),!0}if(x){let M=S.scan,v=!!M?.label&&Number.isFinite(M.distance)&&M.distance>=0;Ao(h,"r-sampled",v);let E=v&&/^#[a-f0-9]{6}$/i.test(M.color)?M.color.toUpperCase():"";m!==E&&(u.style.backgroundColor=E,m=E),qt(p,v?M.label:"未命中表面"),qt(f,v?M.distance.toFixed(M.distance<10?2:M.distance<100?1:0):"—"),qt(g,E)}return!1}}function Iv(){let n=[1,2,3,4,5].map(e=>jt("item"+e,Kf[e]+" ("+e+")",qi(e)+`<span>${Kf[e]}</span>`,"r-gear")).join("");return`<div class="r-hud">
    <div class="r-place">${Z0}<div><div class="r-campus"><span id="r-campus"></span><i></i><span id="r-mode"></span></div><h1 id="r-place"></h1></div></div>
    <div class="r-objective" hidden>${Rt("flag",16)}<span></span></div>
    <div class="r-toolbar">
      ${jt("settings","时间、天气与画质 (Tab)",'<span id="r-meteo"></span><span id="r-weather"></span><time></time>'+Rt("down",15),"r-square r-condition")}
      ${jt("mute","切换声音",Rt("sound"),"r-square r-audio")}
      ${jt("fullscreen","切换全屏",Rt("full"),"r-square r-full")}
      ${jt("help","查看操作 (H)",Rt("help"),"r-square r-help")}
      ${jt("playmenu","校园玩法 (P)",Rt("flag")+"<span>玩法</span>"+qi("P"),"r-square r-mapbtn")}
      ${jt("map","校园地图 (M)",Rt("map")+"<span>导航</span>"+qi("M"),"r-square r-mapbtn")}
    </div>
    <div class="r-status"><div id="r-money">${Rt("coin",16)}<b></b></div><div id="r-count">${Rt("stamp",16)}<b></b></div></div>
    <div class="r-mark" hidden>${Rt("pin",20)}<span></span><small></small></div>
    <div class="r-combat" hidden>${Rt("target")}<span></span></div>
    <div class="r-reticle" hidden></div>${Cv()}
    <div class="r-bottom">
      <div class="r-hint">${Rt("mouse",16)}<span id="r-how"></span><i></i><span id="r-move">WASD 移动</span><i></i>${jt("view","切换人称 (V)","V 切换视角")}<i></i>${jt("help","操作指南 (H)","H 操作")}</div>
      <div class="r-bar">${n}<i></i>${jt("item0","收起道具 (Q)",qi("Q")+"<span>收起</span>","r-gear")}
        <div class="r-light">${qi("F")+Rt("flash",17)}<span>照明</span></div></div>
    </div>
    <div class="r-readout" hidden><span id="r-readout-title"></span><div><strong></strong><small></small></div></div>
    ${jt("interact","互动 (E)",qi("E")+"<span></span>","r-prompt")}
  </div>`}function Pv(){let n=Array.from({length:18},(e,t)=>`<path d="M-50 ${255-t*8} C 259 ${585-t*16} 496 ${46-t*6} 1010 ${320-t*16} S1350 ${304-t*22} 1550 ${260-t*20}"/>`).join("");return`<div class="r-intro" hidden role="status">
    <svg class="r-contours" width="100%" height="100%" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#64e2cd">
      <g opacity=".11">${n}</g><g transform="translate(1440 820) rotate(180)" opacity=".14">${n}</g>
    </svg>
    <div class="r-wordmark">${Z0}<b>湘行</b><strong>ROAM</strong><span>中南大学 · 三校区漫游</span></div>
    <div class="r-progress"><div><span></span><b></b></div><div><i></i></div>
    <p>${qi("M")}校园地图 ${qi("G")}叫车 ${qi("H")}操作指南</p></div>
  </div>`}function Lv(){let n=[["玩法 / 空中沙盒","P","L"],["移动","W","A","S","D"],["奔跑","Shift"],["跳跃 / 骑行手刹","空格"],["互动 / 上下车","E"],["叫车 / 车铃","G","B"],["离开室内","X"],["潇湘体育场计时赛","J"],["切换第一、第三人称","V"],["切换照明","F"],["转向","移动鼠标"]],e=[["使用道具 / 拍照","左键"],["保存当前画面","K"],["瞄准 / 临时拉近","右键"],["扫描仪 / 相机 / 饮品","1","4","5"],["AK47 / 运动手枪","2","3"],["换弹 / 收起","R","Q"],["校园地图 / 设置","M","Tab"],["切换天气","N"],["昼夜循环","T"],["隐藏界面 / 操作指南","C","H"],["释放鼠标 / 关闭面板","Esc"]],t=(i,r,s)=>`<section><h3>${Rt(i)}${r}</h3>${s.map(([o,...a])=>`<div class="r-bind"><span>${Tr(o)}</span>${a.map(qi).join("")}</div>`).join("")}</section>`;return`${Pl("key","操作指南","CONTROLS")}
    <div class="r-bindings">${t("bike","移动与骑行",n)}${t("scanner","道具与菜单",e)}</div>
    <div class="r-guide">
      <p>${Rt("map")}<span>点击画面锁定鼠标，移动鼠标转向。按 M 选地标导航或传送，下车后可进入室内。</span></p>
        <p>${Rt("camera")}<span>按 4 取景，滚轮变焦，左键保存无界面的 PNG 照片，按 Q 收起。</span></p>
      <p>${Rt("scanner")}<span>按 1 查看准心处的材质与距离，靠近地标后按左键收集印章。</span></p>
      <p>${Rt("target")}<span>AK47 和运动手枪仅有无伤特效，前往运动靶场可挑战计分。</span></p>
    </div>
    <div class="r-actions">${jt("settings","漫游设置",Rt("tune",18)+"漫游设置","r-btn")}${jt("map","校园地图",Rt("map",18)+"校园地图","r-btn r-primary")}</div>`}function Dv(){return`${Pl("tune","漫游设置","SETTINGS")}
    <div class="r-controls">
      <h3>${Rt("sun",18)}天气</h3>
      <div class="r-cards">${Object.keys(Zf).map((n,e)=>jt("weather"+e,n,Ev(e)+`<span>${n}</span><i>${Rt("tick",15)}</i>`,"r-card")).join("")}</div>
      <h3>${Rt("clock",18)}时间${jt("cycle","切换时间流动 (T)","<i></i>昼夜循环","r-cycle")}<time></time></h3>
      <input id="r-hour" type="range" min="0" max="1439" step="1" aria-label="时刻">
      <div class="r-ticks"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
      <hr>
      <div class="r-choice"><h3>${Rt("view",18)}视角</h3><div>${["第一人称","第三人称"].map((n,e)=>jt("view"+e,n,n)).join("")}</div></div>
      <div class="r-choice"><h3>${Rt("tune",18)}画质<small id="r-fps"></small></h3><div>${Jf.map((n,e)=>jt("quality"+e,n,n)).join("")}</div></div>
      <div class="r-choice">${jt("mute","切换声音",'<span class="r-vic"></span>音量<small id="r-volume-val"></small>',"r-mute")}
        <input id="r-volume" type="range" min="0" max="100" step="1" aria-label="音量">
      </div>
    </div>
    <div class="r-actions">${jt("spawn","传送到当前校区的第一个地标",Rt("home",17)+"回到出生点","r-btn")}${jt("help","操作指南",Rt("key",18)+"操作指南","r-btn")}</div>`}function Uv(){return`${Pl("map","校园地图","CAMPUS MAP")}
    <div class="r-tabs" role="group" aria-label="选择校区"></div>
    <div class="r-map-layout">
      <div class="r-map-world">
        <div class="r-layer"><img class="r-campus-map" draggable="false" alt=""></div>
        <div class="r-player" hidden><i></i></div>
        <div class="r-markers"></div>
        <div class="r-compass"><b>N</b><svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 1 2 22l8-6Z" fill="#8ef5db"/><path d="M10 1 18 22l-8-6Z" fill="#e9fffa"/></svg></div>
        <div class="r-scale"><b></b><span></span></div>
        <div class="r-map-controls">
          ${jt("locate","回到我的位置",Rt("locate",19))}
          ${jt("fit","校区全览",Rt("full",19))}
          ${jt("in","放大",Rt("plus",20))}
          ${jt("out","缩小",Rt("minus",20))}
        </div>
        <div class="r-you"><i></i>我的位置</div>
          <small class="r-source">© OpenStreetMap contributors · ODbL 1.0</small>
      </div>
      <aside>
        <h3>地标<span id="r-sum"></span></h3>
        <div class="r-places"></div>
        <div class="r-destination"><strong></strong><span></span></div>
        <div class="r-actions">${jt("nav","开始导航",Rt("nav",17)+"导航","r-btn")}${jt("teleport","传送到选中地标","传送"+Rt("forward",18),"r-btn r-primary")}</div>
      </aside>
    </div>`}function kv(n,e,t){let i=T=>n.querySelector(T),r=T=>[...n.querySelectorAll(T)],s=i(".r-map-world"),o=i(".r-campus-map"),a=i(".r-player"),c,l=-1,h=[],u=[],p=[],f=1,g=0,y=0,d=1,m=1,S=1,w=null,x=e().campuses,M=T=>T.bounds;function v(T,U){return[(T-g)*d+m/2,(U-y)*d+S/2]}function E(T,U,D){T.style.transform=`translate3d(${Math.round(U)}px,${Math.round(D)}px,0)`}function R(){if(!c)return;let T=e(),U=c.id===T.id;Yn(a,!U),Yn(i(".r-you"),!U),U&&(E(a,...v(T.x,T.z)),a.firstElementChild.style.transform=`rotate(${-T.yaw}rad)`);let D=c.places[l];D&&qt(i(".r-destination span"),U?"距你 "+Qf(Math.hypot(T.x-D.x,T.z-D.z)):"跨校区")}function b(){if(!c)return;m=s.clientWidth,S=s.clientHeight;let[T,U,D,$]=M(c),Q=U-T,be=$-D;if(d=Oi(Math.min((m-64)/Q,(S-66)/be),.001,500)*f,m<=1||S<=1)return;g=Q*d<m*.67?(T+U)/2:Oi(g,T+m*.27/d,U-m*.27/d),y=be*d<S*.67?(D+$)/2:Oi(y,D+S*.27/d,$-S*.27/d),o.style.width=Q*d+"px",o.style.height=be*d+"px",E(i(".r-layer"),...v(T,D));let ue=c.places.map(W=>v(W.x,W.z)),ee=ue.map(([W,de])=>[W,de]),le=m>420?36:33,j=m>425?62:45;for(let W=0;W<20;W++){let de=!1;if(ee.forEach((F,Ke)=>{f===1&&(F[0]=Oi(F[0],20,m-20),F[1]=Oi(F[1],20,S-20),F[1]>S-194&&F[0]>m-j-18&&(F[0]=m-j-18));for(let ke=Ke+1;ke<ee.length;ke++){let Y=ee[ke],Te=F[0]-Y[0],ye=F[1]-Y[1],Ae=Math.hypot(Te,ye);if(Ae<le-.01){let ae=(le-Ae)/2,Ee=Ae?ae*Te/Ae:ae,pe=Ae?ae*ye/Ae:0;F[0]+=Ee,F[1]+=pe,Y[0]-=Ee,Y[1]-=pe,de=!0}}}),!de)break}let ce=(W,de,F,Ke,ke)=>ee.some(([Y,Te],ye)=>ke!==ye&&Y>W-17&&Y<W+F+17&&Te>de-17&&Te<de+Ke+17);ee.forEach(([W,de],F)=>{let Ke=h[F],ke=Ke.querySelector("em"),Y=Ke.querySelector("span");E(Ke,W,de);let Te=ue[F][0]-W,ye=ue[F][1]-de,Ae=Math.hypot(Te,ye);Yn(ke,Ae<11),Ae>=11&&(ke.style.transform=`rotate(${Math.atan2(ye,Te)}rad) scaleX(${Ae})`);let ae=c.places[F].name.length*14+28,Ee=30,pe=Oi(W-ae/2,5,Math.max(5,m-ae-5)),Je=[[pe,de-55],[pe,de+25],[W+25,de-15],[W-ae-25,de-15]],[ct,Mt]=Je.find(([H,L])=>L>2&&L+Ee<S-2&&H>2&&H+ae<m-2&&!ce(H,L,ae,Ee,F)&&!(H+ae>m-j&&L>S-185))||Je[de<60?1:0];Y.style.left=ct-W+13+ae/2+"px",Y.style.top=Mt-de+13+"px"}),R();let se=[1,2,5,10,20,25,50,100,200,250,500,1e3,2e3].filter(W=>W*d<Math.min(110,m*.25)).pop()||1;i(".r-scale b").style.width=se*d+"px",qt(i(".r-scale span"),Qf(se)),i('button[data-cmd="in"]').disabled=f>=6,i('button[data-cmd="out"]').disabled=f<=1}function _(T,U=m/2,D=S/2){let $=Oi(f*T,1,6),Q=$/f;g+=(U-m/2)/d*(1-1/Q),y+=(D-S/2)/d*(1-1/Q),f=$,f<=1?A():b()}function A(){let[T,U,D,$]=M(c);g=(T+U)/2,y=(D+$)/2,f=1,b()}function N(T,U=!1){l=T;let D=c.places[T];if(!D)return;h.forEach((be,ue)=>zs(be,ue===T)),u.forEach((be,ue)=>zs(be,ue===T)),qt(i(".r-destination strong"),D.name);let $=i(".r-places"),Q=u[T];(Q.offsetTop<$.scrollTop||Q.offsetTop+Q.offsetHeight>$.scrollTop+$.clientHeight)&&($.scrollTop=Q.offsetTop-$.clientHeight/2+Q.offsetHeight/2),U&&f>1&&(g=D.x,y=D.z),b()}function B(T){let U=e(),D=x.findIndex(ee=>ee.id===T);c=x[Math.max(0,D)];let $=c.id===U.id;p.forEach((ee,le)=>zs(ee,le===D)),o.alt=c.name+"地形与建筑",o.src=`data/${encodeURIComponent(c.id)}.png`;let Q=c.places||[];qt(i("#r-sum"),`已收集 ${Q.filter(ee=>ee.collected).length} / ${Q.length}`),i(".r-places").innerHTML=Q.map((ee,le)=>jt("dest"+le,ee.name,Rt(Av(ee),17)+`<span>${Tr(ee.name)}</span>${Tv(ee)}`+(ee.collected?Rt("ok",16):`<small>${eh(le+1)}</small>`),"r-row"+(ee.collected?" r-done":""))).join(""),i(".r-markers").innerHTML=Q.map((ee,le)=>jt("dest"+le,ee.name,`<em></em><i>${ee.collected?Rt("tick",15):eh(le+1)}</i><span>${Tr(ee.name)}</span>`,"r-point"+(ee.collected?" r-done":""))).join(""),u=r(".r-row"),h=r(".r-point"),l=-1,A();let be=0,ue=1/0;$&&Q.forEach((ee,le)=>{let j=Math.hypot(ee.x-U.x,ee.z-U.z);j<ue&&(be=le,ue=j)}),N(be)}function z(T){let U=e();T.startsWith("zone")&&B(x[+T.slice(4)].id),T.startsWith("dest")&&N(+T.slice(4),!0),T==="in"&&_(1.45),T==="out"&&_(1/1.45),T==="fit"&&A(),T==="locate"&&(c.id!==U.id&&B(U.id),f=2.5,g=U.x,y=U.z,b()),(T==="teleport"||T==="nav")&&l>=0&&t(T,{campus:c.id,index:l})}i(".r-tabs").innerHTML=x.map((T,U)=>jt("zone"+U,T.name,`${T.id===e().id?"<i></i>":""}<span>${Tr(T.name)}</span>`)).join(""),p=r(".r-tabs button"),B(e().id),s.addEventListener("wheel",T=>{T.preventDefault(),T.stopPropagation();let U=s.getBoundingClientRect();_(Math.pow(1.22,-Math.sign(T.deltaY)),T.clientX-U.left,T.clientY-U.top)},{passive:!1}),s.addEventListener("pointerdown",T=>{T.target.closest("button")||T.button!==0||(s.setPointerCapture(T.pointerId),w=[T.clientX,T.clientY,g,y,T.pointerId],Ao(s,"r-moving",!0))}),s.addEventListener("pointermove",T=>{!w||w[4]!==T.pointerId||(g=w[2]-(T.clientX-w[0])/d,y=w[3]-(T.clientY-w[1])/d,b())}),s.addEventListener("lostpointercapture",()=>{w=null,Ao(s,"r-moving",!1)});let G=new ResizeObserver(b);return G.observe(s),{onCommand:z,dispose(){G.disconnect()},current:R}}function K0(n){let e=document.createElement("div");e.id="roam-ui",e.innerHTML=Iv()+`<div class="roam-panels" hidden><div class="r-panel" role="dialog" aria-modal="true" tabindex="-1"></div></div>
    <div class="r-toast" role="status" hidden>${Rt("ok",20)}<span></span></div>`+Pv(),document.body.appendChild(e);let t=Z=>e.querySelector(Z),i=t(".r-hud"),r=t(".roam-panels"),s=t(".r-panel"),o=t(".r-intro"),a=t(".r-toast"),c=Rv(e),l=t(".r-reticle"),h=t("#r-weather"),u=t("#r-meteo"),p=t(".r-toolbar time"),f=t(".r-audio"),g=t(".r-full"),y=t("#r-campus"),d=t("#r-mode"),m=t("#r-place"),S=t(".r-objective"),w=t(".r-objective span"),x=t(".r-mark"),M=t(".r-mark span"),v=t(".r-mark small"),E=t("#r-money b"),R=t("#r-count b"),b=t("#r-how"),_=t("#r-move"),A=[...e.querySelectorAll(".r-gear")],N=t(".r-light"),B=t(".r-prompt"),z=t(".r-prompt span"),G=t(".r-combat"),T=t(".r-combat span"),U=t(".r-readout"),D=t("#r-readout-title"),$=t(".r-readout strong"),Q=t(".r-readout small"),be=t(".r-progress i"),ue=t(".r-progress span"),ee=t(".r-progress b"),le=Object.keys(Zf),j,ce="",se=null,W=[],de,F=!0,Ke=!0,ke=0,Y=-1,Te=null,ye,Ae=-1,ae=!1;function Ee(){Yn(i,!!ce||!F||!Ke),Yn(r,!ce),Yn(o,Ke)}function pe(){ce&&(se?.dispose(),se=null,W=[],ce="",s.innerHTML="",r.className="roam-panels",Ee())}function Je(Z,$e){pe(),ce=Z,L(""),r.className="roam-panels r-"+Z,s.innerHTML=$e,s.setAttribute("aria-label",s.querySelector("h2")?.textContent||""),Ee(),s.scrollTop=0,s.focus({preventScroll:!0}),s.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"translateY(0px)"}],{duration:155,easing:"ease-out"})}function ct(){let Z=j,$e=jf(Z.hour);qt(t(".r-controls time"),Il($e)),zs(t(".r-cycle"),Z.cycle);let Ue=t("#r-hour"),Ye=t("#r-volume");+Ue.value!==$e&&(Ue.value=$e),Ue.setAttribute("aria-valuetext",Il($e));let He=Oi(Math.round(Z.volume*100),0,100);+Ye.value!==He&&(Ye.value=He),Ye.style.setProperty("--volume",He+"%");let Ne=t(".r-vic");Ne.dataset.muted!==String(!He)&&(Ne.innerHTML=Rt(He?"sound":"mute",18),Ne.dataset.muted=String(!He)),qt(t("#r-volume-val"),He+"%"),qt(t("#r-fps"),Z.fps?Math.round(Z.fps)+" FPS":""),e.querySelectorAll(".r-card").forEach((je,dt)=>zs(je,le[dt]===Z.weather)),e.querySelectorAll("[data-cmd^=quality]").forEach((je,dt)=>zs(je,Z.quality===Jf[dt])),e.querySelectorAll(".r-controls [data-cmd^=view]").forEach((je,dt)=>zs(je,Z.first===(dt===0)))}function Mt(Z,$e=j){if(j=$e,!!$e)switch(Z){case"games":{let Ue=$e.flags.slope,Ye=Ue?.step??0,He=[["charge","bolt","最后一个插座","等到空位，或拔下满电车的插头，给自己的车充电。"],["traffic","bike","下课高峰","跟着车流穿过拥堵路口，骑回升华园。"],["story","leaf","晚风有信","和林遥的四次相遇　·　"+(Ue?.done?"已结局":"第 "+(Ye+1)+" 幕")+"　·　结局 "+(Ue?.ends?.length||0)+"/3"],["music","sound","草地音乐会","去 D 座排练，听辨旋律，解锁情人坡安可曲。"],["labs","book","开放日","A 座上课、解题、调试光路，或去看展。"],["hill","camera","情人坡小憩","上坡坐看晚霞。可切到第三人称拍合影。"],["route","nav","三校骑行","沿麓山南路、清水路直接跨校区。"],["sky","map","空中沙盒","拖动俯瞰校园，点选建筑飞近。按 L 随时降落。"]];Je(Z,Pl("flag","校园玩法","CAMPUS LIFE")+'<div class="r-playlist">'+He.map(([Ne,je,dt,it],ze)=>jt("play."+Ne,dt,"<i>"+Rt(je,21)+"</i><span><strong>"+dt+"</strong><small>"+Tr(it)+"</small></span><b>0"+(ze+1)+"</b>","r-gamecard")).join("")+"</div>");break}case"map":Je(Z,Uv()),se=kv(s,()=>j,n);break;case"settings":Je(Z,Dv()),ct();break;case"help":Je(Z,Lv());break}}function H(Z,$e,Ue=[]){let Ye=Array.isArray(Ue)&&Ue.length?Ue:[{label:"知道了"}];Je("dialog",Pl("talk",Tr(Z),"")+`<p class="r-line">${Tr($e)}</p><div class="r-options">${Ye.map((He,Ne)=>jt("do"+Ne,He.label,`<span>${Tr(He.label)}</span>`+Rt("next",16),"r-btn")).join("")}</div>`),W=Ye}function L(Z){if(clearTimeout(de),!Z||!F&&!ce||j?.item===4&&!ce){Yn(a,!0);return}qt(a.lastElementChild,Z),Yn(a,!1);let $e=Oi(String(Z).length*106,2150,5400);a.animate([{opacity:0,transform:"translate(-50%,8px)"},{opacity:1,transform:"translate(-50%,0)"}],{duration:140}),de=setTimeout(()=>Yn(a,!0),$e)}function ne(Z,$e=0){Ke=!Z,Ke||(L(""),pe(),qt(ue,Z),$e=Oi($e,0,1),be.style.transform=`scaleX(${$e})`,qt(ee,Math.round($e*100)+"%")),Ee()}function Re(Z){F=!!Z,F||L(""),Ee(),F&&j&&Pe(j)}function Pe(Z){if(j=Z,!Ke)return;if(ce){let Ne=performance.now();Ne>=ke+100&&(ke=Ne,ce==="settings"&&ct(),ce==="map"&&se.current());return}if(!F||c(Z))return;qt(y,Z.campus),qt(d,Z.seated?.outdoor?"观景中":Z.ride?"骑行中":Z.first?"第一人称":"第三人称"),qt(m,Z.place||"自由探索"),qt(w,Z.objective),Yn(S,!Z.objective),Z.weather!==ye&&(ye=Z.weather,qt(h,Z.weather),u.innerHTML=Rt(Zf[Z.weather]||"sun"));let $e=jf(Z.hour);Ae!==$e&&(Ae=$e,qt(p,Il($e))),Te!==!Z.volume&&(Te=!Z.volume,f.innerHTML=Rt(Z.volume?"sound":"mute"));let Ue=!!document.fullscreenElement;Ue!==ae&&(ae=Ue,g.innerHTML=Rt(Ue?"exit":"full")),qt(E,Z.coins),qt(R,`${Z.stamps} / ${Z.total}`),qt(_,Z.item===1&&!Z.room?"左键收集地标":Z.ride?"WASD 骑行":"WASD 移动"),qt(b,Z.locked?"鼠标转向　·　Esc 释放":"点击画面锁定鼠标"),qt(T,Z.challenge),Yn(G,!Z.challenge),Y!==Z.item&&(Y=Z.item,A.forEach(Ne=>zs(Ne,Ne.dataset.cmd==="item"+Z.item))),Ao(N,"r-active",Z.flashlight);let Ye=Z.item===2||Z.item===3;Yn(l,!Z.locked||Z.ride||!Ye),Yn(U,!Z.ride&&!Ye),U.hidden||(qt(D,Z.ride?"骑行速度":Z.room==="range"?Kf[Z.item]:"无伤特效　·　R 换弹"),qt($,Z.ride?Math.round(Math.abs(Z.speed)*3.6):Z.ammo),qt(Q,Z.ride?"km/h":"/ "+Z.reserve)),Yn(B,!Z.prompt),qt(z,Z.prompt);let He=Z.focus;if(Yn(x,!He),He){qt(M,He.label),qt(v,Qf(He.distance));let Ne=Oi(He.x,99,window.innerWidth-99),je=Oi(He.y,99,window.innerHeight-80),dt=`translate3d(${Math.round(Ne)}px,${Math.round(je)}px,0) translate(-50%,-130%)`;x.dataset.tr!==dt&&(x.style.transform=dt,x.dataset.tr=dt)}}e.addEventListener("input",Z=>{if(Z.target.id==="r-hour"){let $e=+Z.target.value;qt(t(".r-controls time"),Il($e)),n("hour",$e/60)}Z.target.id==="r-volume"&&(qt(t("#r-volume-val"),Z.target.value+"%"),Z.target.style.setProperty("--volume",Z.target.value+"%"),n("volume",+Z.target.value/100))}),e.addEventListener("click",Z=>{if(Z.stopPropagation(),Z.target===r){n("close");return}let $e=Z.target.closest("button");if(!$e||$e.disabled)return;let Ue=$e.dataset.cmd;if(Ue==="settings"||Ue==="map"||Ue==="help")n("panel",Ue);else if(Ue==="playmenu")n("playmenu");else if(Ue.startsWith("play."))n("play",Ue.slice(5));else if(Ue==="cycle")n("cycle",!j.cycle);else if(Ue==="spawn")n("teleport",{campus:j.id,index:0});else if(Ue==="mute"||Ue==="fullscreen"||Ue==="close"||Ue==="interact"||Ue==="view")n(Ue);else if(Ue.startsWith("view"))j.first!==(Ue==="view0")&&n("view");else if(Ue.startsWith("do")){let Ye=W[+Ue.slice(2)]?.run;n("close"),Ye?.()}else Ue==="fold"?n("item",0):Ue.startsWith("item")?n("item",+Ue.slice(4)):Ue.startsWith("weather")?n("weather",le[+Ue.slice(7)]):Ue.startsWith("quality")?n("quality",Jf[+Ue.slice(7)]):se?.onCommand(Ue);$e.isConnected&&!ce&&$e.blur()});for(let Z of["mousedown","pointerdown","wheel"])e.addEventListener(Z,$e=>$e.stopPropagation());return{update:Pe,open:Mt,close:pe,dialog:H,toast:L,loading:ne,visible:Re}}var Ll=new q;function or(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Ll.copy(e),Ll[i]=0,Ll.normalize();let l=.5*o/(o+a),h=1-Ll.angleTo(n)/c;return Math.sign(Ll[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Vs=class n extends Zt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new q,l=new q,h=new q(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,y=new q,d=.5/o;for(let m=0,S=0;m<u.length;m+=3,S+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*d,l.y-=Math.sign(l.y)*d,l.z-=Math.sign(l.z)*d,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*s,u[m+1]=h.y*Math.sign(c.y)+l.y*s,u[m+2]=h.z*Math.sign(c.z)+l.z*s,p[m+0]=l.x,p[m+1]=l.y,p[m+2]=l.z,Math.floor(m/g)){case 0:y.set(1,0,0),f[S+0]=or(y,l,"z","y",s,i),f[S+1]=1-or(y,l,"y","z",s,t);break;case 1:y.set(-1,0,0),f[S+0]=1-or(y,l,"z","y",s,i),f[S+1]=1-or(y,l,"y","z",s,t);break;case 2:y.set(0,1,0),f[S+0]=1-or(y,l,"x","z",s,e),f[S+1]=or(y,l,"z","x",s,i);break;case 3:y.set(0,-1,0),f[S+0]=1-or(y,l,"x","z",s,e),f[S+1]=1-or(y,l,"z","x",s,i);break;case 4:y.set(0,0,1),f[S+0]=1-or(y,l,"x","y",s,e),f[S+1]=1-or(y,l,"y","x",s,t);break;case 5:y.set(0,0,-1),f[S+0]=or(y,l,"x","y",s,e),f[S+1]=1-or(y,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var En=Math.PI,xn=En/2,Eo=2*En,Nv=pn.clamp,J0=new q(0,1,0),Fv='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif',hn=(n,e,t,i,r,s,o=600,a="left",c=Fv)=>{n.font=o+" "+r+"px "+c,n.textAlign=a,n.textBaseline="middle",n.fillStyle=s,n.fillText(e,t,i)},wt=(n,e,t,i,r,s)=>{n.fillStyle=s,n.fillRect(e,t,i,r)},$i=(n,e,t,i,r,s,o)=>{n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.lineWidth=s,n.strokeStyle=o,n.stroke()},cs=(n,e,t,i,r)=>{n.beginPath(),n.arc(e,t,i,0,Eo),n.fillStyle=r,n.fill()},ed=(n,e,t,i=50,r=600)=>(s,o,a)=>{wt(s,0,0,o,a,e),hn(s,n,o*.5,a*.51,i,t,r,"center")};function Gs(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d")}function Hs(n){let e=new xi(n.canvas);return e.colorSpace=Mn,e.anisotropy=4,e}function j0(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Bv(n){let e=Gs(2048,768),t=e.createLinearGradient(0,0,0,610);t.addColorStop(0,"#77b0dc"),t.addColorStop(.55,"#e6f1f5"),t.addColorStop(.76,"#fdf0cd"),t.addColorStop(1,"#617a4d"),wt(e,0,0,2048,768,t);for(let s=0;s<3;s++){e.beginPath(),e.moveTo(0,760);for(let o=0;o<2064;o+=16)e.lineTo(o,320+32*s+24*Math.sin(o*.012+s)+15*Math.cos(o*.018+s)+8*n());e.lineTo(2048,760),e.fillStyle=["#d4e1e0","#b5c8c6","#98afa5"][s],e.fill()}for(let s=0;s<40;s++){let o=s*57-8,a=273+144*n(),c=46+150*n();wt(e,o,a,c,250,s%3?"#dac9b3":"#e0e3df"),wt(e,o+c-16,a,16,250,"#8d9c9f"),wt(e,o-3,a,c+8,5,"#fff8e7");for(let l=a+10;l<510;l+=15){wt(e,o,l,c-16,9,"#768695");for(let h=o+3;h<o+c-16;h+=9)wt(e,h,l,3,9,"#ded2c4");wt(e,o,l+9,c-16,2,"#fff2d9")}}wt(e,0,520,2048,248,"#adbb8d");let i=(s,o,a,c,l,h)=>{let u=a/180;$i(e,s,o,s+.02*a,o-a*.8,6*u,"#625548"),$i(e,s,o,s+.004*a,o-a*.18,7*u,"#dedbd3");for(let p=0;p<27;p++){let f=u*18,g=p*2.4,y=Math.sqrt(n())*a*.36,d=s+Math.cos(g)*y,m=o-a*.72+Math.sin(g)*y*.72;$i(e,s,o-a*.36,d,m,2*u,"#625548"),cs(e,d,m,f,c);for(let S=0;S<28;S++){let w=n()*Eo,x=n()*f*1.8,M=Math.cos(w)*x,v=Math.sin(w)*x;cs(e,d+M,m+v,f*(.11+.29*n()),v<-f*.3&&n()>.34?h:v<f*.58?l:c)}}};for(let s=0;s<18;s++)i(s*128+n()*26,522,100+102*n(),"#456653","#8ba15a","#c1be69");for(let s=0;s<11;s++)i(s*214+n()*38,602,164+172*n(),"#294c3d","#5c883f","#9ebc52");n=j0(1479);let r=e.createLinearGradient(0,606,0,768);r.addColorStop(0,"#779590"),r.addColorStop(.47,"#8dafaa"),r.addColorStop(1,"#c1d6d5"),wt(e,0,607,2048,161,r),e.save(),e.globalAlpha=.37;for(let s=0;s<133;s++)e.drawImage(e.canvas,0,604-s,2048,1,(n()-.5)*12,607+s,2048,1);e.restore();for(let s=0;s<1180;s++){let o=609+n()*130;wt(e,n()*2048,o,8+n()*41,.54+n()*.91,s%2?"#d5f1ec55":"#214a4640")}return wt(e,0,739,2048,29,"#b8c39a"),wt(e,0,737,2048,5,"#fdf9e9"),e.filter="blur(1.8px)",e.drawImage(e.canvas,0,0),e.filter="none",wt(e,0,0,2048,768,"#eef5fa73"),Hs(e)}function Ov(n){let e=Gs(512,128);wt(e,0,0,512,128,"#f3f1eb");for(let t=0;t<510;t++){let i=n()*132-2,r=n()*800-310;e.beginPath(),e.moveTo(r,i),e.bezierCurveTo(r+85,i-2,r+92,i+1,r+265,i-.3),e.lineWidth=.2+n()*1.2,e.strokeStyle=t%2?"#ffffff45":"#62290012",e.stroke()}return Hs(e)}var td=class{constructor(e,t){this.material=e,this.name=t,this.p=[],this.n=[],this.c=[],this.u=[],this.i=[],this.mat=new Et,this.normal=new Ct,this.pos=new q,this.size=new q,this.v=new q,this.color=new ot}add(e,t,i,r,s,o,a,c,l,h){let{p:u,n:p,c:f,u:g,i:y,mat:d,v:m,normal:S}=this,w=e.attributes,x=u.length/3;d.compose(this.pos.set(t,i,r),c,this.size.set(s,o,a)),S.getNormalMatrix(d);let M=this.color.set(l);for(let v=0;v<w.position.count;v++){m.fromBufferAttribute(w.position,v).applyMatrix4(d),u.push(m.x,m.y,m.z),m.fromBufferAttribute(w.normal,v).applyMatrix3(S).normalize(),p.push(m.x,m.y,m.z);let E=this.material.isMeshBasicMaterial?1:.9+.1*m.y;if(f.push(M.r*E,M.g*E,M.b*E),this.material.map){let R=w.uv.getX(v),b=w.uv.getY(v);g.push(h?h[0]+R*h[2]:R,h?h[1]+b*h[3]:b)}}if(e.index)for(let v=0;v<e.index.count;v++)y.push(x+e.index.getX(v));else for(let v=0;v<w.position.count;v++)y.push(x+v)}flush(e){if(!this.p.length)return;let t=new Wt;for(let[r,s,o]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])s.length&&t.setAttribute(r,new St(s,o));t.setIndex(this.i);let i=new st(t,this.material);i.name=this.name,e.add(i),this.p=this.c=this.u=this.i=this.n=null}};function Q0(n="潇湘校区"){let e="library",u=new Dt;u.name=n+" · 图书馆";let p=[-26.35,5.6,0],f=[-33+.22,33-.22,-30+.22,30-.22],g=[],y=[],d=[],m=[],S=[],w=[],x=j0(e.length*177+41),M=C=>C[Math.floor(x()*C.length)],v=[],E=[],R=(C,O)=>{C.vertexColors=!0;let K=new td(C,O);return v.push(K),K},b=R(new Hn({shininess:28,specular:1710618}),"建筑与家具"),_=R(new Ri,"软装与绿植"),A=R(new Hn({map:Ov(x),specular:2434081,shininess:19}),"木饰面"),N=R(new Hn({specular:9541273,shininess:70}),"金属"),B=R(new Hn({opacity:.18,transparent:!0,specular:16777215,shininess:45,depthWrite:!1}),"玻璃"),z=R(new Ut({toneMapped:!1}),"灯具"),G=new Zt,T=new dn(1,1,1,16),U=new ai(1,12,8),D=new dn(1,1,1,6),$=new ai(1,7,4),Q=new gn,be=new rr(1,.082,6,24),ue=new dn(1,.72,1,14),ee=new Bn,le=new Bn,j=new Gn,ce=new q,se=(C=0,O=0,K=0)=>C||O||K?le.setFromEuler(j.set(O,C,K,"YXZ")):ee;function W(C,O,K,fe,Se,Ie,Ge,Ze=0,ut=b,gt=0,At=0){ut.add(G,C,O,K,fe,Se,Ie,se(Ze,gt,At),Ge)}function de(C,O,K,fe,Se,Ie,Ge,Ze,ut=b,gt=0){ut.add(new Vs(fe,Se,Ie,1,Ge),C,O,K,1,1,1,se(gt),Ze)}function F(C,O,K,fe,Se,Ie,Ge=b,Ze=T){Ge.add(Ze,C,O,K,fe,Se,fe,ee,Ie)}function Ke(C,O,K,fe,Se,Ie=b){Ie.add(U,C,O,K,fe,fe,fe,ee,Se)}function ke(C,O,K,fe,Se=b,Ie=D){ce.set(O[0]-C[0],O[1]-C[1],O[2]-C[2]);let Ge=ce.length();Ge<1e-4||(le.setFromUnitVectors(J0,ce.normalize()),Se.add(Ie,(C[0]+O[0])/2,(C[1]+O[1])/2,(C[2]+O[2])/2,K,Ge,K,le,fe))}function Y(C,O,K,fe,Se,Ie=b,Ge=0,Ze=0){Ie.add(be,C,O,K,fe,fe,fe,se(Ge,Ze),Se)}function Te(C,O,K,fe,Se,Ie){let Ge=new Xi(fe,Se,Ie,1.75);return Ge.position.set(C,O,K),u.add(Ge),Ge}function ye(C,O,K,fe,Se,Ie=0,Ge){let Ze={x:K,z:fe,kind:C,label:O,r:Se,yaw:Ie};return Ge&&(Ze.seat=Ge),y.push(Ze),Ze}let Ae=(C,O,K,fe=0,Se=!1)=>d.push({seed:C,x:O,z:K,yaw:fe,sit:Se}),ae=(C,O,K,fe)=>g.push([C-K*.5,C+K*.5,O-fe*.5,O+fe*.5]),Ee,pe,Je,ct,Mt;function H(C,O,K,fe,Se,Ie,Ge,Ze,ut,gt=0){Je+Ge+4>2048&&(Je=4,ct+=Mt+8,Mt=0),(!pe||ct+Ze+4>2048)&&(pe=Gs(2048,2048),Ee=R(new Ut({map:Hs(pe),toneMapped:!1,alphaTest:.26}),"室内标识"),Je=4,ct=4,Mt=0),pe.save(),pe.translate(Je,ct),pe.beginPath(),pe.rect(0,0,Ge,Ze),pe.clip(),ut(pe,Ge,Ze),pe.restore(),Ee.add(Q,C,O,K,fe,Se,1,se(Ie,gt),16777215,[(Je+.5)/2048,1-(ct+Ze-.5)/2048,(Ge-1)/2048,(Ze-1)/2048]),Je+=Ge+8,Mt=Math.max(Mt,Ze)}let L=2048,ne=Gs(L,L);ne.scale(L/66,L/60),ne.translate(66/2,60/2);function Re(C,O,K,fe,Se=.4,Ie=.19,Ge="8,13,16"){ne.save(),ne.shadowColor="rgba("+Ge+","+Se+")",ne.shadowBlur=Ie*L/66,ne.shadowOffsetX=L*2,wt(ne,C-K/2-132,O-fe/2,K,fe,"#000"),ne.restore()}function Pe(C,O,K,fe,Se){ne.save(),ne.translate(C,O),ne.scale(K,fe);let Ie=ne.createRadialGradient(0,0,.01,0,0,1);Ie.addColorStop(0,Se),Ie.addColorStop(1,"#ffffff00"),wt(ne,-1,-1,2,2,Ie),ne.restore()}let Z=3490633,$e=1646887,Ue=13539666,Ye=11975871,He=16772548;function Ne(C,O,K=1,fe=0,Se=14472902,Ie=!0){F(C,fe+.215*K,O,.226*K,.43*K,Se,_,ue),F(C,fe+.426*K,O,.233*K,.05*K,Se,b),F(C,fe+.455*K,O,.204*K,.009*K,4273185,_);for(let Ge=0;Ge<23;Ge++){let Ze=2.39*Ge,ut=.64+x()*.93,gt=.08+(1.63-ut)*.34,At=Math.sin(Ze)*K*gt,Bt=Math.cos(Ze)*K*gt,on=[C,fe+.41*K,O],Ht=[C+At*.5,fe+K*(ut-.094),O+Bt*.5],zt=[C+At,fe+K*ut,O+Bt];ke(on,zt,.006*K,5793592,_);let fi=ce.set(zt[0]-Ht[0],zt[1]-Ht[1],zt[2]-Ht[2]);le.setFromUnitVectors(J0,fi.normalize()),_.add($,...zt,K*.076,K*(.16+x()*.13),K*.026,le,M([3503437,3892767,8562506,6323764]))}fe===0&&(Re(C,O,K*.44,K*.44,.6,.2),Ie&&ae(C,O,K*.53,K*.53))}function je(C,O,K,fe,Se,Ie,Ge){W(C,O+Ie*.5,K,fe-.008,Ie-.005,Se-.007,15391940);for(let Ze of[.002,Ie-.002])W(C,O+Ze,K,fe,.004,Se,Ge);W(C-fe/2+.003,O+Ie/2,K,.007,Ie,Se,Ge)}function dt(C,O,K,fe=Z){W(C,O+.01,K,.34,.018,.231,fe,0,N),W(C,O+.02,K-.032,.31,.005,.112,$e);for(let Se=0;Se<5;Se++)W(C,O+.023,K-.072+Se*.021,.31,.002,.003,fe);W(C,O+.022,K+.063,.124,.003,.074,8620428),W(C,O+.128,K-.134,.34,.217,.015,fe,0,N,-.226),W(C,O+.128,K-.124,.315,.188,.004,3297121,0,z,-.226);for(let Se=0;Se<5;Se++)W(C-.017,O+.162-.021*Se,K-.127+Se*.0047,.19-Se%2*.055,.007,.003,Se%2?15248755:8961740,0,z,-.226)}function it(C,O,K,fe){F(C,O+.109,K,.036,.218,fe,b),F(C,O+.213,K,.038,.009,Ye,N),F(C,O+.233,K,.037,.034,$e),F(C,O+.255,K,.016,.01,$e)}let ze=16777215,oe=16184559,V=13882318,Me=11709859,Ce=10856614,Oe=6178358,Le=12488016,ge=R(new Ri,"白石幕墙"),Qe=R(new Ut({toneMapped:!1}),"柔光与灯槽"),Ve=new dn(1,1,1,72),ht=new Ut({map:Bv(x),toneMapped:!1}),xt=R(ht,"山景 · 仅游戏"),Lt=3.95,tn=[-15,-9,-3,3,9,15,21,27],_n=[16579835,16775921,16777210],Tt=[7358522,12412460,3428187,7900550,3702912,11967350,15721164,9124645,7431253,3882564,15656923,14727798,15068405,16643820,11576985];wt(ne,-33,-30,66,60,"#a3a4a0");for(let C=-33;C<33;C+=1.2)for(let O=-30;O<30;O+=1.2)wt(ne,C+.008,O+.009,1.185,1.184,M(["#deded9","#e3e2dd","#dbdcd9","#e0e0db","#e4e5e1"]));for(let C=0;C<53e3;C++)wt(ne,x()*66-33,x()*60-30,.015+x()*.05,.024,x()>.5?"#63625c23":"#fbf6f04d");for(let C=-29;C<29;C+=3)Pe(-31,C,11,2.9,"#fffefea0");ne.save(),ne.translate(-33,-30),ne.transform(1,-.293,0,1,0,0);let Qt=ne.createLinearGradient(0,0,14.39,0);Qt.addColorStop(0,"#6c737a52"),Qt.addColorStop(.77,"#807e7339"),Qt.addColorStop(1,"#a29d9300");for(let C=0;C<=40;C++){let O=C%4?.123:.66;wt(ne,0,C*1.5-O*.5,14.4,O,Qt)}ne.restore();for(let C=-14;C<34;C+=6)Pe(C,2,5,8,"#fffaf19f");function Kt(C,O,K,fe,Se=.42){ae(C,O,K,fe),Re(C,O,K+.03,fe+.03,Se,.24),Re(C,O,K+.07,fe+.07,Se*.5,.69)}function cn(C,O,K=Lt,fe=.82,Se=.82){W(C,K/2,O,fe,K,Se,ze,0,ge),W(C,.063,O,fe+.014,.126,Se+.014,Me,0,N),W(C,.135,O,fe+.017,.01,Se+.017,9469286,0,N),Kt(C,O,fe,Se)}function An(C,O,K=Lt){W(C,K-.009,O,1.3,.026,.43,9342344);for(let fe=-4;fe<=4;fe++)W(C,K-.027,O+fe*.043,1.28,.018,.027,V);F(C+1.35,K-.035,O,.095,.069,V),F(C+1.35,K-.076,O,.075,.026,oe),F(C+1.35,K-.095,O,.029,.016,12671563)}function mr(C,O,K,fe){W(C,O+.55,K,.031,1.1,fe,13166061,0,B),W(C,O+1.13,K,.067,.06,fe+.04,Ce,0,N),W(C,O+.054,K,.112,.106,fe,Ye,0,N);for(let Se=0;Se<=fe;Se+=1.5)W(C,O+.55,K-fe/2+Se,.053,1.11,.042,Ce,0,N),W(C,O+.29,K-fe/2+Se,.084,.52,.07,Ye,0,N)}let rn=Gs(128,128);for(let C=0;C<7;C++){let O=59+Math.cos(C*2.4)*(C?38:0),K=66+Math.sin(C*2.4)*(C?41:0);$i(rn,68,120,O,K,2,"#9a9780"),rn.save(),rn.translate(O,K),rn.rotate(C*2.4+.34);let fe=rn.createLinearGradient(-24,0,22,0);fe.addColorStop(0,"#9a9e8a"),fe.addColorStop(.48,"#c4c7ba"),fe.addColorStop(.51,"#eef1e8"),fe.addColorStop(1,"#dadcc6"),rn.beginPath(),rn.moveTo(0,-30),rn.bezierCurveTo(22,-13,20,15,0,27),rn.bezierCurveTo(-21,14,-21,-18,0,-30),rn.fillStyle=fe,rn.fill(),rn.restore()}let Fe=R(new Ri({map:Hs(rn),side:Sn,alphaTest:.36}),"绿植 · 细枝叶");function Xe(C,O,K,fe=.52){let Se=[C,fe,O],Ie=K;for(let Ge=0;Ge<8;Ge++){let Ze=Ge*2.4,ut=[C+Math.cos(Ze)*Ie*.24,fe+Ie*(.26+.19*x()),O+Math.sin(Ze)*Ie*.24],gt=[C+Math.cos(Ze)*Ie*(.9+x()*.37),fe+Ie*(1.34+x()*.57),O+Math.sin(Ze)*Ie*(.9+x()*.37)],At=ut.map((Bt,on)=>Bt+(gt[on]-Bt)*.54+(on===1?.09:.27)*Ie*(x()-.5));ke(Se,ut,.031*Ie,6706244,A),ke(ut,At,.021*Ie,5851969,A),ke(At,gt,.011*Ie,5391157,_);for(let Bt=0;Bt<8;Bt++){let on=x()*Eo,Ht=.22+x()*.36,zt=[gt[0]+Math.cos(on)*Ie*Ht,gt[1]+Ie*(x()-.41)*.89,gt[2]+Math.sin(on)*Ie*Ht];ke(Bt%3?gt:At,zt,.005*Ie,6378040,_);for(let fi=0;fi<47;fi++){let di=x()*Eo,kr=Ie*.27*Math.sqrt(x()),bs=zt[0]+kr*Math.sin(di),to=zt[1]+Ie*(x()-.5)*.31,Ms=zt[2]+kr*Math.cos(di),Xo=M([3498058,3895352,5800768,6782774,9218635,3163688,5006639,6918983,9875307]);Fe.add(Q,bs,to,Ms,Ie*(.117+x()*.055),Ie*(.127+x()*.051),1,se(di,(x()-.5)*En,.5-x()),Xo)}}}}_.material.side=Sn,W(-26.5,8.6+.1,0,13.3,.2,60,ze,0,ge),W(-4.5,8.6+.1,0,31,.2,60,oe,0,ge),W(16.5,8.6+.1,13,11,.2,34,oe,0,ge),W(27.5,8.6+.1,0,11,.2,60,oe,0,ge),W(-26.5,8.6/2,30.13,13,8.6,.26,oe,0,ge),W(0,4.3,-30.12,66,8.6,.24,oe,0,ge),W(33.12,4.3,0,.24,8.6,60,ze,0,ge),W(6.5,4.3,30.12,53,8.6,.24,ze,0,ge);let Be=(C,O,K,fe)=>{W(C,4.12,O,K,.34,fe,oe,0,ge),W(C,4.31,O,K,.04,fe,V)};Be(-4.5,0,31,60),Be(16.5,13,11,34),Be(27.5,0,11,60),W(-20.06,4.18,0,.17,.79,60,ze,0,ge),mr(-20.08,4.44,0,60);for(let C=-27;C<30;C+=6){cn(-19.49,C,8.6,.97,.98),W(-32.67,4.3,C,.65,8.6,.74,15658730,0,ge),Kt(-32.67,C,.65,.74);for(let O=0;O<4;O++){let K=C-2.25+O*1.5;for(let fe of[2.07,6.4])fe<4&&K>-3&&K<3||(W(-32.95,fe,K,.043,4.18,1.49,13492974,0,B),W(-32.92,fe,K-.75,.127,4.18,.072,7892834,0,N),W(-32.88,fe+.81,K,.086,.052,1.51,Ce,0,N))}W(-32.84,4.29,C,.31,.41,6,14079440,0,N),C!==0&&W(-32.83,.09,C,.26,.18,6,Ye,0,N),W(-14.4,7.06,C,.41,2.79,5.37,6911611);for(let O=0;O<6;O++)W(-14.66,7.06,C-2.5+O,.083,2.82,.067,Ye,0,N);W(-15,5.04,C,1.67,1.52,6,13682618,0,A),W(-17.3,8.55,C,.12,.06,5.32,ze,0,z)}for(let C=0;C<2;C++)xt.add(Q,-33.88,5.48,-15+30*C,30,14.85,1,se(xn),ze);for(let C of[-2.49,2.49]){W(-32.79,1.56,C,.044,3.09,.97,13036284,0,B);for(let O of[-.5,.5])W(-32.79,1.56,C+O,.11,3.12,.058,Ye,0,N);W(-32.74,1.27,C,.02,.093,.94,14477289)}W(-32.72,3.61,0,.34,1.16,5.7,14539991),H(-32.54,3.49,0,3.65,.42,xn,688,82,ed("出  口     EXIT     ｜     返回校园","#3d574e","#fcfef8",42)),ye("exit","离开图书馆",-32,0,1.72,xn);for(let C of[-7.5,-6.28,-5.06,-3.84,3.84,5.06,6.28,7.5])de(-30.1,.45,C,1.64,.9,.21,.064,Ye,N),W(-30.1,.17,C,1.55,.25,.217,8752014,0,N),W(-30.1,.905,C,1.46,.02,.175,3686467,0,N),W(-30.1+.52,1.02,C,.063,.28,.15,$e,0,N,0,.19),W(-30.1+.554,1.02,C,.011,.24,.125,10012633,0,z,0,.19),W(-30.1+.827,.62,C,.025,.074,.098,2418076,0,z),W(-30.1-.69,.917,C,.16,.012,.14,7591598,0,z),Kt(-30.1,C,1.64,.21);W(-26.5,4.25,-19.24,12.2,8.5,.34,ze,0,ge),Kt(-26.5,-19.24,12.45,.34);for(let C=0;C<6;C++){let O=-31.25+1.9*C;W(O,8.6-.034,6.37,.145,.08,46.63,14802646),W(O,8.6-.081,6.37,.104,.026,46.63,ze,0,z),W(O,3.19,-18.99,.101,6.39,.032,ze,0,z)}for(let C=0;C<20;C++){let O=(C+.5)*xn/20,K=6.48+2.12*Math.cos(O),fe=-16.945-2.12*Math.sin(O);W(-26.48,K+.039,fe,12.51,.111,.174,ze,0,ge,-O);for(let Se=0;Se<6;Se++)W(-31.25+1.9*Se,K-.067*Math.cos(O),fe+.067*Math.sin(O),.103,.045,.167,ze,0,z,-O)}W(-26.5,3.56,-18.87,6.8,7.12,.2,14201217,0,A),H(-26.5,3.58,-18.752,6.72,7.01,0,608,652,(C,O,K)=>{let fe=C.createLinearGradient(0,0,0,K);fe.addColorStop(0,"#dfb57c"),fe.addColorStop(.33,"#fae4c2"),fe.addColorStop(1,"#a67d55"),wt(C,0,0,O,K,fe);for(let Se=5;Se<O;Se+=7)for(let Ie=5;Ie<K;Ie+=7)cs(C,Se,Ie,1.45+Math.cos(.017*Se+.01*Ie),"#866640");for(let Se=0;Se<O;Se+=76)$i(C,Se,0,Se,K,.9,"#ac8767")}),F(-26.5,.19,-15.2,2.54,.38,V,b,Ve),F(-26.5,.435,-15.2,2.66,.132,ze,b,Ve),F(-26.5,.509,-15.2,2.16,.02,5457195,b,Ve);for(let C=0;C<120;C++){let O=C*2.4,K=1+1.03*x();_.add($,-26.5+K*Math.sin(O),.543,-15.2+K*Math.cos(O),.22,.11,.19,ee,M([4353848,6386998,4412212]))}Xe(-26.5,-15.2,2.51),ae(-26.5,-15.2,4.84,4.84),Pe(-26.5,-15.2,3.86,3.86,"#221f14ea"),ye("sit","树下静坐",-26.5,-11.99,1.65,En,[-26.5,-12.74,En]),Ae(18,-12.38,9.31,0),Ae(109,-24.1,-15.06,-xn,!0);let We=Gs(2048,1024),et=["中国建筑史","结构力学","古典园林","列车设计","论语","河流地理","湖湘文库","算法","唐诗三百首","长沙志","沉积岩","医学新论","桥梁工程","计算机视觉","材料科学","文学读本","中南大学学报","城市空间","哲学","山水画集"];for(let C=0;C<16;C++){let O=C%4*512,K=Math.floor(C/4)*256;wt(We,O,K,512,256,"#37271d");let fe=O+6;for(;fe<O+491&&(x()>.96&&(fe+=23),!(fe>=O+491));){let Ie=Math.min(13+Math.floor(x()*23),O+510-fe),Ge=159+Math.floor(x()*77),Ze=K+251-Ge,ut=new ot(M(Tt)),gt=ut.r>.48?"#473b2a":"#f2dec3";wt(We,fe,Ze,Ie-1,Ge,"#"+ut.getHexString()),wt(We,fe+2,Ze+1,1,Ge-2,"#fffffb40"),wt(We,fe+Ie-3,Ze+1,2,Ge-1,"#18110c45");let At=0;for(let Bt of M(et))hn(We,Bt,fe+Ie/2,Ze+17+16*At++,Math.min(Ie-3,14),gt,500,"center");wt(We,fe+1,K+214,Ie-3,22,"#eee4d5");for(let Bt=0;Bt<3;Bt++)wt(We,fe+4,K+217+Bt*5,Ie-9,1.8,"#334444");wt(We,fe+4,K+239,Ie-9,3,gt),fe+=Ie}let Se=We.createLinearGradient(O,K,O,K+256);Se.addColorStop(0,"#120907dd"),Se.addColorStop(.32,"#140b0614"),Se.addColorStop(.77,"#ffffff00"),Se.addColorStop(1,"#18100644"),wt(We,O,K,512,256,Se)}let rt=R(new Ri({map:Hs(We)}),"中外文藏书");function nt(C,O,K,fe=4,Se=6,Ie=0,Ge=!0,Ze=!0){let gt=.27+.357*Se,At=fe*.865+.055,Bt=Math.cos(K),on=Math.sin(K),Ht=(zt,fi,di,kr,bs,to,Ms,Xo=A)=>W(C+Bt*zt+on*di,Ie+fi,O-on*zt+Bt*di,kr,bs,to,Ms,K,Xo);Ht(0,gt/2,0,At,gt,.049,5980719),Ht(0,.083,0,At,.166,.575,6900014);for(let zt=0;zt<=fe;zt++)Ht((zt-fe/2)*.865,gt/2,0,.055,gt,.693,9069118);for(let zt=0;zt<=Se;zt++)Ht(0,.177+.357*zt,0,At,.045,.665,9792844);Ht(0,gt-.02,0,At,.081,.72,6898477);for(let zt=0;zt<Se;zt++)for(let fi=0;fi<fe;fi++)for(let di of Ze?[1,-1]:[1]){let kr=Math.floor(x()*16),bs=(fi-fe*.5+.5)*.865,to=.36+.357*zt,Ms=di*(.238+x()*.066);if(rt.add(Q,C+Bt*bs+on*Ms,Ie+to,O-on*bs+Bt*Ms,.819,.324,1,se(K+(di===-1?En:0)),ze,[(kr%4*512+2)/2048,1-(Math.floor(kr/4)*256+254)/1024,508/2048,252/1024]),x()>.71){let Xo=bs+(x()-.5)*.7;Ht(Xo,to-.022,Ms,.04,.266,.046,M(Tt),b),Ht(Xo,to-.11,Ms+.021*di,.039,.028,.005,oe,b)}}for(let zt of[-1,1]){let fi=zt*(At/2+.003);Ht(fi,gt*.67,0,.015,.45,.57,13875858),H(C+Bt*(fi+.011*zt),Ie+gt*.67,O-on*(fi+.011*zt),.48,.35,K+zt*xn,128,94,(di,kr,bs)=>{hn(di,"阅 读",kr/2,20,23,"#563e2c",600,"center"),$i(di,8,39,120,39,2,"#766046"),hn(di,M(["文学","人文","科技","自然","艺术","地理"]),kr/2,64,29,"#503b27",500,"center")})}if(!Ie&&(Kt(C,O,Math.abs(Bt)*At+Math.abs(on)*.7,Math.abs(on)*At+Math.abs(Bt)*.7),Ge))for(let zt of Ze?[1,-1]:[1])ye("read","翻阅馆藏",C+zt*on,O+zt*Bt,Math.max(1.48,At*.46),K+(zt<0?En:0))}for(let C of[-24,-12,-6,6,12,18,24]){nt(-19.49,C,-xn,5,10,0,!0,!1),W(-19.04,1.966,C,.17,3.93,5,6178101,0,A),ae(-19.04,C,.17,5);for(let O of[.24,3.84])W(-19.855,O,C,.01,.035,4.31,16770222,0,z)}for(let C of[-19,0,29])for(let O of[-24,-28])Ne(O,C===-19?-18.18:C===0?28.84:11.4,.94);H(-26.55,3.8,29.962,8.38,2.25,En,890,238,(C,O,K)=>{hn(C,"中 南 大 学 图 书 馆",O/2,91,94,"#574632",500,"center","KaiTi,serif"),hn(C,"CENTRAL SOUTH UNIVERSITY LIBRARY",O/2,186,31,"#957251",500,"center","Georgia,serif")});for(let C=0;C<8;C++){let O=-16.3+C*6.43;for(let K of[-3.3,3.3])W(O,Lt-.065,2+K,6.39,.167,.36,oe,0,ge),W(O,Lt-.086,2+K-Math.sign(K)*.264,6.18,.02,.125,ze,0,z);for(let K of[-3.11,3.11])W(O+K,Lt-.067,2,.212,.159,6.42,oe,0,ge),W(O+K-Math.sign(K)*.183,Lt-.082,2,.094,.024,6.027,ze,0,z);An(O+.87,.17);for(let K of[-2.68,2.68])for(let fe of[-2.6,2.6])F(O+fe,Lt-.061,2+K,.069,.045,He,z)}let _e=["信仰","理想","志向","笃学","青春","创新","求真","报国","阅读","明德","厚积","博雅","修身","传承","探索","求知"],P=new Wt;P.setAttribute("position",new St([-.5,0,0,.5,0,0,.5,1,0,-.5,.4,0],3)),P.setIndex([0,1,2,2,3,0]),P.computeVertexNormals();let te=["中南大学","博学","慎思","明辨","笃行","天下","独立","求索","自由","梦想","以人为本","经世致用","认识","知行合一","创新","自强不息","时代","传承","求真","求实","前行"];for(let C=0;C<7;C++)for(let O of[-1,1]){let K=-14.7+C*6.45,fe=2+O*3.52,Se=O===1?En:0,Ie=C*2+(O>0?1:0);cn(K,fe,Lt,.92,.83);let Ge=fe-O*.65;de(K,1.43,Ge,.962,2.84,.53,.046,16316659);for(let Ze of[-1,1])H(K+.485*Ze,1.47,Ge,.514,2.7,Ze*xn,74,371,(ut,gt,At)=>{wt(ut,0,0,gt,At,"#fff7e6"),hn(ut,String(Ie+1).padStart(2,"0"),gt/2,64,32,"#967a51",400,"center","Georgia, serif");for(let Bt=0;Bt<2;Bt++)hn(ut,_e[Ie][Bt],gt/2,119+Bt*26,24,"#aa976e",500,"center");$i(ut,37,168,37,322,.9,"#d9ccac")});if(H(K,1.468,Ge-O*.268,.932,2.73,Se,195,566,(Ze,ut,gt)=>{let At=Ze.createLinearGradient(0,0,ut,gt);At.addColorStop(0,"#fff4db"),At.addColorStop(.45,"#fffcf7"),At.addColorStop(1,"#fff0d7"),wt(Ze,0,0,ut,gt,At);for(let Bt=0;Bt<215;Bt++){let on=x()*ut,Ht=x()*gt;Ht>116&&Ht<264||hn(Ze,M(te),on,Ht,8+x()*8,M(["#b8a99896","#b7b1a360","#9e897b75"]),500,"center")}hn(Ze,_e[Ie],ut/2,178,57,"#81643c",500,"center","SimSun,serif"),hn(Ze,"中 南 大 学 图 书 馆",ut/2,238,13,"#b18d5f",500,"center")}),ge.add(P,K,.012,Ge-O*.282,.966,1.109,1,se(Se),15132388),Kt(K,Ge,.97,.59),(C%2===1||O<0)&&Ne(K+.984,Ge,1.14,0,ze),Pe(K,Ge-.42*O,1.71,2.2,"#fff4dc84"),C%2===0&&C<6){let Ze=K+3.05;W(Ze,.366,fe,2.07,.732,.64,ze),W(Ze,.876,fe,2.044,.311,.601,12049132,0,B);for(let ut=0;ut<3;ut++)je(Ze-.62+ut*.62,.741,fe,.33,.412,.056,M(Tt));for(let ut of[-1,1])for(let gt of[-.297,.297])W(Ze+ut,.876,fe+gt,.016,.331,.016,Ye,0,N);Kt(Ze,fe,2.08,.64)}}H(32.936,1.972,2,5.9,3.19,-xn,830,456,(C,O,K)=>{wt(C,0,0,O,K,"#f7f6ed"),hn(C,"L1",54,133,115,"#243f3e",500),hn(C,"潇湘校区图书馆",56,242,27,"#37514c",600),hn(C,"楼层索引",56,296,31,"#b99565",500),hn(C,"FLOOR DIRECTORY",57,336,16,"#957a55",500);let fe=["流通借还、咨询、自助服务","自然科学图书  TP – Z","自然科学图书  N – TN","社会科学图书  I – K","读者自习区、研讨间","社会科学图书  F – H","社会科学图书  A – E、外文图书"];for(let Se=0;Se<7;Se++)$i(C,302,65+54*Se,792,65+54*Se,1,"#b2b4ad"),hn(C,"L"+(7-Se),305,91+54*Se,24,"#a98758",600),hn(C,fe[6-Se],383,91+54*Se,23,"#274542",500)});for(let C of[-.5,4.5])Ne(31.9,C,1.45,0,ze);function ie(C,O,K,fe){W(C,3.15,O,3.81,.513,.087,6839114,K);for(let Se of[-1,1])F(C+1.42*Se*Math.cos(K),3.65,O-1.42*Se*Math.sin(K),.009,.57,Ye,N);for(let Se of[-1,1])H(C+Se*.046*Math.sin(K),3.159,O+Se*.046*Math.cos(K),3.76,.459,K+(Se<0?En:0),482,58,ed(fe,"#455551","#f7f4e9",24,500))}ie(-18.27,1.34,-xn,"咨询 · 借还     /     自助服务     /     书庭"),ie(16.68,-3.56,0,"书庭     ·     READING COURT"),ie(2.23,-5,0,"阅览空间     ·     READING ROOM");let re=-12.8,k=8.43;de(re,.482,k,7.76,.934,1.06,.154,16118764),de(re,.946,k,7.86,.098,1.14,.046,14139808,A);for(let C=0;C<128;C++)W(re-3.47+C*.0545,.487,k-.548,.026,.664,.039,14272686,0,A);W(re,.175,k-.576,7.061,.027,.017,16768925,0,z),H(re,.56,k-.578,3.4,.38,En,525,61,ed("借  还  ·  咨  询      INFORMATION","#a58259","#fff7e5",28)),Kt(re,k,7.81,1.11),ae(-12.38,9.31,.46,.5),ye("read","办理借阅",re,k-1.07,2.09,En);for(let C of[-15.15,-12.8,-10.42])W(C,1.015,k,.27,.031,.197,Z),F(C,1.136,k,.031,.27,Ce,N),W(C,1.29,k,.526,.334,.057,Z),W(C,1.298,k+.031,.497,.29,.011,7913682,0,z),W(C,1.007,k+.292,.427,.028,.158,$e),je(C-.625,.997,k-.174,.214,.271,.035,M(Tt)),W(C+.457,1.024,k-.32,.198,.069,.196,Z),W(C+.457,1.062,k-.32,.146,.011,.158,12116929,0,z);for(let C of[-16.24,-9.37])Ne(C,k,.37,1,ze,!1);function he(C,O,K){let fe=Math.sin(K),Se=Math.cos(K);de(C,.052,O,.757,.104,.527,.04,Ce,N,K),W(C,.553,O,.568,1,.295,ze,K),de(C,1.32,O,.762,.776,.186,.059,V,b,K),H(C+fe*.099,1.372,O+Se*.099,.662,.546,K,220,182,(Ie,Ge,Ze)=>{wt(Ie,0,0,Ge,Ze,"#194f51"),hn(Ie,"中南大学图书馆",14,27,16,"#d8e8e5"),hn(Ie,"自助借还",14,72,31,"#faf7eb"),wt(Ie,15,122,188,39,"#d6c49e"),hn(Ie,"请刷校园卡",110,141,19,"#204740",600,"center")}),W(C+.19*fe,.973,O+.19*Se,.823,.063,.515,ze,K),W(C+.23*fe,1.012,O+.23*Se,.262,.018,.202,Z,K),W(C+.23*fe,1.024,O+.23*Se,.19,.009,.133,9625005,K,z),Kt(C,O,.841,.663),ye("read","自助借阅",C+fe,O+Se,1.32,K)}he(-21.46,9.42,-xn),he(-21.46,10.83,-xn),he(-21.46,12.24,-xn),he(-21.46,-4.83,-xn),he(-21.46,-6.24,-xn);function ve(C,O,K){let fe=(Se,Ie,Ge,Ze)=>{cs(C,Se+Ge*.33,Ie+Ge*.5,Ge*1.05,"#102d23a5");for(let ut=0;ut<28;ut++){let gt=Eo*x(),At=Ge*Math.sqrt(x()),Bt=Ie+At*Math.cos(gt),on=Se+At*Math.sin(gt),Ht=Ge*(.12+x()*.21);cs(C,on,Bt,Ht,Ze),cs(C,on-Ht*.23,Bt-Ht*.32,Ht*.77,M(["#82ad5088","#4a892f82","#c0d2646a"]));for(let zt=0;zt<7;zt++)cs(C,on+Ht*x(),Bt-Ht*x(),Ht*.24,M(["#b0b94f66","#46652480","#d7d4796f"]))}};wt(C,0,0,O,K,"#28432b"),wt(C,0,K*.2,O,K*.57,"#b1bfa1"),wt(C,0,K*.37,O,K*.24,"#747e79"),$i(C,0,K*.486,O,K*.486,2,"#ffe092"),$i(C,0,K*.503,O,K*.503,2,"#ffe092");for(let Se=0;Se<34;Se++)for(let Ie of[0,1])$i(C,Se*38,K*(.421+Ie*.133),Se*38+17,K*(.421+Ie*.133),1.5,"#f5f7ed");for(let Se=0;Se<15;Se++){let Ie=O*x(),Ge=K*(.407+.15*(Se%2));wt(C,Ie+2,Ge+3,24,12,"#424d47"),wt(C,Ie,Ge,24,12,M(["#edf2e3","#b7997d","#ca6444","#49535c"])),wt(C,Ie+4,Ge+1,4,10,"#364242"),wt(C,Ie+16,Ge+1,4,10,"#364242")}for(let Se of[0,1])for(let Ie=0;Ie<45;Ie++){let Ge=K*(.23+.52*Se)+x()*25-12;fe(O*Ie/44,Ge,22+x()*16,M(["#346926","#419029","#718f2a","#509233"])),fe(O*Ie/44,K*(.11+.77*Se)+x()*28-14,43+x()*17,M(["#224531","#256428","#528425","#2a7235"]))}wt(C,0,0,O,K,"#10343125"),hn(C,"麓 山 之 夏",O*.048,K*.18,K*.091,"#faf8e9",600),hn(C,"A  L A N E  I N  S U M M E R",O*.05,K*.278,K*.029,"#f9f3df",500)}let J=-6.13;W(J,1.935,29.871,15.08,3.87,.19,16316663),W(J,2.047,29.744,8.44,3.14,.087,7494726),H(J,2.046,29.684,8.31,3.017,En,1178,425,ve);for(let C of[-12.17,.01])Ne(C,28.44,1.51,0,ze);for(let C of[-16.66,4.31])for(let O of[15.07,20.67,26.27])nt(C,O,C<0?xn:-xn,5,9);function xe(C,O){for(let fe of[.067,.392])W(C,fe,O,.691,.095,.483,16579835);for(let fe of[-.29,.29])W(C+fe,.233,O,.091,.278,.483,16579835);W(C,.019,O,.635,.038,.433,Ce),Kt(C,O,.699,.494,.64)}for(let C=0;C<5;C++)for(let O=0;O<8;O++){let K=J+(O-3.5)*1.256+(O>3?.44:-.44),fe=16.48+C*1.85;xe(K,fe),C===2&&O===6||C===3&&O===4?Ae(39+O,K,fe,En,!0):(O===3||O===4||O===0||O===7)&&ye("sit","在展区坐下",K,fe-.659,1.08,En,[K,fe,En])}for(let C of[15.7,20.51,25.55])W(-14.23,1.19,C,.332,2.377,1.576,15986922),W(-14.23,.104,C,.791,.21,1.737,V),Kt(-14.23,C,.78,1.751),H(-14.056,1.32,C,1.38,1.863,xn,214,307,(O,K,fe)=>{let Se=C<18?0:C<22?1:2;wt(O,0,0,K,fe,["#36554c","#9f5734","#355461"][Se]),hn(O,"0"+(Se+1),17,64,74,"#eadcbb",400,"left","Georgia,serif"),hn(O,["山水之间","书香校园","湖畔四时"][Se],18,145,34,"#fdfffe",500),$i(O,17,176,196,176,1,"#e8f2ea"),hn(O,"中南大学  ·  主题摄影展",18,203,15,"#fff3d0",400),hn(O,"潇湘校区图书馆",18,268,13,"#fff3d0",400)});function X(C,O,K,fe=!1){let Se=fe?8871999:11041099;for(let Ge of[-.186,.186])for(let Ze of[-.191,.191])ke([C+Ge*1.12,.029,O+Ze*1.12],[C+Ge,.45,O+Ze],.019,fe?Z:Ce,N);W(C,.426,O,.487,.066,.486,Se,0,A);let Ie=O+K*.211;for(let Ge of[-.202,.202])ke([C+Ge,.418,Ie],[C+Ge,.852,Ie+K*.074],.018,Z,N);if(fe)for(let Ge=0;Ge<4;Ge++)W(C,.59+Ge*.087,Ie+K*(.02+.014*Ge),.462,.063,.032,Se,0,A,.15*K);else W(C,.731,Ie+K*.059,.482,.251,.044,10714198,0,A,.17*K);Kt(C,O,.486,.555,.31)}function me(C,O,K){W(C,.726,O,4.42,.084,1.51,13213291,0,A),W(C,.669,O,4.42-.11,.044,1.51-.104,7494199,0,A);for(let Ie of[-1.989,0,1.989])for(let Ge of[-.57,.57])W(C+Ie,.33,O+Ge,.083,.66,.078,7758675,0,N);W(C,1.029,O,4.42-.13,.47,.064,13024423),W(C,1.273,O,4.42-.116,.043,.092,10390899);for(let Ie of[-1.96,1.96])F(C+Ie,1.258,O,.023,.93,Z,N),F(C+Ie,.798,O,.084,.04,Z,N);W(C,1.718,O,4.174,.09,.253,10519646,0,N),W(C,1.67,O,4.123,.01,.22,16770723,0,z),Kt(C,O,4.42,1.51);for(let Ie=-1;Ie<=1;Ie++)for(let Ge of[-1,1]){let Ze=C+Ie*1.418,ut=O+Ge*1.166,gt=Ge>0?0:En;X(Ze,ut,Ge),Ie===0&&Ge===1&&K%2===0?Ae(28+K,Ze,ut,gt,!0):Ie!==0&&ye("sit","落座自习",Ze,ut+Ge*.76,1.076,gt,[Ze,ut,gt]),Ie===0&&Ge===1?dt(Ze,.77,O+.471):(je(Ze,.77,O+Ge*.405,.215,.293,.042,M(Tt)),x()>.61&&je(Ze+.23,.77,O+Ge*.394,.215,.292,.044,M(Tt)),W(Ze-.237,.779,O+Ge*.49,.015,.015,.174,Z)),x()>.73&&it(Ze+.506,.77,O+Ge*.19,M([1787451,16447723,5848111,6594492])),W(Ze,1.01,O+Ge*.042,.142,.059,.013,ze)}}let we=0;for(let C of[-9.7,-16,-22.3])for(let O of[-13.73,-6.93,.19,7.27])me(O,C,we++);for(let C of[-26,-13.74,-6.95,.19,7.28,27.47])nt(C,-28.872,0,6,8,0,!0,!1);for(let C of[-10.2,-3.26,3.77])for(let O of[-12.82,-19.13,-25.44])cn(C,O);for(let C of[8.93,15.57,22.25,28.99])for(let O of[13.27,19.79,26.32])nt(C,O,xn,5,6);for(let C of[-9.44,-17.2,-25.14])me(27.6,C,we++);for(let C of[-7,-13,-19,-25,7,14,21,28])C!==-7&&W(-6.24,Lt-.031,C,24.84,.066,.113,ze,0,z),W(27.5,Lt-.031,C,10.86,.066,.113,ze,0,z);for(let C=-17.72;C<32;C+=2.72){W(C,Lt-.024,18.12,.078,.049,22.784,16776952,0,z),(C<10.56||C>22.11)&&W(C,Lt-.024,-16.79,.076,.049,25.32,16775660,0,z);for(let O of[12.4,22.78,27.35])F(C+.48,Lt-.069,O,.113,.138,oe),F(C+.48,Lt-.144,O,.072,.025,16771783,z)}for(let C of[-14,-7,0,7,15,22,29])for(let O of[12.11,26.55])An(C,O);for(let C of[-14,-7,0,7,27])for(let O of[-8.1,-20.18])An(C,O);let De=R(new Ut({toneMapped:!1}),"天光 · 仅游戏");W(16.5,18.03,-17,11.32,.1,26.31,15858687,0,De);let qe=Gs(1024,2048);qe.scale(1024/11,2048/26),wt(qe,0,0,11,26,"#403025");for(let C=0;C<55;C++)for(let O=-1;O<5;O++){let K=.2*C,fe=O*5.2+C%3*1.7;wt(qe,K+.003,fe,.193,5.189,M(["#87624d","#8b6453","#765139","#8f6a52","#7a5a49","#835f4b"]));for(let Se=0;Se<21;Se++){let Ie=K+.007+x()*.178,Ge=fe+x()*5;$i(qe,Ie,Ge,Ie+.008,Ge+.15+x()*.81,.009,Se%3?"#52381a1c":"#f1e8bc1e")}cs(qe,K+.043,fe+.068,.012,"#443528"),cs(qe,K+.164,fe+.068,.012,"#443528")}function tt(C,O,K,fe,Se){qe.save(),qe.translate(C-11,O+30),qe.scale(K,fe);let Ie=qe.createRadialGradient(0,0,0,0,0,1);Ie.addColorStop(0,"rgba(27,19,14,"+Se+")"),Ie.addColorStop(.42,"rgba(27,19,14,"+Se*.6+")"),Ie.addColorStop(1,"rgba(17,12,8,0)"),wt(qe,-1,-1,2,2,Ie),qe.restore()}for(let C of[11.2,21.8])tt(C,-17,1.3,19,.69);let yt=new st(new gn(11,26),new Hn({map:Hs(qe),specular:3420980,shininess:39}));yt.rotation.x=-xn,yt.position.set(16.5,.016,-17),yt.name="书庭 · 木地板",u.add(yt);function bt(C,O,K,fe,Se){let Ie=Math.cos(K),Ge=Math.sin(K),Ze=(gt,At,Bt,on,Ht,zt,fi,di=ge)=>W(C+Ie*gt+Ge*Bt,At,O-Ge*gt+Ie*Bt,on,Ht,zt,fi,K,di),ut=(fe===10?11:26)/fe;for(let gt=0;gt<fe;gt++){let At=(gt-(fe-1)/2)*ut;Se&&Math.abs(At)<2.19||(Ze(At,1.976,0,ut,3.932,.042,11916510,B),Ze(At,.125,0,ut,.25,.177,Me),Ze(At,1.966,-ut*.012,.072,3.94,.165,Z,N),Ze(At,3.219,0,ut,.083,.13,Z,N));for(let on=0;on<3;on++){let Ht=4+on*4.31;Ze(At,Ht+.93,0,ut-.016,1.839,.174,oe),Ze(At,Ht+3.09,-.098,ut-.005,2.439,.037,M([5004900,6979720,6517627,5334643]),N),Ze(At-ut/2,Ht+3.093,-.039,.055,2.461,.094,Z,N),Ze(At,Ht+3.763,-.039,ut,.061,.083,Z,N),Ze(At,Ht+4.309,.073,ut,.142,.35,14802648),Ze(At,Ht+4.122,.031,ut-.021,.033,.032,16768932,z),(gt+2*on)%6===0&&Ze(At,Ht+3.974,-.055,.7,.046,.036,16772026,z)}Ze(At,17.421,.018,ut-.016,.826,.227,ze)}if(Se)for(let gt of[-1,1])Ze(gt*2.284,1.947,.022,.177,3.893,.24,Ye,N),Ze(gt*2.993,1.913,.139,1.42,3.79,.04,13756397,B);Ze(0,3.857,0,fe*ut,.174,.39,V),Ze(0,17.877,0,fe*ut,.093,.57,Ce)}bt(11,-17,xn,20,!1),bt(22,-17,-xn,20,!1),bt(16.5,-30,0,10,!1),bt(16.5,-4,En,10,!0),ae(11,-17,.29,26),ae(22,-17,.29,26);for(let C of[12.648,20.352])ae(C,-4,3.296,.39);function ft(C,O,K,fe){tt(C,O,1.641,2.388,.66),tt(C+.64,O-.3,2,1.89,K?.58:.16);for(let Ze of[-.56,.56])for(let ut of[-.46,.46])tt(C+Ze,O+ut,.146,.171,.64);for(let Ze of[-1,1])for(let ut of[-.206,.206])for(let gt of[-.22,.22])tt(C+ut,O+Ze*.953+gt,.095,.14,.78);W(C,.743,O,1.33,.039,1.12,Z,0,N);for(let Ze=0;Ze<9;Ze++)W(C,.773,O-.51+Ze*.127,1.388,.053,.121,10778451,0,A);for(let Ze of[-.55,.55])for(let ut of[-.451,.451])W(C+Ze,.378,O+ut,.047,.75,.047,Z,0,N);if(Kt(C,O,1.386,1.148),X(C,O-.953,-1,!0),X(C,O+.953,1,!0),ye("sit","坐在书庭",C+fe*.848,O+.986,1.23,0,[C,O+.953,0]),je(C-.33,.804,O+.26,.221,.271,.031,3232586),it(C+.36,.804,O+.26,15197918),!K)return;F(C,1.436,O,.035,2.89,10977621,A),F(C,.06,O,.294,.095,Z,N);let Se=1.975,Ie=new is(Se,.696,10,1,!0),Ge=16445915;_.add(Ie,C,2.626,O,1,1,1,ee,Ge);for(let Ze=0;Ze<10;Ze++){let ut=Ze*Eo/10,gt=Math.sin(ut)*Se,At=Math.cos(ut)*Se;ke([C,2.921,O],[C+gt,2.257,O+At],.014,10651488,A),ke([C,2.24,O],[C+.49*gt,2.568,O+.49*At],.011,8218696,A),W(C+Math.sin(ut+En/10)*Se*.951,2.215,O+Math.cos(ut+En/10)*Se*.951,1.224,.134,.012,Ge,ut+En/10,_)}F(C,2.994,O,.053,.105,12161382,A)}for(let C of[-1,1]){let O=16.5+C*3.13;ft(O,-8.03,C<0,-C),ft(O,-12.14,C>0,-C),ft(O,-17.19,C<0,-C),ft(O,-23.25,C>0,-C);for(let K of[-6,-14.66,-20.23,-26.69]){let fe=16.5+C*4.45;W(fe,.377,K,1.041,.684,1.705,6045993,0,A);for(let Se=0;Se<5;Se++)W(fe,.121+.128*Se,K,1.086,.108,1.746,9068601,0,A);W(fe,.736,K,1.08,.046,1.79,12820344,0,A),W(fe,.764,K,.937,.026,1.623,4207137);for(let Se=0;Se<22;Se++){let Ie=x()*Eo,Ge=x()*.47,Ze=fe+Math.cos(Ie)*Ge,ut=K+Math.sin(Ie)*Ge*1.48;for(let gt=-1;gt<=1;gt++)Fe.add(Q,Ze,.906,ut,.342,.48,1,se(Ie+gt*.5,.8*x(),gt*.6),M([9482585,5274945,5281091]));Se%2===0&&_.add($,Ze,1.18,ut,.061,.043,.059,ee,M([15779278,16768225,16775927]))}(K===-20.23||K===-6&&C>0)&&Xe(fe-C*.18,K,.912,.78),ae(fe,K,1.08,1.79),tt(fe,K,1.36,2,.88)}}let $t=[];for(let C=0;C<7;C++){let O=[11,4.92,-5-C*3.33];for(let K=1;K<=19;K++){let fe=K/19,Se=11+fe*11,Ie=4.92-1.52*Math.sin(fe*En),Ge=-5-C*3.33-fe*2.25;ke(O,[Se,Ie,Ge],.01,3223338),F(Se,Ie-.063,Ge,.018,.13,Z),Ke(Se,Ie-.166,Ge,.047,16768903,z),$t.push(Se,Ie-.166,Ge),O=[Se,Ie,Ge]}}Ae(48,13.37,-9,En,!0),Ae(74,19.63,-13.093,En,!0),Ae(59,-28.92,4.93,xn),Ae(32,-21.41,18.75,-xn),Ae(96,6.68,18.42,-xn);for(let C of d)C.x>11&&C.x<22&&C.z<-4?tt(C.x,C.z,.93,1.18,.68):Pe(C.x,C.z,.727,.826,"#1f151088");W(16.5,2.04,-29.78,6.62,3.54,.26,11703150,0,A);for(let C=0;C<58;C++)W(13.28+C*.113,2.041,-29.58,.038,3.46,.135,7885108,0,A);W(16.5,1.882,-29.456,3.273,1.224,.125,3430732),H(16.5,1.88,-29.389,3.24,1.204,0,424,157,(C,O,K)=>{wt(C,0,0,O,K,"#355548"),hn(C,"书   庭",O/2,59,58,"#fffce6",500,"center","KaiTi,serif"),hn(C,"R  E  A  D  I  N  G      C  O  U  R  T",O/2,118,14,"#e8cd96",500,"center")}),ae(16.5,-29.72,6.64,.68);for(let C of[13.83,19.17])Ne(C,-28.81,1.594,0,ze);let kt=new Nr(16775405,1.78);kt.position.set(-4,7.3,2.6),u.add(kt);let Rn=new Nr(14807039,.93);Rn.position.set(6,3,-5),u.add(Rn),Te(-25.9,6.83,-9.46,16768953,37,14.74),Te(-29,5.75,3.1,16317951,64,19.84),Te(-9,3.21,10,16768935,22,10);let gr=Te(15.47,5.03,-12.6,16767915,43,18.51),ii=Gs(96,96),Qi=ii.createRadialGradient(48,48,0,48,48,48);Qi.addColorStop(0,"#fffffaff"),Qi.addColorStop(.1,"#ffffecca"),Qi.addColorStop(.27,"#ffcc7047"),Qi.addColorStop(.63,"#ffb04712"),Qi.addColorStop(1,"#ffaf4400"),wt(ii,0,0,96,96,Qi);let fn=new Wt;fn.setAttribute("position",new St($t,3));let ri=new Ls({map:Hs(ii),size:1.1,toneMapped:!1,transparent:!0,depthWrite:!1,blending:os}),si=new ns(fn,ri);si.name="庭院灯晕 · 仅游戏",si.userData.hallPreview=!0,si.renderOrder=3,u.add(si),E.push(fn,ri,ri.map);let Jn={value:1};function kn(C){C.uniforms.xxDay=Jn,C.vertexShader=`varying vec3 xxRoomPos;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
xxRoomPos=position;`),C.fragmentShader=`varying vec3 xxRoomPos; uniform float xxDay;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)}ge.material.onBeforeCompile=kn,b.material.onBeforeCompile=kn,A.material.onBeforeCompile=kn,N.material.onBeforeCompile=kn,_.material.onBeforeCompile=kn;for(let C of v)C.flush(u);let Wr=new Dt;Wr.name="地坪反射 · 仅游戏",Wr.scale.y=-1,Wr.userData.hallPreview=!0;let Xr=[ge,z,Qe,b,A,xt,rt,_,N,Fe];for(let C of u.children){if(!C.isMesh||((C.material===ht||C.material===De.material)&&(C.userData.hallPreview=!0),!Xr.some(fe=>fe.material===C.material)&&C.name!=="室内标识"))continue;let O=new Ut({map:C.material.map,vertexColors:!0,toneMapped:!1,side:C.material.side,alphaTest:C.material.alphaTest});C.material===ht&&(O.color=ht.color),C.material===ge.material&&O.color.setRGB(.55,.56,.57);let K=new st(C.geometry,O);K.name="反射 · "+C.name,Wr.add(K)}u.add(Wr);let Dd=new Hn({map:Hs(ne),specular:3420979,shininess:60,opacity:.798,transparent:!0,depthWrite:!1});Dd.color.setRGB(.854,.854,.854);let Ba=new st(new gn(66,60),Dd);Ba.rotation.x=-xn,Ba.name="水磨石 · 通体地砖",Ba.renderOrder=-2,Ba.userData.hallFloor=!0,u.add(Ba);let Ud={light:-1};S.push(C=>{let O=Nv(Math.min(C-5.55,19.76-C)*.75,0,1);Math.abs(O-Ud.light)<.003||(Ud.light=O,Jn.value=O,gr.intensity=25+27*O,ri.opacity=1-.69*O,yt.material.color.setRGB(.49+.51*O,.36+.64*O,.31+.69*O),kt.intensity=1.39+.39*O,Rn.intensity=.59+.34*O,ht.color.setRGB(.029+1.21*O,.047+1.208*O,.099+1.179*O),De.material.color.setRGB(.012+1.11*O,.037+1.1*O,.118+1.07*O))});let Wo=new Set(E);u.traverse(C=>{C.isMesh&&(Wo.add(C.geometry),Wo.add(C.material),C.material.map&&Wo.add(C.material.map))});for(let C of v)Wo.has(C.material)||(C.material.map&&C.material.map.dispose(),C.material.dispose());function kd(C=0,O=0,K=15){for(let fe of S)fe(K);for(let fe of w)fe(C,O)}function R1(){u.removeFromParent();for(let C of Wo)C.dispose();Wo.clear()}return kd(),{group:u,spawn:p,bounds:f,boxes:g,spots:y,people:d,targets:m,update:kd,dispose:R1,cameraCeiling:(C,O)=>C<-22.5?8.2:C>13&&C<20&&O<-6?8:3.68}}var id={stone:"石材",concrete:"混凝土",asphalt:"沥青路面",brick:"砌筑砖",soil:"泥土",wood:"木材",metal:"金属",glass:"玻璃",ceramic:"陶瓷",water:"水面",grass:"草地",plant:"绿植",plastic:"塑料",fabric:"织物",paper:"纸张",light:"灯具",rubber:"橡胶",paint:"涂装面",target:"运动靶"},em=["","grass","water","asphalt","stone","glass","light","brick","concrete","grass","wood","paint"],tm={XX_stone_pale:["stone","浅色石材"],XX_glass_dark:["glass","深色玻璃"],XX_metal_aluminium:["metal","铝合金"],XX_metal_alu:["metal","铝合金"],XX_metal_nickel:["metal","镍色金属"],XX_metal_silver:["metal","银色金属"],XX_metal_gold:["metal","金色金属"],XX_wood_cedar:["wood","杉木"],XX_glass_frost:["glass","磨砂玻璃"],XX_glass_ice:["glass","浅色玻璃"],XX_glass_mirror:["glass","镜面玻璃"],XX_glass_blue:["glass","蓝色玻璃"],XX_glass_pane:["glass","平板玻璃"],XX_stone_slate:["stone","板岩"],XX_stone_base:["stone","基座石"],XX_stone_step:["stone","石阶"],XX_stone_buff:["stone","米黄石材"],XX_stone_grey:["stone","灰色石材"],XX_concrete_joint:["concrete","混凝土接缝"],XX_paint_verm:["paint","朱红漆"],XX_paint_jade:["paint","青绿漆"],XX_paint_indigo:["paint","靛蓝漆"],XX_paint_label:["paint","印刷标识"],XX_plant_leaves:["plant","枝叶"],XX_light_led:["light","发光二极管"],XX_light_night:["light","夜景照明"],asphalt:["asphalt"],bank:["stone","驳岸石"],bark:["wood","树皮"],brick:["brick"],concrete:["concrete"],grass:["grass"],d_grass:["grass","草坡"],park:["grass"],greenroof:["grass","屋顶绿化"],meadow:["grass","草甸"],hedge:["plant","绿篱"],forest:["plant","林木"],gravel:["stone","砾石"],marble:["stone","大理石"],mud:["soil"],water:["water"],wood:["wood"],metal:["metal"],rail:["metal","金属栏杆"],tin:["metal","金属板"],steel:["metal","钢材"],d_zinc:["metal","锌板"],tile:["ceramic","面砖"],stone:["stone"],mark:["paint","路面标线"],yellow:["paint","道路标线"],walk:["stone","步道铺装"],paving:["stone","铺路石"],plaza:["stone","广场铺装"],cs_buff:["stone","浅色饰面石"],cs_weathered:["concrete","风化墙面"],cs_red:["brick","红砖"],ln_porcelain:["ceramic","瓷砖"],ln_library_stone:["stone","石材饰面"],ln_ochre:["paint","赭色涂层"],wall:["concrete","墙体"],ivory:["stone","浅色石材"],trim:["stone","装饰线脚"],roof:["concrete","屋面"],white:["metal","白色涂层金属"],dark:["paint","深色饰面"],cs_net:["fabric","围网"],clear_dining:["glass","玻璃幕墙"],clear_stair:["glass","楼梯间玻璃"],auto_glass:["glass","车窗玻璃"],river_granite:["stone","花岗岩"],river_seat:["stone","石凳"],river_coping:["stone","压顶石"],river_rubber:["rubber","塑胶跑道"],river_gilt:["metal","鎏金饰面"],river_pier:["concrete","桥墩"],river_tiles:["ceramic","陶瓦"],river_blue:["paint","蓝色彩绘"],river_red:["paint","朱红漆"],river_paint:["paint","涂装面"],river_oxide:["paint","氧化铁红漆"],river_stone:["stone","石料"],river_wood:["wood","木构件"],石缝木色:["wood","木饰面"],餐桌:["wood","餐桌面"],软椅:["fabric","坐垫"],瓷缝:["ceramic","瓷砖接缝"],金墨:["paint","金色题字"],分区黄管:["metal","黄漆管道"],止步带:["rubber","止步带"],"基坑 · 红壤与石屑":["soil","红壤与石屑"],砖红织物:["fabric","砖红织物"],"书庭 · 木地板":["wood","木地板"],建筑与家具:["paint","室内饰面"],室内标识:["paint","印刷标识"],柔光与灯槽:["light","灯槽"],白石幕墙:["stone","白石幕墙"],"水磨石 · 通体地砖":["stone","水磨石地砖"]},zv=[[/灯|^glow_|^lit_/i,"light","照明灯具"],[/glass|window|mirr|玻|釉背板/i,"glass","建筑玻璃"],[/花岗石|花岗岩/,"stone","花岗岩"],[/白砂石/,"stone","白砂石"],[/石|磨光/,"stone","石材饰面"],[/timber|木/i,"wood","木饰面"],[/brick|砖/i,"brick","墙砖"],[/黄铜/,"metal","黄铜"],[/铝/,"metal","铝合金"],[/钢|锌|金属|车架|支架/,"metal","金属构件"],[/leaf_|绿植|枝叶|^hill/i,"plant","植物"],[/混凝土/,"concrete"],[/藏书|纸张/,"paper","书刊"],[/密目网|帘|织物|布/,"fabric"],[/红壤/,"soil","红壤"],[/瓦|瓷/,"ceramic"],[/^#|^东门|shadow/,"paint","装饰面"]];function Vv(n,e,t,i,r){let s=n.userData;if(s.parkTree)return!e.alphaTest&&r.r>r.g*1.2&&r.g>r.b*1.12&&r.r<.32?["wood","树干"]:["plant","枝叶"];if(s.lane||s.hit||/^运动靶 \d/.test(n.name))return["target","运动靶"];let o=(t||e.name||n.name||"").replace(/\.\d{3}$/,""),a=s.surfaceType||e.userData?.surfaceType||o.match(/^XX_([a-z]+)(?:_|$)/)?.[1];if(Object.hasOwn(tm,o))return tm[o];if(a&&Object.hasOwn(id,a))return[a];if(o==="软装与绿植")return r.g>r.r*1.04&&r.g>r.b*1.1?["plant","绿植"]:["fabric","软装织物"];if(o.startsWith("地坪")){let c=n.parent?.name||"";return c.includes("靶场")?["rubber","橡胶地坪"]:c.includes("咖啡")?["wood","木地板"]:["ceramic","地砖"]}for(let[c,l,h]of zv)if(c.test(o))return[l,h];return Object.hasOwn(id,o)?[o]:em[i]?[em[i]]:e.isMeshPhysicalMaterial&&e.transmission>0?["glass"]:e.metalness>.46?["metal"]:e.isMeshBasicMaterial&&e.toneMapped===!1?["light"]:["concrete","建筑表面"]}var Ws=192,nm=new WeakMap,im=new WeakMap;function Gv(n){let e=n.attributes.position,t=n.index,i=t?t.count:e.count;if(i<=Ws*2||e.isInterleavedBufferAttribute||e.normalized)return null;let r=nm.get(n);if(r&&r.version===e.version&&r.indices===t?.version)return r.boxes;let s=e.array,o=t?.array,a=new Float32Array(Math.ceil(i/Ws)*6);for(let c=0,l=0;c<i;c+=Ws,l+=6){let h=1/0,u=h,p=h,f=-h,g=f,y=f;for(let d=c,m=Math.min(i,c+Ws);d<m;d++){let S=(o?o[d]:d)*3,w=s[S],x=s[S+1],M=s[S+2];w<h&&(h=w),w>f&&(f=w),x<u&&(u=x),x>g&&(g=x),M<p&&(p=M),M>y&&(y=M)}a[l]=h,a[l+1]=u,a[l+2]=p,a[l+3]=f,a[l+4]=g,a[l+5]=y}return nm.set(n,{version:e.version,indices:t?.version,boxes:a}),a}var th=new pt,nh=new ot,Co=new ot;function Hv(n){let e=n.image;if(!e?.width||!e?.height)return null;let t=im.get(n);if(t&&t.version===n.version)return t.pixels;let i=null;if(e.data?.length===e.width*e.height*4&&e.data.BYTES_PER_ELEMENT===1)i=e;else if(typeof document<"u"&&!e.data)try{let r=document.createElement("canvas"),s=Math.min(1,768/Math.max(e.width,e.height));r.width=Math.max(1,Math.round(e.width*s)),r.height=Math.max(1,Math.round(e.height*s));let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(e,0,0,r.width,r.height),i=o.getImageData(0,0,r.width,r.height)}catch{}return im.set(n,{version:n.version,pixels:i}),i}function Dl(n,e,t,i,r,s){return n.getComponent(e,s)*r.x+n.getComponent(t,s)*r.y+n.getComponent(i,s)*r.z}function Wv(n,e,t,i,r,s,o,a){let c=e.attributes;if(c.tint){let h=c.tint,u=h.normalized||h.array.BYTES_PER_ELEMENT>1?1:1/255;Co.setRGB((u*h.getX(t))**2,(u*h.getY(t))**2,(u*h.getZ(t))**2)}else n.color?Co.copy(n.color):Co.setRGB(1,1,1),n.vertexColors&&c.color&&Co.multiply(nh.setRGB(Dl(c.color,t,i,r,s,0),Dl(c.color,t,i,r,s,1),Dl(c.color,t,i,r,s,2))),o&&o.instanceColor&&(o.getColorAt(a,nh),Co.multiply(nh));let l=n.map;if(l&&c.uv){let h=Hv(l);if(h){th.set(Dl(c.uv,t,i,r,s,0),Dl(c.uv,t,i,r,s,1)),l.matrixAutoUpdate&&l.updateMatrix(),l.transformUv(th);let u=pn.clamp(Math.floor(th.x*h.width),0,h.width-1),p=pn.clamp(Math.floor(th.y*h.height),0,h.height-1),f=(u+p*h.width)*4,g=h.data,y=g[f+3]/255*n.opacity;if(y<n.alphaTest||n.transparent&&y<.015)return!1;Co.multiply(nh.setRGB(g[f]/255,g[f+1]/255,g[f+2]/255,l.colorSpace||Qr))}}return!0}var Qn=new rs,Xv=new pt,Ta=new oi,Ma=new Ci,qv=new Et,nd=new Et,Aa=new Et,Ro=new Et,rm=new Ct,ih=new q,rh=new q,Ul=new q,Sa=new q,wa=new q,sm=new q,us=new ts,$v=/反射 ·|远景 ·|仅游戏|人群|行人|前景道具|短时光效|回收壳|粒子|(?:^|[ _])(?:hud|npc|actor|avatar|particle|proxy|skybox|player)(?:[ _]|$)/i;function Yv(n){let e=n.userData;return!n.visible||n.isSkinnedMesh||e.noTrace||e.hallPreview||e.shotPose||e.eyeHeight||e.isNPC||e.hud||e.particle||$v.test(n.name)}function om(n){return!n||!n.visible||n.opacity<=0||!n.colorWrite||n.blending===os}function am(n,e){if(!Yv(n)){if(n.isMesh&&n.layers.test(Qn.layers)&&n.geometry?.attributes.position){let t=n.geometry;if(n.isInstancedMesh){t.boundingSphere||t.computeBoundingSphere();let i=1.064*Math.abs(n.userData.parkMotion?.wind||0);for(let r=0;r<n.count;r++)if(n.getMatrixAt(r,Aa),Ro.multiplyMatrices(n.matrixWorld,Aa),Ma.copy(t.boundingSphere),Ma.radius+=i,Ma.applyMatrix4(Ro),Qn.ray.intersectsSphere(Ma)){let s=Qn.ray.origin.distanceTo(Ma.center)-Ma.radius;s<=Qn.far&&e.push({o:n,i:r,d:s})}}else{t.boundingBox||t.computeBoundingBox();let i=n.matrixWorld.equals(qv)?t.boundingBox:Ta.copy(t.boundingBox).applyMatrix4(n.matrixWorld),r=i.containsPoint(Qn.ray.origin)?0:Qn.ray.intersectBox(i,rh)?rh.distanceTo(Qn.ray.origin):1/0;Number.isFinite(r)&&r<=Qn.far&&e.push({o:n,i:-1,d:r})}}if(!n.userData.hit)for(let t of n.children)am(t,e)}}function Zv(n,e){let{o:t,i}=n,r=t.geometry,s=r.attributes.position,o=r.index;if(!Array.isArray(t.material)&&om(t.material))return;i>=0?(t.getMatrixAt(i,Aa),Ro.multiplyMatrices(t.matrixWorld,Aa)):Ro.copy(t.matrixWorld),nd.copy(Ro).invert(),us.origin.copy(Qn.ray.origin).applyMatrix4(nd),us.direction.copy(Qn.ray.direction).applyMatrix3(rm.setFromMatrix4(nd));let a=us.direction.length();if(!a)return;us.direction.multiplyScalar(1/a);let c=Gv(r),l=o?o.count:s.count,h=Qn.near*a,u=Math.max(0,r.drawRange.start),p=Math.min(l,u+r.drawRange.count),f=e.depth*a,g=t.userData.parkMotion,y=g?.wind||0,d=y?2.4*g.time+Aa.elements[14]:0,m=y?.36*Math.sin(1.78*g.time+Aa.elements[12]):0;function S(x){let M=y*pn.smoothstep(x.y,.24,1);x.x+=M*Math.sin(d+2.9*x.y),x.z+=M*m}function w(x,M,v){if(om(v))return;let E=v.side===Wn,R=v.side!==Sn;for(let b=x-x%Ws;b<M;b+=Ws){if(c){let _=b*6/Ws;if(Ta.min.fromArray(c,_),Ta.max.fromArray(c,_+3),y&&Ta.expandByScalar(Math.abs(y)),!Ta.containsPoint(us.origin)&&(!us.intersectBox(Ta,rh)||rh.distanceToSquared(us.origin)>f*f))continue}for(let _=Math.max(x,b),A=Math.min(M,b+Ws);_+2<A;_+=3){let N=o?o.getX(_):_,B=o?o.getX(_+1):_+1,z=o?o.getX(_+2):_+2;if(Ul.fromBufferAttribute(s,N),Sa.fromBufferAttribute(s,B),wa.fromBufferAttribute(s,z),y&&(S(Ul),S(Sa),S(wa)),!us.intersectTriangle(Ul,E?wa:Sa,E?Sa:wa,R,ih))continue;let G=ih.distanceTo(us.origin);if(G<h||G>f)continue;let T=r.userData.materialNames?.[r.userData.materialIds?.[Math.floor(_/3)]];if(T==="雨 · 斜向雨幕"||T==="雪 · 随风飘落"||!_r.getBarycoord(ih,Ul,Sa,wa,sm)||!Wv(v,r,N,B,z,sm,i>=0?t:null,i))continue;f=G,e.depth=G/a,e.point.copy(ih).applyMatrix4(Ro),_r.getNormal(Ul,Sa,wa,e.normal).applyNormalMatrix(rm.getNormalMatrix(Ro)),e.normal.dot(Qn.ray.direction)>0&&e.normal.negate(),e.source=T;let U=r.attributes.tint;e.tag=U?Math.round(U.getW(N)*(U.normalized?255:1)):0,e.material=v,e.mesh=t,e.color.copy(Co)}}}if(Array.isArray(t.material))for(let x of r.groups)w(Math.max(u,x.start),Math.min(p,x.start+x.count),t.material[x.materialIndex]);else w(u,p,t.material)}function lm(n,e,t){if(!n||!e)return null;n.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!0,!0),Qn.layers.mask=n.layers.mask,Qn.near=Math.max(.001,n.near||0),Qn.far=n.far||1/0,Qn.setFromCamera(Xv,n);let i=[];am(e,i),i.sort((l,h)=>l.d-h.d);let r={point:new q,normal:new q,depth:Qn.far,color:new ot};for(let l of i){if(l.d>r.depth)break;Zv(l,r)}if(!r.mesh)return null;let[s,o]=Vv(r.mesh,r.material,r.source,r.tag,r.color),{point:a,normal:c}=r;return{point:a,normal:c,distance:a.distanceTo(t||Qn.ray.origin),type:s,label:o||id[s],color:"#"+r.color.getHexString()}}function cm(n,e,t){let{shell:i,windows:r,door:s,strip:o,wallClock:a,plant:c,box:l,post:h,rod:u,ring:p,panel:f,fill:g,text:y,line:d,disk:m,spot:S,person:w,block:x,shadow:M,laptop:v,tumbler:E,wood:R,shine:b,glow:_,volume:A}=e,{s:N,dialog:B,play:z,save:G,toast:T}=t,[U,D,$]={art:["模型工作室","ARCHITECTURE   /   STUDIO",7029040],math:["数学建模工坊","MATHEMATICAL MODELLING",1395016],physics:["光学实验室","OPTICS   /   LIGHT & COLOUR",1980500],study:["静读室","STUDY HALL",6508865],studio:["排练室","REHEARSAL   /   玉带草地音乐会",4533819],gallery:["四季来信","CAMPUS PHOTO EXHIBITION",2506318]}[n],Q=2635585,be=13805433,ue=11187895,ee=15328731,le=16186098,j=n==="studio",ce=n==="gallery",se=n==="study",W=(Te,ye)=>({label:Te,run:ye});function de(Te,ye){let Ae="club."+Te,ae=!N.flags[Ae];N.flags[Ae]=!0,ae&&(N.coins+=20),G(),z("scan"),T(ye+(ae?"　+20 校园币":"　·　已完成"))}let F=(Te,ye,Ae,ae,Ee=1.86)=>Object.assign(S("event",Te,ye,Ae,Ee),{run:ae});i(j?11439224:ce?14802385:ee,16119023,Q),r(ee,Q,5,.91,3.5,.54),s(be,Q);for(let Te=-2;Te<3;Te++)for(let ye=-1;ye<2;ye++)o(4*ye,Te*2.7,3.72,2.84,.16,Q,j||se?16769196:15925240);a(6.2,2.9,-7.21,0,.37),c(-5.93,-6.07,1.4),c(5.9,6.15,1.25);for(let Te of[-1,1]){for(let ye=0;ye<19;ye++)l(Te*(4.24+ye*.14),2.04,-7.4,.091,4.04,.132,be,0,R);l(Te*5.4,2.93,-7.26,.5,.83,.32,Q);for(let ye of[2.78,3.12])p(Te*5.4,ye,-7.085,.102,ue,b,0,Math.PI/2)}l(0,2.27,-7.43,8.13,3.02,.14,Q),f(0,2.27,-7.335,7.98,2.87,0,1530,550,(Te,ye,Ae)=>{g(Te,0,0,ye,Ae,"#"+$.toString(16));for(let ae=0;ae<50;ae++)d(Te,30*ae,0,30*ae,Ae,1,"#ffffff0e"),d(Te,0,30*ae,ye,30*ae,1,"#ffffff0e");if(y(Te,D,62,88,32,"#a3e4d8"),y(Te,U,57,212,87,"#fff8e4"),y(Te,{art:"为湖边的小亭挑一款屋面。",physics:"改变入射角，观察光路。",math:"寻找环线上的最短路。",study:"慢一点，读完这一页。",studio:"记住旋律，接上最后一小节。",gallery:"同一条河，四种不同的天气。"}[n],62,330,37,"#eff5f1",400),y(Te,"CENTRAL SOUTH UNIVERSITY     /     "+N.nearest.name,62,481,24,"#f1ce9d"),n==="physics")Te.beginPath(),Te.moveTo(1080,80),Te.lineTo(895,430),Te.lineTo(1265,430),Te.closePath(),Te.lineWidth=4,Te.strokeStyle="#c9f8ff",Te.stroke(),d(Te,728,325,979,271,7,"white"),["#fa7658","#ffb15a","#fff183","#59ebab","#83cbff","#bb8fed"].forEach((ae,Ee)=>{d(Te,979,271,1173,255+Ee*8,5,ae),d(Te,1173,255+Ee*8,1472,291+Ee*33,7,ae)});else if(j){for(let ae=0;ae<5;ae++)d(Te,869,202+ae*28,1450,202+ae*28,2,"#edd4b2");[4,3,2,4,1,3].forEach((ae,Ee)=>{let pe=910+Ee*98,Je=202+ae*28;m(Te,pe,Je,14,"#ffd38d"),d(Te,pe+13,Je,pe+13,Je-106,4,"#ffd38d")})}else if(n==="math"){let ae=[[894,289],[1165,109],[1190,412],[1435,260]];for(let[Ee,pe,Je]of[[0,1,3],[0,2,8],[1,2,2],[1,3,9],[2,3,4]]){let[ct,Mt]=ae[Ee],[H,L]=ae[pe];d(Te,ct,Mt,H,L,4,"#acceca"),y(Te,Je,(ct+H)/2+13,(Mt+L)/2-8,35,"#f3c992")}ae.forEach(([Ee,pe],Je)=>{m(Te,Ee,pe,35,"#b9e6cb"),y(Te,"ABCD"[Je],Ee-14,pe+12,36,"#144646")})}else for(let ae=0;ae<32;ae++){let Ee=58+Math.sin(ae*17)*43+Math.sin(ae*.18)*57;g(Te,865+ae*18,340-Ee,14,Ee,"#c3e8de"),g(Te,865+ae*18,349,14,Ee*.47,"#81a4ad")}});function Ke(Te,ye,Ae,ae,Ee=be){l(Te,.766,ye,Ae,.073,ae,Ee,0,R),x(Te,ye,Ae,ae);for(let pe of[-1,1])for(let Je of[-1,1])l(Te+pe*(Ae*.5-.14),.38,ye+Je*(ae*.5-.12),.068,.76,.068,Q);M(Te,ye,Ae+.42,ae+.31,.36)}function ke(Te,ye){l(Te,.449,ye,.51,.07,.48,Q),l(Te,.71,ye+.223,.5,.48,.053,$,0,R);for(let Ae of[-1,1])for(let ae of[-1,1])l(Te+Ae*.187,.213,ye+ae*.176,.037,.43,.037,ue,0,b);x(Te,ye,.46,.46),M(Te,ye,.69,.66)}function Y(Te,ye,Ae,ae,Ee){B(Te,ye,Ae.map((pe,Je)=>W(pe,()=>Je===ae?de(n,Ee):B("再试一次",n==="physics"?"角度以镜面的法线为基准，两侧对称。":"沿线相加。经过更多节点，也可能比直达更快。",[W("继续",()=>Y(Te,ye,Ae,ae,Ee)),W("回到室内")]))))}if(n==="art"){Ke(0,.69,4.21,2.96),l(0,.83,.69,4,.061,2.76,le),l(0,.87,.69,3.79,.029,2.54,8697532);for(let Ee=0;Ee<3;Ee++)l(0,.91+Ee*.064,.69,1.68-.12*Ee,.084,1.42-.12*Ee,15126428);for(let Ee=0;Ee<6;Ee++){let pe=Ee*Math.PI/3;h(.57*Math.sin(pe),1.382,.69+.57*Math.cos(pe),.033,.68,9124645)}let Te=[["青瓦",3425876],["朱漆",10830125],["鎏金",15117635]],ye=new Dt,Ae=new Hn({color:Te[N.flags.roof||0][1],shininess:48});for(let Ee=0;Ee<8;Ee++){let pe=new st(new dn(.89*(7-Ee)/8,.93*(8-Ee)/8,.083,6),Ae);pe.position.y=1.718+.026*Ee+.005*Ee*Ee,ye.add(pe)}ye.position.z=.69,e.group.add(ye);for(let Ee=0;Ee<16;Ee++){let pe=Ee*2.399,Je=Math.cos(pe)*1.43,ct=.69+Math.sin(pe)*.93;ct>1.52||(h(Je,1,ct,.018,.27,be),h(Je,1.21,ct,.093+.016*Math.sin(Ee),.27,6719333))}for(let Ee of[-1,1]){Ke(4.61*Ee,-3,2.66,1.58,ee),v(4.61*Ee,.803,-3),ke(4.61*Ee,-1.85),c(5.58*Ee,3.96,1.03);for(let pe=0;pe<6;pe++)l(4.61*Ee-.85,.82+pe*.038,-3,.53,.036,.38,pe%2?ee:be,pe*.08);for(let pe=0;pe<4;pe++){let Je=Ee*(1.1+pe*.84);l(Je,.098,-5.41,.73,.187,1.13,le),l(Je,.234,-5.41,.59,.096,.76,be);for(let ct=0;ct<3+pe;ct++)l(Je,.36+ct*.166,-5.41,.54,.158,.58,le,ct*(pe+1)*.118)}}w(1,-4.61,-1.85,0,!0),F("改造湖心亭 · 选材",0,3.19,()=>B("玉带河 · 湖心亭","选一种屋面，看它在自然光下的颜色。当前作品会保存在本机。",Te.map(([Ee,pe],Je)=>W(Ee,()=>{N.flags.roof=Je,Ae.color.setHex(pe),de("art","试作完成 · "+Ee)}))),2.42),F("阅读设计手册",0,-4.52,()=>B("纸上造楼","用同样的一叠方形卡片，逐层转过不同的角度。试着从侧面看这四座白模，哪一座的轮廓最接近螺旋线？",[W("到另一侧看看")]))}else if(j){let Te=function(){let ye=[[0,2,4,2],[4,2,0,2],[2,0,2,4]],Ae=ye[Math.floor(Math.random()*3)];function ae(){Ae.forEach((pe,Je)=>setTimeout(()=>z("note",{index:pe}),350*Je)),B("草地音乐会 · 合奏","听四个音，弹回同一句旋律。低音是 1，中音是 3，高音是 5。",[W("听一遍示范音阶",()=>{[0,2,4].forEach((pe,Je)=>setTimeout(()=>z("note",{index:pe}),300*Je)),B("示范音阶","低、中、高分别对应 1、3、5。准备好之后，再听一次要弹的旋律。",[W("重听旋律",ae),W("开始弹奏",()=>Ee(0,[]))])}),W("开始弹奏",()=>Ee(0,[])),W("重听",ae)])}function Ee(pe,Je){B("合奏　"+(pe+1)+" / 4","琴键　"+Je.concat(Array(4-pe).fill("—")).join("   "),[0,2,4].map((ct,Mt)=>W(["1　低音","3　中音","5　高音"][Mt],()=>{z("note",{index:ct});let H=Je.concat(ct+1);if(pe<3)return Ee(pe+1,H);H.every((L,ne)=>L===Ae[ne]+1)?de("studio","排练成功 · 情人坡解锁安可曲"):B("错过了半拍","原曲　"+Ae.map(L=>L+1).join("   ")+`
演奏　`+H.join("   "),[W("再来一次",ae),W("稍后再试")])})))}ae()};Ke(0,-3.41,3.38,.85,Q),l(0,.858,-3.42,3.2,.15,.78,1645340);for(let ye=0;ye<36;ye++){let Ae=-1.493+ye*.0855;l(Ae,.958,-3.31,.081,.052,.52,le),![2,6].includes(ye%7)&&ye<35&&l(Ae+.043,.999,-3.397,.048,.062,.339,1644825)}for(let ye of[-1,1]){for(let Ae=0;Ae<3;Ae++){let ae=ye*(2.92+Ae*.78),Ee=-.44+Ae*.46;h(ae,.57,Ee,.024,1.14,Q),h(ae,.036,Ee,.24,.062,Q),l(ae,1.26,Ee,.62,.37,.044,Q,0,void 0,-.37),l(ae,1.27,Ee+.025,.49,.3,.015,ee,0,void 0,-.37),ke(ae,Ee+.88)}for(let Ae=0;Ae<7;Ae++)l(6.93,2,-6+Ae*1.84,.1,2.99,1.61,Ae%2?7423035:8475719,0,R)}w(1,-2.92,.44,0,!0),w(2,3.7,.9,0,!0),F("弹奏 · 草地音乐会",0,-2.24,Te,2.65),F("打开乐谱",0,4.75,()=>B("缺一名键盘手","我们要去情人坡演出。到电子琴前试弹四个音，演奏成功就能在坡上听到安可曲。",[W("去试试")]))}else if(ce){let Te=[["朝雾","有人等一班早车，有人在等第一束光。",11324103],["午后","连廊下的风，把笔记翻到了下一章。",6270426],["晚霞","桥上的人停下来，水面也跟着静了。",15832672],["夜雨","最后一间亮灯的教室，倒映在路面上。",3359592]];for(let ye=0;ye<4;ye++){let Je=function(ct){return(1+Math.sin(ct*474.42))*.5},[Ae,ae,Ee]=Te[ye],pe=4.92-ye*3.37;l(3.86,1.7,pe,.38,3.4,2.94,Q),x(3.86,pe,.38,2.94),f(3.652,1.96,pe,2.59,1.66,-Math.PI/2,804,510,(ct,Mt,H)=>{let L=ct.createLinearGradient(0,0,0,H);L.addColorStop(0,"#"+Ee.toString(16)),L.addColorStop(.6,ye===3?"#566787":"#ffe2bf"),L.addColorStop(.61,"#718c91"),L.addColorStop(1,"#273948"),g(ct,0,0,Mt,H,L),m(ct,178+ye*134,152+ye*29,42,"#fff1cb");for(let ne=0;ne<17;ne++){let Re=Je(ne*ye+3+ne)*65+12;g(ct,ne*50,303-Re,47,Re,"#243841"),g(ct,ne*50,315,43,Re*.86,"#415563")}for(let ne=0;ne<155;ne++)g(ct,Je(ne*.546)*Mt,315+Je(ne)*189,83,2,"#ffefcc44");y(ct,Ae,40,69,44,"white")}),F("赏画 · "+Ae,2.32,pe,()=>{N.flags["gallery"+ye]=!0,G();let ct=Te.filter((Mt,H)=>N.flags["gallery"+H]).length;B(Ae+"　"+ct+" / 4",ae,[W(ct===4?"集齐四季明信片":"收好明信片",()=>{ct===4&&de(n,"四季来信")})])},1.57),ye%2&&(l(-2.32,.25,pe,1.33,.5,2.91,be,0,R),x(-2.32,pe,1.33,2.91),S("sit","坐下赏画",-1.1,pe,1.19,0,[-1.95,pe,-Math.PI/2]))}w(1,2,-4,-Math.PI/2)}else{for(let Te=0;Te<3;Te++)for(let ye of[-1,1]){let Ae=ye*3.26,ae=3.5-Te*3.63;Ke(Ae,ae,4,1.39,n==="physics"?12111051:be);for(let Ee of[-1,1])ke(Ae+Ee*.91,ae+1.13);if(Te===1&&w(1,Ae+.91,ae+1.13,0,!0),n==="physics"){l(Ae,.834,ae,3.62,.056,.39,Q);for(let Ee=0;Ee<4;Ee++){let pe=Ae-1.38+Ee*.94;h(pe,1.086,ae,.03,.44,ue,b),l(pe,.904,ae,.266,.103,.356,ue),Ee===0?l(pe,1.342,ae,.39,.18,.23,11949623):Ee===3?l(pe,1.33,ae,.043,.65,.61,le):p(pe,1.34,ae,.213,Q,b,Math.PI/2)}l(Ae,1.34,ae,2.91,.011,.011,16734283,0,_)}else{v(Ae+.91,.803,ae+.12),E(Ae+.45,.803,ae-.18,6001278);for(let Ee=0;Ee<4;Ee++)l(Ae-.97,.829+Ee*.049,ae,.44,.047,.31,[6585732,14733486,10042421,ee][Ee],Ee*.033);se&&(h(Ae,1.114,ae,.024,.61,ue),l(Ae,1.428,ae,2.61,.088,.14,Q),l(Ae,1.376,ae,2.51,.024,.113,16773571,0,_))}S("sit","坐下自习",Ae-.94,ae+1.72,.94,0,[Ae-.91,ae+1.13,0])}n==="math"&&F("推演 · 最短路",0,4.95,()=>Y("给骑手指路","下课前从 A 送到 D。路线用时依次为 AB 3 分、AC 8 分、BC 2 分、BD 9 分、CD 4 分。选哪条最快？",["A → B → D","A → B → C → D","A → C → D"],1,"最快只用 9 分钟")),n==="physics"&&F("调试 · 反射镜",0,4.95,()=>Y("光路偏转","入射光与镜面夹角为 30°，请按相对法线的角度设置反射接收器。",["30°","45°","60°"],2,"接收器对准了反射光")),se&&S("read","翻阅桌上的笔记",0,4.95,1.6);for(let Te=0;Te<4;Te++){let ye=-5+Te*3.15;l(6.73,1.13,ye,.47,2.26,2.66,Q),x(6.73,ye,.47,2.66);for(let Ae=0;Ae<5;Ae++)for(let ae=0;ae<18;ae++)l(6.49,.24+.42*Ae,ye-1.16+.135*ae,.105,.3+.071*Math.sin(ae*Ae),.12,[13282176,9808035,15261642,7114395][(Ae+ae)%4])}}}var _i=Math.PI,nn=_i/2,Io=2*_i,um=pn.clamp,hm=new q(0,1,0),Kv='"Microsoft YaHei UI","Microsoft YaHei","Noto Sans SC",sans-serif',It=(n,e,t,i,r,s,o=600,a="left",c=Kv)=>{n.font=o+" "+r+"px "+c,n.textAlign=a,n.textBaseline="middle",n.fillStyle=s,n.fillText(e,t,i)},Ft=(n,e,t,i,r,s)=>{n.fillStyle=s,n.fillRect(e,t,i,r)},In=(n,e,t,i,r,s,o)=>{n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.lineWidth=s,n.strokeStyle=o,n.stroke()},Pi=(n,e,t,i,r)=>{n.beginPath(),n.arc(e,t,i,0,Io),n.fillStyle=r,n.fill()},hs=(n,e,t,i=50,r=600)=>(s,o,a)=>{Ft(s,0,0,o,a,e),It(s,n,o*.5,a*.51,i,t,r,"center")};function Ea(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d")}function Ca(n){let e=new xi(n.canvas);return e.colorSpace=Mn,e.anisotropy=4,e}function Jv(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function jv(n){let e=Ea(2048,768),t=e.createLinearGradient(0,0,0,610);t.addColorStop(0,"#77b0dc"),t.addColorStop(.55,"#e6f1f5"),t.addColorStop(.76,"#fdf0cd"),t.addColorStop(1,"#617a4d"),Ft(e,0,0,2048,768,t);for(let r=0;r<3;r++){e.beginPath(),e.moveTo(0,760);for(let s=0;s<2064;s+=16)e.lineTo(s,320+32*r+24*Math.sin(s*.012+r)+15*Math.cos(s*.018+r)+8*n());e.lineTo(2048,760),e.fillStyle=["#d4e1e0","#b5c8c6","#98afa5"][r],e.fill()}for(let r=0;r<40;r++){let s=r*57-8,o=273+144*n(),a=46+150*n();Ft(e,s,o,a,250,r%3?"#dac9b3":"#e0e3df"),Ft(e,s+a-16,o,16,250,"#8d9c9f"),Ft(e,s-3,o,a+8,5,"#fff8e7");for(let c=o+10;c<510;c+=15){Ft(e,s,c,a-16,9,"#768695");for(let l=s+3;l<s+a-16;l+=9)Ft(e,l,c,3,9,"#ded2c4");Ft(e,s,c+9,a-16,2,"#fff2d9")}}Ft(e,0,520,2048,248,"#adbb8d");let i=(r,s,o,a,c,l)=>{let h=o/180;In(e,r,s,r+.02*o,s-o*.8,6*h,"#625548"),In(e,r,s,r+.004*o,s-o*.18,7*h,"#dedbd3");for(let u=0;u<27;u++){let p=h*18,f=u*2.4,g=Math.sqrt(n())*o*.36,y=r+Math.cos(f)*g,d=s-o*.72+Math.sin(f)*g*.72;In(e,r,s-o*.36,y,d,2*h,"#625548"),Pi(e,y,d,p,a);for(let m=0;m<28;m++){let S=n()*Io,w=n()*p*1.8,x=Math.cos(S)*w,M=Math.sin(S)*w;Pi(e,y+x,d+M,p*(.11+.29*n()),M<-p*.3&&n()>.34?l:M<p*.58?c:a)}}};for(let r=0;r<18;r++)i(r*128+n()*26,522,100+102*n(),"#456653","#8ba15a","#c1be69");for(let r=0;r<11;r++)i(r*214+n()*38,602,164+172*n(),"#294c3d","#5c883f","#9ebc52");return Ca(e)}function Qv(n){let e=Ea(512,128);Ft(e,0,0,512,128,"#f3f1eb");for(let t=0;t<510;t++){let i=n()*132-2,r=n()*800-310;e.beginPath(),e.moveTo(r,i),e.bezierCurveTo(r+85,i-2,r+92,i+1,r+265,i-.3),e.lineWidth=.2+n()*1.2,e.strokeStyle=t%2?"#ffffff45":"#62290012",e.stroke()}return Ca(e)}var rd=class{constructor(e,t){this.material=e,this.name=t,this.p=[],this.n=[],this.c=[],this.u=[],this.i=[],this.mat=new Et,this.normal=new Ct,this.pos=new q,this.size=new q,this.v=new q,this.color=new ot}add(e,t,i,r,s,o,a,c,l,h){let{p:u,n:p,c:f,u:g,i:y,mat:d,v:m,normal:S}=this,w=e.attributes,x=u.length/3;d.compose(this.pos.set(t,i,r),c,this.size.set(s,o,a)),S.getNormalMatrix(d);let M=this.color.set(l);for(let v=0;v<w.position.count;v++){m.fromBufferAttribute(w.position,v).applyMatrix4(d),u.push(m.x,m.y,m.z),m.fromBufferAttribute(w.normal,v).applyMatrix3(S).normalize(),p.push(m.x,m.y,m.z);let E=this.material.isMeshBasicMaterial?1:.9+.1*m.y;if(f.push(M.r*E,M.g*E,M.b*E),this.material.map){let R=w.uv.getX(v),b=w.uv.getY(v);g.push(h?h[0]+R*h[2]:R,h?h[1]+b*h[3]:b)}}if(e.index)for(let v=0;v<e.index.count;v++)y.push(x+e.index.getX(v));else for(let v=0;v<w.position.count;v++)y.push(x+v)}flush(e){if(!this.p.length)return;let t=new Wt;for(let[r,s,o]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])s.length&&t.setAttribute(r,new St(s,o));t.setIndex(this.i);let i=new st(t,this.material);i.name=this.name,e.add(i),this.p=this.c=this.u=this.i=this.n=null}};function fm(n,e="中南大学",t){let i={...Object.fromEntries(["art","studio","math","physics","gallery","study"].map(Fe=>[Fe,[14,15,4.2,0,5.25]])),class:[13.2,15.6,4.1,0,5.42],cafe:[11.6,13.4,4.2,0,4.13],library:[16,18,7.05,0,6.55],range:[14,27,5.25,0,9.35]};if(!Object.hasOwn(i,n))throw new Error("Unknown room "+n);let[r,s,o,a,c]=i[n],l=-r/2,h=r/2,u=-s/2,p=s/2,f=new Dt;f.name=e+" · "+{class:"教室",library:"图书馆",range:"运动靶场",cafe:"麓隅咖啡"}[n];let g=[a,c,0],y=[l+.22,h-.22,u+.22,p-.22],d=[],m=[],S=[],w=[],x=[],M=[],v=Jv(n.length*177+41),E=Fe=>Fe[Math.floor(v()*Fe.length)],R=[],b=[],_=(Fe,Xe)=>{Fe.vertexColors=!0;let Be=new rd(Fe,Xe);return R.push(Be),Be},A=_(new Hn({shininess:28,specular:1710618}),"建筑与家具"),N=_(new Ri,"软装与绿植"),B=_(new Hn({map:Qv(v),specular:2434081,shininess:19}),"木饰面"),z=_(new Hn({specular:9541273,shininess:70}),"金属"),G=_(new Hn({opacity:.18,transparent:!0,specular:16777215,shininess:45,depthWrite:!1}),"玻璃"),T=_(new Ut({toneMapped:!1}),"灯具"),U=new Zt,D=new dn(1,1,1,16),$=new ai(1,12,8),Q=new dn(1,1,1,6),be=new ai(1,7,4),ue=new gn,ee=new rr(1,.082,6,24),le=new dn(1,.72,1,14),j=new Bn,ce=new Bn,se=new Gn,W=new q,de=(Fe=0,Xe=0,Be=0)=>Fe||Xe||Be?ce.setFromEuler(se.set(Xe,Fe,Be,"YXZ")):j;function F(Fe,Xe,Be,We,et,rt,nt,_e=0,P=A,te=0,ie=0){P.add(U,Fe,Xe,Be,We,et,rt,de(_e,te,ie),nt)}function Ke(Fe,Xe,Be,We,et,rt,nt,_e,P=A,te=0){P.add(new Vs(We,et,rt,1,nt),Fe,Xe,Be,1,1,1,de(te),_e)}function ke(Fe,Xe,Be,We,et,rt,nt=A,_e=D){nt.add(_e,Fe,Xe,Be,We,et,We,j,rt)}function Y(Fe,Xe,Be,We,et,rt=A){rt.add($,Fe,Xe,Be,We,We,We,j,et)}function Te(Fe,Xe,Be,We,et=A,rt=Q){W.set(Xe[0]-Fe[0],Xe[1]-Fe[1],Xe[2]-Fe[2]);let nt=W.length();nt<1e-4||(ce.setFromUnitVectors(hm,W.normalize()),et.add(rt,(Fe[0]+Xe[0])/2,(Fe[1]+Xe[1])/2,(Fe[2]+Xe[2])/2,Be,nt,Be,ce,We))}function ye(Fe,Xe,Be,We,et,rt=A,nt=0,_e=0){rt.add(ee,Fe,Xe,Be,We,We,We,de(nt,_e),et)}function Ae(Fe,Xe,Be,We,et,rt){let nt=new Xi(We,et,rt,1.75);return nt.position.set(Fe,Xe,Be),f.add(nt),nt}function ae(Fe,Xe,Be,We,et,rt=0,nt){let _e={x:Be,z:We,kind:Fe,label:Xe,r:et,yaw:rt};return nt&&(_e.seat=nt),m.push(_e),_e}let Ee=(Fe,Xe,Be,We=0,et=!1)=>S.push({seed:Fe,x:Xe,z:Be,yaw:We,sit:et}),pe=(Fe,Xe,Be,We)=>d.push([Fe-Be*.5,Fe+Be*.5,Xe-We*.5,Xe+We*.5]),Je,ct,Mt,H,L;function ne(Fe,Xe,Be,We,et,rt,nt,_e,P,te=0){Mt+nt+4>2048&&(Mt=4,H+=L+8,L=0),(!ct||H+_e+4>2048)&&(ct=Ea(2048,2048),Je=_(new Ut({map:Ca(ct),toneMapped:!1,alphaTest:.26}),"室内标识"),Mt=4,H=4,L=0),ct.save(),ct.translate(Mt,H),ct.beginPath(),ct.rect(0,0,nt,_e),ct.clip(),P(ct,nt,_e),ct.restore(),Je.add(ue,Fe,Xe,Be,We,et,1,de(rt,te),16777215,[(Mt+.5)/2048,1-(H+_e-.5)/2048,(nt-1)/2048,(_e-1)/2048]),Mt+=nt+8,L=Math.max(L,_e)}let Re=1536,Pe=Ea(Re,Re);Pe.scale(Re/r,Re/s),Pe.translate(r/2,s/2);function Z(Fe,Xe,Be,We,et=.4,rt=.19,nt="8,13,16"){Pe.save(),Pe.shadowColor="rgba("+nt+","+et+")",Pe.shadowBlur=rt*Re/r,Pe.shadowOffsetX=Re*2,Ft(Pe,Fe-Be/2-2*r,Xe-We/2,Be,We,"#000"),Pe.restore()}function $e(Fe,Xe,Be,We,et){Pe.save(),Pe.translate(Fe,Xe),Pe.scale(Be,We);let rt=Pe.createRadialGradient(0,0,.01,0,0,1);rt.addColorStop(0,et),rt.addColorStop(1,"#ffffff00"),Ft(Pe,-1,-1,2,2,rt),Pe.restore()}function Ue(){let Fe=n==="cafe"?[1.9,.17,"#877564",["#aa805b","#b99169","#b0845f","#b8906e"]]:n==="library"?[.92,.92,"#918878",["#c0b6a4","#bfb6a3","#c5bba9","#c2bbac"]]:n!=="range"?[.82,.82,"#aaa99f",["#c9c8be","#c4c4bf","#c1c5bd","#c7c6bf"]]:[1.2,1.2,"#171d23",["#303b41","#313d42","#354045"]],[Xe,Be,We,et]=Fe;Ft(Pe,l,u,r,s,We);for(let rt=u;rt<p;rt+=Be)for(let nt=l-(n==="cafe"?v()*Xe:0);nt<h;nt+=Xe)if(Ft(Pe,nt,rt,Xe-.007,Be-.007,E(et)),n==="cafe")for(let _e=0;_e<10;_e++)Ft(Pe,nt+v()*.78,rt+v()*.16,v(),.006,E(["#521e000d","#ffffff08"]));for(let rt=0;rt<24e3;rt++)Ft(Pe,v()*r+l,v()*s+u,.013,.012,rt%2?"#26150014":"#ffffff18");for(let rt of[-1,1])Z(0,rt*p,r,.3,.72,.5),Z(rt*h,0,.3,s,.7,.45)}Ue();let Ye=3490633,He=1646887,Ne=13539666,je=11975871,dt=16772548;function it(Fe,Xe,Be,We,et,rt,nt,_e=0,P=A){F(Fe,Xe,Be,We,et,rt,nt,_e,P)}function ze(Fe,Xe,Be){it(0,o/2,p+.1,r,o,.2,Fe,0,N),it(0,o/2,u-.1,r,o,.2,Fe,0,N),it(h+.1,o/2,0,.2,o,s,Fe,0,N),it(0,o+.08,0,r,.16,s,Xe,0,N),n==="range"&&it(l-.1,o/2,0,.2,o,s,Fe);for(let We of[-1,1])F(0,.065,We*(p-.023),r,.13,.048,Be),F(We*(h-.023),.065,0,.048,.13,s,Be),F(We*(h-.052),o-.12,0,.108,.24,s,Be);F(0,o-.1,p-.046,r,.2,.093,Be)}function oe(Fe,Xe){F(0,1.315,p-.058,2.42,2.63,.128,Xe);for(let Be of[-1,1]){F(Be*.545,1.25,p-.141,1.07,2.5,.07,Fe,0,B),F(Be*.56,1.67,p-.182,.68,1.19,.018,Xe),F(Be*.56,1.67,p-.2,.61,1.125,.025,6847872),F(Be*.56,1.87,p-.218,.61,.035,.01,je),F(Be*.56,1.48,p-.218,.61,.035,.01,je),Te([Be*.126,.77,p-.254],[Be*.126,1.36,p-.254],.021,je,z,D);for(let We of[.81,1.32])F(Be*.126,We,p-.221,.03,.03,.066,je,0,z);F(Be*.547,.163,p-.186,1.062,.3,.017,Xe)}F(0,2.86,p-.085,1.01,.297,.17,Xe),ne(0,2.86,p-.172,.94,.235,_i,408,105,hs("↖  出 口  EXIT","#0b6951","#ddfff2",51)),F(0,1.77,p-.219,.843,.289,.027,Xe),ne(0,1.77,p-.236,.8,.26,_i,480,152,hs("回到校园","#143536","#f0f5e6",61)),Z(0,p-.27,2.5,.3,.45,.28),ae("exit","返回校园",0,p-.65,1.46,_i)}function V(Fe,Xe,Be=1,We=0,et=14472902,rt=!0){ke(Fe,We+.215*Be,Xe,.226*Be,.43*Be,et,N,le),ke(Fe,We+.426*Be,Xe,.233*Be,.05*Be,et,A),ke(Fe,We+.455*Be,Xe,.204*Be,.009*Be,4273185,N);for(let nt=0;nt<23;nt++){let _e=2.39*nt,P=.64+v()*.93,te=.08+(1.63-P)*.34,ie=Math.sin(_e)*Be*te,re=Math.cos(_e)*Be*te,k=[Fe,We+.41*Be,Xe],he=[Fe+ie*.5,We+Be*(P-.094),Xe+re*.5],ve=[Fe+ie,We+Be*P,Xe+re];Te(k,ve,.006*Be,5793592,N);let J=W.set(ve[0]-he[0],ve[1]-he[1],ve[2]-he[2]);ce.setFromUnitVectors(hm,J.normalize()),N.add(be,...ve,Be*.076,Be*(.16+v()*.13),Be*.026,ce,E([3503437,3892767,8562506,6323764]))}We===0&&(Z(Fe,Xe,Be*.44,Be*.44,.6,.2),rt&&pe(Fe,Xe,Be*.53,Be*.53))}function Me(Fe,Xe,Be,We,et,rt,nt){F(Fe,Xe+rt*.5,Be,We-.008,rt-.005,et-.007,15391940);for(let _e of[.002,rt-.002])F(Fe,Xe+_e,Be,We,.004,et,nt);F(Fe-We/2+.003,Xe+rt/2,Be,.007,rt,et,nt)}function Ce(Fe,Xe,Be,We=Ye){F(Fe,Xe+.01,Be,.34,.018,.231,We,0,z),F(Fe,Xe+.02,Be-.032,.31,.005,.112,He);for(let et=0;et<5;et++)F(Fe,Xe+.023,Be-.072+et*.021,.31,.002,.003,We);F(Fe,Xe+.022,Be+.063,.124,.003,.074,8620428),F(Fe,Xe+.128,Be-.134,.34,.217,.015,We,0,z,-.226),F(Fe,Xe+.128,Be-.124,.315,.188,.004,3297121,0,T,-.226);for(let et=0;et<5;et++)F(Fe-.017,Xe+.162-.021*et,Be-.127+et*.0047,.19-et%2*.055,.007,.003,et%2?15248755:8961740,0,T,-.226)}function Oe(Fe,Xe,Be,We){ke(Fe,Xe+.109,Be,.036,.218,We,A),ke(Fe,Xe+.213,Be,.038,.009,je,z),ke(Fe,Xe+.233,Be,.037,.034,He),ke(Fe,Xe+.255,Be,.016,.01,He)}function Le(Fe,Xe,Be,We,et,rt){it(l-.1,We*.5,0,.2,We,s,Fe),it(l-.1,(o+et)*.5,0,.2,o-et,s,Fe);let nt=s-.9,_e=nt/Be,P=et-We,te=new Ut({map:jv(v),toneMapped:!1}),ie={value:0};te.customProgramCacheKey=()=>"roam-window-lights",te.onBeforeCompile=me=>{me.uniforms.duskWindows=ie,me.fragmentShader=`uniform float duskWindows;
`+me.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec2 roomCell=floor(vMapUv*vec2(126.,52.));
        float useLight=step(.48,fract(sin(dot(roomCell,vec2(5.871,11.121)))*4649.5));
        float windowMask=1.-smoothstep(.028,.065,length(sampledDiffuseColor.rgb-vec3(.181,.238,.301)));
        diffuseColor.rgb+=vec3(.96,.637,.23)*windowMask*useLight*duskWindows;`)};let re=new st(new gn(s*4.8,12),te);re.name="远景 · 校园",re.rotation.y=nn,re.position.set(l-3.4,2.18,0),f.add(re);for(let me=0;me<=Be;me++){let we=-nt*.5+me*_e,De=me===0||me===Be,qe=De?.92:.28;F(l-.025,(et+We)*.5,we,.25,P,qe,Fe),!De&&F(l+.113,(et+We)*.5,we,.043,P,.12,Xe)}let k=et-P*.23;for(let me=0;me<Be;me++){let we=(me+.5-Be/2)*_e;F(l+.053,k,we,.093,.084,_e,Xe),F(l+.055,We+.026,we,.09,.052,_e,Xe),F(l-.002,We+P*.5,we,.012,P,_e-.12,13032676,0,G);for(let De=-2;De<=2;De++){let qe=we+De*(_e-.23)/4;F(l+.055,We+P*.5,qe,.098,P,De===0?.088:.038,Xe),Math.abs(De)===1&&(F(l+.115,We+.64,qe+.038,.04,.114,.027,Ye,0,z),F(l+.143,We+.68,qe+.01,.017,.025,.08,He,0,z))}if(rt){let De=rt+v()*.25;for(let qe=0;qe<Math.floor(De/.068);qe++)F(l+.167,et-.08-qe*.068,we,.078,.025,_e-.17,15591901,0,A,0,.59);for(let qe of[-.31,.31])F(l+.205,et-De/2,we+_e*qe,.009,De,.013,13026742)}}F(l+.089,We-.027,0,.4,.07,s,Xe),F(l+.093,et,0,.31,.14,s,Fe),n==="library"&&F(l+.06,3.7,0,.2,.28,s,Xe);let he=Ae(l+.87,Math.min(3.3,o-.52),.3,16772561,31,11),ve=new Nr(16771273,.67);ve.position.set(-4,5,-3),f.add(ve);let J=new ot(2373473),xe=new ot(16757637),X=new ot(16777215);x.push(me=>{let we=Math.cos((me-12.4)*_i/12),De=um((we+.16)*3,0,1),qe=um(1-Math.abs(we)*3,0,1);ie.value=1-De,te.color.copy(J).lerp(X,De).lerp(xe,qe*.58),he.intensity=(n==="cafe"?3:4)+De*17,he.color.copy(X).lerp(xe,.32+qe*.65),_n.value=De*1.33,ve.intensity=.16+De*.37,ve.color.set(16773089).lerp(xe,qe*.7)})}function ge(Fe,Xe,Be,We,et){let rt=new q(Fe,Xe,Be),nt=new q(Math.sin(We),0,Math.cos(We));A.add(D,Fe,Xe,Be,et,.088,et,de(We,nn),He),rt.addScaledVector(nt,.048),ne(...rt,et*1.93,et*1.93,We,256,256,(te,ie,re)=>{Pi(te,128,128,127,"#fbf8f0");for(let k=0;k<60;k++){let he=k*Io/60,ve=k%5?119:109;In(te,128+ve*Math.cos(he),128+ve*Math.sin(he),128+124*Math.cos(he),128+124*Math.sin(he),k%5?1:3,"#213539"),k%5===0&&It(te,String(k/5||12),128+89*Math.sin(he),128-89*Math.cos(he),25,"#233237",650,"center")}});let _e=new Dt;_e.position.copy(rt),_e.rotation.y=We,f.add(_e);let P=[.42,.72].map((te,ie)=>{let re=new Zt(.053*et,te*et,.01);re.translate(0,te*et/2,0);let k=new st(re,new Ut({color:ie?13192498:1057576}));return k.position.z=.011+ie*.012,_e.add(k),k});x.push(te=>{P[0].rotation.z=-te*Io/12,P[1].rotation.z=-te*Io})}function Qe(Fe,Xe,Be,We,et,rt=Ye,nt=dt){for(let _e of[-1,1])F(Fe+We*.4*_e,(o+Be)*.5,Xe+et*.3*_e,.015,o-Be,.015,rt);F(Fe,Be,Xe,We,.084,et,rt),F(Fe,Be-.044,Xe,We-.055,.013,et-.048,nt,0,T)}function Ve(Fe,Xe,Be,We){F(Fe,o-.049,Xe,Be,.098,We,15132379),F(Fe,o-.1,Xe,Be-.11,.028,We-.11,3226682),F(Fe,o-.117,Xe,Be-.32,.02,We-.32,14079949);for(let et=0;et<6;et++)F(Fe,o-.128,Xe-.09+et*.036,Be-.45,.009,.011,11121068)}function ht(){ze(15460833,15132641,7634816),Le(15460833,6515563,4,.91,3.62,.44),oe(12618585,Ye);for(let _e=0;_e<8;_e++)F(0,o-.012,u+_e*2,r,.031,.02,12895935);for(let _e of[-5.35,-2.04,1.41,4.71])for(let P of[-4.26,0,4.26])Qe(P,_e,3.52,2.46,.23,12699071,16776948);Qe(0,u+.77,3.55,7.7,.14,5662309);for(let _e of[-2.11,2.11])for(let P of[-3.51,3.13])Ve(_e,P,1.08,1.08);F(0,1.925,u+.093,10.38,2.47,.173,Ye),F(0,1.92,u+.191,10.21,2.34,.035,1393725);for(let _e of[.749,3.101])F(0,_e,u+.214,10.37,.059,.069,je,0,z);F(0,.722,u+.287,10.45,.045,.174,je,0,z);for(let _e of[-1,1]){let P=_e*3.86;F(P,1.93,u+.232,.028,2.28,.013,5272681),F(P,.78,u+.298,.22,.071,.08,12434584);for(let te of[0,1,2])F(P+_e*(.31+te*.08),.76,u+.312,.067,.021,.019,te?16249823:16768145,te*.62,N);F(_e*5.56,2.66,u+.22,.371,.731,.36,Ye);for(let te of[2.53,2.84])A.add(D,_e*5.56,te,u+.409,.13,.035,.13,de(0,nn),He),ye(_e*5.56,te,u+.438,.106,6711398)}ne(-3.845,1.91,u+.263,2.265,2.051,0,520,474,(_e,P,te)=>{let ie="#c1d2b5",re="#f7d895";_e.rotate(-.022),It(_e,"01   空 气 阻 力",15,54,35,re),In(_e,15,84,325,84,2,re),It(_e,"Fᴅ  =   ½ ρ v² Cᴅ A",31,153,43,ie,400,"left","Georgia"),It(_e,"若速度提高 20% …",31,237,29,ie,400),It(_e,"F₂ / F₁ = 1.2² = 1.44",31,314,36,ie,400,"left","Georgia"),It(_e,"∴  阻力增加 44%",31,398,33,re)}),ne(3.872,1.91,u+.263,2.228,2.051,0,516,474,(_e,P,te)=>{let ie="#c1d2b5",re="#f7d895";It(_e,"02   阻力与速度",24,54,33,re),In(_e,47,102,47,386,2,ie),In(_e,47,386,434,386,2,ie),It(_e,"F",21,114,31,ie),It(_e,"v",445,384,31,ie),_e.beginPath(),_e.moveTo(47,386),_e.quadraticCurveTo(248,385,398,115),_e.strokeStyle=re,_e.lineWidth=3,_e.stroke(),_e.setLineDash([6,8]),In(_e,47,240,312,240,1,ie),In(_e,312,240,312,386,1,ie),Pi(_e,312,240,5,re),It(_e,"F ∝ v²",139,151,37,ie,500)}),F(0,2.038,u+.305,5.099,2.745,.084,2240310),F(0,3.46,u+.315,5.17,.12,.146,je),ne(0,2.046,u+.351,4.98,2.63,0,1080,576,(_e,P,te)=>{let ie=_e.createLinearGradient(0,0,P,te);ie.addColorStop(0,"#0f2c47"),ie.addColorStop(1,"#16596b"),Ft(_e,0,0,P,te,ie);for(let re=0;re<42;re++)In(_e,0,re*23,P,re*23,1,"#b0e1ec10");for(let re=0;re<48;re++)In(_e,re*23,0,re*23,te,1,"#b0e1ec10");It(_e,"轨道交通工程     /     公开课",58,59,25,"#87d8e5",400),It(_e,"高速列车与空气动力学",54,143,66,"#fffcf1",700),It(_e,"AERODYNAMICS  OF  HIGH-SPEED  TRAINS",59,205,21,"#9ddbdc",500),It(_e,"01",1012,61,28,"#eba968",600,"right"),In(_e,62,248,137,248,5,"#ffc274");for(let re=0;re<9;re++)_e.beginPath(),_e.moveTo(49,304+re*20),_e.bezierCurveTo(514,304+re*20,481,249+re*7,1057,259+re*9),_e.strokeStyle=re%3?"#73cbc5":"#f6b663",_e.lineWidth=2,_e.stroke();_e.beginPath(),_e.moveTo(P,351),_e.lineTo(875,351),_e.bezierCurveTo(760,351,736,359,604,429),_e.bezierCurveTo(500,489,487,500,571,506),_e.lineTo(P,506),_e.closePath(),_e.fillStyle="#eaf0ea",_e.fill(),_e.beginPath(),_e.moveTo(629,423),_e.lineTo(739,374),_e.lineTo(789,374),_e.lineTo(734,423),_e.closePath(),_e.fillStyle="#1e374a",_e.fill(),Ft(_e,848,378,232,45,"#24384a");for(let re=0;re<4;re++)Ft(_e,896+48*re,378,6,45,"#ebefea");Ft(_e,608,448,472,7,"#cc4c37"),In(_e,451,521,P,521,5,"#a2bcc7"),It(_e,"中 南 大 学    ·    "+e,56,525,23,"#f0f5df",500)}),ge(4.238,3.592,u+.134,0,.272),ke(0,3.78,-3.19,.044,.62,Ye),Ke(0,3.403,-3.19,.55,.155,.411,.031,15198435),A.add(D,.11,3.406,-3.41,.06,.052,.06,de(0,nn),He),T.add(D,.11,3.406,-3.44,.042,.022,.042,de(0,nn),11460607);for(let _e=0;_e<10;_e++)F(-.198+.039*_e,3.391,-2.982,.018,.059,.01,6385779);let et=-1.89,rt=-5.69;pe(et,rt,1.88,.787),Z(et,rt,1.98,.84,.64,.21),F(et,.51,rt,1.72,1.02,.696,Ye),F(et,.531,rt+.36,1.61,.844,.059,13343591,0,B),F(et,1.04,rt,1.91,.081,.804,8016180,0,B),ne(et,.57,rt+.393,1.17,.33,0,460,122,hs("中 南 大 学","#82532c","#ffe6ae",57)),F(et-.38,1.18,rt,.065,.231,.062,He),F(et-.38,1.391,rt,.622,.347,.045,He,0,A,-.2),Te([et+.51,1.072,rt+.04],[et+.51,1.408,rt-.09],.014,He),Te([et+.51,1.408,rt-.09],[et+.51,1.453,rt-.232],.025,He),Me(et+.182,1.083,rt,.226,.3,.032,2250613),Ee(19,-1.37,-6.449,_i),V(-5.684,-6.29,1.244),V(5.629,-6.91,1.513);let nt=0;for(let _e=0;_e<6;_e++){let P=-3.436+_e*1.47;for(let te of[-1,1])for(let ie=0;ie<2;ie++){let re=te*(1.935+ie*2.481),k=1.937;pe(re,P+.206,k,1.078),Z(re,P+.197,k,1.013,.29,.288),F(re,.751,P,k,.057,.486,14923128,0,B),F(re,.569,P-.194,k-.049,.259,.029,13411945,0,B),F(re,.582,P,k-.13,.024,.288,7634816);for(let he of[-1,1]){let ve=re+he*.468,J=re+he*.838;F(J,.385,P,.056,.725,.09,7634816),F(J,.031,P+.191,.077,.056,.952,7634816),F(J,.229,P+.456,.054,.432,.071,7634816),F(ve,.434,P+.484,.752,.05,.411,13211482,0,B),F(ve,.746,P+.68,.758,.289,.05,14397046,0,B,-.134);for(let X of[-1,1])F(ve+.265*X,.566,P+.641,.028,.494,.034,7634816,0,A,-.134);(_e+ie+(he===-1?1:0)+(te===1?2:0))%4===0&&!(_e===5&&ie===0)?(Ee(2+nt++,ve,P+.476,0,!0),v()<.31?Ce(ve,.781,P,7634816):Me(ve,.781,P,.224,.299,.018,15000791),Oe(ve+.32,.781,P-.069,E([5869210,13421755,8738122]))):v()>.84&&Me(ve-.116,.781,P-.039,.17,.244,.024,E([1393725,7040653,10048328]))}}}for(let _e=0;_e<3;_e++){let P=-3.41+_e*3.46;F(h-.052,2.46,P,.095,1.48,1.076,8741696);let te=["列车风","微压波","减 阻"][_e];ne(h-.104,2.46,P,1.006,1.399,-nn,279,383,(ie,re,k)=>{Ft(ie,0,0,re,k,"#e4e3ce"),It(ie,"RAIL    /    0"+(_e+1),21,36,17,"#5c6a6e"),It(ie,te,20,99,51,"#21495b");for(let he=0;he<21;he++)ie.beginPath(),ie.moveTo(0,198+he*7),ie.bezierCurveTo(127,153+he*9,121,308+he*4,re,158+he*6),ie.strokeStyle=he%4?"#32808f":"#e49746",ie.lineWidth=3,ie.stroke()})}ae("lesson","听课 · 高速列车与空气动力学",0,-4.75,1.93),ae("lesson","听课 · 高速列车与空气动力学",0,.1,1.78),ae("lesson","听课 · 高速列车与空气动力学",0,4.24,1.94),ae("sit","入座自习",2.89,4.981,1.41,0,[2.4,4.393,0]),Ae(-2.1,3.2,-4.033,16775147,22,10),Ae(3.12,3.2,1.63,16776698,30,11),Ae(0,3.17,5.14,16775916,21,9),$e(0,-5.3,4,1.9,"#ffffe441")}function xt(){let nt="#f8cd8e",_e="#16382f",P="#f6edda";ze(14140582,9796452,8410172),Le(14799289,4144432,4,.69,3.74,.31),oe(8410172,4471601);function te(J,xe,X,me=1,we=!0){let De=me;ke(J,xe+.006*De,X,.104*De,.01*De,15787475,A),ke(J,xe+.061*De,X,.066*De,.104*De,15787475,A,le),ke(J,xe+.114*De,X,.059*De,.004*De,8999725),we&&ye(J+.068*De,xe+.064*De,X,.029*De,15787475);for(let qe=-1;qe<=1;qe++)A.add(be,J+qe*.017*De,xe+.116*De,X,.012*De,.002*De,.025*De,de(qe*-.56),16311491)}function ie(J,xe,X,me=.168){ke(J,o-.066,xe,me*.43,.127,Ye),ke(J,(X+o)*.5,xe,.009,o-X,He),ke(J,X+me*.93,xe,me*.38,me*.41,Ne,z),Y(J,X,xe,me,16768418,T),ye(J,X-.023,xe,me*.996,Ne,z,0,nn)}for(let J=-11;J<=11;J++)F(J*.488,o-.157,0,.113,.31,s,7160358,0,B);for(let J of[-4.14,3.99])for(let xe of[-.35,2.31,4.8])ie(J,xe,2.471,.167);for(let J=-2;J<=2;J++)ie(J*1.59,-3.35,J%2?3.368:3.572,.157);F(0,1.9,u+.067,r-.18,3.8,.142,8542009,0,B),F(0,1.291,u+.202,10.8,1.293,.154,3429961);for(let J=-30;J<=30;J++)F(J*.174,1.385,u+.301,.008,1.052,.021,8231302);for(let J=0;J<7;J++)F(0,.926+J*.163,u+.305,10.73,.006,.013,8231302);F(0,.466,u+.564,10.64,.932,.979,8410172,0,B),F(0,.954,u+.58,10.78,.094,1.04,15129284),pe(0,u+.558,10.76,1.11);for(let J=-6;J<=6;J++)F(J*.8,.47,u+1.062,.778,.746,.041,8541490,0,B),F(J*.8,.71,u+1.103,.22,.026,.056,Ne,0,z);let re=(J,xe,X)=>{Ft(J,0,0,xe,X,_e),J.strokeStyle=nt,J.lineWidth=4,J.beginPath(),J.arc(xe*.5,X*.325,X*.2,_i*.96,2.04*_i),J.stroke(),J.beginPath();for(let[me,we]of[[.293,.355],[.408,.251],[.47,.336],[.547,.181],[.63,.307],[.73,.349]])J.lineTo(xe*me,X*we);J.stroke();for(let me=0;me<3;me++)J.beginPath(),J.moveTo(xe*.31,X*(.37+.027*me)),J.bezierCurveTo(xe*.47,X*(.298+.04*me),xe*.59,X*(.465+.017*me),xe*.69,X*(.356+.029*me)),J.stroke();It(J,"麓   隅",xe*.5,X*.614,X*.24,nt,500,"center",'"STSong","SimSun",serif'),It(J,"L U Y U    C O F F E E",xe*.5,X*.823,X*.059,P,600,"center")};F(0,2.67,u+.283,2.486,2.198,.183,Ne,0,z),ne(0,2.67,u+.381,2.433,2.146,0,630,550,re);for(let J of[-1,1]){let xe=J*3.44;F(xe,2.524,u+.178,3.875,2.089,.13,4204832,0,B);for(let X of[1.58,2.208,2.844,3.472])F(xe,X,u+.452,3.96,.071,.474,12686177,0,B),F(xe,X-.042,u+.593,3.831,.025,.055,16767879,0,T);for(let X=0;X<3;X++)for(let me=-6;me<=6;me++){let we=xe+me*.27,De=1.619+.632*X,qe=u+.429;if((me+X+1)%3===0)for(let tt=0;tt<3;tt++)ke(we,De+tt*.096+.056,qe,.079,.109,tt%2?15129284:15787987,A,le);else{let tt=.271+v()*.128;F(we,De+tt*.5,qe,.189,tt,.112,E([14729626,5400921,10118992,14996915,9195828])),F(we,De+tt-.022,qe,.204,.027,.131,10584654),F(we,De+tt*.516,qe+.058,.113,.116,.013,15129284),F(we,De+tt*.569,qe+.068,.077,.019,.01,5454373)}}}for(let J=-2;J<=2;J++)ke(-1.11+.149*J,1.193,u+.669,.063,.386,7619372);let k=-3.491;pe(0,k,7.93,1.042),Z(0,k,8.16,1.22,.81,.29),Ke(0,.504,k,7.7,.973,.917,.113,2247748),Ke(0,1.032,k,7.95,.116,1.032,.057,15787475),F(0,.103,k+.457,7.53,.109,.022,Ne,0,z);for(let J=-52;J<=52;J++)ke(J*.071,.521,k+.464,.024,.79,J%3===0?9132345:9987908,B,Q);F(0,.952,k+.493,7.47,.032,.018,16767379,0,T),F(.01,.571,k+.51,2.42,.671,.072,2247748),ne(.01,.571,k+.551,2.367,.628,0,746,199,(J,xe,X)=>{Ft(J,0,0,xe,X,_e),It(J,"麓 隅",41,94,99,nt,500),In(J,317,37,317,155,3,nt),It(J,"L U Y U    C O F F E E",358,74,29,P),It(J,"中 南 大 学   /   "+e,358,128,26,nt,500)});let he=-2.252;Ke(he,1.382,k-.097,1.204,.587,.597,.061,2247748),F(he,1.279,k+.222,1.161,.314,.057,He),F(he,1.127,k+.3,1.143,.074,.303,je,0,z),F(he,1.594,k+.214,1.157,.046,.03,Ne,0,z);for(let J=0;J<3;J++){let xe=he+(J-1)*.347;ke(xe,1.394,k+.308,.067,.105,je,z),Te([xe,1.357,k+.307],[xe+.069,1.371,k+.468],.023,He),te(xe,1.164,k+.319,.82);for(let X=0;X<3;X++)ke(xe,1.727+X*.062,k-.079,.065,.09,15787475,A,le);F(xe,1.524,k+.223,.092,.035,.008,16770711,0,T)}ke(he-.906,1.295,k,.132,.411,He),ke(he-.906,1.64,k,.145,.281,5453350,A,le),ke(he-.906,1.797,k,.156,.037,je,z);for(let J=0;J<4;J++)te(-1.331+J*.216,1.093,k+.167,.965);F(.364,1.204,k,.045,.229,.048,Ye),F(.364,1.401,k,.472,.328,.044,He,0,A,-.29),ne(.364,1.411,k+.027,.425,.265,0,309,181,(J,xe,X)=>{Ft(J,0,0,xe,X,_e),It(J,"在 这 里 点 单",24,54,31,P),Ft(J,23,97,264,2,nt),It(J,"ORDER   HERE",25,133,21,nt)},-.29);let ve=2.485;for(let J of[1.125,1.423,1.736])F(ve,J,k,2.05,.041,.753,Ne,0,z);for(let J of[-1,1]){for(let xe of[-1,1])ke(ve+J,1.429,k+xe*.355,.018,.611,Ne,z);F(ve,1.432,k+.361*J,1.974,.591,.009,14612218,0,G)}for(let J=0;J<2;J++)for(let xe=0;xe<6;xe++){let X=ve-.785+xe*.314,me=1.15+J*.293,we=k+.069;if(ke(X,me,we,.131,.014,15129284),J===0)ke(X,me+.063,we,.083,.102,11164716),ke(X,me+.114,we,.087,.027,15787475),Y(X,me+.148,we,.024,13127982);else for(let De=-2;De<=2;De++){let qe=1-Math.abs(De)*.21;N.add($,X+De*.043,me+.039,we+.012*De*De,.035,.059*qe,.098*qe,de(-De*.12),De%2?16757317:14125364)}}for(let J of[-1,1]){let xe=J*2.854;for(let X of[-1,1])ke(xe+.955*X,3.718,-4.889,.012,.976,He);F(xe,2.724,-4.889,2.589,1.141,.082,Ne,0,z),ne(xe,2.724,-4.842,2.523,1.074,0,674,287,(X,me,we)=>{Ft(X,0,0,me,we,_e),J===1?(It(X,"咖  啡  与  抹  茶",31,42,28,nt),It(X,"MENU",me-28,43,26,nt,600,"right"),In(X,30,73,642,73,2,"#7f8a68"),[["冰拿铁","Iced latte","12"],["美式","Americano","9"],["抹茶","Matcha","15"]].forEach(([De,qe,tt],yt)=>{let bt=112+yt*63;It(X,De,29,bt,37,P),It(X,qe,203,bt+1,26,P,400),It(X,"¥ "+tt,638,bt,37,nt,700,"right")})):(It(X,"每日手作",28,42,30,nt),It(X,"FRESHLY  BREWED",640,43,22,nt,600,"right"),In(X,30,73,642,73,2,"#7f8a68"),It(X,"今天也要好好喝咖啡",26,141,44,P,500),It(X,"豆香  /  坚果   ·   可可   ·   蜂蜜",28,225,30,nt,500))})}Ee(4,-.271,-4.337,_i),ae("buy","麓隅咖啡 · 点单",0,-2.329,2.14),F(l+.556,.764,.983,.786,.09,8.964,12686177,0,B),pe(l+.556,.974,.846,8.977),F(l+.41,.378,.983,.215,.757,8.463,2247748);for(let J=0;J<6;J++){let xe=l+1.355,X=-2.742+J*1.411;ke(xe,.417,X,.231,.079,8865065,B),ye(xe,.194,X,.191,Ne,z,0,nn);for(let me=0;me<4;me++){let we=(me+.5)*nn,De=Math.sin(we),qe=Math.cos(we);Te([xe+.214*De,.013,X+.214*qe],[xe+.162*De,.391,X+.162*qe],.021,4469034)}Z(xe,X,.421,.409,.47,.196),pe(xe,X,.406,.406),J%2?te(xe-.681,.81,X):V(xe-.881,X+.236,.381,.81,15129284)}Ke(h-.481,.252,.886,.885,.441,8.371,.072,4810841),Ke(h-.123,.931,.886,.243,.912,8.489,.095,2247748),F(h-.197,1.418,.886,.417,.065,8.508,8410172,0,B);for(let J=0;J<38;J++)F(h-.255,1.002,-3.266+J*.223,.024,.687,.015,3695188);pe(h-.484,.858,.934,8.412);for(let J=0;J<3;J++){let X=-1.441+J*2.462,me=3.882-.951;ke(3.882,.021,X,.349,.041,Ye),ke(3.882,.4,X,.051,.76,Ne,z),ke(3.882,.756,X,.62,.067,15787475),ke(3.882,.719,X,.612,.025,8410172,B),pe(3.882,X,1.156,1.14),Z(3.882,X,1.187,1.153,.416,.27),te(3.882+.269,.794,X-.159),J===0?(Me(3.882-.168,.791,X,.22,.304,.042,2247748),Me(3.882-.232,.835,X,.179,.239,.024,11756600)):te(3.882-.28,.793,X+.023),V(3.882,.38+X-.09,.21,.794,2247748,!1),Ke(me,.411,X,.623,.128,.62,.06,12088395),Ke(me-.25,.732,X,.138,.567,.62,.061,12353367);for(let we of[-1,1])for(let De of[-1,1])Te([me+we*.262,.01,X+De*.27],[me+we*.22,.401,X+De*.211],.023,8410172);pe(me,X,.601,.637),Z(me,X,.613,.677,.55,.189),J===1&&Ee(6,5.033,X,nn,!0),J===2&&Ee(14,me,X,-nn,!0),ne(h-.024,2.721,X,1.626,1.977,-nn,376,464,(we,De,qe)=>{Ft(we,0,0,De,qe,"#f1ddaf"),Pi(we,181,184,151,["#155549","#aa5132","#db9549"][J]),Pi(we,181,191,89,_e),Pi(we,181,191,78,"#ecd5a2"),Pi(we,181,191,66,J===0?"#bc7347":J===1?"#533125":"#87974a"),It(we,["冰拿铁","美式","抹茶"][J],27,374,42,_e),It(we,["ICED LATTE","AMERICANO","MATCHA"][J],29,427,22,_e)})}ae("sit","坐下 · 临窗座",-3.764,1.478,1.21,nn,[l+1.355,1.491,nn]),ae("sit","坐下 · 双人桌",2.017,-1.43,1.159,-nn,[2.931,-1.441,-nn]),V(-4.39,5.913,1.29),V(4.479,5.882,1.43),V(-4.815,-4.712,1.428);for(let J of[-2.03,1.584,4.328])$e(3.342,J,1.32,1.46,"#ffe2a628");Z(h-.63,.887,.921,8.54,.57,.283),Z(l+.53,.9,.997,8.911,.44,.317),ge(-2.289,2.409,p-.072,_i,.478),Ae(0,2.78,-4.391,16764815,30,9),Ae(3.171,2.469,.234,16758883,16,8),Ae(-2.362,2.712,3.243,16768157,15,8)}function Lt(){ze(4543841,2238513,1647403),oe(4543841,He);let nt=7.42;y[2]=nt+.37,Z(0,nt,13.5,.91,.74,.33);for(let X=0;X<24;X++){let me=u+.47+X*.901;for(let we of[-1,1]){let De=(h-.14)*we;F(De,2.384,me,.264,4.77,.869,X%2?2570309:3162698,0,N),F(De-we*.164,.53,me,.093,.075,.863,X%3===1?8122082:15770444,0,T),F(De-we*.164,3.12,me,.093,.025,.863,8122082,0,T);for(let qe=0;qe<4;qe++)F(De-we*.157,1.934,me+.172*qe-.28,.054,2.178,.057,1647403,0,N)}X%2===0&&(F(0,o-.37,me,r-.36,.681,.66,X%4===0?1647403:3490636,0,N,.31),X%4===0&&F(0,o-.73,me-.074,r-.62,.032,.132,14679039,0,T))}for(let X=0;X<28;X++)F(-6.75+X*.5,2.404,u+.185,.477,4.79,.352,X%2?1647403:1120542);for(let X of[-1,1])F(0,X===-1?.32:3.85,u+.396,r-.384,.062,.055,9232088,0,T),F(X*6.29,2.06,u+.419,.079,3.77,.083,15770444,0,T);let _e=[-4.869,-2.419,0,2.419,4.869];for(let X of[-6.102,-3.648,-1.209,1.209,3.648,6.102]){F(X,.046,-2.98,.099,.093,20.77,4543841),F(X,.099,-2.98,.037,.013,20.77,7912373,0,T);for(let me=0;me<15;me++)F(X,.111,6.649-me*1.39,.072,.015,.229,11862005,0,T)}for(let X=0;X<9;X++)Ft(Pe,-6.279,6-X*2,12.56,.038,X%2?"#69747a":"#a5aea9");for(let X of[-1,1])F(0,4.382+.236*X,-3,r-.5,.083,.095,1647403);function P(X,me){let we="#fff3df",De="#111b27",qe="#72ffff";Pi(X,256,256,256,we),Pi(X,256,256,245,me?qe:De),Pi(X,256,256,235,we);for(let tt=9;tt>=1;tt--){let yt=tt*24;Pi(X,256,256,yt,tt>6?De:we),Pi(X,256,256,yt-2.2,tt>6?we:tt>3?De:me?"#1ea599":"#e94e2e")}for(let tt=1;tt<=9;tt++){let yt=tt*24-11;if(tt!==1)for(let bt of[-1,1])It(X,String(11-tt),256+bt*yt,256,13,tt>6?De:we,700,"center")}if(me)In(X,193,263,240,306,17,we),In(X,229,307,334,189,17,we);else{Pi(X,256,256,9,we);for(let tt=0;tt<4;tt++){let yt=Math.cos(tt*nn),bt=Math.sin(tt*nn);In(X,256+yt*240,256+bt*240,256+yt*198,256+bt*198,10,De)}}}function te(X){let me=Ea(512,512);return P(me,X),new Ut({map:Ca(me),toneMapped:!1})}let ie=te(!1),re=te(!0),k=new po(1,56);k.attributes.position.setXY(0,.175,.049),k.attributes.uv.setXY(0,.5875,.5245);let he=new Zt(1,1,1),ve=new Hn({color:4543841,shininess:72}),J=new Ut({color:8122082,toneMapped:!1}),xe=new rr(1,.016,8,48);_e.forEach((X,me)=>{let we=[-1.391,-4.66,-9.874,-4.66,-1.391][me],De=[.679,.79,.98,.79,.679][me],qe=3.718;F(X,qe+.042,we,2.29,.141,.17,10005178),F(X,qe,we+.103,2.199,.071,.07,1647403);for(let $t of[-1,1])F(X+.711*$t,4.127,we,.051,.819,.072,4543841);F(X,qe-.069,we+.072,2.013,.037,.061,me===2?15770444:8122082,0,T),F(X,qe+.358,we+.152,.833,.52,.131,1120542),ne(X,qe+.358,we+.229,.774,.459,0,178,108,hs("0"+(me+1),"#101b23",me===2?"#ffb64f":"#a6fff4",76,700));let tt=new st(k,ie);tt.name="运动靶 0"+(me+1),tt.scale.setScalar(De),tt.userData.lane=me+1,tt.userData.radius=De,f.add(tt),w.push(tt);let yt=new st(he,ve);f.add(yt);let bt=new st(xe,J);bt.visible=!1,tt.add(bt);let ft=0;tt.userData.hit=()=>{ft=.43,tt.material=re,bt.visible=!0,bt.scale.setScalar(1.031)},M.push(($t,kt)=>{let Rn=(me===2?1.65:1.563)+(.135+.051*(me%2))*Math.cos(.78*$t+me*2.51),gr=X+(me===2?.154:.383)*Math.sin($t*(1.006+me*.123)+me*1.691);tt.position.set(gr,Rn,we+.208),yt.scale.set(.093,qe-Rn,.069),yt.position.set(gr,(Rn+qe)*.5,we+.095),ft>0&&(ft=Math.max(0,ft-Math.max(kt,0)),bt.scale.setScalar(1.027+.257*(1-ft/.43)),ft===0&&(tt.material=ie,bt.visible=!1))}),$e(X,we,.916,1.753,me===2?"#e197615e":"#34c8ce60"),F(X,.437,nt,2.342,.856,.309,1647403),F(X,.922,nt,2.365,.085,.637,10005178),F(X,.978,nt,2.231,.029,.566,1120542),F(X,.836,nt+.169,2.094,.024,.024,me===2?15770444:8122082,0,T),F(X-1.139,.319,nt+.125,.076,.619,.119,4543841),ne(X,.521,nt+.172,.827,.293,0,282,102,hs("LANE   0"+(me+1),"#182831","#cfe9e4",48,600)),ke(X+.93,1.028,nt,.061,.069,Ye),ke(X+.93,1.071,nt,.045,.037,me===2?15770444:8122082,T)});for(let X of[-1,1]){let me=X*6.511;Ke(me,1.341,10.921,.803,2.662,3.742,.072,1647403),pe(me,10.921,.823,3.756);for(let we=0;we<6;we++)for(let De=0;De<2;De++){let qe=9.392+we*.614,tt=.731+1.241*De;F(me-X*.433,tt,qe,.081,1.194,.577,4543841),F(me-X*.498,tt,qe+.186,.056,.251,.041,Ye),F(me-X*.481,tt+.466,qe,.012,.061,.414,He);for(let yt=0;yt<3;yt++)F(me-X*.477,tt-.44+yt*.051,qe,.017,.031,.32,1647403)}ne(me-X*.485,3.18,10.932,3.612,.796,-X*nn,646,146,hs("装 备 柜    /    LOCKERS","#142832","#b6f2ed",44));for(let we=0;we<14;we++){let De=X*(1.399+we*.355);F(De,1.85,p-.057,.322,3.67,.097,we%2?Ye:1647403)}}ne(0,3.674,p-.146,6.301,.795,_i,978,126,hs("运 动 射 击    /    VIRTUAL  RANGE","#0e1d25","#b5ece8",52)),ne(-3.901,1.926,p-.122,3.308,1.853,_i,571,326,(X,me,we)=>{Ft(X,0,0,me,we,"#0b1d28"),It(X,"计时挑战",32,59,44,"#ffd29c"),In(X,32,105,537,105,4,"#70ccc0"),It(X,"站在射击台前，瞄准移动圆靶。",32,164,32,"#eef9f1",500),It(X,"击中后靶心会亮起绿光。",32,218,32,"#eef9f1",500),It(X,"S P O R T    ·    0 1   —   0 5",32,288,20,"#70ccc0")});for(let X of[-3.744,0,3.744])Qe(X,10.61,4.365,3.45,.21,1647403,11857646);for(let X of[-4.049,4.049])F(X,o-.319,10.87,.102,.201,4.612,15770444,0,z),Ae(X,3.206,9.448,12447743,19,9);Ae(0,3.273,-5.338,13297663,42,14),Ae(0,3.033,3.529,16765857,29,12),Ft(Pe,-6.72,8.14,13.44,.082,"#eeb668"),Ft(Pe,-6.72,8.33,13.44,.024,"#d9ba79");for(let X=-14;X<=14;X++)In(Pe,.449*X,7.816,.449*X+.29,8.128,.157,"#e2a14e");for(let X of[-1,1])Ft(Pe,X*1.185,8.398,.044,2.776,"#59b1ac");ae("shoot","开始打靶挑战",0,9.26,1.921),b.push(ie,re,ie.map,re.map)}function tn(){let nt=[9396309,3498341,8009266,5204054,13679753,11830849,14930856,5797254,4804708,9915190,10843474];ze(14800055,7491645,6306340),Le(15655370,6306340,5,.953,6.629,0),oe(7554353,3352863);for(let k=-10;k<=10;k++)F(k*.759,o-.121,0,.125,.241,s,5124125,0,B),k%4===0&&F(k*.759,o-.248,0,.055,.02,s-.1,16768149,0,T);let _e=Ea(976,572);Ft(_e,0,0,976,572,"#241817");for(let k=0;k<6;k++){let he=0;for(;he<970;){let ve=5+v()*12,J=53+v()*32,xe=(k+1)*95;Ft(_e,he,xe-J,ve-1,J,"#"+E(nt).toString(16)),Ft(_e,he+1,xe-13,ve-3,6,"#d6bc8a"),Ft(_e,he+1,xe-J+5,ve-3,3,"#c5b692"),he+=ve}}let P=_(new Ri({map:Ca(_e)}),"夹层 · 藏书");function te(k,he,ve,J,xe,X=2.04){let me=Math.sign(k),we=ve;F(k,1.34,he,X,2.65,.518,6306340,we,B),F(k-me*.281,1.329,he,X-.107,2.47,.083,3481880,we);for(let De=0;De<=6;De++){let qe=.122+.367*De;if(F(k-me*.322,qe,he,X,.043,.584,12224080,we,B),De===6)continue;let tt=-X*.5+.075;for(;tt<X*.5-.091;){let yt=.031+v()*.047,bt=.172+v()*.143,ft=.178+v()*.057,$t=he+(tt+yt*.5),kt=qe+.023,Rn=k-me*(.328+.5*ft);F(Rn,kt+bt*.5,$t,yt-.003,bt,ft,E(nt),we,N),F(k-me*(.33+ft),kt+.045,$t,yt-.005,.033,.008,v()>.19?14010022:11241795,we,N),v()>.56&&F(k-me*(.33+ft),kt+bt-.026,$t,yt-.009,.009,.006,13014612,we),tt+=yt}}for(let De of[-1,1])F(k-me*.295,1.239,he+De*(X*.5-.027),.058,2.46,.599,12224080,we,B);F(k-me*.282,2.488,he,X,.309,.645,6306340,we,B),F(k-me*.612,2.354,he,X-.02,.023,.043,16767894,we,T),ne(k-me*.611,2.523,he,X-.18,.212,we,433,57,hs("0"+xe+"   /   "+J,"#462d1e","#f9dd9e",35)),pe(k-me*.118,he,.97,X),Z(k-me*.199,he,1.211,X,.789,.282)}for(let k of[-1,1]){let he=k*6.695;F(he,3.249,0,2.61,.22,s,12224080,0,B),F(k*5.424,3.275,0,.204,.36,s,6306340,0,B),F(k*5.422,3.086,0,.069,.029,s-.382,16771004,0,T),F(k*5.451,4.37,0,.097,.115,s,12224080,0,B);for(let ve=0;ve<=60;ve++)F(k*5.457,3.823,-8.928+ve*.296,.028,1.04,.029,Ne,0,z);for(let ve=0;ve<4;ve++){let J=-6.32+ve*4.069;if(ke(k*5.987,1.627,J,.182,3.254,6306340,B),ke(k*5.987,.153,J,.245,.306,13014612),ke(k*5.987,3.041,J,.264,.176,13014612),pe(k*5.987,J,.42,.42),Z(k*5.987,J,.523,.539,.67,.31),k===1||ve%2===0){let xe=k*7.65;F(xe,4.694,J,.516,2.635,2.95,6306340,0,B),P.add(ue,xe-k*.262,4.686,J,2.821,2.439,1,de(-k*nn),15658990);for(let X=0;X<=6;X++)F(xe-k*.392,3.476+.403*X,J,.349,.055,2.946,12224080,0,B);for(let X of[-1,1])F(xe-k*.283,4.702,J+1.443*X,.47,2.64,.077,12224080,0,B)}}for(let ve=0;ve<3;ve++){let J=-4.674+ve*4.141,xe=k===1?["建 筑 与 工 程","医 学 与 健 康","交 通 运 输"][ve]:["文 学 与 艺 术","历 史 与 地 理","自 然 科 学"][ve];te(k*7.462,J,-k*nn,xe,k===1?ve+4:ve+1,2.416),Qe(k*6.674,J,2.936,.137,2.28,13014612,16770220)}}F(0,3.211,p-.73,10.868,.275,1.46,12224080,0,B),F(0,3.213,p-1.464,10.86,.328,.109,6306340,0,B),F(0,3.046,p-1.464,10.706,.017,.045,16771500,0,T),F(0,4.354,p-1.417,10.816,.106,.104,12224080,0,B);for(let k=0;k<37;k++)F(-5.38+k*.298,3.839,p-1.421,.032,1.003,.034,Ne);for(let k of[-1,1])for(let he=0;he<2;he++){let ve=k*(1.31+2.71*he);P.add(ue,ve,4.779,p-.125,2.56,2.489,1,de(_i),16379095);for(let J=0;J<7;J++)F(ve,3.53+.413*J,p-.206,2.691,.067,.383,12224080,0,B);F(ve+k*1.301,4.772,p-.205,.075,2.543,.361,6306340,0,B)}F(0,3.299,u+.091,10.892,6.597,.18,6306340,0,B);for(let k=-30;k<=30;k++)F(k*.17,3.241,u+.209,.054,6.4,.07,8540984,0,B);F(0,2.76,u+.342,6.19,5.519,.213,13014612,0,z),ne(0,2.798,u+.459,6.063,5.323,0,903,793,(k,he,ve)=>{Ft(k,0,0,he,ve,"#12352f"),k.strokeStyle="#b79661",k.lineWidth=3,k.beginPath(),k.arc(he/2,261,210,_i,Io),k.stroke();for(let J=0;J<4;J++){let xe=108+J*23;k.beginPath(),k.moveTo(he/2-98,xe+51),k.quadraticCurveTo(he/2-31,xe+39,he/2,xe+82),k.quadraticCurveTo(he/2+31,xe+39,he/2+98,xe+51),k.stroke()}It(k,"中 南 大 学 图 书 馆",he/2,337,68,"#f3d3a2",600,"center",'"STSong","SimSun",serif'),It(k,"CENTRAL SOUTH UNIVERSITY  ·  LIBRARY",he/2,405,24,"#e1c498",500,"center"),In(k,259,460,644,460,2,"#bc9c70"),It(k,"知 行 合 一      经 世 致 用",he/2,529,36,"#efdaac",500,"center");for(let J=0;J<13;J++)k.strokeStyle="#386252",k.lineWidth=2,k.beginPath(),k.moveTo(0,611+14*J),k.bezierCurveTo(155,511+18*J,241,789+6*J,496,641+13*J),k.bezierCurveTo(688,543+16*J,777,682+11*J,903,594+11*J),k.stroke()});for(let k of[-1,1]){for(let he=0;he<3;he++)F(k*(3.766+.462*he),3.232,u+.294,.059,5.877,.073,13014612,0,z);V(k*4.326,u+1.626,1.828,0,12032109)}ge(0,6.056,u+.366,0,.419);let ie=-6.061;Ke(0,.509,ie,5.83,.991,.967,.103,6306340,B),Ke(0,1.056,ie,6.014,.117,1.091,.054,15655370),F(0,.129,ie+.491,5.624,.034,.034,13014612,0,z),F(0,.934,ie+.494,5.636,.038,.027,16768920,0,T),ne(0,.541,ie+.499,3.06,.546,0,699,125,hs("借 阅 服 务    /    LOANS","#462f20","#f6d59c",53)),pe(0,ie,6.09,1.112),Z(0,ie,6.173,1.253,.82,.209);for(let k of[-1,1]){let he=1.833*k;F(he,1.302,ie,.071,.371,.074,He),F(he,1.497,ie,.623,.395,.054,Ye,0,A,-.125),ne(he,1.506,ie+.029,.581,.335,0,255,149,(ve,J,xe)=>{Ft(ve,0,0,J,xe,"#0c413d"),It(ve,"图书检索",19,34,28,"#f2d39b"),Ft(ve,18,66,212,23,"#d7e3dd"),It(ve,"书名  /  作者  /  索书号",19,114,15,"#a7ccc4",400)},-.125);for(let ve=0;ve<4;ve++)Me((1.211+ve*.009)*k,1.116+.043*ve,ie+.178,.247,.341,.041,E(nt));V(2.55*k,ie,.321,1.114,1588536)}Ee(13,0,ie-.919,_i),ae("read","借阅图书",0,ie+1.267,2.249);function re(k,he){ke(k,.808,he,.121,.027,13014612,z),ke(k,.999,he,.021,.381,13014612,z),Te([k,1.195,he-.159],[k,1.195,he+.159],.013,13014612,z,D);for(let ve of[-1,1])Te([k,1.18,he+ve*.159],[k,1.296,he+ve*.159],.013,13014612,z);Ke(k,1.312,he,.197,.135,.324,.064,2384198),F(k,1.241,he,.163,.016,.29,16768928,0,T),ye(k,1.24,he+.174,.02,13014612,z)}for(let k of[-1,1])for(let he of[0,1]){let ve=3.02*k,J=-1.868+he*5.066;F(ve,.739,J,1.482,.099,3.952,13080668,0,B),F(ve,.629,J,1.329,.158,3.882,6306340,0,B),pe(ve,J,1.482,3.96),Z(ve,J,1.742,4.21,.399,.41);for(let xe of[-1,1])for(let X of[-1,1])F(ve+.606*xe,.327,J+1.779*X,.122,.652,.117,6306340,0,B);for(let xe=-1;xe<=1;xe++){let X=J+xe*1.278;re(ve,X);for(let me of[-1,1]){let we=ve+me*1.019;F(we,.394,X,.531,.079,.531,6306340,0,B),Ke(we,.445,X,.534,.072,.532,.035,3629394),F(we+me*.207,.751,X,.076,.51,.571,6306340,0,B),Ke(we+me*.18,.852,X,.131,.248,.537,.043,3496787);for(let qe of[-1,1])for(let tt of[-1,1])F(we+.197*qe,.192,X+tt*.208,.047,.384,.048,6306340);pe(we,X,.518,.561),Z(we,X,.587,.573,.38,.19);let De=me===k&&xe===0||me!==k&&xe===(he?1:-1)&&k===1;if(De&&Ee(8+Math.floor(7*v()),we,X,me*nn,!0),De||v()>.52){let qe=ve+.419*me;Me(qe,.79,X,.281,.231,.041,E(nt)),De&&(Me(qe,.834,X-.031,.239,.18,.018,16050897),Oe(qe+.066,.79,X+.338,E([1588536,13014612,9935258])))}}}Qe(ve,J,3.65,.197,3.76,6306340,16774359),k===-1&&ae("sit","入座阅读",-1.104,J,1.045,nn,[-2.004,J,nn])}for(let k of[-3.241,2.926])for(let ve of[1.19,.97]){let J=4.769+(ve-1)*1.73;ye(0,J,k,ve,13014612,z,0,nn),ye(0,J-.069,k,ve*.981,16772029,T,0,nn);for(let xe=0;xe<5;xe++){let X=xe*Io/5;ke(Math.cos(X)*ve,(J+o)/2,k+Math.sin(X)*ve,.012,o-J,Ne,z)}}for(let k of[-3.188,2.877])Ae(0,4.262,k,16768939,53,12);Ae(0,3.723,-6.948,16763772,31,8);for(let k of[-1,1])Ae(k*5.233,2.793,.038,16768427,13,7.63);for(let k of[-1.241,1.241])Ft(Pe,k-.013,-5.335,.026,13.911,"#9e7f4b");ae("read","翻阅书架",5.947,-.539,1.445,-nn),ae("read","翻阅书架",-5.947,-.539,1.445,nn),ae("read","翻阅书架",5.947,3.624,1.445,-nn),ae("read","翻阅书架",-5.947,3.624,1.445,nn)}let _n={value:0},Tt={class:ht,cafe:xt,library:tn,range:Lt}[n];Tt?Tt():cm(n,{group:f,shell:ze,windows:Le,door:oe,strip:Qe,wallClock:ge,plant:V,box:F,post:ke,rod:Te,ring:ye,panel:ne,fill:Ft,text:It,line:In,disk:Pi,spot:ae,person:Ee,block:pe,shadow:Z,laptop:Ce,tumbler:Oe,wood:B,shine:z,glow:T,volume:Me},t);let Qt=new gn(r,s),Kt=new Hn({map:Ca(Pe),specular:n==="range"?2633008:4670781,shininess:31}),cn=new st(Qt,Kt);cn.rotation.x=-nn,cn.name="地坪 · 静态阴影",f.add(cn);for(let Fe of R)Fe.flush(f);if(n!=="range"){let Fe=e_(f,r,s,o,_n);b.push(Fe)}let An=new Set(b);f.traverse(Fe=>{Fe.isMesh&&(An.add(Fe.geometry),An.add(Fe.material),Fe.material.map&&An.add(Fe.material.map))});for(let Fe of R)An.has(Fe.material)||(Fe.material.map&&Fe.material.map.dispose(),Fe.material.dispose());function mr(Fe=0,Xe=0,Be=15){for(let We of x)We(Be);for(let We of M)We(Fe,Xe)}function rn(){f.removeFromParent();for(let Fe of An)Fe.dispose();An.clear()}return mr(),{group:f,spawn:g,bounds:y,boxes:d,spots:m,people:S,targets:w,update:mr,dispose:rn}}function e_(n,e,t,i,r){let o=new Uint8Array(4194304),a=1024/e,c=1024/t,l=255/i,h=new Float32Array(3),u=new Float32Array(3),p=new Float32Array(3),f=1.86,g=.66;function y(x,M,v,E,R){let b=h,_=u,A=p,N=x[3*M+1],B=x[3*v+1],z=x[3*E+1];if(!R&&Math.min(N,B,z)>2.732)return;A[0]=N*l,A[1]=B*l,A[2]=z*l,b[0]=(x[3*M]+R*N*f)*a+1024*.5,b[1]=(x[3*v]+R*B*f)*a+1024*.5,b[2]=(x[3*E]+R*z*f)*a+1024*.5,_[0]=(x[3*M+2]+R*N*g)*c+1024*.5,_[1]=(x[3*v+2]+R*B*g)*c+1024*.5,_[2]=(x[3*E+2]+R*z*g)*c+1024*.5;let G=b[1]-b[0],T=b[2]-b[0],U=_[1]-_[0],D=_[2]-_[0],$=G*D-T*U;if(Math.abs($)<.01)return;let Q=Math.max(0,Math.floor(Math.min(b[0],b[1],b[2]))),be=Math.min(1023,Math.ceil(Math.max(b[0],b[1],b[2]))),ue=Math.max(0,Math.floor(Math.min(_[0],_[1],_[2]))),ee=Math.min(1023,Math.ceil(Math.max(_[0],_[1],_[2]))),le=D/$,j=-T/$,ce=-U/$,se=G/$;for(let W=ue;W<=ee;W++){let de=Q+.5-b[0],F=W+.5-_[0],Ke=le*de+j*F,ke=ce*de+se*F,Y=(W*1024+Q)*4+R;for(let Te=Q;Te<=be;Te++,Ke+=le,ke+=ce,Y+=4){if(Ke<0||ke<0||Ke+ke>1)continue;let ye=A[0]+Ke*(A[1]-A[0])+ke*(A[2]-A[0]);ye>o[Y]&&(o[Y]=Math.min(255,ye+.5))}}}let d=new fo(o,1024,1024,Ii);d.minFilter=d.magFilter=Hi,d.needsUpdate=!0;let m={value:new q(e,i,t)};for(let x of n.children)if(!(!x.isMesh||x.material.transparent||x.material.isMeshBasicMaterial)){if(x.geometry.isBufferGeometry&&x.geometry.attributes.color){let M=x.geometry.attributes.position.array,v=x.geometry.index.array;for(let E=0;E<v.length;E+=3)y(M,v[E],v[E+1],v[E+2],0),y(M,v[E],v[E+1],v[E+2],1)}x.material.customProgramCacheKey=()=>"roam-interior-v2",x.material.onBeforeCompile=M=>{M.uniforms.roomDepth={value:d},M.uniforms.roomSize=m,M.uniforms.roomSun=r;let v=`varying vec3 pRoom; varying vec3 nRoom;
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
        #include <opaque_fragment>`)}}let S=new Uint8Array(1024*1024);for(let x=0;x<o.length;x+=4)o[x+2]=Math.min(o[x]*11,255),o[x+3]=Math.min(o[x]*24,255);function w(x,M){let v=1/(M*2+1);for(let E=0;E<1024;E++){let R=0,b=E*1024;for(let _=0;_<M;_++)R+=o[4*(b+_)+x];for(let _=0;_<1024;_++)_+M<1024&&(R+=o[4*(b+_+M)+x]),_>M&&(R-=o[4*(b+_-M-1)+x]),S[b+_]=R*v+.5}for(let E=0;E<1024;E++){let R=0;for(let b=0;b<M;b++)R+=S[E+b*1024];for(let b=0;b<1024;b++)b+M<1024&&(R+=S[E+(b+M)*1024]),b>M&&(R-=S[E+(b-M-1)*1024]),o[4*(E+b*1024)+x]=R*v+.5}}return w(2,10),w(2,7),w(3,3),d}var qs=Math.PI,Ia=qs*.5,Ys=qs*2,sn=Math.sin,Dn=Math.cos,ar=pn.clamp,Ra=(n,e,t)=>n+(e-n)*t,On=(n=0,e=0,t=0)=>new q(n,e,t),mn=1713715,Fl=989474,Yi=1581099,wn=3722939,Cm=16278329,ds=15591900,_t=[.83,.02,0],vt=[.3,.49,.008],Pt=[.28,.2,.012],mt=[.75,.06,.008],ps=[.13,.34,.03],Zi=[.47,.06,.1],Zn=[.21,.06,1.22],oh=[.19,.08,2.6],t_=On(0,1,0),dm=On(0,-1,0),sd=new Map;function Rm(n){return typeof n!="number"?n:(sd.has(n)||sd.set(n,new ot(n)),sd.get(n))}var yn=(n,e)=>Rm(n).clone().multiplyScalar(e);function Im(n=!1){let e=new Xt({vertexColors:!0,roughness:1,metalness:0});return e.name=n?"前景道具 · 拉丝与漆面":"行旅 · 校园装备",e.customProgramCacheKey=()=>n?"roam_foreground_v2":"roam_outfit_v2",e.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 finish; varying vec3 finishV;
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
metalnessFactor=finishV.y; totalEmissiveRadiance+=diffuseColor.rgb*finishV.z;`)},e}var ah={value:1},Pm=Im(),n_=Im(!0),od=new Map,ad=new Map;function Nl(n,e){return od.has(n)||od.set(n,e()),od.get(n)}var i_=Nl("box",()=>new Zt(1,1,1)),zn=[Ia,0,0],$s=[0,0,Ia],lt=[0,0,0],pm=[1,1,1],cd=class{constructor(){this.xyz=[],this.rgb=[],this.nrm=[],this.idx=[],this.fin=[],this.rig=[],this.org=On(),this.joint=-1}anchor(e,t){this.joint=e.indexOf(t),t.updateWorldMatrix(!0,!1),this.org.setFromMatrixPosition(t.matrixWorld)}point(e,t,i,r,s,o,a,c){this.xyz.push(e+this.org.x,t+this.org.y,i+this.org.z),this.nrm.push(r,s,o),a=Rm(a),this.rgb.push(a.r,a.g,a.b),this.fin.push(c[0],c[1],c[2]),this.joint>=0&&this.rig.push(this.joint,0,0,0)}add(e,t,i,r,s=_t,o=lt){let a=o.isQuaternion?o:new Bn().setFromEuler(new Gn(...o)),c=e.attributes.position,l=e.attributes.normal,h=On(),u=On(),p=this.xyz.length/3;for(let f=0;f<c.count;f++)h.set(c.getX(f)*i[0],c.getY(f)*i[1],c.getZ(f)*i[2]).applyQuaternion(a),u.set(l.getX(f)/i[0],l.getY(f)/i[1],l.getZ(f)/i[2]).normalize().applyQuaternion(a),this.point(t[0]+h.x,t[1]+h.y,t[2]+h.z,u.x,u.y,u.z,r,s);if(e.index)for(let f of e.index.array)this.idx.push(f+p);else for(let f=0;f<c.count;f++)this.idx.push(f+p)}box(e,t,i,r=_t,s=lt,o=0){if(o>0){let a=Nl("box"+[t,o].join(","),()=>new Vs(...t,1,o));this.add(a,e,pm,i,r,s)}else this.add(i_,e,t,i,r,s)}ball(e,t,i,r=_t,s=lt,o=8){let a=Nl("sphere"+o,()=>new ai(1,o,Math.max(4,Math.round(o*.56))));this.add(a,e,t,i,r,s)}cyl(e,t,i,r,s=_t,o=lt,a=14,c=1){let l=Nl("cyl"+a+"-"+c,()=>new dn(c,1,1,a));this.add(l,e,[t,i,t],r,s,o)}ring(e,t,i,r,s=vt,o=lt,a=24,c=6,l=Ys){let h=Nl("ring"+[t,i,a,c,l].join(","),()=>new rr(t,i,c,a,l));this.add(h,e,pm,r,s,o)}rod(e,t,i,r,s=_t,o=8,a=1){let c=On(...t).sub(On(...e)),l=c.length();if(l<1e-6)return;let h=c.multiplyScalar(.5).add(On(...e));this.cyl(h.toArray(),i,l,r,s,new Bn().setFromUnitVectors(t_,c.sub(On(...e)).normalize()),o,a)}line(e,t,i,r=_t,s=6){for(let o=1;o<e.length;o++)this.rod(e[o-1],e[o],t,i,r,s)}loft(e,t,i=_t,r=12){let s=this.xyz.length/3;for(let a=0;a<e.length;a++){let c=e[a],l=e[Math.max(a-1,0)],h=e[Math.min(a+1,e.length-1)];for(let u=0;u<r;u++){let p=u*Ys/r,f=sn(p),g=Dn(p),y=On(f/c[1],0,g/c[2]);if(y.y=-(y.x*((h[1]-l[1])*f+(h[5]||0)-(l[5]||0))+y.z*((h[2]-l[2])*g+(h[3]||0)-(l[3]||0)))/Math.max(1e-4,h[0]-l[0]),y.normalize(),this.point((c[5]||0)+c[1]*f,c[0],(c[3]||0)+c[2]*g,y.x,y.y,y.z,yn(t,c[4]??1),i),a>0){let d=s+(a-1)*r+u,m=s+(a-1)*r+(u+1)%r;this.idx.push(d,m,d+r,m,m+r,d+r)}}}let o=s+(e.length-1)*r;for(let a=1;a<r-1;a++)this.idx.push(s,s+a+1,s+a,o,o+a,o+a+1)}bake(){let e=new Wt;for(let[t,i]of[["position",this.xyz],["normal",this.nrm],["color",this.rgb],["finish",this.fin]])e.setAttribute(t,new St(i,3));if(e.setIndex(this.idx),this.rig.length){let t=new Float32Array(this.rig.length);for(let i=0;i<t.length;i+=4)t[i]=1;e.setAttribute("skinIndex",new ho(this.rig,4)),e.setAttribute("skinWeight",new ln(t,4))}return e.computeBoundingSphere(),e}};function ud(n,e){if(!ad.has(n)){let t=new cd;e(t),ad.set(n,t.bake())}return ad.get(n)}function Ar(n,e,t=!1){let i=new st(ud(n,e),t?n_:Pm);return i.castShadow=i.receiveShadow=!t,t&&(i.renderOrder=39,i.frustumCulled=!1),i.name=n,i}function Di(n,e,t=0,i=0,r=0){return e.position.set(t,i,r),n.add(e),e}function ch(n){let e=new Dt;return e.name=n,e}var r_=[[1595747,1583931,1516854,wn,2505035],[15128761,2572901,2563888,15167060,9983815],[8791871,2106936,2892320,15981468,3555415],[2570078,5591109,2629164,13757679,3420474],[10338761,3160913,3679796,16315611,3495015],[7570771,2107705,2826540,15123296,1977386],[14722432,3750218,5321510,10107961,15457734],[15789803,4018802,2104616,3372423,3162201],[3229020,12293487,3287089,14053985,8607545],[4613468,3224384,4732209,9165508,1649453],[12305108,3295579,2368564,3231872,10051390],[14257463,1848904,2169123,3826040,2699579],[3229846,3356229,3744554,16242348,2568774]];function s_(n){let[e,t,i,r,s]=r_[n],o=[15578768,15182467,13798757,15710871,15844518][n%5],a=[1,3,4,6,9,11].includes(n);return{top:e,pants:t,hair:i,trim:r,bag:s,skin:o,s:n,woman:a,cap:n%5===0,pack:n%4!==2,hood:n%4===1}}function o_(n,e){let{skin:t,hair:i,s:r,cap:s,trim:o,woman:a}=e;n.loft([[-.005,.043,.044,-.023,.71],[.019,.079,.078,-.021,.92],[.092,.106,.098,-.016],[.151,.105,.109,-.009],[.208,.072,.08],[.218,.025,.027]],t,mt,14);let c=yn(i,.6);for(let l of[-1,1])n.ball([l*.102,.088,-.002],[.015,.025,.017],t,_t,lt,6),n.ball([l*.042,.103,-.105],[.014,.018,.006],c,mt,[0,-l*.4,0],8),n.ball([l*.04,.109,-.112],[.004,.004,.002],ds,Zi,lt,5),n.rod([l*.024,.134,-.115],[l*.061,.134,-.097],.0045,i,_t,5,.75),a&&n.ball([l*.055,.076,-.099],[.021,.008,.004],15308675,_t,[0,-l*.5,0],6),r%4===3&&n.ring([l*.044,.099,-.118],.035,.0036,mn,Pt,[0,-l*.14,0],12,4);r%4===3&&n.box([0,.101,-.12],[.023,.005,.006],mn,vt),n.ball([0,.08,-.111],[.012,.014,.012],yn(t,.87),_t,lt,6);for(let l of[-1,1])n.rod([0,.047,-.109],[l*.023,.05,-.106],.0034,9128002,_t,5,.7);n.ball([0,.16,.011],[.116,.094,.123],i,_t,lt,12),n.ball([0,.103,.06],[.107,.095,.075],i,_t,lt,10);for(let l=-1;l<2;l++)n.ball([.059*l,.184-l*.013,-.089],[.065,.047,.044],yn(i,1+l*.12),_t,[.11,-l*.44,-.31],8);a&&r%3!==1?n.loft([[-.073,.104,.074,.07,.58],[-.059,.124,.08,.06],[.06,.127,.109,.035],[.166,.112,.1,.028]],i,_t,10):a&&(n.ball([0,.201,.125],[.074,.068,.06],i,_t,lt,10),n.ball([0,.104,.15],[.046,.121,.048],yn(i,.94),_t,[-.24,0,-.22]),n.ball([0,.184,.143],[.056,.025,.04],o,_t));for(let l of[-1,1])n.ball([.098*l,.14,-.023],[.02,a?.091:.058,.067],yn(i,.86),_t,[0,l*.17,0],8);s&&(n.loft([[.159,.126,.126,.004,.72],[.176,.132,.14,0],[.216,.12,.128],[.25,.082,.081],[.264,.025,.029]],e.bag,_t),n.ball([0,.168,-.12],[.12,.012,.091],e.bag,_t,[-.1,0,0],12),n.ball([0,.266,0],[.012,.01,.012],o,Pt),n.box([0,.206,-.136],[.035,.029,.006],o,Zi,[-.27,0,.78]))}function a_(n,e,t,i){let{s:r,skin:s,hair:o,top:a,pants:c,trim:l,bag:h,woman:u,pack:p,hood:f}=e;if(n.ball([0,.545,0],[.066,.099,.069],yn(s,.82),mt),n.loft([[-.012,.181,.117,0,.58],[.043,.192,.13],[.083,.187,.119],[.179,u?.148:.166,.101,0,.88],[.343,.187,.125,-.009],[.443,.215,.116],[.486,.204,.101],[.52,.124,.084],[.532,.075,.071]],a),n.loft([[-.01,.193,.124,0,.74],[.037,.197,.132,0,.72]],a,_t),n.cyl([0,.515,0],.107,.044,yn(a,.62),_t,lt,14,.9),n.cyl([0,.541,0],.084,.013,l,_t,lt,14),f){n.ball([0,.493,.08],[.189,.084,.119],yn(a,.78),_t);for(let g of[-1,1])n.line([[g*.03,.524,-.09],[g*.032,.459,-.125],[g*.046,.334,-.135]],.0055,ds,_t,5),n.cyl([g*.046,.33,-.135],.0068,.022,l,Pt,lt,6)}else n.line([[0,.037,-.124],[0,.179,-.106],[0,.343,-.137],[0,.45,-.121],[0,.529,-.1]],.0046,yn(a,.48),mt,5),n.box([0,.395,-.137],[.008,.034,.007],l,Pt),r%3===2&&n.box([0,.353,-.131],[.22,.051,.009],l,_t);if(n.box([.075,.39,-.123],[.037,.037,.006],l,_t,[0,-.27,.785]),!!p){n.anchor(t,i),n.box([0,.264,.147],[.286,.409,.14],h,_t,lt,.042),n.box([0,.215,.219],[.245,.235,.075],yn(h,1.32),mt,lt,.025),n.box([0,.289,.26],[.203,.01,.009],yn(h,.48),mt),n.box([.071,.28,.267],[.009,.032,.008],l,Pt,[0,0,-.14]),n.box([0,.382,.22],[.07,.04,.008],l,_t,lt,.004),n.box([-.016,.382,.225],[.016,.016,.004],h,_t,[0,0,.785]);for(let g=0;g<3;g++)n.box([.011,.371+g*.009,.225],[.027,.004,.004],h,_t);if(n.box([0,.19,.259],[.219,.017,.008],yn(h,.64),mt),r===0){for(let g of[-1,1])n.box([g*.081,.19,.265],[.034,.009,.005],wn,Zi),n.rod([g*.121,.121,.238],[g*.121,.314,.238],.003,5466233,mt);n.box([-.076,.239,.261],[.044,.029,.007],14190420,mt,[0,0,.131],.003),n.box([-.076,.239,.266],[.032,.005,.004],ds,Zi,[0,0,.131])}for(let g of[-1,1])n.line([[g*.087,.423,.16],[g*.12,.515,.05],[g*.12,.505,-.063],[g*.125,.367,-.105],[g*.157,.157,-.059],[g*.139,.094,.116]],.022,yn(h,.91),_t,6),n.box([g*.14,.252,-.085],[.047,.035,.042],l,mt,[.16,-g*.3,g*.12])}}function l_(n,e,t){let{skin:i,pants:r,trim:s,top:o,s:a}=e,c=a===0?15589324:o,l=h=>n.anchor(t.bones,h);l(t.leg),n.loft([[-.45,.054,.06,0,.7],[-.423,.072,.075],[-.274,.075,.08],[.031,.095,.109],[.064,.062,.061,0,.74]],r,_t,9),l(t.calf),n.loft([[-.37,.046,.052,0,.76],[-.329,.054,.057],[-.192,.069,.074,.01],[-.025,.068,.072],[.03,.063,.063,0,.88]],r,_t,9),n.cyl([0,-.379,0],.045,.093,ds,_t,lt,8),n.cyl([0,-.368,0],.047,.012,s,_t,lt,8),a%3===0&&(n.rod([t.a*.065,-.056,0],[t.a*.055,-.318,0],.008,yn(r,2.1),_t,5),n.rod([t.a*.064,-.039,.023],[t.a*.055,-.322,.02],.008,yn(r,2.1),_t,5)),l(t.foot),n.loft([[-.082,.056,.126,-.052,.81],[-.072,.061,.133,-.054],[-.053,.061,.136,-.054]],ds,mt,10),n.loft([[-.052,.06,.135,-.055,.79],[-.016,.056,.116,-.047],[.018,.049,.062,0],[.029,.046,.055,0,.76]],a%2===0?yn(r,1.4):ds,_t,10),n.rod([t.a*.054,-.043,-.074],[t.a*.051,-.013,-.022],.009,s,_t,6),n.rod([-.033,.003,-.09],[.033,.003,-.09],.007,ds,_t,5),l(t.arm),n.loft([[-.319,.052,.052,0,.8],[-.276,.067,.066],[-.075,.077,.076],[.009,.074,.07],[.05,.05,.052],[.068,.019,.025]],c,_t,9),n.cyl([0,-.132,0],.078,.047,s,_t,lt,9),a===0&&n.cyl([0,-.17,0],.077,.018,o,_t,lt,9),l(t.fore),n.loft([[-.267,.048,.046,0,.84],[-.22,.058,.057],[-.165,.061,.061],[-.024,.064,.064],[.02,.053,.052]],c,_t,9),n.cyl([0,-.249,0],.056,.042,yn(o,.74),_t,lt,9),l(t.hand),n.ball([0,-.045,0],[.038,.076,.041],a===0?Yi:i,mt,lt,8),n.ball([-t.a*.02,-.04,-.032],[.021,.039,.018],a===0?mn:i,mt,[-.21,0,0],6)}var Po=On(),mm=On(),ld=On(),gm=On(),c_=new Bn,xm=new Bn,Li=On();function ym(n,e,t,i,r,s,o){Po.copy(i).sub(n.position);let a=ar(Po.length(),Math.abs(s-o)+.001,s+o-1e-4);Po.normalize(),mm.copy(r).addScaledVector(Po,-r.dot(Po)).normalize();let c=(s*s+a*a-o*o)/(2*a);ld.copy(Po).multiplyScalar(c).addScaledVector(mm,Math.sqrt(Math.max(0,s*s-c*c))),gm.copy(Po).multiplyScalar(a).sub(ld).normalize(),n.quaternion.setFromUnitVectors(dm,ld.normalize()),e.quaternion.setFromUnitVectors(dm,gm),t.quaternion.copy(e.quaternion).invert(),e.quaternion.premultiply(c_.copy(n.quaternion).invert())}var u_=On(0,0,-1);function h_(n,e){let t=-e*.27,i=.285*n;return[Dn(t)*i+.105*sn(t),1.057,-.56+.105*Dn(t)-sn(t)*i]}var vm={1:[[.111,.347,-.357],[.18,.305,-.324]],2:[[-.002,.427,-.519],[.156,.38,-.249]],3:[[.038,.399,-.492],[.105,.412,-.492]],4:[[-.077,.512,-.344],[.111,.515,-.34]],5:[[.024,.326,-.29],[.159,.339,-.275]]};function f_(n,e,t,i){switch(e){case 1:n.position.set(.159,.337,-.357),n.rotation.set(-.09,-.17,.06);break;case 2:n.position.set(.122,.43,-.343),n.rotation.set(-.13+t*.16,.39,-.06);break;case 3:n.position.set(.084,.446,-.508),n.rotation.set(-.06+t*.24,.1,.02);break;case 4:n.position.set(.009,.487+i*.075,-.347),n.rotation.set(-.11,0,0);break;case 5:n.position.set(.095,.319+i*.226,-.285+i*.1),n.rotation.set(.035+i*.77,0,0);break}}var _m=.423,bm=.414,Mm=.294,Sm=.27;function Or(n=0){let e=n===0?0:1+(Math.abs(Math.trunc(n))-1)%12,t=s_(e),i=ch(e===0?"行者 · 玩家":"同学 "+n),r=[];function s(w,x,M=0,v=0,E=0){let R=new ha;return r.push(R),R.name=w,x&&Di(x,R,M,v,E),R}let o=s("骨盆"),a=s("肩背",o),c=s("颈",a,0,.566,-.007),l=s("行囊",a),h=[-1,1].map(w=>{let x=w<0?"左":"右",M=s(x+"髋",o,.089*w),v=s(x+"膝",M,0,-_m),E=s(x+"足",v,0,-bm),R=s(x+"肩",a,.21*w,.456,0),b=s(x+"肘",R,0,-Mm),_=s(x+"腕",b,0,-Sm);return{a:w,leg:M,calf:v,foot:E,arm:R,fore:b,hand:_,bones:r,pole:On(w*.37,0,1)}}),u=ud("student"+e,w=>{w.anchor(r,o),w.ball([0,.032,0],[.181,.103,.106],t.pants),w.anchor(r,a),a_(w,t,r,l),w.anchor(r,c),o_(w,t);for(let x of h)l_(w,t,x)}),p=Di(i,new ol(u,Pm));p.add(o),p.castShadow=!0,p.receiveShadow=!0,p.bind(new al(r)),p.boundingSphere=new Ci(On(0,.86,0),1.24);let f=e===0?1:(t.woman?.949:1.004)+.026*sn(n*31.17),g=e===0?0:n*2.4,y=0,d=null,m={};function S(w={}){let{time:x=0,speed:M=0,dt:v=0,turn:E=0,ride:R=!1,sit:b=!1,jump:_=!1,chat:A=!1,kick:N=0,aim:B=0}=w,z=!R&&e===0&&w.item||0;z!==y&&(d&&(d.visible=!1),vm[z]?(d=m[z]||=Di(a,Um(z)),d.visible=!0):d=null,y=z),d&&f_(d,z,N,B);let G=R?1:f;p.scale.set(G,G,G),l.scale.setScalar(b?.001:1);let T=x+n*1.974,U=.005*sn(T*2.7),D=w.run?1:ar((Math.abs(M)-2.48)/2,0,1),$=R||b||_?0:ar(Math.abs(M)*.84,0,1),Q=.286+D*.145;g=(g+ar(v,0,.12)*Ys*ar(M/(Q*4),-2.46,2.46))%Ys;let be=sn(g),ue=Dn(g*2),ee=$*(.012+.024*D),le=R?.807:b?.45/G+.067:_?.913:.903-$*(.029+.064*D)+ue*ee+D*$*.043*be**6;o.position.set($*.022*Dn(g),le,R?.105:0),a.rotation.set(R?-.129:b?-.02:-.032-$*(.02+.127*D)+U,R?-.21*E:-be*$*.098,R?E*.085:.016*$*Dn(g)),xm.copy(a.quaternion).invert(),c.rotation.set((R?.12:.032)+(A?.127*sn(8.9*T):U),R?-.37*E:A?.105*sn(3*T):.147*sn(.96*T)+be*.086*$,.03*Dn(2*T));for(let j of h){let ce=j.a,se=g+(ce===1?0:qs),W=sn(se),de=Math.max(0,-Dn(se));R?Li.set(.114*ce,.284,-.128).sub(o.position):b?Li.set(.104*ce,.087,-.46).sub(o.position):_?Li.set(.12*ce,-.61+ce*.055,.185-ce*.152):Li.set(.103*ce,.083+de*(.162+.124*D)*$,-.018+W*Q*$).sub(o.position),ym(j.leg,j.calf,j.foot,Li,u_,_m,bm),j.foot.rotation.x+=_?-.28:R?.035:-.26*de*$,R?(Li.set(...h_(ce,E)).sub(o.position).applyQuaternion(xm),Li.y+=.045):d?(Li.set(...vm[z][ce<0?0:1]),Li.y+=z===4?B*.075:z===5?B*.22:0,z===5&&(Li.z+=B*.1)):b?Li.set(.138*ce,.16,-.327):_?Li.set(.513*ce,.318,.216*ce):A&&ce===1?Li.set(.331,.324+.066*sn(5.1*T),-.317):Li.set(ce*(.242+.009*Dn(T)),-.09+.158*D*$+$*.062*W*W+U,-.044-W*$*(.227+.091*D)-$*.148*D),R||d||b||A?j.pole.set(ce*.42,-.95,.49):j.pole.set(ce*.37,0,1),ym(j.arm,j.fore,j.hand,Li,j.pole,Mm,Sm)}}return i.userData.animate=S,i.userData.shotPose=(w,x)=>d&&km(d,y,w,x),i.userData.eyeHeight=f*1.583,i.userData.dispose=()=>p.skeleton.dispose(),S(),i}var Er=10267315,lr=3688018,lh=15199454,wm=[2528129,13653826,3827863,15321463,15854817,5465975,3368531];function Tm(n){let e=[0,Ia,0];n.ring(lt,.165,.053,1515046,mt,e,24,9),n.cyl(lt,.127,.057,lr,Pt,$s,24);for(let t of[-1,1]){n.ring([t*.038,0,0],.131,.009,Er,vt,e),n.ring([t*.049,0,0],.168,.004,3688019,mt,e),n.cyl([t*.034,0,0],.064,.025,Er,vt,$s,16),n.cyl([t*.044,0,0],.026,.019,mn,vt,$s,12);for(let i=0;i<7;i++){let r=Ys*i/7;n.rod([t*.028,.064*sn(r),.064*Dn(r)],[t*.03,.124*sn(r+.22),.124*Dn(r+.22)],.014,mn,Pt,6)}}for(let t=0;t<28;t++){let i=Ys*t/28;n.box([0,.213*Dn(i),.213*sn(i)],[.062,.011,.01],2106666,mt,[i,.11*(-1)**t,0])}}function d_(n,e){n.loft([[.25,.098,.165,.197,.55],[.344,.125,.201,.231,.66],[.493,.153,.337,.242],[.604,.161,.355,.251],[.661,.14,.331,.247]],e,Pt,20),n.loft([[.584,.164,.346,.258],[.613,.166,.35,.258],[.63,.163,.342,.258]],yn(e,.66),Pt,18),n.loft([[.633,.145,.311,.227],[.671,.155,.317,.223],[.728,.144,.311,.221],[.749,.113,.272,.218]],2435893,mt,18),n.loft([[.69,.151,.318,.223],[.699,.152,.317,.223]],7890514,mt,18),n.box([0,.623,.31],[.039,.057,.538],yn(Fl,.9),mt),n.box([0,.487,.552],[.156,.065,.18],Fl,mt,[.22,0,0],.019),n.box([0,.449,.68],[.175,.117,.015],12310719,mt,[.22,0,0],.009);for(let t of[-1,1])n.rod([t*.086,.213,.48],[t*.084,.51,.18],.032,lr,Pt),n.rod([t*.079,.224,.479],[t*.112,.553,.448],.019,Er,vt),n.rod([t*.096,.33,.449],[t*.111,.55,.448],.027,mn,Pt),n.cyl([t*.082,.22,.48],.029,.038,Er,vt,$s,10),n.box([t*.151,.544,.199],[.006,.024,.164],ds,Pt,[-.176,0,0]),n.box([t*.151,.529,.298],[.008,.025,.02],wn,Zi,[-.176,0,0]),n.line([[t*.109,.635,.416],[t*.16,.72,.469],[t*.144,.709,.626],[0,.71,.64]],.014,lr,Pt,8),n.box([t*.083,.46,.686],[.034,.021,.014],16760365,Zn);n.box([0,.549,.612],[.17,.067,.041],9639698,Pt,lt,.017),n.box([0,.555,.635],[.142,.022,.008],15414817,Zn,lt,.004),n.box([0,.162,-.164],[.326,.077,.564],mn,mt,lt,.036),n.box([0,.174,-.164],[.337,.039,.546],e,Pt,lt,.017);for(let t=-4;t<=4;t++)n.box([.03*t,.201,-.181],[.012,.007,.38],lr,mt);n.loft([[.156,.101,.056,-.346],[.228,.16,.086,-.356],[.389,.163,.096,-.432],[.601,.176,.104,-.533],[.72,.159,.118,-.562],[.786,.143,.088,-.556],[.803,.103,.065,-.55]],e,Pt,18),n.box([0,.664,-.664],[.066,.072,.021],yn(e,.56),Pt,[-.07,0,0],.014),n.box([0,.663,-.676],[.035,.035,.006],lh,Zi,[-.07,0,.785]);for(let t of[-1,1])n.rod([t*.112,.546,-.603],[t*.104,.719,-.655],.016,lh,Zn,7,.61),n.rod([t*.137,.682,-.62],[t*.127,.726,-.62],.016,16224550,Zn)}function p_(n,e){for(let t of[-1,1])n.rod([t*.071,.218,0],[t*.071,.632,.021],.018,Er,vt),n.rod([t*.071,.224,0],[t*.071,.377,.013],.026,lr,vt),n.cyl([t*.072,.218,0],.025,.039,Er,vt,$s,8);n.ball([0,.449,-.021],[.093,.043,.199],e,Pt,[.1,0,0],14),n.rod([0,.698,0],[0,1.026,.08],.031,lr,Pt),n.cyl([0,.979,.016],.113,.118,mn,Pt,zn,20),n.cyl([0,.979,-.05],.105,.03,Er,vt,zn,20),n.cyl([0,.979,-.067],.093,.013,11988219,ps,zn,20),n.ring([0,.979,-.076],.08,.008,lh,oh),n.cyl([0,.979,-.079],.041,.009,16774360,oh,zn,16),n.box([0,1.05,.118],[.18,.083,.119],Fl,mt,[-.28,0,0],.025),n.box([0,1.084,.129],[.147,.021,.088],Yi,ps,[-.28,0,0],.01);for(let t=0;t<6;t++)n.box([(t-2.5)*.017,1.098,.135],[.013,.003,.025],wn,Zn,[-.28,0,0]);for(let t of[-1,1])n.line([[0,1.021,.08],[t*.171,1.057,.083],[t*.344,1.057,.112]],.016,Er,vt),n.rod([t*.214,1.057,.095],[t*.35,1.057,.113],.023,Yi,mt,10),n.box([t*.202,1.057,.092],[.041,.059,.056],mn,Pt,lt,.006),n.rod([t*.182,1.061,.069],[t*.324,1.046,.043],.007,Er,vt),n.line([[t*.18,1.077,.085],[t*.202,1.2,.051],[t*.272,1.243,.043]],.009,lr,vt),n.ball([t*.292,1.249,.043],[.069,.047,.02],yn(e,.66),Pt,[0,t*.2,t*.31],10),n.ball([t*.292,1.25,.051],[.066,.043,.019],10270400,ps,[0,t*.2,t*.31],10)}function Ol(n=0){let e=ch("校园电驴 "+n),t=wm[Math.abs(Math.trunc(n))%wm.length],i=Di(e,Ar("电瓶车 · "+t,a=>d_(a,t))),r=Di(e,Ar("方向柱 · "+t,a=>p_(a,t)),0,0,-.56),s=Di(e,Ar("电机轮",Tm),0,.218,.48),o=Di(r,Ar("电机轮",Tm),0,.218);return e.userData.animate=({time:a=0,dt:c=0,speed:l=0,turn:h=0}={})=>{o.rotation.x=s.rotation.x=(s.rotation.x-l*c/.218)%Ys,r.rotation.y=-h*.27,i.position.y=.004*sn(a*18)*Math.min(1,Math.abs(l)*.16)},e}var bi=2239800,ei=3424588,Bl=8491935,sh=12018230,Xs=1054755,Lo=16547637;function Lm(n,e,t,i=.0043){n.cyl(e,i,.0027,Bl,vt,$s,8),n.cyl([e[0]+t*.0016,e[1],e[2]],i*.47,.0013,Xs,mt,$s,6)}function kl(n,e,t,i,r=0){n.box(e,t,i,[.405,.183,.08],[r,0,0],Math.min(t[0],t[1])*.24);let[s,o,a]=e,[c,l,h]=t;for(let u=0;u<6;u++){let p=(u/5-.5)*.47*l,f=h*(.32+.57*(sn(u*3.64)+1)*.5),g=(h-f)*.33*Dn(u*8.87);for(let y of[-1,1])n.box([s+y*(c*.5+8e-5),o+p*Dn(r)-g*sn(r),a+p*sn(r)+g*Dn(r)],[37e-5,72e-5+38e-5*Dn(u*2.31),f],yn(i,.78+.24*sn(u*5.36)),Pt,[r+.0055*Dn(u),0,0])}}function m_(n){n.cyl([0,.011,-.388],.011,.275,bi,vt,zn,20),n.cyl([0,.011,-.543],.015,.048,Lo,Pt,zn,20),n.cyl([0,.011,-.511],.016,.02,Fl,mt,zn,20),n.cyl([0,.011,-.473],.017,.033,ei,vt,zn,20),n.box([0,.03,-.471],[.019,.049,.037],bi,vt,lt,.004);for(let t of[-1,1])n.rod([t*.007,.047,-.47],[t*.015,.071,-.47],.005,Xs,vt,9),n.rod([t*.015,.07,-.47],[t*.012,.084,-.47],.0048,Xs,vt,9);n.cyl([0,.063,-.47],.0028,.024,ei,vt,lt,9),n.ball([0,.076,-.47],[.0029,.0029,.003],Lo,Zn),n.cyl([0,.035,-.304],.0097,.104,bi,vt,zn,18),n.rod([0,.017,-.367],[0,.035,-.34],.013,ei,vt,10),n.box([0,.011,-.289],[.055,.066,.027],ei,vt,lt,.008),kl(n,[0,-.006,-.215],[.063,.048,.159],sh),kl(n,[0,.028,-.209],[.057,.038,.153],yn(sh,.92));for(let t of[-1,1]){n.box([t*.0314,.01,-.219],[.004,.008,.131],Xs,mt,lt,.002);for(let i=0;i<4;i++)n.box([t*.0319,.014,-.26+i*.03],[.004,.012,.013],bi,Pt,lt,.0019)}n.box([0,.003,-.124],[.069,.081,.029],bi,vt,lt,.007),n.box([0,-.013,.012],[.062,.073,.253],bi,vt,lt,.006),n.cyl([0,.022,.017],.033,.235,ei,vt,zn,28),n.box([0,.049,-.083],[.051,.021,.092],bi,vt,lt,.004),n.box([0,.061,-.06],[.039,.008,.071],ei,vt,[.096,0,0],.002),n.box([0,.064,-.029],[.041,.015,.013],Xs,vt,lt,.002),n.box([0,.069,-.029],[.011,.009,.018],ei,mt,lt,.001);for(let t of[-1,1]){n.box([t*.014,.068,-.022],[.007,.003,.003],ds,Zi),n.box([t*.032,.002,.024],[.004,.009,.208],ei,vt,lt,.001),n.box([t*.033,-.015,-.049],[.003,.019,.088],Xs,vt,lt,.001),n.box([t*.034,-.017,-.049],[.003,.013,.074],bi,mt,lt,.001);for(let[i,r]of[[-.023,-.1],[.013,-.1],[-.033,.001],[-.024,.072],[-.017,.117],[.018,.115]])Lm(n,[t*.033,i,r],t);n.box([t*.033,-.014,.043],[.003,.006,.029],yn(Bl,.54),Zi);for(let i=0;i<8;i++)n.box([t*.033,-.022,.03+i*.0036],[.003,.003,.002],i%2?ei:Bl,mt)}for(let t of[-.015,.041,.093])n.ring([0,.022,t],.032,.0026,bi,vt,lt,20,5,qs);n.cyl([0,.022,.123],.034,.025,bi,vt,zn,20),n.box([0,.032,.141],[.023,.015,.018],ei,vt,lt,.005);let e=[0,-.037,-.059];for(let t=1;t<=7;t++){let i=.65*t/7,r=.65*(t-.5)/7,s=[0,-.037-.29*sn(i),-.059-.29*(1-Dn(i))],o=s.map((a,c)=>(a+e[c])*.5);n.box(o,[.047,.033,.075],bi,vt,[r,0,0],.003);for(let a of[-1,1])for(let c of[-1,0,1])n.box([a*.024,o[1]-sn(r)*.017*c,o[2]+Dn(r)*.017*c],[.004,.031,.007],ei,vt,[r,0,0],.0016);e=s}n.box(e,[.053,.019,.081],ei,vt,[.65,0,0],.003),n.box([0,-.067,.021],[.014,.043,.015],Xs,vt,[.25,0,0],.004),n.line([[0,-.034,-.009],[0,-.091,-.005],[0,-.093,.056],[0,-.055,.077]],.0064,ei,vt),kl(n,[0,-.104,.087],[.044,.126,.053],7616798,0),kl(n,[0,-.015,.251],[.058,.075,.245],sh,.153),kl(n,[0,-.041,.372],[.061,.109,.092],yn(sh,.9)),n.box([0,-.041,.419],[.061,.112,.015],Yi,mt,lt,.007),n.box([0,-.004,.177],[.063,.079,.014],wn,mt,[.153,0,0],.006),n.box([0,-.004,.161],[.062,.078,.018],mn,mt,[.153,0,0],.004)}function g_(n){n.box([0,-.056,.041],[.046,.13,.052],Yi,mt,[-.17,0,0],.011),n.box([0,-.11,.051],[.05,.021,.057],ei,vt,lt,.006),n.box([0,-.111,.051],[.051,.007,.058],wn,Pt,lt,.003),n.box([0,-.003,-.024],[.052,.038,.196],mn,Pt,lt,.008),n.box([0,.026,-.025],[.049,.039,.204],ei,vt,lt,.007),n.box([0,.029,-.125],[.048,.032,.011],Lo,Pt,lt,.004),n.line([[0,-.016,-.054],[0,-.058,-.046],[0,-.057,.019]],.006,bi,vt,8),n.box([0,.045,-.092],[.012,.017,.013],bi,vt,lt,.001),n.box([0,.053,-.091],[.005,.005,.014],Lo,Zn);for(let e of[-1,1]){n.box([e*.014,.05,.053],[.017,.014,.017],Xs,Pt,lt,.003),n.ball([e*.014,.051,.062],[.003,.003,.002],wn,Zn);for(let t=0;t<8;t++)n.box([e*.024,.024,.004+t*.008],[.004,.028,.004],bi,vt,[-.3,0,0]);n.box([e*.025,.024,-.052],[.002,.004,.059],wn,Zi),Lm(n,[e*.026,-.005,.035],e)}}function x_(n){n.box([0,-.042,.021],[.063,.133,.053],mn,mt,[-.15,0,0],.014),n.box([0,.016,-.019],[.119,.125,.151],3758178,Pt,[.061,0,0],.017),n.box([0,.014,-.067],[.127,.117,.045],14214367,Pt,lt,.019),n.cyl([0,.032,-.124],.043,.106,mn,vt,zn,24),n.cyl([0,.032,-.161],.046,.019,wn,Zn,zn,24),n.cyl([0,.032,-.176],.047,.019,mn,mt,zn,24);for(let e of[-1,1])n.box([e*.06,.022,-.001],[.008,.097,.014],wn,Pt,lt,.003),n.cyl([e*.061,.026,.023],.012,.009,mn,vt,$s);n.box([0,.028,.052],[.129,.104,.039],Yi,mt,[-.11,0,0],.009),n.box([0,.03,.072],[.111,.083,.005],799036,ps,[-.11,0,0],.002);for(let e=1;e<4;e++)n.ring([-.012,.031,.076],e*.011,87e-5,3775885,Zn,[-.11,0,0]);for(let e of[-1,1])n.box([-.012,.031,.077],[.076,.001,.001],wn,Zn,[-.11,0,e*qs*.25]),n.box([e*.047,.063,.073],[.009,.004,.003],e===1?wn:Lo,Zn);for(let e=0;e<6;e++)n.box([.041,.007+.0068*e,.079-6e-4*e],[.013,.0041,.002],e<4?wn:4810616,e<4?Zn:mt);n.cyl([.035,.088,.011],.019,.018,Lo,Pt),n.rod([-.036,.051,-.017],[-.036,.134,-.047],.008,mn,mt,10,.75),n.ball([-.036,.133,-.047],[.008,.008,.008],wn,Zn)}function y_(n){n.box([0,0,0],[.168,.099,.06],Yi,mt,lt,.011),n.box([0,.032,0],[.171,.028,.061],Bl,vt,lt,.005),n.box([.073,-.005,-.017],[.042,.091,.082],8603436,mt,lt,.012),n.box([-.006,.048,.002],[.058,.036,.058],ei,vt,lt,.004),n.box([-.006,.051,.032],[.049,.031,.02],mn,mt,lt,.006),n.box([-.006,.051,.043],[.032,.019,.007],2373206,ps),n.box([-.017,-.006,.034],[.126,.082,.018],mn,Pt,lt,.006),n.box([-.017,-.006,.044],[.115,.071,.003],1458513,ps);for(let e of[-1,1])n.box([e*.019-.017,-.006,.046],[77e-5,.068,.001],7048084,Zi),n.box([-.017,e*.012-.006,.046],[.112,77e-5,.001],7048084,Zi),n.cyl([e*.058,.052,-.002],.017,.015,lr,vt,lt,24),n.cyl([e*.058,.059,-.002],.012,.005,Bl,vt,lt,24);for(let e=0;e<4;e++)n.box([-.017+.012*sn(e*Ia),-.006+.012*Dn(e*Ia),.047],[.024,.001,.001],wn,Zn,[0,0,e*Ia]);n.cyl([.071,.043,-.043],.011,.008,Lo,Pt);for(let e=0;e<4;e++)n.cyl([.062,.019-e*.017,.031],.006,.007,ei,vt,zn);n.cyl([-.009,0,-.082],.051,.112,bi,mt,zn,32);for(let e=0;e<8;e++)n.cyl([-.009,0,-.05-e*.011],.053,.006,e===4?wn:ei,Pt,zn,32);n.cyl([-.009,0,-.138],.044,.005,2374747,ps,zn,32)}function v_(n){n.loft([[-.086,.035,.035,0,.81],[-.077,.04,.04],[.067,.052,.052],[.07,.052,.052]],16379354,_t,32),n.cyl([0,-.007,0],.046,.072,1408624,mt,lt,32,1.091),n.cyl([0,.028,0],.051,.004,wn,_t,lt,32),n.cyl([0,.071,0],.056,.01,4337450,Pt,lt,32),n.cyl([0,.083,0],.055,.016,5650483,mt,lt,32,.9),n.ring([0,.09,0],.042,.006,5255978,Pt,zn,32),n.box([0,.094,.039],[.02,.005,.008],Fl,Pt,lt,.002);for(let e of[-1,1])n.box([0,-.003,e*.05],[.029,.029,.004],lh,_t,[-e*.08,0,.785]),n.box([0,-.002,e*.052],[.012,.012,.004],wn,Zi,[-e*.08,0,.785])}var Dm=["","扫描仪","训练器 · AK47","运动手枪","相机","咖啡"],__=[null,x_,m_,g_,y_,v_];function Um(n,e=!1){return Ar(Dm[n],__[n],e)}function km(n,e,t,i,r){if(e!==2&&e!==3)return!1;e===2?(t.set(0,.011,-.578),i.set(.035,.024,-.029)):(t.set(0,.028,-.139),i.set(.024,.037,-.017)),n.updateWorldMatrix(!0,!1);for(let s of[t,i])s.applyMatrix4(n.matrixWorld),r?.isCamera&&(s.applyMatrix4(r.matrixWorldInverse),s.x*=ah.value,s.y*=ah.value,s.applyMatrix4(r.matrixWorld));return!0}function fs(n,e,t,i=1,r=0){let s=i,o=On(...e),a=On(...t),c=a.clone().sub(o).normalize(),l=(g,y,d)=>[e[0]+g*s,e[1]+y,e[2]+d],h=g=>o.clone().addScaledVector(c,g).toArray(),u=o.distanceTo(a),p=2508371,f=2502718;if(n.rod(h(.077),t,.057,p,_t,22,1.62),n.rod(h(u*.57),h(u*.67),.082,wn,_t,22),n.rod(h(.047),h(.116),.064,f,mt,22,1.09),n.rod(h(.101),h(.119),.07,wn,Pt,22),n.rod(h(.036),h(.073),.062,Yi,mt,20),n.ball(h(.002),[.056,.054,.064],Yi,mt,lt,14),n.ball(l(.018,.004,-.016),[.048,.053,.056],mn,mt,[0,.15*s,.12],14),n.ball(l(.048,.008,-.017),[.022,.039,.042],2701639,mt,[0,-s*.11,0],12),n.box(l(.063,.008,-.021),[.006,.03,.005],4485487,Pt,[.35,-s*.11,0],.002),r===1){for(let g=0;g<4;g++){let y=-.047+g*.023;n.ball(l(-.013,-.027,y),[.058,.022,.014],g%2?mn:Yi,mt,[0,0,s*.19],10),n.ball(l(-.052,-.018,y),[.022,.027,.014],mn,mt,lt,9)}n.ball(l(.022,.047,-.03),[.024,.026,.046],lr,mt,[.36,.16*s,0],12),n.ball(l(.023,.059,-.054),[.022,.024,.028],mn,mt,lt,10)}else if(r===2){n.ball(l(0,.016,-.039),[.07,.042,.046],Yi,mt,lt,14);for(let g=0;g<4;g++)n.ball(l((g-1.5)*.026,-.004,-.067),[.014,.043,.028],mn,mt,[.47,0,0],10);n.ball(l(-.048,-.023,-.023),[.025,.021,.043],lr,mt,lt,10)}else{for(let g=0;g<4;g++){let y=.034-g*.021;n.ball(l(-.015,y,-.049),[.052,.013,.023],mn,mt,[0,.31*s,0],10),n.ball(l(-.044,y,-.032),[.017,.013,.028],Yi,mt,[0,.58*s,0],10)}n.ball(l(-.037,.031,.008),[.022,.021,.051],lr,mt,[.36,-.44*s,0],12)}}function b_(n){n.rod([-.33,0,0],[.33,0,0],.018,Er,vt,16);for(let e of[-1,1])n.rod([.225*e,0,0],[.351*e,0,0],.027,mn,mt,14),n.box([.194*e,.001,.004],[.067,.071,.072],Yi,Pt,lt,.014),n.box([.191*e,.007,.04],[.027,.019,.009],e===1?Cm:wn,Pt,lt,.005),n.line([[.187*e,.028,-.016],[.267*e,.129,-.049],[.327*e,.137,-.072]],.008,bi,vt,12),n.ball([.344*e,.14,-.073],[.082,.053,.023],mn,mt,[.01,-e*.18,e*.14],16),n.ball([.344*e,.14,-.067],[.073,.047,.025],7245982,ps,[.01,-e*.18,e*.14],16),n.rod([.173*e,.021,-.031],[.325*e,.023,-.078],.009,Er,vt,12),fs(n,[e*.285,.013,.035],[e*.463,-.31,.41],e,2);n.cyl([0,-.099,-.008],.045,.17,lr,Pt),n.box([0,.019,0],[.306,.183,.111],2319197,Pt,[-.37,0,0],.042),n.box([0,.021,.014],[.283,.164,.11],mn,mt,[-.37,0,0],.037),n.box([0,.041,.071],[.235,.129,.011],795700,ps,[-.37,0,0],.005),n.box([-.075,.069,.072],[.024,.024,.004],wn,Zn,[-.37,0,.785]);for(let e=0;e<6;e++)n.box([.034+e*.011,.067,.073],[.008,.018,.003],wn,Zn,[-.37,0,0]);for(let e=0;e<15;e++)n.box([-.084+.012*e,.011,.092],[.008,.017,.003],e<12?6650761:11826518,Zi,[-.37,0,0])}function M_(n,e){switch(e){case 1:fs(n,[.038,-.064,.041],[.153,-.324,.29]);break;case 2:fs(n,[-.044,-.058,-.201],[-.361,-.385,.16],-1,1),fs(n,[.049,-.094,.111],[.228,-.304,.426]);break;case 3:fs(n,[.042,-.057,.052],[.224,-.301,.355]),fs(n,[-.035,-.088,.022],[-.24,-.36,.223],-1);break;case 4:fs(n,[.109,-.029,.021],[.222,-.253,.27]),fs(n,[-.111,-.043,.019],[-.254,-.27,.29],-1);break;case 5:fs(n,[.071,-.037,.009],[.232,-.321,.229]);break}}var Am=[null,[.228,-.152,-.429,.107,-.198,-.063,.118,-.124,-.388,.11,-.07,-.035],[.23,-.136,-.44,.048,-.079,-.009,0,-.081,-.4,.002,0,0],[.217,-.153,-.446,.132,.101,-.097,0,-.056,-.421,.002,0,0],[.214,-.167,-.416,.121,-.198,-.03,0,-.116,-.296,.065,0,0],[.177,-.144,-.358,.094,-.109,-.049,.017,-.104,-.158,.84,.04,.03],[0,-.293,-.622,.092,0,0,0,-.293,-.622,.092,0,0]];function Em(n,e){let t=[[0,1,1],[1,.5,0],[1,-.5,0],[0,-1,1],[-1,-.5,0],[-1,.5,0],[0,0,1]],i=[63,6,91,79,102,109,125,7,127,111][e];t.forEach(([r,s,o],a)=>{n.box([.01*r,.018*s,0],[o?.017:.004,o?.004:.013,.001],i&1<<a?12910573:1124147,i&1<<a?Zn:mt)})}function S_(n){let e=ch(n===6?"仪表":Dm[n]);if(n===6){Di(e,Ar("驾驶",b_,!0));let t=Di(e,Ar("速度",s=>{for(let o=0;o<15;o++)s.box([.006+o*.012,0,0],[.009,.017,.003],o<12?wn:Cm,Zn,[-.37,0,0])},!0),-.09,.011,.094);e.userData.bars=t;let i=Array.from({length:10},(s,o)=>ud("速度码 "+o,a=>Em(a,o))),r=[-.028,.004].map(s=>Di(e,Ar("速度码 0",o=>Em(o,0),!0),s,.063,.079));r.forEach(s=>s.rotation.x=-.37),e.userData.kph=s=>{r[0].geometry=i[Math.floor(s*.1)],r[1].geometry=i[s%10]}}else if(Di(e,Um(n,!0)),Di(e,Ar("手套 "+n,t=>M_(t,n),!0)),n===1){let t=Di(e,Ar("周波",r=>r.rod([0,0,0],[0,.032,0],.0014,wn,oh,7,.5),!0),-.012,.031,.08),i=Di(e,Ar("回声",r=>r.cyl([0,0,0],.003,.002,16508060,oh,zn,9),!0),-.027,.021,.085);e.userData.pin=t,e.userData.stub=i}return e}function Nm(){let n=ch("近景 · 双手"),e={},t=-1,i=null,r=1,s=0;return n.userData.shotPose=(o,a)=>i&&km(i,t,o,a,n.parent),n.userData.animate=({time:o=0,dt:a=0,speed:c=0,turn:l=0,ride:h=!1,run:u=!1,item:p=0,kick:f=0,aim:g=0,reload:y=0,jump:d=!1,fov:m=66}={})=>{ah.value=Math.pow(Math.tan(ar(m,24,120)*qs/360)/Math.tan(qs*66/360),.78);let S=h?6:Am[p]?+p:0;if(t!==S&&(r=t<0||h||f>0?1:0,i&&(i.visible=!1),t=S,i=S?e[S]||=Di(n,S_(S)):null,i&&(i.visible=!0)),!i)return;r=f>0?1:Math.min(1,r+Math.min(.08,a)*6.5);let w=Am[S],x=h?0:ar(g,0,1),M=ar(f,0,1),v=S===2||S===3?M*(S===3?1.05:.8)*(1-x*.42):0,E=sn(qs*ar(y,0,1)),R=(1-x*.92)*(h?.13:1),b=ar(Math.abs(c)*.39,0,1)*R,_=u&&!h?(1-x)*b:0,A=(1-r)**2;s=(s+Math.min(.08,a)*Math.min(13.7,Math.abs(c)*5.32))%Ys;let N=sn(s)*b*.011+sn(o*1.96)*R*.0025,B=Dn(2*s)*b*.008+sn(o*2.7)*R*.0025;i.position.set(Ra(w[0],w[6],x)+N-.066*E+.034*A,Ra(w[1],w[7],x)+B-.21*A-.043*_-.075*E+.009*v-(d?.014:0),Ra(w[2],w[8],x)+.044*v-.039*E-.032*A),i.rotation.set(Ra(w[3],w[9],x)+.127*v-.32*A+.28*E-.09*_+.004*R*sn(2.7*o),Ra(w[4],w[10],x)+.17*_+.36*E+(h?-.11*l:0)+.012*v*sn(o*38),Ra(w[5],w[11],x)+.014*b*sn(s)-.15*A-.12*_-.64*E+(h?l*.16:0)-.034*v,"YXZ"),S===6&&(i.userData.kph(ar(Math.round(Math.abs(c)*3.6),0,99)),i.userData.bars.geometry.setDrawRange(0,36*ar(Math.round(Math.abs(c)*15/11),0,15))),S===1&&(i.userData.pin.rotation.set(-.11,0,-o*3.1,"XYZ"),i.userData.stub.scale.setScalar(1+.3*sn(o*5)+M*.4))},n}var Do=Math.sin,Uo=Math.cos,w_=Math.PI,vn=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),T_=["陈同学","小宇","杜学姐","周同学","阿梧","叶子","蒋学长","林老师","小齐","白同学","阿祺","姚同学","夏学姐","顾同学","季同学","彭同学","邵同学","罗同学"];function Fm(n){let e=new Dt;n.add(e);let t=Array.from({length:5},(u,p)=>{let f=Ol(p);return e.add(f),{mesh:f,x:0,y:0,z:0,yaw:0,active:!1,owner:null}}),i=(u,p,f)=>u.id==="xiaoxiang"&&p>=202.58&&p<=219.1&&f<-26.65&&f>-59.98,r=Array.from({length:18},(u,p)=>{let f=Or(p+1);return e.add(f),{mesh:f,key:p,name:T_[p],active:!1}}),s=null;function o(u,p,f,g){let y=u.key<4,d=u.key===0||u.key===4,m=p.id==="yuelu"&&p.nearest?.name==="南校门",S=p.yaw+(m&&d?u.key===0?.66:-.78:(Math.random()>.5?1:-1)*(.45+Math.random()*3.8)),w=g?27+Math.random()*14:m&&d?u.key===4?2.85:5.6:d?6.5+Math.random()*12:9+Math.random()*32,x=f.near(p.x-Do(S)*w,p.z-Uo(S)*w,.35,6);if(x&&y&&i(p,x[0],x[1])&&(x=f.near(196-u.key*1.8,x[1],.35,5)),u.active=!!x,!x)return;let[M,v,E]=x,R=u.key===0?p.yaw+Math.PI:Math.random()*2*w_;Object.assign(u,{x:M,y:E,z:v,yaw:R,angle:R,bike:y&&!u.lost?t[u.key+1]:null,wait:u.key===0?3.5:u.key===4?5:Math.random()*2,next:2+Math.random()*6,vel:0,chat:!1,sit:!1}),u.bike&&Object.assign(u.bike,{owner:u,active:!0,x:M,y:E,z:v,yaw:R})}function a(u,p){s=null,t.forEach(f=>{f.active=!1,f.owner=null,f.mesh.visible=!1});for(let f of r)f.lost=!1,o(f,u,p,!1);if(u.id==="xiaoxiang"&&u.nearest?.name==="体育场")for(let f of r)f.bike&&(f.bike.active=!1,f.bike.owner=null,f.bike=null,f.lost=!0)}function c(u,p,f){if(!f){f=t[0];let y=p.near(u.x,u.z,.34,3);if(!y)return;Object.assign(f,{active:!0,x:y[0],z:y[1],y:y[2],yaw:u.yaw})}let g=f.owner;if(g){g.bike=null,g.lost=!0,g.wait=4,g.angle=u.yaw,g.yaw=u.yaw,g.vel=0;let y=p.near(f.x+1.2*Uo(f.yaw),f.z-1.2*Do(f.yaw),.28,3);y&&(g.x=y[0],g.z=y[1],g.y=y[2]),f.owner=null}return g&&(f.yaw=u.yaw),Object.assign(u,{x:f.x,z:f.z,y:f.y,yaw:f.yaw,ride:!0,vehicle:f,drive:f.yaw,speed:0,velocity:0,item:0}),g}function l(u,p){let f=u.vehicle;if(!f)return;Object.assign(f,{x:u.x,z:u.z,y:u.y,yaw:u.drive});let g=p.near(f.x+1.18*Uo(f.yaw),f.z-1.18*Do(f.yaw),.35,4);g&&([u.x,u.z,u.y]=g),Object.assign(u,{vehicle:null,ride:!1,speed:0,velocity:0})}function h(u,p,f,g,y){s=y;for(let d of r){let m=d.key;if(s){let _=s.people[m];if(d.mesh.visible=!!_,!_)continue;d.mesh.position.set(_.x,0,_.z),d.mesh.rotation.y=_.yaw,d.mesh.userData.animate({time:f+m,dt:p,sit:_.sit,chat:m===0||u.talk===d});continue}if((!d.active||vn(u,d)>62)&&o(d,u,g,!0),d.mesh.visible=d.active,!d.active)continue;let S=!!d.bike;d.wait-=p,d.next-=p,d.next<0&&(d.angle+=Math.random()*3.3-1.65,d.next=3+Math.random()*6,!S&&Math.random()<.36&&(d.wait=2+Math.random()*5)),vn(u,d)<(S?2.1:1.48)&&d.wait<0&&(d.wait=.45,d.angle=Math.atan2(u.x-d.x,u.z-d.z)),u.talk===d&&(d.yaw=d.angle=Math.atan2(d.x-u.x,d.z-u.z)),d.yaw+=Math.atan2(Do(d.angle-d.yaw),Uo(d.angle-d.yaw))*Math.min(1,p*5);let x=d.wait>0||u.talk===d?0:S?3.65+m*.31:u.id==="xiaoxiang"&&u.nearest?.name==="体育场"?2.86:m%3===0?1.59:1.07;d.vel+=(x-d.vel)*Math.min(1,p*8);let M=d.x-Do(d.yaw)*d.vel*p,v=d.z-Uo(d.yaw)*d.vel*p,E=g.ground(M,v),R=g.ground(M-Do(d.yaw)*.46,v-Uo(d.yaw)*.46);!(S&&i(u,M-Do(d.yaw)*.9,v-Uo(d.yaw)*.9))&&Math.abs(d.y-E)<.43&&Math.abs(d.y-R)<.54?(d.x=M,d.z=v,d.y=E):d.wait<0&&(d.angle=d.yaw+2.61+Math.random()*.86,d.wait=.52,d.vel=0),S&&Object.assign(d.bike,{x:d.x,y:d.y,z:d.z,yaw:d.yaw}),d.mesh.position.set(d.x,d.y,d.z),d.mesh.rotation.y=d.yaw,d.mesh.userData.animate({time:f+m*.58,dt:p,ride:S,speed:d.vel,chat:u.talk===d||d.lost&&d.wait>0})}for(let d of t){let m=d===u.vehicle;m&&Object.assign(d,{x:u.x,z:u.z,y:u.y,yaw:u.drive}),d.mesh.visible=!s&&d.active&&(!m||!u.first),d.mesh.visible&&(d.mesh.position.set(d.x,d.y,d.z),d.mesh.rotation.y=d.yaw,d.mesh.userData.animate({time:f,dt:p,speed:m?u.velocity:d.owner?.vel||0,turn:m?u.turn:0}))}}return{list:r,bikes:t,update:h,reset:a,mount:c,stop:l,group:e}}var li=()=>new q,Om=Math.random,Vn=(n,e)=>n+(e-n)*Om(),Bm={stone:[14797998,16761966],concrete:[13288885,16764034],asphalt:[10063746,16757861],brick:[13011035,16165493],soil:[10716773,14068341],wood:[12092756,16767889],metal:[11385020,16757579],glass:[12118783,15138815],ceramic:[16248031,16762495],water:[12709375,15204351],grass:[8689236,13092728],plant:[4752982,11719282],plastic:[13484984,16444605],fabric:[11246469,14737357],paper:[14735549,16774111],light:[16185037,16777164],rubber:[7435644,11250864],paint:[14474186,16772272],target:[10944485,16764520]},hd=new Map,A_=n=>(hd.has(n)||hd.set(n,new ot(n)),hd.get(n)),E_=`
attribute vec4 shade;
attribute vec2 detail;
varying vec4 rgba;
varying vec2 coord;
varying vec2 info;
void main(){
 rgba=shade; coord=uv; info=detail;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 if(detail.x>3.5&&detail.x<4.5) gl_Position.z=mix(-gl_Position.w,gl_Position.z,.088);
}`,C_=`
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
}`;function R_(n){let t=new Wt,i=[],r=[];function s(g,y){let d=new ln(new Float32Array(1360*y),y).setUsage(ga);return t.setAttribute(g,d),d}let o=s("position",3),a=s("shade",4),c=s("detail",2);for(let g=0;g<340*4;g+=4)i.push(g,g+1,g+2,g,g+2,g+3),r.push(-1,-1,1,-1,1,1,-1,1);t.setIndex(i),t.setAttribute("uv",new St(r,2));let l=new gi({vertexShader:E_,fragmentShader:C_,side:Sn,transparent:!0,depthWrite:!1,toneMapped:!1});l.forceSinglePass=!0;let h=new st(t,l);h.name="短时光效 · 尘、火光、波纹",h.frustumCulled=!1,h.renderOrder=43,h.visible=!1,n.add(h);let u=0;function p(g,y,d,m,S,w,x,M,v=0){if(u>=340||x<.006)return;let E=A_(w);for(let R=0;R<4;R++){let b=u*4+R,_=R===0||R===3?-m:m,A=R<2?-S:S;o.setXYZ(b,g.x+_*y.x+A*d.x,g.y+_*y.y+A*d.y,g.z+_*y.z+A*d.z),a.setXYZW(b,E.r,E.g,E.b,x),c.setXY(b,M,v)}u++}function f(g){if(h.visible=u>0&&g,h.visible){t.setDrawRange(0,u*6);for(let y of[o,a,c])y.clearUpdateRanges(),y.addUpdateRange(0,u*4*y.itemSize),y.needsUpdate=!0}u=0}return{add:p,submit:f}}function zm(n,{scene:e,camera:t,hands:i,hero:r}){if(!e||!t)return{emit(){},frame(){},clear(){}};let s=R_(e),o=new Xi(16757603,0,3.2,1.5);o.name="训练器 · 暖色脉冲",e.add(o);let a=new Xt({color:15445589,emissive:5255945,metalness:.41,roughness:.3}),c=new hl([[0,-.0205],[.0079,-.0205],[.0081,-.0192],[.0066,-.0187],[.0066,-.0175],[.0078,-.0167],[.0073,.0125],[.0058,.0159],[.0058,.0205],[.0048,.0205],[.0048,.0125],[0,.01]].map(([le,j])=>new pt(le,j)),12),l=new Sr(c,a,16);l.name="回收壳",l.count=0,l.frustumCulled=!1,l.instanceMatrix.setUsage(ga),e.add(l);let h=Array.from({length:260},()=>({pos:li(),vel:li(),dir:li(),age:1,life:0})),u=li().set(0,1,0),p=li(),f=li(),g=li(),y=li(),d=li(),m=li(),S=li(),w=li(),x=li(),M=li(),v=li(),E=li(),R=new un,b=0,_,A=1,N=0,B=0,z=!1,G=li(),T=!1;function U(le,j,ce,se,W,de=0){let F=h[b++%h.length];return F.pos.copy(j),F.dir.copy(u),F.vel.set(0,0,0),Object.assign(F,{kind:le,age:0,life:se,size:W,color:ce,gravity:de,turn:Vn(-9,9),alpha:1,floor:n.y+.012,bounced:!1}),F}function D(le){let j=le.type||"concrete",[ce,se]=Bm[j]||Bm.concrete,W=j==="water",de=/plant|grass|fabric|paper|soil|rubber/.test(j),F=/metal|glass|light|ceramic|target/.test(j);le.normal?.isVector3?S.copy(le.normal).normalize():S.copy(g).negate(),S.dot(g)>0&&S.negate(),W&&S.copy(u);let Ke=pn.clamp((le.distance||1)*.038+.73,.47,2.8);m.copy(le.point).addScaledVector(S,.018*Ke);let ke=n.quality==="流畅"||n.quality===0?8:F?21:14;for(let Te=0;Te<ke;Te++){let ye=U(!de&&(F||Te<4)?3:0,m,Te%3===0?ce:se,Vn(.15,.41),Vn(.014,.039)*Ke,W?10:6.5);ye.vel.set(Vn(-1,1),Vn(-1,1),Vn(-1,1)).normalize(),ye.vel.addScaledVector(S,Math.abs(S.dot(ye.vel))*1.25+.33).multiplyScalar(Vn(.54,F?3.68:2.26)*Ke),W&&(ye.vel.y=Vn(.74,2.79)),ye.alpha=de?.84:1}for(let Te=0;Te<(W?2:4);Te++){let ye=U(1,m,ce,Vn(.28,.68),Vn(.14,.28)*Ke);ye.vel.copy(S).multiplyScalar(Vn(.25,.73)),ye.vel.y+=.23,ye.vel.x+=Vn(-.26,.26),ye.alpha=F?.22:.4}let Y=U(2,m,W?se:ce,W?.68:.21,Ke*(W?.57:.196));Y.dir.copy(S),Y.alpha=W?.77:.54}function $(le,j){_={n:le,hit:j?.point?.isVector3&&Number.isFinite(j.point.x)?{type:j.type,point:j.point.clone(),normal:j.normal?.clone?.(),distance:j.distance}:null}}function Q(){(z?i:r)?.userData.shotPose?.(y,d)||(y.copy(t.position).addScaledVector(g,.7).addScaledVector(f,-.13).addScaledVector(p,.19),d.copy(y).addScaledVector(g,-.24))}function be(){let{n:le,hit:j}=_;_=null,B=le,A=0,z=!!n.first,N=Om()*6,Q(),T=!!j,j&&(G.copy(j.point),D(j));for(let se=0;se<3;se++){let W=U(1,y,12961732,Vn(.22,.48),Vn(.074,.12));W.vel.copy(g).multiplyScalar(Vn(.26,.75)).addScaledVector(p,Vn(-.13,.18)),W.vel.y+=Vn(.17,.54),W.alpha=.19}let ce=U(5,d,16777215,1.01,1,8.9);ce.vel.copy(p).multiplyScalar(Vn(.73,1.21)).addScaledVector(g,Vn(.44,.84)),ce.vel.y+=Vn(1.04,1.49)}function ue(){for(let le of h)le.life=0;_=null,A=1,o.intensity=0,l.count=0,s.submit(!1)}function ee(le,j=!1){t.getWorldDirection(g),p.setFromMatrixColumn(t.matrixWorld,0),f.setFromMatrixColumn(t.matrixWorld,1),_&&be(),l.count=0;for(let ce=0;ce<h.length;ce++){let se=h[(b+ce)%h.length];if(se.age>=se.life)continue;let W=se.age/se.life,de=1-W,F=se.alpha*de*de,Ke=se.size;if(se.kind===5){if(l.count<16){R.position.copy(se.pos),R.scale.setScalar(Math.min(1,de*4));let ke=se.bounced?Math.PI/2:se.age*17+se.turn;R.rotation.set(se.bounced?0:se.age*23,se.turn+se.age*8,ke),R.updateMatrix(),l.setMatrixAt(l.count++,R.matrix)}}else se.kind===3?(v.copy(se.vel).normalize(),E.crossVectors(v,g).normalize(),s.add(se.pos,v,E,Ke*3,Ke*.38,se.color,de,3)):se.kind===2?(x.crossVectors(se.dir,Math.abs(se.dir.y)>.89?p:u).normalize(),M.crossVectors(se.dir,x).normalize(),Ke*=.18+W,s.add(se.pos,x,M,Ke,Ke,se.color,F,2)):(Ke*=se.kind===1?.25+1.48*W:1-.5*W,s.add(se.pos,p,f,Ke,Ke,se.color,F,se.kind,se.turn+W*1.8));se.vel.y-=le*se.gravity,se.pos.addScaledVector(se.vel,le),se.age+=le,se.kind===5&&se.pos.y<se.floor&&(se.pos.y=se.floor,se.vel.multiplyScalar(.54),se.vel.y=se.bounced?0:-se.vel.y*.46,se.bounced=!0)}if(l.count&&(l.instanceMatrix.needsUpdate=!0),l.visible=!j&&l.count>0,o.intensity=0,A<.094&&z===!!n.first&&B===n.item&&!j){Q();let ce=1-A/.094,se=ce*ce,W=(B===2?.166:.103)*(.86+.07*Math.sin(N))*(1-.35*n.aim);if(o.position.copy(y).addScaledVector(g,.106).addScaledVector(f,.048),o.intensity=se*(n.room?.64:.86),T&&A<.064&&G.distanceToSquared(y)>.58){v.subVectors(G,y);let de=Math.min(v.length(),32);v.normalize(),E.subVectors(t.position,y).cross(v).normalize(),w.copy(y).addScaledVector(v,de*.5),s.add(w,v,E,de*.5,.0075,16767113,.54*se,3)}s.add(y,p,f,W,W,16762483,Math.min(1,ce*1.2),z?4:5,N+A*22)}A+=le,s.submit(!j)}return{emit:$,frame:ee,clear:ue}}var ms={art:"模型工作室",math:"数学建模工坊",physics:"光学实验室",study:"自习室",studio:"音乐排练室",gallery:"影像展厅",class:"多媒体教室",library:"阅览室",cafe:"麓隅咖啡",range:"运动靶场"},I_=[["光影与建筑","当太阳贴近山脊，墙面的小起伏会拖出很长的影子。傍晚回到南校门，让石柱遮住半个太阳，试试低机位。"],["列车与风","列车提速后，空气阻力在总阻力中往往更显著。若空气密度、阻力系数与迎风面积不变，阻力与速度的平方成正比。"],["半月湖散记","在半月湖边停下来听一听。水面收住了风，荷风亭的红柱在倒影里接成了两排。沿着曲桥走，几步就换了一个画框。"],["夜航手记","夜幕降临时，桥面最先藏进蓝色。等到图书馆的第一扇窗亮起，岸线就有了另一条轮廓。"]],P_={yuelu:"去和平楼看看吧，刚过蓝调时刻，入口的三扇拱窗很漂亮。",xiaoxiang:"从 D 座走到情人坡，沿红色步道就能找到临水栈道和亭子。",lunan:"在半月湖边顺着红栏杆找荷风亭。雪天过桥时不妨放慢一点。",tianxin:"从铁路园看蒸汽机车，再去世纪楼下，抬头看楼顶的线条。",xinglin:"从文化长廊到福庆楼，我最喜欢雨夜里灯光映在水上的那一段。",kaifu:"沿湘雅路到老校门，走进林荫道，记得回头看看红砖和树影。"},uh=n=>n===2||n===3;function Vm(n,e){let{open:t,toast:i,play:r,save:s,travel:o,enter:a,leave:c,seat:l,stop:h,ride:u,still:p}=e,f=(ee,le=()=>{})=>({label:ee,run:le}),g=0,y=0,d=0,m=0,S=zm(n,e),w=[0,0,30,12],x=[0,0,120,72];function M(ee,le){n.coins=Math.min(99999,n.coins+ee),s(),r("scan"),i(le+"　+"+ee+" 校园币")}function v(ee,le,j){n.flags[ee]?i(j):(n.flags[ee]=!0,M(le,j))}function E(ee){if(n.quest&&n.quest.kind===ee)return n.quest=null,M(24,"委托完成"),!0}function R(ee){if(!ee||vn(n,ee)>25)return i("靠近地标 25 米以内再扫描");if(ee.collected){i("已收录 · "+ee.name),r("hit");return}ee.collected=!0,n.stamps++,M(8,"已盖章　"+ee.name+"　"+n.stamps+" / "+n.total),n.stamps===n.total&&M(188,"六校区全收集 · 校园行者"),E("scan")}function b(){r("bell"),t("高速列车与空气动力学",`同样的迎风面积、空气密度和阻力系数下，空气阻力和速度的平方成正比。

一列车的速度从 250 km/h 提到 300 km/h，空气阻力大约增加多少？`,[f("增加 20%",()=>t("再算一次","先求速度的比值，再把比值平方。",[f("重新作答",b)])),f("增加 44%",()=>{v("lesson"+n.id,26,"课堂测验通过"),E("lesson"),t("回答正确",`300 ÷ 250 = 1.2，平方后是 1.44。原来的 100% 之外多出 44%。

你已修完这节课。`,[f("下课")])}),f("增加 80%",()=>t("提示","如果速度翻倍，阻力会变为四倍。这次的速度比为 1.2。",[f("重新作答",b)]))])}function _(){t("麓隅咖啡",`欢迎光临。带上饮品后，按 5 拿出，单击左键品尝。喝完可获得 90 秒奔跑加速。

余额　`+n.coins+" 校园币",[["冰拿铁",12],["美式",9],["抹茶",15]].map(([ee,le])=>f(ee+"  ·  "+le,()=>{if(n.coins<le)return i("余额不足。扫描新地标或听课可以赚取校园币");n.coins-=le,n.drinks.push(ee),n.item=5,r("bell"),s(),i(ee+" 已取餐　·　左键品尝"),E("buy")})))}function A(){t("馆藏书架","挑一本书带走。阅读笔记会保留在本机，每本初读可获得 10 校园币。",I_.map(([ee,le],j)=>f("《"+ee+"》"+(n.flags["book"+j]?"　已读":""),()=>t(ee,le,[f("记入阅读笔记",()=>{v("book"+j,10,"已读 · "+ee),E("read")})]))))}function N(ee){let le=[["lesson","去教室完成一次测验"],["read","去图书馆写一条阅读笔记"],["scan","用扫描仪收集一枚新地标印章"],["buy","在麓隅咖啡买杯饮品"],["range","完成一轮靶场挑战并至少命中一次"]][ee.key%5],j=n.stamps===n.total&&le[0]==="scan"?["lesson","去教室参加测验"]:le;n.talk=ee;let ce=n.quest?"委托进行中　"+n.quest.text:"帮个忙吧　"+j[1]+"，奖励 24 校园币。";t(ee.name,(ee.lost?"刚才那辆车是我的！横穿校园，别忘了减速。":P_[n.id])+`

`+ce,[f(n.quest?"放弃委托":"接受委托",()=>{n.quest=n.quest?null:{kind:j[0],text:j[1]},s(),i(n.quest?"已接受 · "+j[1]:"委托已取消")}),f("校园小贴士",()=>t("路过的建议",`按 M 找到各校区地标。点传送快速到达，或选导航沿路探索。

运动场可以体验室内靶场，图书馆和教室也有互动。按 G 可以随时叫车。`,[f("谢谢")])),f("再见")])}function B(ee){if(n.ride)return i("请先按 E 下车");if(ee===5&&!n.drinks.length)return i("去咖啡店买一杯饮品吧");n.item=ee,d=0,n.aim=0,n.kick=0,r("switch"),uh(ee)&&n.room!=="range"&&i((ee===2?"按住左键连发":"单击左键点射")+"　·　右键瞄准　·　R 换弹　·　无伤特效"),ee===1&&i("对附近地标按左键收集印章"),ee===4&&i("滚轮变焦　·　左键按快门")}function z(){n.round||(n.item=2,w[2]=30,w[3]=12,x[2]=120,x[3]=72,d=0,n.round={t:30,score:0,hits:0,shots:0,streak:0},r("bell"),i("30 秒挑战　·　击中移动靶，越靠近靶心分数越高"))}function G(){let ee=n.round;n.round=null,n.challenge="";let le=Math.max(n.best,ee.score);n.best=le,s(),ee.hits&&(M(Math.min(46,Math.ceil(ee.score/7)),"挑战结算"),E("range")),t("运动靶场　/　"+ee.score+" 分","命中 "+ee.hits+" 次　·　命中率 "+Math.round(100*ee.hits/Math.max(1,ee.shots))+"%　·　个人最佳 "+le+" 分",[f("再来一轮",z),f("结束训练")])}function T(){if(!(!uh(n.item)||d)&&w[n.item]!==(n.item===2?30:12)){if(x[n.item]<=0){if(n.round){m||(m=1.55,i("弹匣已用完，可切换另一把训练器材"));return}x[n.item]=n.item===2?120:72}d=1.22,r("reload")}}let U=new rs;function D(ee=!1){if(n.ride){ee||r("bell");return}let le=n.item;if(ee&&le!==2||g>0||d>0)return;if(!le){!ee&&!n.lap&&e.interact();return}if(le===1){!n.room&&vn(n,n.nearest)<=25?R(n.nearest):n.scan?i(n.scan.label+"　·　"+n.scan.distance.toFixed(2)+" m"):i("对准表面读取材质"),n.kick=1;return}if(le===4){p(),r("snap");return}if(le===5){if(n.drinks.length&&y<=0){let W=n.drinks.shift();y=1.13,n.boost=90,r("drink"),s(),i("喝下"+W+"　·　奔跑加速 90 秒")}return}if(!uh(le))return;if(w[le]<1){T();return}g=le===2?.128:.214,w[le]--,n.kick=1,n.ammo=w[le],n.reserve=x[le];let j=n.room==="range"&&n.z>=7.7,ce=null;j&&(n.round&&n.round.shots++,U.setFromCamera({x:0,y:0},e.camera),ce=U.intersectObjects(e.inside().targets,!1)[0]);let se=ce?{point:ce.point,normal:U.ray.direction.clone().negate(),distance:ce.distance,type:"target"}:e.trace?.();if(S.emit(le,se),r("shot",{pistol:le===3,inside:!!n.room,material:se?.type,distance:se?.distance}),!!j)if(ce){let W=ce.object,de=W.userData;de.hit(),r("hit");let F=W.getWorldPosition(new q),Ke=Math.max(1,10-Math.floor(10*F.distanceTo(ce.point)/(de.radius||.72)));n.round?(n.round.hits++,n.round.score+=Ke+Math.min(4,Math.floor(n.round.streak++/3))):i("第 "+de.lane+" 靶　·　"+Ke+" 环")}else n.round&&(n.round.streak=0)}function $(ee){if(ee.run){ee.run();return}switch(ee.kind){case"exit":c();break;case"lesson":b();break;case"sit":l(ee.seat);break;case"read":A();break;case"buy":_();break;case"shoot":z();break}}function Q(){if(n.seated){l(null);return}if(n.ride){h();return}let ee=n.target;if(!ee){i("靠近同学、车辆或地图地标后互动");return}switch(ee.kind){case"special":ee.p.run();break;case"walk":R(ee.p);break;case"building":a(ee.p);break;case"person":N(ee.p);break;case"bike":u(ee.p);break;default:$(ee.p)}}function be(ee){if(g=Math.max(0,g-ee),n.kick=Math.max(0,n.kick-ee*7.8),m=Math.max(0,m-ee),n.boost=Math.max(0,n.boost-ee),y>0&&(y-=ee,y<=0&&n.item===5&&!n.drinks.length&&(n.item=0)),n.drinking=y>0?Math.sin(Math.PI*y/1.13):0,d>0&&(d=Math.max(0,d-ee),!d&&uh(n.item))){let le=n.item,j=Math.min(x[le],(le===2?30:12)-w[le]);w[le]+=j,x[le]-=j}if(n.reload=d/1.22,n.ammo=w[n.item]||0,n.reserve=x[n.item]||0,n.round){let le=n.round;le.t=Math.max(0,le.t-ee),n.challenge=Math.ceil(le.t)+"s　"+le.score+" 分　·　"+le.hits+" 中",le.t<=0&&G()}else n.challenge=n.room==="range"?"自由练习　·　最佳 "+n.best+" 分":""}function ue(){d=g=0,n.kick=n.reload=0,S.clear()}return{use:D,action:Q,choose:B,reload:T,update:be,begin:z,stamp:R,talk:N,spot:$,finish:G,frameFX:S.frame,clearFX:ue}}var xs=Math.PI,Zs=41.37,gs=42.195,Gm=4*gs+xs*2*Zs;function fd(n,e=0){let t=Zs+e,i=n*Gm,r,s,o;return i<=gs?(r=t,s=-i,o=0):(i-=gs)<=xs*Zs?(o=i/Zs,r=t*Math.cos(o),s=-gs-t*Math.sin(o)):(i-=xs*Zs)<=2*gs?(r=-t,s=-gs+i,o=xs):(i-=2*gs)<=xs*Zs?(o=xs+i/Zs,r=t*Math.cos(o),s=gs-t*Math.sin(o)):(r=t,s=gs-(i-xs*Zs),o=2*xs),{x:r-641.92,z:s-398.48,yaw:o}}function Hm(n,e,{play:t,toast:i,save:r,stop:s,ride:o,dialog:a}){let c=document.createElement("canvas");c.width=896,c.height=376;let l=new xi(c);l.colorSpace=Mn;let h=c.getContext("2d"),u=new Dt,p=new gn(17.36,7.25),f=new Ut({map:l,toneMapped:!1});n.add(u),u.visible=!1;for(let b of[-1,1]){let _=new st(p,f);_.position.set(-641.92,15.11,-398.48+103.49*b),_.rotation.y=b<0?0:xs,u.add(_)}let g="";function y(){if(u.visible=e.id==="xiaoxiang"&&!e.room&&Math.hypot(e.x+641.92,e.z+398.48)<255,!u.visible)return;let b=e.lap,_=b?Math.max(0,b.elapsed).toFixed(1)+" s":"C S U",A=b?"CHECKPOINT    "+String(b.count).padStart(2,"0")+"   /   24":"中  南  大  学    ·    校  园  田  径",N=Math.floor(e.hour*60);_+A+N!==g&&(g=_+A+N,h.fillStyle="#0c2027",h.fillRect(0,0,896,376),h.fillStyle="#82f8cf",h.fillRect(39,86,818,4),h.font="bold 35px Arial",h.textAlign="left",h.fillText("ROAM     /     TRACK & FIELD",39,61),h.textAlign="right",h.fillText(String(Math.floor(N/60)).padStart(2,"0")+":"+String(N%60).padStart(2,"0"),854,61),h.textAlign="center",h.fillStyle="#ffc579",h.font="bold 150px Arial",h.fillText(_,448,244),h.font="bold 42px Microsoft YaHei",h.fillStyle="#c5fffb",h.fillText(A,448,329),l.needsUpdate=!0)}let d=new Dt;n.add(d),d.visible=!1;let m=[],S=null;function w(){let b=new rr(2.78,.075,7,56),_=new Ut({color:5304274}),A=new Ut({color:16764006}),N=new Ut({color:6401469,transparent:!0,opacity:.29,depthWrite:!1});for(let B=0;B<24;B++){let z=fd((B+1)/24),G=new st(b,_);G.position.set(z.x,.32,z.z),G.rotation.y=z.yaw,d.add(G),m.push({mesh:G,p:z,a:_,b:A,c:N})}S=Array.from({length:3},(B,z)=>{let G=Or(1+z*3);return d.add(G),G})}function x(){return!e.room&&e.id==="xiaoxiang"&&Math.hypot(e.x+641.92,e.z+398.48)<108}function M(b){e.lap&&!b&&i("已结束计时"),e.lap=null,d.visible=!1,e.challenge=""}function v(b){S||w(),e.ride&&s();let _=fd(0);Object.assign(e,_,{pitch:-.02,y:.17,item:0,jump:0,vy:0,speed:0,velocity:0,nav:null}),b&&o(),e.lap={bike:b,count:0,elapsed:-2.96,tick:0},d.visible=!0}function E(){if(e.lap){M();return}if(!x())return i("先在地图前往潇湘校区 · 体育场");let b=_=>_?_.toFixed(2)+" 秒":"暂无纪录";a("环场计时赛",`沿跑道逆时针穿过 24 道光门。按 J 可中止。赛前会自动对齐起点。

跑步个人最佳　`+b(e.flags.runBest)+`
骑行个人最佳　`+b(e.flags.bikeBest),[{label:"跑步　·　Shift 冲刺",run:()=>v(!1)},{label:"骑行　·　A / D 转弯",run:()=>v(!0)}])}function R(b,_){y();let A=e.lap;if(!A)return;if(A.bike!==e.ride||!x()){M();return}let N=A.elapsed+=b;if(N<0){let G=Math.ceil(-N);A.tick!==G&&(A.tick=G,t("click")),e.challenge="准备　"+G}else A.tick!==0&&(t("bell"),A.tick=0),e.challenge=(A.bike?"骑行":"跑步")+"　"+N.toFixed(2)+" 秒　·　"+A.count+" / 24";S.forEach((G,T)=>{let U=A.bike?5.63-T*.44:5.23+T*.42,D=fd(Math.max(0,N*U/Gm)%1,[-3.08,-1.65,2.75][T]);G.position.set(D.x,.17,D.z),G.rotation.y=D.yaw,G.userData.animate({time:_+T*.31,dt:b,run:N>0,speed:N<0?0:U})});let B=m[A.count].p,z=Math.hypot(e.x-B.x,e.z-B.z);if(N>=0&&z<3.35&&(A.count++,t("hit"),A.count===24)){let G=A.bike?"bikeBest":"runBest",T=!e.flags[G]||N<e.flags[G];T&&(e.flags[G]=N);let U=T?64:32;e.coins+=U,r(),M(!0),e.ride&&s(),t("scan"),a("冲线　·　"+N.toFixed(2)+" 秒",(T?"刷新个人纪录！":"完成一整圈！")+`

穿过全部 24 道光门，获得 `+U+" 校园币。",[{label:"再来一次",run:()=>v(A.bike)},{label:"休息一下",run:()=>{}}]);return}for(let G=0;G<24;G++){let{mesh:T,a:U,b:D,c:$}=m[G];T.visible=G>=A.count&&G<A.count+5,T.material=G===A.count?G===23?D:U:$}}return{ask:E,valid:x,update:R,cancel:M}}var Wm={yuelu:[["采矿楼",42.4,417.6,26.4,98,34],["文法楼",105.7,396.2,34.8,47,30],["物理楼",92.6,349.2,30.7,71,23],["管理楼",83.7,280,31.6,69,33],["甘棠1栋",310.7,383.6,19.1,23,39],["高家坪18栋",330.1,340.1,21.7,25,18],["机械楼",-2.8,285.9,28.2,66,24],["特冶楼",-17.1,232,28.3,103,33],["地信学院",92.6,231.5,28.3,93,58],["冶金馆",29.9,177,24.9,117,36],["化学楼",-80,91.4,28,81,30],["一办",105.6,68.3,24.1,64,23],["力学馆",-76.7,134.7,23.1,80,22],["理学楼",15.9,78.2,28.1,84,30],["升华北楼",-1.6,-54,28.6,81,30],["饮食文化城",-38.4,-322.6,32.5,95,84],["学生3舍",-31.2,-256.8,31,80,37],["学生2舍",-21,-201.3,28.8,81,37],["教工1舍",160.3,-252.7,35.6,70,24],["教工4舍",116.7,-206,30,76,28],["教工2舍",118.1,-178.7,29,80,28],["教工3舍",96.2,-115.3,29,89,36],["三办",169.3,-126.8,24.6,45,21],["计算机楼",178.9,-47.7,24.7,46,22],["生物楼",284.5,23.6,28.2,69,71],["九食堂",305.4,281.7,14.9,37,47],["三一研究院大楼",-301.6,-38.1,32.5,63,85],["米塔尔金属工业研究院",-320.2,25.3,27.2,127,45],["电力科场",-464.7,22.1,11.6,39,18],["新研究生公寓",-97.8,-419.9,43.8,101,32],["学生14舍",-137.7,-470.5,46.6,43,61],["桃花学生公寓A",-250.5,-487.7,45.2,97,34],["桃花学生公寓B",-239.5,-527.3,49.9,80,33],["桃花学生公寓C",-312.2,-517.4,45.6,61,30],["学生13舍",-195,-448.1,42.1,51,34],["学生15舍",-326.9,-213,34.5,61,33],["玉兰餐厅遗址",-371.1,-229.6,16.1,27,24],["学生10舍",-248.7,-237.7,30.2,77,28],["科技楼",134.2,308.5,32.4,29,88],["职工医院",271.4,-157.2,29.9,58,24],["云麓山庄",194.9,-200.6,32.2,59,52],["国际报告厅",-76.9,-25.5,20.1,36,34],["科教北楼",-104,-92.7,30.9,76,33],["科教南楼",-89.7,9.4,32.5,78,51],["宿舍楼",-150.3,459.9,20.6,42,17],["建设新村13栋",-412.5,83.8,23.5,44,18],["胜利1村3栋",386.7,572.6,20.4,30,14],["甘棠9栋",380.9,441.1,20.3,45,20],["学生5舍",-136.7,-372.1,32.2,70,32],["学生4舍",-45.9,-390.2,43.2,69,30],["汽车队",155.8,449.6,6.8,73,64],["学生11舍",-335.7,-256.7,28.8,55,23],["学生6舍",-133.3,-337.8,32.8,76,25],["院落附楼 · 9715",-314.6,-148.3,16.6,51,31],["逸夫楼",-112,-44.2,28.6,46,79],["静宜园 1 栋",199.2,654,23.7,58,22],["静宜园7栋",193.9,625,23.7,57,21],["静宜园2栋",247.6,638.4,21.4,24,23],["静宜园3栋",241.3,601.8,21.4,26,25],["湖南省工程研究中心",-367.6,-12.7,25.6,51,21],["湖南省工程研究中心 · 2",-368,-39.1,25.9,48,22],["湖南省工程研究中心 · 3",-368.9,-63.4,25.9,46,23],["后勤保障部能源管理中心",-454.1,-27.6,22.5,72,33],["静宜园8栋",189.9,596.3,23.7,57,21],["静宜园4栋",235.8,564.4,21.4,26,25],["静宜园9栋",190.3,565.5,23.7,57,21],["静宜园5栋",230.6,525.4,21.4,26,25],["静宜园10栋",188.4,533.7,23.7,53,21],["静宜园11栋",196.8,497.7,25.8,60,20],["静宜园12栋",154.9,492.6,24.2,26,27],["出版社",288.1,148.4,21.5,39,42],["高坪6栋",325.5,129.9,27.9,37,16],["高坪5栋",321.7,103.9,29.2,37,16],["高家坪17栋",366.4,99,33,46,17],["高家坪16栋",381.1,120.3,32.9,54,20],["高家坪15栋",400.9,144.2,32.8,31,17],["高家坪14栋",411.1,169.5,31.9,43,18],["高坪7栋",343.9,155,29.2,70,28],["高坪8栋",365.1,179.4,29.5,35,16],["高家坪20栋",368.4,202.1,29.1,42,17],["高家坪12栋",372.6,226.9,29,42,17],["甘棠2栋",303.9,332.2,19.3,23,39],["高坪10栋",313,208.8,25.2,69,25],["高坪9栋",310.1,185.5,25.1,69,25],["高坪11栋",316.3,236.4,25.3,69,25],["高家坪11栋",361.3,253.6,28.3,72,23],["高家坪10栋",365.9,276.3,28.1,72,23],["高家坪9栋",366.7,301.9,27.5,66,24],["高家坪8栋",379.8,326.2,27.4,54,24],["高家坪7栋",368,361.6,25.6,93,28],["高家坪6栋",372.6,385.7,25,93,26],["高家坪1栋",441,404.1,25.8,79,23],["高家坪2栋",461.2,352.2,29.2,81,29],["高家坪3栋",460.4,327.5,30.6,88,28],["高家坪4栋",462.1,301.3,31.6,96,30],["高家坪5栋",458.9,276.3,32,96,30],["高家坪19栋",442.1,255.6,31.4,69,25],["甘棠8栋",449,377.9,24.2,45,20],["甘棠6栋",429.3,459.6,20.1,27,15],["甘棠7栋",425.7,435.3,21,27,15],["甘棠3栋",464.7,428.9,21.9,36,17],["甘棠4栋",469.6,455.7,20.7,38,18],["甘棠5栋",434.8,483.6,18.7,61,23],["院落附楼 · 1124",-96.1,-268.4,23.2,18,15],["胜利3村3栋",376.8,483.2,18.1,30,15],["胜利3村2栋",382.8,514.5,17.4,39,20],["胜利3村1栋",386,545.2,18.3,39,18],["胜利4村9栋",304.3,469.2,21.8,75,23],["胜利4村10栋",318.9,501.2,18.7,54,19],["胜利1村2栋",389.6,595.2,20.4,30,15],["胜利1村1栋",393.6,616.3,20.1,31,15],["胜利1村4栋",425.7,589.2,20.1,31,15],["幼儿园综合楼",418.8,564.6,8.4,25,15],["胜利1村6栋",457.1,562.4,20.4,41,15],["老年活动中心",48.1,457.8,23.1,47,34],["职工医院 · 2",272.6,-110.9,22.5,44,16],["学生7舍",-263.3,-356.9,27.2,75,28],["学生8舍",-258.6,-310.7,29.6,79,29],["学生9舍",-247.5,-273.5,29.3,68,26],["宏远楼",-142.2,417.7,10.5,17,14],["教学楼",-182.4,389.8,15.5,82,28],["院落附楼 · 1398",-186.6,430.8,8.8,29,12],["院落附楼 · 1399",-198.6,313,19.1,91,26],["建设新村11栋",-155,160.4,26.6,54,22],["建设新村1栋",-185.6,86.9,30.8,43,19],["建设新村6栋",-182.2,115,29.6,43,19],["建设新村2栋",-262.1,96.8,30.6,43,19],["建设新村7栋",-259.3,125.1,28.9,42,18],["建设新村3栋",-311.5,104.4,29.3,42,17],["建设新村4栋",-361.4,109.7,26.7,42,18],["建设新村5栋",-404.9,115.1,23.1,32,19],["建设新村8栋",-308.8,132.2,26,42,16],["建设新村9栋",-358.8,138.8,26.1,42,19],["建设新村10栋",-217.2,151.1,27.7,56,21],["建设新村12栋",-360.2,168.5,26,32,19],["建设新村14栋",-313.4,164.9,27.3,46,15],["建设新村15栋",-267.9,159.1,27.2,32,15],["桃花村4栋",-615.9,117.7,20.1,57,18],["桃花村3栋",-619.1,146.3,19.7,57,17],["桃花村2栋",-630,175.4,19.3,38,16],["桃花村1栋",-632,202.9,19.6,44,20],["桃花村6栋",-562.6,195.5,20.8,83,26],["桃花村7栋",-561.9,167.5,20,75,22],["桃花村8栋",-555.3,140.1,20.4,58,19],["桃花村9栋",-553.6,110.8,20.8,45,18],["研究生公寓北楼",-197.3,-394.2,37.2,49,38],["研究生公寓南楼",-197.7,-365.4,37.2,39,23],["学生12舍北",-322.9,-305.3,30.8,33,26],["学生12舍南",-339.5,-282.5,30.8,38,24],["商业街",15.3,-305.3,26.5,19,127],["商业街 · 2",30.5,-286.1,29.4,12,30],["中南MALL",-90.6,-225.4,25.5,25,74],["能源楼",-31.2,423.2,23,50,34],["院落附楼 · 3169",-42.5,451,14.6,25,12],["院落附楼 · 3179",-513.4,185.1,9.8,11,22],["院落附楼 · 3180",-498.4,146.8,15,20,31],["院落附楼 · 3181",-465.2,120.7,7.5,32,19],["资源循环研究院",-188.3,236.6,20.9,47,20],["和平村1栋",221.4,-86.5,31.9,30,14],["和平村2栋",212.8,-141.5,34.5,30,14],["院落附楼 · 2039",305.8,-103.8,18.6,19,35],["院落附楼 · 2040",305.5,-132,18.6,11,23],["院落附楼 · 2041",301.3,-63.4,26.1,30,36],["院落附楼 · 2042",294.1,-82.8,16.4,13,12],["院落附楼 · 2043",275.7,-207.7,34.7,39,53],["院落附楼 · 5502",-437.4,9,19,57,30],["院落附楼 · 5503",-354.6,-191.4,23.5,117,60],["院落附楼 · 5504",-387.1,-212,18.4,22,13],["院落附楼 · 5505",-304.7,-118.6,25.4,56,44],["院落附楼 · 5506",-368.8,-102.3,23.5,47,33],["院落附楼 · 5507",-375,-134.8,25.5,45,19],["科技园 1 栋",-729.9,38.2,22.2,60,57],["院落附楼 · 4321",98.8,-250,27.1,34,22],["院落附楼 · 4322",51.5,-246.1,34.5,36,27],["院落附楼 · 4323",76.2,-243,27.1,17,12],["院落附楼 · 1235",110.7,311.3,15,33,20],["幼儿园",439.3,520.3,13.7,64,51],["科技园 7 栋",-710.9,252.4,17.6,37,55],["科技园 6 栋",-700.6,187.9,19.9,40,35],["科技园 5 栋",-689.4,130.5,19.9,40,34],["科技园 4 栋",-736,142.2,17.6,36,45],["院落附楼 · 2552",-717,134.3,13.9,30,34],["院落附楼 · 2553",-692,158.3,16.2,14,28],["院落附楼 · 2554",-705.1,214.5,16.2,13,24],["院落附楼 · 2228",-12.3,-426.6,46.4,58,14],["院落附楼 · 2229",-30.6,-453.7,40.3,15,32],["院落附楼 · 2230",-9.4,-444,41.3,24,13],["院落附楼 · 2231",-35.1,-413.9,39,11,14],["南校门",282.3,694.8,7.5,22,44],["本部图书馆",208.9,148.9,49.6,80,98],["民主楼",109.4,-13.3,23.6,102,75],["和平楼",263.4,-35.3,23.6,102,75],["第二办公楼",194.8,52.2,32.2,88,45],["升华楼",4.2,-15.2,28.7,86,64],["科教楼",-93.3,37.9,36.8,22,14],["老体育馆",-103.7,337.1,21.3,57,73],["室外游泳池",-93,416.4,7.4,73,98],["交叉学科大楼（在建）",346,628.6,15.7,45,54],["观云池",229.6,359.7,24.2,76,169],["荷花池",27.8,-156.4,20.8,79,88],["憩园亭",-153.6,-222.2,23.2,7,14],["西门",-637.7,81.2,3,6,15],["运动场",-187.9,-40.7,27.2,107,180],["南运动场",-201.1,279.1,10.6,81,49],["升华大道",81,13,10,140,16]],xiaoxiang:[["图书馆",241.3,-44,33.1,57,64],["中南讲堂",235.6,9.4,15.9,56,47],["图书馆北翼",215.8,-84.8,22.5,40,51],["九孔桥",376.5,-72.1,3,173,63],["副田径场",-757.5,-746.6,15.2,110,148],["体育场",-646.7,-398.5,37.4,173,222],["综合体育馆",-446.1,-519.6,29.1,107,161],["游泳馆与羽毛球馆",-534.8,-558.7,18.2,79,89],["网球场",-729.7,-657.4,12.1,122,33],["室外篮排球场",-698.2,-593,12.3,156,84],["南岸东院",165,237.8,23.7,84,55],["南岸中院",-110.4,198.9,27.7,100,128],["南岸西院",-202.3,192.5,23.7,104,140],["综合实验楼",-138,-90.6,23.7,65,79],["西北院楼",-246.1,-99.9,27.7,104,73],["西侧临水楼",-217.4,20.5,23.7,64,56],["桥北院楼",475.3,-168,19.7,68,68],["东门南院",589.2,-93.7,27.7,108,41],["东门展厅",604.5,-142.1,15.7,144,92],["北端院楼",-843.8,-1116.5,27.7,90,82],["北端科研辅楼",-833.8,-933.8,27.7,100,242],["西侧场馆",-688.9,-99.7,17.2,157,169],["西侧服务亭",-369.1,37.6,11.7,41,83],["一食堂",-138,20.5,24.1,53,59],["新宿舍 · 01",-554,125.1,28.6,56,21],["新宿舍 · 02",-493,123,32.2,56,17],["新宿舍 · 03",-430,125.1,32.1,56,21],["新宿舍 · 04",-568,82,28.5,54,17],["新宿舍 · 05",-579,45.1,32.2,56,22],["新宿舍 · 06",-583,3.6,28.5,56,18],["新宿舍 · 07",-507,6.1,28.7,55,21],["新宿舍 · 08",-507,45,32.1,55,17],["新宿舍 · 09",-438,4,32.2,55,17],["新宿舍 · 10",-438,47.1,28.6,55,21],["新宿舍 · 11",-441,85,28.1,54,17],["六角亭",149.2,75.3,7,7,8],["东门",729.9,-151.8,7.8,22,40],["数学与统计学院",396.2,229.9,28,70,41],["物理学院",379.7,189.1,28,70,41],["建筑与艺术学院",386,60,23,86,93],["院系配楼 · 北",438,119,20,32,42],["院系配楼 · 南",454,257,20,20,44],["A 座",2,-131,23,146,43],["B 座",1,-71,26,181,49],["C 座",1,1,29,191,19],["D 座",0,72,21,179,99],["情人坡",105,100,3,22,16],["滨水步道",122,137,3,47,18]],lunan:[["文法楼",91.5,-82.5,19.2,108,63],["马克思主义学院",-53.2,-69.8,25.3,54,33],["第二教学楼",154.8,-315.8,18.8,103,35],["二食堂",-67.3,120.6,18,81,65],["七食堂",144.9,135.9,18,52,62],["八食堂",91.8,338.8,18,87,41],["超微结构与超快过程研究所",149,-259,13.6,39,21],["综合实验楼",4,-79.9,20.8,60,23],["教学附房",-32.6,24.6,11.8,53,26],["鸿业楼",28.5,-266.9,18.9,49,20],["南校区29栋",-69,-141.7,11.8,29,25],["研究生1舍",351.4,-167.1,22.5,38,51],["后勤保障部修建服务中心",109,-452.1,14.6,47,31],["唱克音乐吧",33.6,-299.4,12.2,36,53],["南校礼堂",127,-363.9,19.1,69,37],["楚怡路北口",50.1,-543,9.3,26,8],["升华公寓 24栋",19.4,100.3,25.6,56,23],["升华公寓 21栋",12.4,137.4,25.6,58,24],["升华公寓 7栋",-33.8,315.5,25.6,49,21],["升华公寓 8栋",78.5,302.3,25.6,29,25],["升华公寓 32栋",-245.8,-38.3,26.6,76,31],["升华公寓 14栋",-121.1,193.3,25.4,92,55],["升华公寓 13栋",-59.8,249.8,25.6,77,22],["升华公寓 28栋南",-230.7,42,23.1,78,31],["升华公寓 6栋",-7.1,351.4,25.6,30,25],["升华公寓 28栋北",-236.2,3.1,23.2,78,32],["升华公寓 29栋",-112.4,26.5,22.4,37,22],["升华公寓 12栋",-57.9,283.7,25.6,79,21],["升华公寓 15栋",-156.8,157,25.4,95,44],["升华公寓 20栋",12.9,175.6,25.6,56,22],["升华公寓 1栋南",141.8,472.1,25.6,53,23],["升华公寓 11栋",5.9,272.5,25.6,29,25],["升华公寓 1栋北",144.3,433,25.6,64,23],["升华公寓 33栋",-253,-77.5,26.8,76,30],["升华公寓 26栋",-94.8,65.1,22.4,38,23],["升华公寓 5栋",34.4,368.3,25.6,29,25],["升华公寓 17栋",49.4,254.2,15.9,29,25],["升华公寓 2栋",132.6,395,25.6,53,23],["升华公寓 31栋",-125.6,-48.8,25.6,71,23],["升华公寓 18栋",12.7,234.9,25.6,29,25],["升华公寓 9栋",117.1,303.3,25.6,29,25],["升华公寓 16栋",-182.9,118.4,25.4,98,42],["升华公寓 30栋",-121.9,-11,25.6,56,22],["升华公寓 27栋",-216.6,80.8,22.8,76,31],["升华公寓 10栋",21,307.5,25.6,30,26],["升华公寓 25栋",-39.6,67,22.4,56,23],["升华公寓 42栋",197.7,98.4,19.2,47,26],["升华公寓 36栋",-252.4,-119.1,20.3,74,31],["升华公寓 34栋",-131.1,-92.8,19.2,72,24],["升华公寓 35栋",-144.1,-135.3,19.2,72,23],["升华公寓 39栋",-179.6,-208.8,19.2,65,23],["升华公寓 38栋",-184.4,-169.4,19.2,41,23],["升华公寓 37栋",-130.2,-170.2,19.2,57,24],["升华公寓 44栋",254.8,119.5,19.2,51,27],["升华公寓 43栋",202,139.4,19.2,47,26],["升华公寓 4栋",81.2,391.3,23.6,42,31],["升华公寓 19栋",-44.6,207.2,23.6,42,31],["升华公寓 3栋",88.7,436,23.6,44,31],["南校区19栋",255.5,-255.5,22.4,60,21],["南校区25栋",252.4,-224.3,22.4,49,20],["南校区18栋",253.6,-284.1,22.3,63,25],["南校区27栋",254.8,-315.4,22.8,50,24],["南校区26栋",256.7,-194.1,22.6,51,20],["留学生公寓1栋",-258.3,-156.1,27.4,74,30],["留学生公寓2栋",-265.4,-198.6,27.6,73,30],["南校区6舍",261.5,76.8,22.1,64,29],["南校区5舍",259.8,36.2,22.1,76,29],["南校区2舍",195.6,56.4,22.1,44,22],["南校区1舍",193.3,24.1,22.1,43,22],["南校区1栋",99.9,-547.5,27,39,20],["南校区2栋",102,-523,26.3,39,18],["南校区4栋",153,-552.9,27.1,39,19],["南校区5栋",155.3,-528,26.4,39,18],["南校区28栋",104.2,-488.5,26.1,49,22],["南校区20栋",112.5,-427.5,21.2,50,17],["南校区6栋",159.2,-505.6,22.3,36,15],["南校区7栋",162.6,-473.4,21.8,36,15],["南校区21栋",167.6,-434.1,21.4,50,18],["云麓园社区公共服务中心",215.2,-435.5,14.7,37,25],["南校区10栋",208.8,-458.1,18.3,36,16],["南校区9栋",206.4,-476.9,21.9,37,16],["教工之家",238.6,-406.1,24.2,34,29],["南校区15栋",182.7,-406.3,17.1,57,16],["南校区11栋",121.2,-398.5,17.2,61,18],["南校区8舍",215.4,183.4,22.1,70,25],["南校区14栋",249.6,-341.4,16.4,33,15],["南校区13栋",246.5,-361.8,16.8,34,15],["南校区12栋",244.7,-381.4,17.1,34,15],["24栋",188.7,-376.5,23.7,55,23],["南校区8栋",164.9,-452.4,21.5,35,15],["南校区17栋",3.9,-240.1,22.6,30,19],["南校区16栋",37.1,-240.2,22.1,33,20],["南校区31栋",30.6,-206,22.3,53,18],["南校区30栋",-60.5,-173.5,22.1,33,19],["升华服务部",-100.1,100.3,6.8,14,15],["附房 · 396",87.3,-457.1,9.7,12,18],["附房 · 398",119.2,-462,7.7,9,9],["附房 · 399",107.4,-471.5,13.2,33,15],["南校区23栋",278.4,-352,23.4,31,21],["南校区22栋",274.7,-383.9,24.5,32,20],["南校区32栋",-30.4,-211.9,14.8,20,20],["附房 · 403",-4.7,-144.8,10.1,37,14],["附房 · 144",-31.4,-6.7,15,62,14],["附房 · 145",-37.8,-33.4,11.9,32,13],["附房 · 146",8,-49.8,12,47,14],["附房 · 948",-192.8,-188.9,12.3,14,13],["附房 · 953",185.3,119.6,12.3,14,24],["公共教学楼（在建）",76.1,33.1,23,144,112],["南校体育场",261,-72.9,18.6,98,177],["升华园",-143,46,12,125,109],["半月湖",169,-192,3,76,62],["荷风亭",143,-189,8,9,9],["楚怡路",89,-302,4,26,110]],tianxin:[["春华秋实",-72.9,-117,10,17,11],["西大门广场",-328.4,-91.7,24.2,68,70],["西大门",-385,-92,3.9,7,39],["华表",288,-362.2,14.1,19,19],["詹天佑铜像",357.3,-361.8,5.4,5,3],["办公楼",305.3,-424,18.5,84,17],["北侧附房",320,-448,10.2,25,30],["荷花村西侧住宅",25.2,-358.3,26.1,38,17],["1栋",153.3,-343.5,25.5,49,16],["2栋",98.7,-356.4,25.5,23,14],["建工楼",217.8,-325.8,18,43,21],["球场北侧附楼",77.8,-311.9,10.5,27,12],["六食堂",360.2,-270.2,14.3,68,46],["铁三舍",267.7,-228.6,26.1,78,21],["新四舍",184.6,-228.3,26.1,72,19],["铁一舍",271.6,-186.8,22.8,70,16],["铁二舍",186.2,-184.4,22.8,75,19],["铁十一舍",186.2,-147.4,19.5,43,14],["铁十舍",185.7,-111.9,19.5,44,18],["青年路生活服务楼",345.8,-219.9,18,41,18],["东侧商业街",330.7,-196.8,10.5,10,33],["电子楼",-182.8,-158.2,25.5,92,24],["新五舍 · 北翼",259.9,-144.4,26.1,55,22],["新五舍 · 南翼",260.7,-108,26.1,57,18],["生活服务 · 西北",132,-127.3,10.5,9,14],["生活服务 · 西南",130.4,-100.3,10.5,10,13],["生活服务 · 东南",142.6,-99,10.5,15,8],["第二综合楼",-207.7,-23.5,25.5,72,33],["梅岭路东侧建筑",242.6,-59.9,22.8,44,53],["新1舍",64.2,-9.8,26.1,92,22],["创业路餐饮服务",142.1,3.2,10.5,22,21],["职工医院 · 南楼",178.4,4.7,18,43,16],["职工医院配套",166.6,-18.9,10.5,8,23],["科研配楼 · 北",-149.6,8.4,18,30,21],["新舍附楼",94.7,9,22.8,17,18],["新型动力楼",10.2,23.8,14.3,26,20],["新2舍",70.8,29.2,26.1,79,23],["四食堂北楼",177.4,36.1,14.3,41,19],["科研配楼 · 南",-153.2,43.4,18,32,19],["高速列车研究中心南楼",-63.9,56.8,21.8,70,16],["四食堂",159.5,60.4,14.3,41,21],["新3舍",71.8,64.1,26.1,79,23],["攀登路东侧实验楼",10,69.3,18,27,34],["结构实验室",75.8,95.7,14.3,84,25],["结构实验室南配楼",73.2,124.9,10.5,30,18],["能源中心",2.8,186.1,10.5,28,15],["高铁片区 · 北侧实验楼",-58.3,196.9,18,41,20],["桩基检测培训基地",2,206.2,10.5,27,13],["积雪结冰风洞实验室",.3,228.5,10.5,24,20],["高铁3号楼",-61.7,228.5,18,67,24],["高铁7号楼",3.8,261.4,14.3,32,27],["高铁8号楼",35.3,380.2,14.3,72,40],["高铁9号楼",52,409.9,14.3,58,34],["高铁9号楼辅助建筑",72.5,416.1,6.8,28,19],["铁道学科发展大楼 · 南塔",53.6,-124.6,55.3,94,21],["铁道学科发展大楼 · 北塔",53.2,-170.1,60,94,21],["荷花村",36.6,-335.6,17.6,71,62],["创业路服务中心",143,-118,8.4,14,31],["职工医院北楼",179.6,-31.7,12.2,43,24],["梅岭路围合庭院",231.3,-2.5,17.8,43,45],["高速列车研究中心北楼",-64.4,21.9,24.5,63,26],["高铁2号楼",-63.2,268,19.7,67,42],["高铁1号楼",-48,329.4,18.4,36,50],["高铁6号楼",25.8,293.5,15.6,76,34],["高铁5号楼",28.6,337.8,16.2,80,34],["世纪楼",-73.8,-143.6,75.2,53,32],["第一综合楼",-187,-76,26.5,83,34],["图书馆",-74.7,-59,27.2,107,44],["攀登楼",34.2,-55.8,22.4,35,40],["交通楼",-185.3,-205.7,21.1,89,28],["礼堂",358.6,-325.7,14.9,57,43],["体育馆",86.7,-257.4,14.9,28,53],["复兴号车头展示",-237.8,-259.6,4.1,9,32],["建设 JS1953",87.5,-58.1,5.2,24,4],["东风4",151.1,-71.4,4.8,20,12],["韶山3",145.4,-36.2,5.7,16,17],["铁路园",99.2,-58.3,5.7,67,39],["田径场",-310,-270.9,18.4,94,175],["东田径场",-63.2,-272.4,17.9,92,170],["梧桐路",8,-93,4,116,14]],xinglin:[["湘雅图书馆",-63.8,-75.9,24.8,93,50],["体育馆",-147.8,170.1,21.6,43,72],["福庆楼 · 西翼",42.4,33.1,24.2,42,61],["福庆楼 · 东翼",214,31.8,24.2,41,59],["留学生公寓",-177.3,-58.9,24.6,96,26],["国际教育学院",-154.8,-23.5,21.2,48,17],["学生食堂与后勤院",-91.3,-152.5,14.4,49,49],["孝骞楼",128,-18.1,34.9,202,51],["福庆楼",127.7,24.7,23.5,145,51],["田径场",-56.4,123.6,18.7,96,178],["药学与生命科学大楼",53.4,130.1,30.1,75,86],["护理与公共卫生大楼",202.6,130,30.1,75,91],["南门",171.6,196.7,4.5,120,8],["湘雅四贤",-7.1,-104.8,5.2,31,7],["文化长廊",73.7,57.6,3.8,17,11],["杏林学生公寓（在建）",-184.6,183.4,52.9,24,64],["湘雅学生公寓4号楼",-207.4,-161.7,26.1,41,19],["湘雅学生公寓-5号楼",-210.4,-128.5,26.1,48,19],["校舍 · 11",58.2,-181.1,21.8,59,20],["医学形态楼",118.3,-195.3,21.8,39,17],["校舍 · 13",55.5,-152.8,21.8,50,23],["病理学楼",121.8,-159,21.8,46,20],["校舍 · 15",56.9,-119.2,18,49,16],["实验动物楼",119,-106.5,21.8,41,29],["校舍 · 17",70,-95.1,18,26,18],["北院服务用房",-20.7,-161.4,21.8,54,45],["湘雅学生公寓-1号楼",-92.9,-198.1,26.1,64,19],["湘雅学生宿舍2号楼",-150.2,-195.9,26.1,45,18],["湘雅学生宿舍3号楼",-201,-196.1,26.1,45,19],["校舍 · 30",-23.3,-205,18,63,12],["校舍 · 31",88,-116.5,8.4,8,14],["实验动物学部",166.4,-146,25.5,23,73],["校舍 · 37",4.6,-117,18,19,20],["西区宿舍",-211.6,-91.4,26.1,48,19],["饮食中心-十二食堂",-154.8,-92.5,18,50,31]],kaifu:[["湘雅校门",-53.5,200.7,9.9,39,6],["孝骞楼",71.3,71.6,12.9,45,30],["福庆礼堂",119.1,73.8,14,49,22],["湘雅学术楼",-12.7,188.1,54.5,40,29],["校舍 · 00",-44.1,-113.8,22.8,54,24],["校舍 · 01",-25.1,-174.5,25.6,49,19],["校舍 · 02",28.9,-208.3,22.7,72,29],["校舍 · 03",32.1,-181.8,22.8,55,23],["校舍 · 04",-197.4,168.8,26.1,53,21],["校舍 · 05",-249.4,164.2,22.8,38,21],["校舍 · 06",-126,44,22.4,71,13],["校舍 · 07",-186.6,43,22.2,43,12],["校舍 · 10",-243.2,118.7,26.1,39,17],["校舍 · 11",-191.3,123.1,26.1,58,18],["校舍 · 12",-187,95.4,22.8,49,16],["校舍 · 19",147.5,169.6,22.4,58,21],["校舍 · 22",162.9,96,25.5,48,30],["校舍 · 26",186,65,21.8,46,21],["校舍 · 18",173.8,205.6,18,16,34],["校舍 · 20",148.4,155.2,10.5,18,14],["院区楼群 · 01",-172,-2.7,26,53,16],["院区楼群 · 02",-225,-7.1,22.8,34,19],["院区楼群 · 03",-235,32,25.5,18,38],["院区楼群 · 04",-131,93.5,26.6,46,18],["院区楼群 · 05",-131,121.4,26.1,45,19],["院区楼群 · 06",-129,162.5,29.3,39,18],["院区楼群 · 07",-88,176.6,25.5,31,18],["院区楼群 · 08",-76,94.8,23,20,25],["院区楼群 · 09",-121,20.6,22.8,48,14],["院区楼群 · 10",-131,-27.7,23.3,44,19],["院区楼群 · 11",-74,-18,26.1,49,20],["院区楼群 · 12",-49,-59,22.8,37,25],["院区楼群 · 13",-39,-89,22.8,40,22],["院区楼群 · 14",-30,-146,22.8,41,20],["院区楼群 · 15",22,-146,22.2,41,22],["院区楼群 · 16",17,-91.9,19.5,38,19],["院区楼群 · 17",8,-52.9,25.5,36,20],["院区楼群 · 18",4,-24.9,21.8,43,17],["院区楼群 · 19",0,-3,17.7,47,18],["院区楼群 · 20",-2,42.3,21.8,40,18],["院区楼群 · 21",-6,66.6,21.8,42,18],["院区楼群 · 22",91,-141,22.8,42,30],["院区楼群 · 23",115,-112,26.1,79,47],["院区楼群 · 24",119,-81,26.1,74,41],["院区楼群 · 25",124,-42,21.8,65,25],["院区楼群 · 26",107,-12,21.8,50,22],["院区楼群 · 27",88,20,21.8,44,20],["院区楼群 · 28",152,26,21.8,42,22],["院区楼群 · 29",155,-2.9,21.8,21,19],["院区楼群 · 30",234,-35,25.5,67,28],["院区楼群 · 31",233,-67,21.8,40,31],["院区楼群 · 32",62,117.1,18,42,17],["院区楼群 · 33",102,129.6,21.8,29,17],["院区楼群 · 34",79,47.4,18,25,16],["院区楼群 · 35",-82,136,21.8,16,45],["临街医疗楼 · 近邻",73,304,33,110,39],["南院 · 东翼",129.5,358.3,40.5,39,109],["医院西侧 · 科研楼",-61,397,48,50,68],["临街红砖教学楼",58.2,193.7,19.2,67,26],["教学区南翼",53.8,159.5,22.9,80,23],["口腔医学教学楼",-24.4,152.8,19.2,46,18],["教学区横楼",11.3,95.4,22.9,96,24],["东南侧实验楼",129.2,209.2,22.9,61,21],["东侧科研楼",157.9,127.1,22.9,70,30],["湘雅红楼",30.4,391.5,26.9,106,45],["湘雅路",-56,220,4,116,19],["林荫道",-54,130,3,17,97]]};var Xm={yuelu:{南校门:"粉色门楼横跨入口，抬头可见门楣和校名。沿中轴向北飞，山麓与观云池渐渐展开。",和平楼:"灰瓦屋面、三联拱窗和开阔前庭组成临街主立面。向西望去，可以找到与它相呼应的民主楼。",民主楼:"双翼围合起前庭，中央连续的拱窗把视线引向入口。试试从和平楼沿轴线飞过来。",升华楼:"两片弧形翼楼以空中连桥相接。沿升华大道掠过时，楼体弧线格外清晰。",升华大道:"沿路展开的是本部老建筑与林荫庭院。把镜头朝东，和平楼就在这条轴线上。",本部图书馆:"位于观云池以北，正面朝向开阔中轴。从池畔慢慢升高，可以看清屋顶与山坡之间的层次。",观云池:"水面向北衔接图书馆前的中轴广场。试着在晚霞中沿池边向南回望校门。",荷花池:"曲桥串起两座临水小亭。拉低视角时，可以在树林之间寻找桥面折转的路线。",第二办公楼:"入口的一排连拱托起红瓦屋面。转到正面，可以数一数五个相邻的拱口。",老体育馆:"弧面钢屋盖跨过比赛空间，向南是室外泳池。俯拍最容易辨认这组相邻的体育设施。",运动场:"跑道围合中央草坪，西侧校舍沿着坡地展开。切换至步行，可以进入场地周围探索。"},xiaoxiang:{东门:"双侧门厅与弧形柱列围出入口。沿道路向西，九孔桥和图书馆依次出现在视野里。",图书馆:"西侧台阶通往正门，雨棚上方是细密的竖向遮阳格栅。落地后可进入大厅和阅览区。风景模式下不妨绕到东面看幕墙。",图书馆北翼:"北翼贴着主楼展开，垂直遮阳构件与主楼呼应。沿西侧广场向南可以到达主入口。",中南讲堂:"位于图书馆南侧，柱廊、金色题字和转角挑台是辨认讲堂的线索。",九孔桥:"九跨桥拱连接两岸。贴着水面侧看，可以分辨桥腹、连续栏板和岸边的林荫路。","A 座":"综合教学楼最北面的一排。北入口的菱形格栅罩着玻璃雨篷，南侧经连廊通往 B 座。走进多媒体教室，坐下听课，再试一次随堂测验。","B 座":"南门高廊把东西两个院落连在一起，中庭上方是采光顶。去自习室找一盏亮着的桌灯，翻翻桌上的笔记。","C 座":"两翼间嵌着一座圆厅，棋盘状采光顶从空中就能认出。走进「四季来信」影像展，收集玉带河的四张明信片。","D 座":"弧形外廊和放射梁在湖边展开，像一把打开的折扇。到排练室听一段旋律，接对最后一小节，去情人坡听安可曲。",一食堂:"浅色石框围出临水幕墙，北侧入口藏在架空层下。傍晚从露台方向看暖光亮起，也可以落地买杯饮料。",情人坡:"D 座东侧的开阔草坡。落地后向西北走上草坡，靠近长椅按 E 坐下，等晚霞映上玉带河。",滨水步道:"红色慢行道旁是一段亲水木栈道。顺着水岸向北，能走到垂柳、拱桥和六角亭。",六角亭:"青石台基托着朱柱与攒尖屋顶，两座小拱桥串联起亭边小径。看夕阳时，试试把亭檐留在画面一角。",体育场:"环形看台包围足球场和跑道，西看台上方悬着月牙形大挑檐。俯瞰时可以看到屋面的放射状桁架。",综合体育馆:"连续折线屋脊覆盖室内场地。转到玻璃门廊一侧，可以看到主馆和副馆的错位关系。",游泳馆与羽毛球馆:"主馆旁较低的场馆组，沿斜向轴线展开。南侧踏步通往场馆外的开放空间。",副田径场:"主场以北的训练场地。跑道围着中央草地，边缘排列着球门和高杆灯。",数学与统计学院:"数理楼南院。西侧石墙上的竖排院名引向玻璃门厅，升高后能看到连廊和三角天井。建模工坊有一道路线题，替骑手算算哪条路最快。",物理学院:"数理楼北院与南侧数统院共用一条中脊。三层玻璃门厅旁排着细长的深窗，内院留出球场。进入光学实验室，试着把接收器对准反射光。",建筑与艺术学院:"沿东南岸向北飞，折线屋面和长廊围出院落。绕到西侧可见悬挑雨棚和异形窗，模型工作室就在这一站。"},lunan:{半月湖:"水岸向内弯成弧线，岸边有曲桥和绿瓦亭。把视角转向南，便是文法楼的北立面。",荷风亭:"重檐攒尖，亭下设月洞门。沿曲桥从水面一侧看，绿瓦顶和红栏杆会重叠在一起。",文法楼:"北侧主入口面向半月湖方向。贴着外廊飞过，再慢慢升高，就能看清第一教学楼的平面轮廓。",第二教学楼:"教学楼沿楚怡路东侧横向展开，北面就是南校礼堂。课间来这里自习，可以坐下读几页书。",马克思主义学院:"第三教学楼位于文法楼西侧，立面上成排的窗格形成有规律的节奏。",升华园:"楼栋之间留出步道、水景与生活空间。沿屋顶正上方的编号，可以找到每一栋学生公寓。",南校体育场:"田径跑道和足球场占据开阔空间。紧邻的围网内，可以分辨小球场与集中的运动设施。",楚怡路:"顺着路口向北看，第二教学楼和南校礼堂依次展开。这里连接教学片区与北侧出入口。","公共教学楼（在建）":"新教学组团的两翼之间预留连廊。模型保留施工期的结构层和外部防护。"},tianxin:{铁路园:"三段展线分别陈列蒸汽、内燃和电力机车。拉近后，轨枕与道床的变化也值得看看。","建设 JS1953":"在木枕展线上寻找大直径动轮、锅炉和煤水车。这是铁路园蒸汽机车一侧。",东风4:"内燃机车所在的混凝土轨枕展线。靠近车头可对比驾驶室与相邻蒸汽机车的轮廓。",韶山3:"电力机车停在无砟道床上。转到上方，观察车顶和身旁两条展线的不同。",世纪楼:"主塔高出左右两翼的阶梯教室。转到楼前广场，试试把“春华秋实”雕塑收入画面。",西大门:"花岗石校名墙与传达室守在校区西侧。入口正前方是广场地球仪和东西向的林荫道。",图书馆:"原馆、新馆与阅览连廊组成一组相连的建筑。向北看，世纪楼的高塔是清晰的方向标。",梧桐路:"平行于教学组团的树荫路。由这里向东，可以转到铁路园观赏机车展线。",攀登楼:"两端的八角形楼体在俯视下格外清楚。沿着侧翼飞一圈，再去看旁边的铁路园。"},xinglin:{南门:"伸缩门、校名墙和入口前庭组成校区南侧界面。顺着中轴，可以看到福庆楼的门廊。",福庆楼:"折线弧墙在两翼之间展开，中间是玻璃抱厦和桁架门廊。在正面减速，观察高低不同的塔翼。",孝骞楼:"转向北面能看到圆角玻璃楼梯。拉高视点，孝骞楼和福庆楼共同围出教学区的中庭。",文化长廊:"院训长廊位于福庆楼前庭一侧，沿着短廊可以转向田径场。",湘雅图书馆:"阅览空间上方有架空天幕与采光锥。从屋面俯瞰，再滑向侧面，可以对照天幕和主楼的高度。",湘雅四贤:"浮雕石墙与阶前铜像构成一处纪念空间。靠近地面，从正面观察人物与背景的层次。",田径场:"跑道两侧设有看台，体育馆在场地西南。高空适合俯拍两翼看台的布局。"},kaifu:{湘雅校门:"三开间石牌坊面朝湘雅路，校训石碑分列内侧。通过中门，便进入树荫道。",孝骞楼:"红砖墙、橘瓦屋脊与通长回廊围出入口前庭。向东看，福庆礼堂就在不远处。",福庆礼堂:"山花与长窗构成礼堂正面，屋面边角轻轻扬起。从孝骞楼方向望来，两者尺度接近。",湘雅红楼:"位于湘雅路另一侧，中央主楼与左右双翼对称展开。晚霞下，红色墙面的明暗变化尤为清楚。",湘雅路:"牌坊与南院之间的道路。飞向南侧可以找到湘雅红楼，朝北则是林荫道。",林荫道:"两侧树列和木条座椅一路相伴，沿路向南可以回到校门和校训石。",湘雅学术楼:"高出周边街区的学术楼靠近校门，弧形转角和连续带窗是它的识别点。"}};function qm(n){return/宿舍|公寓|舍|住宅|\d栋|\d村|荷花村/.test(n.name)?"居住":/体育|场$|游泳/.test(n.name)&&!n.name.includes("广场")?"运动":/门$|池$|亭$|园$|大道|湖$|坡$|道$|路$|桥$|铜像|四贤|车头|春华秋实|长廊|JS1953|东风4|韶山3|华表/.test(n.name)?"景观":/医院|医疗|食堂|服务|后勤|商业|餐饮|MALL|院区/.test(n.name)?"生活":"校舍"}function $m(n,e){if(n.note)return n.note;let t=c=>Math.hypot(c.x-n.x,c.z-n.z),i=e.filter(c=>c!==n&&c.note&&t(c)>12).sort((c,l)=>t(c)-t(l))[0],s=["东","东南","南","西南","西","西北","北","东北"][(Math.round(Math.atan2(i.z-n.z,i.x-n.x)*4/Math.PI)+8)%8],o=n.w>1.6*n.d?"东西向展开":n.d>1.6*n.w?"南北向延伸":"平面较为方整";return(/校舍 ·|附楼 ·|附房 ·|院区楼群 ·|新宿舍 ·/.test(n.name)?"编号仅用于在模型内区分楼栋。":/在建/.test(n.name)?"此处展示的是施工阶段的体量。":/升华公寓/.test(n.name)?"升华园学生生活区的一栋公寓。":/食堂/.test(n.name)?"校园里的餐饮去处。":"")+"从空中看，建筑"+o+"。朝"+s+"约 "+Math.round(t(i))+" 米是"+i.name+"。"}var Ym=`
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
`;var L_={air:"M22 2 13 22 10 14 2 11Z M10 14 22 2",shoe:"M8 4v5l-3 7m3-7 5 4 2 8M8 9l5-1 3 3h4M8 9 5 10l-2 3 M11 3a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0",home:"M3 9 12 4 21 9 12 14Z M3 13 12 18 21 13 M3 17 12 22 21 17",list:"M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11",search:"M20 20l-5-5 M3 10a7 7 0 1 0 14 0 7 7 0 1 0-14 0",pin:"M4 10a8 8 0 1 1 16 0c0 5-8 12-8 12s-8-7-8-12 M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0",north:"M12 2 20 21 12 17 4 21Z M12 2V17",close:"M6 6l12 12 M6 18 18 6",orbit:"M6 6 7 10 3 11 M4 10a9 5 0 1 1 0 5 M11 12h2",door:"M10 3h10v18H10 M3 12h12 M10 7l5 5-5 5",height:"M8 6 12 2 16 6 M12 2V17M4 21H20"},Ki=n=>'<svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+L_[n]+'"/></svg>',{sin:Ui,cos:Mi,hypot:ko,atan2:zl,max:Cn,min:ki,abs:ci,round:cr}=Math,ui=pn.clamp,Zm=n=>zl(Ui(n),Mi(n)),Pa=n=>n.replace(/[\s·（）]/g,"").toLowerCase(),D_={图书馆:-1.64,东门:1.33,九孔桥:.32,一食堂:-.3,孝骞楼:0,文法楼:Math.PI,南校门:.12,物理学院:-1.04,数学与统计学院:-1.25,建筑与艺术学院:-1.16,中南讲堂:-1.13,情人坡:-1.01,六角亭:-.85,"D 座":.23,荷风亭:.52,体育场:1.25,和平楼:-.22,民主楼:.15,世纪楼:.26,湘雅校门:.18,湘雅红楼:Math.PI+.25},Km={数学与统计学院:"数统院 数学学院",物理学院:"物理与电子学院 物院",建筑与艺术学院:"建艺院 建筑学院","A 座":"教学楼A座","B 座":"教学楼B座","C 座":"教学楼C座","D 座":"教学楼D座"},Jm={yuelu:[-45,32,670],xiaoxiang:[-30,-271,843],lunan:[20,-21,500],kaifu:[-5,95,348],tianxin:[0,0,476],xinglin:[0,0,262]},dd=new WeakMap;function U_(n){if(dd.has(n))return dd.get(n);let[e,t,i,r]=n.H.bounds,s=10,o=e-215,a=i-215,c=Math.ceil((t-o+215)/s),l=Math.ceil((r-a+215)/s),h=new Float32Array(c*l);for(let{tier:p,mesh:f}of n.tiles){if(p!==0)continue;let g=f.geometry.attributes.position.array;for(let y=0;y<g.length;y+=3){let d=g[y+1];if(d<7)continue;let m=cr((g[y]-o)/s),S=cr((g[y+2]-a)/s);if(m<0||S<0||m>=c||S>=l)continue;let w=m+S*c;h[w]<d&&(h[w]=d)}}function u(p,f){let g=(p-o)/s,y=(f-a)/s,d=Cn(0,cr(g)-5),m=ki(c-1,cr(g)+5),S=Cn(0,cr(y)-5),w=ki(l-1,cr(y)+5),x=0;for(let M=S;M<=w;M++)for(let v=d;v<=m;v++){let E=h[M*c+v];E+9>x&&(x=Cn(x,E+9-.62*s*Math.sqrt((v-g)**2+(M-y)**2)))}return x}return dd.set(n,u),u}function jm({s:n,camera:e,scene:t,canvas:i,keys:r,zone:s,command:o,land:a}){let c=document.querySelector(".r-hud"),l=c.querySelector(".r-toolbar"),h=document.createElement("style");h.textContent=Ym,document.head.append(h);let u=document.createElement("button");u.type="button",u.className="r-square r-airbtn",u.dataset.cmd="sky",l.insertBefore(u,l.querySelector(".r-mapbtn")),u.addEventListener("click",oe=>{oe.stopPropagation(),o("sky"),u.blur()});let p=document.createElement("div");p.hidden=!0,p.className="sky-layer",p.innerHTML=`
 <div class="sky-labels"></div>
 <div class="sky-upper">
  <button class="sky-box sky-name" data-sky="list" title="浏览或搜索本校区所有建筑">${Ki("list")}<strong></strong><span>空中沙盒</span></button>
  <div class="sky-box sky-meter">${Ki("height")}<b></b> m<i></i><div class="sky-compass">${Ki("north")}</div>N</div>
 </div>
 <div class="sky-lower">
  <button class="sky-box" data-sky="home" title="全校区俯瞰">${Ki("home")}全景</button>
  <button class="sky-box" data-sky="pins" aria-pressed="true" title="显示或隐藏楼名 (B)">${Ki("pin")}楼名</button>
  <button class="sky-box" data-sky="search" title="所有建筑与景观">${Ki("search")}找楼</button>
  <div class="sky-hints">拖拽转向　滚轮推拉　<strong>WASD</strong> 飞行　<strong>Q / E</strong> 降升　<strong>L</strong> 步行<em style="font-style:normal">　<strong>C</strong> 纯净画面</em></div>
 </div>
 <article class="sky-panel sky-card" hidden>
  <button class="sky-x" data-sky="close" title="关闭介绍">${Ki("close")}</button>
  <small></small><h2></h2><p></p>
  <button class="sky-enter" data-sky="room" hidden>${Ki("door")}<span></span></button>
  <footer>
   <button class="sky-action sky-secondary" data-sky="orbit" aria-pressed="false">${Ki("orbit")}<span>环绕</span></button>
   <button class="sky-action" data-sky="walk">${Ki("shoe")}在此步行</button>
  </footer>
 </article>
 <aside class="sky-panel sky-list" hidden>
  <button class="sky-x" data-sky="dismiss" title="收起目录">${Ki("close")}</button>
  <h2></h2>
  <button class="sky-filter" data-sky="filter" aria-pressed="false">可进入</button>
  <label>${Ki("search")}<input placeholder="输入楼名或类别" aria-label="搜索建筑" maxlength="40" autocomplete="off" spellcheck="false"></label>
  <section></section>
 </aside>`,c.append(p);let f=oe=>p.querySelector(oe),g=f(".sky-card"),y=f(".sky-list"),d=f("input"),m=f(".sky-labels"),S=f(".sky-meter b"),w=f(".sky-compass"),x=f('[data-sky="pins"]'),M=f('[data-sky="orbit"]'),v=f(".sky-enter"),E=f(".sky-filter"),R=new q,b=new q,_=new rs,A=t.children.find(oe=>oe.isMesh&&oe.geometry?.type==="SphereGeometry"&&oe.material.isShaderMaterial&&oe.renderOrder===8),N=null;function B(){if(!N){let oe=new gn(11e3,11e3).rotateX(-Math.PI/2),V=new Uint8Array(oe.attributes.position.count*4);for(let Me=0;Me<V.length;Me+=4)V.set([91,113,71,1],Me);oe.setAttribute("tint",new ln(V,4,!0)),N=new st(oe,s().tiles[0].mesh.material),N.position.y=-28,N.renderOrder=1,t.add(N)}N.visible=!0}let z=[],G=null,T=!0,U=null,D=null,$=null,Q=null,be=0,ue=0,ee=0,le=0,j=!1,ce=0,se=0,W=0,de=0,F=0,Ke="",ke=null,Y=!0;function Te(oe){let V=oe?"步行":"沙盒";u.innerHTML=Ki(oe?"shoe":"air")+"<span>"+V+"</span><kbd>L</kbd>",u.title=(oe?"落地步行":"空中沙盒")+" (L)",u.setAttribute("aria-label",u.title),u.setAttribute("aria-pressed",String(oe))}Te(!1);function ye(){m.replaceChildren();let oe=n.campuses.find(V=>V.id===n.id).places;z=Wm[n.id].map(([V,Me,Ce,Oe,Le,ge],Qe)=>{let Ve=Xm[n.id][V],ht=oe.find(Kt=>Pa(V)===Pa(Kt.name)||Km[V]?.split(" ").some(cn=>Pa(cn)===Pa(Kt.name))),xt=s().near(Me,Ce,.44,28)?.[2]||0,Lt=new oi(new q(Me-Le*.45,ki(xt,Oe-1),Ce-ge*.45),new q(Me+Le*.45,Oe,Ce+ge*.45)),tn=ht?0:Ve?1:/^校舍 ·|^院区楼群|^院落附楼|附房|新宿舍|升华公寓|村|\d栋/.test(V)?3:2,_n=document.createElement("button");_n.dataset.site=Qe,_n.type="button",_n.title="飞向"+V,_n.hidden=!0,_n.setAttribute("aria-label",V);let Tt=V.length>13?V.slice(0,12)+"…":V;_n.innerHTML=(tn<2?"<i></i>":"")+Tt,m.append(_n);let Qt={id:Qe,name:V,x:Me,z:Ce,top:Oe,w:Le,d:ge,hub:ht,room:ms[ht?.type],base:xt,rank:tn,note:Ve,box:Lt,btn:_n,wide:[...Tt].reduce((Kt,cn)=>Kt+(cn.charCodeAt(0)>255?1:.58),0)};return Qt.category=qm(Qt),Qt}),z.sort((V,Me)=>V.rank-Me.rank||V.name.localeCompare(Me.name,"zh-CN",{numeric:!0})),z.forEach((V,Me)=>{V.id=Me,V.btn.dataset.site=Me}),f(".sky-name strong").textContent=n.campus,f(".sky-list h2").textContent="建筑与景观 · "+z.length,E.textContent="可进入 "+z.filter(V=>V.room).length,E.setAttribute("aria-pressed","false")}function Ae(oe){y.hidden=!oe,oe?(d.value="",ae(),d.focus({preventScroll:!0}),r.clear(),g.hidden=!0):(d.blur(),g.hidden=!G),Y=!0}function ae(){let oe=Pa(d.value),V=f(".sky-list section"),Me=E.getAttribute("aria-pressed")==="true";V.innerHTML=z.filter(Ce=>(!Me||Ce.room)&&Pa(Ce.name+" "+Ce.category+" "+(Km[Ce.name]||"")+" "+(Ce.room||"")).includes(oe)).map(Ce=>'<button data-site="'+Ce.id+'">'+Ce.name+"<small>"+(Ce.room||Ce.category)+"</small></button>").join("")||"<p>没有匹配地点。试试更短的楼名，或关闭「可进入」筛选。</p>",V.scrollTop=0}function Ee(){D=null,M.setAttribute("aria-pressed","false"),M.querySelector("span").textContent="环绕"}function pe(){G=null,g.hidden=!0,Ee(),Y=!0}function Je(oe){G=oe,Ae(!1),Ee(),f(".sky-card small").textContent=n.campus+"　/　"+oe.category,f(".sky-card h2").textContent=oe.name,f(".sky-card p").textContent=$m(oe,z),v.hidden=!oe.room,v.querySelector("span").textContent=oe.room?"进入"+oe.room:"",g.hidden=!1,matchMedia("(prefers-reduced-motion:reduce)").matches||g.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:215,easing:"ease-out"});let V=(n.id!=="xiaoxiang"&&oe.name==="图书馆"?Math.PI+.28:n.id==="xinglin"&&oe.name==="孝骞楼"?Math.PI:D_[oe.name])??.38;Mt(ct(oe,V))}function ct(oe,V,Me,Ce){let Oe=Cn(0,oe.top-oe.base),Le=ci(Mi(V))*oe.w+ci(Ui(V))*oe.d,ge=ci(Ui(V))*oe.w+ci(Mi(V))*oe.d,Qe=Me||ui(Cn(Le/Cn(1,e.aspect*1.12)+ge*.43,Oe*1.35)*1.46,36,228),Ve=oe.x+Ui(V)*Qe,ht=oe.z+Mi(V)*Qe,xt=Cn(Ce||oe.top+.33*Qe,Z(Ve,ht));return{x:Ve,y:xt,z:ht,yaw:V,pitch:-zl(xt-oe.base-.45*Oe,Qe)}}function Mt(oe){let{x:V,y:Me,z:Ce,yaw:Oe,pitch:Le}=n,ge=ko(oe.x-V,oe.y-Me,oe.z-Ce);be=ue=ee=le=0,U={x:V,y:Me,z:Ce,yaw:Oe,pitch:Le,goal:oe,age:0,duration:matchMedia("(prefers-reduced-motion:reduce)").matches?.001:ui(.69+ge/690,.81,2.06)}}function H(){Ae(!1),pe();let oe=z.map(ge=>ge.x),V=z.map(ge=>ge.z),Me=(ki(...oe)+Cn(...oe))*.5,Ce=(ki(...V)+Cn(...V))*.5,Oe=Cn((Cn(...oe)-ki(...oe))/(.91*e.aspect),(Cn(...V)-ki(...V))/.74),Le=ki(2280,Oe+54);Mt({x:Me,y:Le,z:Ce+.006*Le,yaw:0,pitch:-1.546})}function L(){T=!T,m.hidden=!T,x.setAttribute("aria-pressed",String(T)),Y=!0}function ne(){j=!j,c.classList.toggle("sky-clean",j),Y=!0}function Re(){if(n.sky||!s())return;Q={x:n.x,y:n.y,z:n.z,yaw:n.yaw,pitch:n.pitch,place:n.place,nearest:n.nearest,nav:n.nav,flashlight:n.flashlight,near:e.near,far:e.far,fov:e.fov},e.near=.62,e.far=4480,e.fov=56,A?.scale.setScalar(3.46),B();let oe=c.parentElement.querySelector(".r-toast");oe&&(oe.hidden=!0),Object.assign(n,{sky:!0,nav:null,focus:null,flashlight:!1,prompt:"",target:null}),p.hidden=!1,c.classList.add("sky-active"),Te(!0),T=!0,m.hidden=!1,x.setAttribute("aria-pressed","true"),ye();let[V,Me]=Jm[n.id],Ce=zl(n.x-V,n.z-Me),Oe=-1.04,Le=ki(254,Jm[n.id][2]*.49),ge=n.x+Ui(Ce)*Le*.35,Qe=n.z+Mi(Ce)*Le*.35;n.y=Cn(n.y+11,Z(n.x,n.z)),Mt({x:ge,z:Qe,y:n.y+Le,yaw:Ce,pitch:Oe}),i.focus({preventScroll:!0})}function Pe(){if(!n.sky)return;j&&ne(),pe(),Ae(!1),Te(!1),c.classList.remove("sky-active"),p.hidden=!0,m.replaceChildren(),f(".sky-list section").replaceChildren(),z=[],$=U=null,be=ue=ee=le=0,r.clear();let{near:oe,far:V,fov:Me,...Ce}=Q;Object.assign(e,{near:oe,far:V,fov:Me}),e.updateProjectionMatrix(),A?.scale.setScalar(1),N&&(N.visible=!1),Object.assign(n,Ce,{sky:!1}),s()?.park&&(s().park.group.userData.sky=0),i.style.cursor=""}function Z(oe,V){let Me=Cn(15,s().ground(oe,V)+10,U_(s())(oe,V));for(let Ce of z){let Oe=ci(Ce.x-oe)-Ce.w*.52,Le=ci(Ce.z-V)-Ce.d*.52;Oe>80||Le>80||(Me=Cn(Me,Ce.top+7-Cn(0,Oe,Le)*.75))}return Me}function $e(oe,V){let Me=s().ground,Ce=Me(oe,V);if(Ce<-200)return!1;for(let Oe of[.224,.55,1.1])for(let[Le,ge]of[[Oe,0],[-Oe,0],[0,Oe],[0,-Oe],[Oe,Oe],[-Oe,-Oe],[Oe,-Oe],[-Oe,Oe]])if(ci(Me(oe+Le,V+ge)-Ce)>.44)return!1;return!0}function Ue(oe=G){let V=s().ground;if(oe?.hub){let{x:Tt,z:Qt,pitch:Kt,yaw:cn}=oe.hub;if($e(Tt,Qt))return{x:Tt,y:V(Tt,Qt),z:Qt,pitch:Kt,yaw:cn}}let[Me,Ce,Oe,Le]=s().H.bounds,ge=oe?0:ui((n.y-2)/Math.tan(-n.pitch),0,155),Qe=ui(oe?.x??n.x-Ui(n.yaw)*ge,Me+2,Ce-2),Ve=ui(oe?.z??n.z-Mi(n.yaw)*ge,Oe+2,Le-2);for(let Tt=0;Tt<3900;Tt++){let Qt=n.yaw+Tt*2.399963,Kt=Tt===0?0:Tt<40?5+Tt*.6:Math.sqrt(Tt-40)*2.15,cn=Qe+Kt*Ui(Qt),An=Ve+Kt*Mi(Qt);if(!(oe&&ci(cn-oe.x)<oe.w*.46&&ci(An-oe.z)<oe.d*.46)&&$e(cn,An))return{x:cn,y:V(cn,An),z:An,yaw:oe?zl(cn-oe.x,An-oe.z):n.yaw,pitch:oe?.11:0}}let ht=[...n.campuses.find(Tt=>Tt.id===n.id).places].sort((Tt,Qt)=>ko(Tt.x-Qe,Tt.z-Ve)-ko(Qt.x-Qe,Qt.z-Ve)).find(Tt=>$e(Tt.x,Tt.z)),{x:xt,z:Lt,yaw:tn,pitch:_n}=ht||Q;return{x:xt,y:V(xt,Lt),z:Lt,yaw:tn,pitch:_n}}function Ye(){if(!n.sky)return;let oe=Ue(),V=G?.name;Pe(),Object.assign(n,oe,{nav:null,place:V||n.place,nearest:null,drive:oe.yaw}),a(),i.focus({preventScroll:!0})}let He=(...oe)=>oe.some(V=>r.has(V));function Ne(oe){if(!n.sky)return;let[V,Me,Ce,Oe]=s().H.bounds;if(oe){let Le=+He("KeyW","ArrowUp")-He("KeyS","ArrowDown"),ge=+He("KeyD","ArrowRight")-He("KeyA","ArrowLeft"),Qe=+He("KeyE","Space")-He("KeyQ","ControlLeft","ControlRight");if((Le||ge||Qe||ci(be)>.02)&&(U=null,pe()),U){let Ve=U,ht=Ve.goal,xt=ki(1,(Ve.age+=oe)/Ve.duration),Lt=xt*xt*(3-2*xt);for(let tn of["x","z","y","pitch"])n[tn]=Ve[tn]+(ht[tn]-Ve[tn])*Lt;n.yaw=Ve.yaw+Zm(ht.yaw-Ve.yaw)*Lt,n.y+=ki(92,.12*ko(ht.x-Ve.x,ht.z-Ve.z))*Ui(Math.PI*Lt),xt===1&&(U=null)}else if(D&&G)D.yaw+=oe*.27,Object.assign(n,ct(G,D.yaw,D.r,D.y));else{let Ve=ui(.42*n.y,18,139)*(He("ShiftLeft","ShiftRight")?2.45:1),ht=Ve/Cn(1,ko(Le,ge)),xt=1-Math.exp(-10*oe),Lt=be*xt;ue+=((ge*Mi(n.yaw)-Le*Ui(n.yaw))*ht-ue)*xt,le+=((-ge*Ui(n.yaw)-Le*Mi(n.yaw))*ht-le)*xt,ee+=(Qe*Ve*.81-ee)*xt,n.x+=ue*oe-Ui(n.yaw)*Mi(n.pitch)*Lt,n.y+=ee*oe+Ui(n.pitch)*Lt,n.z+=le*oe-Mi(n.yaw)*Mi(n.pitch)*Lt,be-=Lt,n.yaw=Zm(n.yaw)}n.x=ui(n.x,V-180,Me+180),n.z=ui(n.z,Ce-180,Oe+180),n.y=ui(n.y,Z(n.x,n.z),2280),n.pitch=ui(n.pitch,-1.549,-.045)}e.position.set(n.x,n.y,n.z),e.rotation.set(n.pitch,n.yaw,0,"YXZ"),e.updateProjectionMatrix(),e.updateMatrixWorld(),s().park.group.userData.sky=ui(cr(n.y/25)*25,24,168),!n.panel&&!j&&je()}function je(){let oe=innerWidth,V=innerHeight,Me=oe+"-"+V;if(!Y&&G===ke&&Me===Ke&&ci(ce-n.x)+ci(se-n.z)+ci(F-n.y)<.012&&ci(W-n.pitch)+ci(de-n.yaw)<7e-5||(ce=n.x,se=n.z,F=n.y,W=n.pitch,de=n.yaw,Ke=Me,ke=G,Y=!1,S.textContent=cr(n.y),w.style.transform="rotate("+n.yaw+"rad)",!T))return;let Ce=[],Oe=[],Le=ui(oe*.0085,13,17),ge=ui(oe*.032,22,84),Qe=ui(V*.045,18,68);g.hidden||Oe.push([ge-12,ge+364,V-Qe-385,V]),y.hidden||Oe.push([0,ge+325,0,V]);for(let Ve of z){let{x:ht,z:xt,top:Lt}=Ve,tn=R.set(ht,Lt+1.8,xt).project(e),_n=cr((tn.x+1)*oe*.5),Tt=cr((1-tn.y)*V*.5),Qt=ko(ht-n.x,xt-n.z);if(!(tn.z>0&&tn.z<1&&_n>14&&_n<oe-14&&Tt>(oe<801?129:Qe+84)&&Tt<V-Qe-56&&Qt<Cn(410,n.y*2.24)&&(!G||G===Ve||Qt<Cn(275,n.y*2.15)))){Ve.btn.hidden=!0;continue}Ve.u=_n,Ve.v=Tt,Ve.dist=Qt,Ve.score=(Ve===G?-1:Ve.rank)*1400+Qt,Ce.push(Ve)}Ce.sort((Ve,ht)=>Ve.score-ht.score);for(let Ve of Ce){let ht=Ve.u,xt=Ve.v,Lt=ki(260,Le*Ve.wide+26+(Ve.rank<2?12:0)),tn=Lt*.5,_n=ht-tn,Tt=ht+tn,Qt=xt+2,Kt=xt-Le*1.25-32,cn=_n<5||Tt>oe-5||Oe.some(rn=>_n<rn[1]&&Tt>rn[0]&&Kt<rn[3]&&Qt>rn[2]);if(cn&&Oe.some(rn=>ht>rn[0]-4&&ht<rn[1]+4&&xt>rn[2]-5&&xt<rn[3]+5)){Ve.btn.hidden=!0;continue}cn||Oe.push([_n-6,Tt+6,Kt-4,Qt+3]);let An=(Ve===G?"sky-sel ":"")+(Ve.rank<2?"sky-pin ":"")+(cn?"sky-spot":""),mr="translate3d("+ht+"px,"+(xt-(cn?0:13))+"px,0) translate(-50%,"+(cn?"-50%":"-100%")+")";Ve.btn.className!==An&&(Ve.btn.className=An),Ve.last!==mr&&(Ve.btn.style.transform=mr,Ve.last=mr),Ve.btn.hidden=!1}}function dt(oe){let V=s(),Me=n.y;t.fog&&(t.fog.density=ki(.00278,t.fog.density*.75)/(1+Me*.0054));let Ce=[.73,1,1.16][oe],Oe=Cn(440,ki(1830,(362+Me*1.74)*Ce)),Le=ki(.48*Oe,Cn(0,(Me-14)*Mi(n.pitch))),ge=n.x-Ui(n.yaw)*Le,Qe=n.z-Mi(n.yaw)*Le;for(let Ve of V.tiles){let ht=[Oe,Me<360?Cn(131,Oe*.46):0,Me<126?80:-1,Me<131?87:-1,Oe][Ve.tier];Ve.mesh.visible=ht>0&&(Ve.x-ge)**2+(Ve.z-Qe)**2<(ht+Ve.radius)**2}for(let Ve of t.children)if(Ve.isDirectionalLight&&Ve.castShadow){let ht=Ve.target.position;Ve.position.sub(ht),G?ht.set(G.x,G.base,G.z):ht.set(cr(ge),Cn(0,V.ground(ge,Qe)),cr(Qe)),Ve.position.add(ht)}}let it=()=>!!n.sky&&!n.panel;function ze(){$=null,n.sky&&(i.style.cursor="grab")}return i.addEventListener("pointerdown",oe=>{if(it()){if(i.focus({preventScroll:!0}),!y.hidden){Ae(!1);return}$={x:oe.clientX,y:oe.clientY,button:oe.button,dragged:!1},i.setPointerCapture?.(oe.pointerId),i.style.cursor="grabbing"}}),i.addEventListener("pointermove",oe=>{if(!it()||!$)return;let V=oe.clientX-$.x,Me=oe.clientY-$.y;if(!(!$.dragged&&ci(V)+ci(Me)<3))if($.dragged=!0,$.x=oe.clientX,$.y=oe.clientY,U=null,Ee(),$.button===0)n.yaw-=V*.004,n.pitch=ui(n.pitch-Me*.0037,-1.549,-.045);else{pe();let Ce=Cn(10,n.y)/innerHeight;n.x-=Ce*(V*Mi(n.yaw)+Me*Ui(n.yaw)),n.z-=Ce*(Me*Mi(n.yaw)-V*Ui(n.yaw))}}),i.addEventListener("pointerup",oe=>{if(it()&&$&&!$.dragged&&$.button===0&&!j){_.setFromCamera({x:oe.clientX/innerWidth*2-1,y:1-2*oe.clientY/innerHeight},e);let V=null,Me=1/0;for(let Ce of z){if(!_.ray.intersectBox(Ce.box,b))continue;let Oe=b.distanceTo(e.position);Oe<Me&&(Me=Oe,V=Ce)}V?Je(V):pe()}ze()}),addEventListener("blur",ze),i.addEventListener("pointercancel",ze),i.addEventListener("wheel",oe=>{it()&&(oe.preventDefault(),U=null,Ee(),be=ui(be-ui(oe.deltaY*(oe.deltaMode?14:1),-196,196)*n.y*.00155,-585,585))},{passive:!1}),d.addEventListener("input",ae),addEventListener("keydown",oe=>{if(it()){if(oe.target===d){if(oe.stopImmediatePropagation(),oe.isComposing)return;oe.code==="Escape"&&(oe.preventDefault(),Ae(!1)),oe.code==="Enter"&&(oe.preventDefault(),f(".sky-list section button")?.click());return}oe.repeat||(oe.code==="Escape"&&(j||G||!y.hidden)&&(oe.stopImmediatePropagation(),j?ne():y.hidden?(U=null,pe()):Ae(!1)),oe.code==="KeyB"&&L(),oe.code==="KeyC"&&ne(),oe.code==="Home"&&H())}},!0),p.addEventListener("click",oe=>{oe.stopPropagation();let V=oe.target.closest("button");if(!(!V||!it())){if(V.blur(),V.dataset.site!==void 0){Je(z[+V.dataset.site]);return}switch(V.dataset.sky){case"search":case"list":Ae(y.hidden);break;case"filter":E.setAttribute("aria-pressed",String(E.getAttribute("aria-pressed")!=="true")),ae();break;case"dismiss":Ae(!1);break;case"close":U=null,pe();break;case"home":H();break;case"pins":L();break;case"walk":Ye();break;case"room":G?.room&&(Ye(),o("interact"));break;case"orbit":if(D)Ee();else if(G){let{x:Me,z:Ce,y:Oe}=U?.goal||n,Le=Me-G.x,ge=Ce-G.z;D={yaw:zl(Le,ge),r:ko(Le,ge),y:Oe},M.setAttribute("aria-pressed","true"),M.querySelector("span").textContent="暂停"}break}}}),{start:Re,cancel:Pe,land:Ye,update:Ne,prepare:dt,overview:H,landing:Ue,choose:Je,get sites(){return z},get selected(){return G}}}var pd=Math.PI,md=pd/2,La=7993045,ur=1388096,No=14870758,fh={x:-68,z:8.3,ground:.046,step:2.06,depth:5.2},Vl=new un;function Cr(n,e,t,i,r=!0){let s=new Sr(e,t,i);return s.castShadow=r,s.receiveShadow=r,s.frustumCulled=!1,s.instanceMatrix.setUsage(ga),s.count=0,n.add(s),s}function ti(n,e,t,i,r=0,s=1,o=1,a=1,c,l=0){Vl.position.set(e,t,i),Vl.rotation.set(l,r,0,"YXZ"),Vl.scale.set(s,o,a),Vl.updateMatrix(),n.setMatrixAt(n.count,Vl.matrix),c!=null&&n.setColorAt(n.count,new ot(c)),++n.count}function gd(n){n.visible=!!n.count,n.visible&&(n.instanceMatrix.needsUpdate=!0)}function xd(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=new xi(t);return i.colorSpace=Mn,i.anisotropy=4,{mat:new Ut({map:i,toneMapped:!1}),ctx:t.getContext("2d"),map:i}}function Qm(n,e,t,i,r,s,o,a=0,c=null){let l=new gn(s,o);if(c){let u=l.attributes.uv;for(let p=0;p<4;p++)u.setXY(p,c[0]+c[2]*u.getX(p),c[1]+c[3]*u.getY(p))}let h=new st(l,e);return h.position.set(t,i,r),h.rotation.y=a,n.add(h),h}function Gl(n,e,t,i,r,s="#f4fafb",o="center",a=700){n.fillStyle=s,n.font=a+" "+r+'px "Microsoft YaHei", sans-serif',n.textBaseline="middle",n.textAlign=o,n.fillText(e,t,i)}function e1(n){let e=new Dt;e.name="下课潮 · 行人和车流",n.add(e);let t=new Map,i=[],r=[],s=xd(64,64),o=s.ctx.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(10,15,23,.46)"),o.addColorStop(.6,"rgba(12,19,27,.22)"),o.addColorStop(1,"rgba(13,20,28,0)"),s.ctx.fillStyle=o,s.ctx.fillRect(0,0,64,64),Object.assign(s.mat,{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});let a=Cr(e,new gn,s.mat,512,!1);r.push(a);let c=Ol(0).children[2],l=Cr(e,c.geometry,c.material,512);r.push(l);let h=Array.from({length:7},(g,y)=>{let[d,m]=Ol(y).children,S=Cr(e,d.geometry,d.material,96),w=Cr(e,m.geometry,m.material,96);return r.push(S,w),{frame:S,fork:w}}),u=0;function p(g,y,d,m,S,w,x,M,v,E=!1){let R=t.get(g);R||(R=i.pop()||Or(g),t.set(g,R),R.parent||e.add(R)),R.userData.tick=u,R.visible=!0,R.position.set(y,d,m),R.rotation.y=S,R.userData.animate({time:M+g*.123,dt:v,speed:w,ride:x,chat:E}),x||ti(a,y,d+.012,m,S,.944,1.01,1,null,-md)}function f(g,y,d,m,S,w=0){let{frame:x,fork:M}=h[g%7];ti(x,y,d,m,S),ti(a,y,d+.012,m,S,.96,2.2,1,null,-md);let v=Math.sin(S),E=Math.cos(S);ti(M,y-.56*v,d,m-.56*E,S);for(let R of[-.56,.48])ti(l,y+R*v,d+.218,m+R*E,S,1,1,1,null,w)}return{group:e,body:p,bike:f,begin(){u++;for(let g of r)g.count=0},end(){for(let[g,y]of t)y.userData.tick!==u&&(y.visible=!1,i.push(y),t.delete(g));for(let g of r)gd(g)}}}function t1(n){let{x:e,z:t,step:i,depth:r}=fh,s=new Dt;s.name="升华园 · 夜航充电棚",n.add(s);let o=new Zt,a=new Xt({roughness:.59,metalness:.15}),c=Cr(s,o,a,700),l=Cr(s,o,new Ut({toneMapped:!1}),100,!1),h=new dl(new Ds([[0,1.34,0],[.04,1.19,.13],[.14,.57,.18],[.2,.34,.46],[.23,.39,.68],[.24,.53,1.13],[.155,.54,1.27]].map(M=>new q(...M))),14,.018,6,!1),u=Cr(s,h,new Xt({color:2766394}),20),p=(M,v,E,R,b,_,A,N=0,B=0)=>ti(c,e+M,v,t+E,N,R,b,_,A,B),f=(M,v,E,R,b,_,A)=>ti(l,e+M,v,t+E,0,R,b,_,A);p(0,.005,0,27,.08,14.5,7831429);for(let M=-1;M<=1;M++)p(M*8,.048,0,.022,.006,14.4,4477788);for(let M of[-1,1]){p(0,.05,3.94*M,20.6,.01,3.11,4810088),p(0,.061,3.53*M,20.6,.014,.063,No),p(0,.065,M*6.68,20.6,.25,.44,9871266),p(0,.04,2.38*M,20.6,.025,.049,15064236),p(0,.068,M*7.03,26,.062,.16,No);for(let v=-5;v<=5;v++){let E=v*i;p(E,.062,M*5.08,.06,.018,3.1,No),v%2&&(p(E,.31,M*6.73,.36,.56,.38,16759127),p(E,.36,M*6.73,.37,.12,.39,ur),p(E,1.78,M*6.73,.165,2.82,.21,No),p(E,2.79,M*5.21,.14,.14,3.45,ur,0,M*.123),p(E,2.53,M*6.13,.117,.1,1.35,ur,0,M*.683))}p(0,1.18,M*6.72,20.5,1.99,.07,2971996),p(0,2.636,M*3.52,20.81,.13,.175,ur),p(0,2.826,M*5.246,20.97,.097,3.96,12569299,0,M*.126);for(let v=0;v<39;v++)p((v-19)*.547,2.91,M*5.246,.044,.126,3.97,9018019,0,M*.126);if(p(0,2.102,M*6.401,20.72,.257,.17,ur),f(0,2.55,M*3.52,20.66,.045,.12,16381672),f(0,2.08,M*6.289,20.6,.059,.046,La),M===1)for(let v=-5;v<=5;v++)p(v*1.81,.064,0,.74,.012,.063,No);for(let v of[-1,1])for(let E of[-1,1])p(v*11.67,.052,M*1.38+E*.13,.62,.018,.077,No,-M*E*.51)}let g=[];for(let M of[-8.24,0,8.24]){for(let E of[-1,1])p(M,2.888,E*3.422,.114,.72,.123,ur),p(M,2.977,E*3.023,.087,.074,1.155,ur,0,-E*.478);p(M,3.24,0,.151,.122,6.965,ur),p(M,3.136,0,.427,.107,1.64,7306115),f(M,3.07,0,.393,.033,1.574,16772824);let v=new Xi(16771785,18,10,1.8);v.position.set(e+M,3.01,t),s.add(v),g.push(v)}let{mat:y,ctx:d,map:m}=xd(1024,640),S=Cr(s,o,new Ut({toneMapped:!1}),80,!1),w=[];for(let M=0;M<20;M++){let v=M<10?-1:1,E=v<0?0:pd,R=(M%10-4.5)*i;p(R,1.062,v*6.58,.16,1.707,.241,ur),p(R,1.28,v*6.411,.49,.72,.253,No),p(R,1.39,v*6.274,.389,.321,.04,ur),p(R,1.09,v*6.26,.238,.177,.062,2375252),f(R,1.483,v*6.235,.28,.05,.028,La),p(R,2.215,v*3.597,1.94,.738,.119,ur),Qm(s,y,e+R,2.185,t+v*3.531,1.865,.632,E,[M%4*.25,.8-.2*Math.floor(M/4),.25,.2]),w.push({x:e+R,z:t+v*r,yaw:E,side:v,sign:(v<0?"A":"B")+String(M%10+1).padStart(2,"0")})}function x(M,v){let E=1-pn.smoothstep(Math.sin((v-6)*pd/12),-.15,.15);for(let b of g)b.intensity=1.2+24*E;let R=!1;S.count=u.count=0,M.forEach((b,_)=>{let{x:A,z:N,side:B,sign:z,yaw:G}=w[_],T=b.state,U={free:"#7df6c1",full:"#73d6ff",busy:"#ffb871",leave:"#b4c5d2",arrive:"#f7c3b6",mine:"#9cfcab"}[T],D={free:"空闲",full:"已满",busy:"充电",leave:"驶离",arrive:"入位",mine:"我的车"}[T],$=Math.min(100,Math.floor(b.battery)),Q=T==="full"||T==="busy"||T==="mine";Q&&ti(u,A,.01,t+B*6.25,G),ti(S,A,1.34,t+B*6.235,0,.197,.088,.042,U),ti(S,A,1.85,t+B*3.484,0,1.865,.049,.018,U),(T==="free"||T==="mine")&&(ti(S,A,.075,t+B*3.82,0,1.66,.02,.19,U),ti(S,A,2.905,t+B*3.51,0,.42,.45,.187,U));let be=T+(Q?$:"");w[_].key!==be&&(R=!0,w[_].key=be,d.save(),d.translate(_%4*256,Math.floor(_/4)*128),d.fillStyle="#0b1e2a",d.fillRect(0,0,256,128),d.fillStyle=U,d.fillRect(11,12,4,100),Gl(d,z,27,37,39,"#ecf2f7","left"),Gl(d,D,242,38,T==="mine"?31:39,U,"right"),Q?(d.fillStyle="#284255",d.fillRect(25,85,116,15),d.fillStyle=U,d.fillRect(25,85,1.16*$,15),Gl(d,$+"%",240,93,31,U,"right")):Gl(d,T==="free"?"可接入":"请让行",135,92,31,U),d.restore())}),R&&(m.needsUpdate=!0),gd(S),S.instanceColor.needsUpdate=!0,gd(u)}return{group:s,cells:w,show:x}}var hh=[[8,-125.4],[2,-123.6],[-8,-120.6],[-18,-117.9],[-32,-115.8],[-48,-114],[-69,-113.25],[-99,-114.6],[-120,-115.3],[-134,-115],[-162,-113.6],[-180,-111.7],[-194,-110]];function Ni(n){let e=1;for(;e<hh.length-1&&n<hh[e][0];)e++;let[t,i]=hh[e-1],[r,s]=hh[e];return i+(s-i)*(n-t)/(r-t)}var Si=-162;function n1(n){let e=new Dt;e.name="升华公寓 · 导行灯",n.add(e);let{mat:t,ctx:i}=xd(768,128);i.fillStyle="#103746",i.fillRect(0,0,768,128),i.fillStyle="#88f1cd",i.fillRect(12,12,9,104),Gl(i,"升华公寓    34 栋",384,66,78),Qm(e,t,Si,3.96,Ni(Si),6.7,1.12,md);let r=new Zt,s=Cr(e,r,new Xt({color:ur}),6),o=Cr(e,r,new Ut({toneMapped:!1}),128,!1);ti(s,Si-.11,3.96,Ni(Si),0,.18,1.3,7.16);for(let l of[-1,1])ti(s,Si,1.87,Ni(Si)+l*3.59,0,.19,3.76,.19),ti(o,Si+.11,1.87,Ni(Si)+l*3.59,0,.035,3.76,.119,La),l===1&&ti(o,Si,3.28,Ni(Si),0,.156,.053,7.16,La);for(let l=0;l<14;l++)ti(o,Si,.092,Ni(Si)-3.24+.5*l,0,1,.03,.25,La);let a=[[-30,-2.22],[-60,1.82],[-90,-2.22],[-120,1.92]],c=a.map(([l,h])=>{let u=Cr(e,r,new Ut({toneMapped:!1}),16,!1);for(let p of[-1,1])for(let f=0;f<3;f++){let g=l+f*.92;ti(u,g,.092,Ni(g)+h+p*.53,p*.533,.25,.034,1.25,La)}return u});return{group:e,markers:a,show(l,h){c.forEach((u,p)=>{u.visible=p>=l,u.material.color.setScalar(l===p?.87+.13*Math.sin(6*h):.65)})}}}var Rr=Math.PI/2,Hl=Math.sin,dh=Math.cos,ph=(n,e,t)=>Math.max(e,Math.min(n,t)),Wl=(n,e,t)=>n+(e-n)*t,yd=n=>n*n*(3-2*n),{x:ys,z:Ir,ground:k_}=fh,Xl={charge:["最后一个插座",50,`升华园的车棚几乎满了。W 前行，A / D 或鼠标转向，空格刹车。靠近一侧的桩，看清编号按 E。

绿灯可直接接入。蓝灯表示已经充满，按 E 拔下插头，等车主挪开，再按 E 接上自己的车。橙灯还在充，不要拔。

50 秒内让电量恢复到 20%。同学也会抢空位，听到铃声留意两侧。`],traffic:["下课高峰",64,`从三教旁的路口向西骑，64 秒内穿过车流，到升华公寓 34 栋的绿色终点。

W 加速，空格刹车，鼠标或 A / D 转向。人多时按 B 打铃，请前方同学让出空隙。

路上有四组薄荷绿箭头，骑过一组多得 6 枚校园币。没赶上也能回宿舍。`]};function N_(n){let e=Math.floor(Math.random()*10);return n.cells.map((t,i)=>{let r=(i*7+e)%20,s=r===0?"free":r===1||r===12?"full":"busy",o=s==="free"?3.6:s==="full"?4.2+i%3:1.3+r*1.14;return{...t,i,state:s,timer:o,battery:s==="full"?100:s==="free"?0:100-o*3.7,id:1+(i+e)%6,priority:0}})}function F_(){let n=[];for(let e=0;e<5;e++){let t=[1.53,3.07,2.21,3.83,1.26][e],i=-69*t-11-Math.random()*3;for(;i<198;){i>-4&&i<2.6&&(i=2.6+Math.random()*2.1);let r=e>0&&e<4;n.push({id:n.length+1,lane:e,ride:r,u:i,speed:t,v:(e-2)*1.36}),i+=r?2.72+Math.random()*2.54:1.66+Math.random()*2.39}}return n}function i1(n,e,{play:t,toast:i,dialog:r,save:s,ride:o,stop:a,crowd:c,travel:l,zone:h,ground:u}){let p,f,g,y=T=>e.flags["rush_"+T],d=T=>y(T)?"最快 "+y(T).toFixed(1)+" 秒":"尚未通关",m=(T,U)=>h().ground(T,U);function S(T){if(!Xl[T])return;let[U,,D]=Xl[T];r(U,D+`

`+d(T)+"　·　X 退出挑战",[{label:"开始挑战",run:()=>w(T)},{label:"先逛逛",run:()=>{}}])}async function w(T){let U=e.campuses.find(le=>le.id==="lunan");if(!U||!Xl[T])return;let D=U.places.findIndex(le=>le.name==="升华园");if((e.id!==U.id||e.room||e.lap||e.seated||e.rush||e.item||e.jump||e.ride||Math.hypot(e.x+65,e.z+64)>250)&&await l(U,D<0?0:D),e.id!==U.id||e.room||e.lap||e.seated)return;e.rush&&x(!0),e.ride&&a(),p||=e1(n),p.group.visible=!0;let $=T==="charge",Q=$?ys+11.76:1.2,be=$?Ir:Ni(Q),ue=$?Rr:Rr+.287;if(Object.assign(e,{x:Q,z:be,y:m(Q,be),yaw:ue,drive:ue,pitch:-.02,turn:0,speed:0,velocity:0,jump:0,vy:0,item:0,nav:null,focus:null,target:null,prompt:""}),c.reset(e,h()),u(e.y),o(),!e.ride){p.group.visible=!1,i("请重新进入升华园后重试");return}let ee=e.rush={kind:T,t:0,limit:Xl[T][1],actors:[],warn:0,nextBell:0,tip:"",tipEnd:0};$?(f||=t1(n),f.group.visible=!0,ee.slots=N_(f),ee.departures=[],ee.prefer=null,ee.walkers=Array.from({length:14},(le,j)=>({x:ys+(j%2?1:-1)*(j*1.95-13.65),side:j%2?1:-1,v:1.47})),e.pitch=-.07,i("靠向左排或右排　·　E 接线　·　空格刹车")):(g||=n1(n),g.group.visible=!0,Object.assign(ee,{flow:F_(),next:0,bonuses:0,split:2,yieldUntil:-1}),e.pitch=-.105,i("沿路西行至绿色终点　·　B 打铃请人让路")),t("bell"),G(0,0)}function x(T=!1){let U=e.rush;if(U){if(e.rush=null,p.group.visible=!1,f&&(f.group.visible=!1),g&&(g.group.visible=!1),U.dock&&!e.ride){let D=U.dock.slot;Object.assign(c.bikes[0],{active:!0,owner:null,x:D.x,y:m(D.x,D.z),z:D.z,yaw:D.yaw})}e.y=m(e.x,e.z),u(e.y),Object.assign(e,{challenge:"",prompt:"",target:null,objective:"",speed:0,velocity:0,turn:0}),T||i("挑战已结束，继续自由探索")}}function M(T){let U=e.rush,D=U.kind,$=T&&(!y(D)||U.t<y(D)),Q=T?32+($?18:0)+6*(U.bonuses||0):0;T&&(e.coins+=Q,$&&(e.flags["rush_"+D]=U.t),e.flags["rush_"+D+"_wins"]=(e.flags["rush_"+D+"_wins"]||0)+1,s());let be=D==="charge"?T?U.dock.slot.sign+" 号桩已接通，你的电瓶车恢复到 20% 电量。":"先看蓝灯。已满的车可以挪走，空位会为你短暂保留。":T?"顺利回到升华公寓 34 栋。通过 "+U.bonuses+" / 4 组奖励箭头。":"距离宿舍还剩 "+Math.ceil(Math.max(0,e.x-Si))+" 米。下次早点按 B，顺着空隙穿过去。";x(!0),t(T?"scan":"switch"),i(""),r(T?D==="charge"?"充上电了！":"到宿舍了！":"时间到了",be+`

`+(T?"用时 "+U.t.toFixed(1)+" 秒　·　+"+Q+` 校园币
`:"")+($?"刷新纪录！　":"")+d(D),[{label:"再试一次",run:()=>w(D)},{label:D==="charge"?"挑战下课高峰":"挑战充电桩",run:()=>S(D==="charge"?"traffic":"charge")},{label:"继续逛校园",run:()=>{}}])}function v(T,U=2.1){let D=e.rush;D.tip=T,D.tipEnd=D.t+U}function E(){let T=e.rush;if(!T||T.kind!=="traffic"||T.nextBell>T.t)return;let U=e.z-Ni(e.x);T.split=ph(Math.round(U/1.1+2.5),1,4),T.yieldUntil=T.t+3.2,T.nextBell=T.t+5.8;let D=(T.split-2.5)*1.1-U;v("同学正在让行　·　"+(Math.abs(D)<.32?"沿空隙通过":D<0?"向右靠一点":"向左靠一点"),2.4)}function R(T,U){let D=e.rush;if(!D)return!0;if(D.kind==="charge"){if(D.dock||Math.abs(T-ys)>12.87||Math.abs(U-Ir)>2.04)return!1}else if(T>4.4||Math.abs(U-Ni(T))>3.35)return!1;for(let $ of D.actors){let Q=Math.abs(T-$.x),be=U-$.z,ue=$.ride?1.47:.92,ee=$.ride?.692:.625;if(Q>ue||Math.abs(be)>ee)continue;let le=(Q/ue)**2+(be/ee)**2;if(le<1&&le<((e.x-$.x)/ue)**2+((e.z-$.z)/ee)**2)return D.warn=D.t+.67,!1}return!0}function b(T,U){let D=e.rush;T.state="leave",T.timer=1.18,T.priority=U?5.6:0,U&&(v("等车主移开，再按 E 接线"),t("switch"),D.prefer=T)}function _(T){let U=e.z-Ir,D=Math.abs(U)>.48?Math.sign(U):Math.abs(dh(e.yaw))>.29?-Math.sign(dh(e.yaw)):0,$=Math.round((e.x-ys)/fh.step+4.5);return $<0||$>9||!D?null:T.slots[(D>0?10:0)+$]}function A(){let T=e.rush;if(!T||e.panel)return;if(T.kind==="traffic"){v("先骑回宿舍　·　按 X 可退出");return}if(T.dock)return;let U=_(T);if(!U){v("靠向一侧，停在有编号的桩旁");return}if(U.state==="full"){b(U,!0);return}if(U.state!=="free"){v({busy:"还在充电，看看别的桩吧",arrive:"同学抢先一步，换个桩试试",leave:"正在挪车，等绿灯再按 E"}[U.state],1.8),t("click");return}t("switch");let D=Math.min(12.6+U.side*(U.x-ys),4.4*U.timer);T.departures.push({x:U.x-U.side*D,z:Ir+U.side*2.85,id:U.id,side:U.side,i:U.i}),U.state="mine",U.battery=3,U.id=0,T.dock={x:e.x,z:e.z,yaw:e.yaw,slot:U,at:T.t},T.tipEnd=0,e.velocity=e.speed=e.turn=0}function N(T){let U=T.dock,D=U.slot,$=ph((T.t-U.at)/.88,0,1);if($<1){let Q=yd($),be=D.yaw-U.yaw;e.x=Wl(U.x,D.x,Q),e.z=Wl(U.z,D.z,Q),e.yaw=e.drive=U.yaw+Q*Math.atan2(Hl(be),dh(be)),e.velocity=e.speed=e.turn=0}else e.ride&&(e.vehicle.active=!1,e.vehicle.mesh.visible=!1,Object.assign(e,{x:D.x,z:Ir+D.side*1.21,vehicle:null,ride:!1,pitch:-.061,yaw:D.yaw,velocity:0,speed:0,turn:0}),t("bell")),D.battery=ph(3+(T.t-U.at-.88)*7,3,20);e.objective=D.sign+" 接入中　·　电量 "+Math.floor(D.battery)+" / 20%"}function B(T,U,D){T.dock&&N(T);let $=0,Q=0,be=k_+.015;for(let ue of T.slots){let{x:ee,z:le,yaw:j,side:ce}=ue;if(ue.timer-=U,ue.priority=Math.max(0,ue.priority-U),ue.state==="busy"?(ue.battery=Math.min(100,ue.battery+3.7*U),(ue.battery>=100||ue.timer<=0)&&(ue.state="full",ue.battery=100,ue.timer=2.1+Math.random()*3.3)):ue.state==="full"?ue.timer<0&&b(ue,!1):ue.state==="leave"?ue.timer<=0&&(T.departures.push({x:ee,z:Ir+ce*2.85,id:ue.id,side:ce,i:ue.i}),ue.state="free",ue.timer=Math.max(ue.priority,1.1+Math.random()*2.8),Math.abs(ee-e.x)<7&&!T.dock&&t("bell")):ue.state==="free"?ue.timer<=0&&(ue.id=1+(ue.id+Math.floor(Math.random()*5))%6,ue.state="arrive",ue.timer=.88,ue.battery=8+Math.random()*24):ue.state==="arrive"&&ue.timer<=0&&(ue.state="busy",ue.timer=(100-ue.battery)/3.7),ue.state==="full"&&Q++,ue.state==="free"){$++;let se=Math.min(12.6+ce*(ee-ys),4.4*ue.timer),W=ee-ce*se;p.bike(ue.id,W,be,Ir+ce*2.85,-ce*Rr,-se/.218),p.body(101+ue.i,W,be,Ir+ce*2.85,-ce*Rr,se<4.4*ue.timer?0:4.4,!0,D,U)}else if(ue.state==="leave"||ue.state==="arrive"){let se=ue.state==="leave"?yd(1-ue.timer/1.18):yd(ue.timer/.88),W=Wl(le,Ir+ce*2.85,se),de=j+se*Rr;p.bike(ue.id,ee,be,W,de,se*6),p.body(101+ue.i,ee,be,W,de,1.9,!0,D,U)}else(ue.state!=="mine"||!e.ride)&&(p.bike(ue.id,ee,be,le,j),ue.state!=="mine"&&(ue.i%3===0||ue.state==="full")&&p.body(101+ue.i,ee+.688,be,le+ce*.274,Rr-.21*ce,0,!1,D,U,!0))}for(let ue=T.departures.length-1;ue>=0;ue--){let ee=T.departures[ue];if(ee.x+=ee.side*4.4*U,Math.abs(ee.x-ys)>13){T.departures.splice(ue,1);continue}p.bike(ee.id,ee.x,be,ee.z,-ee.side*Rr,-T.t*19.85),p.body(ee.i+157,ee.x,be,ee.z,-ee.side*Rr,4.4,!0,D,U)}for(let ue=0;ue<T.walkers.length;ue++){let ee=T.walkers[ue],le=ee.side,j=(e.x-ee.x)*le,ce=(e.z-Ir)*le,se=j>-1.5&&j<3.7&&ce>.49,W=ce<1.4?2.13:.63,de=se?W:1.47+.09*Hl(ue+.94*D);ee.v=Wl(ee.v,de,1-Math.exp(-U*4.6));let F=1.14+ue%2*.24;j>.02&&j<1.12&&Math.abs(ee.v-ce)<.71&&(F=0),ee.x+=le*F*U,(ee.x-ys)*le>13.55&&(ee.x=ys-13.55*le);let Ke=ee.x,ke=Ir+le*ee.v;T.actors.push({x:Ke,z:ke,ride:!1}),p.body(ue+32,Ke,be,ke,-le*Rr,F,!1,D,U)}if(f.show(T.slots,e.hour),!T.dock){let ue=_(T),ee=T.prefer?.priority>0?T.prefer.sign+" 留位 "+T.prefer.priority.toFixed(1)+" 秒":"绿灯 "+$+"　·　蓝灯 "+Q;if(e.objective=ee+"　·　靠边按 E　·　X 退出",ue){let le={free:"接上我的车",busy:"充电中 "+Math.floor(ue.battery)+"%",full:"已满，拔下插头",arrive:"有人入位",leave:"等待挪车"}[ue.state];e.prompt=ue.sign+"　"+le}}}function z(T,U,D){let $=-e.x,Q=e.z-Ni(e.x),be=T.yieldUntil>T.t,ue=e.quality==="流畅"?30:e.quality==="精致"?58:41,ee=Hl(e.yaw),le=ee>.59?-10:-ue,j=ee<-.59?10:ue;for(let de of T.flow){let F=de.u-$,Ke=de.lane,ke=T.flow[de.id];if(F>j+6||F<le-6){let ct=ke?.lane===Ke?ke.u-(de.ride?2.09:1.28):1/0;de.u+=Math.max(0,Math.min(U*de.speed,ct-de.u));continue}let Y=be&&F<22&&F>-3,Te=.083*Hl(D*1.85+de.id),ye=Y?(Ke-2)*1.08+(Ke<T.split?-.58:.58):(Ke-2)*1.36+Te,Ae=de.speed*(1+.24*Hl(T.t*1.33+Ke*1.38));if(ke?.lane===Ke&&(Ae=Math.min(Ae,Math.max(0,(ke.u-de.u-(de.ride?2.09:1.28))*3.2))),F<=0&&Math.abs(de.v-Q)<.79&&(Ae=Math.min(Ae,Math.max(0,(-F-(de.ride?1.69:1.15))*4))),de.u+=Ae*U,F<le||F>j||de.u<-5.6)continue;Math.abs(F)<1.48&&Math.abs(ye-Q)<.74&&(ye=Q+(de.v>=Q?.76:-.76)),de.v=Wl(de.v,ye,1-Math.exp(-U*6.5));let ae=-de.u,Ee=Ni(ae)+de.v,pe=m(ae,Ee);if(pe<-1||de.u>184)continue;let Je=Rr+Math.atan((Ni(ae-.6)-Ni(ae+.6))/1.2);Math.abs(F)<4&&T.actors.push({x:ae,z:Ee,ride:de.ride}),p.body(de.id+210,ae,pe,Ee,Je,Ae,de.ride,D,U),de.ride&&p.bike((de.id*5+Ke)%7,ae,pe,Ee,Je,-de.u/.218)}let ce=g.markers[T.next];ce&&e.x<=ce[0]&&(Math.abs(Q-ce[1])<1.27&&(T.bonuses++,t("hit"),v("顺路奖励　+6 校园币",1.37)),T.next++),g.show(T.next,D);let se=Math.ceil(e.x-Si),W=T.nextBell-T.t;e.objective="34 栋 "+Math.max(0,se)+" m　·　奖励 "+T.bonuses+"/4　·　"+(W>0?"车铃 "+W.toFixed(1)+"s":"B 打铃")+"　·　X 退出",dh(e.yaw-Rr)<0?e.objective="方向反了，掉头向西":T.warn>T.t?e.objective="先刹车，轻转向找空隙　·　"+(W>0?"车铃 "+W.toFixed(1)+"s":"按 B 打铃"):ce&&e.x-ce[0]<17&&(e.objective+=ce[1]>0?"　← 左侧奖励":"　右侧奖励 →")}function G(T,U){let D=e.rush;if(!D)return;if(e.room||e.id!=="lunan"||!e.ride&&!D.dock){x(!0);return}for(let Q of c.list)Q.mesh.visible=!1;for(let Q of c.bikes)Q!==e.vehicle&&(Q.mesh.visible=!1);D.t+=T,D.actors.length=0;let $=D.kind==="charge";e.velocity=ph(e.velocity,-2.45,$?2.75:6.2),e.place=Xl[D.kind][0],e.focus=null,e.prompt="",e.target=null,p.begin(),$?B(D,T,U):z(D,T,U),p.end(),D.tipEnd>D.t&&(e.objective=D.tip),e.challenge=Math.max(0,D.limit-D.t).toFixed(1)+" s",T>0&&(($?D.dock?.slot.battery>=20:e.x<=Si)?M(!0):D.t>=D.limit&&M(!1))}return{ask:S,begin:w,cancel:x,pass:R,interact:A,bell:E,update:G}}var Ks=[[9,"课间的后排",`林遥把一张乐谱翻过来，背面是刚才的受力图。
“最后那步我没跟上，你待会儿赶时间吗？”`,[["“你先说说卡在哪儿？”",2,"她把笔递过来。“就是这根箭头，刚才一直画反了。”你们在纸上给列车添了两只翅膀。"],["把笔记留给她，晚点再聊。",1,"“那我先拍下来，谢啦。晚上我在图书馆还你。”"],["“这么简单都不会？”",-2,"她合上笔记。“没事，我再听一遍回放。”"]]],[2,"借书单",`图书馆西门，林遥抱着两本厚书，压低声音说，
“草地音乐会想让我弹开场曲。我有点怕，能陪我练一次吗？”`,[["“我替你报了名，大家都等着呢。”",-2,"“我只是想先试一试。”她收起借书单，没再接话。"],["“我在门外等你。练哪段、弹多久都听你的。”",2,"“那就四个音吧，别笑我。”她哼了一小段，你在借书单上画了四颗星。"],["“今晚有事，明天一起去 D 座？”",1,"“好，那我把谱子留一份给你。”她把时间写在书签上。"]]],[6,"午餐高峰",`一食堂门口的雨越下越大。林遥收到一条消息，排练室临时被占了。
“今天想一个人静一会儿。”`,[["追着问清每件事。",-2,"她退到屋檐下。“我说了，想先自己待会儿。”"],["把伞留下，发消息说随时能找你。",2,"傍晚，一段四小节的录音发了过来。最后一个音落下，你听见了雨。"],["“好，等你有空再联系。”",1,"雨小了。手机亮了一下，是一枚小小的音符。"]]],[4,"散场以后",`玉带河畔，最后一首曲子刚刚结束。
“我好像弹错了一个音，但刚才真的很开心。”`,[["“我把失误那段发到大群了。”",-3,"她请求你撤回那段录音。人群散去，她也离开了。"],["“开心就好。要不要一起去坡上看晚霞？”",2,"她低头看着水里的灯。风吹起乐谱的一角。"],["“下次演出见，我先去还琴。”",0,"你们相互挥了挥手，朝不同的方向走去。"]]]],vd=["各自的路","下一首歌","同一片晚霞"],wi=(n,e)=>({label:n,run:e}),Un={x:105,z:100,yaw:-1.06};function ql(n,e){let t=((n-Un.x)/10.6)**2+((e-Un.z)/8.2)**2;return t>=1?0:2.12*(1-pn.smoothstep(t,.03,1))}function B_(){let n=new Dt,e=new gn(21.2,16.4,75,60).rotateX(-Math.PI/2),t=e.attributes.position,i=[],r=new ot;for(let f=0;f<t.count;f++){let g=t.getX(f),y=t.getZ(f),d=ql(Un.x+g,Un.z+y);t.setY(f,d-.016),r.setHex(7377724).multiplyScalar(.8+.23*Math.sin(g*1.4)*Math.cos(1.55*y)+.09*Math.sin(f*119)),i.push(...r)}e.setAttribute("color",new St(i,3)),e.computeVertexNormals();let s=new st(e,new Xt({vertexColors:!0}));s.receiveShadow=!0,s.name="坡地 · 草坪",n.add(s);let o=new Dt;o.rotation.y=Un.yaw,n.add(o);let a=new Zt(1,1,1),c=new Xt({color:7751982}),l=new Xt({color:2505538});function h(f,g,y,d,m,S,w){let x=new st(a,w);x.position.set(f,g+2.12,y),x.scale.set(d,m,S),x.castShadow=x.receiveShadow=!0,o.add(x)}for(let f=0;f<5;f++)h(0,.42,-.23+f*.114,2.44,.072,.104,c);for(let f=0;f<2;f++)h(0,.565+.147*f,.247,2.44,.117,.063,c);for(let f of[-1,1])h(f*1.03,.15,0,.102,.57,.46,l),h(f*1.03,.334,.29,.065,.92,.08,l);let u=new Sr(new is(.035,.21,4),new Ri({color:7510086}),2e3),p=new un;for(let f=0;f<2e3;f++){let g=f*2.39996,y=Math.sqrt((f+1)/2e3)*.72+.2,d=10.57*y*Math.sin(g),m=8.18*y*Math.cos(g);p.position.set(d,ql(d+Un.x,m+Un.z)+.024,m),p.rotation.set(.29*Math.cos(f),g,.65*Math.sin(g)),p.scale.set(1,.44+.36*Math.sin(f*3.13),1),p.updateMatrix(),u.setMatrixAt(f,p.matrix)}return n.add(u),n.position.set(Un.x,0,Un.z),n}function r1(n,e,{travel:t,toast:i,play:r,dialog:s,save:o,seat:a,zone:c,ground:l}){let h=e.campuses.find(T=>T.id==="xiaoxiang"),u=e.flags.slope??={step:0,score:0,done:!1,active:!1,ends:[],path:[]},p=Or(3),f=B_();p.visible=f.visible=!1,n.add(p,f);let g=new q,y=T=>[Un.x+T*Math.cos(Un.yaw),Un.z-T*Math.sin(Un.yaw),Un.yaw],d=!1,m=0,S=-1;function w(T){if(T.H.id!=="xiaoxiang"||T.hill)return;T.hill=!0;let U=T.ground;T.ground=(D,$)=>{let Q=ql(D,$);return Q>0?Q:U(D,$)}}function x(){d=!1,S=-1,p.visible=!1,e.storyText=""}function M(T=!1){if(e.ride)return i("先停车，再到长椅旁坐下");d=T,e.item=0,e.first=!1,e.cycle=!1,e.weather="晚霞",e.hour=18.28,a(y(T?-.45:0)),e.y=ql(e.x,e.z),e.seated.outdoor=!0,l(e.y),e.pitch=-.056,e.yaw+=.33,m=0,S=0,r("bell"),o(),i(T?"林遥把借书单折成一只小船。　·　E 起身":"坐看晚霞　·　移动鼠标环顾　·　E 起身")}function v(){let T=u.ends.includes(2);s("情人坡","长椅面朝玉带河。坐下后可以转动视角，按 V 切换人称。"+(e.flags["club.studio"]?`
已解锁音乐会安可曲。`:""),[wi("坐下来等晚霞",()=>M()),...T?[wi("邀请林遥一起看风景",()=>M(!0))]:[],wi("继续走走")])}function E(){if(e.seated&&a(null),e.id==="xiaoxiang"&&!e.room&&!e.ride&&!e.lap&&vn(e,Un)<14)return v();t(h,5).then(()=>{e.id==="xiaoxiang"&&(e.nav={name:"坡顶长椅",...Un},e.yaw=Math.atan2(e.x-Un.x,e.z-Un.z),e.pitch=.074,i("沿草坡走到长椅，按 E 坐下"))})}function R(T){u.done=!0,u.active=!1,u.result=T,u.ends.includes(T)||(u.ends.push(T),e.coins+=[6,18,36][T]),o(),x();let U=["林遥在走廊把伞还给你。你们后来仍在同一间教室上课，但那张乐谱没有再翻到背面。","“下次我们和乐队一起去吧。”第二周，你收到了印着四颗星的节目单。你们成了会互相留座的朋友。","“好。那四个音，我其实是写给你的。”她收起谱子，牵着你的手往坡上走。"][T];s("晚风有信 · "+vd[T],U+`

已解锁 `+u.ends.length+" / 3 个结局。",[...T===2?[wi("一起坐下看晚霞",b)]:[],wi("重读故事",N),wi("回到校园")])}async function b(){await t(h,5),e.id==="xiaoxiang"&&M(!0)}function _(){if(!u.active||u.done||!Ks[u.step]||e.ride)return;let T=u.step,[U,D,$,Q]=Ks[T];e.storyDialog=g.clone(),s("林遥　·　"+D,$,Q.map(([be,ue,ee],le)=>wi(be,()=>{if(u.step!==T)return;if(u.score+=ue,u.path.push(le),u.step++,r("note",{index:ue>0?5:1}),u.step===4){let ce=u.score>=5&&le===1?2:u.score<=0||le===0?0:1;return R(ce)}o();let j=h.places[Ks[u.step][0]];e.nav=j,s(D,ee+`

下一幕　`+j.name+" · "+Ks[u.step][1],[wi("前往"+j.name,A),wi("沿导航自己走")])})))}async function A(){let T=u.step,U=Ks[T];U&&(await t(h,U[0]),!(e.id!=="xiaoxiang"||u.step!==T)&&(e.weather=["晴日","晴日","雷暴","晚霞"][T],e.hour=[9.2,15.52,12.75,17.83][T],e.cycle=!1,e.first=!0,e.pitch=-.065,e.yaw+=.03,o(),i("靠近林遥，按 E 交谈　·　已自动保存")))}function N(){Object.assign(u,{step:0,active:!0,done:!1,path:[],score:0}),o(),A()}function B(T){if(T==="hill")return E();let U=u.ends.length?`
已收集　`+u.ends.map(D=>vd[D]).join(" / "):"";s("晚风有信",`四次相遇，从 A 座的最后一排开始。听一听同学林遥说的话，你的选择会改变最后的邀请。

`+(u.done?"上次结局　"+vd[u.result]:u.active?"进度　"+(u.step+1)+" / 4　·　"+Ks[u.step][1]:"故事中的人物和事件均为虚构。")+U,[...u.active?[wi("继续 · "+h.places[Ks[u.step][0]].name,A),wi("暂停故事，保留进度",()=>{u.active=!1,e.nav=null,o(),x()})]:!u.done&&u.step?[wi("继续上次进度",()=>{u.active=!0,o(),A()})]:[],...u.ends.includes(2)?[wi("重温双人晚霞",b)]:[],wi(u.step?"从头重玩，保留结局":"开始故事",()=>u.step&&!u.done?s("重读故事","清除本次选择，保留所有已收集的结局。",[wi("确认重读",N),wi("返回",()=>B("story"))]):N())])}function z(T){if(e.id!=="xiaoxiang")return;vn(e,Un)<4.5&&T("special",{run:v},"情人坡 · 坐看晚霞",-1),p.visible&&!d&&vn(e,g)<4.4&&T("special",{run:_},"和林遥交谈",-2)}function G(T,U){if(e.storyText="",p.visible=!1,f.visible=e.id==="xiaoxiang"&&!e.room&&(!e.sky||vn(e,Un)<400),!f.visible||e.sky||e.lap||e.rush)return;let D=e.seated?.outdoor;if(D){if(S>=0){m+=T;let ue=e.flags["club.studio"]?[0,2,4,2,1,3,5,4,2,4,5,7,5,2,1,0]:[0,2,4,2];m>=S*.51+.48&&S<ue.length&&r("note",{index:ue[S++]})}if(!d)return;let[$,Q,be]=y(.45);p.position.set($,ql($,Q),Q),p.rotation.y=be+.12*Math.sin(U*.8),e.storyText="晚风有信　·　同一片晚霞"}else{if(!u.active||u.done)return;let $=h.places[Ks[u.step][0]];if(e.storyText="晚风有信　"+(u.step+1)+" / 4　·　"+$.name+" 找林遥　"+Math.round(vn(e,$))+" m",vn(e,$)>58)return;let Q=c().near($.x-2.07*Math.sin($.yaw+.34),$.z-2.07*Math.cos($.yaw+.34),.29,4);if(!Q)return;g.set(Q[0],Q[2],Q[1]),p.position.copy(g),p.rotation.y=Math.atan2(g.x-e.x,g.z-e.z)}p.visible=!0,p.userData.animate({time:U,dt:T,sit:!!D,chat:e.panel==="dialog"})}return{menu:B,target:z,update:G,attach:w,stop:x,hill:Un}}function s1(){let n,e,t=.65,i,r,s,o,a,c,l=0,h=0,u=2,p=0,f=0;function g(){if(n){n.state==="suspended"&&n.resume().catch(()=>{});return}if(!window.AudioContext)return;n=new AudioContext,e=n.createGain(),e.gain.value=t*.62,e.connect(n.destination),o=n.createBuffer(1,n.sampleRate*4,n.sampleRate);let x=o.getChannelData(0);for(let v=0;v<x.length;v++)x[v]=Math.random()*2-1;function M(v,E){let R=n.createBufferSource(),b=n.createGain(),_=n.createBiquadFilter();return R.buffer=o,R.loop=!0,b.gain.value=0,_.type=v,_.frequency.value=E,R.connect(_).connect(b).connect(e),R.start(),b}i=M("lowpass",440),r=M("highpass",690),s=n.createOscillator(),a=n.createGain(),a.gain.value=0,s.connect(a).connect(e),s.start()}function y(x,M=.22,v=.15,E=x,R=0,b="sine"){if(!n)return;let _=n.createOscillator(),A=n.createGain(),N=n.currentTime+R;_.type=b,_.frequency.value=x,_.frequency.exponentialRampToValueAtTime(E,N+M),A.gain.setValueAtTime(0,N),A.gain.linearRampToValueAtTime(v,N+Math.min(.024,M*.08)),A.gain.exponentialRampToValueAtTime(1e-4,N+M),_.connect(A).connect(e),_.start(N),_.stop(N+M+.03)}function d(x,M,v,E=0,R=0){if(!n)return;let b=n.createBufferSource(),_=n.createBiquadFilter(),A=n.createGain(),N=n.currentTime+E;if(b.buffer=o,_.type="lowpass",_.frequency.value=x,A.gain.setValueAtTime(v,N),A.gain.exponentialRampToValueAtTime(1e-4,N+M),b.connect(_).connect(A),R&&n.createStereoPanner){let B=n.createStereoPanner();B.pan.value=R,A.connect(B).connect(e)}else A.connect(e);b.start(N,Math.random()*1.21),b.stop(N+M+.04)}function m({pistol:x=!1,inside:M=!1,material:v,distance:E=0}={}){if(!n)return;let R=.93+Math.random()*.14,b=x?.79:1;if(d((x?6200:4380)*R,.104,.61,0,.12),y((x?208:142)*R,x?.155:.21,.279*b,43,0,"triangle"),d(795,.206,.49*b,.017),d(3110,.06,.137,.033,.37),y(1270*R,.065,.048,911*R,.035),d(1555,M?.197:.29,M?.181:.128,M?.042:.09,-.47),d(930,M?.286:.45,M?.137:.105,M?.073:.14,.36),M||v==="asphalt"||v==="concrete"){let N=.665+Math.random()*.061;d(6800,.059,.052,N,.59),y(2810*R,.076,.012,2490*R,N)}if(!v||v==="target")return;let _=.013+Math.min(.16,E*.003),A=1/(1+.033*Math.max(0,E));v==="water"?(d(2290,.27,.227*A,_),y(326*R,.129,.118*A,654*R,_+.051)):/metal|glass|ceramic|light/.test(v)?(d(6210,.091,.184*A,_),y(2130*R,.23,.066*A,1848*R,_),y(3380*R,.135,.032*A,3400*R,_+.022)):/plant|grass|paper|fabric|soil/.test(v)?(d(2460,.32,.147*A,_),d(3280,.159,.097*A,_+.028,-.15)):(d(1750,.173,.259*A,_),y((v==="wood"?406:296)*R,.126,.075*A,124,_,"triangle"))}function S(x,M){switch(x){case"note":{let v=[293.66,329.63,392,440,493.88,587.33,659.25,783.99][M.index];y(v,.94,.125),y(v*2,.46,.033),y(v*.5,1.14,.045);break}case"snap":d(3700,.069,.44),d(2e3,.08,.29,.083);break;case"shot":m(M);break;case"hit":y(930,.22,.14),y(1480,.31,.105,1480,.035);break;case"scan":for(let v=0;v<4;v++)y(392*[1,1.5,2,2.5][v],.8,.13,392*[1,1.5,2,2.5][v],v*.082);break;case"bell":y(987,.46,.12),y(1244,.51,.1,1244,.154);break;case"switch":d(1340,.075,.15),y(470,.168,.09,685);break;case"step":d(590,.136,.23),y(88,.064,.058,41);break;case"drink":d(920,.29,.15),y(517,.106,.05,741,.32);break;case"reload":d(4e3,.12,.22),d(3200,.17,.36,.45),d(2800,.144,.22,.87);break;default:y(627,.108,.068,565)}}function w(x,M,v){if(!n)return;let E=n.currentTime,R=!x.room&&!x.panel,b=["雷暴","雨夜"].includes(x.weather);if(x.volume!==t&&(t=x.volume,e.gain.setTargetAtTime(t*.62,E,.035)),i.gain.setTargetAtTime(R?.082+x.speed*.015:.011,E,.16),r.gain.setTargetAtTime(b?x.room?.015:x.weather==="雷暴"?.16:.096:0,E,.25),s.frequency.setTargetAtTime(66+x.speed*14,E,.05),a.gain.setTargetAtTime(x.ride?.027+x.speed*.004:0,E,.16),R&&x.weather==="雷暴"&&Math.cos(v*.813-.36)>.993&&E>f&&(f=E+4,d(133,2.4,.8),d(175,1.65,.58,.4)),E>p&&x.speed>.62&&!x.ride&&!x.jump&&!x.panel&&(S("step"),p=E+(x.speed>4?.284:.45)),E>u&&R&&!b&&x.hour<18.6&&x.hour>5.4&&(u=E+4+Math.random()*5,y(1920,.184,.021,3190),y(2792,.25,.022,1906,.195)),E>h&&!x.round){let _=[62,69,76,78,74,69,64,0,59,66,73,74,78,76,66,0,55,62,69,71,74,69,62,0,57,64,71,73,76,71,64,0],A=_[l],N=440*Math.pow(2,(A-69)/12);A&&(y(N,1.44,.032),y(2*N,.5,.006),l%8===0&&y(N*.5,3.6,.051)),h=E+.51+(l===31?3:0),l=(l+1)%_.length}}return{start:g,play:S,update:w}}var o1="csu.openworld.gta.v2";function a1(n,{toast:e,play:t}){let i={};try{i=JSON.parse(localStorage.getItem(o1)||"{}")}catch{}n.gtaMode=i.gtaMode==="gta"?"gta":"campus",n.helmet=!!i.helmet,n.wanted=0,n.wantedEscape=0,n.kmh=0,n.signalState=null,n.lawAlert="";function r(){try{localStorage.setItem(o1,JSON.stringify({gtaMode:n.gtaMode,helmet:n.helmet}))}catch{}}function s(){n.gtaMode=n.gtaMode==="gta"?"campus":"gta",n.gtaMode==="campus"?(n.wanted=0,n.wantedEscape=0,n.lawAlert="",e("已切换：校园模式（限速 25 km/h · 保安文明劝导）")):e("已切换：GTA 模式（解禁 45 km/h · Shift 加速 · 追击星级）"),t("switch"),r()}function o(){n.helmet=!n.helmet,e(n.helmet?"已佩戴安全头盔（出校上主干道可免查）":"已摘下安全头盔"),t("click"),r()}function a(u=1,p=""){if(n.gtaMode!=="gta")return;let f=n.wanted;n.wanted=Math.min(3,Math.max(0,n.wanted+u)),n.wantedEscape=18,n.wanted>f&&p&&(e(`★${n.wanted} 保卫处追击：${p}`),t("bell"))}function c(u=""){n.wanted=0,n.wantedEscape=0,n.lawAlert="",u&&e(u)}function l(u=!1){return n.gtaMode==="gta"?u?14.2:12.5:6.94}function h(u,p){return p?u?3.2:1.9:u?n.boost>0?5.6:4.8:1.9}return{toggleMode:s,toggleHelmet:o,addWanted:a,clearWanted:c,maxBikeSpeed:l,walkRate:h}}var l1=[14870768,3900150,1096065,16096779,6583435,15680580],O_={yuelu:[[280,680],[260,405],[220,200],[255,16],[52,-120],[15,28],[130,210],[235,420]],xiaoxiang:[[735,-165],[420,-88],[210,-48],[18,-108],[-110,-28],[4,126],[115,118],[350,92],[360,225],[430,-40]],lunan:[[168,-162],[100,-146],[92,-296],[154,-282],[198,-48],[12,330],[-165,60],[38,-220]]};function z_(n){let e=new Dt,t=new Xt({color:n,roughness:.45,metalness:.18}),i=new Xt({color:1976635,roughness:.7}),r=new Xt({color:9741240,roughness:.2,metalness:.3}),s=new Ut({color:16707722}),o=new Ut({color:16007006}),a=new st(new Zt(1.78,.62,3.85),t);a.position.y=.52,a.castShadow=!0,a.receiveShadow=!0,e.add(a);let c=new st(new Zt(1.52,.56,1.95),r);c.position.set(0,1.05,-.15),c.castShadow=!0,e.add(c);let l=new dn(.32,.32,.22,12);l.rotateZ(Math.PI/2);for(let[h,u]of[[-.86,1.18],[.86,1.18],[-.86,-1.18],[.86,-1.18]]){let p=new st(l,i);p.position.set(h,.32,u),e.add(p)}for(let h of[-.58,.58]){let u=new st(new Zt(.28,.14,.08),s);u.position.set(h,.56,1.94),e.add(u);let p=new st(new Zt(.3,.14,.08),o);p.position.set(h,.56,-1.94),e.add(p)}return e}function c1(n,e,{onCollision:t}){let i=new Dt;n.add(i);let r=[],s="",o=0,a=0;function c(u){let p=[],f=u.length;for(let g=0;g<f;g++){let y=u[g],d=u[(g+1)%f],m=Math.hypot(d[0]-y[0],d[1]-y[1]),S=Math.max(4,Math.ceil(m/18));for(let w=0;w<S;w++){let x=w/S;p.push([y[0]+(d[0]-y[0])*x,y[1]+(d[1]-y[1])*x])}}return p}function l(u,p){for(let d of r)i.remove(d.mesh);r=[],s=u;let f=O_[u];if(!f||!p)return;let g=c(f),y=6;for(let d=0;d<y;d++){let m=Math.floor(d/y*g.length),[S,w]=g[m],[x,M]=g[(m+1)%g.length],v=z_(l1[d%l1.length]),E=p.ground(S,w),R=Math.atan2(x-S,M-w);v.position.set(S,E,w),v.rotation.y=R,i.add(v),r.push({mesh:v,path:g,idx:m,t:0,x:S,y:E,z:w,yaw:R,maxSpeed:8.6+d%3*.9,speed:5.5})}}function h(u,p,f,g){if(i.visible=!f&&!e.sky,!(f||e.sky||!p||u<=0)){e.id!==s&&l(e.id,p),o=Math.max(0,o-u),a=Math.max(0,a-u);for(let y=0;y<r.length;y++){let d=r[y],m=d.path[d.idx],S=d.path[(d.idx+1)%d.path.length],w=S[0]-m[0],x=S[1]-m[1],M=Math.max(1,Math.hypot(w,x)),v=w/M,E=x/M,R=d.maxSpeed;for(let ue=0;ue<r.length;ue++){if(y===ue)continue;let ee=r[ue],le=ee.x-d.x,j=ee.z-d.z,ce=le*v+j*E,se=Math.abs(le*E-j*v);ce>0&&ce<13&&se<2.2&&(R=Math.min(R,ce<6.5?0:d.maxSpeed*((ce-6.5)/6.5)))}let b=e.x-d.x,_=e.z-d.z,A=b*v+_*E,N=Math.abs(b*E-_*v);A>.5&&A<11.5&&N<2.3&&(R=Math.min(R,A<5.2?0:R*.35));let B=R<d.speed?12:3.2;for(d.speed+=(R-d.speed)*Math.min(1,u*B),d.t+=d.speed*u/M;d.t>=1;)d.t-=1,d.idx=(d.idx+1)%d.path.length;let z=d.path[d.idx],G=d.path[(d.idx+1)%d.path.length];d.x=z[0]+(G[0]-z[0])*d.t,d.z=z[1]+(G[1]-z[1])*d.t;let T=p.ground(d.x,d.z);d.y+=(T-d.y)*Math.min(1,u*10);let U=Math.atan2(G[0]-z[0],G[1]-z[1]),D=Math.atan2(Math.sin(U-d.yaw),Math.cos(U-d.yaw));d.yaw+=D*Math.min(1,u*6),d.mesh.position.set(d.x,d.y,d.z),d.mesh.rotation.y=d.yaw;let $=e.x-d.x,Q=e.z-d.z,be=Math.hypot($,Q);if(be<2.05&&be>.01){let ue=2.08-be,ee=$/be,le=Q/be;e.x+=ee*ue,e.z+=le*ue,e.ride&&(e.velocity*=-.32),a<=0&&(e.speed>2.2||d.speed>2.2)&&(a=2.2,t?.({kind:"car",speed:Math.max(e.speed,d.speed)}))}}if(g?.list&&(e.ride||e.speed>2.8))for(let y of g.list){if(!y.active)continue;let d=e.x-y.x,m=e.z-y.z,S=Math.hypot(d,m),w=e.ride?1.05:.72;if(S>.01&&S<w){let x=d/S,M=m/S,v=w-S;if(e.x+=x*v*.55,e.z+=M*v*.55,y.x-=x*v*.9,y.z-=M*v*.9,y.wait=Math.max(y.wait||0,1.8),e.ride){let E=Math.abs(e.velocity);e.velocity*=.25,o<=0&&E>3.5&&(o=2.6,t?.({kind:"pedestrian",name:y.name,speed:E}))}}}}}return{reset:l,update:h,group:i}}function V_(){let n=new Dt,e=new Xt({color:1981023,roughness:.7}),t=new Xt({color:10741301,emissive:4153874,emissiveIntensity:.35,roughness:.45}),i=new Xt({color:15843995,roughness:.75}),r=new Xt({color:988970,roughness:.5}),s=new st(new dn(.18,.2,.85,8),e);s.position.y=.42,n.add(s);let o=new st(new Zt(.46,.58,.28),t);o.position.y=1.12,o.castShadow=!0,n.add(o);let a=new st(new ai(.16,12,10),i);a.position.y=1.56,n.add(a);let c=new st(new dn(.17,.17,.1,12),r);c.position.y=1.71,n.add(c);let l=new st(new fl(.55,.75,24),new Ut({color:15680580,side:Sn,transparent:!0,opacity:.75}));return l.rotation.x=-Math.PI/2,l.position.y=.06,l.visible=!1,n.add(l),n.userData.ring=l,n}function u1(n,e,t,{toast:i,play:r,save:s}){let o=new Dt;n.add(o);let a=Array.from({length:3},()=>{let m=V_();return m.visible=!1,o.add(m),{mesh:m,x:0,y:0,z:0,active:!1}}),c=0,l=0,h=0,u=0;function p(m,S){e.coins=Math.max(0,(e.coins||0)-m),s?.(),r("bell"),i(`${S}：校园卡扣款 ¥${m}（余额 ¥${e.coins}）`)}function f({kind:m,name:S,speed:w}){if(e.gtaMode==="gta")t.addWanted(m==="pedestrian"?2:1,m==="pedestrian"?`撞倒${S||"行人"}`:"撞击校内车辆"),g();else if(l<=0){l=5;let x=m==="pedestrian"?`校内碰撞${S||"行人"}，保卫处现场处置`:"校内车辆刮蹭，保卫处现场处置";p(20,x),e.lawAlert="保卫处已现场登记（¥20）"}}function g(){let m=Math.min(3,Math.max(1,e.wanted));for(let S=0;S<a.length;S++){let w=a[S];if(S<m&&!w.active){let x=e.yaw+(S-1)*.9+Math.PI;w.x=e.x-Math.sin(x)*(16+S*5),w.z=e.z-Math.cos(x)*(16+S*5),w.y=e.y,w.active=!0,w.mesh.visible=!0}}}function y(){for(let m of a)m.active=!1,m.mesh.visible=!1;c=0,e.lawAlert="",e.signalState=null}function d(m,S,w){if(w||e.sky||!S||m<=0){o.visible=!1,e.signalState=null;return}if(o.visible=!0,l=Math.max(0,l-m),u=Math.max(0,u-m),e.street){h=(h+m)%26;let x=h<14?"green":h<16?"yellow":"red",M=Math.ceil(x==="green"?14-h:x==="yellow"?16-h:26-h);if(e.signalState={color:x,left:M,street:e.street},x==="red"&&e.ride&&Math.abs(e.velocity)>4.2&&u<=0&&(u=8,e.gtaMode==="gta"?(t.addWanted(1,`${e.street}闯红灯`),g()):p(20,`${e.street}路口闯红灯`)),e.ride&&!e.helmet&&Math.abs(e.velocity)>1.2){c+=m;let v=Math.max(0,3.5-c);e.lawAlert=`校外路线交警查头盔：请按 U 戴盔（${v.toFixed(1)}s）· 抓到罚 ¥20`,c>=3.5&&l<=0&&(c=0,l=7,e.gtaMode==="gta"?(t.addWanted(1,"校外路线未戴头盔逃逸"),g()):p(20,`${e.street}未戴头盔被交警查获`))}else c=0,e.lawAlert.startsWith("校外路线交警")&&(e.lawAlert="")}else e.signalState=null,c=0,e.lawAlert.startsWith("校外路线交警")&&(e.lawAlert="");if(e.gtaMode==="gta"&&e.wanted>0){g();let x=1/0;for(let M=0;M<a.length;M++){let v=a[M];if(v.active=M<e.wanted,v.mesh.visible=v.active,!v.active)continue;let E=e.x-v.x,R=e.z-v.z,b=Math.hypot(E,R);if(x=Math.min(x,b),b>58){let _=e.yaw+Math.PI+(M-1)*.7;v.x=e.x-Math.sin(_)*34,v.z=e.z-Math.cos(_)*34}else if(b>1.35){let _=4.6+e.wanted*.75;v.x+=E/b*_*m,v.z+=R/b*_*m}if(v.y=S.ground(v.x,v.z),v.mesh.position.set(v.x,v.y,v.z),v.mesh.rotation.y=Math.atan2(E,R),v.mesh.userData.ring.visible=!0,b<1.65&&Math.abs(e.velocity)<5.5&&l<=0){l=5,p(20*e.wanted,"被保卫处保安拦停"),t.clearWanted("已接受保卫处处理，通缉解除");break}}e.wanted>0&&(x>24?(e.wantedEscape=Math.max(0,e.wantedEscape-m),e.lawAlert=`脱逃倒计时 ${Math.ceil(e.wantedEscape)}s`,e.wantedEscape<=0&&t.clearWanted("已甩脱保卫处视线，通缉解除！")):(e.wantedEscape=18,e.lawAlert=`保卫处追击中（最近 ${Math.round(x)}m）`))}else for(let x of a)x.active=!1,x.mesh.visible=!1}return{onCollision:f,update:d,reset:y}}var h1="csu.openworld.story.v2",Fo=[{ch:1,title:"岳麓初逢",campus:"yuelu",place:0,reward:15,brief:"在岳麓山南校门报到，开启三校区开放世界之旅。"},{ch:2,title:"红砖早八",campus:"yuelu",place:1,reward:18,brief:"前往红砖建筑和平楼完成第一节专业课打卡。"},{ch:3,title:"墨香书海",campus:"yuelu",place:2,reward:18,brief:"去本部图书馆查阅中南校史与课程资料。"},{ch:4,title:"荷塘午歇",campus:"yuelu",place:3,reward:20,brief:"在荷花池畔小憩，与学长敲定跨校区骑行路线。"},{ch:5,title:"南下麓山",campus:"yuelu",place:7,reward:22,brief:"按 U 戴好安全头盔，经麓山南路出口南下前往麓南。"},{ch:6,title:"半月湖风",campus:"lunan",place:0,reward:22,brief:"抵达麓南校区，打卡风景宜人的半月湖。"},{ch:7,title:"升华之约",campus:"lunan",place:3,reward:24,brief:"前往升华园给宿舍队友送去竞赛调试配件。"},{ch:8,title:"清水穿行",campus:"lunan",place:7,reward:26,brief:"从升华园南经清水路通道直奔潇湘校区。"},{ch:9,title:"九孔映月",campus:"xiaoxiang",place:1,reward:26,brief:"骑行穿过潇湘九孔桥，俯瞰新校区中轴线。"},{ch:10,title:"书山冲刺",campus:"xiaoxiang",place:2,reward:28,brief:"抵达潇湘图书馆提交项目答辩终稿。"},{ch:11,title:"一食夜宵",campus:"xiaoxiang",place:6,reward:30,brief:"直奔潇湘一食堂和队友举杯庆功。"},{ch:12,title:"湘行终章",campus:"xiaoxiang",place:5,reward:50,brief:"傍晚登上情人坡看晚霞，完成大中南三校区漫游。"}];function f1(n,{campuses:e,travel:t,toast:i,play:r,save:s}){let o=0;try{let f=JSON.parse(localStorage.getItem(h1)||"{}");Number.isInteger(f.step)&&f.step>=0&&f.step<=Fo.length&&(o=f.step)}catch{}function a(){try{localStorage.setItem(h1,JSON.stringify({step:o}))}catch{}}function c(){return o<Fo.length?Fo[o]:null}function l(f){let g=e.find(y=>y.id===f.campus);return g?{row:g,place:g.places[f.place]}:null}function h(f=o,g=!0){let y=Fo[f];if(!y)return;let d=l(y);d?.place&&(n.id===y.campus?(n.nav=d.place,i(`第 ${y.ch} 章「${y.title}」：已导航至 ${d.place.name}`),r("click")):g?(t(d.row,0,y.place),i(`已前往 ${d.row.name}，导航至 ${d.place.name}`)):i(`目标在 ${d.row.name} · ${d.place.name}，可骑车跨校或点击一键前往`))}function u(){o=0,a(),i("已重置 12 章主线剧情进度")}function p(){let f=c();if(!f||n.room||n.sky||n.id!==f.campus)return;let g=l(f);if(!g?.place)return;if(Math.hypot(n.x-g.place.x,n.z-g.place.z)<8.5)if(n.coins=(n.coins||0)+f.reward,o++,a(),s?.(),r("bell"),o>=Fo.length)n.nav=null,i(`🎉 恭喜通关全部 12 章主线剧情！奖励 ¥${f.reward}`);else{let d=Fo[o],m=l(d);d.campus===n.id&&m?.place?n.nav=m.place:n.nav=null,i(`✅ 第 ${f.ch} 章「${f.title}」完成（+¥${f.reward}）→ 下一章：${d.title}`)}}return{chapters:Fo,getStep:()=>o,current:c,guideTo:h,reset:u,update:p}}var d1="csu.openworld.life.v2",p1=[{id:"chayan",name:"茶颜悦色 · 幽兰拿铁",price:16,boost:45},{id:"bawang",name:"霸王茶姬 · 伯牙绝弦",price:18,boost:55},{id:"tangyou",name:"麓山南路糖油粑粑",price:8,boost:25},{id:"canteen",name:"校园食堂两荤一素",price:14,boost:40}],G_={yuelu:1,lunan:1,xiaoxiang:9},H_={yuelu:3,lunan:2,xiaoxiang:6};function m1(n,{campuses:e,toast:t,play:i,save:r}){let s={deliveriesDone:0,earlyDone:0};try{s={...s,...JSON.parse(localStorage.getItem(d1)||"{}")}}catch{}let o=null;function a(){try{localStorage.setItem(d1,JSON.stringify(s))}catch{}}function c(){let p=e.find(m=>m.id===n.id);if(!p)return;let f=H_[n.id]??0,g=p.places.map((m,S)=>({p:m,i:S})).filter(m=>m.i!==f&&!m.p.to),y=g[Math.floor(Math.random()*g.length)]||{p:p.places[0],i:0},d=16+Math.floor(Math.random()*13);o={kind:"delivery",campus:n.id,targetIdx:y.i,targetName:y.p.name,reward:d,label:`外卖跑腿 → ${y.p.name} (+¥${d})`},n.nav=y.p,i("click"),t(`已接单：送往 ${p.name} · ${y.p.name}，送达奖励 ¥${d}`)}function l(){let p=e.find(y=>y.id===n.id);if(!p)return;let f=G_[n.id]??0,g=p.places[f];g&&(o={kind:"early",campus:n.id,targetIdx:f,targetName:g.name,reward:15,label:`早八签到 → ${g.name} (+¥15)`},n.nav=g,i("click"),t(`早八签到开启：请火速赶往 ${g.name}！`))}function h(p){let f=p1.find(g=>g.id===p);if(f){if((n.coins||0)<f.price){t(`校园卡余额不足（需 ¥${f.price}，可接外卖或跑主线赚取）`);return}n.coins-=f.price,n.boost=Math.max(n.boost||0,f.boost),r?.(),i("bell"),t(`已消费 ${f.name}（-¥${f.price}），获得活力加速 ${f.boost}s！`)}}function u(){if(!o||n.room||n.sky||n.id!==o.campus)return;let f=e.find(g=>g.id===o.campus)?.places[o.targetIdx];if(f&&Math.hypot(n.x-f.x,n.z-f.z)<8){n.coins=(n.coins||0)+o.reward,o.kind==="delivery"?s.deliveriesDone++:s.earlyDone++;let g=o;o=null,n.nav=null,a(),r?.(),i("bell"),t(`✅ ${g.kind==="delivery"?"外卖送达":"早八签到成功"}（${g.targetName}），校园卡 +¥${g.reward}`)}}return{shops:p1,getOrder:()=>o,getStats:()=>s,startDelivery:c,startEarlyClass:l,buyShop:h,update:u}}var W_=`
#csu-gta-bar {
  position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 42;
  display: flex; align-items: center; gap: 4px; padding: 4px 7px;
  border-radius: 999px; background: rgba(12, 32, 43, 0.80);
  border: 1px solid rgba(137, 240, 203, 0.24); backdrop-filter: blur(14px);
  color: #e6f6f2; font: 600 11.5px/1 "Microsoft YaHei UI", system-ui, sans-serif;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28); pointer-events: auto;
  max-width: calc(100vw - 24px); flex-wrap: nowrap; justify-content: center;
}
@media (max-width: 1340px) {
  #csu-gta-bar { top: 96px; }
  #csu-gta-alert { top: 136px; }
}
#csu-gta-bar.is-hidden,
.cg-wanted[hidden],
.cg-signal[hidden],
.cg-campus-route[hidden],
#csu-gta-alert[hidden] { display: none !important; }
.cg-pill {
  display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 8px;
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
.cg-pill.is-route { border-color: rgba(56, 189, 248, 0.48); background: rgba(14, 165, 233, 0.16); color: #e0f2fe; }
.cg-speed { font: 800 12px/1 Consolas, monospace; color: #89f0cb; padding: 0 5px; min-width: 54px; text-align: center; white-space: nowrap; flex-shrink: 0; }
.cg-wanted {
  display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 9px;
  border-radius: 999px; background: rgba(220, 38, 38, 0.85); color: #fef08a; font-weight: 800;
  white-space: nowrap; flex-shrink: 0;
}
.cg-signal {
  display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 9px;
  border-radius: 999px; background: rgba(15, 23, 42, 0.88); border: 1px solid rgba(255,255,255,0.2);
  white-space: nowrap; flex-shrink: 0;
}
.cg-campus-route {
  display: inline-flex; align-items: center; gap: 5px; height: 26px; padding: 0 9px;
  border-radius: 999px; background: rgba(6, 95, 70, 0.85); border: 1px solid rgba(110, 231, 183, 0.55); color: #d1fae5;
  white-space: nowrap; flex-shrink: 0;
}
.cg-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }
.cg-dot.green { background: #22c55e; box-shadow: 0 0 8px #22c55e; }
.cg-dot.yellow { background: #eab308; box-shadow: 0 0 8px #eab308; }
.cg-dot.red { background: #ef4444; box-shadow: 0 0 8px #ef4444; }
#csu-gta-alert {
  position: fixed; top: 58px; left: 50%; transform: translateX(-50%); z-index: 41;
  padding: 6px 14px; border-radius: 999px; background: rgba(185, 28, 28, 0.90);
  color: #fff; font: 700 12.5px/1.3 "Microsoft YaHei UI", sans-serif;
  box-shadow: 0 6px 18px rgba(0,0,0,0.3); pointer-events: none;
}
#csu-gta-modal {
  position: fixed; inset: 0; z-index: 90; display: grid; place-items: center;
  background: rgba(6, 16, 22, 0.62); backdrop-filter: blur(8px);
}
#csu-gta-modal[hidden] { display: none; }
.cg-card {
  width: min(680px, calc(100vw - 28px)); max-height: min(84vh, 720px);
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
  padding: 12px 14px; border-radius: 12px; background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.09);
}
.cg-row.is-active { border-color: rgba(137, 240, 203, 0.65); background: rgba(137, 240, 203, 0.11); }
.cg-row.is-done { opacity: 0.58; }
.cg-row-info { display: grid; gap: 4px; min-width: 0; }
.cg-row-info strong { font-size: 13.5px; color: #fff; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.cg-row-info span { font-size: 12px; color: #9cc4be; line-height: 1.45; }
.cg-tag { font-size: 10.5px; font-weight: 700; padding: 2px 7px; border-radius: 999px; }
.cg-tag.is-safe { background: rgba(16, 185, 129, 0.22); color: #6ee7b7; border: 1px solid rgba(110, 231, 183, 0.45); }
.cg-tag.is-cop { background: rgba(245, 158, 11, 0.22); color: #fde68a; border: 1px solid rgba(251, 191, 36, 0.5); }
.cg-actions { display: flex; gap: 6px; flex-shrink: 0; flex-wrap: wrap; justify-content: flex-end; }
.cg-btn {
  height: 30px; padding: 0 11px; border-radius: 8px; border: 0; cursor: pointer;
  background: #89f0cb; color: #09202b; font: 700 12px/1 "Microsoft YaHei UI", sans-serif;
  white-space: nowrap; flex-shrink: 0;
}
.cg-btn.is-ghost { background: rgba(255,255,255,0.1); color: #e6f6f2; }
.cg-btn:hover { filter: brightness(1.08); }
`,Pr=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),g1=[{id:"campus_inner",title:"校内路线 · 麓南 ⇄ 潇湘",tag:"校内不查头盔",safe:!0,desc:"升华公寓南门直行过斑马线与保安亭 → 问渠长廊 / 副体育场 / 室内体育馆 / 鸟巢体育场 → 外语楼 → A/B/C/D座。限速 25，绝不查头盔！",fromA:{campus:"lunan",label:"从麓南升华南门出发",destCampus:"xiaoxiang",destPlace:9},fromB:{campus:"xiaoxiang",label:"从潇湘问渠北口出发",destCampus:"lunan",destPlace:3}},{id:"qingshui_outer",title:"校外路线 · 清水路 / 后湖小区 ⇄ 北二门（A座）",tag:"交警查头盔 · 罚¥20",safe:!1,desc:"升华公寓南门左拐清水路 → 升华蓝色天桥 → 后湖国际艺术园 & 后湖小区（中南最大食堂）→ 靳江路红绿灯与交警执勤 → 潇湘北二门直冲 A 座与图书馆！",fromA:{campus:"lunan",label:"从麓南清水路口出发",destCampus:"xiaoxiang",destPlace:9},fromB:{campus:"xiaoxiang",label:"从潇湘北二门出发",destCampus:"lunan",destPlace:3}},{id:"lushannan",title:"麓山南路 · 岳麓山 ⇄ 麓南",tag:"交警查头盔 · 红绿灯",safe:!1,desc:"岳麓山校区南校门 ⇄ 麓山南路市政主干道（含红绿灯与交警查头盔）⇄ 麓南校区楚怡路北口。",fromA:{campus:"yuelu",label:"从岳麓山南校门出发",destCampus:"lunan",destPlace:0},fromB:{campus:"lunan",label:"从麓南楚怡路出发",destCampus:"yuelu",destPlace:1}}];function x1(n,{gta:e,story:t,life:i,links:r,campuses:s,travel:o,ride:a,release:c,toast:l}){let h=document.createElement("style");h.textContent=W_,document.head.appendChild(h);let u=document.createElement("div");u.id="csu-gta-bar",u.innerHTML=`
    <button type="button" class="cg-pill" data-cg="mode"><kbd>Z</kbd><span data-cg-mode>校园 25</span></button>
    <span class="cg-speed" data-cg-speed>0 km/h</span>
    <button type="button" class="cg-pill" data-cg="helmet"><kbd>U</kbd><span data-cg-helmet>头盔:关</span></button>
    <button type="button" class="cg-pill is-route" data-cg="routes"><kbd>Y</kbd><span>跨校</span></button>
    <button type="button" class="cg-pill" data-cg="story"><kbd>O</kbd><span data-cg-story>剧情 1/12</span></button>
    <button type="button" class="cg-pill" data-cg="life"><kbd>I</kbd><span data-cg-life>¥55 日常</span></button>
    <span class="cg-wanted" data-cg-wanted hidden></span>
    <span class="cg-campus-route" data-cg-campus-route hidden></span>
    <span class="cg-signal" data-cg-signal hidden></span>
  `,document.body.appendChild(u);let p=document.createElement("div");p.id="csu-gta-alert",p.hidden=!0,document.body.appendChild(p);let f=document.createElement("div");f.id="csu-gta-modal",f.hidden=!0,f.innerHTML='<div class="cg-card"><div class="cg-card-head"><h3 data-cg-title></h3><button type="button" class="cg-btn is-ghost" data-cg-close>关闭 Esc</button></div><div class="cg-card-body" data-cg-body></div></div>',document.body.appendChild(f);let g="";function y(){g="",f.hidden=!0}function d(G,T){let U=s?.find($=>$.id===G);if(!U)return{row:null,idx:-1};let D=U.places.findIndex($=>$.routeId===T);return{row:U,idx:D}}function m(G,T,U){let D=g1.find(ee=>ee.id===G);if(!D)return;let $=T==="B"?D.fromB:D.fromA,{row:Q,idx:be}=d($.campus,G),ue=s?.find(ee=>ee.id===$.destCampus);!Q||be<0||!ue||(y(),U?o(Q,be).then(()=>{r?.navigate(ue,$.destPlace,G),l?.(`已直达「${Q.places[be].name}」，按 G 叫车沿前方道路即可无缝跨校！`)}):n.id===Q.id?r?.navigate(ue,$.destPlace,G):r?.navigate(Q,be,G))}function S(){if(!g)return;let G=f.querySelector("[data-cg-title]"),T=f.querySelector("[data-cg-body]");if(g==="routes"){G.textContent=`三校区跨校路线 · 当前在「${n.campus}」`;let U=n.helmet?"✅ 已佩戴安全头盔，可畅行校内路线与校外清水路 / 麓山南路":"⚠ 当前未戴头盔：走「校内路线」不查头盔；走「校外路线 / 麓山南路」请先按 U 戴头盔（抓到罚 ¥20）";T.innerHTML=`
        <div class="cg-row is-active">
          <div class="cg-row-info">
            <strong>无缝步行 / 骑车跨校区说明</strong>
            <span>${Pr(U)}<br>沿任意跨校路线向前通过校界即可无缝进入相邻校区（保留车速、天气与视角，无需读条）。</span>
          </div>
          ${n.helmet?"":'<button type="button" class="cg-btn" data-cg-wear-helmet>立即戴盔 (U)</button>'}
        </div>
        ${g1.map(D=>{let $=n.id===D.fromA.campus,Q=n.id===D.fromB.campus;return`<div class="cg-row${$||Q?" is-active":""}">
            <div class="cg-row-info">
              <strong>${Pr(D.title)} <span class="cg-tag ${D.safe?"is-safe":"is-cop"}">${Pr(D.tag)}</span></strong>
              <span>${Pr(D.desc)}</span>
            </div>
            <div class="cg-actions">
              ${$?`<button type="button" class="cg-btn" data-cg-route-nav="${D.id}:A">导航去入口</button>`:""}
              ${Q?`<button type="button" class="cg-btn" data-cg-route-nav="${D.id}:B">导航去入口</button>`:""}
              <button type="button" class="cg-btn ${$||Q?"is-ghost":""}" data-cg-route-go="${D.id}:A">${Pr(D.fromA.label)}</button>
              <button type="button" class="cg-btn is-ghost" data-cg-route-go="${D.id}:B">${Pr(D.fromB.label)}</button>
            </div>
          </div>`}).join("")}
      `}else if(g==="story"){let U=t.getStep();G.textContent=`12 章三校区主线剧情（${Math.min(U,12)}/12）`,T.innerHTML=t.chapters.map((D,$)=>{let Q=$<U,be=$===U,ue={yuelu:"岳麓山",lunan:"麓南",xiaoxiang:"潇湘"}[D.campus];return`<div class="cg-row${be?" is-active":""}${Q?" is-done":""}">
          <div class="cg-row-info">
            <strong>第 ${D.ch} 章 · ${Pr(D.title)}（${ue} · +¥${D.reward}）</strong>
            <span>${Pr(D.brief)}</span>
          </div>
          ${Q?'<span class="cg-btn is-ghost">已完成</span>':`<button type="button" class="cg-btn" data-cg-go-story="${$}">${be?"前往导航":"直达"}</button>`}
        </div>`}).join("")+'<div style="display:flex;justify-content:flex-end;margin-top:4px"><button type="button" class="cg-btn is-ghost" data-cg-reset-story>重置进度</button></div>'}else if(g==="life"){let U=i.getOrder(),D=i.getStats();G.textContent=`校园日常与钱包（余额 ¥${n.coins||0}）`,T.innerHTML=`
        <div class="cg-row is-active">
          <div class="cg-row-info">
            <strong>${U?Pr(U.label):"外卖跑腿 · 校园勤工俭学"}</strong>
            <span>累计完成外卖 ${D.deliveriesDone} 单 · 早八签到 ${D.earlyDone} 次</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="cg-btn" data-cg-delivery>接外卖单</button>
            <button type="button" class="cg-btn is-ghost" data-cg-early>早八签到</button>
          </div>
        </div>
        ${i.shops.map($=>`<div class="cg-row">
          <div class="cg-row-info">
            <strong>${Pr($.name)}</strong>
            <span>¥${$.price} · 活力加速 ${$.boost}s</span>
          </div>
          <button type="button" class="cg-btn" data-cg-buy="${Pr($.id)}">购买 ¥${$.price}</button>
        </div>`).join("")}
      `}}function w(G){if(g===G){y();return}c?.(),g=G,f.hidden=!1,S()}u.addEventListener("click",G=>{let T=G.target.closest("[data-cg]");if(!T)return;let U=T.dataset.cg;U==="mode"?e.toggleMode():U==="helmet"?e.toggleHelmet():U==="routes"?w("routes"):U==="story"?w("story"):U==="life"&&w("life")}),f.addEventListener("click",G=>{if(G.target===f||G.target.closest("[data-cg-close]")){y();return}if(G.target.closest("[data-cg-wear-helmet]")){n.helmet||e.toggleHelmet(),S();return}let T=G.target.closest("[data-cg-route-nav]");if(T){let[Q,be]=T.dataset.cgRouteNav.split(":");m(Q,be,!1);return}let U=G.target.closest("[data-cg-route-go]");if(U){let[Q,be]=U.dataset.cgRouteGo.split(":");m(Q,be,!0);return}let D=G.target.closest("[data-cg-go-story]");if(D){t.guideTo(Number(D.dataset.cgGoStory),!0),y();return}if(G.target.closest("[data-cg-reset-story]")){t.reset(),S();return}if(G.target.closest("[data-cg-delivery]")){i.startDelivery(),y();return}if(G.target.closest("[data-cg-early]")){i.startEarlyClass(),y();return}let $=G.target.closest("[data-cg-buy]");$&&(i.buyShop($.dataset.cgBuy),S())});let x=u.querySelector('[data-cg="mode"]'),M=u.querySelector("[data-cg-mode]"),v=u.querySelector("[data-cg-speed]"),E=u.querySelector('[data-cg="helmet"]'),R=u.querySelector("[data-cg-helmet]"),b=u.querySelector("[data-cg-story]"),_=u.querySelector("[data-cg-life]"),A=u.querySelector("[data-cg-wanted]"),N=u.querySelector("[data-cg-campus-route]"),B=u.querySelector("[data-cg-signal]");function z(){u.classList.toggle("is-hidden",!n.visible||!!n.panel);let G=n.gtaMode==="gta";x.classList.toggle("is-gta",G),M.textContent=G?"GTA 45":"校园 25",v.textContent=`${Math.round(n.kmh||0)} km/h`,E.classList.toggle("is-helmet-on",!!n.helmet),E.classList.toggle("is-warn",!!(n.street&&n.ride&&!n.helmet)),R.textContent=n.helmet?"头盔:开":"头盔:关";let T=t.getStep();if(b.textContent=T>=12?"剧情通关":`剧情 ${T+1}/12`,_.textContent=`¥${n.coins||0} 日常`,n.wanted>0?(A.hidden=!1,A.textContent="★".repeat(n.wanted)):A.hidden=!0,n.campusRouteText&&!n.street?(N.hidden=!1,N.textContent="校内 · 免盔"):N.hidden=!0,n.signalState){B.hidden=!1;let U={green:"绿灯",yellow:"黄灯",red:"红灯"}[n.signalState.color]||"信号";B.innerHTML=`<i class="cg-dot ${n.signalState.color}"></i><span>${U} ${n.signalState.left}s</span>`}else B.hidden=!0;n.lawAlert&&n.visible&&!n.panel?(p.hidden=!1,p.textContent=n.lawAlert):p.hidden=!0}return{openModal:w,closeModal:y,isOpen:()=>!!g,update:z}}var Ur=document.getElementById("game"),Lr=Math.sin,hr=Math.cos,vh=pn.clamp,Ji=new Ju({canvas:Ur,antialias:!0,powerPreference:"high-performance",alpha:!1});Ji.outputColorSpace=Mn;Ji.toneMapping=cu;Ji.shadowMap.enabled=!0;Ji.shadowMap.type=tu;var Kn=new sl,en=new Fn(66,innerWidth/innerHeight,.035,2e3);Kn.background=new ot(11388635);Kn.add(en);var Js=$0(Kn,Ji,en),Ua=s1(),_s=Or(0),Bo=Nm(),pr=Fm(Kn);Kn.add(_s);en.add(Bo);var Na=new Set,M1={晴日:15.75,晚霞:18.09,雨夜:21.2,飘雪:13.05,极光:22.25,雷暴:17.38},S1="xiangxing.save.1",X_=["流畅","均衡","精致"],I={campuses:vi,campus:"岳麓山校区",id:"yuelu",place:"南校门",speed:0,x:0,y:0,z:0,yaw:0,pitch:0,jump:0,vy:0,turn:0,ride:!1,first:!0,vehicle:null,drive:0,velocity:0,room:"",prompt:"",panel:"",nearest:null,objective:"",challenge:"",focus:null,locked:!1,flashlight:!1,volume:.59,weather:"晴日",hour:16.47,quality:"均衡",fps:0,boost:0,ammo:0,reserve:0,drink:0,reload:0,kick:0,item:0,aim:0,coins:55,stamps:0,total:vi.reduce((n,e)=>n+e.places.length,0),drinks:[],flags:{},best:0,quest:null,round:null,nav:null,visible:!0,cycle:!1},Nt=null,Gt=null,zi=vi[0],fr=!0,_h=null,w1=!1,Yl=!1,jl=!1,y1=.59,Oo=!1,Zl=0,zo={};try{zo=JSON.parse(localStorage.getItem(S1)||"{}");for(let n of["coins","flags","volume","best","quality","quest","drinks","hour","weather","first","cycle"])zo[n]!=null&&(I[n]=zo[n]);for(let n of vi)n.places.forEach((e,t)=>{e.collected=!!zo.stamps?.includes(n.id+t),e.collected&&I.stamps++})}catch{}function Fi(){let n={id:I.id,index:Zl,stamps:[]};for(let e of["coins","flags","volume","best","quality","quest","drinks","hour","weather","first","cycle"])n[e]=I[e];for(let e of vi)e.places.forEach((t,i)=>{t.collected&&n.stamps.push(e.id+i)});try{localStorage.setItem(S1,JSON.stringify(n))}catch{}}var ni=K0(Vo);document.getElementById("init").style.display="none";var Tn=n=>ni.toast(n),Pn=(...n)=>Ua.play(...n),yh=49,xh=0,Td=()=>lm(en,Gt?.group||Nt.root,new q(I.x,ji+(I.seated?1.17:1.64)+I.jump,I.z)),Ti=Vm(I,{open:Go,toast:Tn,play:Pn,save:Fi,travel:dr,enter:Id,leave:Ho,seat:Pd,stop:tc,ride:Fa,still:E1,interact:()=>I.rush?Dr.interact():Ti.action(),camera:en,scene:Kn,hero:_s,hands:Bo,trace:Td,inside:()=>Gt}),bh=Hm(Kn,I,{play:Pn,toast:Tn,save:Fi,stop:tc,ride:Fa,dialog:Go}),Vr=jm({s:I,camera:en,scene:Kn,canvas:Ur,keys:Na,zone:()=>Nt,command:Vo,land:()=>{I.nearest=zi.places.reduce((n,e)=>vn(I,n)<vn(I,e)?n:e),Zl=zi.places.indexOf(I.nearest),ji=I.y,pr.reset(I,Nt),eo(),ni.visible(I.visible),Fi()}}),Dr=i1(Kn,I,{play:Pn,toast:Tn,dialog:Go,save:Fi,ride:Fa,stop:tc,crowd:pr,travel:dr,zone:()=>Nt,ground:n=>ji=n}),Gr=r1(Kn,I,{play:Pn,toast:Tn,dialog:Go,save:Fi,travel:dr,seat:Pd,zone:()=>Nt,ground:n=>ji=n}),Hr=z0(Kn,I,{load:n=>Yf(n,Js.material,()=>{}),zone:()=>Nt,toast:Tn,cross(n,[e,t,i],r){let s=I.id;Nt=n,zi=vi.find(a=>a.id===n.H.id);let o=zi.places.findIndex(a=>a.routeId===r&&a.to===s);o<0&&(o=zi.places.findIndex(a=>a.to===s)),o<0&&(o=0),Zl=o;for(let a of[I,...pr.list,...pr.bikes])a.x+=e,a.y+=t,a.z+=i;ji+=t,I.id=zi.id,I.campus=zi.name,I.nearest=zi.places[Zl],I.place=I.nearest.name,Ti.clearFX(),Gr.attach(Nt),Mh.reset(I.id,Nt),Ql.reset(),Fi()}}),Qs=a1(I,{toast:Tn,play:Pn}),Ql=u1(Kn,I,Qs,{toast:Tn,play:Pn,save:Fi}),Mh=c1(Kn,I,{onCollision:n=>Ql.onCollision(n)}),Ad=f1(I,{campuses:vi,travel:dr,toast:Tn,play:Pn,save:Fi}),Ed=m1(I,{campuses:vi,toast:Tn,play:Pn,save:Fi}),zr=x1(I,{gta:Qs,story:Ad,life:Ed,links:Hr,campuses:vi,travel:dr,ride:Fa,release:ec,toast:Tn});function T1(){if(I.sky){Vr.land();return}I.panel&&ka(),Gt&&Ho(),I.ride&&tc(),I.seated&&Pd(null),ec(),Sh(),Hr.clear(),I.nav=null,ni.visible(!0),Vr.start()}function q_(n){if(I.panel&&ka(),n==="sky")return T1();if(I.sky&&Vr.land(),n==="charge"||n==="traffic")return Dr.ask(n);let e=vi.find(t=>t.id==="xiaoxiang");if(n==="music")return dr(e,3).then(()=>{!fr&&I.id===e.id&&Id(e.places[3])});if(n==="labs"){Go("开放日","走近建筑按 E 进入，X 可随时返回校园。",[9,10,11,12,13,15].map(t=>({label:e.places[t].name+"　·　"+ms[e.places[t].type],run:()=>dr(e,t)})));return}if(n==="route"){Go("三校骑行（校内 / 校外双线）",`选择跨校路线，将导航标放到对应出口。按 G 叫车，沿指路龙门架即可无缝跨过校界。

· 校内路线（问渠/体育场）：限速 25，不查头盔
· 校外路线（清水路/后湖、麓山南路）：有红绿灯与交警查头盔（按 U 戴盔）`,vi.flatMap(t=>t.places.flatMap((i,r)=>i.to?[{label:t.name+"　→　"+i.name.slice(1),run:()=>{let s=vi.find(c=>c.id===i.to),o=s.id==="lunan"?0:s.id==="xiaoxiang"?9:1,a=()=>{Hr.navigate(s,o,i.routeId)};I.id===t.id?(Gt&&Ho(),a()):dr(t,r).then(a)}}]:[])));return}Gr.menu(n)}var Cd=()=>Math.max(0,X_.indexOf(I.quality)),js=1,Rd=!0;function Kl(){Rd=!0}function $_(){Rd=!1;let n=Cd(),e=[1180,1680,2560][n],t=Math.min(devicePixelRatio,e/innerWidth,Math.sqrt(e*e*9/(16*innerWidth*innerHeight)));Ji.setDrawingBufferSize(innerWidth,innerHeight,Math.max(.32,t*js)),en.aspect=innerWidth/innerHeight,en.updateProjectionMatrix()}addEventListener("resize",Kl);Kl();function eo(){Yl=jl=!1,Na.clear()}function ec(){eo(),document.pointerLockElement===Ur&&document.exitPointerLock()}function ka(){I.panel="",I.talk=null,I.storyDialog=null,ni.close(),eo(),Ur.focus({preventScroll:!0})}function Sd(n){if(I.panel===n)return ka();ec(),I.storyDialog=null,I.panel=n,ni.open(n,n==="map"&&Gt?{...I,..._h}:I),Pn("click")}function Go(n,e,t){ec(),I.panel="dialog",ni.dialog(n,e,t)}function Vo(n,e){if(!fr){if(Ua.start(),n==="close"){ka();return}if(n==="panel"){Sd(e);return}if(n==="playmenu"||n==="play"||n==="sky"){if(I.rush)return Tn("按 X 结束当前挑战后切换");n==="playmenu"?Sd("games"):n==="sky"?T1():q_(e);return}if(I.rush&&["teleport","nav","item","interact"].includes(n)){n==="interact"?Dr.interact():Tn("按 X 结束挑战后再操作");return}if(!(I.sky&&["item","interact","view"].includes(n))){if(n==="teleport"||n==="nav"){let t=vi.find(i=>i.id===e.campus);if(!t?.places[e.index])return;if(ka(),Hr.clear(),n==="teleport"){let i=I.sky;dr(t,e.index).then(()=>{i&&!fr&&!I.room&&I.id===t.id&&(ni.visible(!0),Vr.start())})}else I.id!==e.campus?(I.sky&&Vr.land(),Gt&&Ho(),Hr.navigate(t,e.index)||dr(t,0,e.index)):(I.sky&&Vr.land(),Gt&&Ho(),I.nav=t.places[e.index],Tn("导航至 "+I.nav.name));return}if(n==="interact"){I.lap||(wh(),Ti.action());return}if(n==="item"){Ti.choose(e);return}n==="mute"&&(I.volume>.001?(y1=I.volume,I.volume=0):I.volume=y1),n==="volume"&&(I.volume=vh(e,0,1)),n==="hour"&&(I.hour=e),n==="cycle"&&(I.cycle=!!e,Pn("switch")),n==="quality"&&(I.quality=e,js=1,Kl()),n==="view"&&(I.first=!I.first,Pn("click")),n==="weather"&&(I.weather=e,I.hour=M1[e],Pn("switch")),n==="fullscreen"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>Tn("请使用 F11 全屏"))),Fi(),ni.update(I)}}}function Sh(){I.rush&&Dr.cancel(!0),Gr.stop(),Ti.clearFX(),I.scan=null,xh=0,Oo=!1,I.shutter=0,I.lap&&bh.cancel(!0),Object.assign(I,{speed:0,turn:0,jump:0,vy:0,velocity:0,ride:!1,seated:null,vehicle:null,round:null,item:0,challenge:"",kick:0,aim:0,talk:null,target:null}),eo()}function A1(){Gt&&(Kn.remove(Gt.group),Gt.dispose(),Gt=null,I.room="",Nt.root.visible=!0)}var mh=()=>new Promise(n=>requestAnimationFrame(n));async function dr(n,e,t=-1){if(!n||!n.places[e]||fr&&Nt)return;I.sky&&(Vr.cancel(),ni.visible(I.visible)),Hr.reset(),fr=!0,ec();let i=n.places[e],r=n.name+"　·　"+i.name;ni.loading(r,.01),await mh();try{A1(),Sh(),(!Nt||Nt.H.id!==n.id)&&(Nt&&(Kn.remove(Nt.root),Nt.dispose(),Nt=null,Ji.renderLists.dispose()),Nt=await Yf(n.id,Js.material,s=>ni.loading(r,s)),Kn.add(Nt.root)),zi=n,Zl=e,Hr.attach(Nt),Gr.attach(Nt),Object.assign(I,{id:n.id,campus:n.name,place:i.name,x:i.x,z:i.z,y:Nt.ground(i.x,i.z),pitch:i.pitch,yaw:i.yaw,nearest:i,nav:n.places[t]||null,focus:null}),ji=I.y,pr.reset(I,Nt),Mh.reset(I.id,Nt),Ql.reset(),ni.loading(r,.94),await mh(),Ld(.016,!0),await mh(),ni.loading(r,1),await mh(),fr=!1,ni.loading("",0),Pn("bell"),Fi(),Tn(t>=0?I.nav?"导航至 "+I.nav.name:"已到达 "+i.name:ms[i.type]?"按 E 进入"+ms[i.type]:"按 1 扫描地标　·　G 叫车　·　M 地图")}catch(s){console.error(s),ni.loading("读取校区失败，请检查 data 目录",0),showError(s.message)}}function Fa(n=null){if(Gt||I.seated||I.jump>.15)return Tn("请先回到室外平地");if(I.ride){tc();return}let e=pr.mount(I,Nt,n);Pn("bell"),I.ride&&(I.pitch=-.065,e?(I.gtaMode==="gta"&&Qs.addWanted(1,"强行征用路过电瓶车"),Tn("已抢到电瓶车　·　"+e.name+" 正朝你喊话")):Tn("W 加速　S 倒车　A/D 转向　空格刹车　Z 切换 25/45km/h　U 头盔　E 下车"))}function tc(){pr.stop(I,Nt),Pn("switch"),Tn("车辆已停放　·　靠近按 E 可继续骑行")}function Id(n){I.ride||Gt||I.lap||!ms[n.type]||(_h={x:I.x,z:I.z,y:I.y,yaw:I.yaw,pitch:I.pitch},Gt=I.id==="xiaoxiang"&&n.type==="library"?Q0(zi.name):fm(n.type,zi.name,{s:I,dialog:Go,play:Pn,save:Fi,toast:Tn}),Nt.root.visible=!1,Kn.add(Gt.group),Sh(),I.room=n.type,[I.x,I.z,I.yaw]=Gt.spawn,I.y=0,I.pitch=I.room==="range"?-.003:-.04,I.place=ms[I.room],ji=0,I.room==="range"&&Ti.choose(2),Pn("switch"),Tn(I.room==="range"?"按 E 开始计分　·　2 / 3 切换器材　·　X 离开":"沿房间走动，靠近设施按 E　·　X 返回校园"))}function Ho(){Gt&&(A1(),Sh(),Object.assign(I,_h),ji=I.y,I.place=I.nearest.name,Pn("switch"))}function Pd(n){n?(I.seated={x:I.x,y:I.y,z:I.z,yaw:I.yaw,pitch:I.pitch},[I.x,I.z,I.yaw]=n,I.pitch=-.08,I.jump=I.vy=I.speed=0):I.seated&&(Object.assign(I,I.seated),I.seated=null,ji=I.y,Gr.stop())}function E1(){Oo=!0}function v1(){let n=document.createElement("a");n.download="湘行_"+I.campus+"_"+I.place+"_"+Date.now()+".png",n.href=Ur.toDataURL("image/png"),document.body.appendChild(n),n.click(),n.remove(),I.shutter=1,Oo=!1}function Jl(n,e,t=.224){if(Gt){let[r,s,o,a]=Gt.bounds;if(n<r||n>s||e<o||e>a)return!1;for(let[c,l,h,u]of Gt.boxes)if(n>c-t&&n<l+t&&e>h-t&&e<u+t)return!1;return!0}let i=r=>Math.abs(r-I.y)<.455+Math.min(.29,I.jump*.53);return i(Nt.ground(n,e))&&i(Nt.ground(n+t,e))&&i(Nt.ground(n-t,e))&&i(Nt.ground(n,e+t))&&i(Nt.ground(n,e-t))}var vs=(...n)=>n.some(e=>Na.has(e)),$l=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),Y_=n=>Math.atan2(Lr(n),hr(n)),ji=0,C1=0;function Z_(n){if(I.seated||I.lap?.elapsed<0)return;let e=(vs("KeyW","ArrowUp")?1:0)-(vs("KeyS","ArrowDown")?1:0),t=(vs("KeyD","ArrowRight")?1:0)-(vs("KeyA","ArrowLeft")?1:0),i=0,r=0;if(I.turn=$l(I.turn,t,8,n),I.ride){let l=Qs.maxBikeSpeed(vs("ShiftLeft","ShiftRight"));I.velocity=$l(I.velocity,vs("Space")?0:e*(e>0?l:4.1),vs("Space")?10:e?1.55:2.15,n);let h=I.turn*(I.velocity<-.1?1:-1)*n*(1.37+.78/(1+Math.abs(I.velocity)));I.yaw+=h,I.drive=I.yaw,i=-Lr(I.drive)*I.velocity,r=-hr(I.drive)*I.velocity}else{let l=vs("ShiftLeft","ShiftRight"),h=Qs.walkRate(l,Gt),u=(jl?.52:1)*h/Math.max(1,Math.hypot(e,t));i=(-Lr(I.yaw)*e+hr(I.yaw)*t)*u,r=(-hr(I.yaw)*e-Lr(I.yaw)*t)*u,I.vy-=16.3*n,I.jump+=I.vy*n,I.jump<0&&(I.jump=I.vy=0)}let s=Math.max(1,Math.ceil(Math.hypot(i,r)*n/.165)),o=I.x,a=I.z;for(let l=0;l<s;l++){let h=I.x+i*n/s,u=I.z+r*n/s;(!I.rush||Dr.pass(h,I.z))&&Jl(h,I.z,I.ride?.31:.209)&&(I.x=h),(!I.rush||Dr.pass(I.x,u))&&Jl(I.x,u,I.ride?.31:.209)&&(I.z=u),I.y=Gt?0:Nt.ground(I.x,I.z)}let c=Math.hypot(I.x-o,I.z-a);I.ride&&c<Math.abs(I.velocity)*n*.38&&(I.velocity*=.62),I.speed=$l(I.speed,c/Math.max(.001,n),17,n),I.kmh=(I.ride?Math.abs(I.velocity):I.speed)*3.6,C1+=n*I.speed*2.85,ji=$l(ji,I.y,18,n)}function K_(n){I.aim=$l(I.aim,jl&&!I.ride&&I.item>0?1:0,16,n);let e=I.seated?1.17:I.ride?1.51:1.64,t=ji+e+I.jump,i=vh(I.pitch+I.kick*.018,-1.33,1.33),r=I.first&&!I.ride&&I.jump===0?.023*Lr(C1)*Math.min(1,I.speed*.3):0;if(en.position.set(I.x,t+r,I.z),en.rotation.set(i,I.yaw,I.ride?-I.turn*I.speed*.003:0,"YXZ"),!I.first&&I.item!==4){let o=(Gt?2.22:I.ride?4.76:I.seated?.outdoor?3.15:3.63)-I.aim*.98,a=I.yaw,c=.16;for(;c<o;c+=.115){let l=I.x+Lr(a)*c*hr(i),h=I.z+hr(a)*c*hr(i);if(!I.seated?.outdoor&&!Jl(l,h,.126))break}if(c=Math.max(.14,c-.14),Gt&&(c=Math.min(c,Math.max(.18,(({class:3.88,cafe:3.98,library:Gt.cameraCeiling?.(I.x,I.z)??6.7,range:5.01}[I.room]??4)-t)/Math.max(.01,.27-Lr(i))))),en.position.x+=Lr(a)*c*hr(i),en.position.y+=c*(.27-Lr(i)),en.position.z+=hr(a)*c*hr(i),en.position.y=Math.max(en.position.y,I.y+.37),I.seated?.outdoor&&(en.position.y+=.34),en.rotation.x=i-(I.room==="range"&&(I.item===2||I.item===3)?Math.atan2(.27*c,19+c):.169),(I.item===2||I.item===3)&&I.room!=="range"&&c>.65){let l=.455*Math.min(1,c/1.65),h=en.position.x+hr(a)*l,u=en.position.z-Lr(a)*l;Jl(h,u,.177)&&(en.position.x=h,en.position.z=u)}_s.visible=c>.53}else _s.visible=!1;if(en.fov=I.item===4?I.photoFov=yh*(1-.46*I.aim):66+I.speed*(I.ride?.68:.29)-I.aim*22,I.seated?.outdoor&&!I.first&&I.item!==4&&(en.fov=58),I.storyDialog&&I.panel==="dialog"){let s=I.storyDialog.x-I.x,o=I.storyDialog.z-I.z;en.rotation.set(-.33,Math.atan2(-s,-o)-.3,0,"YXZ"),en.fov=53}en.updateProjectionMatrix(),en.updateMatrixWorld()}function wh(){I.nav&&vn(I,I.nav)<(I.nav.to?2:4.3)&&!Gt&&(Tn("到达 "+I.nav.name),I.nav=null,Pn("bell"));let n=1/0,e=null,t=(i,r,s,o)=>{o<n&&(n=o,e={kind:i,p:r,label:s})};if(I.seated)t("up",null,I.seated.outdoor?"起身　·　K 留影":"起身",0);else if(I.ride)t("down",null,"停车下车",0);else if(Gt)for(let i of Gt.spots){let r=vn(I,i);r>i.r||i.kind==="shoot"&&I.round||t("indoor",i,i.label,r+(i.kind==="exit"?.48:0))}else{let i=zi.places[0],r=1/0;for(let u of zi.places){let p=vn(I,u);p<r&&(i=u,r=p)}I.nearest=i,I.place=i.name;let[s,o]=i.door,a=Math.hypot(I.x-s,I.z-o),c=I.id==="xiaoxiang"&&i.type==="library",l=c?"图书馆西门":ms[i.type];l&&(a<(c?7.2:5.7)||r<5.5)?t("building",i,"进入"+l,r<1.49?-.1:2.66):r<18&&!i.collected&&t("walk",i,"收集地标印章",3.1),Gr.target(t);let h=u=>((I.x-u.x)*Lr(I.yaw)+(I.z-u.z)*hr(I.yaw))/Math.max(.001,vn(I,u));for(let u of pr.bikes)u.active&&vn(I,u)<(u.owner?3.9:3.15)&&h(u)>-.62&&t("bike",u,u.owner?"抢下电瓶车":"骑电瓶车",vn(I,u)*.51+.52*(1-h(u)));for(let u of pr.list)u.active&&!u.bike&&vn(I,u)<3.1&&h(u)>.35&&t("person",u,"和"+u.name+"交谈",vn(I,u)*.75+.41*(1-h(u)))}if(I.ride){let i=zi.places.reduce((r,s)=>vn(I,r)<vn(I,s)?r:s);I.nearest=i,I.place=i.name}if(I.target=e,I.prompt=e?.label||"",I.lap&&(I.prompt="",I.target=null),I.objective=bh.valid()?I.lap?"按 J 结束计时赛":"按 J 参加环场计时赛":I.quest?I.quest.text:I.boost>0?"活力加速　"+Math.ceil(I.boost)+" s":"",I.street?(I.place=I.street,I.objective=I.roadText):I.campusRouteText&&(I.place="校内跨校通道",I.objective=I.campusRouteText),I.storyText&&!I.lap&&!I.street&&!I.campusRouteText&&(I.objective=I.storyText),I.focus=null,I.nav&&!I.street&&!Gt){let i=I.nav,r=vn(I,i),s=new q(i.x,Nt.ground(i.x,i.z)+2.8,i.z).project(en);(s.z>1||s.z<0)&&(s.x=Y_(Math.atan2(I.x-i.x,I.z-i.z)-I.yaw)>0?-1:1,s.y=0),I.focus={x:innerWidth*(1+s.x)/2,y:innerHeight*(1-s.y)/2,label:i.name,distance:r}}}function J_(n){if(fr||n.ctrlKey||n.metaKey||n.altKey)return;let e=n.code;if((e==="Tab"||e==="Space"||e.startsWith("Arrow"))&&n.preventDefault(),!n.repeat){if(Ua.start(),e==="Escape"){if(eo(),zr.isOpen()){zr.closeModal();return}I.panel&&ka();return}if(e==="KeyZ"&&!I.panel&&!zr.isOpen()){Qs.toggleMode();return}if(e==="KeyU"&&!I.panel&&!zr.isOpen()){Qs.toggleHelmet();return}if(e==="KeyO"&&!I.panel){zr.openModal("story");return}if(e==="KeyI"&&!I.panel){zr.openModal("life");return}if(e==="KeyY"&&!I.panel){zr.openModal("routes");return}if(!zr.isOpen()){if(e==="KeyH"||e==="Tab"||e==="KeyM"){Sd(e==="KeyH"?"help":e==="Tab"?"settings":"map");return}if(!I.panel){if(e==="KeyP"){Vo("playmenu");return}if(e==="KeyL"){Vo("sky");return}if(Na.add(e),e==="KeyK"){E1(),Pn("snap");return}if(!(I.sky&&!["KeyN","KeyT"].includes(e))&&!(I.rush&&(e==="KeyE"&&Dr.interact(),e==="KeyX"&&Dr.cancel(),e==="KeyB"&&(Dr.bell(),Pn("bell")),!["KeyF","KeyN","KeyV","KeyT","KeyC"].includes(e)))&&(e==="Space"&&!I.ride&&!I.jump&&!I.seated&&(I.vy=5.65,I.jump=.01),e==="KeyJ"&&bh.ask(),e==="KeyE"&&!I.lap&&(wh(),Ti.action()),e==="KeyG"&&!I.lap&&Fa(),e==="KeyF"&&(I.flashlight=!I.flashlight,Pn("click")),e==="KeyV"&&Vo("view"),e==="KeyC"&&(I.visible=!I.visible,ni.visible(I.visible)),e==="KeyX"&&Gt&&Ho(),(e==="KeyQ"||e==="Digit0")&&Ti.choose(0),/^Digit[1-5]$/.test(e)&&Ti.choose(+e.slice(-1)),e==="KeyR"&&Ti.reload(),e==="KeyB"&&I.ride&&Pn("bell"),e==="KeyT"&&(I.cycle=!I.cycle,Tn(I.cycle?"时间流动　·　10 分钟一昼夜":"已定格时刻"),Fi()),e==="KeyN")){let t=Object.keys(M1);Vo("weather",t[(t.indexOf(I.weather)+1)%t.length]),Tn(I.weather)}}}}}addEventListener("keydown",J_);addEventListener("keyup",n=>Na.delete(n.code));addEventListener("blur",eo);document.addEventListener("visibilitychange",()=>{w1=document.hidden,eo()});document.addEventListener("pointerlockchange",()=>{I.locked=document.pointerLockElement===Ur,I.locked||eo()});Ur.addEventListener("contextmenu",n=>n.preventDefault());Ur.addEventListener("wheel",n=>{fr||I.item!==4||I.panel||(n.preventDefault(),yh=vh(yh*Math.exp(n.deltaY*(n.deltaMode===1?.027:.0014)),13,79))},{passive:!1});Ur.addEventListener("mousedown",n=>{if(!(I.sky||I.panel||fr)){if(Ua.start(),!I.locked){Ur.requestPointerLock?.()?.catch(()=>{}),n.button===0&&[1,2,3,4].includes(I.item)&&(Yl=!0,Ti.use());return}n.button===2&&(jl=!0),n.button===0&&!I.ride&&(Yl=!0,Ti.use())}});addEventListener("mouseup",n=>{n.button===0&&(Yl=!1),n.button===2&&(jl=!1)});document.addEventListener("mousemove",n=>{if(I.sky||I.panel||fr||!I.locked&&!(I.ride&&n.buttons&1))return;let e=.00214*(1-.49*I.aim)*(I.item===4?yh/66:1);I.yaw-=n.movementX*e,I.ride&&(I.drive=I.yaw,vs("KeyA","KeyD","ArrowLeft","ArrowRight")||(I.turn=0)),I.pitch=vh(I.pitch-n.movementY*e,-1.39,1.39)});var _1=[0,0,0],_d=0,bd=0,Md=0,hi=0,Da=0,gh=0;function Ld(n,e=!1){if(!Nt)return;Rd&&$_();let t=Cd(),i=I.panel?0:n;if(I.cycle&&i&&(I.hour=(I.hour+i*.04)%24),I.sky){hi+=i,Vr.update(i);let{night:l,wind:h,snow:u}=Js.update({...I,quality:t},hi,n);Nt.update(I.x,I.z,t,hi,l,u,h),Hr.update(t,hi,l,u,h),Gr.update(0,hi),Vr.prepare(t),Js.U.reflecting.value=0,_s.visible=Bo.visible=!1,Ji.shadowMap.needsUpdate=Da%4===0,Ji.render(Kn,en),Oo&&(v1(),I.shutter=0,Tn("已保存航拍画面")),ni.update(I),Ua.update(I,n,hi),Da++;return}e||(hi+=i,Ti.update(i),i&&(Z_(i),Mh.update(i,Nt,Gt,pr),Ql.update(i,Nt,Gt),Ad.update(),Ed.update())),Hr.update(t,hi,..._1),Gr.update(i,hi),K_(n),Yl&&i&&Ti.use(!0);let{night:r,wind:s,snow:o,rain:a}=Js.update({...I,quality:t},hi,n);_1=[r,o,s],Gt?Gt.update(hi,i,I.hour):Nt.update(I.x,I.z,t,hi,r,o,s),pr.update(I,i,hi,Nt,Gt),bh.update(i,hi),wh(),I.rush&&Dr.update(i,hi);let c={time:hi,dt:i,speed:I.speed,ride:I.ride,run:I.speed>4,turn:I.turn,item:I.item,kick:I.kick,aim:Math.max(I.aim,I.drinking||0),reload:I.reload,sit:!!I.seated,jump:I.jump>.04,fov:en.fov};if(_s.position.set(I.x,ji+I.jump,I.z),_s.rotation.y=I.ride?I.drive:I.seated?.outdoor?Gr.hill.yaw:I.yaw,_s.userData.animate(c),Bo.userData.animate(c),Bo.visible=!1,!Gt&&t){let l={yuelu:I.z<0?11.6:1.87,lunan:-.51,tianxin:-.3,xinglin:-.2,xiaoxiang:-1.2}[I.id],h=l!=null&&Math.abs(I.y-l)<2.45;a||h?Js.reflect(a?I.y:l,t,Nt):Js.U.reflecting.value=0}else Js.U.reflecting.value=0;Bo.visible=I.first&&!Oo&&I.item!==4,Ti.frameFX(i,Oo),I.shutter=Math.max(0,(I.shutter||0)-n*3.6),I.item!==1?(I.scan=null,xh=0):(xh-=n)<=0&&(I.scan=Td(),xh=.065),Ji.shadowMap.needsUpdate=e||!!Gt||Da%(t===2?2:4)===0,Ji.render(Kn,en),Oo&&v1(),ni.update(I.panel==="map"&&Gt?{...I,..._h}:I),zr.update(),Ua.update(I,n,hi),Da++}function wd(n){if(window.verify?.manual){Md=n,requestAnimationFrame(wd);return}let e=Math.min(.064,(n-Md)*.001||.016);Md=n,!fr&&!w1&&(!I.panel||Da%3===0||I.panel==="settings"?(Ld(e),_d++):Da++,n-bd>1400&&(I.fps=Math.round(_d*1e3/(n-bd)),bd=n,_d=0,!I.panel&&Cd()===1&&(I.fps<37?gh++:gh=0,gh>=2&&js>.7&&(js=Math.max(.69,js-.105),gh=0,Kl()),I.fps>58&&js<1&&(js=Math.min(1,js+.043),Kl())))),requestAnimationFrame(wd)}Ji.shadowMap.autoUpdate=!1;addEventListener("pagehide",Fi);Ur.addEventListener("webglcontextlost",n=>{n.preventDefault(),Fi(),showError("显卡上下文丢失，请按 Ctrl+R 重载后切换至流畅画质。")});j_()&&(window.verify={s:I,sky:Vr,links:Hr,rush:Dr,stroll:Gr,trace:Td,keys:Na,command:Vo,act:Ti,crowd:pr,camera:en,hero:_s,hands:Bo,renderer:Ji,controls:wh,pass:Jl,draw:Ld,travel:dr,leave:Ho,ride:Fa,enter:Id,inside:()=>Gt,zone:()=>Nt,ready:()=>!fr,gta:Qs,gtaTraffic:Mh,gtaLaw:Ql,gtaStory:Ad,gtaLife:Ed,gtaHud:zr});function j_(){return new URLSearchParams(window.location.search).has("verify")}var b1=vi.find(n=>n.id===zo.id)||vi[0];dr(b1,b1.places[zo.index]?zo.index:0).then(()=>requestAnimationFrame(wd));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
