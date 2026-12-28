(()=>{var Ld=0,Ih=1,Dd=2;var Pa=1,Nd=2,Tr=3,Ai=0,En=1,kt=2,Os=0,wr=1,Ph=2,Lh=3,Dh=4,Dl=5;var Hi=100,Fd=101,Ud=102,Od=103,Bd=104,Nl=200,Ar=201,zd=202,Gd=203,Nh=204,Fh=205,kd=206,Vd=207,Hd=208,Wd=209,Xd=210,qd=211,Yd=212,Zd=213,Jd=214,Yo=0,Zo=1,Jo=2,hr=3,$o=4,Ko=5,Qo=6,jo=7,Uh=0,$d=1,Kd=2,Ei=0,Oh=1,Bh=2,zh=3,Gh=4,kh=5,Vh=6,La=7;var Hh=300,Wi=301,ms=302,Da=303,Na=304,ss=1e3,Si=1001,el=1002,$t=1003,Fl=1004;var Wh=1005;var An=1006,Qd=1007;var Bs=1008;var Cn=1009,Xh=1010,qh=1011,Er=1012,Ul=1013,li=1014,Gn=1015,ci=1016,Ol=1017,Bl=1018,zs=1020,Yh=35902,Zh=35899,Jh=1021,$h=1022,hi=1023,bi=1026,Ri=1027,zl=1028,Gl=1029,gs=1030,kl=1031;var Vl=1033,Fa=33776,Ua=33777,Oa=33778,Ba=33779,Hl=35840,Wl=35841,Xl=35842,ql=35843,Yl=36196,Zl=37492,Jl=37496,$l=37488,Kl=37489,za=37490,Ql=37491,jl=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,_c=36284,Ga=36285,xc=36286;var ta=2300,tl=2301,Wo=2302,yh=2303,Sh=2400,Mh=2401,bh=2402;var jd=3200;var vc=0,ef=1,Xi="",hn="srgb",na="srgb-linear",ia="linear",Lt="srgb";var Xo=7680;var tf=519,nf=512,sf=513,rf=514,Kh=515,af=516,of=517,Qh=518,jh=519,lf=35044;var eu="300 es",Yn=2e3,ur=2001;function Ep(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Rp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rp.Float16Array=Float16Array);function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){let i=dr("canvas");return i.style.display="block",i}var Yu={},fr=null;function tu(...i){let e="THREE."+i.shift();fr?fr("log",e,...i):console.log(e,...i)}function hf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=hf(i);let e="THREE."+i.shift();if(fr)fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=hf(i);let e="THREE."+i.shift();if(fr)fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in Yu||(Yu[e]=!0,Qe(...i))}function uf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var df={[Yo]:Yo,[Jo]:Qo,[$o]:$o,[hr]:Ko,[Zo]:Zo,[Qo]:Jo,[jo]:jo,[Ko]:hr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qc=Math.PI/180,nl=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Ip(i,e){return(i%e+e)%e}function Yc(i,e,t){return(1-t)*i+t*e}function yc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var lu=class lu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lu.prototype.isVector2=!0;var ce=lu,wi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],_=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==_){let p=l*d+c*f+h*_+u*v;p<0&&(d=-d,f=-f,_=-_,v=-v,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),w=Math.sin(x);m=Math.sin(m*x)/w,o=Math.sin(o*x)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+_*o,u=u*m+v*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+_*o,u=u*m+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*f-c*d,e[t+1]=l*_+h*d+c*u-o*f,e[t+2]=c*_+h*f+o*d-l*u,e[t+3]=h*_-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cu=class cu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cu.prototype.isVector3=!0;var P=cu,Zc=new P,Zu=new wi,hu=class hu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],_=n[8],v=s[0],p=s[3],m=s[6],x=s[1],w=s[4],M=s[7],A=s[2],T=s[5],g=s[8];return r[0]=a*v+o*x+l*A,r[3]=a*p+o*w+l*T,r[6]=a*m+o*M+l*g,r[1]=c*v+h*x+u*A,r[4]=c*p+h*w+u*T,r[7]=c*m+h*M+u*g,r[2]=d*v+f*x+_*A,r[5]=d*p+f*w+_*T,r[8]=d*m+f*M+_*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,_=t*u+n*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hu.prototype.isMatrix3=!0;var st=hu,Jc=new st,Ju=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let i={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[na]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Ju,fromXYZ:$u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var Tt=Dp();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=dr("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Np=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var Fp=0,Kc=new P,Mn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=An,a=Bs,o=hi,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Rr(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Hh;Mn.DEFAULT_ANISOTROPY=1;var uu=class uu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(_+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,M=(f+1)/2,A=(m+1)/2,T=(h+d)/4,g=(u+v)/4,b=(_+p)/4;return w>M&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=T/n,r=g/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=g/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-_)*(p-_)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};uu.prototype.isVector4=!0;var Gt=uu,sl=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ll=class Ll{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,_,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,_,v,p)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,_,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=_,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),a=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,_=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+_*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,_=c*h,v=c*u;t[0]=d+v*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,_=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,_=o*h,v=o*u;t[0]=l*h,t[4]=_*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=_*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+_,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Op)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),es.crossVectors(n,Dn),es.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),es.crossVectors(n,Dn)),es.normalize(),po.crossVectors(Dn,es),s[0]=es.x,s[4]=po.x,s[8]=Dn.x,s[1]=es.y,s[5]=po.y,s[9]=Dn.y,s[2]=es.z,s[6]=po.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],_=n[2],v=n[6],p=n[10],m=n[14],x=n[3],w=n[7],M=n[11],A=n[15],T=s[0],g=s[4],b=s[8],L=s[12],R=s[1],F=s[5],z=s[9],U=s[13],G=s[2],H=s[6],j=s[10],X=s[14],se=s[3],J=s[7],ie=s[11],Se=s[15];return r[0]=a*T+o*R+l*G+c*se,r[4]=a*g+o*F+l*H+c*J,r[8]=a*b+o*z+l*j+c*ie,r[12]=a*L+o*U+l*X+c*Se,r[1]=h*T+u*R+d*G+f*se,r[5]=h*g+u*F+d*H+f*J,r[9]=h*b+u*z+d*j+f*ie,r[13]=h*L+u*U+d*X+f*Se,r[2]=_*T+v*R+p*G+m*se,r[6]=_*g+v*F+p*H+m*J,r[10]=_*b+v*z+p*j+m*ie,r[14]=_*L+v*U+p*X+m*Se,r[3]=x*T+w*R+M*G+A*se,r[7]=x*g+w*F+M*H+A*J,r[11]=x*b+w*z+M*j+A*ie,r[15]=x*L+w*U+M*X+A*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],v=e[7],p=e[11],m=e[15],x=l*f-c*d,w=o*f-c*u,M=o*d-l*u,A=a*f-c*h,T=a*d-l*h,g=a*u-o*h;return t*(v*x-p*w+m*M)-n*(_*x-p*A+m*T)+s*(_*w-v*A+m*g)-r*(_*M-v*T+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],v=e[13],p=e[14],m=e[15],x=t*o-n*a,w=t*l-s*a,M=t*c-r*a,A=n*l-s*o,T=n*c-r*o,g=s*c-r*l,b=h*v-u*_,L=h*p-d*_,R=h*m-f*_,F=u*p-d*v,z=u*m-f*v,U=d*m-f*p,G=x*U-w*z+M*F+A*R-T*L+g*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return e[0]=(o*U-l*z+c*F)*H,e[1]=(s*z-n*U-r*F)*H,e[2]=(v*g-p*T+m*A)*H,e[3]=(d*T-u*g-f*A)*H,e[4]=(l*R-a*U-c*L)*H,e[5]=(t*U-s*R+r*L)*H,e[6]=(p*M-_*g-m*w)*H,e[7]=(h*g-d*M+f*w)*H,e[8]=(a*z-o*R+c*b)*H,e[9]=(n*R-t*z-r*b)*H,e[10]=(_*T-v*M+m*x)*H,e[11]=(u*M-h*T-f*x)*H,e[12]=(o*L-a*F-l*b)*H,e[13]=(t*F-n*L+s*b)*H,e[14]=(v*w-_*A-p*x)*H,e[15]=(h*A-u*w+d*x)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,_=r*u,v=a*h,p=a*u,m=o*u,x=l*c,w=l*h,M=l*u,A=n.x,T=n.y,g=n.z;return s[0]=(1-(v+m))*A,s[1]=(f+M)*A,s[2]=(_-w)*A,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(d+m))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(_+w)*g,s[9]=(p-x)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Yn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===Yn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ur)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Yn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===Yn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===ur)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ll.prototype.isMatrix4=!0;var Ft=Ll,Js=new P,ni=new Ft,Up=new P(0,0,0),Op=new P(1,1,1),es=new P,po=new P,Dn=new P,Ku=new Ft,Qu=new wi,zi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Bp=0,ju=new P,$s=new wi,Di=new Ft,mo=new P,Xr=new P,zp=new P,Gp=new wi,ed=new P(1,0,0),td=new P(0,1,0),nd=new P(0,0,1),id={type:"added"},kp={type:"removed"},Ks={type:"childadded",child:null},Qc={type:"childremoved",child:null},jc=!0,eh=!0,Wt=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new zi,n=new wi,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new st}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=jc,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Xr,mo,this.up):Di.lookAt(mo,Xr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Di),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kp),Qc.child=e,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=e}};Wt.DEFAULT_UP=new P(0,1,0);var xt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vp={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ws={h:0,s:0,l:0};function th(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Tt.workingColorSpace){if(e=Ip(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=th(a,r,e+1/3),this.g=th(a,r,e),this.b=th(a,r,e-1/3)}return Tt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return Tt.workingToColorSpace(Sn.copy(this),e),Math.round(gt(Sn.r*255,0,255))*65536+Math.round(gt(Sn.g*255,0,255))*256+Math.round(gt(Sn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=hn){Tt.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(ws),ii.s===0&&(ii.h=ws.h),ws.s===0&&(ws.h=ii.h);let n=Yc(ii.h,ws.h,t),s=Yc(ii.s,ws.s,t),r=Yc(ii.l,ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new qe;qe.NAMES=ff;var Is=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new P,Ni=new P,nh=new P,Fi=new P,Qs=new P,js=new P,sd=new P,ih=new P,sh=new P,rh=new P,ah=new Gt,oh=new Gt,lh=new Gt,aa=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ni.subVectors(n,t),nh.subVectors(e,t);let a=si.dot(si),o=si.dot(Ni),l=si.dot(nh),c=Ni.dot(Ni),h=Ni.dot(nh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ah.setScalar(0),oh.setScalar(0),lh.setScalar(0),ah.fromBufferAttribute(e,t),oh.fromBufferAttribute(e,n),lh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ah,r.x),a.addScaledVector(oh,r.y),a.addScaledVector(lh,r.z),a}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ni.subVectors(e,t),si.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),si.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Qs.subVectors(s,n),js.subVectors(r,n),ih.subVectors(e,n);let l=Qs.dot(ih),c=js.dot(ih);if(l<=0&&c<=0)return t.copy(n);sh.subVectors(e,s);let h=Qs.dot(sh),u=js.dot(sh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Qs,a);rh.subVectors(e,r);let f=Qs.dot(rh),_=js.dot(rh);if(_>=0&&f<=_)return t.copy(r);let v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(js,o);let p=h*_-f*u;if(p<=0&&u-h>=0&&f-_>=0)return sd.subVectors(r,s),o=(u-h)/(u-h+(f-_)),t.copy(s).addScaledVector(sd,o);let m=1/(p+v+d);return a=v*m,o=d*m,t.copy(n).addScaledVector(Qs,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),go.copy(n.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qr),_o.subVectors(this.max,qr),er.subVectors(e.a,qr),tr.subVectors(e.b,qr),nr.subVectors(e.c,qr),!ch(Hp,er,tr,nr,_o)))return!1;ts.subVectors(tr,er),ns.subVectors(nr,tr),As.subVectors(er,nr);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-As.z,As.y,ts.z,0,-ts.x,ns.z,0,-ns.x,As.z,0,-As.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-As.y,As.x,0];return ch(t,er,tr,nr,_o)?(xo.crossVectors(ts,ns),t=[xo.x,xo.y,xo.z],ch(t,er,tr,nr,_o)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new P,new P,new P,new P,new P,new P,new P,new P],ri=new P,go=new Un,er=new P,tr=new P,nr=new P,ts=new P,ns=new P,As=new P,qr=new P,_o=new P,xo=new P,Es=new P,Hp=[1,0,0,0,1,0,0,0,1];function ch(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nn=new P,vo=new ce,Wp=0,oi=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lf,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lp(e,this.array)}};var oa=class extends oi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends oi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends oi{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xp=new Un,Yr=new P,hh=new P,Gi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(hh)),this.expandByPoint(Yr.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qp=0,qn=new Ft,uh=new Wt,ir=new P,Nn=new Un,Zr=new Un,vi=new P,yo=new P,So=new P,Xt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ep(e)?la:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Nn.min),So.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(Nn.min,Zr.min),So.addVectors(Nn.max,Zr.max),Nn.expandByPoint(yo),Nn.expandByPoint(So)):(Nn.expandByPoint(Zr.min),Nn.expandByPoint(Zr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(e,c),vi.add(ir)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new P,l[L]=new P;let h=new P,u=new P,d=new P,f=new ce,_=new ce,v=new ce,p=new P,m=new P;function x(L,R,F){c[L]=c[R]=c[F]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,L),_.fromBufferAttribute(r,R),v.fromBufferAttribute(r,F),u.sub(h),d.sub(h),_.sub(f),v.sub(f);let z=1/(_.x*v.y-v.x*_.y);isFinite(z)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-_.y).multiplyScalar(z),m.copy(d).multiplyScalar(_.x).addScaledVector(u,-v.x).multiplyScalar(z),o[L].add(p),o[R].add(p),o[F].add(p),l[L].add(m),l[R].add(m),l[F].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,R=w.length;L<R;++L){let F=w[L],z=F.start,U=F.count;for(let G=z,H=Math.min(e.count,z+U);G<H;G+=3)x(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let M=new P,A=new P,T=new P,g=new P;function b(L){T.fromBufferAttribute(s,L),g.copy(T);let R=o[L];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),A.crossVectors(g,R);let z=A.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,z)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)d[_++]=c[f++]}return new oi(d,h,u)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dh=new P,Yp=new P,Zp=new st,ai=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=dh.subVectors(n,t).cross(Yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zp.getNormalMatrix(e),s=this.coplanarPoint(dh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jp=0,ki=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=wr,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Fh,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new P,fh=new P,Mo=new P,bo=new P,ca=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fh.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),bo.copy(this.origin).sub(fh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mo),o=bo.dot(this.direction),l=-bo.dot(Mo),c=bo.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fh).addScaledVector(Mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,_=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=n.x-a.x,x=n.y-a.y,w=n.z-a.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(h),g,b,L,R,F,z,U,G,H,j,X,se;if(M>=A&&M>=T?(L=l,z=u,H=_,se=m,l>=0?(g=c,b=h,R=d,F=f,U=v,G=p,j=x,X=w):(g=h,b=c,R=f,F=d,U=p,G=v,j=w,X=x)):A>=T?(L=c,z=d,H=v,se=x,c>=0?(g=h,b=l,R=f,F=u,U=p,G=_,j=w,X=m):(g=l,b=h,R=u,F=f,U=_,G=p,j=m,X=w)):(L=h,z=f,H=p,se=w,h>=0?(g=l,b=c,R=u,F=d,U=_,G=v,j=m,X=x):(g=c,b=l,R=d,F=u,U=v,G=_,j=x,X=m)),L===0)return null;let J=g/L,ie=b/L,Se=1/L,Fe=R-J*z,nt=F-ie*z,K=U-J*H,Ee=G-ie*H,Le=j-J*se,Xe=X-ie*se,me=Le*Ee-Xe*K,Oe=Fe*Xe-nt*Le,ot=K*nt-Ee*Fe;if(s){if(me<0||Oe<0||ot<0)return null}else if((me<0||Oe<0||ot<0)&&(me>0||Oe>0||ot>0))return null;let We=me+Oe+ot;if(We===0)return null;let lt=Se*(me*z+Oe*H+ot*se);return(We>0?lt<0:lt>0)?null:this.at(lt/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rd=new Ft,Rs=new ca,To=new Gi,ad=new P,wo=new P,Ao=new P,Eo=new P,od=new P,ld=new P,cd=new P,Ro=new ce,Co=new ce,Io=new ce,ph=new Gt,Po=new Gt,hd=new P,Lo=new P,Ct=class extends Wt{constructor(e=new Xt,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Po.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ph.fromBufferAttribute(a[c],t),o?Po.addScaledVector(ph,u):Po.addScaledVector(ph.sub(n),u))}n.add(Po)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Rs.copy(e.ray).recast(e.near),!(To.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(To,ad)===null||Rs.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(rd.copy(r).invert(),Rs.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let p=d[_],m=a[p.materialIndex],x=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,A=w;M<A;M+=3){let T=o.getX(M),g=o.getX(M+1),b=o.getX(M+2);s=Do(this,m,e,n,c,h,u,T,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=_,m=v;p<m;p+=3){let x=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);s=Do(this,a,e,n,c,h,u,x,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let p=d[_],m=a[p.materialIndex],x=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,A=w;M<A;M+=3){let T=M,g=M+1,b=M+2;s=Do(this,m,e,n,c,h,u,T,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=_,m=v;p<m;p+=3){let x=p,w=p+1,M=p+2;s=Do(this,a,e,n,c,h,u,x,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function $p(i,e,t,n,s,r,a,o){let l;if(e.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ai,o),l===null)return null;Lo.copy(o),Lo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:i}}function Do(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,wo),i.getVertexAttribute("position",l,Ao),i.getVertexAttribute("position",c,Eo);let h=$p(i,e,t,n,wo,Ao,Eo,hd);if(h){let u=new P;aa.getBarycoord(hd,wo,Ao,Eo,u),s&&(i.getVertexAttribute("uv",o,Ro),i.getVertexAttribute("uv",l,Co),i.getVertexAttribute("uv",c,Io),h.uv=new ce().addScaledVector(Ro,u.x).addScaledVector(Co,u.y).addScaledVector(Io,u.z)),r&&(i.getVertexAttribute("uv1",o,Ro),i.getVertexAttribute("uv1",l,Co),i.getVertexAttribute("uv1",c,Io),h.uv1=new ce().addScaledVector(Ro,u.x).addScaledVector(Co,u.y).addScaledVector(Io,u.z)),a&&(i.getVertexAttribute("normal",o,od),i.getVertexAttribute("normal",l,ld),i.getVertexAttribute("normal",c,cd),h.normal=new P().addScaledVector(od,u.x).addScaledVector(ld,u.y).addScaledVector(cd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};aa.getNormal(wo,Ao,Eo,d.normal),h.face=d,h.barycoord=u}return h}var ha=class extends Mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=$t,h=$t,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends oi{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new Ft,ud=new Ft,No=[],dd=new Un,Kp=new Ft,Jr=new Ct,$r=new Gi,On=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),dd.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(dd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),$r.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),ud.multiplyMatrices(n,sr),Jr.matrixWorld=ud,Jr.raycast(e,No);for(let a=0,o=No.length;a<o;a++){let l=No[a];l.instanceId=r,l.object=this,t.push(l)}No.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,zl,Gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new Gi,Qp=new ce(.5,.5),Fo=new P,as=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],v=r[9],p=r[10],m=r[11],x=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-_,A-x).normalize(),s[1].setComponents(c+a,f+h,m+_,A+x).normalize(),s[2].setComponents(c+o,f+u,m+v,A+w).normalize(),s[3].setComponents(c-o,f-u,m-v,A-w).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,A-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,A-M).normalize(),t===Yn)s[5].setComponents(c+l,f+d,m+p,A+M).normalize();else if(t===ur)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=Qp.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Fo.x=s.normal.x>0?e.max.x:e.min.x,Fo.y=s.normal.y>0?e.max.y:e.min.y,Fo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new Ft,al=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var gr=class extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new P,ll=new P,pd=new Ft,Kr=new ca,Uo=new Gi,mh=new P,md=new P,cl=class extends Wt{constructor(e=new Xt,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ol.fromBufferAttribute(t,s-1),ll.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ol.distanceTo(ll);e.setAttribute("lineDistance",new je(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,e.ray.intersectsSphere(Uo)===!1)return;pd.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(pd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let v=f,p=_-1;v<p;v+=c){let m=h.getX(v),x=h.getX(v+1),w=Oo(this,e,Kr,l,m,x,v);w&&t.push(w)}if(this.isLineLoop){let v=h.getX(_-1),p=h.getX(f),m=Oo(this,e,Kr,l,v,p,_-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let v=f,p=_-1;v<p;v+=c){let m=Oo(this,e,Kr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Oo(this,e,Kr,l,_-1,f,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ol.fromBufferAttribute(o,s),ll.fromBufferAttribute(o,r),t.distanceSqToSegment(ol,ll,mh,md)>n)return;mh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mh);if(!(c<e.near||c>e.far))return{distance:c,point:md.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var gd=new P,_d=new P,da=class extends cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gd.fromBufferAttribute(t,s),_d.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(_d);e.setAttribute("lineDistance",new je(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fa=class extends Mn{constructor(e=[],t=Wi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},os=class extends Mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends Mn{constructor(e,t,n=li,s,r,a,o=$t,l=$t,c,h=bi,u=1){if(h!==bi&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends Vi{constructor(e,t=li,n=Wi,s,r,a=$t,o=$t,l,c=bi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jn=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function _(v,p,m,x,w,M,A,T,g,b,L){let R=M/g,F=A/b,z=M/2,U=A/2,G=T/2,H=g+1,j=b+1,X=0,se=0,J=new P;for(let ie=0;ie<j;ie++){let Se=ie*F-U;for(let Fe=0;Fe<H;Fe++){let nt=Fe*R-z;J[v]=nt*x,J[p]=Se*w,J[m]=G,c.push(J.x,J.y,J.z),J[v]=0,J[p]=0,J[m]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(Fe/g),u.push(1-ie/b),X+=1}}for(let ie=0;ie<b;ie++)for(let Se=0;Se<g;Se++){let Fe=d+Se+H*ie,nt=d+Se+H*(ie+1),K=d+(Se+1)+H*(ie+1),Ee=d+(Se+1)+H*ie;l.push(Fe,nt,Ee),l.push(nt,K,Ee),se+=6}o.addGroup(f,se,L),f+=se,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ps=class i extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,v=[],p=n/2,m=0;x(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function x(){let M=new P,A=new P,T=0,g=(t-e)/n;for(let b=0;b<=r;b++){let L=[],R=b/r,F=R*(t-e)+e;for(let z=0;z<=s;z++){let U=z/s,G=U*l+o,H=Math.sin(G),j=Math.cos(G);A.x=F*H,A.y=-R*n+p,A.z=F*j,u.push(A.x,A.y,A.z),M.set(H,g,j).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-R),L.push(_++)}v.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let R=v[L][b],F=v[L+1][b],z=v[L+1][b+1],U=v[L][b+1];(e>0||L!==0)&&(h.push(R,F,U),T+=3),(t>0||L!==r-1)&&(h.push(F,z,U),T+=3)}c.addGroup(m,T,0),m+=T}function w(M){let A=_,T=new ce,g=new P,b=0,L=M===!0?e:t,R=M===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),_++;let F=_;for(let z=0;z<=s;z++){let G=z/s*l+o,H=Math.cos(G),j=Math.sin(G);g.x=L*j,g.y=p*R,g.z=L*H,u.push(g.x,g.y,g.z),d.push(0,R,0),T.x=H*.5+.5,T.y=j*.5*R+.5,f.push(T.x,T.y),_++}for(let z=0;z<s;z++){let U=A+z,G=F+z;M===!0?h.push(G,G+1,U):h.push(G+1,G,U),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ls=class i extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let w=new P,M=new P,A=new P;for(let T=0;T<t.length;T+=3)f(t[T+0],w),f(t[T+1],M),f(t[T+2],A),l(w,M,A,x)}function l(x,w,M,A){let T=A+1,g=[];for(let b=0;b<=T;b++){g[b]=[];let L=x.clone().lerp(M,b/T),R=w.clone().lerp(M,b/T),F=T-b;for(let z=0;z<=F;z++)z===0&&b===T?g[b][z]=L:g[b][z]=L.clone().lerp(R,z/F)}for(let b=0;b<T;b++)for(let L=0;L<2*(T-b)-1;L++){let R=Math.floor(L/2);L%2===0?(d(g[b][R+1]),d(g[b+1][R]),d(g[b][R])):(d(g[b][R+1]),d(g[b+1][R+1]),d(g[b+1][R]))}}function c(x){let w=new P;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(x),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let x=new P;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];let M=p(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(M,1-A)}_(),u()}function u(){for(let x=0;x<a.length;x+=6){let w=a[x+0],M=a[x+2],A=a[x+4],T=Math.max(w,M,A),g=Math.min(w,M,A);T>.9&&g<.1&&(w<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,w){let M=x*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function _(){let x=new P,w=new P,M=new P,A=new P,T=new ce,g=new ce,b=new ce;for(let L=0,R=0;L<r.length;L+=9,R+=6){x.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),T.set(a[R+0],a[R+1]),g.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),A.copy(x).add(w).add(M).divideScalar(3);let F=p(A);v(T,R+0,x,F),v(g,R+2,w,F),v(b,R+4,M,F)}}function v(x,w,M,A){A<0&&x.x===1&&(a[w]=x.x-1),M.x===0&&M.z===0&&(a[w]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},_a=class i extends ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Ft;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends _r{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function iu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var xd=new P,vd=new P,gh=new iu,_h=new iu,xh=new iu,xr=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vd.subVectors(s[0],s[1]).add(s[0]),c=vd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),_<1e-4&&(_=v),p<1e-4&&(p=v),gh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,v,p),_h.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,v,p),xh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,v,p)}else this.curveType==="catmullrom"&&(gh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),_h.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),xh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(gh.calc(l),_h.calc(l),xh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function jp(i,e){let t=1-i;return t*t*e}function em(i,e){return 2*(1-i)*i*e}function tm(i,e){return i*i*e}function jr(i,e,t,n){return jp(i,e)+em(i,t)+tm(i,n)}function nm(i,e){let t=1-i;return t*t*t*e}function im(i,e){let t=1-i;return 3*t*t*i*e}function sm(i,e){return 3*(1-i)*i*i*e}function rm(i,e){return i*i*i*e}function ea(i,e,t,n,s){return nm(i,e)+im(i,t)+sm(i,n)+rm(i,s)}var xa=class extends Bn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends Bn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Bn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Bn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Bn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ls=class extends Bn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(e,s.x,r.x,a.x),jr(e,s.y,r.y,a.y),jr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(yd(o,l.x,c.x,h.x,u.x),yd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:xr,CubicBezierCurve:xa,CubicBezierCurve3:ul,EllipseCurve:_r,LineCurve:va,LineCurve3:dl,QuadraticBezierCurve:ya,QuadraticBezierCurve3:Ls,SplineCurve:Sa}),pl=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ds=class extends pl{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ya(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new xa(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new _r(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cs=class extends Ds{constructor(e){super(e),this.uuid=Rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ds().fromJSON(s))}return this}};function am(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=pf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=um(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],_=i[d+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ma(r,a,t,o,l,c,0),a}function pf(i,e,t,n,s){let r;if(s===Mm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Sd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Sd(a/n|0,i[a],i[a+1],r);return r&&vr(r,r.next)&&(Ta(r),r=r.next),r}function Ns(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vr(t,t.next)||Jt(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ma(i,e,t,n,s,r,a){if(!i)return;!a&&r&&gm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?lm(i,n,s,r):om(i)){e.push(l.i,i.i,c.i),Ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=cm(Ns(i),e),Ma(i,e,t,n,s,r,2)):a===2&&hm(i,e,t,n,s,r):Ma(Ns(i),e,t,n,s,r,1);break}}}function om(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&Qr(s,o,r,l,a,c,_.x,_.y)&&Jt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function lm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Jt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),_=Math.min(h,u,d),v=Math.max(o,l,c),p=Math.max(h,u,d),m=Th(f,_,e,t,n),x=Th(v,p,e,t,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=m&&M&&M.z<=x;){if(w.x>=f&&w.x<=v&&w.y>=_&&w.y<=p&&w!==s&&w!==a&&Qr(o,h,l,u,c,d,w.x,w.y)&&Jt(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=v&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&Qr(o,h,l,u,c,d,M.x,M.y)&&Jt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=v&&w.y>=_&&w.y<=p&&w!==s&&w!==a&&Qr(o,h,l,u,c,d,w.x,w.y)&&Jt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=v&&M.y>=_&&M.y<=p&&M!==s&&M!==a&&Qr(o,h,l,u,c,d,M.x,M.y)&&Jt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vr(n,s)&&gf(n,t,t.next,s)&&ba(n,s)&&ba(s,n)&&(e.push(n.i,t.i,s.i),Ta(t),Ta(t.next),t=i=s),t=t.next}while(t!==i);return Ns(t)}function hm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vm(a,o)){let l=_f(a,o);a=Ns(a,a.next),l=Ns(l,l.next),Ma(a,e,t,n,s,r,0),Ma(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function um(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=pf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(xm(c))}s.sort(dm);for(let r=0;r<s.length;r++)t=fm(s[r],t);return t}function dm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function fm(i,e){let t=pm(i,e);if(!t)return e;let n=_f(t,i);return Ns(n,n.next),Ns(t,t.next)}function pm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(vr(i,t))return t;do{if(vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&mf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ba(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&mm(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function mm(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function gm(i,e,t,n){let s=i;do s.z===0&&(s.z=Th(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_m(s)}function _m(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Th(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function xm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function mf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Qr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&mf(i,e,t,n,s,r,a,o)}function vm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ym(i,e)&&(ba(i,e)&&ba(e,i)&&Sm(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||vr(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vr(i,e){return i.x===e.x&&i.y===e.y}function gf(i,e,t,n){let s=zo(Jt(i,e,t)),r=zo(Jt(i,e,n)),a=zo(Jt(t,n,i)),o=zo(Jt(t,n,e));return!!(s!==r&&a!==o||s===0&&Bo(i,t,e)||r===0&&Bo(i,n,e)||a===0&&Bo(t,i,n)||o===0&&Bo(t,e,n))}function Bo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function zo(i){return i>0?1:i<0?-1:0}function ym(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ba(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function Sm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _f(i,e){let t=wh(i.i,i.x,i.y),n=wh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sd(i,e,t,n){let s=wh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ah=class{static triangulate(e,t,n=2){return am(e,t,n)}},Mi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Md(e),bd(n,e);let a=e.length;t.forEach(Md);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,bd(n,t[l]);let o=Ah.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Md(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wa=class i extends Xt{constructor(e=new cs([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:bm,w,M=!1,A,T,g,b;if(m){w=m.getSpacedPoints(h),M=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,ne),T=new P,g=new P,b=new P}d||(p=0,f=0,_=0,v=0);let L=o.extractPoints(c),R=L.shape,F=L.holes;!Mi.isClockWise(R)&&(R=R.reverse());for(let ne=0,ge=F.length;ne<ge;ne++){let he=F[ne];Mi.isClockWise(he)&&(F[ne]=he.reverse())}function U(ne){let he=10000000000000001e-36,Ue=ne[0];for(let ve=1;ve<=ne.length;ve++){let it=ve%ne.length,Ge=ne[it],tt=Ge.x-Ue.x,rt=Ge.y-Ue.y,St=tt*tt+rt*rt,D=Math.max(Math.abs(Ge.x),Math.abs(Ge.y),Math.abs(Ue.x),Math.abs(Ue.y)),Ot=he*D*D;if(St<=Ot){ne.splice(it,1),ve--;continue}Ue=Ge}}U(R),F.forEach(U);let G=F.length,H=R;for(let ne=0;ne<G;ne++){let ge=F[ne];R=R.concat(ge)}function j(ne,ge,he){return ge||et("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ge,he)}let X=R.length;function se(ne,ge,he){let Ue,ve,it,Ge=ne.x-ge.x,tt=ne.y-ge.y,rt=he.x-ne.x,St=he.y-ne.y,D=Ge*Ge+tt*tt,Ot=Ge*St-tt*rt;if(Math.abs(Ot)>Number.EPSILON){let ct=Math.sqrt(D),Et=Math.sqrt(rt*rt+St*St),ye=ge.x-tt/ct,ut=ge.y+Ge/ct,Ce=he.x-St/Et,Je=he.y+rt/Et,E=((Ce-ye)*St-(Je-ut)*rt)/(Ge*St-tt*rt);Ue=ye+Ge*E-ne.x,ve=ut+tt*E-ne.y;let y=Ue*Ue+ve*ve;if(y<=2)return new ce(Ue,ve);it=Math.sqrt(y/2)}else{let ct=!1;Ge>Number.EPSILON?rt>Number.EPSILON&&(ct=!0):Ge<-Number.EPSILON?rt<-Number.EPSILON&&(ct=!0):Math.sign(tt)===Math.sign(St)&&(ct=!0),ct?(Ue=-tt,ve=Ge,it=Math.sqrt(D)):(Ue=Ge,ve=tt,it=Math.sqrt(D/2))}return new ce(Ue/it,ve/it)}let J=[];for(let ne=0,ge=H.length,he=ge-1,Ue=ne+1;ne<ge;ne++,he++,Ue++)he===ge&&(he=0),Ue===ge&&(Ue=0),J[ne]=se(H[ne],H[he],H[Ue]);let ie=[],Se,Fe=J.concat();for(let ne=0,ge=G;ne<ge;ne++){let he=F[ne];Se=[];for(let Ue=0,ve=he.length,it=ve-1,Ge=Ue+1;Ue<ve;Ue++,it++,Ge++)it===ve&&(it=0),Ge===ve&&(Ge=0),Se[Ue]=se(he[Ue],he[it],he[Ge]);ie.push(Se),Fe=Fe.concat(Se)}let nt;if(p===0)nt=Mi.triangulateShape(H,F);else{let ne=[],ge=[];for(let he=0;he<p;he++){let Ue=he/p,ve=f*Math.cos(Ue*Math.PI/2),it=_*Math.sin(Ue*Math.PI/2)+v;for(let Ge=0,tt=H.length;Ge<tt;Ge++){let rt=j(H[Ge],J[Ge],it);Oe(rt.x,rt.y,-ve),Ue===0&&ne.push(rt)}for(let Ge=0,tt=G;Ge<tt;Ge++){let rt=F[Ge];Se=ie[Ge];let St=[];for(let D=0,Ot=rt.length;D<Ot;D++){let ct=j(rt[D],Se[D],it);Oe(ct.x,ct.y,-ve),Ue===0&&St.push(ct)}Ue===0&&ge.push(St)}}nt=Mi.triangulateShape(ne,ge)}let K=nt.length,Ee=_+v;for(let ne=0;ne<X;ne++){let ge=d?j(R[ne],Fe[ne],Ee):R[ne];M?(g.copy(A.normals[0]).multiplyScalar(ge.x),T.copy(A.binormals[0]).multiplyScalar(ge.y),b.copy(w[0]).add(g).add(T),Oe(b.x,b.y,b.z)):Oe(ge.x,ge.y,0)}for(let ne=1;ne<=h;ne++)for(let ge=0;ge<X;ge++){let he=d?j(R[ge],Fe[ge],Ee):R[ge];M?(g.copy(A.normals[ne]).multiplyScalar(he.x),T.copy(A.binormals[ne]).multiplyScalar(he.y),b.copy(w[ne]).add(g).add(T),Oe(b.x,b.y,b.z)):Oe(he.x,he.y,u/h*ne)}for(let ne=p-1;ne>=0;ne--){let ge=ne/p,he=f*Math.cos(ge*Math.PI/2),Ue=_*Math.sin(ge*Math.PI/2)+v;for(let ve=0,it=H.length;ve<it;ve++){let Ge=j(H[ve],J[ve],Ue);Oe(Ge.x,Ge.y,u+he)}for(let ve=0,it=F.length;ve<it;ve++){let Ge=F[ve];Se=ie[ve];for(let tt=0,rt=Ge.length;tt<rt;tt++){let St=j(Ge[tt],Se[tt],Ue);M?Oe(St.x,St.y+w[h-1].y,w[h-1].x+he):Oe(St.x,St.y,u+he)}}}Le(),Xe();function Le(){let ne=s.length/3;if(d){let ge=0,he=X*ge;for(let Ue=0;Ue<K;Ue++){let ve=nt[Ue];ot(ve[2]+he,ve[1]+he,ve[0]+he)}ge=h+p*2,he=X*ge;for(let Ue=0;Ue<K;Ue++){let ve=nt[Ue];ot(ve[0]+he,ve[1]+he,ve[2]+he)}}else{for(let ge=0;ge<K;ge++){let he=nt[ge];ot(he[2],he[1],he[0])}for(let ge=0;ge<K;ge++){let he=nt[ge];ot(he[0]+X*h,he[1]+X*h,he[2]+X*h)}}n.addGroup(ne,s.length/3-ne,0)}function Xe(){let ne=s.length/3,ge=0;me(H,ge),ge+=H.length;for(let he=0,Ue=F.length;he<Ue;he++){let ve=F[he];me(ve,ge),ge+=ve.length}n.addGroup(ne,s.length/3-ne,1)}function me(ne,ge){let he=ne.length;for(;--he>=0;){let Ue=he,ve=he-1;ve<0&&(ve=ne.length-1);for(let it=0,Ge=h+p*2;it<Ge;it++){let tt=X*it,rt=X*(it+1),St=ge+Ue+tt,D=ge+ve+tt,Ot=ge+ve+rt,ct=ge+Ue+rt;We(St,D,Ot,ct)}}}function Oe(ne,ge,he){l.push(ne),l.push(ge),l.push(he)}function ot(ne,ge,he){lt(ne),lt(ge),lt(he);let Ue=s.length/3,ve=x.generateTopUV(n,s,Ue-3,Ue-2,Ue-1);yt(ve[0]),yt(ve[1]),yt(ve[2])}function We(ne,ge,he,Ue){lt(ne),lt(ge),lt(Ue),lt(ge),lt(he),lt(Ue);let ve=s.length/3,it=x.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);yt(it[0]),yt(it[1]),yt(it[3]),yt(it[1]),yt(it[2]),yt(it[3])}function lt(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function yt(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Tm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fl[s.type]().fromJSON(s)),new i(n,e.options)}},bm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],_=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-_),new ce(v,1-m)]:[new ce(o,1-l),new ce(h,1-u),new ce(f,1-_),new ce(p,1-m)]}};function Tm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var yr=class i extends ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fs=class i extends Xt{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new ce,f=new P,_=new P,v=new P,p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(_)}for(let x=0;x<=t;x++){let w=n+x*h*s,M=Math.sin(w),A=Math.cos(w);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*M,u.y=e[T].y,u.z=e[T].x*A,a.push(u.x,u.y,u.z),d.x=x/t,d.y=T/(e.length-1),o.push(d.x,d.y);let g=l[3*T+0]*M,b=l[3*T+1],L=l[3*T+0]*A;c.push(g,b,L)}}for(let x=0;x<t;x++)for(let w=0;w<e.length-1;w++){let M=w+x*e.length,A=M,T=M+e.length,g=M+e.length+1,b=M+1;r.push(A,T,b),r.push(g,b,T)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var $n=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],_=[],v=[],p=[];for(let m=0;m<h;m++){let x=m*d-a;for(let w=0;w<c;w++){let M=w*u-r;_.push(M,-x,0),v.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let w=x+c*m,M=x+c*(m+1),A=x+1+c*(m+1),T=x+1+c*m;f.push(w,M,T),f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new je(_,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Aa=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new P,_=new ce;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,h.push(_.x,_.y)}u+=d}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let x=m+p,w=x,M=x+n+1,A=x+n+2,T=x+1;o.push(w,M,T),o.push(M,A,T)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ea=class i extends Xt{constructor(e=new cs([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,_=d.holes;Mi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=_.length;p<m;p++){let x=_[p];Mi.isClockWise(x)===!0&&(_[p]=x.reverse())}let v=Mi.triangulateShape(f,_);for(let p=0,m=_.length;p<m;p++){let x=_[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){let x=v[p],w=x[0]+u,M=x[1]+u,A=x[2]+u;n.push(w,M,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return wm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function wm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Kt=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],_=[],v=[],p=[];for(let m=0;m<=n;m++){let x=[],w=m/n,M=a+w*o,A=e*Math.cos(M),T=Math.sqrt(e*e-A*A),g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let b=0;b<=t;b++){let L=b/t,R=s+L*r;u.x=-T*Math.cos(R),u.y=A,u.z=T*Math.sin(R),_.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(L+g,1-w),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let w=h[m][x+1],M=h[m][x],A=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&f.push(w,M,T),(m!==n-1||l<Math.PI)&&f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new je(_,3)),this.setAttribute("normal",new je(v,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hs=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,_=new P;for(let v=0;v<=n;v++){let p=a+v/n*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(x),f.y=(e+t*Math.cos(p))*Math.sin(x),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),_.subVectors(f,d).normalize(),h.push(_.x,_.y,_.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,x=(s+1)*(v-1)+p-1,w=(s+1)*(v-1)+p,M=(s+1)*v+p;l.push(m,x,M),l.push(x,w,M)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Us=class i extends Xt{constructor(e=new Ls(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ce,h=new P,u=[],d=[],f=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function v(){for(let w=0;w<t;w++)p(w);p(r===!1?t:0),x(),m()}function p(w){h=e.getPointAt(w/t,h);let M=a.normals[w],A=a.binormals[w];for(let T=0;T<=s;T++){let g=T/s*Math.PI*2,b=Math.sin(g),L=-Math.cos(g);l.x=L*M.x+b*A.x,l.y=L*M.y+b*A.y,l.z=L*M.z+b*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=t;w++)for(let M=1;M<=s;M++){let A=(s+1)*(w-1)+(M-1),T=(s+1)*w+(M-1),g=(s+1)*w+M,b=(s+1)*(w-1)+M;_.push(A,T,b),_.push(T,g,b)}}function x(){for(let w=0;w<=t;w++)for(let M=0;M<=s;M++)c.x=w/t,c.y=M/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new fl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Td(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function Td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}var xf={clone:Gs,merge:bn},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=Am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends Kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gl=class extends ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends gl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _l=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:r=e,o=2*t-n;break;case bh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:a=e,l=2*n-t;break;case bh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(s-t),v=_*_,p=v*_,m=-d*p+2*d*v-d*_,x=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*_+1,w=(-1-f)*p+(1.5+f)*v+.5*_,M=f*p-f*v;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+x*a[c+A]+w*a[l+A]+M*a[u+A];return r}},yl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Sl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ml=class extends us{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-t)/(s-t),v=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*_;return r}let d=o*2,f=e-1;for(let _=0;_!==o;++_){let v=a[c+_],p=a[l+_],m=f*d+_*2,x=u[m],w=u[m+1],M=e*d+_*2,A=h[M],T=h[M+1],g=Im(n,t,x,A,s);r[_]=vf(g,v,w,T,p)}return r}};function vf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Im(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=vf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Cm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Go(e.settings)&&(n.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case tl:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case yh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Go(this.settings)&&(wd(this.settings.inTangents,e),wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Go(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Cp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let _=0;_!==n;++_){let v=t[u+_];if(v!==t[d+_]||v!==t[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=tl;var ds=class extends zn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ta;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};bl.prototype.ValueTypeName="color";var Tl=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Tl.prototype.ValueTypeName="number";var wl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)wi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ra=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends zn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ta;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Al.prototype.ValueTypeName="vector";var qo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ed(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ed(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ed(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var El=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new El,Sr=class{constructor(e){this.manager=e!==void 0?e:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=new WeakMap,Rl=class extends Sr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ar.get(a);u===void 0&&(u=[],ar.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=dr("img");function l(){h(),t&&t(this);let u=ar.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ar.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),qo.remove(`image:${e}`);let d=ar.get(this)||[];for(let f=0;f<d.length;f++){let _=d[f];_.onError&&_.onError(u)}ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Ca=class extends Sr{constructor(e){super(e)}load(e,t,n,s){let r=new Mn,a=new Rl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Cl=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var vh=new Ft,Rd=new P,Cd=new P,Il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ur||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ko=new P,Vo=new wi,yi=new P,Ia=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ko,Vo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Vo,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ko,Vo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Vo,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},is=new P,Id=new ce,Pd=new ce,wn=class extends Ia{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Pd),t.subVectors(Pd,Id)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ps=class extends Ia{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eh=class extends Il{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends Cl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var or=-90,lr=1,br=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(or,lr,e,t);s.layers=this.layers,this.add(s);let r=new wn(or,lr,e,t);r.layers=this.layers,this.add(r);let a=new wn(or,lr,e,t);a.layers=this.layers,this.add(a);let o=new wn(or,lr,e,t);o.layers=this.layers,this.add(o);let l=new wn(or,lr,e,t);l.layers=this.layers,this.add(l);let c=new wn(or,lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Pl=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",Pm=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",Lm="[^"+ru.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",au),Nm=/(WCOD+)?/.source.replace("WCOD",Lm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Om=new RegExp("^"+Dm+Nm+Fm+Um+"$"),Bm=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],Rh=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pm,"")}static parseTrackName(e){let t=Om.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(n)||Ho.includes(t.objectIndex)||Ho.includes(s)||Ho.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Rh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $v=new Float32Array(1);var du=class du{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};du.prototype.isMatrix2=!0;var Ch=du;function ou(i,e,t,n){let s=zm(n);switch(t){case Jh:return i*e;case zl:return i*e/s.components*s.byteLength;case Gl:return i*e/s.components*s.byteLength;case gs:return i*e*2/s.components*s.byteLength;case kl:return i*e*2/s.components*s.byteLength;case $h:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case Vl:return i*e*4/s.components*s.byteLength;case Fa:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Hl:case Xl:return Math.max(i,8)*Math.max(e,8)/2;case Yl:case Zl:case $l:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jl:case za:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zm(i){switch(i){case Cn:case Xh:return{byteLength:1,components:1};case Er:case qh:case ci:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case li:case Ul:case Gn:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function km(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let _=1;_<d.length;_++){let v=d[f],p=d[_];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,d[f]=p)}d.length=f+1;for(let _=0,v=d.length;_<v;_++){let p=d[_];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$m=`#ifdef USE_BATCHING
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
#endif`,Km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,ng=`#ifdef USE_BUMPMAP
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,dg=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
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
#endif`,Rg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cg=`#ifdef USE_LIGHTMAP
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Dg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,zg=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Gg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#include <common>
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
}`,n_=`uniform vec3 diffuse;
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
}`,i_=`#define LAMBERT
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define MATCAP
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
}`,a_=`#define MATCAP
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
}`,o_=`#define NORMAL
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
}`,l_=`#define NORMAL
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
}`,c_=`#define PHONG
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
}`,h_=`#define PHONG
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
}`,u_=`#define STANDARD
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
}`,d_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,f_=`#define TOON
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
}`,p_=`#define TOON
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
}`,m_=`uniform float size;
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
}`,g_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,v_=`uniform float rotation;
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
}`,y_=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Vm,alphahash_pars_fragment:Hm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:qm,alphatest_pars_fragment:Ym,aomap_fragment:Zm,aomap_pars_fragment:Jm,batching_pars_vertex:$m,batching_vertex:Km,begin_vertex:Qm,beginnormal_vertex:jm,bsdfs:eg,iridescence_fragment:tg,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:sg,clipping_planes_pars_vertex:rg,clipping_planes_vertex:ag,color_fragment:og,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:hg,common:ug,defaultnormal_vertex:dg,displacementmap_pars_vertex:fg,displacementmap_vertex:pg,emissivemap_fragment:mg,emissivemap_pars_fragment:gg,colorspace_fragment:_g,colorspace_pars_fragment:xg,envmap_fragment:vg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Sg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Dg,envmap_vertex:bg,fog_vertex:Tg,fog_pars_vertex:wg,fog_fragment:Ag,fog_pars_fragment:Eg,gradientmap_pars_fragment:Rg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Ig,lights_lambert_pars_fragment:Pg,lights_pars_begin:Lg,lights_toon_fragment:Ng,lights_toon_pars_fragment:Fg,lights_phong_fragment:Ug,lights_phong_pars_fragment:Og,lights_physical_fragment:Bg,lights_physical_pars_fragment:zg,lights_fragment_begin:Gg,lights_fragment_maps:kg,lights_fragment_end:Vg,lightprobes_pars_fragment:Hg,logdepthbuf_fragment:Wg,logdepthbuf_pars_fragment:Xg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:Zg,map_pars_fragment:Jg,map_particle_fragment:$g,map_particle_pars_fragment:Kg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:jg,morphinstance_vertex:e0,morphcolor_vertex:t0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:a0,normal_pars_fragment:o0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:d0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:_0,project_vertex:x0,dithering_fragment:v0,dithering_pars_fragment:y0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:T0,shadowmap_vertex:w0,shadowmask_pars_fragment:A0,skinbase_vertex:E0,skinning_pars_vertex:R0,skinning_vertex:C0,skinnormal_vertex:I0,specularmap_fragment:P0,specularmap_pars_fragment:L0,tonemapping_fragment:D0,tonemapping_pars_fragment:N0,transmission_fragment:F0,transmission_pars_fragment:U0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:z0,worldpos_vertex:G0,background_vert:k0,background_frag:V0,backgroundCube_vert:H0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distance_vert:J0,distance_frag:$0,equirect_vert:K0,equirect_frag:Q0,linedashed_vert:j0,linedashed_frag:e_,meshbasic_vert:t_,meshbasic_frag:n_,meshlambert_vert:i_,meshlambert_frag:s_,meshmatcap_vert:r_,meshmatcap_frag:a_,meshnormal_vert:o_,meshnormal_frag:l_,meshphong_vert:c_,meshphong_frag:h_,meshphysical_vert:u_,meshphysical_frag:d_,meshtoon_vert:f_,meshtoon_frag:p_,points_vert:m_,points_frag:g_,shadow_vert:__,shadow_frag:x_,sprite_vert:v_,sprite_frag:y_},Ha=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Os});r.uniforms.tEquirect.value=t;let a=new Ct(s,r),o=t.minFilter;return t.minFilter===Bs&&(t.minFilter=An),new br(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new br(1,10,null),this._boxMesh=new Ct(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wi||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tc(i,e,t){return new Ha(i,{minFilter:Bs,generateMipmaps:e,type:ci,colorSpace:na,depthBuffer:t})}function Pr(i,e,t){return new Kn({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:En,blending:Os,depthTest:!1,depthWrite:!1})}function Sf(i){return Pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mf(i){return Pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S_=256,bf=256,M_=512,mu=class{constructor(e){this._cubeMapGenerator=new bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yc(6/r),16),S_),o=Math.min(2*a,bf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Tc(a,!1,!1),n.texture.minFilter=An);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=b_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wi||e.mapping===ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yc(s),bf),M_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function b_(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var De={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ii={basic:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:bn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:bn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:bn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new qe(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:bn([De.points,De.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:bn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:bn([De.common,De.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:bn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:bn([De.sprite,De.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:bn([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:bn([De.lights,De.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ii.physical={uniforms:bn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Sc={r:0,b:0,g:0},T_=new Ft,Hf=new st;Hf.set(-1,0,0,0,1,0,0,0,1);function w_(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,_=null;function v(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Wi||g===ms||g===Da||g===Na)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(A):T=e.get(T)}return T}function p(A){let T=A.background,g=f.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(A,g));let b=A.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==b){let L=T.image;if(!(L&&(T.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new mu(i)),g.renderTarget=_.fromTexture(T,b,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(A){let T=!1,g=v(A);g===null?w(a,o):g&&g.isColor&&(w(g,1),T=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,T){let g=v(T);g&&g.isCubeTexture?(c===void 0&&(c=new Ct(new Jn(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Gs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hf),c.material.toneMapped=Tt.getTransfer(g.colorSpace)!==Lt,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ct(new $n(2,2),new Kn({name:"BackgroundMaterial",uniforms:Gs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Tt.getTransfer(g.colorSpace)!==Lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,T){A.getRGB(Sc,su(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:m,addToRenderList:x,dispose:M}}function A_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,z,U,G,H){let j=!1,X=u(F,G,U,z);r!==X&&(r=X,c(r.object)),j=f(F,G,U,H),j&&_(F,G,U,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(F,z,U,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,z,U,G){let H=G.wireframe===!0,j=n[z.id];j===void 0&&(j={},n[z.id]=j);let X=F.isInstancedMesh===!0?F.id:0,se=j[X];se===void 0&&(se={},j[X]=se);let J=se[U.id];J===void 0&&(J={},se[U.id]=J);let ie=J[H];return ie===void 0&&(ie=d(l()),J[H]=ie),ie}function d(F){let z=[],U=[],G=[];for(let H=0;H<t;H++)z[H]=0,U[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:U,attributeDivisors:G,object:F,attributes:{},index:null}}function f(F,z,U,G){let H=r.attributes,j=z.attributes,X=0,se=U.getAttributes();for(let J in se)if(se[J].location>=0){let Se=H[J],Fe=j[J];if(Fe===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(Fe=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(Fe=F.instanceColor)),Se===void 0||Se.attribute!==Fe||Fe&&Se.data!==Fe.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function _(F,z,U,G){let H={},j=z.attributes,X=0,se=U.getAttributes();for(let J in se)if(se[J].location>=0){let Se=j[J];Se===void 0&&(J==="instanceMatrix"&&F.instanceMatrix&&(Se=F.instanceMatrix),J==="instanceColor"&&F.instanceColor&&(Se=F.instanceColor));let Fe={};Fe.attribute=Se,Se&&Se.data&&(Fe.data=Se.data),H[J]=Fe,X++}r.attributes=H,r.attributesNum=X,r.index=G}function v(){let F=r.newAttributes;for(let z=0,U=F.length;z<U;z++)F[z]=0}function p(F){m(F,0)}function m(F,z){let U=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;U[F]=1,G[F]===0&&(i.enableVertexAttribArray(F),G[F]=1),H[F]!==z&&(i.vertexAttribDivisor(F,z),H[F]=z)}function x(){let F=r.newAttributes,z=r.enabledAttributes;for(let U=0,G=z.length;U<G;U++)z[U]!==F[U]&&(i.disableVertexAttribArray(U),z[U]=0)}function w(F,z,U,G,H,j,X){X===!0?i.vertexAttribIPointer(F,z,U,H,j):i.vertexAttribPointer(F,z,U,G,H,j)}function M(F,z,U,G){v();let H=G.attributes,j=U.getAttributes(),X=z.defaultAttributeValues;for(let se in j){let J=j[se];if(J.location>=0){let ie=H[se];if(ie===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor)),ie!==void 0){let Se=ie.normalized,Fe=ie.itemSize,nt=e.get(ie);if(nt===void 0)continue;let K=nt.buffer,Ee=nt.type,Le=nt.bytesPerElement,Xe=Ee===i.INT||Ee===i.UNSIGNED_INT||ie.gpuType===Ul;if(ie.isInterleavedBufferAttribute){let me=ie.data,Oe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ot=ie.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let We=0;We<J.locationSize;We++)m(J.location+We,me.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let We=0;We<J.locationSize;We++)p(J.location+We);i.bindBuffer(i.ARRAY_BUFFER,K);for(let We=0;We<J.locationSize;We++)w(J.location+We,Fe/J.locationSize,Ee,Se,Oe*Le,(ot+Fe/J.locationSize*We)*Le,Xe)}else{if(ie.isInstancedBufferAttribute){for(let me=0;me<J.locationSize;me++)m(J.location+me,ie.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let me=0;me<J.locationSize;me++)p(J.location+me);i.bindBuffer(i.ARRAY_BUFFER,K);for(let me=0;me<J.locationSize;me++)w(J.location+me,Fe/J.locationSize,Ee,Se,Fe*Le,Fe/J.locationSize*me*Le,Xe)}}else if(X!==void 0){let Se=X[se];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(J.location,Se);break;case 3:i.vertexAttrib3fv(J.location,Se);break;case 4:i.vertexAttrib4fv(J.location,Se);break;default:i.vertexAttrib1fv(J.location,Se)}}}}x()}function A(){L();for(let F in n){let z=n[F];for(let U in z){let G=z[U];for(let H in G){let j=G[H];for(let X in j)h(j[X].object),delete j[X];delete G[H]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;let z=n[F.id];for(let U in z){let G=z[U];for(let H in G){let j=G[H];for(let X in j)h(j[X].object),delete j[X];delete G[H]}}delete n[F.id]}function g(F){for(let z in n){let U=n[z];for(let G in U){let H=U[G];if(H[F.id]===void 0)continue;let j=H[F.id];for(let X in j)h(j[X].object),delete j[X];delete H[F.id]}}}function b(F){for(let z in n){let U=n[z],G=F.isInstancedMesh===!0?F.id:0,H=U[G];if(H!==void 0){for(let j in H){let X=H[j];for(let se in X)h(X[se].object),delete X[se];delete H[j]}delete U[G],Object.keys(U).length===0&&delete n[z]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function E_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==hi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Cn&&g!==Gn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:T}}function C_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ai,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,w=x*4,M=m.clippingState||null;l.value=M,M=h(_,d,w,f);for(let A=0;A!==w;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,_){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,_!==!0||p===null){let m=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,M=f;w!==v;++w,M+=4)a.copy(u[w]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Tf=256,I_=3,P_=20,Wf=256,Xf=16,L_=3,D_=new P,N_=new qe,Ir=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=D_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(N_));let p=new br(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tf,yc(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===ms?this._setSize(e.image.length===0?Tf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tc(e,!1,!1),n=Math.log2(e)-I_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=F_(),this._integrationMaterial=U_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-L_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Wf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=O_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function F_(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function U_(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function O_(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function B_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Da||f===Na)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let v=new Ha(_.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===Da||f===Na,v=f===Wi||f===ms;if(_||v){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ir(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return _&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Ir(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Da?d.mapping=Wi:f===Na&&(d.mapping=ms),d}function l(d){let f=0,_=6;for(let v=0;v<_;v++)d[v]!==void 0&&f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function z_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function G_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(_){let v=_.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(_){let v=_.index,p=_.attributes.position,m=0;if(p===void 0)return;let x=v!==null?v.count:p.count-1,w=p.count>=65535?la:oa,M=new w(Math.ceil(x/3)*6,1),A=M.array;if(v!==null){let g=v.array;m=v.version;for(let b=0,L=0;b<x;b+=3){let R=g[b+0],F=g[b+1],z=g[b+2];A[L++]=R,A[L++]=F,A[L++]=F,A[L++]=z,A[L++]=z,A[L++]=R}}else{m=p.version;for(let g=0,b=0;g<x;g+=3){let L=g+0,R=g+1,F=g+2;A[b++]=L,A[b++]=R,A[b++]=R,A[b++]=F,A[b++]=F,A[b++]=L}}M.version=m;let T=r.get(_);T&&e.remove(T),r.set(_,M)}function d(_){let v=r.get(_);if(v){let p=_.index;p!==null&&v.version<p.version&&u(_)}else u(_);return r.get(_)}function f(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function k_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function V_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function H_(i,e,t){let n=new WeakMap,s=new Gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],w=0;f===!0&&(w=1),_===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*A*4*u),g=new sa(T,M,A,u);g.type=Gn,g.needsUpdate=!0;let b=w*4;for(let R=0;R<u;R++){let F=p[R],z=m[R],U=x[R],G=M*A*4*R;for(let H=0;H<F.count;H++){let j=H*b;f===!0&&(s.fromBufferAttribute(F,H),T[G+j+0]=s.x,T[G+j+1]=s.y,T[G+j+2]=s.z,T[G+j+3]=0),_===!0&&(s.fromBufferAttribute(z,H),T[G+j+4]=s.x,T[G+j+5]=s.y,T[G+j+6]=s.z,T[G+j+7]=0),v===!0&&(s.fromBufferAttribute(U,H),T[G+j+8]=s.x,T[G+j+9]=s.y,T[G+j+10]=s.z,T[G+j+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new ce(M,A)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function W_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var X_={[Oh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[La]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function q_(i,e,t,n,s,r){let a=new Fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xt;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let u=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ct(h,u),f=new ps(-1,1,1,-1,0,1),_=null,v=null,p=!1,m,x=null,w=[],M=!1,A=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let b=0;b<w.length;b++){let L=w[b];L.setSize&&L.setSize(T,g)}},this.setEffects=function(T){w=T,M=w.length>0&&w[0].isRenderPass===!0;let g=a.width,b=a.height;w.length>0&&o===null&&(o=new Fn(g,b,{type:ci,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(g,b,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Vi(g,b),r===!0&&(c.format=Ri,c.type=zs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<w.length;R++){let F=w[R];F.setSize&&F.setSize(g,b),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(T,g){if(p||T.toneMapping===Ei&&w.length===0)return!1;if(x=g,g!==null){let b=g.width,L=g.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return M===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Ei,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,p=!0;let g=performance.now(),b=(g-A)/1e3;A=g;let L=a,R=o;for(let F=0;F<w.length;F++){let z=w[F];z.enabled!==!1&&(z.render(T,R,L,b),z.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(_!==T.outputColorSpace||v!==T.toneMapping){_=T.outputColorSpace,v=T.toneMapping,u.defines={},Tt.getTransfer(_)===Lt&&(u.defines.SRGB_TRANSFER="");let F=X_[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,T.setRenderTarget(x),T.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var qf=new Mn,Yf=new Vi(1,1),Zf=new pa(1),Jf=new sa,$f=new rl,Kf=new fa,wf=[],Af=[],Ef=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wf[s];if(r===void 0&&(r=new Float32Array(s),wf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ac(i,e){let t=Af[e];t===void 0&&(t=new Int32Array(e),Af[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function K_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),on(t,n)}}function Q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Rf.set(n),i.uniformMatrix3fv(this.addr,!1,Rf),on(t,n)}}function j_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Ef.set(n),i.uniformMatrix4fv(this.addr,!1,Ef),on(t,n)}}function ex(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Ec(i){return i.version===0&&(i.compareFunction=jh,i.needsUpdate=!0),i}function lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ec(Yf):r=qf,t.setTexture2D(e||r,s)}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$f,s)}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ec(Zf):r=Kf,t.setTextureCube(e||r,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jf,s)}function dx(i){switch(i){case 5126:return Y_;case 35664:return Z_;case 35665:return J_;case 35666:return $_;case 35674:return K_;case 35675:return Q_;case 35676:return j_;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(i,e){i.uniform1fv(this.addr,e)}function px(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function mx(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function gx(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function _x(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xx(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vx(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yx(i,e){i.uniform1iv(this.addr,e)}function Sx(i,e){i.uniform2iv(this.addr,e)}function Mx(i,e){i.uniform3iv(this.addr,e)}function bx(i,e){i.uniform4iv(this.addr,e)}function Tx(i,e){i.uniform1uiv(this.addr,e)}function wx(i,e){i.uniform2uiv(this.addr,e)}function Ax(i,e){i.uniform3uiv(this.addr,e)}function Ex(i,e){i.uniform4uiv(this.addr,e)}function Rx(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ec(Yf):a=qf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Cx(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$f,r[a])}function Ix(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ec(Zf):a=Kf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Px(i,e,t){let n=this.cache,s=e.length,r=Ac(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jf,r[a])}function Lx(i){switch(i){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return _x;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Sx;case 35668:case 35672:return Mx;case 35669:case 35673:return bx;case 5125:return Tx;case 36294:return wx;case 36295:return Ax;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dx(t.type)}},_u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function If(i,e){i.seq.push(e),i.map[e.id]=e}function Dx(i,e,t){let n=i.name,s=n.length;for(fu.lastIndex=0;;){let r=fu.exec(n),a=fu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){If(t,c===void 0?new gu(o,i,e):new _u(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new xu(o),If(t,u)),t=u}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Dx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Pf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Nx=37297,Fx=0;function Ux(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Lf=new st;function Ox(i){Tt._getMatrix(Lf,Tt.workingColorSpace,i);let e=`mat3( ${Lf.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Df(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ux(i.getShaderSource(e),o)}else return r}function Bx(i,e){let t=Ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zx={[Oh]:"Linear",[Bh]:"Reinhard",[zh]:"Cineon",[Gh]:"ACESFilmic",[Vh]:"AgX",[La]:"Neutral",[kh]:"Custom"};function Gx(i,e){let t=zx[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new P;function kx(){Tt.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Hx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Va(i){return i!==""}function Nf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ff(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(Xx,qx)}function qx(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vu(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(Yx,Zx)}function Zx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Jx={[Pa]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function $x(i){return Jx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kx={[ms]:"ENVMAP_MODE_REFRACTION"};function Qx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[Kd]:"ENVMAP_BLENDING_ADD"};function ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jx[i.combine]||"ENVMAP_BLENDING_NONE"}function tv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$x(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qx(t),u=ev(t),d=Vx(t),f=Hx(r),_=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Va).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Va).join(`
`),p.length>0&&(p+=`
`)):(v=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),p=[Of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?_t.tonemapping_pars_fragment:"",t.toneMapping!==Ei?Gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Bx("linearToOutputTexel",t.outputColorSpace),kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),a=vu(a),a=Nf(a,t),a=Ff(a,t),o=vu(o),o=Nf(o,t),o=Ff(o,t),a=Uf(a),o=Uf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+v+a,w=m+p+o,M=Pf(s,s.VERTEX_SHADER,x),A=Pf(s,s.FRAGMENT_SHADER,w);s.attachShader(_,M),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(A)||"",G=F.trim(),H=z.trim(),j=U.trim(),X=!0,se=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,A);else{let J=Df(s,M,"vertex"),ie=Df(s,A,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+J+`
`+ie)}else G!==""?Qe("WebGLProgram: Program Info Log:",G):(H===""||j==="")&&(se=!1);se&&(R.diagnostics={runnable:X,programLog:G,vertexShader:{log:H,prefix:v},fragmentShader:{log:j,prefix:p}})}s.deleteShader(M),s.deleteShader(A),g=new Cr(s,_),b=Wx(s,_)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,Nx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}var nv=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Su(e),t.set(e,n)),n}},Su=class{constructor(e){this.id=nv++,this.code=e,this.usedTimes=0}};function iv(i){return i===gs||i===za||i===Ga}function sv(i,e,t,n,s,r){let a=new ra,o=new yu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,L,R,F,z){let U=R.fog,G=F.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,X=e.get(g.envMap||H,j),se=d[g.type],J=n.precision;g.precision!==null&&(J=n.getMaxPrecision(g.precision),J!==g.precision&&Qe("WebGLProgram.getParameters:",g.precision,"not supported, using",J,"instead."));let ie=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Se=ie!==void 0?ie.length:0,Fe=0;G.morphAttributes.position!==void 0&&(Fe=1),G.morphAttributes.normal!==void 0&&(Fe=2),G.morphAttributes.color!==void 0&&(Fe=3);let nt,K,Ee,Le;if(se){let we=Ii[se];nt=we.vertexShader,K=we.fragmentShader}else{nt=g.vertexShader,K=g.fragmentShader;let we=o.getVertexShaderStage(g),dt=o.getFragmentShaderStage(g);o.update(g,we,dt),Ee=we.id,Le=dt.id}let Xe=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Oe=F.isInstancedMesh===!0,ot=F.isBatchedMesh===!0,We=!!g.map,lt=!!g.matcap,yt=!!X,ne=yt&&X.isPMREMTexture===!0,ge=!!g.aoMap,he=!!g.lightMap,Ue=!!g.bumpMap&&g.wireframe===!1,ve=!!g.normalMap,it=!!g.displacementMap,Ge=!!g.emissiveMap,tt=!!g.metalnessMap,rt=!!g.roughnessMap,St=g.anisotropy>0,D=g.clearcoat>0,Ot=g.diffuseRoughness>0,ct=g.dispersion>0,Et=g.retroreflectivity>0,ye=g.iridescence>0,ut=g.sheen>0,Ce=g.transmission>0,Je=St&&!!g.anisotropyMap,E=D&&!!g.clearcoatMap,y=D&&!!g.clearcoatNormalMap,O=D&&!!g.clearcoatRoughnessMap,re=Ot&&!!g.diffuseRoughnessMap,ee=ye&&!!g.iridescenceMap,fe=ye&&!!g.iridescenceThicknessMap,_e=ut&&!!g.sheenColorMap,$=ut&&!!g.sheenRoughnessMap,Q=!!g.specularMap,de=!!g.specularColorMap,Ne=!!g.specularIntensityMap,C=Ce&&!!g.transmissionMap,Z=Ce&&!!g.thicknessMap,oe=!!g.gradientMap,le=!!g.alphaMap,be=g.alphaTest>0,Te=!!g.alphaHash,$e=!!g.extensions,ae=Ei;g.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ae=i.toneMapping);let ht=ne?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ze={shaderID:se,shaderType:g.type,shaderName:g.name,vertexShader:nt,fragmentShader:K,defines:g.defines,customVertexShaderID:Ee,customFragmentShaderID:Le,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:J,batching:ot,batchingColor:ot&&F._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&F.instanceColor!==null,instancingMorph:Oe&&F.morphTexture!==null,outputColorSpace:Xe===null?i.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:We,matcap:lt,envMap:yt,envMapMode:yt&&X.mapping,envMapPMREM:ne,envMapMaxLod:ne?ht.length-1:null,envMapSize:ne?ht[0].width:null,aoMap:ge,lightMap:he,bumpMap:Ue,normalMap:ve,displacementMap:it,emissiveMap:Ge,normalMapObjectSpace:ve&&g.normalMapType===ef,normalMapTangentSpace:ve&&g.normalMapType===vc,packedNormalMap:ve&&g.normalMapType===vc&&iv(g.normalMap.format),metalnessMap:tt,roughnessMap:rt,anisotropy:St,anisotropyMap:Je,clearcoat:D,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:Ot,diffuseRoughnessMap:re,dispersion:ct,retroreflection:Et,iridescence:ye,iridescenceMap:ee,iridescenceThicknessMap:fe,sheen:ut,sheenColorMap:_e,sheenRoughnessMap:$,specularMap:Q,specularColorMap:de,specularIntensityMap:Ne,transmission:Ce,transmissionMap:C,thicknessMap:Z,gradientMap:oe,opaque:g.transparent===!1&&g.blending===wr&&g.alphaToCoverage===!1,alphaMap:le,alphaTest:be,alphaHash:Te,combine:g.combine,mapUv:We&&f(g.map.channel),aoMapUv:ge&&f(g.aoMap.channel),lightMapUv:he&&f(g.lightMap.channel),bumpMapUv:Ue&&f(g.bumpMap.channel),normalMapUv:ve&&f(g.normalMap.channel),displacementMapUv:it&&f(g.displacementMap.channel),emissiveMapUv:Ge&&f(g.emissiveMap.channel),metalnessMapUv:tt&&f(g.metalnessMap.channel),roughnessMapUv:rt&&f(g.roughnessMap.channel),anisotropyMapUv:Je&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(g.sheenRoughnessMap.channel),specularMapUv:Q&&f(g.specularMap.channel),specularColorMapUv:de&&f(g.specularColorMap.channel),specularIntensityMapUv:Ne&&f(g.specularIntensityMap.channel),transmissionMapUv:C&&f(g.transmissionMap.channel),thicknessMapUv:Z&&f(g.thicknessMap.channel),alphaMapUv:le&&f(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ve||St),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(We||le),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&ve===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(we=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:We&&g.map.isVideoTexture===!0&&Tt.getTransfer(g.map.colorSpace)===Lt,decodeVideoTextureEmissive:Ge&&g.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(g.emissiveMap.colorSpace)===Lt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===kt,flipSided:g.side===En,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:$e&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&g.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)b.push(L),b.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(p(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function p(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){let b=d[g.type],L;if(b){let R=Ii[b];L=xf.clone(R.uniforms)}else L=g.uniforms;return L}function w(g,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new tv(i,b,g,s),c.push(L),h.set(b,L)),L}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:x,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function rv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function av(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,v,p,m){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=_,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=p,x.group=m),e++,x}function l(d,f,_,v,p,m,x){x.reversedDepth===!0&&(p=-p);let w=o(d,f,_,v,p,m);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):t.push(w)}function c(d,f,_,v,p,m){let x=o(d,f,_,v,p,m);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||av),n.length>1&&n.sort(f||Bf),s.length>1&&s.sort(f||Bf)}function u(){for(let d=e,f=i.length;d<f;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ov(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new zf,i.set(n,[a])):s>=r.length?(a=new zf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new qe};break;case"SpotLight":t={position:new P,direction:new P,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function cv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hv=0;function uv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dv(i){let e=new lv,t=cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ft,a=new Ft;function o(c){let h=0,u=0,d=0,f=0,_=0,v=0,p=0,m=0,x=0,w=0,M=0,A=0,T=0,g=0,b=0,L=0;c.sort(uv);for(let F=0,z=c.length;F<z;F++){let U=c[F],G=U.color,H=U.intensity,j=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===gs?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=G.r*H,u+=G.g*H,d+=G.b*H;else if(U.isSunLight){let se=e.get(U);if(se.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,ie=t.get(U);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[_]=ie,n.sunShadowMap[_]=X;let Se=J.getViewportCount();for(let Fe=0;Fe<Se;Fe++)n.sunShadowMatrix[v+Fe]=J.getMatrix(Fe),n.sunShadowCascade[v+Fe]=J._cascadeData[Fe];v+=Se,_++}n.sun[f]=se,f++}else if(U.isDirectionalLight){let se=e.get(U);if(se.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,ie=t.get(U);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize=J.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=U.shadow.matrix,A++}n.directional[p]=se,p++}else if(U.isSpotLight){let se=e.get(U);se.position.setFromMatrixPosition(U.matrixWorld),se.color.copy(G).multiplyScalar(H),se.distance=j,se.coneCos=Math.cos(U.angle),se.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),se.decay=U.decay,n.spot[x]=se;let J=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,J.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[x]=J.matrix,U.castShadow){let ie=t.get(U);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize=J.mapSize,n.spotShadow[x]=ie,n.spotShadowMap[x]=X,g++}x++}else if(U.isRectAreaLight){let se=e.get(U);se.color.copy(G).multiplyScalar(H),se.halfWidth.set(U.width*.5,0,0),se.halfHeight.set(0,U.height*.5,0),n.rectArea[w]=se,w++}else if(U.isPointLight){let se=e.get(U);if(se.color.copy(U.color).multiplyScalar(U.intensity),se.distance=U.distance,se.decay=U.decay,U.castShadow){let J=U.shadow,ie=t.get(U);ie.shadowIntensity=J.intensity,ie.shadowBias=J.bias,ie.shadowNormalBias=J.normalBias,ie.shadowRadius=J.radius,ie.shadowMapSize=J.mapSize,ie.shadowCameraNear=J.camera.near,ie.shadowCameraFar=J.camera.far,n.pointShadow[m]=ie,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=U.shadow.matrix,T++}n.point[m]=se,m++}else if(U.isHemisphereLight){let se=e.get(U);se.skyColor.copy(U.color).multiplyScalar(H),se.groundColor.copy(U.groundColor).multiplyScalar(H),n.hemi[M]=se,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==w||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==g||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=w,n.point.length=m,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=x,R.rectAreaLength=w,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=g,R.numSpotMaps=b,n.version=hv++)}function l(c,h){let u=0,d=0,f=0,_=0,v=0,p=0,m=h.matrixWorldInverse;for(let x=0,w=c.length;x<w;x++){let M=c[x];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(M.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Gf(i){let e=new dv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Gf(i),e.set(s,[o])):r>=a.length?(o=new Gf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],_v=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],kf=new Ft,ka=new P,pu=new P;function xv(i,e,t){let n=new as,s=new ce,r=new ce,a=new Gt,o=new _l,l=new xl,c={},h=t.maxTextureSize,u={[Ai]:En,[En]:Ai,[kt]:kt},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Xt;_.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ct(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let m=this.type;this.render=function(T,g,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Nd&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pa);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Os),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=m!==this.type;U&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=T.length;G<H;G++){let j=T[G],X=j.shadow;if(X===void 0){Qe("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let se=X.getFrameExtents();s.multiply(se),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,X.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Tr){if(j.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Fn(s.x,s.y,{format:gs,type:ci,minFilter:An,magFilter:An,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new Vi(s.x,s.y,Gn),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=bi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=$t,X.map.depthTexture.magFilter=$t}else j.isPointLight?(X.map=new Ha(s.x),X.map.depthTexture=new pa(s.x,li)):(X.map=new Fn(s.x,s.y),X.map.depthTexture=new Vi(s.x,s.y,li)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=bi,this.type===Pa?(X.map.depthTexture.compareFunction=J?Qh:Kh,X.map.depthTexture.minFilter=An,X.map.depthTexture.magFilter=An):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=$t,X.map.depthTexture.magFilter=$t);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ie=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,b);let Se=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Fe=0;Fe<ie;Fe++){let nt=X.getCamera(Fe);if(j.isPointLight){let K=X.camera,Ee=X.matrix,Le=j.distance||K.far;Le!==K.far&&(K.far=Le,K.updateProjectionMatrix()),ka.setFromMatrixPosition(j.matrixWorld),K.position.copy(ka),pu.copy(K.position),pu.add(gv[Fe]),K.up.copy(_v[Fe]),K.lookAt(pu),K.updateMatrixWorld(),Ee.makeTranslation(-ka.x,-ka.y,-ka.z),kf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(kf,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Fe),i.clear();else{Fe===0&&(i.setRenderTarget(X.map),i.clear());let K=X.getViewport(Fe);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),z.viewport(a)}n=X.getFrustum(Fe),M(g,b,nt,j,Se,this.type)}X.isPointLightShadow!==!0&&this.type===Tr&&x(X,b),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,R,F)};function x(T,g){let b=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Fn(s.x,s.y,{format:gs,type:ci}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,b,f,v,null)}function w(T,g,b,L){let R=null,F=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)R=F;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=R.uuid,U=g.uuid,G=c[z];G===void 0&&(G={},c[z]=G);let H=G[U];H===void 0&&(H=R.clone(),G[U]=H,g.addEventListener("dispose",A)),R=H}if(R.visible=g.visible,R.wireframe=g.wireframe,L===Tr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=i.properties.get(R);z.light=b}return R}function M(T,g,b,L,R,F){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Tr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let G=e.update(T),H=T.material;if(Array.isArray(H)){let j=G.groups;for(let X=0,se=j.length;X<se;X++){let J=j[X],ie=H[J.materialIndex];if(ie&&ie.visible){let Se=w(T,ie,L,F);T.onBeforeShadow(i,T,g,b,G,Se,J),i.renderBufferDirect(b,null,G,Se,T,J),T.onAfterShadow(i,T,g,b,G,Se,J)}}}else if(H.visible){let j=w(T,H,L,F);T.onBeforeShadow(i,T,g,b,G,j,null),i.renderBufferDirect(b,null,G,j,T,null),T.onAfterShadow(i,T,g,b,G,j,null)}}let U=T.children;for(let G=0,H=U.length;G<H;G++)M(U[G],g,b,L,R,F)}function A(T){T.target.removeEventListener("dispose",A);for(let b in c){let L=c[b],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function vv(i,e){function t(){let C=!1,Z=new Gt,oe=null,le=new Gt(0,0,0,0);return{setMask:function(be){oe!==be&&!C&&(i.colorMask(be,be,be,be),oe=be)},setLocked:function(be){C=be},setClear:function(be,Te,$e,ae,ht){ht===!0&&(be*=ae,Te*=ae,$e*=ae),Z.set(be,Te,$e,ae),le.equals(Z)===!1&&(i.clearColor(be,Te,$e,ae),le.copy(Z))},reset:function(){C=!1,oe=null,le.set(-1,0,0,0)}}}function n(){let C=!1,Z=!1,oe=null,le=null,be=null;return{setReversed:function(Te){if(Z!==Te){let $e=e.get("EXT_clip_control");Te?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Z=Te;let ae=be;be=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(Te){Te?me(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!C&&(i.depthMask(Te),oe=Te)},setFunc:function(Te){if(Z&&(Te=df[Te]),le!==Te){switch(Te){case Yo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Te}},setLocked:function(Te){C=Te},setClear:function(Te){be!==Te&&(be=Te,Z&&(Te=1-Te),i.clearDepth(Te))},reset:function(){C=!1,oe=null,le=null,be=null,Z=!1}}}function s(){let C=!1,Z=null,oe=null,le=null,be=null,Te=null,$e=null,ae=null,ht=null;return{setTest:function(ze){C||(ze?me(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(ze){Z!==ze&&!C&&(i.stencilMask(ze),Z=ze)},setFunc:function(ze,we,dt){(oe!==ze||le!==we||be!==dt)&&(i.stencilFunc(ze,we,dt),oe=ze,le=we,be=dt)},setOp:function(ze,we,dt){(Te!==ze||$e!==we||ae!==dt)&&(i.stencilOp(ze,we,dt),Te=ze,$e=we,ae=dt)},setLocked:function(ze){C=ze},setClear:function(ze){ht!==ze&&(i.clearStencil(ze),ht=ze)},reset:function(){C=!1,Z=null,oe=null,le=null,be=null,Te=null,$e=null,ae=null,ht=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,_=[],v=null,p=!1,m=null,x=null,w=null,M=null,A=null,T=null,g=null,b=new qe(0,0,0),L=0,R=!1,F=null,z=null,U=null,G=null,H=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,se=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=se>=1):J.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=se>=2);let ie=null,Se={},Fe=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),K=new Gt().fromArray(Fe),Ee=new Gt().fromArray(nt);function Le(C,Z,oe,le){let be=new Uint8Array(4),Te=i.createTexture();i.bindTexture(C,Te),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<oe;$e++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Z+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Te}let Xe={};Xe[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),Xe[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xe[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(hr),ve(!1),it(Ih),me(i.CULL_FACE),he(Os);function me(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Oe(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function ot(C,Z){return C===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[C]===Z?!1:(i.bindFramebuffer(C,Z),d[C]=Z,!0)}function We(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),d[C]||null}function lt(C,Z){let oe=_,le=!1;if(C){oe=f.get(Z),oe===void 0&&(oe=[],f.set(Z,oe));let be=C.textures;if(oe.length!==be.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,$e=be.length;Te<$e;Te++)oe[Te]=i.COLOR_ATTACHMENT0+Te;oe.length=be.length,le=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,le=!0);le&&i.drawBuffers(oe)}function yt(C){return v!==C?(i.useProgram(C),v=C,!0):!1}let ne={[Hi]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};ne[Od]=i.MIN,ne[Bd]=i.MAX;let ge={[Nl]:i.ZERO,[Ar]:i.ONE,[zd]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Hd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Vd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[Zd]:i.CONSTANT_ALPHA,[Jd]:i.ONE_MINUS_CONSTANT_ALPHA};function he(C,Z,oe,le,be,Te,$e,ae,ht,ze){if(C===Os){p===!0&&(Oe(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),C!==Dl){if(C!==m||ze!==R){if((x!==Hi||A!==Hi)&&(i.blendEquation(i.FUNC_ADD),x=Hi,A=Hi),ze)switch(C){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ph:i.blendFunc(i.ONE,i.ONE);break;case Lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",C);break}else switch(C){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lh:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",C);break}w=null,M=null,T=null,g=null,b.set(0,0,0),L=0,m=C,R=ze}return}be=be||Z,Te=Te||oe,$e=$e||le,(Z!==x||be!==A)&&(i.blendEquationSeparate(ne[Z],ne[be]),x=Z,A=be),(oe!==w||le!==M||Te!==T||$e!==g)&&(i.blendFuncSeparate(ge[oe],ge[le],ge[Te],ge[$e]),w=oe,M=le,T=Te,g=$e),(ae.equals(b)===!1||ht!==L)&&(i.blendColor(ae.r,ae.g,ae.b,ht),b.copy(ae),L=ht),m=C,R=!1}function Ue(C,Z){C.side===kt?Oe(i.CULL_FACE):me(i.CULL_FACE);let oe=C.side===En;Z&&(oe=!oe),ve(oe),C.blending===wr&&C.transparent===!1?he(Os):he(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let le=C.stencilWrite;o.setTest(le),le&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),tt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(C){F!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),F=C)}function it(C){C!==Ld?(me(i.CULL_FACE),C!==z&&(C===Ih?i.cullFace(i.BACK):C===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),z=C}function Ge(C){C!==U&&(X&&i.lineWidth(C),U=C)}function tt(C,Z,oe){C?(me(i.POLYGON_OFFSET_FILL),(G!==Z||H!==oe)&&(G=Z,H=oe,a.getReversed()&&(Z=-Z,oe=-oe),i.polygonOffset(Z,oe))):Oe(i.POLYGON_OFFSET_FILL)}function rt(C){C?me(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function St(C){C===void 0&&(C=i.TEXTURE0+j-1),ie!==C&&(i.activeTexture(C),ie=C)}function D(C,Z,oe){oe===void 0&&(ie===null?oe=i.TEXTURE0+j-1:oe=ie);let le=Se[oe];le===void 0&&(le={type:void 0,texture:void 0},Se[oe]=le),(le.type!==C||le.texture!==Z)&&(ie!==oe&&(i.activeTexture(oe),ie=oe),i.bindTexture(C,Z||Xe[C]),le.type=C,le.texture=Z)}function Ot(){let C=Se[ie];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function ye(){try{i.texSubImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function ut(){try{i.texSubImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){et("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){et("WebGLState:",C)}}function O(){try{i.texImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function re(){try{i.texImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function ee(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function fe(C,Z){u[C]!==Z&&(i.pixelStorei(C,Z),u[C]=Z)}function _e(C){K.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function $(C){Ee.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Ee.copy(C))}function Q(C,Z){let oe=c.get(Z);oe===void 0&&(oe=new WeakMap,c.set(Z,oe));let le=oe.get(C);le===void 0&&(le=i.getUniformBlockIndex(Z,C.name),i.uniformBlockBinding(Z,le,le),oe.set(C,le))}function de(C,Z,oe){let be=c.get(Z).get(C);l[be]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,oe),l[be]=oe)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ie=null,Se={},d={},l={},f=new WeakMap,_=[],v=null,p=!1,m=null,x=null,w=null,M=null,A=null,T=null,g=null,b=new qe(0,0,0),L=0,R=!1,F=null,z=null,U=null,G=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Oe,bindFramebuffer:ot,getBoundFramebuffer:We,drawBuffers:lt,useProgram:yt,setBlending:he,setMaterial:Ue,setFlipSided:ve,setCullFace:it,setLineWidth:Ge,setPolygonOffset:tt,setScissorTest:rt,activeTexture:St,bindTexture:D,unbindTexture:Ot,compressedTexImage2D:ct,compressedTexImage3D:Et,texImage2D:O,texImage3D:re,pixelStorei:fe,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:de,texStorage2D:E,texStorage3D:y,texSubImage2D:ye,texSubImage3D:ut,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Je,scissor:_e,viewport:$,reset:Ne}}function yv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,d,f=new WeakMap,_=new Set,v=new FinalizationRegistry(E=>_.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,y){return p?new OffscreenCanvas(E,y):dr("canvas")}function x(E,y,O){let re=1,ee=Je(E);if((ee.width>O||ee.height>O)&&(re=O/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let fe=Math.floor(re*ee.width),_e=Math.floor(re*ee.height);d===void 0&&(d=m(fe,_e));let $=y?m(fe,_e):d;return $.width=fe,$.height=_e,$.getContext("2d").drawImage(E,0,0,fe,_e),Qe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+fe+"x"+_e+")."),$}else return"data"in E&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function w(E){return E.type===Gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,y,O,re,ee,fe=!1){if(E!==null){if(i[E]!==void 0)return i[E];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let _e;re&&(_e=e.get("EXT_texture_norm16"),_e||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8),O===i.UNSIGNED_SHORT&&_e&&($=_e.R16_EXT),O===i.SHORT&&_e&&($=_e.R16_SNORM_EXT)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),y===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8),O===i.UNSIGNED_SHORT&&_e&&($=_e.RG16_EXT),O===i.SHORT&&_e&&($=_e.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_SHORT&&_e&&($=_e.RGB16_EXT),O===i.SHORT&&_e&&($=_e.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),y===i.RGBA){let Q=fe?ia:Tt.getTransfer(ee);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=Q===Lt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&_e&&($=_e.RGBA16_EXT),O===i.SHORT&&_e&&($=_e.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(E,y){let O;return E?y===null||y===li||y===zs?O=i.DEPTH24_STENCIL8:y===Gn?O=i.DEPTH32F_STENCIL8:y===Er&&(O=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===li||y===zs?O=i.DEPTH_COMPONENT24:y===Gn?O=i.DEPTH_COMPONENT32F:y===Er&&(O=i.DEPTH_COMPONENT16),O}function b(E,y){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==$t&&E.minFilter!==An?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function L(E){let y=new WeakRef(E);n.get(E).__ref=y,_.add(y),v.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(_.delete(y),v.unregister(y))}function F(E){U(E.target)}function z(E){G(E.target)}function U(E){E.removeEventListener("dispose",F),R(E),j(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function G(E){E.removeEventListener("dispose",z),R(E),se(E)}function H(){for(let E of _){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?G(y):U(y))}_.clear(),u.clear()}function j(E){let y=n.get(E);if(y.__webglInit===void 0)return;let O=E.source,re=f.get(O);if(re){let ee=re[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&X(E),Object.keys(re).length===0&&f.delete(O)}n.remove(E)}function X(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let O=E.source,re=f.get(O);delete re[y.__cacheKey],a.memory.textures--}function se(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let O=E.depthTexture;if(O&&O.renderTarget===E&&U(O),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let fe=0;fe<y.__webglFramebuffer[ee].length;fe++)i.deleteFramebuffer(y.__webglFramebuffer[ee][fe]);else i.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[ee]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let re=E.textures;for(let ee=0,fe=re.length;ee<fe;ee++){let _e=n.get(re[ee]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(re[ee])}n.remove(E)}let J=0;function ie(){J=0}function Se(){return J}function Fe(E){J=E}function nt(){let E=J;return E>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,E}function K(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function Ee(E,y){let O=n.get(E);if(E.isVideoTexture&&ut(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let re=E.image;if(re===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(O,E,y);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function Le(E,y){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){he(O,E,y);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function Xe(E,y){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){he(O,E,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function me(E,y){let O=n.get(E);if(E.version>0&&O.__version!==E.version){Ue(O,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let Oe={[ss]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},ot={[$t]:i.NEAREST,[Fl]:i.NEAREST_MIPMAP_NEAREST,[Wh]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Qd]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},We={[nf]:i.NEVER,[jh]:i.ALWAYS,[sf]:i.LESS,[Kh]:i.LEQUAL,[rf]:i.EQUAL,[Qh]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function lt(E,y){let O=y.magFilter,re=y.minFilter;if(y.type===Gn&&y.format!==bi&&y.format!==Ri&&e.has("OES_texture_float_linear")===!1&&((O!==$t||re!==$t&&re!==Fl)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=$t,re=re!==$t&&re!==An&&y.mipmaps.length>0?Fl:$t),i.texParameteri(E,i.TEXTURE_WRAP_S,Oe[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Oe[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Oe[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ot[O]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ot[re]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,We[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$t||y.minFilter!==Wh&&y.minFilter!==Bs||y.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function yt(E,y){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",F),L(y));let re=y.source,ee=f.get(re);ee===void 0&&(ee={},f.set(re,ee));let fe=K(y);if(fe!==E.__cacheKey){ee[fe]===void 0&&(ee[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ee[fe].usedTimes++;let _e=ee[E.__cacheKey];_e!==void 0&&(ee[E.__cacheKey].usedTimes--,_e.usedTimes===0&&X(y)),E.__cacheKey=fe,E.__webglTexture=ee[fe].texture}return O}function ne(E,y,O){return Math.floor(Math.floor(E/O)/y)}function ge(E,y,O,re){let fe=E.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,re,y.data);else{fe.sort((Ne,C)=>Ne.start-C.start);let _e=0;for(let Ne=1;Ne<fe.length;Ne++){let C=fe[_e],Z=fe[Ne],oe=C.start+C.count,le=ne(Z.start,y.width,4),be=ne(C.start,y.width,4);Z.start<=oe+1&&le===be&&ne(Z.start+Z.count-1,y.width,4)===le?C.count=Math.max(C.count,Z.start+Z.count-C.start):(++_e,fe[_e]=Z)}fe.length=_e+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ne=0,C=fe.length;Ne<C;Ne++){let Z=fe[Ne],oe=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),be=oe%y.width,Te=Math.floor(oe/y.width),$e=le,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(i.TEXTURE_2D,0,be,Te,$e,ae,O,re,y.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function he(E,y,O){let re=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=i.TEXTURE_3D);let ee=yt(E,y),fe=y.source;t.bindTexture(re,E.__webglTexture,i.TEXTURE0+O);let _e=n.get(fe);if(fe.version!==_e.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ae=Tt.getPrimaries(Tt.workingColorSpace),ht=y.colorSpace===Xi?null:Tt.getPrimaries(y.colorSpace),ze=y.colorSpace===Xi||ae===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=x(y.image,!1,s.maxTextureSize);Q=Ce(y,Q);let de=r.convert(y.format,y.colorSpace),Ne=r.convert(y.type),C=T(y.internalFormat,de,Ne,y.normalized,y.colorSpace,y.isVideoTexture);lt(re,y);let Z,oe=y.mipmaps,le=y.isVideoTexture!==!0,be=_e.__version===void 0||ee===!0,Te=fe.dataReady,$e=b(y,Q);if(y.isDepthTexture)C=g(y.format===Ri,y.type),be&&(le?t.texStorage2D(i.TEXTURE_2D,1,C,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,C,Q.width,Q.height,0,de,Ne,null));else if(y.isDataTexture)if(oe.length>0){le&&be&&t.texStorage2D(i.TEXTURE_2D,$e,C,oe[0].width,oe[0].height);for(let ae=0,ht=oe.length;ae<ht;ae++)Z=oe[ae],le?Te&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,de,Ne,Z.data):t.texImage2D(i.TEXTURE_2D,ae,C,Z.width,Z.height,0,de,Ne,Z.data);y.generateMipmaps=!1}else le?(be&&t.texStorage2D(i.TEXTURE_2D,$e,C,Q.width,Q.height),Te&&ge(y,Q,de,Ne)):t.texImage2D(i.TEXTURE_2D,0,C,Q.width,Q.height,0,de,Ne,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,C,oe[0].width,oe[0].height,Q.depth);for(let ae=0,ht=oe.length;ae<ht;ae++)if(Z=oe[ae],y.format!==hi)if(de!==null)if(le){if(Te)if(y.layerUpdates.size>0){let ze=ou(Z.width,Z.height,y.format,y.type);for(let we of y.layerUpdates){let dt=Z.data.subarray(we*ze/Z.data.BYTES_PER_ELEMENT,(we+1)*ze/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,we,Z.width,Z.height,1,de,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,Q.depth,de,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,C,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Te&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,Q.depth,de,Ne,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,C,Z.width,Z.height,Q.depth,0,de,Ne,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{le&&be&&t.texStorage2D(i.TEXTURE_2D,$e,C,oe[0].width,oe[0].height);for(let ae=0,ht=oe.length;ae<ht;ae++)Z=oe[ae],y.format!==hi?de!==null?le?Te&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,de,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,C,Z.width,Z.height,0,Z.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Te&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,de,Ne,Z.data):t.texImage2D(i.TEXTURE_2D,ae,C,Z.width,Z.height,0,de,Ne,Z.data)}else if(y.isDataArrayTexture)if(le){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,C,Q.width,Q.height,Q.depth),Te)if(y.layerUpdates.size>0){let ae=ou(Q.width,Q.height,y.format,y.type);for(let ht of y.layerUpdates){let ze=Q.data.subarray(ht*ae/Q.data.BYTES_PER_ELEMENT,(ht+1)*ae/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,Q.width,Q.height,1,de,Ne,ze)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,Ne,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,de,Ne,Q.data);else if(y.isData3DTexture)le?(be&&t.texStorage3D(i.TEXTURE_3D,$e,C,Q.width,Q.height,Q.depth),Te&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,Ne,Q.data)):t.texImage3D(i.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,de,Ne,Q.data);else if(y.isFramebufferTexture){if(be)if(le)t.texStorage2D(i.TEXTURE_2D,$e,C,Q.width,Q.height);else{let ae=Q.width,ht=Q.height;for(let ze=0;ze<$e;ze++)t.texImage2D(i.TEXTURE_2D,ze,C,ae,ht,0,de,Ne,null),ae>>=1,ht>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ae){ae.appendChild(Q),u.add(y),ae.onpaint=dt=>{let Yt=dt.changedElements;for(let _n of u)Yt.includes(_n.image)&&(_n.needsUpdate=!0)},ae.requestPaint();return}let ht;try{ht=ae.getElementImageDefaultSize(Q)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;ae.requestPaint();return}let ze=Math.ceil(ht.width),we=Math.ceil(ht.height);if(ze===0||we===0)return;(be||E.__width!==ze||E.__height!==we)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,we,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=ze,E.__height=we),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:ze,height:we}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(le&&be){let ae=Je(oe[0]);t.texStorage2D(i.TEXTURE_2D,$e,C,ae.width,ae.height)}for(let ae=0,ht=oe.length;ae<ht;ae++)Z=oe[ae],le?Te&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,de,Ne,Z):t.texImage2D(i.TEXTURE_2D,ae,C,de,Ne,Z);y.generateMipmaps=!1}else if(le){if(be){let ae=Je(Q);t.texStorage2D(i.TEXTURE_2D,$e,C,ae.width,ae.height)}Te&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Ne,Q)}else t.texImage2D(i.TEXTURE_2D,0,C,de,Ne,Q);w(y)&&y.mipmapsAutoUpdate===!0&&M(re),_e.__version=fe.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Ue(E,y,O){if(y.image.length!==6)return;let re=yt(E,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let fe=n.get(ee);if(ee.version!==fe.__version||re===!0){t.activeTexture(i.TEXTURE0+O);let _e=Tt.getPrimaries(Tt.workingColorSpace),$=y.colorSpace===Xi?null:Tt.getPrimaries(y.colorSpace),Q=y.colorSpace===Xi||_e===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let de=y.isCompressedTexture||y.image[0].isCompressedTexture,Ne=y.image[0]&&y.image[0].isDataTexture,C=[];for(let we=0;we<6;we++)!de&&!Ne?C[we]=x(y.image[we],!0,s.maxCubemapSize):C[we]=Ne?y.image[we].image:y.image[we],C[we]=Ce(y,C[we]);let Z=C[0],oe=r.convert(y.format,y.colorSpace),le=r.convert(y.type),be=T(y.internalFormat,oe,le,y.normalized,y.colorSpace),Te=y.isVideoTexture!==!0,$e=fe.__version===void 0||re===!0,ae=ee.dataReady,ht=b(y,Z);lt(i.TEXTURE_CUBE_MAP,y);let ze;if(y.isDepthTexture){if(be=g(y.format===Ri,y.type),$e)if(Te)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,Z.width,Z.height);else for(let we=0;we<6;we++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,Z.width,Z.height,0,oe,le,null)}else if(de){Te&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,be,Z.width,Z.height);for(let we=0;we<6;we++){ze=C[we].mipmaps;for(let dt=0;dt<ze.length;dt++){let Yt=ze[dt];y.format!==hi?oe!==null?Te?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt,0,0,Yt.width,Yt.height,oe,Yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt,be,Yt.width,Yt.height,0,Yt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt,0,0,Yt.width,Yt.height,oe,le,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt,be,Yt.width,Yt.height,0,oe,le,Yt.data)}}}else{if(ze=y.mipmaps,Te&&$e){ze.length>0&&ht++;let we=Je(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ht,be,we.width,we.height)}for(let we=0;we<6;we++)if(Ne){Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,C[we].width,C[we].height,oe,le,C[we].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,C[we].width,C[we].height,0,oe,le,C[we].data);for(let dt=0;dt<ze.length;dt++){let _n=ze[dt].image[we].image;Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt+1,0,0,_n.width,_n.height,oe,le,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt+1,be,_n.width,_n.height,0,oe,le,_n.data)}}else{Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,oe,le,C[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,oe,le,C[we]);for(let dt=0;dt<ze.length;dt++){let Yt=ze[dt];Te?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt+1,0,0,oe,le,Yt.image[we]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+we,dt+1,be,oe,le,Yt.image[we])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),fe.__version=ee.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ve(E,y,O,re,ee,fe){let _e=r.convert(O.format,O.colorSpace),$=r.convert(O.type),Q=T(O.internalFormat,_e,$,O.normalized,O.colorSpace),de=n.get(y),Ne=n.get(O);if(Ne.__renderTarget=y,!de.__hasExternalTextures){let C=Math.max(1,y.width>>fe),Z=Math.max(1,y.height>>fe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,fe,Q,C,Z,y.depth,0,_e,$,null):t.texImage2D(ee,fe,Q,C,Z,0,_e,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ye(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,ee,Ne.__webglTexture,0,Et(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,ee,Ne.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(E,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let re=y.depthTexture,ee=re&&re.isDepthTexture?re.type:null,fe=g(y.stencilBuffer,ee),_e=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(y),fe,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(y),fe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,fe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,E)}else{let re=y.textures;for(let ee=0;ee<re.length;ee++){let fe=re[ee],_e=r.convert(fe.format,fe.colorSpace),$=r.convert(fe.type),Q=T(fe.internalFormat,_e,$,fe.normalized,fe.colorSpace);ye(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(y),Q,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(E,y,O){let re=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(y.depthTexture);ee.__renderTarget=y;let fe=re?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||fe.width!==y.width||fe.height!==y.height)&&(fe.width=y.width,fe.height=y.height,y.depthTexture.needsUpdate=!0),re?me(y.depthTexture,0):Ee(y.depthTexture,0);let _e=ee.__webglTexture,$=Et(y),Q=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,de=y.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===bi)ye(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,_e,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,_e,0);else if(y.depthTexture.format===Ri)ye(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,_e,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(E){let y=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let re=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),re){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=re}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let re=0;re<6;re++)Ge(y.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?Ge(y.__webglFramebuffer[0],E,0):Ge(y.__webglFramebuffer,E,0);else if(O){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]===void 0)y.__webglDepthbuffer[re]=i.createRenderbuffer(),it(y.__webglDepthbuffer[re],E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),it(y.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(E,y,O){let re=n.get(E);y!==void 0&&ve(re.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&tt(E)}function St(E){let y=E.texture,O=n.get(E),re=n.get(y);E.addEventListener("dispose",z),L(E);let ee=E.textures,fe=E.isWebGLCubeRenderTarget===!0,_e=ee.length>1;if(_e||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=y.version,a.memory.textures++),fe){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let Q=0;Q<y.mipmaps.length;Q++)O.__webglFramebuffer[$][Q]=i.createFramebuffer()}else O.__webglFramebuffer[$]=i.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)O.__webglFramebuffer[$]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(_e)for(let $=0,Q=ee.length;$<Q;$++){let de=n.get(ee[$]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ye(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){let Q=ee[$];O.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let de=r.convert(Q.format,Q.colorSpace),Ne=r.convert(Q.type),C=T(Q.internalFormat,de,Ne,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),Z=Et(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,O.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),it(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),lt(i.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)ve(O.__webglFramebuffer[$][Q],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else ve(O.__webglFramebuffer[$],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let $=0,Q=ee.length;$<Q;$++){let de=ee[$],Ne=n.get(de),C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Ne.__webglTexture),lt(C,de),ve(O.__webglFramebuffer,E,de,i.COLOR_ATTACHMENT0+$,C,0),w(de)&&M(C)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,re.__webglTexture),lt($,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)ve(O.__webglFramebuffer[Q],E,y,i.COLOR_ATTACHMENT0,$,Q);else ve(O.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,$,0);w(y)?M($):y.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&tt(E)}function D(E){let y=E.textures;for(let O=0,re=y.length;O<re;O++){let ee=y[O];if(w(ee)&&ee.mipmapsAutoUpdate===!0){let fe=A(E),_e=n.get(ee).__webglTexture;t.bindTexture(fe,_e),M(fe),t.unbindTexture()}}}let Ot=[];function ct(E){if(E.samples>0){if(ye(E)===!1){let y=E.textures,O=E.width,re=E.height,ee=i.COLOR_BUFFER_BIT,fe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(E),$=y.length>1;if($)for(let de=0;de<y.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let de=0;de<y.length;de++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[de]);let Ne=n.get(y[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,O,re,0,0,O,re,ee,i.NEAREST),l===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ot.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let de=0;de<y.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,_e.__webglColorRenderbuffer[de]);let Ne=n.get(y[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Et(E){return Math.min(s.maxSamples,E.samples)}function ye(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ut(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Ce(E,y){let O=E.colorSpace,re=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==na&&O!==Xi&&(Tt.getTransfer(O)===Lt?(re!==hi||ee!==Cn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",O)),y}function Je(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=ie,this.getTextureUnits=Se,this.setTextureUnits=Fe,this.setTexture2D=Ee,this.setTexture2DArray=Le,this.setTexture3D=Xe,this.setTextureCube=me,this.rebindTextures=rt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ye,this.dispose=H}function Sv(i,e){function t(n,s=Xi){let r,a=Tt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===qh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===$h)return i.RGB;if(n===hi)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===zl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Fa||n===Ua||n===Oa||n===Ba)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===za||n===Ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Zl)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$l)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===_c||n===Ga||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bv=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kn({vertexShader:Mv,fragmentShader:bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,v=typeof XRWebGLBinding<"u",p=new Mu,m={},x=t.getContextAttributes(),w=null,M=null,A=[],T=[],g=new ce,b=null,L=null,R=new wn;R.viewport=new Gt;let F=new wn;F.viewport=new Gt;let z=[R,F],U=new Pl,G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Ee=A[K];return Ee===void 0&&(Ee=new mr,A[K]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(K){let Ee=A[K];return Ee===void 0&&(Ee=new mr,A[K]=Ee),Ee.getGripSpace()},this.getHand=function(K){let Ee=A[K];return Ee===void 0&&(Ee=new mr,A[K]=Ee),Ee.getHandSpace()};function j(K){let Ee=T.indexOf(K.inputSource);if(Ee===-1)return;let Le=A[Ee];Le!==void 0&&(Le.update(K.inputSource,K.frame,c||a),Le.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",se);for(let K=0;K<A.length;K++){let Ee=T[K];Ee!==null&&(T[K]=null,A[K].disconnect(Ee))}G=null,H=null,p.reset();for(let K in m)delete m[K];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),L!==null){let K=L.camera;K.fov=L.fov,K.zoom=L.zoom,K.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",se),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Xe=null,me=null;x.depth&&(me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=x.stencil?Ri:bi,Xe=x.stencil?zs:li);let Oe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Fn(d.textureWidth,d.textureHeight,{format:hi,type:Cn,depthTexture:new Vi(d.textureWidth,d.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Fn(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function se(K){for(let Ee=0;Ee<K.removed.length;Ee++){let Le=K.removed[Ee],Xe=T.indexOf(Le);Xe>=0&&(T[Xe]=null,A[Xe].disconnect(Le))}for(let Ee=0;Ee<K.added.length;Ee++){let Le=K.added[Ee],Xe=T.indexOf(Le);if(Xe===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=T.length){T.push(Le),Xe=Oe;break}else if(T[Oe]===null){T[Oe]=Le,Xe=Oe;break}if(Xe===-1)break}let me=A[Xe];me&&me.connect(Le)}}function J(K,Ee){Ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let Ee=K.near,Le=K.far;p.texture!==null&&(p.depthNear>0&&(Ee=p.depthNear),p.depthFar>0&&(Le=p.depthFar)),U.near=F.near=R.near=Ee,U.far=F.far=R.far=Le,(G!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,H=U.far),U.layers.mask=K.layers.mask|6,R.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let Xe=K.parent,me=U.cameras;J(U,Xe);for(let Oe=0;Oe<me.length;Oe++)J(me[Oe],Xe);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&K.isPerspectiveCamera&&(L={camera:K,fov:K.fov,zoom:K.zoom}),ie(K,U,Xe)};function ie(K,Ee,Le){Le===null?K.matrix.copy(Ee.matrixWorld):(K.matrix.copy(Le.matrixWorld),K.matrix.invert(),K.matrix.multiply(Ee.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Ee.projectionMatrix),K.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=nl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(K){return m[K]};let Se=null;function Fe(K,Ee){if(h=Ee.getViewerPose(c||a),_=Ee,h!==null){let Le=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Xe=!1;Le.length!==U.cameras.length&&(U.cameras.length=0,Xe=!0);for(let We=0;We<Le.length;We++){let lt=Le[We],yt=null;if(f!==null)yt=f.getViewport(lt);else{let ge=u.getViewSubImage(d,lt);yt=ge.viewport,We===0&&(e.setRenderTargetTextures(M,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(M))}let ne=z[We];ne===void 0&&(ne=new wn,ne.layers.enable(We),ne.viewport=new Gt,z[We]=ne),ne.matrix.fromArray(lt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(lt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(yt.x,yt.y,yt.width,yt.height),We===0&&(U.matrix.copy(ne.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Xe===!0&&U.cameras.push(ne)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let We=u.getDepthInformation(Le[0]);We&&We.isValid&&We.texture&&p.init(We,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let We=0;We<Le.length;We++){let lt=Le[We].camera;if(lt){let yt=m[lt];yt||(yt=new ma,m[lt]=yt);let ne=u.getCameraImage(lt);yt.sourceTexture=ne}}}}for(let Le=0;Le<A.length;Le++){let Xe=T[Le],me=A[Le];Xe!==null&&me!==void 0&&me.update(Xe,Ee,c||a)}Se&&Se(K,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),_=null}let nt=new Vf;nt.setAnimationLoop(Fe),this.setAnimationLoop=function(K){Se=K},this.dispose=function(){}}},Tv=new Ft,Qf=new st;Qf.set(-1,0,0,0,1,0,0,0,1);function wv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,su(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),_(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,x,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===En&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===En&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),w=x.envMap,M=x.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Qf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Av(i,e,t,n){let s={},r={};function a(x,w){let M=w.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,w){let M=s[x.id];M===void 0&&(_(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",p));let A=w.program;n.updateUBOMapping(x,A);let T=e.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let w=i.createBuffer(),M=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(x){let w=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,g=M.length;T<g;T++){let b=M[T];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)h(b[L],T,L,A);else h(b,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,w,M,A){if(d(x,w,M,A)===!0){let T=x.__offset,g=x.value;if(Array.isArray(g)){let b=0;for(let L=0;L<g.length;L++){let R=g[L],F=v(R,!0);u(R,x.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function u(x,w,M){typeof x=="number"||typeof x=="boolean"?w[M]=x:x.isMatrix3?(w[M]=x.elements[0],w[M+1]=x.elements[1],w[M+2]=x.elements[2],w[M+3]=0,w[M+4]=x.elements[3],w[M+5]=x.elements[4],w[M+6]=x.elements[5],w[M+7]=0,w[M+8]=x.elements[6],w[M+9]=x.elements[7],w[M+10]=x.elements[8],w[M+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-M),M):x.toArray(w,M)}function d(x,w,M,A){let T=x.value,g=w+"_"+M;if(Array.isArray(T)){A[g]===void 0&&(A[g]=[]);let b=A[g],L=!1;for(let R=0;R<T.length;R++)f(T[R],b,R)===!0&&(L=!0);return L}return f(T,A,g)}function f(x,w,M){if(w[M]===void 0)return typeof x=="number"||typeof x=="boolean"?w[M]=x:ArrayBuffer.isView(x)?w[M]=x.slice():w[M]=x.clone(),!0;{let A=w[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return w[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function _(x){let w=x.uniforms,M=0,A=16;for(let g=0,b=w.length;g<b;g++){let L=Array.isArray(w[g])?w[g]:[w[g]];for(let R=0,F=L.length;R<F;R++){let z=L[R],U=Array.isArray(z.value)?z.value:[z.value],G=Array.isArray(w[g])||Array.isArray(z.value),H=M;for(let X=0,se=U.length;X<se;X++){let J=U[X],ie=v(J,G),Se=M%A,Fe=Se%ie.boundary,nt=Se+Fe;M+=Fe,nt!==0&&A-nt<ie.storage&&(M+=A-nt),X===0&&(H=M),M+=ie.storage}let j=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new j((M-H)/Float32Array.BYTES_PER_ELEMENT),z.__offset=H}}let T=M%A;return T>0&&(M+=A-T),x.__size=M,x.__cache={},this}function v(x,w){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){let w=x.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function Rv(){return Ci===null&&(Ci=new ha(Ev,16,16,gs,ci),Ci.name="DFG_LUT",Ci.minFilter=An,Ci.magFilter=An,Ci.wrapS=Si,Ci.wrapT=Si,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var wc=class{constructor(e={}){let{canvas:t=cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=f,p=new Set([Vl,kl,Gl]),m=new Set([Cn,li,Er,zs,Ol,Bl]),x=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,g=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,z=null,U=null,G=null,H=null;this._outputColorSpace=hn;let j=0,X=0,se=null,J=-1,ie=null,Se=new Gt,Fe=new Gt,nt=null,K=new qe(0),Ee=0,Le=t.width,Xe=t.height,me=1,Oe=null,ot=null,We=new Gt(0,0,Le,Xe),lt=new Gt(0,0,Le,Xe),yt=!1,ne=new as,ge=new al,he=!1,Ue=!1,ve=new Ft,it=new P,Ge=new Gt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function St(){return se===null?me:1}let D=n;function Ot(S,N){return t.getContext(S,N)}let ct,Et,ye,ut,Ce,Je,E,y,O,re,ee,fe,_e,$,Q,de,Ne,C,Z,oe,le,be,Te;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",we,!1),D===null){let N="webgl2";if(D=Ot(N,S),D===null)throw Ot(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(S){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),et("WebGLRenderer: "+S.message),S}function $e(){ct=new z_(D),ct.init(),le=new Sv(D,ct),Et=new R_(D,ct,e,le),ye=new vv(D,ct),Et.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),U=D.createFramebuffer(),G=D.createFramebuffer(),H=D.createFramebuffer(),ut=new V_(D),Ce=new rv,Je=new yv(D,ct,ye,Ce,Et,le,ut),E=new B_(R),y=new km(D),be=new A_(D,y),O=new G_(D,y,ut,be),re=new W_(D,O,y,be,ut),C=new H_(D,Et,Je),Q=new C_(Ce),ee=new sv(R,E,ct,Et,be,Q),fe=new wv(R,Ce),_e=new ov,$=new fv(ct),Ne=new w_(R,E,ye,re,_,l),de=new xv(R,re,Et),Te=new Av(D,ut,Et,ye),Z=new E_(D,ct,ut),oe=new k_(D,ct,ut),ut.programs=ee.programs,R.capabilities=Et,R.extensions=ct,R.properties=Ce,R.renderLists=_e,R.shadowMap=de,R.state=ye,R.info=ut}v!==Cn&&(L=new q_(v,t.width,t.height,o,s,r));let ae=new bu(R,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=ct.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ct.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(S){S===void 0||S===me||(me=S,this.setSize(Le,Xe,!1))},this.getSize=function(S){return S.set(Le,Xe)},this.setSize=function(S,N,Y=!0){if(ae.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=S,Xe=N,t.width=Math.floor(S*me),t.height=Math.floor(N*me),Y===!0&&(t.style.width=S+"px",t.style.height=N+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Le*me,Xe*me).floor()},this.setDrawingBufferSize=function(S,N,Y){Le=S,Xe=N,me=Y,t.width=Math.floor(S*Y),t.height=Math.floor(N*Y),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(v===Cn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Se)},this.getViewport=function(S){return S.copy(We)},this.setViewport=function(S,N,Y,V){S.isVector4?We.set(S.x,S.y,S.z,S.w):We.set(S,N,Y,V),ye.viewport(Se.copy(We).multiplyScalar(St()).round())},this.getScissor=function(S){return S.copy(lt)},this.setScissor=function(S,N,Y,V){S.isVector4?lt.set(S.x,S.y,S.z,S.w):lt.set(S,N,Y,V),ye.scissor(Fe.copy(lt).multiplyScalar(St()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(S){ye.setScissorTest(yt=S)},this.setOpaqueSort=function(S){Oe=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,Y=!0){let V=0;if(S){let B=!1;if(se!==null){let ue=se.texture.format;B=p.has(ue)}if(B){let ue=se.texture.type,Be=m.has(ue),Me=Ne.getClearColor(),Pe=Ne.getClearAlpha(),Ve=Me.r,Ke=Me.g,pt=Me.b;Be?(x[0]=Ve,x[1]=Ke,x[2]=pt,x[3]=Pe,D.clearBufferuiv(D.COLOR,0,x)):(w[0]=Ve,w[1]=Ke,w[2]=pt,w[3]=Pe,D.clearBufferiv(D.COLOR,0,w))}else V|=D.COLOR_BUFFER_BIT}N&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",we,!1),L!==null&&L.dispose(),Ne.dispose(),_e.dispose(),$.dispose(),Je.dispose(),Ce.dispose(),E.dispose(),re.dispose(),O.dispose(),be.dispose(),Te.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ss),ae.removeEventListener("sessionend",so),_i.stop()};function ht(S){S.preventDefault(),tu("WebGLRenderer: Context Lost."),F=!0}function ze(){tu("WebGLRenderer: Context Restored."),F=!1;let S=ut.autoReset,N=de.enabled,Y=de.autoUpdate,V=de.needsUpdate,B=de.type;$e(),ut.autoReset=S,de.enabled=N,de.autoUpdate=Y,de.needsUpdate=V,de.type=B}function we(S){et("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function dt(S){let N=S.target;N.removeEventListener("dispose",dt),Yt(N)}function Yt(S){_n(S),Ce.remove(S)}function _n(S){let N=Ce.get(S).programs;N!==void 0&&(N.forEach(function(Y){ee.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Y,V,B,ue){N===null&&(N=tt);let Be=B.isMesh&&B.matrixWorld.determinantAffine()<0,Me=ao(S,N,Y,V,B);ye.setMaterial(V,Be);let Pe=Y.index,Ve=1;if(V.wireframe===!0){if(Pe=O.getWireframeAttribute(Y),Pe===void 0)return;Ve=2}let Ke=Y.drawRange,pt=Y.attributes.position,He=Ke.start*Ve,mt=(Ke.start+Ke.count)*Ve;ue!==null&&(He=Math.max(He,ue.start*Ve),mt=Math.min(mt,(ue.start+ue.count)*Ve)),Pe!==null?(He=Math.max(He,0),mt=Math.min(mt,Pe.count)):pt!=null&&(He=Math.max(He,0),mt=Math.min(mt,pt.count));let Bt=mt-He;if(Bt<0||Bt===1/0)return;be.setup(B,V,Me,Y,Pe);let Dt,Pt=Z;if(Pe!==null&&(Dt=y.get(Pe),Pt=oe,Pt.setIndex(Dt)),B.isMesh)V.wireframe===!0?(ye.setLineWidth(V.wireframeLinewidth*St()),Pt.setMode(D.LINES)):Pt.setMode(D.TRIANGLES);else if(B.isLine){let cn=V.linewidth;cn===void 0&&(cn=1),ye.setLineWidth(cn*St()),B.isLineSegments?Pt.setMode(D.LINES):B.isLineLoop?Pt.setMode(D.LINE_LOOP):Pt.setMode(D.LINE_STRIP)}else B.isPoints?Pt.setMode(D.POINTS):B.isSprite&&Pt.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Pt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let cn=B._multiDrawStarts,Re=B._multiDrawCounts,vn=B._multiDrawCount,I=Pe?y.get(Pe).bytesPerElement:1,k=Ce.get(V).currentProgram.getUniforms();for(let W=0;W<vn;W++)k.setValue(D,"_gl_DrawID",W),Pt.render(cn[W]/I,Re[W])}else if(B.isInstancedMesh)Pt.renderInstances(He,Bt,B.count);else if(Y.isInstancedBufferGeometry){let cn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Re=Math.min(Y.instanceCount,cn);Pt.renderInstances(He,Bt,Re)}else Pt.render(He,Bt)};function Wn(S,N,Y,V){z!==null&&S.isNodeMaterial&&z.setObject(V,S),he===!0&&Q.setState(S,Y,!1),S.transparent===!0&&S.side===kt&&S.forceSinglePass===!1?(S.side=En,S.needsUpdate=!0,Ts(S,N,V),S.side=Ai,S.needsUpdate=!0,Ts(S,N,V),S.side=kt):Ts(S,N,V)}this.compile=function(S,N,Y=null){Y===null&&(Y=S),z!==null&&z.renderStart(S,N,Y),T=$.get(Y),T.init(N),b.push(T),Y.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),S!==Y&&S.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),Ue=this.localClippingEnabled,he=Q.init(this.clippingPlanes,Ue),he===!0&&Q.setGlobalState(this.clippingPlanes,N),z!==null&&de.render(T.state.shadowsArray,Y,N);let V=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ue=B.material;if(ue)if(Array.isArray(ue))for(let Be=0;Be<ue.length;Be++){let Me=ue[Be];Wn(Me,Y,N,B),V.add(Me)}else Wn(ue,Y,N,B),V.add(ue)}),T=b.pop(),z!==null&&z.renderEnd(),V},this.compileAsync=function(S,N,Y=null){let V=this.compile(S,N,Y);return new Promise(B=>{function ue(){if(V.forEach(function(Be){let Pe=Ce.get(Be).currentProgram;(Pe===void 0||Pe.isReady())&&V.delete(Be)}),V.size===0){B(S);return}setTimeout(ue,10)}ct.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let gi=null;function Xu(S){gi&&gi(S)}function Ss(){_i.stop()}function so(){_i.start()}let _i=new Vf;_i.setAnimationLoop(Xu),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(S){gi=S,ae.setAnimationLoop(S),S===null?_i.stop():_i.start()},ae.addEventListener("sessionstart",Ss),ae.addEventListener("sessionend",so),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(S,N);let Y=ae.enabled===!0&&ae.isPresenting===!0,V=L!==null&&(se===null||Y)&&L.begin(R,se);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(N),N=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,se),T=$.get(S,b.length),T.init(N),T.state.textureUnits=Je.getTextureUnits(),b.push(T),ve.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ge.setFromArrayCamera(N):ne.setFromProjectionMatrix(ve,Yn,N.reversedDepth),Ue=this.localClippingEnabled,he=Q.init(this.clippingPlanes,Ue),A=_e.get(S,g.length),A.init(),g.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Be=R.xr.getDepthSensingMesh();Be!==null&&Ms(Be,N,-1/0,R.sortObjects)}Ms(S,N,0,R.sortObjects),A.finish(),z!==null&&z.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(Oe,ot),rt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,rt&&Ne.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),he===!0&&Q.beginShadows();let B=T.state.shadowsArray;if(de.render(B,S,N),he===!0&&Q.endShadows(),(V&&L.hasRenderPass())===!1){let Be=A.opaque,Me=A.transmissive;if(T.setupLights(),N.isArrayCamera){let Pe=N.cameras;if(Me.length>0)for(let Ve=0,Ke=Pe.length;Ve<Ke;Ve++){let pt=Pe[Ve];Gr(Be,Me,S,pt)}rt&&Ne.render(S);for(let Ve=0,Ke=Pe.length;Ve<Ke;Ve++){let pt=Pe[Ve];zr(A,S,pt,pt.viewport)}}else Me.length>0&&Gr(Be,Me,S,N),rt&&Ne.render(S),zr(A,S,N)}se!==null&&X===0&&(Je.updateMultisampleRenderTarget(se),Je.updateRenderTargetMipmap(se)),V&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),be.resetDefaultState(),J=-1,ie=null,b.pop(),b.length>0?(T=b[b.length-1],Je.setTextureUnits(T.state.textureUnits),he===!0&&Q.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,z!==null&&z.renderEnd()};function Ms(S,N,Y,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Be=N.isArrayCamera?ge:ne;if(!S.frustumCulled||S.intersectsFrustum(Be)){V&&Ge.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ve);let Me=re.update(S),Pe=S.material;Pe.visible&&A.push(S,Me,Pe,Y,Ge.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Be=N.isArrayCamera?ge:ne;if(!S.frustumCulled||S.intersectsFrustum(Be)){let Me=re.update(S),Pe=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ge.copy(S.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ge.copy(Me.boundingSphere.center)),Ge.applyMatrix4(S.matrixWorld).applyMatrix4(ve)),Array.isArray(Pe)){let Ve=Me.groups;for(let Ke=0,pt=Ve.length;Ke<pt;Ke++){let He=Ve[Ke],mt=Pe[He.materialIndex];mt&&mt.visible&&A.push(S,Me,mt,Y,Ge.z,He,N)}}else Pe.visible&&A.push(S,Me,Pe,Y,Ge.z,null,N)}}}let ue=S.children;for(let Be=0,Me=ue.length;Be<Me;Be++)Ms(ue[Be],N,Y,V)}function zr(S,N,Y,V){let{opaque:B,transmissive:ue,transparent:Be}=S;T.setupLightsView(Y),he===!0&&Q.setGlobalState(R.clippingPlanes,Y),V&&ye.viewport(Se.copy(V)),B.length>0&&qs(B,N,Y),ue.length>0&&qs(ue,N,Y),Be.length>0&&qs(Be,N,Y),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Gr(S,N,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let He=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Fn(1,1,{generateMipmaps:!0,type:He?ci:Cn,minFilter:Bs,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}let ue=T.state.transmissionRenderTarget[V.id],Be=V.viewport||Se;ue.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Pe=R.getActiveCubeFace(),Ve=R.getActiveMipmapLevel();R.setRenderTarget(ue),R.getClearColor(K),Ee=R.getClearAlpha(),Ee<1&&R.setClearColor(16777215,.5),R.clear(),rt&&Ne.render(Y);let Ke=R.toneMapping;R.toneMapping=Ei;let pt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),he===!0&&Q.setGlobalState(R.clippingPlanes,V),qs(S,Y,V),Je.updateMultisampleRenderTarget(ue),Je.updateRenderTargetMipmap(ue),ct.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let mt=0,Bt=N.length;mt<Bt;mt++){let Dt=N[mt],{object:Pt,geometry:cn,material:Re,group:vn}=Dt;if(Re.side===kt&&Pt.layers.test(V.layers)){let I=Re.side;Re.side=En,Re.needsUpdate=!0,bs(Pt,Y,V,cn,Re,vn),Re.side=I,Re.needsUpdate=!0,He=!0}}He===!0&&(Je.updateMultisampleRenderTarget(ue),Je.updateRenderTargetMipmap(ue))}R.setRenderTarget(Me,Pe,Ve),R.setClearColor(K,Ee),pt!==void 0&&(V.viewport=pt),R.toneMapping=Ke}function qs(S,N,Y){let V=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ue=S.length;B<ue;B++){let Be=S[B],{object:Me,geometry:Pe,group:Ve}=Be,Ke=Be.material;Ke.allowOverride===!0&&V!==null&&(Ke=V),Me.layers.test(Y.layers)&&bs(Me,N,Y,Pe,Ke,Ve)}}function bs(S,N,Y,V,B,ue){z!==null&&B.isNodeMaterial&&z.setObject(S,B),S.onBeforeRender(R,N,Y,V,B,ue),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(R,N,Y,V,S,ue),B.transparent===!0&&B.side===kt&&B.forceSinglePass===!1?(B.side=En,B.needsUpdate=!0,R.renderBufferDirect(Y,N,V,B,S,ue),B.side=Ai,B.needsUpdate=!0,R.renderBufferDirect(Y,N,V,B,S,ue),B.side=kt):R.renderBufferDirect(Y,N,V,B,S,ue),S.onAfterRender(R,N,Y,V,B,ue)}function ro(S){let N=0;for(let Y of S)Y.texture!==null&&N++;return N}function Ts(S,N,Y){N.isScene!==!0&&(N=tt);let V=Ce.get(S),B=T.state.lights,ue=T.state.shadowsArray,Be=B.state.version,Me=ee.getParameters(S,B.state,ue,N,Y,T.state.lightProbeGridArray),Pe=ee.getProgramCacheKey(Me),Ve=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Ke=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=E.get(S.envMap||V.environment,Ke),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ve===void 0&&(S.addEventListener("dispose",dt),Ve=new Map,V.programs=Ve,V.programVariants=new Map);let pt=Ve.get(Pe);if(pt!==void 0){if(V.currentProgram===pt&&V.lightsStateVersion===Be)return Vr(S,Me),pt}else Me.uniforms=ee.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,Y,Me),S.onBeforeCompile(Me,R),pt=ee.acquireProgram(Me,Pe),Ve.set(Pe,pt),V.uniforms=Me.uniforms;let He=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(He.clippingPlanes=Q.uniform),Vr(S,Me),V.needsLights=lo(S),V.lightsStateVersion=Be,V.needsLights&&(He.ambientLightColor.value=B.state.ambient,He.sunLights.value=B.state.sun,He.sunLightShadows.value=B.state.sunShadow,He.directionalLights.value=B.state.directional,He.directionalLightShadows.value=B.state.directionalShadow,He.spotLights.value=B.state.spot,He.spotLightShadows.value=B.state.spotShadow,He.rectAreaLights.value=B.state.rectArea,He.ltc_1.value=B.state.rectAreaLTC1,He.ltc_2.value=B.state.rectAreaLTC2,He.pointLights.value=B.state.point,He.pointLightShadows.value=B.state.pointShadow,He.hemisphereLights.value=B.state.hemi,He.sunShadowMatrix.value=B.state.sunShadowMatrix,He.sunShadowCascade.value=B.state.sunShadowCascade,He.directionalShadowMatrix.value=B.state.directionalShadowMatrix,He.spotLightMatrix.value=B.state.spotLightMatrix,He.spotLightMap.value=B.state.spotLightMap,He.pointShadowMatrix.value=B.state.pointShadowMatrix),V.numLightProbeGrids=ro(T.state.lightProbeGridArray),V.currentProgram=pt,V.uniformsList=null,pt}function xn(S,N,Y,V,B){let ue=Ce.get(S),Be=ue.currentProgram.id+","+V+","+B,Me=ue.programVariants.get(Be);return Me===void 0?(Me=Ts(S,N,Y),ue.programVariants.set(Be,Me)):(ue.currentProgram=Me,ue.uniformsList=null,ue.outputColorSpace=V,ue.toneMapping=B),Me}function kr(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Cr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Vr(S,N){let Y=Ce.get(S);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function ao(S,N,Y,V,B){N.isScene!==!0&&(N=tt),Je.resetTextureUnits();let ue=N.fog,Be=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,Me=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Tt.workingColorSpace,Pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ve=E.get(V.envMap||Be,Pe),Ke=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),He=!!Y.morphAttributes.position,mt=!!Y.morphAttributes.normal,Bt=!!Y.morphAttributes.color,Dt=Ei;V.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Dt=R.toneMapping);let Pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,cn=Pt!==void 0?Pt.length:0,Re=Ce.get(V),vn=T.state.lights;if(he===!0&&(Ue===!0||S!==ie)){let ke=S===ie&&V.id===J;Q.setState(V,S,ke)}let I=!1,k=!1;V.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==vn.state.version||B.isBatchedMesh&&Re.batching===!1||!B.isBatchedMesh&&Re.batching===!0||B.isBatchedMesh&&Re.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Re.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Re.instancing===!1||!B.isInstancedMesh&&Re.instancing===!0||B.isSkinnedMesh&&Re.skinning===!1||!B.isSkinnedMesh&&Re.skinning===!0||B.isInstancedMesh&&Re.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Re.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Re.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Re.instancingMorph===!1&&B.morphTexture!==null||Re.envMap!==Ve||V.fog===!0&&Re.fog!==ue||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Q.numPlanes||Re.numIntersection!==Q.numIntersection)||Re.vertexAlphas!==Ke||Re.vertexTangents!==pt||Re.morphTargets!==He||Re.morphNormals!==mt||Re.morphColors!==Bt||Re.morphTargetsCount!==cn||Re.numLightProbeGrids!==ro(T.state.lightProbeGridArray)?I=!0:(Re.outputColorSpace!==Me||Re.toneMapping!==Dt)&&(k=!0):(I=!0,Re.__version=V.version);let W=Re.currentProgram;(I===!0||k===!0)&&(W=k===!0?xn(V,N,B,Me,Dt):Ts(V,N,B),z&&V.isNodeMaterial&&z.onUpdateProgram(V,W,Re));let q=!1,te=!1,xe=!1,pe=W.getUniforms(),Ye=Re.uniforms;if(ye.useProgram(W.program)&&(q=!0,te=!0,xe=!0),V.id!==J&&(J=V.id,te=!0),q||ie!==S){ye.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pe.setValue(D,"projectionMatrix",S.projectionMatrix),pe.setValue(D,"viewMatrix",S.matrixWorldInverse);let ft=pe.map.cameraPosition;ft!==void 0&&ft.setValue(D,it.setFromMatrixPosition(S.matrixWorld)),Et.logarithmicDepthBuffer&&pe.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pe.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),ie!==S&&(ie=S,te=!0,xe=!0)}if(Re.needsLights&&(vn.state.sunShadowMap.length>0&&pe.setValue(D,"sunShadowMap",vn.state.sunShadowMap,Je),vn.state.directionalShadowMap.length>0&&pe.setValue(D,"directionalShadowMap",vn.state.directionalShadowMap,Je),vn.state.spotShadowMap.length>0&&pe.setValue(D,"spotShadowMap",vn.state.spotShadowMap,Je),vn.state.pointShadowMap.length>0&&pe.setValue(D,"pointShadowMap",vn.state.pointShadowMap,Je)),B.isSkinnedMesh){pe.setOptional(D,B,"bindMatrix"),pe.setOptional(D,B,"bindMatrixInverse");let ke=B.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),pe.setValue(D,"boneTexture",ke.boneTexture,Je))}B.isBatchedMesh&&(pe.setOptional(D,B,"batchingTexture"),pe.setValue(D,"batchingTexture",B._matricesTexture,Je),pe.setOptional(D,B,"batchingIdTexture"),pe.setValue(D,"batchingIdTexture",B._indirectTexture,Je),pe.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&pe.setValue(D,"batchingColorTexture",B._colorsTexture,Je));let at=Y.morphAttributes;if((at.position!==void 0||at.normal!==void 0||at.color!==void 0)&&C.update(B,Y,W),(te||Re.receiveShadow!==B.receiveShadow)&&(Re.receiveShadow=B.receiveShadow,pe.setValue(D,"receiveShadow",B.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Ye.envMapIntensity.value=N.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=Rv()),te){if(pe.setValue(D,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&oo(Ye,xe),ue&&V.fog===!0&&fe.refreshFogUniforms(Ye,ue),fe.refreshMaterialUniforms(Ye,V,me,Xe,T.state.transmissionRenderTarget[S.id]),Re.needsLights&&Re.numLightProbeGrids>0){let ke=M,ft=0;for(let Nt of T.state.lightProbeGridArray)Nt.texture!==null&&(ke.textures[ft]=Nt.texture,ke.min[ft]=Nt.boundingBox.min,ke.max[ft]=Nt.boundingBox.max,ke.resolution[ft]=Nt.resolution,ke.intensity[ft]=Nt.intensity,ft++);for(let Nt in ke)ke[Nt].length=ft;Ye.probesSH.value=ke.textures,Ye.probesMin.value=ke.min,Ye.probesMax.value=ke.max,Ye.probesResolution.value=ke.resolution,Ye.probesIntensity.value=ke.intensity}Cr.upload(D,kr(Re),Ye,Je)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Cr.upload(D,kr(Re),Ye,Je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pe.setValue(D,"center",B.center),pe.setValue(D,"modelViewMatrix",B.modelViewMatrix),pe.setValue(D,"normalMatrix",B.normalMatrix),pe.setValue(D,"modelMatrix",B.matrixWorld),V.uniformsGroups!==void 0){let ke=V.uniformsGroups;for(let ft=0,Nt=ke.length;ft<Nt;ft++){let tn=ke[ft];Te.update(tn,W),Te.bind(tn,W)}}return W}function oo(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function lo(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(S,N,Y){let V=Ce.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ce.get(S.texture).__webglTexture=N,Ce.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let Y=Ce.get(S);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,Y=0){se=S,j=N,X=Y;let V=null,B=!1,ue=!1;if(S){let Me=Ce.get(S);if(Me.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(D.FRAMEBUFFER,Me.__webglFramebuffer),Se.copy(S.viewport),Fe.copy(S.scissor),nt=S.scissorTest,ye.viewport(Se),ye.scissor(Fe),ye.setScissorTest(nt),J=-1;return}else if(Me.__webglFramebuffer===void 0)Je.setupRenderTarget(S);else if(Me.__hasExternalTextures)Je.rebindTextures(S,Ce.get(S.texture).__webglTexture,Ce.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ke=S.depthTexture;if(Me.__boundDepthTexture!==Ke){if(Ke!==null&&Ce.has(Ke)&&(S.width!==Ke.image.width||S.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(S)}}let Pe=S.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ue=!0);let Ve=Ce.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[N])?V=Ve[N][Y]:V=Ve[N],B=!0):S.samples>0&&Je.useMultisampledRTT(S)===!1?V=Ce.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?V=Ve[Y]:V=Ve,Se.copy(S.viewport),Fe.copy(S.scissor),nt=S.scissorTest}else Se.copy(We).multiplyScalar(me).round(),Fe.copy(lt).multiplyScalar(me).round(),nt=yt;if(Y!==0&&(V=U),ye.bindFramebuffer(D.FRAMEBUFFER,V)&&ye.drawBuffers(S,V),ye.viewport(Se),ye.scissor(Fe),ye.setScissorTest(nt),B){let Me=Ce.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,Y)}else if(ue){let Me=N;for(let Pe=0;Pe<S.textures.length;Pe++){let Ve=Ce.get(S.textures[Pe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Pe,Ve.__webglTexture,Y,Me)}}else if(S!==null&&Y!==0){let Me=Ce.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,Y)}J=-1};function co(S){let N=Ce.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Et.textureFormatReadable(S.format),N.__typeReadable=Et.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,Y,V,B,ue,Be,Me=0){if(!(S&&S.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ve=ye.getBoundFramebuffer(D.READ_FRAMEBUFFER);ye.bindFramebuffer(D.READ_FRAMEBUFFER,Pe);try{let Ke=S.textures[Me],pt=Ke.format,He=Ke.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me);let mt=co(Ke);if(mt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&Y>=0&&Y<=S.height-B&&D.readPixels(N,Y,V,B,le.convert(pt),le.convert(He),ue)}finally{ye.bindFramebuffer(D.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(S,N,Y,V,B,ue,Be,Me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(N>=0&&N<=S.width-V&&Y>=0&&Y<=S.height-B){let Ve=ye.getBoundFramebuffer(D.READ_FRAMEBUFFER);ye.bindFramebuffer(D.READ_FRAMEBUFFER,Pe);let Ke=S.textures[Me],pt=Ke.format,He=Ke.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Me);let mt=co(Ke);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),D.readPixels(N,Y,V,B,le.convert(pt),le.convert(He),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(D.READ_FRAMEBUFFER,Ve);let Dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await uf(D,Dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Bt),D.deleteSync(Dt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,Y=0){let V=Math.pow(2,-Y),B=Math.floor(S.image.width*V),ue=Math.floor(S.image.height*V),Be=N!==null?N.x:0,Me=N!==null?N.y:0;Je.setTexture2D(S,0),ye.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Be,Me,B,ue),ye.unbindTexture()},this.copyTextureToTexture=function(S,N,Y=null,V=null,B=0,ue=0){let Be,Me,Pe,Ve,Ke,pt,He,mt,Bt,Dt=S.isCompressedTexture?S.mipmaps[ue]:S.image;if(Y!==null)Be=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,Ke=Y.min.y,pt=Y.isBox3?Y.min.z:0;else{let pe=Math.pow(2,-B);Be=Math.floor(S.width*pe),Me=Math.floor(S.height*pe),S.isDataArrayTexture?Pe=Dt.depth:S.isData3DTexture?Pe=Math.floor(Dt.depth*pe):Pe=1,Ve=0,Ke=0,pt=0}V!==null?(He=V.x,mt=V.y,Bt=V.z):(He=0,mt=0,Bt=0);let Pt=le.convert(N.format),cn=le.convert(N.type),Re;N.isData3DTexture?(Je.setTexture3D(N,0),Re=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Je.setTexture2DArray(N,0),Re=D.TEXTURE_2D_ARRAY):(Je.setTexture2D(N,0),Re=D.TEXTURE_2D),ye.activeTexture(D.TEXTURE0),ye.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),ye.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ye.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let vn=ye.getParameter(D.UNPACK_ROW_LENGTH),I=ye.getParameter(D.UNPACK_IMAGE_HEIGHT),k=ye.getParameter(D.UNPACK_SKIP_PIXELS),W=ye.getParameter(D.UNPACK_SKIP_ROWS),q=ye.getParameter(D.UNPACK_SKIP_IMAGES);ye.pixelStorei(D.UNPACK_ROW_LENGTH,Dt.width),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Dt.height),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,Ve),ye.pixelStorei(D.UNPACK_SKIP_ROWS,Ke),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,pt);let te=S.isDataArrayTexture||S.isData3DTexture,xe=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let pe=Ce.get(S),Ye=Ce.get(N),at=Ce.get(pe.__renderTarget),ke=Ce.get(Ye.__renderTarget);ye.bindFramebuffer(D.READ_FRAMEBUFFER,at.__webglFramebuffer),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let ft=0;ft<Pe;ft++)te&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(S).__webglTexture,B,pt+ft),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(N).__webglTexture,ue,Bt+ft)),D.blitFramebuffer(Ve,Ke,Ve+Be,Ke+Me,He,mt,He+Be,mt+Me,D.DEPTH_BUFFER_BIT,D.NEAREST);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Ce.has(S)){let pe=Ce.get(S),Ye=Ce.get(N);ye.bindFramebuffer(D.READ_FRAMEBUFFER,G),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let at=0;at<Pe;at++)te?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.__webglTexture,B,pt+at):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pe.__webglTexture,B),xe?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,ue,Bt+at):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,ue),B!==0?D.blitFramebuffer(Ve,Ke,Ve+Be,Ke+Me,He,mt,He+Be,mt+Me,D.COLOR_BUFFER_BIT,D.NEAREST):xe?D.copyTexSubImage3D(Re,ue,He,mt,Bt+at,Ve,Ke,Be,Me):D.copyTexSubImage2D(Re,ue,He,mt,Ve,Ke,Be,Me);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xe?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Re,ue,He,mt,Bt,Be,Me,Pe,Pt,cn,Dt.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Re,ue,He,mt,Bt,Dt.width,Dt.height,Pe,Pt,Dt.data):D.texSubImage3D(Re,ue,He,mt,Bt,Be,Me,Pe,Pt,cn,Dt):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,He,mt,Be,Me,Pt,cn,Dt.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,He,mt,Dt.width,Dt.height,Pt,Dt.data):D.texSubImage2D(D.TEXTURE_2D,ue,He,mt,Be,Me,Pt,cn,Dt);ye.pixelStorei(D.UNPACK_ROW_LENGTH,vn),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,I),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,k),ye.pixelStorei(D.UNPACK_SKIP_ROWS,W),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,q),ue===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(Re),ye.unbindTexture()},this.initRenderTarget=function(S){Ce.get(S).__webglFramebuffer===void 0&&Je.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Je.setTextureCube(S,0):S.isData3DTexture?Je.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Je.setTexture2DArray(S,0):Je.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){j=0,X=0,se=null,ye.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}};var Wa=new P;function Qn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Wa.copy(e),Wa[n]=0,Wa.normalize();let c=.5*a/(a+o),h=1-Wa.angleTo(i)/l;return Math.sign(Wa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var kn=class i extends Jn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new P,c=new P,h=new P(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,_=u.length/6,v=new P,p=.5/a;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/_)){case 0:v.set(1,0,0),f[x+0]=Qn(v,c,"z","y",r,n),f[x+1]=1-Qn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[x+0]=1-Qn(v,c,"z","y",r,n),f[x+1]=1-Qn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[x+0]=1-Qn(v,c,"x","z",r,e),f[x+1]=Qn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[x+0]=1-Qn(v,c,"x","z",r,e),f[x+1]=1-Qn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[x+0]=1-Qn(v,c,"x","y",r,e),f[x+1]=1-Qn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[x+0]=Qn(v,c,"x","y",r,e),f[x+1]=1-Qn(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var{PI:un,sin:Mt,cos:At,random:tb,max:ui,min:Xa,abs:Rc,pow:Hn}=Math,zt=un*2,jf=7,sn=()=>(jf=jf*16807%2147483647)/2147483647,Qt=(i,e)=>i+sn()*(e-i),wu=(i,e,t)=>new P(i,e,t),Cv=(i,e)=>new ce(i,e),Au={},Ae=(i,e)=>Au[i]??(Au[i]=e());function jn(i,e,t=!0){let n=document.createElement("canvas");n.width=n.height=i;let s=n.getContext("2d");e(s,i);let r=new os(n);return t&&(r.colorSpace=hn),r.anisotropy=4,r.wrapS=r.wrapT=ss,r}var Iv=()=>Ae("pores",()=>jn(256,(i,e)=>{i.fillStyle="#999",i.fillRect(0,0,e,e);for(let t=0;t<900;t++){let n=sn()*e,s=sn()*e,r=Qt(1.2,3.4),a=i.createRadialGradient(n,s,0,n,s,r);a.addColorStop(0,"#333"),a.addColorStop(1,"#9990"),i.fillStyle=a,i.fillRect(n-r,s-r,r*2,r*2)}},!1)),qa=()=>Ae("grain",()=>jn(256,(i,e)=>{i.fillStyle="#888",i.fillRect(0,0,e,e);for(let t=0;t<5e3;t++)i.fillStyle=sn()>.5?"#fff2":"#0002",i.fillRect(sn()*e,sn()*e,Qt(1,3),Qt(1,3))},!1)),dn=i=>new mn({roughness:.42,envMapIntensity:.9,clearcoat:.001,...i}),rn=(i,e={})=>dn({color:i,roughness:.38,clearcoat:.35,clearcoatRoughness:.3,...e}),_s=i=>dn({roughness:.4,clearcoat:.22,clearcoatRoughness:.3,envMapIntensity:.6,...i}),wt=(i,e)=>new Ct(i,e),gn=(...i)=>{let e=new xt;return i.forEach(t=>t&&e.add(t)),e},qi=(i,e=40,t=0,n=zt)=>new Fs(i.map(s=>Cv(s[0],s[1])),e,t,n),Vn=(i,e,t,n,s=0,r=0,a=0,o=1)=>(i.position.set(e,t,n),i.rotation.set(s,r,a),i.scale.multiplyScalar(o),i),ks=(i,e=28)=>Array.from({length:e+1},(t,n)=>i(n/e));function Pv(i=1,e=.42,t=.35,n=.16){return Ae("leaf"+[i,e,t,n],()=>{let s=new $n(1,1,8,14),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a)*2,l=r.getY(a)+.5,c=e*Hn(Mt(un*Hn(l,.8)),.85);r.setXYZ(a,o*c,l*i,Rc(o)*n*c*2-t*l*l*i)}return s.computeVertexNormals(),s})}var Lv=()=>Ae("leafTex",()=>jn(256,(i,e)=>{let t=i.createLinearGradient(0,e,0,0);t.addColorStop(0,"#2f8508"),t.addColorStop(1,"#58b414"),i.fillStyle=t,i.fillRect(0,0,e,e),i.strokeStyle="#a9dd6b",i.lineWidth=5,i.beginPath(),i.moveTo(e/2,e),i.lineTo(e/2,0),i.stroke(),i.lineWidth=1.6;for(let n=1;n<11;n++)for(let s of[-1,1])i.beginPath(),i.moveTo(e/2,e-n*22),i.quadraticCurveTo(e/2+s*60,e-n*22-14,e/2+s*128,e-n*22-52),i.stroke()})),ep=()=>Ae("leafMat",()=>dn({map:Lv(),side:kt,roughness:.4,clearcoat:.4})),Vt=(i=1,e=.42)=>{let t=wt(Pv(1,e),ep());return t.scale.setScalar(i),t};function Dv(i,e,t,n,s,r){return Ae("seg"+i,()=>jn(512,(a,o)=>{let l=o/2;a.fillStyle=e,a.fillRect(0,0,o,o),a.fillStyle=t,a.beginPath(),a.arc(l,l,l*.94,0,zt),a.fill();for(let c=0;c<r;c++){let h=(c+.5)/r*zt,u=un/r-.055,d=l*.85;a.save(),a.beginPath(),a.moveTo(l+At(h)*l*.09,l+Mt(h)*l*.09),a.lineTo(l+At(h-u)*d*.93,l+Mt(h-u)*d*.93),a.quadraticCurveTo(l+At(h-u*.9)*d,l+Mt(h-u*.9)*d,l+At(h-u*.55)*d,l+Mt(h-u*.55)*d),a.arc(l,l,d,h-u*.55,h+u*.55),a.quadraticCurveTo(l+At(h+u*.9)*d,l+Mt(h+u*.9)*d,l+At(h+u)*d*.93,l+Mt(h+u)*d*.93),a.closePath(),a.clip();let f=a.createRadialGradient(l,l,0,l,l,d);f.addColorStop(0,s),f.addColorStop(.75,n),f.addColorStop(1,s),a.fillStyle=f,a.fillRect(0,0,o,o);for(let _=0;_<46;_++){let v=h+Qt(-u,u),p=Qt(.12,.7)*d,m=p+Qt(.12,.3)*d;a.strokeStyle=sn()>.45?"#ffffff3a":"#b8400024",a.lineWidth=Qt(1.5,5),a.lineCap="round",a.beginPath(),a.moveTo(l+At(v)*p,l+Mt(v)*p),a.lineTo(l+At(v)*m,l+Mt(v)*m),a.stroke()}a.restore()}}))}var tp={orange:["#ff8000","#ffeec4","#ff7f00","#ffa321",10],grape:["#ff9a3d","#ffeadd","#ff4f4a","#ff8573",11],lemon:["#ffd91a","#fffbe0","#ffe45a","#fff2a0",9],lime:["#6bbf1f","#f4ffd8","#a9dd4d","#d6f28f",9]},Ru=i=>Ae("rind"+i,()=>rn(tp[i][0],{bumpMap:Iv(),bumpScale:1.6,roughness:.45})),Eu=i=>Ae("sm"+i,()=>_s({map:Dv(i,...tp[i]),color:i==="orange"?"#ffd9a6":"#fff",clearcoat:.12,roughness:.5}));function In(i="orange",e=.6,t=.13){return wt(Ae("wh"+e+t,()=>new jt(e,e,t,48)),[Ru(i),Eu(i),Eu(i)])}function Cu(i="orange",e=.62){let t=wt(Ae("dome"+e,()=>new Kt(e,40,20,0,zt,un/2,un/2)),Ru(i)),n=wt(Ae("cap"+e,()=>new Ps(e,48)),Eu(i));return n.rotation.x=-un/2,gn(t,n)}function Ya(i="orange",e=.66){let t=Ae("cit"+i+e,()=>{let r=new Kt(e,48,32),a=r.attributes.position;if(i==="lemon"||i==="lime")for(let o=0;o<a.count;o++){let l=a.getY(o)/e,c=Hn(Rc(l),7)*.34;a.setXYZ(o,a.getX(o)*.86,a.getY(o)*(1.02+c),a.getZ(o)*.86)}else for(let o=0;o<a.count;o++){let l=a.getY(o)/e;a.setY(o,a.getY(o)*(.96-.05*Hn(ui(0,l),10)))}return r.computeVertexNormals(),r}),n=wt(t,Ru(i));if(n.material.bumpMap.repeat.set(2,2),i==="lemon"||i==="lime")return gn(n,Vn(Vt(.62),.04,e*1.28,0,.5,.6,-.8));let s=wt(Ae("nub",()=>new jt(.05,.07,.06,8)),Ae("nubm",()=>dn({color:"#5b8a23"})));return gn(n,Vn(s,0,e*.93,0),Vn(Vt(.72),0,e*.92,0,.7,.7,-.7))}function qt(i=1){let e=c=>Hn(Mt(un*Hn(c,.72)),.74)*.47,n=ks(c=>[c===0||c===1?1e-4:e(c),-.56+c*1.12],34),s=wt(Ae("sb",()=>qi(n,40)),Ae("sbm",()=>_s({color:"#fff",roughness:.3,map:jn(128,(h,u)=>{let d=h.createLinearGradient(0,0,0,u);d.addColorStop(0,"#ff9a7a"),d.addColorStop(.12,"#f3262f"),d.addColorStop(1,"#d8101f"),h.fillStyle=d,h.fillRect(0,0,u,u)})}))),r=130,a=new On(Ae("sbs",()=>new Kt(.026,6,5)),Ae("sbsm",()=>dn({color:"#ffd769",roughness:.5})),r),o=new Wt;for(let c=0;c<r;c++){let h=.05+.84*(c+.5)/r,u=c*2.39996,d=e(h)*.985;o.position.set(At(u)*d,-1.12/2+h*1.12,Mt(u)*d),o.scale.set(.75,1.5,.75),o.lookAt(0,-1.12/2+h*1.12,0),o.updateMatrix(),a.setMatrixAt(c,o.matrix)}let l=gn(s,a);for(let c=0;c<8;c++){let h=Vt(.46,.3);Vn(h,0,1.12/2-.07,0,1.25+c%2*.22,0,0);let u=gn(h);u.rotation.y=c/8*zt,h.rotation.x=1.45-c%2*.3,l.add(u)}return l.add(Vn(wt(Ae("sbst",()=>new jt(.025,.035,.24,6)),ep()),0,1.12/2+.08,0,0,0,.25)),l.scale.setScalar(i),l}function Za(i,e,t,n){let s=Ae("ho"+i,()=>qi(e,32,un/2,un)),r=Ae("hs"+i,()=>{let u=new cs;e.forEach((x,w)=>w?u.lineTo(x[0],x[1]):u.moveTo(x[0],x[1])),[...e].reverse().forEach(x=>u.lineTo(-x[0],x[1]));let d=new Ea(u,1);d.computeBoundingBox();let f=d.boundingBox,_=f.max.x-f.min.x,v=f.max.y-f.min.y,p=d.attributes.position,m=d.attributes.uv;for(let x=0;x<p.count;x++)m.setXY(x,(p.getX(x)-f.min.x)/_,(p.getY(x)-f.min.y)/v);return d}),a=wt(r,Ae("hm"+i,()=>_s({map:jn(512,(u,d)=>{n(u,d,_=>{let v=e.map(A=>A[1]),p=Xa(...v),m=ui(...v),x=ui(...e.map(A=>A[0])),w=e.map(A=>[A[0]/x,(A[1]-p)/(m-p)]);u.beginPath();let M=(A,T)=>[d/2+A*d/2*_,d/2+(.5-T)*d*_];w.forEach((A,T)=>{let g=M(A[0],A[1]);T?u.lineTo(...g):u.moveTo(...g)}),[...w].reverse().forEach(A=>u.lineTo(...M(-A[0],A[1]))),u.closePath()})})}))),o=wt(s,t);o.material.side=kt,a.position.z=.002;let l=gn(o,a),c=s.attributes.position,h=0;for(let u=0;u<c.count;u++)h+=c.getZ(u);return h>0&&(o.rotation.y=un),l}var np=ks(i=>{let e=-1+2*i,t=.6*Hn(ui(0,1-Hn(Rc(e),2.3)),.5)*(1-.3*ui(0,e+.15));return[ui(t,1e-4),e*.78]},40);function Ja(i=!0){let e=Za("avo",np,Ae("avs",()=>rn("#27400f",{bumpMap:qa(),bumpScale:5,roughness:.62,clearcoat:.15})),(t,n,s)=>{t.fillStyle="#31520f",t.fillRect(0,0,n,n);for(let[a,o]of[[.965,"#7fae2b"],[.93,"#a9cb45"],[.88,"#cfdf72"],[.8,"#e6e88f"],[.68,"#f0eba3"]])s(a),t.fillStyle=o,t.fill();t.filter="none";let r=t.createRadialGradient(n/2,n*.66,n*.1,n/2,n*.66,n*.27);r.addColorStop(0,"#c9b95e"),r.addColorStop(.8,"#dccd74"),r.addColorStop(1,"#f0eba300"),t.fillStyle=r,t.fillRect(0,0,n,n)});if(i){let t=wt(Ae("pit",()=>new Kt(.265,32,24)),Ae("pitm",()=>rn("#7d431b",{roughness:.3,clearcoat:.8,bumpMap:qa(),bumpScale:1.5})));t.position.set(0,-.25,.06),e.add(t)}return e}function ip(){return wt(Ae("avw",()=>qi(np,40)),Ae("avs",()=>rn("#27400f")))}var sp=ks(i=>{let e=i*un,t=.66*Mt(e)*(1+.1*At(e)*-1+.06*Mt(e)),n=-.6*At(e)+.16*Hn(At(e),12)*(At(e)>0?1:-1.25);return[ui(t,1e-4),n]},44);function Cc(i=!1){let e=Ae("ap"+i,()=>rn("#fff",{roughness:.26,clearcoat:.8,map:jn(512,(n,s)=>{let r=n.createLinearGradient(0,0,0,s);r.addColorStop(0,i?"#d3a13b":"#dff07a"),r.addColorStop(.25,i?"#d3202a":"#8fce2b"),r.addColorStop(1,i?"#b90f22":"#7bc01f"),n.fillStyle=r,n.fillRect(0,0,s,s);for(let a=0;a<420;a++){n.fillStyle=i?"#ffd79a55":"#f4ffc877";let o=sn()*s,l=sn()*s;n.beginPath(),n.ellipse(o,l,Qt(.7,1.9),Qt(1,3.5),0,0,zt),n.fill()}})})),t=wt(Ae("aps",()=>new Us(new Ls(wu(0,0,0),wu(.02,.2,0),wu(.1,.34,0)),8,.025,6)),Ae("apsm",()=>dn({color:"#6a4320"})));return t.position.y=.4,gn(wt(Ae("apg",()=>qi(sp,48)),e),t,Vn(Vt(.55),.04,.56,0,.6,.4,-1))}function Iu(){return Za("aph",sp,Ae("aphs",()=>rn("#86c825",{roughness:.28})),(i,e,t)=>{i.fillStyle="#8ccb2c",i.fillRect(0,0,e,e),t(.955),i.fillStyle="#fbf8d9",i.fill(),t(.5),i.strokeStyle="#d5e39a",i.lineWidth=4,i.stroke();for(let n of[-1,1])i.save(),i.translate(e/2+n*34,e*.52),i.rotate(n*.3),i.fillStyle="#e6e2ac",i.beginPath(),i.ellipse(0,0,26,52,0,0,zt),i.fill(),i.fillStyle="#4b2a12",i.beginPath(),i.ellipse(0,6,11,25,0,0,zt),i.fill(),i.restore()})}var $a=(i,e=1)=>ks(t=>{let n=t*un;return[ui(i*Mt(n),1e-4),-i*e*At(n)]},36);function Ka(){return Za("gua",$a(.6,1.08),Ae("guas",()=>rn("#b9d447",{bumpMap:qa(),bumpScale:2})),(i,e,t)=>{i.fillStyle="#c3da58",i.fillRect(0,0,e,e);for(let[n,s]of[[.95,"#ffe1c9"],[.88,"#ff9f98"],[.74,"#ff7c80"],[.52,"#ff9c96"]])t(n),i.fillStyle=s,i.fill();for(let n=0;n<95;n++){let s=sn()*zt,r=Qt(.12,.55)*e/2;i.fillStyle=sn()>.3?"#ffe9b5":"#f2c985",i.beginPath(),i.ellipse(e/2+At(s)*r,e/2+Mt(s)*r,6.5,4.6,s,0,zt),i.fill()}})}function rp(){return gn(wt(Ae("guw",()=>qi($a(.6,1.08),40)),Ae("guas",()=>rn("#b9d447"))),Vn(Vt(.7),0,.62,0,.6,.5,-.9))}function Qa(){return Za("kiw",$a(.55,1.16),Ae("kiws",()=>dn({color:"#7a5a2e",roughness:.95,bumpMap:qa(),bumpScale:7,sheen:1,sheenColor:"#c79a5a"})),ap)}function ap(i,e,t){i.fillStyle="#6f5429",i.fillRect(0,0,e,e),t?t(.965):(i.beginPath(),i.arc(e/2,e/2,e*.48,0,zt));let n=i.createRadialGradient(e/2,e/2,e*.08,e/2,e/2,e*.5);n.addColorStop(0,"#f6f7cf"),n.addColorStop(.2,"#d5e77a"),n.addColorStop(.34,"#8cc529"),n.addColorStop(.8,"#7cbb1c"),n.addColorStop(1,"#a4d541"),i.fillStyle=n,i.fill();for(let s=0;s<70;s++){let r=s/70*zt;i.strokeStyle=s%2?"#d9ef9155":"#5b9a1055",i.lineWidth=3.5,i.beginPath(),i.moveTo(e/2+At(r)*e*.13,e/2+Mt(r)*e*.13),i.lineTo(e/2+At(r)*e*.46,e/2+Mt(r)*e*.46),i.stroke()}for(let s=0;s<54;s++){let r=s/54*zt+Qt(-.04,.04),a=e*Qt(.17,.275);i.fillStyle="#17160a",i.beginPath(),i.ellipse(e/2+At(r)*a,e/2+Mt(r)*a,9.5,4.6,r,0,zt),i.fill()}}function di(i=.5){let e=Ae("kf",()=>_s({map:jn(512,(t,n)=>ap(t,n))}));return wt(Ae("kws"+i,()=>new jt(i,i,.11,44)),[Ae("kiws",()=>dn({color:"#7a5a2e"})),e,e])}function Pu(){let i=Za("pom",$a(.68,.96),Ae("poms",()=>rn("#c4152c",{roughness:.3,clearcoat:.6})),(r,a,o)=>{r.fillStyle="#c81b30",r.fillRect(0,0,a,a),o(.95),r.fillStyle="#ffe9bf",r.fill(),o(.83),r.fillStyle="#a30c22",r.fill()}),e=105,t=new On(Ae("aril",()=>new yr(.082,1)),Ae("arilm",()=>dn({color:"#d30a2c",roughness:.08,clearcoat:1,clearcoatRoughness:.05,emissive:"#8a0016",emissiveIntensity:.55})),e),n=new Wt,s=0;for(let r=0;r<400&&s<e;r++){let a=.565*Math.sqrt((r+.5)/128),o=r*2.39996;if(a>.565)break;let l=(o%zt/zt*6%1+1)%1;a>.14&&(l<.085||l>.95)||(n.position.set(At(o)*a,Mt(o)*a*.96,.02+sn()*.035),n.rotation.set(sn()*3,sn()*3,0),n.scale.set(Qt(.85,1.1),Qt(.85,1.15),Qt(.7,.95)),n.updateMatrix(),t.setMatrixAt(s++,n.matrix))}return t.count=s,i.add(t),i.add(Vn(op(),0,.62,-.04)),i}var op=()=>{let i=new xt,e=Ae("poms",()=>rn("#c4152c"));for(let t=0;t<6;t++){let n=wt(Ae("petal",()=>{let r=new ls(.075,.24,5);return r.translate(0,.12,0),r}),e),s=gn(n);n.position.set(.1,0,0),n.rotation.z=-.35,s.rotation.y=t/6*zt,i.add(s)}return i};function lp(){return gn(wt(Ae("pow",()=>qi($a(.62,.96),40)),Ae("poms",()=>rn("#c4152c"))),Vn(op(),0,.56,0))}function Ic(i=7){let e=new xt;for(let t=0;t<i;t++)e.add(Vn(wt(Ae("arilb",()=>{let n=new Kt(.12,14,10);return n.scale(.85,1.15,.8),n}),Ae("arilm",()=>dn({color:"#d30a2c"}))),Qt(-.3,.3),Qt(-.2,.2),Qt(-.2,.2),sn()*3,sn()*3,0));return e}function Lu(){let i=Ae("man",()=>{let e=new Kt(.7,48,36),t=e.attributes.position,n=[],s=new qe("#ffb10a"),r=new qe("#f4511e"),a=new qe("#8fbf2a"),o=new qe;for(let l=0;l<t.count;l++){let c=t.getX(l),h=t.getY(l),u=t.getZ(l),d=h/.7;c=c*(1.02-.16*d)+.17*d*d*(d>0?1:-.35),h*=1.18,u*=.8,t.setXYZ(l,c,h,u),o.copy(s).lerp(r,Xa(1,ui(0,(c+d*.5)*1.15))).lerp(a,Xa(.75,ui(0,(d-.42)*1.4))),n.push(o.r,o.g,o.b)}return e.setAttribute("color",new je(n,3)),e.computeVertexNormals(),e});return gn(wt(i,Ae("manm",()=>rn("#fff",{vertexColors:!0,roughness:.3,clearcoat:.5}))),Vn(wt(Ae("nub2",()=>new jt(.03,.045,.14,7)),Ae("apsm",()=>dn({color:"#6a4320"}))),.17,.86,0,0,0,-.2),Vn(Vt(.95,.28),.17,.86,0,.9,.4,-.9))}var ei=(i="#ffb51f",e=.34)=>wt(Ae("cb"+e,()=>new kn(e,e,e,3,e*.16)),Ae("cbm"+i,()=>_s({color:i,emissive:i,emissiveIntensity:.12})));function cp(){let i=new xt,e=wt(Ae("mcs",()=>{let t=new Kt(.66,32,14,0,zt,un*.62,un*.38);return t.scale(1,.75,.74),t.translate(0,.16,0),t}),Ae("mcm",()=>rn("#ff9d12",{side:kt})));i.add(e);for(let t=-2;t<=2;t++)for(let n=-1;n<=1;n++){let s=(t/2.6)**2+(n/1.75)**2;if(s>1)continue;let r=ei("#ffb31a",.2);r.position.set(t*.215,.02+.12*(1-s),n*.215),r.rotation.set(n*.28,0,-t*.2),r.scale.y=1.35,i.add(r)}return i}function Pc(){let i=Ae("ban",()=>{let n=[],s=[],r=[],a=new qe("#ffd21f"),o=new qe("#c6c435"),l=new qe("#5a3a14"),c=new qe;for(let u=0;u<=40;u++){let d=u/40,f=(d-.5)*1.75,_=1.05,v=Mt(f)*_,p=_-At(f)*_,m=.205*Xa(1,Hn(Mt(un*Xa(1,.06+d*.9)),.45))*(d<.1?.34+d*6.2:1)*(d>.95?.55:1);for(let x=0;x<=14;x++){let w=x/14*zt,M=m*(1+.045*At(w*5));if(n.push(v+Mt(f)*-At(w)*M,p+At(f)*At(w)*M,Mt(w)*M),c.copy(a),d<.16&&c.lerp(o,1-d/.16),(d<.035||d>.965)&&c.copy(l),s.push(c.r,c.g,c.b),u<40&&x<14){let A=u*15+x;r.push(A,A+14+1,A+1,A+1,A+14+1,A+14+2)}}}let h=new Xt;return h.setAttribute("position",new je(n,3)),h.setAttribute("color",new je(s,3)),h.setIndex(r),h.computeVertexNormals(),h});return wt(i,Ae("banm",()=>rn("#fff",{vertexColors:!0,side:kt,roughness:.45,clearcoat:.2})))}function Pi(i=.3){let e=Ae("bsf",()=>dn({map:jn(256,(t,n)=>{t.fillStyle="#fff3c4",t.fillRect(0,0,n,n);let s=t.createRadialGradient(n/2,n/2,4,n/2,n/2,n/2);s.addColorStop(0,"#f3dc92"),s.addColorStop(.36,"#fbeab0"),s.addColorStop(.42,"#fff6d2"),s.addColorStop(1,"#ffeeb2"),t.fillStyle=s,t.fillRect(0,0,n,n);for(let r=0;r<3;r++)for(let a=-2;a<3;a++){let o=r/3*zt+a*.16;t.fillStyle="#6b4a21",t.beginPath(),t.ellipse(n/2+At(o)*30,n/2+Mt(o)*30,5,2.4,o,0,zt),t.fill()}}),roughness:.5}));return wt(Ae("bsg"+i,()=>new jt(i,i,.15,30)),[Ae("bss",()=>dn({color:"#ffeeb8"})),e,e])}function hp(){let i=c=>.56*Hn(Mt(un*(.07+c*.86)),.55),e=wt(Ae("pin",()=>qi(ks(c=>[c===0||c===1?1e-4:i(c),-.78+1.56*c],30),40)),Ae("pinb",()=>dn({color:"#a3650f"}))),t=11,n=13,s=new On(Ae("pins",()=>{let c=new Kt(.13,8,6);return c.scale(1,1.05,.55),c}),Ae("pinsm",()=>rn("#f2a51c",{roughness:.5})),t*n),r=new Wt,a=new qe,o=0;for(let c=0;c<t;c++)for(let h=0;h<n;h++){let u=(c+.5)/t,d=(h+c%2*.5)/n*zt,f=i(u);r.position.set(At(d)*f,-.78+1.56*u,Mt(d)*f),r.lookAt(At(d)*3,-.78+1.56*u+(u-.5)*2.4,Mt(d)*3),r.scale.setScalar(.72+.3*Mt(un*u)),r.updateMatrix(),s.setMatrixAt(o,r.matrix),s.setColorAt(o++,a.set(sn()>.5?"#ffc23a":"#e8941a").lerp(new qe("#9bb02c"),sn()*.3))}let l=gn(e,s);for(let c=0;c<4;c++)for(let h=0;h<7;h++){let u=Vt(.92-c*.06,.13),d=gn(u);u.rotation.x=.85-c*.26,d.rotation.y=(h+c*.5)/7*zt,d.position.y=.72+c*.05,l.add(d)}return l.scale.setScalar(.92),l}function Li(i=.56){let e=Ae("prf",()=>_s({map:jn(512,(n,s)=>{n.fillStyle="#ffd83d",n.fillRect(0,0,s,s);let r=n.createRadialGradient(s/2,s/2,s*.1,s/2,s/2,s/2);r.addColorStop(0,"#fff0a0"),r.addColorStop(.5,"#ffdc48"),r.addColorStop(1,"#ffc91f"),n.fillStyle=r,n.fillRect(0,0,s,s);for(let a=0;a<260;a++){let o=sn()*zt,l=Qt(.18,.42)*s;n.strokeStyle=sn()>.5?"#fff7be88":"#e79f1255",n.lineWidth=Qt(1.5,4),n.beginPath(),n.moveTo(s/2+At(o)*l,s/2+Mt(o)*l),n.lineTo(s/2+At(o)*(l+34),s/2+Mt(o)*(l+34)),n.stroke()}})})),t=Ae("prg"+i,()=>{let n=new cs,s=90;for(let c=0;c<=s;c++){let h=c/s*zt,u=i*(1-.045*Hn(Rc(Mt(h*6)),.5)+.03);n[c?"lineTo":"moveTo"](At(h)*u,Mt(h)*u)}let r=new Ds;r.absarc(0,0,i*.27,0,zt,!0),n.holes.push(r);let a=new wa(n,{depth:.13,bevelSize:.018,bevelThickness:.018,bevelSegments:2,curveSegments:24}),o=a.attributes.position,l=a.attributes.uv;for(let c=0;c<o.count;c++)l.setXY(c,.5+o.getX(c)/i/2.1,.5+o.getY(c)/i/2.1);return a.translate(0,0,-.065),a.rotateX(un/2),a});return wt(t,e)}function Du(){let i=ks(n=>[n===0||n===1?1e-4:.27*Hn(n,.5)*(n>.93?1-(n-.93)*5:1)*(1+.018*Mt(n*70)),-1+1.75*n],70),e=wt(Ae("car",()=>qi(i,28)),Ae("carm",()=>rn("#ff7a12",{roughness:.5,clearcoat:.2}))),t=gn(e);for(let n=0;n<9;n++){let s=Vt(Qt(.6,.95),.1),r=gn(s);s.rotation.x=Qt(.1,.5),r.rotation.y=n*2.4,r.position.y=.7,t.add(r)}return t}function Dr(i=.3){let e=Ae("coif",()=>_s({map:jn(256,(t,n)=>{t.fillStyle="#ff7d16",t.fillRect(0,0,n,n);let s=t.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);s.addColorStop(0,"#ffc069"),s.addColorStop(.34,"#ffb050"),s.addColorStop(.42,"#ff8a22"),s.addColorStop(1,"#ff7510"),t.fillStyle=s,t.fillRect(0,0,n,n);for(let r=0;r<40;r++){let a=r/40*zt;t.strokeStyle="#ffcf8a55",t.lineWidth=2,t.beginPath(),t.moveTo(n/2,n/2),t.lineTo(n/2+At(a)*n*.47,n/2+Mt(a)*n*.47),t.stroke()}})}));return wt(Ae("coig"+i,()=>new jt(i,i,.12,32)),[Ae("carm",()=>rn("#ff7a12")),e,e])}var Lc=()=>wt(Ae("alm",()=>{let i=new Kt(.24,24,18),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t)/.24;e.setXYZ(t,e.getX(t)*(.82-.34*ui(0,n)),e.getY(t)*1.45,e.getZ(t)*.5)}return i.computeVertexNormals(),i}),Ae("almm",()=>dn({color:"#fbe9c4",roughness:.5}))),Dc=()=>wt(Ae("pne",()=>{let i=new Kt(.12,16,12),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t)/.12;e.setXYZ(t,e.getX(t)*(.75-.3*n),e.getY(t)*1.9,e.getZ(t)*(.75-.3*n))}return i.computeVertexNormals(),i}),Ae("pnem",()=>dn({color:"#fff0cf",roughness:.38,clearcoat:.4}))),Nc=()=>wt(Ae("dat",()=>{let i=new Kt(.3,32,24),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),a=Math.atan2(r,n),o=1+.05*Mt(a*9+s*9)+.03*Mt(a*15);e.setXYZ(t,n*.74*o,s*1.5,r*.74*o)}return i.computeVertexNormals(),i}),Ae("datm",()=>rn("#5a2410",{roughness:.28,clearcoat:.8}))),Nu=()=>wt(Ae("rai",()=>{let i=new yr(.15,3),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),a=1+.1*Mt(n*40)*At(s*33)+.06*Mt(r*50);e.setXYZ(t,n*a,s*1.3*a,r*a)}return i.computeVertexNormals(),i}),Ae("raim",()=>rn("#3b1420",{roughness:.4}))),Fu=(i="#fffdf4",e=.14)=>wt(Ae("drp"+e,()=>new Kt(e,20,16)),Ae("drpm"+i,()=>dn({color:i,roughness:.12,clearcoat:1}))),xs=(i=.5)=>{let e=new xt;return[[0,.2],[2.1,.35],[4.2,.3]].forEach(([t,n])=>{let s=Vt(i,.5),r=gn(s);s.rotation.x=1-n,r.rotation.y=t,e.add(r)}),e},up={mat:dn,skin:rn,wet:_s,tex:jn,once:Ae,mesh:wt,group:gn,at:Vn,lathe:qi,rr:Qt,grain:qa,curve:ks};var{mat:en,skin:Sp,wet:fp,tex:ku,once:Ze,mesh:bt,group:$i,at:Ie,lathe:ys,rr:vt,grain:Vs}=up,{PI:Ji,sin:It,cos:ln,sqrt:Or,max:Gc,min:Nv,abs:Vu,pow:to}=Math,Zi=Ji*2,pi=(i,e,t)=>new P(i,e,t),Nr="#4b1f0e",Fv="#8a4a22",Oc="#fff3dc",Uv="#c9741a",vs=["#8fb52f","#a9c94a","#6f9422","#c8d878"],no=i=>Ze("sauce"+i,()=>en({color:i,roughness:.18,clearcoat:1,clearcoatRoughness:.08})),Hu=(i,e,t=.045)=>bt(new Us(new xr(i),i.length*9,t,8),no(e)),fi=(i,e,t,n=.05)=>{let s=new On(Ze("bit",()=>new _a(1,0)),Ze("bitm",()=>en({color:"#fff",roughness:.6})),i),r=new Wt,a=new qe;for(let o=0;o<i;o++)r.position.set(...t(o)),r.rotation.set(vt(0,6),vt(0,6),0),r.scale.set(n*vt(.6,1.3),n*vt(.5,.9),n*vt(.7,1.6)),r.updateMatrix(),s.setMatrixAt(o,r.matrix),s.setColorAt(o,a.set(e[o%e.length]));return s},Bc=(i,e)=>()=>{let t=vt(0,Zi),n=i*Or(vt(0,1));return[ln(t)*n,typeof e=="function"?e(n):e+vt(0,.03),It(t)*n]},kc=(i,e,t,n=1)=>Ze("lum"+i,()=>{let s=new Kt(e,44,32),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a)/e,l=r.getY(a)/e,c=r.getZ(a)/e,h=It(o*5.1*n+1.3*l)*ln(c*4.7*n+l*3)+.6*It(o*11*n+c*9)*It(l*12*n+2)+.35*It(c*23+o*19)*ln(l*21),u=1+t*h;r.setXYZ(a,o*e*u,l*e*u,c*e*u)}return s.computeVertexNormals(),s}),Ur=i=>bt(Ze("plate"+i,()=>ys([[1e-4,0],[i*.66,0],[i*.96,.16],[i,.2],[i*.985,.235],[i*.94,.21],[i*.64,.06],[1e-4,.055]],80)),Ze("china",()=>en({color:"#fffefb",roughness:.16,clearcoat:.8,side:kt,envMapIntensity:.7}))),Gu=2.5,Mp=-1.32,bp=.84,Tp=(i,e,t)=>.1+t*.075+.085*It(i*(8+t)+t*2.1)*to(e,5)+.05*It(e*Ji)-.12*to(Vu(i)/bp,6),ja=(i,e,t=.03)=>pi(It(i)*e*Gu,Tp(i,e,3)+t,ln(i)*e*Gu+Mp),Ov=()=>Ze("crepeT",()=>ku(512,(i,e)=>{i.fillStyle="#f3bf63",i.fillRect(0,0,e,e);for(let t=0;t<900;t++){let n=vt(0,e),s=vt(0,e),r=to(vt(0,1),3)*34+3,a=i.createRadialGradient(n,s,r*.1,n,s,r);a.addColorStop(0,t%3?"#b5661a66":"#ffe1987a"),a.addColorStop(.7,t%3?"#c67a2540":"#ffdf9140"),a.addColorStop(1,"#c67a2500"),i.fillStyle=a,i.fillRect(n-r,s-r,r*2,r*2)}}));function Bv(){let i=new xt,e=Ze("crepeM",()=>en({map:Ov(),roughness:.62,side:kt,bumpMap:Vs(),bumpScale:1.5,envMapIntensity:.6}));for(let t=0;t<4;t++){let r=[],a=[],o=[],l=bp-(3-t)*-.03,c=[.05,-.04,.03,0][t];for(let u=0;u<=46;u++)for(let d=0;d<=22;d++){let f=(u/46*2-1)*l+c,_=d/22,v=_*Gu*(1+.025*It(f*11+t*3)-(3-t)*-.012),p=It(f)*v,m=ln(f)*v+Mp;r.push(p,Tp(f,_,t),m),a.push(p*.3+t*.27,m*.3+t*.4)}for(let u=0;u<46;u++)for(let d=0;d<22;d++){let f=u*23+d;o.push(f,f+1,f+22+1,f+1,f+22+2,f+22+1)}let h=new Xt;h.setAttribute("position",new je(r,3)),h.setAttribute("uv",new je(a,2)),h.setIndex(o),h.computeVertexNormals(),i.add(bt(h,e))}return i}var Yi=(i,e=9,t=.045,n=.3,s=.97,r=1,a=.035)=>{let o=[];for(let l=0;l<=e;l++){let c=n+(s-n)*l/e;for(let h of[-.72,0,.72])o.push(ja((l%2?-h:h)*r*(.9+.1*It(l*3)),Nv(1,c+h*.03),a))}return Hu(o,i,t)},Ut=(i,e,t,n,s=0,r=0,a=0,o=1)=>{let l=ja(e,t,n);return Ie(i,l.x,l.y,l.z,s,r,a,o)},Fc=()=>{let i=Ze("ork",()=>en({color:"#24140f",roughness:.7,bumpMap:Vs(),bumpScale:4})),e=.34,t=Ze("orc",()=>new jt(e,e,.075,40)),n=Ze("orr",()=>new hs(e*.82,.018,6,36)),s=$i(Ie(bt(t,i),0,.075,0),Ie(bt(t,i),0,-.075,0),bt(Ze("orw",()=>new jt(e*.92,e*.92,.09,36)),Ze("orwm",()=>en({color:"#fffaf0",roughness:.6}))));s.add(Ie(bt(n,i),0,.115,0,Ji/2));for(let r=0;r<6;r++){let a=r/6*Zi;s.add(Ie(bt(Ze("orb",()=>new Jn(.13,.02,.035)),i),ln(a)*.14,.118,It(a)*.14,0,-a,0))}return s},Uu=()=>{let i=Ze("lotm",()=>en({color:"#b9641c",roughness:.7,bumpMap:Vs(),bumpScale:3})),e=$i(bt(Ze("lotg",()=>new kn(.36,.1,.94,3,.045)),i));for(let t=0;t<9;t++)for(let n of[-1,1])e.add(Ie(bt(Ze("lots",()=>new jt(.05,.05,.1,10)),i),n*.18,0,-.42+t*.105));for(let[t,n]of[[-.24,.2],[0,.24],[.24,.2]])e.add(Ie(bt(Ze("lotl"+n,()=>new kn(n,.03,.1,2,.014)),Ze("lotm2",()=>en({color:"#d98a3a",roughness:.7}))),0,.055,t));return e},Ou=(i=3)=>{let e=new xt,t=no(Fv),n=no(Oc);e.add(bt(Ze("kb"+i,()=>new kn(.3*i,.1,.32,3,.04)),t));for(let s=0;s<i;s++)e.add(Ie(bt(Ze("kbd",()=>new kn(.24,.1,.25,3,.045)),s%2?n:t),(s-(i-1)/2)*.3,.07,0));return e},Fr=()=>bt(Ze("hz",()=>{let i=new Kt(.13,18,14);return i.scale(1,1.15,1),i}),Ze("hzm",()=>Sp("#a8632a",{roughness:.45}))),eo=(i=1)=>{let e=$i(bt(kc("ash",.5,.055),Ze("ashm",()=>en({color:"#fffdf7",roughness:.75,emissive:"#fff6e4",emissiveIntensity:.1,bumpMap:Vs(),bumpScale:4}))));return e.children[0].scale.set(1,.82,1),e.scale.setScalar(i),e},zc=(i,e=34,t=.36)=>Ie(fi(e,vs,Bc(t,n=>.4-n*n*.75),.045),0,0,0,0,0,0,i),Pn=(i,e=.6)=>bt(Ze("sc"+e,()=>{let t=new Kt(e,56,40),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getX(s),a=n.getY(s),o=n.getZ(s),l=Math.atan2(o,r),c=a/e,h=1+.02*It(l*7+c*9)+.018*It(c*24+l*3)+Gc(0,.16-Vu(c+.52))*(.8+.75*It(l*9)+.5*It(l*17+1));n.setXYZ(s,r*h,Gc(a,-e*.72),o*h)}return t.computeVertexNormals(),t}),Ze("scm"+i,()=>en({color:i,roughness:.62,bumpMap:Vs(),bumpScale:6,envMapIntensity:.55,emissive:i,emissiveIntensity:.08}))),Ln={ashta:"#fff8e6",pist:"#b5cf73",straw:"#ff93a5",choc:"#6d3a20",mango:"#ffb833",lemon:"#fff08a"},Bu=(i=1)=>{let e=new xt,t=Ze("whip",()=>en({color:"#fffdf8",roughness:.45,clearcoat:.2,emissive:"#fff",emissiveIntensity:.05}));for(let n=0;n<6;n++){let s=1-n/6.4;e.add(Ie(bt(Ze("sw"+n,()=>new hs(.27*s,.15*(.45+s*.55),14,36)),t),.02*It(n*2),n*.135,.02*ln(n*2),Ji/2+.1*It(n),0,0))}return e.add(Ie(bt(Ze("swt",()=>new ls(.07,.22,14)),t),0,.84,0)),e.scale.setScalar(i),e},pp=()=>Ze("waf",()=>ku(256,(i,e)=>{i.fillStyle="#e2a04a",i.fillRect(0,0,e,e),i.strokeStyle="#a9651d",i.lineWidth=9;for(let t=-4;t<9;t++)for(let n of[1,-1])i.beginPath(),i.moveTo(t*64,n>0?0:e),i.lineTo(t*64+e,n>0?e:0),i.stroke()})),mp=()=>Ze("glass",()=>new mn({color:"#ffffff",transparent:!0,opacity:.26,roughness:.05,clearcoat:1,side:kt,depthWrite:!1,envMapIntensity:1.6})),gp=(i,e,t)=>{let n=$i(bt(Ze("tub"+e,()=>ys([[1e-4,0],[e*.82,0],[e*.84,.03],[e,t],[e*1.045,t+.02],[e*1.045,t+.09],[e*.97,t+.09],[e*.95,t-.05],[1e-4,t-.1]],64)),Ze("tubm",()=>en({color:"#fffdf8",roughness:.45,clearcoat:.3,side:kt}))),Ie(bt(Ze("tubb"+e,()=>new jt(e*.955,e*.905,t*.34,64,1,!0)),Ze("tubg",()=>en({color:"#0b5a24",roughness:.4,clearcoat:.3}))),0,t*.55,0));return i.logo&&n.add(Ie(bt(i.wrap(s=>e*(.84+.16*(s/t))+.02,t*.92,t*.92,t*.52),i.logo),0,0,0)),n};function zv(i){let e=$i(Ie(Ur(1.75),0,0,0),Ie(bt(Ze("pot",()=>ys([[1e-4,0],[.82,0],[.88,.05],[.98,.82],[1.05,.85],[1.06,1],[.95,1],[.9,.8],[1e-4,.78]],64)),Ze("potm",()=>en({color:"#8d5139",roughness:.75,side:kt,bumpMap:Vs(),bumpScale:2}))),0,.06,0));return i.logo&&e.add(Ie(bt(i.wrap(t=>.88+.1*(t/.82)+.01,.74,.74,.42),i.logo),0,.06,0)),e}function Gv(){let i=$i(Ie(bt(kc("flo",.86,.05,.8),Ze("flom",()=>en({color:"#fbf4d6",roughness:1,emissive:"#fff3c8",emissiveIntensity:.18}))),0,0,0,0,0,0));i.children[0].scale.set(1.08,.8,1.02);let e=[],t=1500,n=pi(0,0,0),s=pi(0,0,0),r=pi(0,0,0);for(let o=0;o<t;o++){n.set(vt(-1,1),vt(-.4,1),vt(-1,1)).normalize(),s.set(vt(-1,1),vt(-1,1),vt(-1,1)).cross(n).normalize();let l=vt(.86,.99),c=vt(.5,1.3),h=vt(0,.16),u=null;for(let d=0;d<=7;d++){let f=(d/7-.5)*c;r.copy(n).multiplyScalar(ln(f)).addScaledVector(s,It(f)).multiplyScalar(l+h*to(Vu(d/7-.5)*2,3));let _=[r.x*1.08,r.y*.8,r.z*1.02];u&&e.push(...u,..._),u=_}}let a=new Xt;return a.setAttribute("position",new je(e,3)),i.add(new da(a,new gr({color:"#fffdf0",transparent:!0,opacity:.6,toneMapped:!1}))),i}var kv=i=>{let e={mango:["#ffb41c","#ff9d0a"],pine:["#ffe569","#f2bf2c"],avo:["#eaf09a","#7fa62b"]}[i],t=Ze("wed",()=>{let r=new Kt(.5,26,16),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=a.getY(o),h=a.getZ(o);a.setXYZ(o,l*.46,c*(c>0?.3:.42)+.35*h*h,h*1.5)}return r.computeVertexNormals(),r}),n=bt(t,Ze("wedm"+i,()=>fp({color:e[0],roughness:.4,emissive:e[0],emissiveIntensity:.16}))),s=bt(t,Ze("wedn"+i,()=>fp({color:e[1],roughness:.4,emissive:e[1],emissiveIntensity:.16})));return s.scale.set(.96,1,.99),s.position.y=-.05,$i(n,s)},Uc=(i,e,t,n,s=.22,r=1)=>{let a=new xt;for(let o=0;o<e;o++){let l=$i(Ie(kv(i[o%i.length]),0,n,t,-s,0,0,r));l.rotation.y=o/e*Zi,a.add(l)}return a},_p=(i,e,t,n,s=0)=>{let r=new xt;for(let a=0;a<i;a++){let o=(a+s)/i*Zi;r.add(Ie(qt(n),ln(o)*e,t,It(o)*e,.5*It(o),o,-.55*ln(o)))}return r},zu=(i,e)=>$i(eo(i),zc(i),e&&Ie(qt(.5*i+.12),0,.56*i,0,.15,0,.1)),xp=i=>bt(Ze("bowl"+i,()=>ys([[1e-4,0],[i*.5,0],[i*.56,.06],[i*.86,.4],[i,.78],[i*.96,.8],[i*.8,.42],[i*.5,.12],[1e-4,.1]],72)),Ze("china",()=>Ur(1).material)),vp=(i,e)=>{let t=[];for(let n=0;n<26;n++){let s=n*.9,r=i*(.25+.75*(n%5)/4);t.push(pi(ln(s)*r,e-r*r*.42+.03,It(s)*r))}return Hu(t,"#e08a12",.03)},yp=(i,e,t,n)=>{let s=new xt;for(let r=0;r<i;r++){let a=e*Or(r/i),o=r*2.4;s.add(Ie(eo(n),ln(o)*a,t+(1-a/(e+.2))*.5*n,It(o)*a,0,o,0))}return s},Vv=()=>Ze("map",()=>ku(512,(i,e)=>{i.fillStyle="#eaf3d9",i.fillRect(0,0,e,e),i.fillStyle="#d5e8b4",i.fillRect(20,300,150,180),i.fillRect(330,40,150,110),i.fillStyle="#f6e9cd";for(let t=0;t<46;t++)i.fillRect(vt(0,e),vt(0,e),vt(18,60),vt(18,50));i.lineCap="round";for(let[t,n]of[[40,"#d9cfae"],[32,"#ffffff"]])i.strokeStyle=n,i.lineWidth=t,i.beginPath(),i.moveTo(-20,390),i.bezierCurveTo(160,330,240,300,256,256),i.bezierCurveTo(280,190,420,150,540,160),i.moveTo(256,256),i.lineTo(210,-20),i.moveTo(256,256),i.lineTo(350,540),i.stroke();i.strokeStyle="#ffcf73",i.lineWidth=12,i.beginPath(),i.moveTo(-20,390),i.bezierCurveTo(160,330,240,300,256,256),i.stroke()}));function Hv(){let i=new xt,e=[];for(let t=0;t<=40;t++){let n=t/40,s=n*2.1,r=1.38,a=.72;e.push([s<.95?Gc(1e-4,to(s/.95,.82)*.583):Or(Gc(1e-4,a*a-(s-r)*(s-r))),s])}return i.add(bt(Ze("pinl",()=>ys(e,56)),Ze("pinm",()=>Sp("#f4600c",{roughness:.25,clearcoat:1})))),i.add(Ie(In("orange",.5,.12),0,1.38,.62,Ji/2,0,0),Ie(In("orange",.5,.12),0,1.38,-.62,Ji/2,0,0),Ie(Vt(.62),.03,2.05,0,.7,.5,-.8),Ie(Vt(.5),-.03,2.05,0,.7,-.9,.8)),i}var Wu={crepe:{s:1.02,tilt:.62,y:-.35,base:()=>[Ur(2.05),Ie(Bv(),0,.02,0)],v:{"c-nutella":()=>[Yi(Nr,9,.062),Ut(bt(kc("pool",.42,.05),no(Nr)),0,.52,0,0,0,0).translateY(0),Ut(Bu(.62),0,.52,.24),Ut(Fr(),.42,.72,.1),Ut(Fr(),-.4,.74,.1),Ut(Fr(),.1,.86,.1),Ut(Fr(),-.62,.6,.1)].map((i,e)=>(e===1&&i.scale.set(1.25,.42,1.1),i)),"c-oreo":()=>[Yi(Nr),Yi(Oc,8,.035,.34,.93,-1,.07),Ut(Fc(),-.34,.7,.16,.25,.3,.2),Ut(Fc(),.36,.66,.16,.2,0,-.25),Ut(Fc(),.02,.42,.42,1.15,.2,.3),Ut(Fc(),.06,.86,.14,.3,0,.1),Ie(fi(60,["#24140f","#3a2218","#fff6ea"],()=>{let i=ja(vt(-.7,.7),vt(.25,.95),.06);return[i.x,i.y,i.z]},.04),0,0,0)],"c-lotus":()=>[Yi(Uv,9,.055),Yi(Oc,8,.032,.34,.93,-1,.07),Ut(Uu(),-.3,.68,.16,.15,.5,.12),Ut(Uu(),.32,.66,.16,.15,-.5,-.12),Ut(Uu(),.02,.5,.34,.5,.1,0),Ie(fi(70,["#b9641c","#d98a3a","#9a4f14"],()=>{let i=ja(vt(-.7,.7),vt(.25,.95),.06);return[i.x,i.y,i.z]},.038),0,0,0)],"c-kinder":()=>[Yi(Nr),Yi(Oc,9,.045,.3,.95,-1,.07),Ut(Ou(4),0,.5,.2,.12,.1,.05),Ut(Ou(3),-.3,.8,.17,.2,.5,0),Ut(Ou(3),.34,.78,.17,.2,-.45,0),Ut(Bu(.45),0,.3,.1)],"c-fruit":()=>[Yi(Nr,9,.04),...[-.5,-.3,-.1].map((i,e)=>Ut(di(.36),i,.84-e*.01,.16,.5,0,-.3)),...[.14,.32,.5].map(i=>Ut(Pi(.27),i,.82,.15,.4,0,.3)),Ut(qt(.62),-.12,.52,.3,1.2,.3,.5),Ut(qt(.55),.28,.52,.28,1.1,-.4,-.5),Ut(qt(.46),-.42,.5,.24,1.2,.2,1)],"c-pistachio":()=>[Yi("#8ea93a",9,.05),Ut(eo(.72),0,.62,.24),Ut(eo(.52),-.42,.72,.2),Ut(eo(.52),.42,.72,.2),Ie(fi(150,vs,i=>{let e=ja(vt(-.72,.72),vt(.25,.97),.07);return[e.x,e.y,e.z]},.05),0,0,0),Ut(zc(.72),0,.62,.26),Ut(zc(.52),-.42,.72,.22),Ut(zc(.52),.42,.72,.22)]}},sweets:{s:.92,tilt:.3,y:-1.05,base:()=>[],v:{"s-ghazl":i=>[zv(i),Ie(Gv(),0,1.42,0),Ie(fi(60,vs,()=>{let e=vt(0,Zi),t=.6*Or(vt(0,1));return[ln(e)*t,2.13-t*t*.55,It(e)*t]},.06),0,0,0),Ie(Hu([pi(-.6,1.9,.45),pi(-.2,2.12,.3),pi(.15,2.14,.2),pi(.45,1.92,.5),pi(.6,1.6,.7),pi(.62,1.2,.85)],"#b98a3c",.05),0,0,0),Ie(fi(40,[...vs,"#7a3f4a"],()=>{let e=vt(.2,2.9),t=vt(1.15,1.45);return[ln(e)*t,.2,It(e)*t]},.06),0,0,0)],"s-mou":()=>[Ie(bt(Ze("coupe",()=>ys([[1e-4,0],[.62,0],[.62,.05],[.12,.12],[.1,.42],[.3,.55],[.86,.85],[1.08,1.3],[1.03,1.31],[.82,.92],[1e-4,.62]],64)),mp()),0,0,0),Ie(Pn(Ln.choc),-.42,1.32,.22),Ie(Pn(Ln.choc),.42,1.32,.22),Ie(Pn(Ln.choc),0,1.36,-.4),Ie(Pn(Ln.choc,.56),0,1.82,.02),Ie(bt(kc("cap",.57,.03),no(Nr)),0,1.95,.02).translateY(0),Ie(Bu(.72),0,2.28,0),Ie(Fr(),.3,2.36,.28),Ie(Fr(),-.34,2.3,.22),Ie(bt(Ze("stick",()=>new jt(.07,.07,1.5,16)),Ze("stm",()=>en({map:pp(),roughness:.6}))),.55,2.2,-.3,-.15,0,-.35)].map((i,e)=>(e===5&&i.scale.set(1.04,.72,1.04),i)),"s-fresco":()=>[bt(Ze("fcup",()=>ys([[1e-4,0],[.62,0],[.95,1.6],[1,1.62],[.99,1.66],[.93,1.62],[.6,.05],[1e-4,.05]],64)),mp()),bt(Ze("fin",()=>ys([[1e-4,.06],[.57,.06],[.88,1.55],[1e-4,1.56]],48)),Ze("finm",()=>en({color:"#ff5a3c",roughness:.5,bumpMap:Vs(),bumpScale:9,emissive:"#ff3a24",emissiveIntensity:.15}))),Ie(fi(420,["#ff4a35","#ff7a3a","#ff9a4a","#ffc0a0","#ff3a4a"],()=>{let i=vt(0,Zi),e=Math.acos(vt(0,1)),t=.9*vt(.86,1);return[ln(i)*It(e)*t,1.56+ln(e)*t*.78,It(i)*It(e)*t]},.12),0,0,0),Ie(bt(Ze("frs",()=>new jt(.075,.075,2.1,18)),Ze("frsm",()=>en({color:"#0b5a24",roughness:.4}))),.4,2.1,-.1,0,0,-.25),Ie(In("orange",.46),-.72,2.1,.3,1.3,0,.5)],"s-scoop":()=>[Ie(bt(Ze("cone",()=>{let i=new ls(.6,1.75,48,1,!0);return i.rotateX(Ji),i}),Ze("conem",()=>{let i=pp().clone();return i.repeat.set(3,2),i.needsUpdate=!0,en({map:i,roughness:.7,side:kt})})),0,.72,0),Ie(Pn(Ln.ashta,.74),0,1.86,0),Ie(fi(50,vs,()=>{let i=vt(0,Zi),e=.5*Or(vt(0,1));return[ln(i)*e,1.86+Or(.56-e*e)+0,It(i)*e]},.055),0,0,0)],"s-half":i=>[gp(i,1,1),Ie(Pn(Ln.ashta),-.4,1.28,.3),Ie(Pn(Ln.pist),.42,1.28,.26),Ie(Pn(Ln.straw),.02,1.3,-.4),Ie(Pn(Ln.choc,.56),.02,1.86,.04),Ie(fi(30,vs,Bc(.36,e=>2.42-e*e*.9),.05),0,0,0)],"s-kilo":i=>[gp(i,1.32,1.16),...["ashta","pist","straw","choc","mango"].map((e,t)=>Ie(Pn(Ln[e]),ln(t/5*Zi+.3)*.74,1.42,It(t/5*Zi+.3)*.74)),Ie(Pn(Ln.lemon),0,1.5,0),Ie(Pn(Ln.straw,.56),-.32,2,.2),Ie(Pn(Ln.ashta,.56),.36,2,.16),Ie(Pn(Ln.pist,.56),0,2.02,-.38)]}},ashta:{s:1,tilt:.72,y:-.3,base:()=>[],v:{"a-small":()=>[Ur(1.6),Uc(["mango","pine","avo"],12,.98,.2),_p(3,1.02,.5,.5),Ie(zu(1.15,!0),0,.52,0)],"a-large":()=>[Ur(2.05),Uc(["mango","pine","avo","pine"],20,1.36,.22,.22,1.02),Uc(["pine","mango"],9,.72,.34,.4,.8),...[0,1,2,3].map(i=>Ie(zu(.8,!1),ln(i*Ji/2+.8)*1.12,.55,It(i*Ji/2+.8)*1.12)),_p(4,1.15,.62,.56),Ie(zu(1.05,!0),0,.7,0)],"a-half":()=>[xp(1.35),Ie(yp(6,.74,.72,.82),0,0,0),Ie(vp(.85,1.62),0,0,0),Ie(fi(110,vs,Bc(.85,i=>1.6-i*i*.5),.05),0,0,0)],"a-kilo":()=>[xp(1.75),Ie(yp(13,1.15,.86,.86),0,0,0),Ie(vp(1.15,1.86),0,0,0),Ie(fi(190,vs,Bc(1.15,i=>1.84-i*i*.42),.052),0,0,0),Ie(qt(.55),0,2.02,0,.1,0,.15)],"a-fruit":()=>[Ur(2.05),Uc(["mango","avo"],14,1.38,.22),Ie(Li(.62),-.62,.45,.1,.2,0,.1),Ie(Li(.62),-.5,.62,-.42,.3,.5,.2),...[0,1,2,3].map(i=>Ie(di(.4),.3+i*.22,.42+i*.06,.74-i*.3,.35,0,-.4)),...[0,1,2,3].map(i=>Ie(Pi(.27),-.75+i*.24,.42+i*.03,.88+i%2*.05,.45,0,.2)),Ie(In("orange",.5),.1,.58,-.75,.55,0,.2),Ie(qt(.62),0,.72,.1,.3,.2,.4),Ie(qt(.55),.42,.62,-.1,.4,.2,-.7),Ie(qt(.5),-.12,.62,.5,.9,.2,.8)]}},find:{s:.92,tilt:.5,y:-.8,base:()=>[Ie(bt(Ze("mapb",()=>new kn(3.7,.16,2.7,4,.08)),Ze("mapm",()=>{let i=en({color:"#f3f6e6",roughness:.6}),e=en({map:Vv(),roughness:.6});return[i,i,e,i,i,i]})),0,0,0)],v:{pin:()=>[Ie(Hv(),0,.1,0)]}}};var wp="data:image/webp;base64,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";var{PI:Xs,sin:fn,cos:Qi,min:ti,max:pn,abs:Br,pow:io,sqrt:Xv,exp:Vc}=Math,Hc=Xs*2,Hs=(i,e)=>new ce(i,e),mi=(i,e=0,t=1)=>ti(t,pn(e,i)),Ki=(i,e,t)=>i+(e-i)*t,Ws=(i,e,t)=>(t=mi((t-i)/(e-i)),t*t*(3-2*t)),Wc=i=>1+(1.35+1)*io(i-1,3)+1.35*io(i-1,2),ji={orange:{lo:"#ff7a00",hi:"#ffa51f",sw:"#ffc24a",s:.35,fr:[()=>Ya("orange",.72),()=>Cu("orange",.66),()=>In("orange",.55),()=>Ya("orange",.5),()=>In("orange",.4),()=>In("orange",.44),()=>Vt(.6)],top:()=>In("orange",.56)},cocktail:{lo:"#f0344a",hi:"#ff9a2b",sw:"#ffd05a",s:.75,fr:[()=>qt(.92),()=>Li(.62),()=>Qa(),()=>Pc(),()=>qt(.55),()=>di(.4),()=>In("orange",.4)],top:()=>qt(.62)},chunks:{lo:"#ffb648",hi:"#ff7f5a",sw:"#ffe0a0",s:.5,chunks:!0,fr:[()=>Qa(),()=>qt(.88),()=>Li(.6),()=>Ja(),()=>ei("#ffb51f",.34),()=>Pi(.32),()=>ei("#f5455c",.3)],top:()=>qv()},strawberry:{lo:"#e8203a",hi:"#ff5a6a",sw:"#ff93a0",s:.4,fr:[()=>qt(1.05),()=>qt(.86),()=>qt(.72),()=>qt(.62),()=>qt(.46),()=>qt(.5),()=>Vt(.55)],top:()=>qt(.62)},mango:{lo:"#ff9d0a",hi:"#ffbe2e",sw:"#ffda6b",s:.5,fr:[()=>Lu(),()=>cp(),()=>Lu(),()=>ei("#ffb51f",.4),()=>ei("#ffb51f",.3),()=>ei("#ffb51f",.32),()=>Vt(.6,.28)],top:()=>xs(.5)},avocado:{lo:"#a9c94e",hi:"#cfe082",sw:"#eef0b4",s:.8,fr:[()=>Ja(),()=>Ja(!1),()=>ip(),()=>Ja(),()=>Vt(.5),()=>Lc(),()=>Vt(.6)],top:()=>xs(.5)},pomegranate:{lo:"#a80723",hi:"#d9163a",sw:"#f2546d",s:.3,fr:[()=>Pu(),()=>lp(),()=>Pu(),()=>Ic(8),()=>Ic(5),()=>Ic(6),()=>Vt(.5)],top:()=>xs(.5)},kiwi:{lo:"#6fae17",hi:"#a5d63c",sw:"#d4ec86",s:.5,seeds:1,fr:[()=>Qa(),()=>di(.58),()=>Qa(),()=>di(.46),()=>di(.36),()=>di(.38),()=>Vt(.5)],top:()=>di(.5)},pineapple:{lo:"#ffc50f",hi:"#ffdf52",sw:"#fff0a0",s:.45,fr:[()=>hp(),()=>Li(.62),()=>Li(.56),()=>Li(.46),()=>ei("#ffd43a",.28),()=>ei("#ffd43a",.32),()=>Vt(.7,.16)],top:()=>Li(.5)},guava:{lo:"#ff7d84",hi:"#ffa9a4",sw:"#ffd3c4",s:.6,fr:[()=>Ka(),()=>rp(),()=>Ka(),()=>Ka(),()=>Vt(.5),()=>Ka(),()=>Vt(.6)],top:()=>xs(.5)},banana:{lo:"#ffe9a8",hi:"#fff5d6",sw:"#ffffff",s:.85,fr:[()=>Pc(),()=>Pi(.36),()=>Pc(),()=>Pi(.32),()=>Fu("#fffdf4",.16),()=>Pi(.27),()=>Fu("#fffdf4",.11)],top:()=>Pi(.36)},lemonade:{lo:"#ffe95c",hi:"#fff7ad",sw:"#ffffff",s:.5,fr:[()=>Ya("lemon",.62),()=>Cu("lemon",.56),()=>In("lemon",.5),()=>Ya("lemon",.42),()=>xs(.5),()=>In("lemon",.4),()=>xs(.4)],top:()=>In("lemon",.52)},carrot:{lo:"#ff6a00",hi:"#ff8f2b",sw:"#ffb45e",s:.35,fr:[()=>Du(),()=>Dr(.4),()=>Du(),()=>Dr(.34),()=>Dr(.28),()=>Dr(.32),()=>Vt(.5,.14)],top:()=>Dr(.4)},apple:{lo:"#b7d433",hi:"#dcec78",sw:"#f6fac0",s:.35,fr:[()=>Cc(),()=>Iu(),()=>Cc(!0),()=>Iu(),()=>Vt(.5),()=>Cc(!0),()=>Vt(.5)],top:()=>xs(.5)},jallab:{lo:"#3a0c12",hi:"#6b1c1a",sw:"#93382a",s:.4,fr:[()=>Nc(),()=>Nc(),()=>Nc(),()=>Lc(),()=>Dc(),()=>Nu(),()=>Dc()],fs:1.55,top:()=>Yv()}},qv=()=>{let i=new xt;return[[qt(.62),-.34,.2,.3,.3,0,.7],[di(.4),.42,.3,.12,1.2,0,-.5],[ei("#ffb51f",.34),.1,.16,.52,.4,.6,.2],[Pi(.3),-.02,.42,-.15,1,.4,.3],[ei("#ffd43a",.3),-.55,.08,-.2,.2,.2,.7],[qt(.5),.3,.12,-.45,.9,0,-.6],[ei("#ffb51f",.3),.62,.02,-.1,.5,.9,.3]].forEach(([e,t,n,s,r,a,o])=>{e.position.set(t,n,s),e.rotation.set(r,a,o),i.add(e)}),i},Yv=()=>{let i=new xt;for(let e=0;e<15;e++){let t=e%5===0?Lc():e%4===0?Nu():Dc(),n=e*2.4,s=.13*Xv(e)*1.5;t.position.set(Qi(n)*s,.04,fn(n)*s),t.rotation.set(1.4,n,e),i.add(t)}return i},Zv=[[-1.3,-1.28,.85,1,.15,.5,.25],[1.32,-1.22,.7,1,.55,-.45,-.2],[-1.5,.72,-1.1,.95,.5,.5,-.35],[1.55,1.02,-.9,.92,.7,-.5,.4],[-1.72,-.2,-.1,.82,.9,.4,.6],[1.42,-.02,.75,.85,1,-.3,-.5],[.72,-1.66,1.25,.75,1.2,.8,-1.3]];function Jv(i,{onFirst:e,onWeak:t}={}){let n=new wc({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});n.debug.checkShaderErrors=!1,n.toneMapping=La,n.toneMappingExposure=1,n.setClearColor(0,0);let s=new Is,r=new wn(26,1,.1,60);{let I=new Is;I.background=new qe("#6f756b");let k=(q,te,xe,pe,Ye,at,ke)=>{let ft=new Ct(new $n(xe,pe),new rs({color:new qe(q).multiplyScalar(te),side:kt}));ft.position.set(Ye,at,ke),ft.lookAt(0,0,0),I.add(ft)};k("#fff",9,3,9,-7,2,3.5),k("#fff",5,1.4,8,7,1,3),k("#fff",7,9,5,0,9,1),k("#fff3dd",2.4,14,5,0,-8,0),k("#fff",3,5,3,1,4,9),k("#4d5a48",1,4,9,2.2,0,-9);let W=new Ir(n);s.environment=W.fromScene(I,.025).texture,s.environmentIntensity=.62,W.dispose()}let a=new Mr("#fff8ea",1.75);a.position.set(-4,6,6);let o=new Mr("#fff",.9);o.position.set(5,3,-4),s.add(a,o);let l=new xt,c=new xt,h=new xt;s.add(l),l.add(c),c.add(h);let u={uA:{value:new qe},uB:{value:new qe},uS:{value:new qe},uSw:{value:.4},uLevel:{value:1},uTilt:{value:Hs(0,0)},uT:{value:0},uY:{value:Hs(-1.4,1.2)},uSeed:{value:0}},d=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`,f=I=>{let k=new mn({roughness:.3,clearcoat:.35,clearcoatRoughness:.25,envMapIntensity:.55,side:I?Ai:kt});return k.onBeforeCompile=W=>{Object.assign(W.uniforms,u),W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=position;`+(I?"":`
transformed.z+=.02*sin(position.x*5.+uT*2.6)*cos(position.y*4.+uT*2.1);`).replace("uT","uT")).replace("void main() {",(I?"":`uniform float uT;
`)+"void main() {"),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform vec3 uA,uB,uS;uniform float uSw,uLevel,uT,uSeed;uniform vec2 uTilt,uY;${d}`).replace("#include <color_fragment>",I?`if(vP.y>uLevel+dot(uTilt,vP.xz))discard;
          float h=clamp((vP.y-uY.x)/(uY.y-uY.x),0.,1.);vec3 c=mix(uA,uB,smoothstep(.05,1.,h));
          vec3 q=vec3(vP.x*1.1,vP.y*.75-uT*.03,vP.z*1.1);float w=n3(q*1.7+n3(q*1.3+uT*.05)*2.6);c=mix(c,uS,smoothstep(.45,.85,w)*uSw);
          if(uSeed>.5){vec3 g=vP*vec3(9.,7.,9.);vec3 id=floor(g);float a=h3(id+3.),b=h3(id+9.);float k=length((g-id-vec3(.3+.4*a,.3+.4*b,.5))*vec3(1.,.62,.6));c=mix(c,vec3(.05,.05,.01),(1.-smoothstep(.1,.16,k))*step(.62,h3(id+5.)));}
          float foam=smoothstep(uLevel-.13,uLevel-.01,vP.y-dot(uTilt,vP.xz)+.02*n3(vec3(vP.xz*9.,uT*.2)));c=mix(c,mix(uB,vec3(1.),.42),foam*.75);
          diffuseColor.rgb=c;`:"float d=length(vP.xy);float w=n3(vec3(vP.xy*5.,uT*.12));diffuseColor.rgb=mix(uB,mix(uB,vec3(1.),.5),smoothstep(.35,.8,w)*.65+smoothstep(.8,1.05,d)*.3);").replace("#include <emissivemap_fragment>","float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),1.6);totalEmissiveRadiance+=diffuseColor.rgb*(.22-.12*fr);diffuseColor.rgb*=mix(.95,.66,fr);")},k.customProgramCacheKey=()=>"juice"+I,k},_=f(!0),v=f(!1),p=new mn({color:"#000",roughness:.06,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.1,blending:Dl,blendEquation:Hi,blendSrc:Ar,blendDst:Ar,blendSrcAlpha:Nl,blendDstAlpha:Ar,transparent:!0,depthWrite:!1}),m=(I=.5)=>new Kn({transparent:!0,depthWrite:!1,side:kt,uniforms:{a:{value:I}},vertexShader:"varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform float a;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.4);gl_FragColor=vec4(vec3(1.),.05+f*a);}"}),x=2.9,w=-x/2,M=.76,A=1.1,T=I=>Ki(M,A,(I-w)/x),g=new xt,b=I=>new Fs(I.map(k=>Hs(...k)),72),L=b([[1e-4,w],[M-.05,w],[M,w+.05],[A,-w-.04]]);g.add(Object.assign(new Ct(L,m(.6)),{renderOrder:5}),Object.assign(new Ct(L,p),{renderOrder:6}));let R=new Ct(new hs(A+.02,.04,12,90),new mn({color:"#fff",transparent:!0,opacity:.55,roughness:.08,clearcoat:1}));R.rotation.x=Xs/2,R.position.y=-w-.03,R.renderOrder=7,g.add(R);let F=.045,z=.98,U=b([[1e-4,w+.06],[M-F-.04,w+.06],[M-F,w+.11],[A-F,-w]]),G=new Ct(U,_);g.add(G);let H=new Ct(new Ps(1,64,0,Hc),v);{let I=new Aa(1e-4,1,64,8);H.geometry=I}H.rotation.x=-Xs/2,g.add(H);let j=[];{let I=new kn(.46,.46,.46,4,.09),k=new mn({color:"#f4fbff",roughness:.1,transparent:!0,opacity:.5,clearcoat:1,envMapIntensity:1.3});for(let W=0;W<4;W++){let q=new Ct(I,k);q.userData={x:[-.42,.3,.02,-.1][W],z:[.3,.42,-.35,-.72][W],a:W*1.3},q.renderOrder=3,j.push(q),g.add(q)}}let X=(()=>{let I=document.createElement("canvas");I.width=64,I.height=256;let k=I.getContext("2d");k.fillStyle="#fff",k.fillRect(0,0,64,256),k.fillStyle="#0b5a24";for(let q=-2;q<6;q++)k.beginPath(),k.moveTo(0,q*64),k.lineTo(64,q*64+64),k.lineTo(64,q*64+96),k.lineTo(0,q*64+32),k.fill();let W=new os(I);return W.wrapS=W.wrapT=ss,W.repeat.set(1,3),W.colorSpace=hn,W})(),se=new Ct(new jt(.072,.072,2.2,20),new mn({map:X,roughness:.5}));se.position.set(.36,1,-.28),se.rotation.set(-.1,0,-.24),g.add(se);let J=new Ca,ie=J.load(wp,()=>{ie.ready=!0,ot=!0});ie.colorSpace=hn,ie.anisotropy=8;let Se=(I,k,W,q)=>{let te=new $n(k,W,28,6),xe=te.attributes.position;for(let pe=0;pe<xe.count;pe++){let Ye=xe.getY(pe)+q,at=I(Ye)+.012,ke=xe.getX(pe)/at;xe.setXYZ(pe,fn(ke)*at,Ye,Qi(ke)*at)}return te.computeVertexNormals(),te},Fe=new mn({map:ie,transparent:!0,alphaTest:.4,roughness:.35,clearcoat:.5}),nt=new Ct(Se(T,1.12,1.12,-.2),Fe);nt.renderOrder=8,g.add(nt);{let k=new Kt(1,10,8),W=new mn({color:"#fff",transparent:!0,opacity:.34,roughness:.02,clearcoat:1,envMapIntensity:1.6,depthWrite:!1}),q=new On(k,W,120),te=new Wt,xe=3,pe=()=>(xe=xe*48271%2147483647)/2147483647;for(let Ye=0;Ye<120;Ye++){let at,ke;do at=pe()*Hc,ke=w+.15+pe()*2.45;while(Math.hypot(Math.atan2(fn(at),Qi(at))*.95,ke+.2)<.64);let ft=.012+io(pe(),3)*.03,Nt=T(ke)+.004;te.position.set(fn(at)*Nt,ke,Qi(at)*Nt),te.lookAt(fn(at)*9,ke,Qi(at)*9),te.scale.set(ft,ft*(1+pe()*.7),ft*.55),te.updateMatrix(),q.setMatrixAt(Ye,te.matrix)}q.renderOrder=7,g.add(q)}h.add(g);let K=new xt;{let I=[[1e-4,-1.62],[.6,-1.62],[.68,-1.54],[.68,-.95],[.655,-.9],[.655,.28],[.68,.34],[.68,.5],[.6,.82],[.36,1.14],[.26,1.3],[.26,1.42]],k=b(I);K.add(Object.assign(new Ct(k,m(.55)),{renderOrder:5}),Object.assign(new Ct(k,p),{renderOrder:6}),new Ct(b(I.map(([pe,Ye])=>[pn(1e-4,pe-.035),Ye<-1.5?Ye+.035:ti(Ye,1.32)])),_));let W=new Ct(new jt(.31,.32,.3,40),new mn({color:"#0b5a24",roughness:.35,clearcoat:.5}));W.position.y=1.53;let q=new On(new Jn(.03,.26,.03),W.material,30),te=new Wt;for(let pe=0;pe<30;pe++){let Ye=pe/30*Hc;te.position.set(fn(Ye)*.318,1.53,Qi(Ye)*.318),te.rotation.y=Ye,te.updateMatrix(),q.setMatrixAt(pe,te.matrix)}let xe=new Ct(Se(()=>.66,1,1,-.31),Fe);xe.renderOrder=8,K.add(W,q,xe),K.visible=!1}h.add(K);let Ee=(()=>{let I=document.createElement("canvas");I.width=I.height=128;let k=I.getContext("2d"),W=k.createRadialGradient(64,64,0,64,64,64);return W.addColorStop(0,"#ffffff9c"),W.addColorStop(.45,"#ffffff4c"),W.addColorStop(1,"#ffffff00"),k.fillStyle=W,k.fillRect(0,0,128,128),new os(I)})(),Le=new Ct(new $n(4.6,1.15),new rs({map:Ee,transparent:!0,depthWrite:!1,toneMapped:!1}));Le.position.set(0,-1.78,-.4),Le.renderOrder=-1,l.add(Le);let Xe=new xt;{let I=["#f03a4e","#ffb31c","#8ac52c","#fff0c0","#ffd43a","#f7f3cf"],k=new kn(.33,.33,.33,3,.07),W=new Wt,q=11,te=()=>(q=q*48271%2147483647)/2147483647;I.forEach((xe,pe)=>{let at=new On(k,new mn({color:xe,roughness:.25,clearcoat:.6,emissive:xe,emissiveIntensity:.1}),13);for(let ke=0;ke<13;ke++){let ft=ke*6+pe,Nt=Math.floor(ft/13),tn=ft%13/13*Hc+Nt*.24+te()*.12,Rn=w+.3+Nt*.39+(te()-.5)*.09,Xn=T(Rn)-.315;W.position.set(fn(tn)*Xn,Rn,Qi(tn)*Xn),W.rotation.set(te()*3,tn,te()*3),W.scale.setScalar(.85+te()*.4),W.updateMatrix(),at.setMatrixAt(ke,W.matrix)}Xe.add(at)}),Xe.visible=!1,g.add(Xe)}let me=null,Oe=[],ot=!0,We=!0,lt=0,yt=0,ne=0,ge=0,he=0,Ue=0,ve=Hs(0,0),it=Hs(0,0),Ge=Hs(0,0),tt=Hs(0,0),rt=1,St=1,D=0,Ot=0,ct=0,Et=1,ye=3.82,ut=!1,Ce=null,Je=0,E=1,y={x:0,y:0},O={p:0,y:0,win:null},re=null,ee="juice",fe=1,_e=0,$=0,Q=!1,de=0,Ne=0,C=!1,Z=2,oe=0,le=null,be=0,Te=!0,$e="",ae=.016,ht=0,ze=null,we=!1,dt=0,Yt=0,_n=0;try{let I=+localStorage.getItem("saha-sharp");Z=I>=1&&I<=2?I:(navigator.deviceMemory||8)<=4?1.5:2}catch{}let Wn={},gi=new xt;g.add(gi);let Xu=I=>ji[I];function Ss(I,k=99){let W=ji[I],q=Wn[I]||(Wn[I]={g:new xt,top:null,id:I,a:0,dir:1,out:0,n:0});for(;q.n<W.fr.length&&k>0;k--){let te=q.n++,xe=W.fr[te](),pe=new xt,Ye=Zv[te],at=(so[I]||{})[te];pe.add(xe),pe.userData={s:Ye,i:te,k:Ye[3]*(W.fs||1),ph:te*1.7},xe.rotation.x+=Ye[4],xe.rotation.y+=Ye[5],xe.rotation.z+=Ye[6],at&&xe.rotation.set(...at),pe.scale.setScalar(1e-4),q.g.add(pe)}return!q.top&&k>0&&(q.top=W.top()),q}let so={orange:{1:[.95,0,-.25],2:[1.15,.3,.3],4:[1.2,0,.6],5:[1.25,0,-.5]},cocktail:{1:[1.15,0,-.2],2:[.1,.4,.2],5:[1.2,0,.3],6:[1.2,0,-.4],3:[.2,0,.9]},chunks:{0:[-.1,.3,.2],2:[1.15,0,.3],3:[0,-.35,-.35],5:[1.15,0,.3]},avocado:{0:[-.1,.3,.25],1:[-.1,-.35,-.3],3:[0,-.4,.35],2:[0,0,-.5]},pomegranate:{0:[-.1,.3,.2],2:[0,.4,-.3]},kiwi:{0:[-.1,.3,0],1:[1.15,0,-.25],2:[0,.4,0],3:[1.2,0,-.4],4:[1.1,0,.4],5:[1.2,0,-.3]},guava:{0:[-.1,.3,0],2:[0,.4,0],3:[0,-.45,0],5:[0,-.3,0]},banana:{0:[.2,.1,.5],1:[1.15,0,-.3],2:[.2,0,-.9],3:[1.1,0,-.4],5:[1.2,0,-.3]},lemonade:{1:[.95,0,-.25],2:[1.15,0,.3],5:[1.2,0,-.4],0:[0,0,.7],3:[0,0,-.6]},carrot:{0:[.1,0,.55],1:[1.15,0,-.3],2:[0,0,1.05],3:[1.15,0,-.3],4:[1.2,0,.4],5:[1.2,0,-.4]},apple:{0:[.25,0,.15],1:[0,-.35,-.2],3:[0,-.4,.3],2:[.2,0,-.2]},pineapple:{0:[.12,0,.3],1:[1.15,0,-.2],2:[1.15,0,.2],3:[1.2,0,-.4]},mango:{0:[0,0,.25],1:[.75,0,-.2],2:[0,0,-.5]},strawberry:{0:[.2,0,.35],1:[.2,0,-.35],2:[.2,0,-.6],3:[.3,0,.5]},jallab:{0:[.2,0,.5],1:[.2,0,-.6],2:[0,0,-.4],3:[.1,0,.5]}},_i=I=>{let k=ji[I];u.uA.value.set(k.lo),u.uB.value.set(k.hi),u.uS.value.set(k.sw),u.uSw.value=k.s,u.uSeed.value=k.seeds?1:0,Le.material.color.set(k.lo).multiplyScalar(.22)};function Ms(I,k){gi.clear();let W=I.top;gi.add(W);let q=["avocado","mango","pomegranate","guava","apple"].includes(k);k==="chunks"?W.position.set(0,z+.1,0):k==="jallab"?W.position.set(-.1,z+.06,.2):q?W.position.set(-.3,z+.12,.35):(W.position.set(-.86,1.52,.28),W.rotation.set(1.32,0,k==="strawberry"||k==="cocktail"?0:.5),(k==="strawberry"||k==="cocktail")&&W.rotation.set(.1,0,.45))}function zr(I){I.inn||(I.inn=!0,I.g.children.forEach(k=>k.visible=!0),l.add(I.g),I.id===me&&(!Ce||Ce.done)&&Ms(I,I.id))}function Gr(I,k=1,W=!1){if(me===I)return;(!me||W||ut||Q)&&(Ss(I).ok=!0);let te=Wn[I]||Ss(I,0);for(let xe of Oe)xe!==te&&!xe.out&&(xe.out=1e-4);if(te.a=W||ut?9:0,te.out=0,te.dir=k,Oe.includes(te)||(Oe.push(te),te.inn=!1),te.ok&&zr(te),!me||W||ut)Ce=null,_i(I),Ms(te,I),Xe.visible=!!ji[I].chunks,G.scale.set(ji[I].chunks?.8:1,1,ji[I].chunks?.8:1),me&&(Oe.filter(xe=>xe!==te).forEach(xe=>l.remove(xe.g)),Oe=[te]);else if(Ce&&!Ce.done)Ce.id=I,Ce.s=te;else{let xe=0;if(Ce){let pe=.03+Ws(.42,1,Ce.t)*.97;for(;xe<.42&&1-Ws(0,.42,xe)*.97>pe;)xe+=.01}Ce={id:I,s:te,t:xe,done:!1},he+=k*7.2,tt.x+=k*2.6}me=I,ot=!0,Re()}function qs(I,k){St=I;let W=k?1:0;W!==Ot&&(Ot=W,he+=5),tt.y+=1.1,ut&&(rt=St,D=Ot),ot=!0,Re()}function bs(){if(!ot)return;if(!le&&(!de||Te)){let Rt=i.clientWidth,Tn=i.clientHeight;if(!Rt||!Tn)return;de=Rt,Ne=Tn,Te=!1}let I=de,k=Ne,W=[I,k,Z,Je,Et,le].join();if(W===$e)return;$e=W;let q=ti(devicePixelRatio||1,Z),te=le||[0,0,I,k];i.style.cssText=le?`inset:auto;left:${te[0]}px;top:${te[1]}px;width:${te[2]}px;height:${te[3]}px`:"",n.setPixelRatio(q),n.setSize(te[2],te[3],!1),r.aspect=I/k,le?r.setViewOffset(I,k,...te):r.clearViewOffset();let xe=Je||k,pe=Math.tan(r.fov*Xs/360),Ye=I<760||I/(xe+61)<1,at=Ye?ye:6.2,ke=Ye?4.35:4.7,ft=xe<520?112:148,Nt=xe<520?14:24,tn=pn(.3,(xe-ft-Nt)/xe),Rn=pn(at/2/(pe*I/xe),ke/2/pe/(Ye?tn:.86)),Xn=Rn*k/xe,xi=2*pe*Rn;r.position.set(0,1.15,Xn),r.lookAt(0,.05,0),r.updateProjectionMatrix(),E=2*pe*Xn/k;let Zt=(k-xe)/2*E;y.y=Zt+(Ye?xi*(.5-(ft+(xe-ft-Nt)/2)/xe)-.18:0),y.x=Ye?0:Et*ti(xi*I/xe*.16,2.1)}function ro(I){let k=O.win;be=O.p>=1&&k&&k.fix&&!Q?be+I:0;let q=null;if(be>.3){let te=k.w<de*.8,xe=te?pn(0,Math.floor(k.x-k.w*.68)):0,pe=te?0:pn(0,Math.floor(k.y-k.h/2-26));q=[xe,pe,(te?ti(de,Math.ceil(k.x+k.w*.68)):de)-xe,(te?Ne:ti(Ne,Math.ceil(k.y+k.h*.82)))-pe]}String(q)!==String(le)&&(le=q,ot=!0)}function Ts(I){let k=Ws(0,1,O.p),W=O.win||{x:de/2,y:Ne/2,w:de,h:Ne};return re={x:(W.x-de/2)*E,y:(Ne/2-W.y)*E+.05,s:ti(W.h*E/4.1,W.w*E/4.1)},l.position.set(Ki(y.x,re.x,k),Ki(y.y+O.y*E,re.y,k)+_e*.5*Ki(1,re.s,k),0),Ki(1,re.s,k)}let xn={},kr={logo:Fe,wrap:Se};function Vr(I){if(xn[I])return xn[I];let k=Wu[I],W=new xt,q=new xt,te=new Ct(new $n(5,3.4),new rs({map:Ee,color:"#2a1c08",transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}));return te.rotation.x=-Xs/2,te.position.y=-.12,te.renderOrder=-1,k.base(kr).forEach(xe=>q.add(xe)),W.add(q,te),W.visible=!1,s.add(W),xn[I]={F0:k,root:W,turn:q,sets:{},live:[],v:0,yaw:0,yv:0,id:null}}function ao(I,k){if(k=I.F0.v[k]?k:Object.keys(I.F0.v)[0],I.sets[k])return I.sets[k];let W=new xt;return I.F0.v[k](kr).forEach(q=>{let te=new xt;te.position.copy(q.position),te.userData.p=q.position.clone(),q.position.set(0,0,0),te.add(q),W.add(te)}),I.sets[k]={id:k,g:W,a:0,out:0}}function oo(I,k){let W=ee;if(I!=="juice"){let q=Vr(I),te=ao(q,k);q.id!==te.id&&(q.live.forEach(xe=>{xe!==te&&!xe.out&&(xe.out=1e-4)}),te.out=0,te.a=ut?9:W===I?0:-.12,q.live.includes(te)||q.live.push(te),q.turn.add(te.g),q.id=te.id,W===I&&(q.yv+=3.4),ut&&(q.live=q.live.filter(xe=>xe===te||(q.turn.remove(xe.g),!1))))}ee=I,ut&&(fe=I==="juice"?1:0,Object.keys(xn).forEach(q=>xn[q].v=q===I?1:0)),ot=!0,Re()}let lo=(I,k)=>k?Wc(I):Ws(0,1,I);function co(I,k){for(let W in xn){let q=xn[W],te=ee===W;if(q.v=mi(q.v+(te?I/.6:-I/.32)),q.root.visible=q.v>.001,!q.root.visible)continue;let xe=pn(.001,lo(q.v,te)),pe=k*q.F0.s*xe,Ye=ut?W==="find"?-.3:0:fn(ne*.7)*.55;W==="ashta"?(q.yv-=q.yv*2.2*I,q.yaw+=(q.yv+(ut?0:.38))*I):(q.yv+=(-(q.yaw-Ye)*14-q.yv*4)*I,q.yaw+=q.yv*I),q.root.position.set(re.x,re.y+(q.F0.y+(ut?0:fn(ne*1.3)*.06)+_e*.5)*k-(1-q.v)*(te?-1.6:1.3)*k,0),q.root.scale.setScalar(pe),q.root.rotation.set(q.F0.tilt+ve.y*.06,0,ut?0:fn(ne*.9)*.03),q.turn.rotation.y=q.yaw+(1-q.v)*3;for(let at=q.live.length-1;at>=0;at--){let ke=q.live[at];if(ke.a+=I,ke.out&&(ke.out+=I,ke.out>.26)){q.turn.remove(ke.g),q.live.splice(at,1),ke.out=0;continue}let ft=ke.g.children.length;ke.g.children.forEach((Nt,tn)=>{let Rn=mi((ke.a-(ke.id==="pin"?.3:.12)-tn*ti(.07,.4/ft))/.5),Xn=ke.a>3?1:Wc(Rn),xi=ke.out?ke.out/.26:0,Zt=Nt.userData.p;Nt.position.set(Zt.x*(1+xi*.5),Zt.y+(1-Xn)*1.5+xi*1.1+(ke.id==="pin"&&!ut?Br(fn(ne*2.1))*.28:0),Zt.z*(1+xi*.5)),Nt.scale.setScalar(pn(.001,ti(1,Rn*1.6)*(1-xi))),Nt.rotation.y=(1-Xn)*1.6+xi*2})}}}function S(I){ne+=I,u.uT.value=ne;let k=1-Vc(-I*7);ve.lerp(it,1-Vc(-I*4)),rt=Ki(rt,St,k),D=Ki(D,Ot,1-Vc(-I*9)),he+=(-ge*26-he*5.6)*I,ge+=he*I;let W=ge+Ue*1.9;tt.x+=(-Ge.x*70-tt.x*3.2)*I+0,tt.y+=(-Ge.y*70-tt.y*3.2)*I,Ge.x+=tt.x*I,Ge.y+=tt.y*I,ct=Ki(ct,0,1-Vc(-I*6));let q=1;if(Ce){Ce.t+=I/.95;let Zt=Ce.t;if(q=Zt<.42?1-Ws(0,.42,Zt)*.97:.03+Ws(.42,1,Zt)*.97,Zt>=.42&&!Ce.done){Ce.done=!0;let Rt=ji[Ce.id];_i(Ce.id),Ce.s.ok?Ms(Ce.s,Ce.id):gi.clear(),Xe.visible=!!Rt.chunks,G.scale.set(Rt.chunks?.8:1,1,Rt.chunks?.8:1)}Zt>=1&&(Ce=null)}let te=D>.5,xe=1-io(1-Br(D*2-1),2)*.9;g.visible=!te,K.visible=te;let pe=Ki(w+.08,te?1.34:z,q);u.uLevel.value=pe,u.uY.value.set(te?-1.6:w,te?1.3:1.1);let Ye=Qi(W),at=fn(W),ke=mi(Ge.x*.55,-.28,.28),ft=mi(Ge.y*.3,-.2,.2);u.uTilt.value.set(ke*Ye-ft*at,ke*at+ft*Ye);let Nt=G.scale.x;H.position.y=pe;let tn=(T(pe)-F)*Nt;H.scale.set(tn,tn,1),H.rotation.set(-Xs/2-u.uTilt.value.y,u.uTilt.value.x*-1,0,"XYZ"),H.rotation.set(-Xs/2-Math.atan(u.uTilt.value.y),Math.atan(-u.uTilt.value.x),0),j.forEach((Zt,Rt)=>{let Tn=Zt.userData,Ys=ji[me]?.chunks||me==="banana"&&Rt>1;Zt.visible=q>.35&&!Ys;let ho=ti(1,(q-.35)/.4);Zt.scale.setScalar(pn(.001,ho)),Zt.position.set(Tn.x*(tn/.98),pe-.04+fn(ne*1.5+Rt*2)*.022+Tn.x*u.uTilt.value.x+Tn.z*u.uTilt.value.y,Tn.z*(tn/.98)),Zt.rotation.set(Tn.a+fn(ne*.8+Rt)*.08,Tn.a*2+ne*.05,Tn.a*.7+Ge.x*.3)});let Rn=Ce?Ce.done?Wc(mi((Ce.t-.55)/.45)):1-Ws(0,.25,Ce.t):1;gi.scale.setScalar(pn(.001,Rn)),gi.position.y=(1-Rn)*.6,c.position.y=ut?0:fn(ne*1.15)*.035;let Xn=-1.62;h.scale.setScalar(rt*pn(.05,xe)),h.position.y=Xn+1.45*rt*(te?1.1:1),h.rotation.set(.02+ve.y*.06,W+ve.x*.22,Ge.x*-.05-Ue*.1),$+=(-_e*160-$*9)*I,_e+=$*I,_e<0&&$<0&&(_e=0,$*=-.3);let xi=Ts(I);fe=mi(fe+(ee==="juice"?I/.55:-I/.32)),l.visible=fe>.001,l.rotation.set(0,ve.x*.1+(1-fe)*2.4,0),l.scale.setScalar(pn(.001,xi*lo(fe,ee==="juice"))),Q||co(I,re.s),Le.scale.setScalar(rt),Le.material.opacity=.9;for(let Zt=Oe.length-1;Zt>=0;Zt--){let Rt=Oe[Zt];if(!Rt.inn){if(Rt.out){Rt.out=0,Oe.splice(Zt,1);continue}if(!Rt.ok)continue;Rt.a=0,zr(Rt)}if(Rt.a+=I,Rt.out&&(Rt.out+=I,Rt.out>.5)){l.remove(Rt.g),Rt.inn=!1,Oe.splice(Zt,1),Rt.out=0;continue}Rt.g.children.forEach(Tn=>{let{s:Ys,i:ho,k:Ap,ph:uo}=Tn.userData,qu=mi((Rt.a-.28-ho*.055)/.72),Hr=Rt.a>5?1:qu<=0?0:Wc(qu),Wr=Rt.out?io(Rt.out/.5,1.7):0,fo=ut?0:1,Xc=1+Ys[2]*.25;Tn.position.set(Ys[0]*(1+Wr*.6)+(1-Hr)*Rt.dir*-2.6+ve.x*.16*Xc-Ue*.55*Xc+Wr*-(Oe[Oe.length-1].dir||1)*-1.6,Ys[1]+(1-Hr)*(2.6-ho*.5)+fn(ne*.95+uo)*.07*fo-Wr*2.4+ct*Xc*.5,Ys[2]),Tn.scale.setScalar(pn(1e-4,Ap*ti(1,Hr*1.05)*(1-Wr*.75))),Tn.rotation.set(fn(ne*.6+uo)*.1*fo+(1-Hr)*2.4,fn(ne*.5+uo*2)*.2*fo+Ue*.7,Qi(ne*.55+uo)*.08*fo+(1-Hr)*3*Rt.dir+Wr*2)})}}function N(){return!ut||Ce||Br(he)+Br(ge)>.002||Br(rt-St)>.002||Br(D-Ot)>.002}function Y(I){if(lt=0,!We)return;let k=(I-(yt||I))/1e3,W=ti(.05,k);if(yt=I,ro(W),bs(),S(W),n.render(s,r),ot=!1,C||(C=!0,e&&e(),Bt()),oe++,k>0&&k<1.5&&!we&&(_n=k>.085?_n+1:pn(0,_n-2),_n>24)){we=!0,t&&t();return}k>0&&k<.25&&I-Yt>60&&V(k),(N()||ot)&&(lt=requestAnimationFrame(Y))}function V(I){if(ae=ae*.95+I*.05,++ht<50||we)return;let k=()=>{try{localStorage.setItem("saha-sharp",Z)}catch{}};if(ae>.0235){if(ze&&ae>ze.avg*.9){if(ae>.06){we=!0,t&&t();return}Z=ze.cap,ze=null,we=!0}else if(Z>1)ze={cap:Z,avg:ae},Z=pn(1,Z-.35),k();else if(ae>.06){we=!0,t&&t();return}ot=!0,ht=0}else ze&&(ze=null,k())}let B=[],ue=null,Be=0,Me=20,Pe=new Set,Ve=new xt;Ve.scale.setScalar(1e-4),s.add(Ve);let Ke=(I,k)=>I==="juice"?!!(Wn[k]&&Wn[k].ok):!!(xn[I]&&xn[I].sets[k]&&xn[I].sets[k].ok);function*pt(I,k){for(let W of I){let q=new Set;W.traverse(te=>te.material&&[te.material].flat().forEach(xe=>[xe.map,xe.bumpMap].forEach(pe=>pe&&!Pe.has(pe)&&q.add(pe))));for(let te of q)Pe.add(te),n.initTexture(te),yield}for(let W of I){let q=!1;for(n.compileAsync(W,r,s).then(()=>q=!0,()=>q=!0);!q;)yield 1}for(let W of I){if(W.parent)continue;Ve.position.copy(O.p>.5&&re?He.set(re.x,re.y,0):l.position),Ve.add(W);let q=W.children.length?[...W.children]:[W];for(let te of q){if(W.parent!==Ve)break;q.forEach(xe=>xe.visible=xe===te),ot=!0,Re(),yield 1}q.forEach(te=>te.visible=!0),W.parent===Ve&&Ve.remove(W)}k.ok=!0}let He=new P;function*mt(I,k){if(I==="juice"){for(;!(Wn[k]&&Wn[k].top);)Ss(k,1),yield;let W=Wn[k];yield*pt([W.g,W.top],W)}else{let W=Vr(I);yield;let q=ao(W,k);yield,W.warm||(W.warm=1,yield*pt([W.turn],{})),yield*pt([q.g],q)}}function Bt(){if(clearTimeout(Be),Be=0,!We||Q||!C)return;let I=performance.now();if(Me<7||I-dt>140&&!Ce)for(Yt=I;performance.now()-I<6;){if(!ue){for(;B.length&&Ke(...B[0]);)B.shift();if(!B.length)return;let[q,te,xe]=B.shift();ue={k:q,id:te,g:xe||mt(q,te)}}let k=performance.now(),W=ue.g.next();if(Me=pn(Me*.93,performance.now()-k),W.done)ue=null;else if(W.value)break}Be=setTimeout(Bt,24)}let Dt=!1,Pt=()=>{Dt=!0,ot=!0,Re()};function cn(){S(0),bs(),n.compileAsync(s,r).then(Pt,Pt)}function Re(){Dt&&We&&!lt&&(yt=0,lt=requestAnimationFrame(Y))}return new ResizeObserver(()=>{le||(Te=ot=!0,Re())}).observe(i),{flavor:Gr,size:qs,wake:Re,start:cn,view(I){let k=I.y-O.y;O=I,k&&(dt=performance.now()),ct=mi(ct+k*.0035,-1,1);let W=xn[ee];ut||(W?W.yv=mi(W.yv+k*.01,-4,4):I.p>.02&&(he=mi(he+k*.012,-4.5,4.5))),Re()},hero(I){I!==Je&&(Je=I,ot=!0,Re())},show:oo,hop(){ut||($=7,tt.y+=2,xn[ee]?xn[ee].yv+=5:he+=8,Re())},has:Ke,want(I,k){if(k){let[W,q]=I[0];if(ue&&(ue.k!==W||ue.id!==q)&&(B=B.filter(te=>te[0]!==ue.k||te[1]!==ue.id),B.unshift([ue.k,ue.id,ue.g]),ue=null),!ue){let te=B.findIndex(xe=>xe[0]===W&&xe[1]===q);B.unshift(te<0?[W,q]:B.splice(te,1)[0])}}else{let W=new Map(B.map(q=>[q[0]+q[1],q]));B=I.map(q=>W.get(q[0]+q[1])||q)}Be||Bt()},refit(){le=null,be=0,Te=ot=!0,Re()},drag(I){tt.x+=(I-Ue)*7,Ue=I,Re()},look(I,k){it.set(I,k),Re()},side(I){Et=I,ot=!0,Re()},calm(I){ut=I,ot=!0,Re()},active(I){We!==I&&(We=I,I&&(Re(),Bt()))},stats:()=>({calls:n.info.render.calls,tris:n.info.render.triangles,dpr:n.getPixelRatio(),frames:oe,programs:n.info.programs.length,size:i.width+"x"+i.height,left:B.length+(ue?1:0),kind:ee,id:ee==="juice"?me:xn[ee].id}),async still(I,k,W,q={}){for(;!ie.ready;)await new Promise(te=>setTimeout(te,30));return We=!1,Q=!0,Je=0,O={p:0,y:0,win:null},ut=!0,Z=1,me=null,ye=4.9,Oe.forEach(te=>l.remove(te.g)),Oe=[],i.style.width=k+"px",i.style.height=W+"px",n.setPixelRatio(1),rt=St=q.size||1,D=Ot=q.bottle?1:0,Gr(I,1,!0),de=k,Ne=W,le=null,Te=!1,$e="",ot=!0,bs(),i.style.width=k+"px",i.style.height=W+"px",S(.016),q.only&&(Le.visible=q.only==="cup",Oe[0].g.visible=q.only!=="cup",h.visible=q.only==="cup"),n.render(s,r),i.toDataURL("image/webp",q.q||.9)},async plate(I,k,W,q){for(;!ie.ready;)await new Promise(te=>setTimeout(te,30));We=!1,ut=!0,Z=1,Je=0,n.setPixelRatio(1),i.style.width=W+"px",i.style.height=q+"px",de=W,Ne=q,le=null,Te=!1,$e="",O={p:1,y:0,win:{x:W/2,y:q/2,w:W,h:q}},oo(I,k),ot=!0,bs(),i.style.width=W+"px",i.style.height=q+"px";for(let te=0;te<3;te++)S(.016);return n.render(s,r),i.toDataURL("image/png")},icon(I,k,W=160){let te=Ss(I).g.children[k].children[0],xe=new Is,pe=new xt;xe.environment=s.environment;let Ye=a.clone();xe.add(Ye,pe);let at=te.parent;pe.add(te);let ke=new Un().setFromObject(pe),ft=ke.getCenter(new P),Nt=ke.getSize(new P),tn=pn(Nt.x,Nt.y)*.53;pe.position.sub(ft);let Rn=new ps(-tn,tn,tn,-tn,.1,20);Rn.position.set(0,0,8),We=!1,n.setPixelRatio(1),n.setSize(W,W,!1),n.render(xe,Rn);let Xn=i.toDataURL("image/webp",.9);return at.add(te),Xn},async cupIcon(I,k=160){await this.still(I,300,520),Le.visible=!1,Oe[0].g.visible=!1;let W=j.map(ke=>ke.visible),q=new Un().setFromObject(g),te=q.getCenter(new P),xe=q.getSize(new P),pe=pn(xe.x,xe.y)*.52,Ye=new ps(-pe,pe,pe,-pe,.1,40);Ye.position.set(te.x,te.y,14),n.setSize(k,k,!1),n.render(s,Ye);let at=i.toDataURL("image/webp",.9);return Le.visible=Oe[0].g.visible=!0,at}}}window.JuiceStage={create:Jv,ids:Object.keys(ji),food:Object.fromEntries(Object.entries(Wu).map(([i,e])=>[i,Object.keys(e.v)]))};})();
