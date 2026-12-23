/* three.js 0.180, MIT, threejs.org/license */
(()=>{var Wf=0,Vh=1,Xf=2;var Gh=1,gc=2,Ai=3,Vi=0,Fn=1,Ri=2,Xi=0,Ls=1,Wh=2,Xh=3,qh=4,qf=5,cs=100,Yf=101,Zf=102,$f=103,Kf=104,Jf=200,jf=201,Qf=202,td=203,Ha=204,Va=205,ed=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,cd=213,ld=214,xc=0,vc=1,_c=2,Ds=3,yc=4,Mc=5,bc=6,Sc=7,Ec=0,hd=1,ud=2,yi=0,fd=1,dd=2,pd=3,md=4,gd=5,xd=6,wc=7,Ah="attached",vd="detached",Yh=300,Ws=301,Xs=302,Tc=303,Ac=304,Xo=306,Ga=1e3,as=1001,Wa=1002,kn=1003,_d=1004;var qo=1005;var Hn=1006,Rc=1007;var oi=1008;var Mi=1009,Zh=1010,$h=1011,Rr=1012,Cc=1013,ps=1014,ai=1015,Cr=1016,Ic=1017,Pc=1018,Ir=1020,Kh=35902,Jh=35899,jh=1021,Qh=1022,ti=1023,vr=1026,Pr=1027,Lc=1028,Dc=1029,tu=1030,Fc=1031;var Nc=1033,Yo=33776,Zo=33777,$o=33778,Ko=33779,Uc=35840,Bc=35841,Oc=35842,zc=35843,kc=36196,Hc=37492,Vc=37496,Gc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Zc=37813,$c=37814,Kc=37815,Jc=37816,jc=37817,Qc=37818,tl=37819,el=37820,nl=37821,il=36492,sl=36494,rl=36495,ol=36283,al=36284,cl=36285,ll=36286;var mo=2300,Xa=2301,ka=2302,Rh=2400,Ch=2401,Ih=2402;var yd=3200,Md=3201;var hl=0,bd=1,qi="",en="srgb",Vn="srgb-linear",go="linear",ke="srgb";var Is=7680;var Ph=519,Sd=512,Ed=513,wd=514,eu=515,Td=516,Ad=517,Rd=518,Cd=519,Lh=35044;var nu="300 es",mi=2e3,xo=2001;var Gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,vo=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function wm(i,t){return(i%t+t)%t}function jl(i,t,e){return(1-e)*i+e*t}function io(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),T=Math.atan2(w,p*S);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let v=a*S;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ql.copy(this).projectOnVector(t),this.sub(Ql)}reflect(t){return this.sub(Ql.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ql=new B,cf=new Cn,we=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],y=s[4],v=s[7],w=s[2],T=s[5],C=s[8];return r[0]=o*x+a*S+l*w,r[3]=o*m+a*y+l*T,r[6]=o*p+a*v+l*C,r[1]=c*x+h*S+u*w,r[4]=c*m+h*y+u*T,r[7]=c*p+h*v+u*C,r[2]=d*x+f*S+g*w,r[5]=d*m+f*y+g*T,r[8]=d*p+f*v+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(th.makeScale(t,e)),this}rotate(t){return this.premultiply(th.makeRotation(-t)),this}translate(t,e){return this.premultiply(th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},th=new we;function iu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=_o("canvas");return i.style.display="block",i}var lf={};function _r(i){i in lf||(lf[i]=!0,console.warn(i))}function Pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hf=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let i={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vn]:{primaries:t,whitePoint:n,transfer:go,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:hf,fromXYZ:uf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Fe=Tm();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=_o("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,yr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eh(s[o].image)):r.push(eh(s[o]))}else r=eh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rm=0,nh=new B,Sn=class i extends Gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=as,s=as,r=Hn,o=oi,a=ti,l=Mi,c=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=qs(),this.name="",this.source=new yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ga:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ga:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Yh;Sn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,w=(p+1)/2,T=(h+d)/4,C=(u+x)/4,A=(g+m)/4;return y>v&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=C/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=A/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new yr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yo=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ma.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)),ma.applyMatrix4(t.matrixWorld),this.union(ma)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),ga.subVectors(this.max,so),rr.subVectors(t.a,so),or.subVectors(t.b,so),ar.subVectors(t.c,so),ts.subVectors(or,rr),es.subVectors(ar,or),Ts.subVectors(rr,ar);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ts.z,Ts.y,ts.z,0,-ts.x,es.z,0,-es.x,Ts.z,0,-Ts.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ts.y,Ts.x,0];return!ih(e,rr,or,ar,ga)||(e=[1,0,0,0,1,0,0,0,1],!ih(e,rr,or,ar,ga))?!1:(xa.crossVectors(ts,es),e=[xa.x,xa.y,xa.z],ih(e,rr,or,ar,ga))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ui=[new B,new B,new B,new B,new B,new B,new B,new B],fi=new B,ma=new gi,rr=new B,or=new B,ar=new B,ts=new B,es=new B,Ts=new B,so=new B,ga=new B,xa=new B,As=new B;function ih(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){As.fromArray(i,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Cm=new gi,ro=new B,sh=new B,xi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(sh)),this.expandByPoint(ro.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bi=new B,rh=new B,va=new B,ns=new B,oh=new B,_a=new B,ah=new B,Fs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rh.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),ns.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=ns.dot(this.direction),l=-ns.dot(va),c=ns.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rh).addScaledVector(va,d),f}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){oh.subVectors(e,t),_a.subVectors(n,t),ah.crossVectors(oh,_a);let o=this.direction.dot(ah),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,t);let l=a*this.direction.dot(_a.crossVectors(ns,_a));if(l<0)return null;let c=a*this.direction.dot(oh.cross(ns));if(c<0||l+c>o)return null;let h=-a*ns.dot(ah);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Im,t,Pm)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),is.crossVectors(n,Yn),is.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),is.crossVectors(n,Yn)),is.normalize(),ya.crossVectors(Yn,is),s[0]=is.x,s[4]=ya.x,s[8]=Yn.x,s[1]=is.y,s[5]=ya.y,s[9]=Yn.y,s[2]=is.z,s[6]=ya.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],y=n[7],v=n[11],w=n[15],T=s[0],C=s[4],A=s[8],M=s[12],_=s[1],P=s[5],F=s[9],G=s[13],K=s[2],U=s[6],N=s[10],$=s[14],et=s[3],lt=s[7],L=s[11],q=s[15];return r[0]=o*T+a*_+l*K+c*et,r[4]=o*C+a*P+l*U+c*lt,r[8]=o*A+a*F+l*N+c*L,r[12]=o*M+a*G+l*$+c*q,r[1]=h*T+u*_+d*K+f*et,r[5]=h*C+u*P+d*U+f*lt,r[9]=h*A+u*F+d*N+f*L,r[13]=h*M+u*G+d*$+f*q,r[2]=g*T+x*_+m*K+p*et,r[6]=g*C+x*P+m*U+p*lt,r[10]=g*A+x*F+m*N+p*L,r[14]=g*M+x*G+m*$+p*q,r[3]=S*T+y*_+v*K+w*et,r[7]=S*C+y*P+v*U+w*lt,r[11]=S*A+y*F+v*N+w*L,r[15]=S*M+y*G+v*$+w*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,w=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,T=e*S+n*y+s*v+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=S*C,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*C,t[4]=y*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=v*C,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*C,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=w*C,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,y=l*h,v=l*u,w=n.x,T=n.y,C=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+v)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+y)*C,s[9]=(m-S)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);let c=1/r,h=1/o,u=1/a;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===mi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===xo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===mi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===xo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},cr=new B,di=new ye,Im=new B(0,0,0),Pm=new B(1,1,1),is=new B,ya=new B,Yn=new B,ff=new ye,df=new Cn,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ff.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ff,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return df.setFromEuler(this),this.setFromQuaternion(df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lm=0,pf=new B,lr=new Cn,Oi=new ye,Ma=new B,oo=new B,Dm=new B,Fm=new Cn,mf=new B(1,0,0),gf=new B(0,1,0),xf=new B(0,0,1),vf={type:"added"},Nm={type:"removed"},hr={type:"childadded",child:null},ch={type:"childremoved",child:null},an=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new ln,n=new Cn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new we}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(mf,t)}rotateY(t){return this.rotateOnAxis(gf,t)}rotateZ(t){return this.rotateOnAxis(xf,t)}translateOnAxis(t,e){return pf.copy(t).applyQuaternion(this.quaternion),this.position.add(pf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mf,t)}translateY(t){return this.translateOnAxis(gf,t)}translateZ(t){return this.translateOnAxis(xf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ma.copy(t):Ma.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(oo,Ma,this.up):Oi.lookAt(Ma,oo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Oi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vf),hr.child=t,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nm),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vf),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,Dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new B(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new B,zi=new B,lh=new B,ki=new B,ur=new B,fr=new B,_f=new B,hh=new B,uh=new B,fh=new B,dh=new Re,ph=new Re,mh=new Re,os=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),zi.subVectors(n,e),lh.subVectors(t,e);let o=pi.dot(pi),a=pi.dot(zi),l=pi.dot(lh),c=zi.dot(zi),h=zi.dot(lh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dh,r.x),o.addScaledVector(ph,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),zi.subVectors(t,e),pi.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),pi.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),fr.subVectors(r,n),hh.subVectors(t,n);let l=ur.dot(hh),c=fr.dot(hh);if(l<=0&&c<=0)return e.copy(n);uh.subVectors(t,s);let h=ur.dot(uh),u=fr.dot(uh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ur,o);fh.subVectors(t,r);let f=ur.dot(fh),g=fr.dot(fh);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(fr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return _f.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(_f,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(ur,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},ba={h:0,s:0,l:0};function gh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Fe.workingColorSpace){if(t=wm(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=gh(o,r,t+1/3),this.g=gh(o,r,t),this.b=gh(o,r,t-1/3)}return Fe.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Fe.workingToColorSpace(Rn.copy(this),t),Math.round(Ie(Rn.r*255,0,255))*65536+Math.round(Ie(Rn.g*255,0,255))*256+Math.round(Ie(Rn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fe.workingColorSpace){Fe.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Fe.workingColorSpace){return Fe.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=en){Fe.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(ba);let n=jl(ss.h,ba.h,e),s=jl(ss.s,ba.s,e),r=jl(ss.l,ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new ae;ae.NAMES=Ld;var Um=0,wi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Ls,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ha,this.blendDst=Va,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ha&&(n.blendSrc=this.blendSrc),this.blendDst!==Va&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xn=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new B,Sa=new Gt,Bm=0,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sa.fromBufferAttribute(this,e),Sa.applyMatrix3(t),this.setXY(e,Sa.x,Sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=io(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=zn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=io(e,this.array)),e}setX(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=io(e,this.array)),e}setY(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=io(e,this.array)),e}setZ(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=io(e,this.array)),e}setW(t,e){return this.normalized&&(e=zn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array),s=zn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=zn(e,this.array),n=zn(n,this.array),s=zn(s,this.array),r=zn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lh&&(t.usage=this.usage),t}};var Mo=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bo=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Om=0,ri=new ye,xh=new an,dr=new B,Zn=new gi,ao=new gi,mn=new B,Me=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?bo:Mo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Zn.min,ao.min),Zn.expandByPoint(mn),mn.addVectors(Zn.max,ao.max),Zn.expandByPoint(mn)):(Zn.expandByPoint(ao.min),Zn.expandByPoint(ao.max))}Zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mn.fromBufferAttribute(a,c),l&&(dr.fromBufferAttribute(t,c),mn.add(dr)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new B,l[A]=new B;let c=new B,h=new B,u=new B,d=new Gt,f=new Gt,g=new Gt,x=new B,m=new B;function p(A,M,_){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(x),a[M].add(x),a[_].add(x),l[A].add(m),l[M].add(m),l[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,M=S.length;A<M;++A){let _=S[A],P=_.start,F=_.count;for(let G=P,K=P+F;G<K;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new B,v=new B,w=new B,T=new B;function C(A){w.fromBufferAttribute(s,A),T.copy(w);let M=a[A];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(T,M);let P=v.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,M=S.length;A<M;++A){let _=S[A],P=_.start,F=_.count;for(let G=P,K=P+F;G<K;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new ye,Rs=new Fs,Ea=new xi,Mf=new B,wa=new B,Ta=new B,Aa=new B,vh=new B,Ra=new B,bf=new B,Ca=new B,de=class extends an{constructor(t=new Me,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(vh.fromBufferAttribute(u,t),o?Ra.addScaledVector(vh,h):Ra.addScaledVector(vh.sub(e),h))}e.add(Ra)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(Ea.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Ea,Mf)===null||Rs.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,w=y;v<w;v+=3){let T=a.getX(v),C=a.getX(v+1),A=a.getX(v+2);s=Ia(this,p,t,n,c,h,u,T,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Ia(this,o,t,n,c,h,u,S,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,w=y;v<w;v+=3){let T=v,C=v+1,A=v+2;s=Ia(this,p,t,n,c,h,u,T,C,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=m,y=m+1,v=m+2;s=Ia(this,o,t,n,c,h,u,S,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zm(i,t,e,n,s,r,o,a){let l;if(t.side===Fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vi,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:i}}function Ia(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,wa),i.getVertexPosition(l,Ta),i.getVertexPosition(c,Aa);let h=zm(i,t,e,n,wa,Ta,Aa,bf);if(h){let u=new B;os.getBarycoord(bf,wa,Ta,Aa,u),s&&(h.uv=os.getInterpolatedAttribute(s,a,l,c,u,new Gt)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,l,c,u,new Gt)),o&&(h.normal=os.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};os.getNormal(wa,Ta,Aa,d.normal),h.face=d,h.barycoord=u}return h}var Ti=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(x,m,p,S,y,v,w,T,C,A,M){let _=v/C,P=w/A,F=v/2,G=w/2,K=T/2,U=C+1,N=A+1,$=0,et=0,lt=new B;for(let L=0;L<N;L++){let q=L*P-G;for(let at=0;at<U;at++){let Q=at*_-F;lt[x]=Q*S,lt[m]=q*y,lt[p]=K,c.push(lt.x,lt.y,lt.z),lt[x]=0,lt[m]=0,lt[p]=T>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(at/C),u.push(1-L/A),$+=1}}for(let L=0;L<A;L++)for(let q=0;q<C;q++){let at=d+q+U*L,Q=d+q+U*(L+1),J=d+(q+1)+U*(L+1),nt=d+(q+1)+U*L;l.push(at,Q,nt),l.push(Q,J,nt),et+=6}a.addGroup(f,et,M),f+=et,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Ys(i[e]);for(let s in n)t[s]=n[s]}return t}function km(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Fe.workingColorSpace}var Dd={clone:Ys,merge:In},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ns=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new B,Sf=new Gt,Ef=new Gt,gn=class extends Ns{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(Jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Sf,Ef),e.subVectors(Ef,Sf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pr=-90,mr=1,$a=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new gn(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new gn(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new gn(pr,mr,t,e);a.layers=this.layers,this.add(a);let l=new gn(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new gn(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},So=class extends Sn{constructor(t=[],e=Ws,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ka=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Xi});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===oi&&(e.minFilter=Hn),new $a(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ze=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gm={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Eo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Sr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var wf=new B,Tf=new Re,Af=new Re,Wm=new B,Rf=new ye,Pa=new B,_h=new xi,Cf=new ye,yh=new Fs,Us=class extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new ye,this.bindMatrixInverse=new ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingSphere.expandByPoint(Pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_h.copy(this.boundingSphere),_h.applyMatrix4(s),t.ray.intersectsSphere(_h)!==!1&&(Cf.copy(s).invert(),yh.copy(t.ray).applyMatrix4(Cf),!(this.boundingBox!==null&&yh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Tf.fromBufferAttribute(s.attributes.skinIndex,t),Af.fromBufferAttribute(s.attributes.skinWeight,t),wf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Af.getComponent(r);if(o!==0){let a=Tf.getComponent(r);Rf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Wm.copy(wf).applyMatrix4(Rf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ls=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},hs=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=kn,h=kn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},If=new ye,Xm=new ye,Bs=class i{constructor(t=[],e=[]){this.uuid=qs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ye)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ye;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Xm;If.multiplyMatrices(a,e[r]),If.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new hs(e,t,t,ti,ai);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ls),this.bones.push(o),this.boneInverses.push(new ye().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},us=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new ye,Pf=new ye,La=[],Lf=new gi,qm=new ye,co=new de,lo=new xi,vi=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Lf.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Lf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),lo.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(lo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lo.copy(this.boundingSphere),lo.applyMatrix4(n),t.ray.intersectsSphere(lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Pf.multiplyMatrices(n,gr),co.matrixWorld=Pf,co.raycast(t,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,e.push(l)}La.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,Lc,ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mh=new B,Ym=new B,Zm=new we,$n=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mh.subVectors(n,e).cross(Ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Mh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zm.getNormalMatrix(t),s=this.coplanarPoint(Mh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new xi,$m=new Gt(.5,.5),Da=new B,Er=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,p-g,w-S).normalize(),s[1].setComponents(c+o,f+h,p+g,w+S).normalize(),s[2].setComponents(c+a,f+u,p+x,w+y).normalize(),s[3].setComponents(c-a,f-u,p-x,w-y).normalize(),n)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,p-m,w-v).normalize();else if(s[4].setComponents(c-l,f-d,p-m,w-v).normalize(),e===mi)s[5].setComponents(c+l,f+d,p+m,w+v).normalize();else if(e===xo)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=$m.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ja=class extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Df=new ye,Dh=new Fs,Fa=new xi,Na=new B,Wi=class extends an{constructor(t=new Me,e=new Ja){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;Df.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Na.fromBufferAttribute(u,m),Ff(Na,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Na.fromBufferAttribute(u,g),Ff(Na,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ff(i,t,e,n,s,r,o){let a=Dh.distanceSqToPoint(i);if(a<e){let l=new B;Dh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Os=class extends Sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wo=class extends Sn{constructor(t,e,n=ps,s,r,o,a=kn,l=kn,c,h=vr,u=1){if(h!==vr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},To=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Kn=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function S(){let v=new B,w=new B,T=0,C=(e-t)/n;for(let A=0;A<=r;A++){let M=[],_=A/r,P=_*(e-t)+t;for(let F=0;F<=s;F++){let G=F/s,K=G*l+a,U=Math.sin(K),N=Math.cos(K);w.x=P*U,w.y=-_*n+m,w.z=P*N,u.push(w.x,w.y,w.z),v.set(U,C,N).normalize(),d.push(v.x,v.y,v.z),f.push(G,1-_),M.push(g++)}x.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let _=x[M][A],P=x[M+1][A],F=x[M+1][A+1],G=x[M][A+1];(t>0||M!==0)&&(h.push(_,P,G),T+=3),(e>0||M!==r-1)&&(h.push(P,F,G),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){let w=g,T=new Gt,C=new B,A=0,M=v===!0?t:e,_=v===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let P=g;for(let F=0;F<=s;F++){let K=F/s*l+a,U=Math.cos(K),N=Math.sin(K);C.x=M*N,C.y=m*_,C.z=M*U,u.push(C.x,C.y,C.z),d.push(0,_,0),T.x=U*.5+.5,T.y=N*.5*_+.5,f.push(T.x,T.y),g++}for(let F=0;F<s;F++){let G=w+F,K=P+F;v===!0?h.push(K,K+1,G):h.push(K+1,K,G),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ao=class i extends Kn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new B,v=new B,w=new B;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],v),f(e[T+2],w),l(y,v,w,S)}function l(S,y,v,w){let T=w+1,C=[];for(let A=0;A<=T;A++){C[A]=[];let M=S.clone().lerp(v,A/T),_=y.clone().lerp(v,A/T),P=T-A;for(let F=0;F<=P;F++)F===0&&A===T?C[A][F]=M:C[A][F]=M.clone().lerp(_,F/P)}for(let A=0;A<T;A++)for(let M=0;M<2*(T-A)-1;M++){let _=Math.floor(M/2);M%2===0?(d(C[A][_+1]),d(C[A+1][_]),d(C[A][_])):(d(C[A][_+1]),d(C[A+1][_+1]),d(C[A+1][_]))}}function c(S){let y=new B;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(S),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let S=new B;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let v=m(S)/2/Math.PI+.5,w=p(S)/Math.PI+.5;o.push(v,1-w)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let y=o[S+0],v=o[S+2],w=o[S+4],T=Math.max(y,v,w),C=Math.min(y,v,w);T>.9&&C<.1&&(y<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,y){let v=S*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let S=new B,y=new B,v=new B,w=new B,T=new Gt,C=new Gt,A=new Gt;for(let M=0,_=0;M<r.length;M+=9,_+=6){S.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),T.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),A.set(o[_+4],o[_+5]),w.copy(S).add(y).add(v).divideScalar(3);let P=m(w);x(T,_+0,S,P),x(C,_+2,y,P),x(A,_+4,v,P)}}function x(S,y,v,w){w<0&&S.x===1&&(o[y]=S.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Gt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new ye;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ie(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ie(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wr=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qa=class extends wr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ru(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ua=new B,bh=new ru,Sh=new ru,Eh=new ru,vn=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ua.subVectors(s[0],s[1]).add(s[0]),c=Ua);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ua),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),bh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Sh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Eh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Eh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(bh.calc(l),Sh.calc(l),Eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Km(i,t){let e=1-i;return e*e*t}function Jm(i,t){return 2*(1-i)*i*t}function jm(i,t){return i*i*t}function fo(i,t,e,n){return Km(i,t)+Jm(i,e)+jm(i,n)}function Qm(i,t){let e=1-i;return e*e*e*t}function t0(i,t){let e=1-i;return 3*e*e*i*t}function e0(i,t){return 3*(1-i)*i*i*t}function n0(i,t){return i*i*i*t}function po(i,t,e,n,s){return Qm(i,t)+t0(i,e)+e0(i,n)+n0(i,s)}var Ro=class extends Jn{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tc=class extends Jn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y),po(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Co=class extends Jn{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ec=class extends Jn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Jn{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Jn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y),fo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,l.x,c.x,h.x,u.x),Nf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},nc=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:vn,CubicBezierCurve:Ro,CubicBezierCurve3:tc,EllipseCurve:wr,LineCurve:Co,LineCurve3:ec,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Po,SplineCurve:Lo}),ic=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new nc[s.type]().fromJSON(s))}return this}},zs=class extends ic{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Co(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Io(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ro(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new wr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gn=class extends zs{constructor(t){super(t),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zs().fromJSON(s))}return this}};function i0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Fd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=c0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Do(r,o,e,a,l,c,0),o}function Fd(i,t,e,n,s){let r;if(s===_0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Uf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Uf(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(No(r),r=r.next),r}function ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(No(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Do(i,t,e,n,s,r,o){if(!i)return;!o&&r&&d0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?r0(i,n,s,r):s0(i)){t.push(l.i,i.i,c.i),No(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=o0(ks(i),t),Do(i,t,e,n,s,r,2)):o===2&&a0(i,t,e,n,s,r):Do(ks(i),t,e,n,s,r,1);break}}}function s0(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&uo(s,a,r,l,o,c,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function r0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),p=Fh(f,g,t,e,n),S=Fh(x,m,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&uo(a,h,l,u,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&uo(a,h,l,u,c,d,v.x,v.y)&&Ke(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&uo(a,h,l,u,c,d,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&uo(a,h,l,u,c,d,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function o0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Tr(n,s)&&Ud(n,e,e.next,s)&&Fo(n,s)&&Fo(s,n)&&(t.push(n.i,e.i,s.i),No(e),No(e.next),e=i=s),e=e.next}while(e!==i);return ks(e)}function a0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&g0(o,a)){let l=Bd(o,a);o=ks(o,o.next),l=ks(l,l.next),Do(o,t,e,n,s,r,0),Do(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function c0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Fd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(m0(c))}s.sort(l0);for(let r=0;r<s.length;r++)e=h0(s[r],e);return e}function l0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function h0(i,t){let e=u0(i,t);if(!e)return t;let n=Bd(e,i);return ks(n,n.next),ks(e,e.next)}function u0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Nd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Fo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&f0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function f0(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function d0(i,t,e,n){let s=i;do s.z===0&&(s.z=Fh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,p0(s)}function p0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Fh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function m0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Nd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function uo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Nd(i,t,e,n,s,r,o,a)}function g0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!x0(i,t)&&(Fo(i,t)&&Fo(t,i)&&v0(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||Tr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function Ud(i,t,e,n){let s=Oa(Ke(i,t,e)),r=Oa(Ke(i,t,n)),o=Oa(Ke(e,n,i)),a=Oa(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Ba(i,e,t)||r===0&&Ba(i,n,t)||o===0&&Ba(e,i,n)||a===0&&Ba(e,t,n))}function Ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oa(i){return i>0?1:i<0?-1:0}function x0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ud(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fo(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function v0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bd(i,t){let e=Nh(i.i,i.x,i.y),n=Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uf(i,t,e,n){let s=Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Uh=class{static triangulate(t,e,n=2){return i0(t,e,n)}},Ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bf(t),Of(n,t);let o=t.length;e.forEach(Bf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Of(n,e[l]);let a=Uh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Of(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var jn=class i extends Me{constructor(t=new Gn([new Gt(.5,.5),new Gt(-.5,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:y0,y,v=!1,w,T,C,A;p&&(y=p.getSpacedPoints(h),v=!0,d=!1,w=p.computeFrenetFrames(h,!1),T=new B,C=new B,A=new B),d||(m=0,f=0,g=0,x=0);let M=a.extractPoints(c),_=M.shape,P=M.holes;if(!Ps.isClockWise(_)){_=_.reverse();for(let V=0,Z=P.length;V<Z;V++){let ut=P[V];Ps.isClockWise(ut)&&(P[V]=ut.reverse())}}function G(V){let ut=10000000000000001e-36,mt=V[0];for(let Tt=1;Tt<=V.length;Tt++){let bt=Tt%V.length,ft=V[bt],Lt=ft.x-mt.x,ne=ft.y-mt.y,I=Lt*Lt+ne*ne,b=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(mt.x),Math.abs(mt.y)),X=ut*b*b;if(I<=X){V.splice(bt,1),Tt--;continue}mt=ft}}G(_),P.forEach(G);let K=P.length,U=_;for(let V=0;V<K;V++){let Z=P[V];_=_.concat(Z)}function N(V,Z,ut){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Z,ut)}let $=_.length;function et(V,Z,ut){let mt,Tt,bt,ft=V.x-Z.x,Lt=V.y-Z.y,ne=ut.x-V.x,I=ut.y-V.y,b=ft*ft+Lt*Lt,X=ft*I-Lt*ne;if(Math.abs(X)>Number.EPSILON){let dt=Math.sqrt(b),Dt=Math.sqrt(ne*ne+I*I),vt=Z.x-Lt/dt,te=Z.y+ft/dt,Vt=ut.x-I/Dt,se=ut.y+ne/Dt,$t=((Vt-vt)*I-(se-te)*ne)/(ft*I-Lt*ne);mt=vt+ft*$t-V.x,Tt=te+Lt*$t-V.y;let Nt=mt*mt+Tt*Tt;if(Nt<=2)return new Gt(mt,Tt);bt=Math.sqrt(Nt/2)}else{let dt=!1;ft>Number.EPSILON?ne>Number.EPSILON&&(dt=!0):ft<-Number.EPSILON?ne<-Number.EPSILON&&(dt=!0):Math.sign(Lt)===Math.sign(I)&&(dt=!0),dt?(mt=-Lt,Tt=ft,bt=Math.sqrt(b)):(mt=ft,Tt=Lt,bt=Math.sqrt(b/2))}return new Gt(mt/bt,Tt/bt)}let lt=[];for(let V=0,Z=U.length,ut=Z-1,mt=V+1;V<Z;V++,ut++,mt++)ut===Z&&(ut=0),mt===Z&&(mt=0),lt[V]=et(U[V],U[ut],U[mt]);let L=[],q,at=lt.concat();for(let V=0,Z=K;V<Z;V++){let ut=P[V];q=[];for(let mt=0,Tt=ut.length,bt=Tt-1,ft=mt+1;mt<Tt;mt++,bt++,ft++)bt===Tt&&(bt=0),ft===Tt&&(ft=0),q[mt]=et(ut[mt],ut[bt],ut[ft]);L.push(q),at=at.concat(q)}let Q;if(m===0)Q=Ps.triangulateShape(U,P);else{let V=[],Z=[];for(let ut=0;ut<m;ut++){let mt=ut/m,Tt=f*Math.cos(mt*Math.PI/2),bt=g*Math.sin(mt*Math.PI/2)+x;for(let ft=0,Lt=U.length;ft<Lt;ft++){let ne=N(U[ft],lt[ft],bt);Ft(ne.x,ne.y,-Tt),mt===0&&V.push(ne)}for(let ft=0,Lt=K;ft<Lt;ft++){let ne=P[ft];q=L[ft];let I=[];for(let b=0,X=ne.length;b<X;b++){let dt=N(ne[b],q[b],bt);Ft(dt.x,dt.y,-Tt),mt===0&&I.push(dt)}mt===0&&Z.push(I)}}Q=Ps.triangulateShape(V,Z)}let J=Q.length,nt=g+x;for(let V=0;V<$;V++){let Z=d?N(_[V],at[V],nt):_[V];v?(C.copy(w.normals[0]).multiplyScalar(Z.x),T.copy(w.binormals[0]).multiplyScalar(Z.y),A.copy(y[0]).add(C).add(T),Ft(A.x,A.y,A.z)):Ft(Z.x,Z.y,0)}for(let V=1;V<=h;V++)for(let Z=0;Z<$;Z++){let ut=d?N(_[Z],at[Z],nt):_[Z];v?(C.copy(w.normals[V]).multiplyScalar(ut.x),T.copy(w.binormals[V]).multiplyScalar(ut.y),A.copy(y[V]).add(C).add(T),Ft(A.x,A.y,A.z)):Ft(ut.x,ut.y,u/h*V)}for(let V=m-1;V>=0;V--){let Z=V/m,ut=f*Math.cos(Z*Math.PI/2),mt=g*Math.sin(Z*Math.PI/2)+x;for(let Tt=0,bt=U.length;Tt<bt;Tt++){let ft=N(U[Tt],lt[Tt],mt);Ft(ft.x,ft.y,u+ut)}for(let Tt=0,bt=P.length;Tt<bt;Tt++){let ft=P[Tt];q=L[Tt];for(let Lt=0,ne=ft.length;Lt<ne;Lt++){let I=N(ft[Lt],q[Lt],mt);v?Ft(I.x,I.y+y[h-1].y,y[h-1].x+ut):Ft(I.x,I.y,u+ut)}}}z(),rt();function z(){let V=s.length/3;if(d){let Z=0,ut=$*Z;for(let mt=0;mt<J;mt++){let Tt=Q[mt];Y(Tt[2]+ut,Tt[1]+ut,Tt[0]+ut)}Z=h+m*2,ut=$*Z;for(let mt=0;mt<J;mt++){let Tt=Q[mt];Y(Tt[0]+ut,Tt[1]+ut,Tt[2]+ut)}}else{for(let Z=0;Z<J;Z++){let ut=Q[Z];Y(ut[2],ut[1],ut[0])}for(let Z=0;Z<J;Z++){let ut=Q[Z];Y(ut[0]+$*h,ut[1]+$*h,ut[2]+$*h)}}n.addGroup(V,s.length/3-V,0)}function rt(){let V=s.length/3,Z=0;xt(U,Z),Z+=U.length;for(let ut=0,mt=P.length;ut<mt;ut++){let Tt=P[ut];xt(Tt,Z),Z+=Tt.length}n.addGroup(V,s.length/3-V,1)}function xt(V,Z){let ut=V.length;for(;--ut>=0;){let mt=ut,Tt=ut-1;Tt<0&&(Tt=V.length-1);for(let bt=0,ft=h+m*2;bt<ft;bt++){let Lt=$*bt,ne=$*(bt+1),I=Z+mt+Lt,b=Z+Tt+Lt,X=Z+Tt+ne,dt=Z+mt+ne;ct(I,b,X,dt)}}}function Ft(V,Z,ut){l.push(V),l.push(Z),l.push(ut)}function Y(V,Z,ut){_t(V),_t(Z),_t(ut);let mt=s.length/3,Tt=S.generateTopUV(n,s,mt-3,mt-2,mt-1);R(Tt[0]),R(Tt[1]),R(Tt[2])}function ct(V,Z,ut,mt){_t(V),_t(Z),_t(mt),_t(Z),_t(ut),_t(mt);let Tt=s.length/3,bt=S.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);R(bt[0]),R(bt[1]),R(bt[3]),R(bt[1]),R(bt[2]),R(bt[3])}function _t(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function R(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return M0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nc[s.type]().fromJSON(s)),new i(n,t.options)}},y0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Gt(r,o),new Gt(a,l),new Gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Gt(o,1-l),new Gt(c,1-u),new Gt(d,1-g),new Gt(x,1-p)]:[new Gt(a,1-l),new Gt(h,1-u),new Gt(f,1-g),new Gt(m,1-p)]}};function M0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Uo=class i extends ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Hs=class i extends Me{constructor(t=[new Gt(0,-.5),new Gt(.5,0),new Gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,d=new Gt,f=new B,g=new B,x=new B,m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let S=0;S<=e;S++){let y=n+S*h*s,v=Math.sin(y),w=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*w,o.push(u.x,u.y,u.z),d.x=S/e,d.y=T/(t.length-1),a.push(d.x,d.y);let C=l[3*T+0]*v,A=l[3*T+1],M=l[3*T+0]*w;c.push(C,A,M)}}for(let S=0;S<e;S++)for(let y=0;y<t.length-1;y++){let v=y+S*t.length,w=v,T=v+t.length,C=v+t.length+1,A=v+1;r.push(w,T,A),r.push(C,A,T)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var En=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,v=S+c*(p+1),w=S+1+c*(p+1),T=S+1+c*p;f.push(y,v,T),f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var cn=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,d=new B;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var _i=class i extends Me{constructor(t=new Po(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Gt,h=new B,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),S(),p()}function m(y){h=t.getPointAt(y/e,h);let v=o.normals[y],w=o.binormals[y];for(let T=0;T<=s;T++){let C=T/s*Math.PI*2,A=Math.sin(C),M=-Math.cos(C);l.x=M*v.x+A*w.x,l.y=M*v.y+A*w.y,l.z=M*v.z+A*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let w=(s+1)*(y-1)+(v-1),T=(s+1)*y+(v-1),C=(s+1)*y+v,A=(s+1)*(y-1)+v;g.push(w,T,A),g.push(T,C,A)}}function S(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new nc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Bo=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Je=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sc=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function za(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function b0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends Vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ch:r=t,a=2*e-n;break;case Ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:o=t,l=2*n-e;break;case Ih:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+S*o[c+w]+y*o[l+w]+v*o[u+w];return r}},ac=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},cc=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=za(e,this.TimeBufferType),this.values=za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:za(t.times,Array),values:za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&b0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Xa;var fs=class extends Qn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=mo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="color";var hc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="number";var uc=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oo=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Qn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=mo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="vector";var dc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Od=new dc,pc=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},zo=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},wh=new ye,zf=new B,kf=new B,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(zf),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bh=class extends ko{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=vo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Ho=class extends Gs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Hf=new ye,ho=new B,Th=new B,Oh=class extends ko{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ho.setFromMatrixPosition(t.matrixWorld),n.position.copy(ho),Th.copy(n.position),Th.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Th),n.updateMatrixWorld(),s.makeTranslation(-ho.x,-ho.y,-ho.z),Hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf,n.coordinateSystem,n.reversedDepth)}},Ar=class extends Gs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Vo=class extends Ns{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zh=class extends ko{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Go=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mc=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ou="\\[\\]\\.:\\/",S0=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",E0="[^"+ou.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",au),T0=/(WCOD+)?/.source.replace("WCOD",E0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),C0=new RegExp("^"+w0+T0+A0+R0+"$"),I0=["material","materials","bones","map"],kh=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(t){let e=C0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);I0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=kh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);var Vf=new ye,Wo=class{constructor(t,e,n=0,s=1/0){this.ray=new Fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(t,e=!0,n=[]){return Hh(t,this,n,e),n.sort(Gf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Hh(t[s],this,n,e);return n.sort(Gf),n}};function Gf(i,t){return i.distance-t.distance}function Hh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Hh(r[o],t,e,!0)}}function cu(i,t,e,n){let s=P0(n);switch(e){case jh:return i*t;case Lc:return i*t/s.components*s.byteLength;case Dc:return i*t/s.components*s.byteLength;case tu:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case Qh:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bc:case zc:return Math.max(i,16)*Math.max(t,8)/4;case Uc:case Oc:return Math.max(i,8)*Math.max(t,8)/2;case kc:case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case il:case sl:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ol:case al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cl:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function P0(i){switch(i){case Mi:case Zh:return{byteLength:1,components:1};case Rr:case $h:case Cr:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case ps:case Cc:case ai:return{byteLength:4,components:1};case Kh:case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function cp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function O0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k0=`#ifdef USE_ALPHAHASH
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
#endif`,H0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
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
#endif`,q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ag=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cg=`#define PI 3.141592653589793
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
#endif`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Bg=`struct PhysicalMaterial {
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
}`,Og=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sx=`#ifndef FLAT_SHADED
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
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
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
#endif`,fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`float getShadowMask() {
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
}`,Ex=`#ifdef USE_SKINNING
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
#endif`,Ax=`#ifdef USE_SKINNING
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
#endif`,Rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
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
}`,Wx=`#include <common>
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
}`,Xx=`#if DEPTH_PACKING == 3200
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
}`,qx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,Qx=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,n1=`#define MATCAP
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
}`,i1=`#define MATCAP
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
}`,s1=`#define NORMAL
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
}`,r1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,h1=`#define TOON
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
}`,u1=`#define TOON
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
}`,f1=`uniform float size;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 color;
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
}`,g1=`uniform float rotation;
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
}`,x1=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:z0,alphahash_pars_fragment:k0,alphamap_fragment:H0,alphamap_pars_fragment:V0,alphatest_fragment:G0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:q0,batching_pars_vertex:Y0,batching_vertex:Z0,begin_vertex:$0,beginnormal_vertex:K0,bsdfs:J0,iridescence_fragment:j0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:tg,clipping_planes_pars_fragment:eg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:sg,color_pars_fragment:rg,color_pars_vertex:og,color_vertex:ag,common:cg,cube_uv_reflection_fragment:lg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:fg,emissivemap_fragment:dg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:xg,envmap_common_pars_fragment:vg,envmap_pars_fragment:_g,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Pg,envmap_vertex:Mg,fog_vertex:bg,fog_pars_vertex:Sg,fog_fragment:Eg,fog_pars_fragment:wg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Ig,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Fg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Ug,lights_physical_pars_fragment:Bg,lights_fragment_begin:Og,lights_fragment_maps:zg,lights_fragment_end:kg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:qg,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Kg,morphinstance_vertex:Jg,morphcolor_vertex:jg,morphnormal_vertex:Qg,morphtarget_pars_vertex:tx,morphtarget_vertex:ex,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ox,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:cx,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:fx,packing:dx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:Mx,shadowmap_vertex:bx,shadowmask_pars_fragment:Sx,skinbase_vertex:Ex,skinning_pars_vertex:wx,skinning_vertex:Tx,skinnormal_vertex:Ax,specularmap_fragment:Rx,specularmap_pars_fragment:Cx,tonemapping_fragment:Ix,tonemapping_pars_fragment:Px,transmission_fragment:Lx,transmission_pars_fragment:Dx,uv_pars_fragment:Fx,uv_pars_vertex:Nx,uv_vertex:Ux,worldpos_vertex:Bx,background_vert:Ox,background_frag:zx,backgroundCube_vert:kx,backgroundCube_frag:Hx,cube_vert:Vx,cube_frag:Gx,depth_vert:Wx,depth_frag:Xx,distanceRGBA_vert:qx,distanceRGBA_frag:Yx,equirect_vert:Zx,equirect_frag:$x,linedashed_vert:Kx,linedashed_frag:Jx,meshbasic_vert:jx,meshbasic_frag:Qx,meshlambert_vert:t1,meshlambert_frag:e1,meshmatcap_vert:n1,meshmatcap_frag:i1,meshnormal_vert:s1,meshnormal_frag:r1,meshphong_vert:o1,meshphong_frag:a1,meshphysical_vert:c1,meshphysical_frag:l1,meshtoon_vert:h1,meshtoon_frag:u1,points_vert:f1,points_frag:d1,shadow_vert:p1,shadow_frag:m1,sprite_vert:g1,sprite_frag:x1},Qt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Ci={basic:{uniforms:In([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:In([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:In([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:In([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:In([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:In([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:In([Qt.points,Qt.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:In([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:In([Qt.common,Qt.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:In([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:In([Qt.sprite,Qt.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:In([Qt.common,Qt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:In([Qt.lights,Qt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Ci.physical={uniforms:In([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var ul={r:0,b:0,g:0},Zs=new ln,v1=new ye;function _1(i,t,e,n,s,r,o){let a=new ae(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,w=g(y);w===null?p(a,l):w&&w.isColor&&(p(w,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===Xo)?(h===void 0&&(h=new de(new Ti(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Ys(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zs.copy(v.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(Zs)),h.material.toneMapped=Fe.getTransfer(w.colorSpace)!==ke,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new de(new En(2,2),new Be({name:"BackgroundMaterial",uniforms:Ys(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Fe.getTransfer(w.colorSpace)!==ke,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(ul,su(i)),n.buffers.color.setClear(ul.r,ul.g,ul.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:S}}function y1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,P,F,G,K){let U=!1,N=u(G,F,P);r!==N&&(r=N,c(r.object)),U=f(_,G,F,K),U&&g(_,G,F,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(_,P,F,G),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,P,F){let G=F.wireframe===!0,K=n[_.id];K===void 0&&(K={},n[_.id]=K);let U=K[P.id];U===void 0&&(U={},K[P.id]=U);let N=U[G];return N===void 0&&(N=d(l()),U[G]=N),N}function d(_){let P=[],F=[],G=[];for(let K=0;K<e;K++)P[K]=0,F[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:G,object:_,attributes:{},index:null}}function f(_,P,F,G){let K=r.attributes,U=P.attributes,N=0,$=F.getAttributes();for(let et in $)if($[et].location>=0){let L=K[et],q=U[et];if(q===void 0&&(et==="instanceMatrix"&&_.instanceMatrix&&(q=_.instanceMatrix),et==="instanceColor"&&_.instanceColor&&(q=_.instanceColor)),L===void 0||L.attribute!==q||q&&L.data!==q.data)return!0;N++}return r.attributesNum!==N||r.index!==G}function g(_,P,F,G){let K={},U=P.attributes,N=0,$=F.getAttributes();for(let et in $)if($[et].location>=0){let L=U[et];L===void 0&&(et==="instanceMatrix"&&_.instanceMatrix&&(L=_.instanceMatrix),et==="instanceColor"&&_.instanceColor&&(L=_.instanceColor));let q={};q.attribute=L,L&&L.data&&(q.data=L.data),K[et]=q,N++}r.attributes=K,r.attributesNum=N,r.index=G}function x(){let _=r.newAttributes;for(let P=0,F=_.length;P<F;P++)_[P]=0}function m(_){p(_,0)}function p(_,P){let F=r.newAttributes,G=r.enabledAttributes,K=r.attributeDivisors;F[_]=1,G[_]===0&&(i.enableVertexAttribArray(_),G[_]=1),K[_]!==P&&(i.vertexAttribDivisor(_,P),K[_]=P)}function S(){let _=r.newAttributes,P=r.enabledAttributes;for(let F=0,G=P.length;F<G;F++)P[F]!==_[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function y(_,P,F,G,K,U,N){N===!0?i.vertexAttribIPointer(_,P,F,K,U):i.vertexAttribPointer(_,P,F,G,K,U)}function v(_,P,F,G){x();let K=G.attributes,U=F.getAttributes(),N=P.defaultAttributeValues;for(let $ in U){let et=U[$];if(et.location>=0){let lt=K[$];if(lt===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor)),lt!==void 0){let L=lt.normalized,q=lt.itemSize,at=t.get(lt);if(at===void 0)continue;let Q=at.buffer,J=at.type,nt=at.bytesPerElement,z=J===i.INT||J===i.UNSIGNED_INT||lt.gpuType===Cc;if(lt.isInterleavedBufferAttribute){let rt=lt.data,xt=rt.stride,Ft=lt.offset;if(rt.isInstancedInterleavedBuffer){for(let Y=0;Y<et.locationSize;Y++)p(et.location+Y,rt.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Y=0;Y<et.locationSize;Y++)m(et.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Y=0;Y<et.locationSize;Y++)y(et.location+Y,q/et.locationSize,J,L,xt*nt,(Ft+q/et.locationSize*Y)*nt,z)}else{if(lt.isInstancedBufferAttribute){for(let rt=0;rt<et.locationSize;rt++)p(et.location+rt,lt.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let rt=0;rt<et.locationSize;rt++)m(et.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let rt=0;rt<et.locationSize;rt++)y(et.location+rt,q/et.locationSize,J,L,q*nt,q/et.locationSize*rt*nt,z)}}else if(N!==void 0){let L=N[$];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(et.location,L);break;case 3:i.vertexAttrib3fv(et.location,L);break;case 4:i.vertexAttrib4fv(et.location,L);break;default:i.vertexAttrib1fv(et.location,L)}}}}S()}function w(){A();for(let _ in n){let P=n[_];for(let F in P){let G=P[F];for(let K in G)h(G[K].object),delete G[K];delete P[F]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let P=n[_.id];for(let F in P){let G=P[F];for(let K in G)h(G[K].object),delete G[K];delete P[F]}delete n[_.id]}function C(_){for(let P in n){let F=n[P];if(F[_.id]===void 0)continue;let G=F[_.id];for(let K in G)h(G[K].object),delete G[K];delete F[_.id]}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function M1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function b1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ti&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let A=C===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Mi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ai&&!A)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:T}}function S1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,a=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,y=S*4,v=p.clippingState||null;l.value=v,v=h(g,d,y,f);for(let w=0;w!==y;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function E1(i){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=Ws:a===Ac&&(o.mapping=Xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Tc||a===Ac)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ka(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dr=4,zd=[.125,.215,.35,.446,.526,.582],Js=20,lu=new Vo,kd=new ae,hu=null,uu=0,fu=0,du=!1,Ks=(1+Math.sqrt(5))/2,Lr=1/Ks,Hd=[new B(-Ks,Lr,0),new B(Ks,Lr,0),new B(-Lr,0,Ks),new B(Lr,0,Ks),new B(0,Ks,-Lr),new B(0,Ks,Lr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],w1=new B,pl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=w1}=r;hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hu,uu,fu),this._renderer.xr.enabled=du,t.scissorTest=!1,fl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===Xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:Cr,format:ti,colorSpace:Vn,depthBuffer:!1},s=Vd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T1(r)),this._blurMaterial=A1(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,lu)}_sceneToCubeUV(t,e,n,s,r){let l=new gn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(kd),u.toneMapping=yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new xn({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),m=new de(new Ti,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(kd),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;fl(s,v*w,y>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ws||t.mapping===Xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;fl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,lu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Hd[(s-r-1)%Hd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new de(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Js-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Js;m>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);let p=[],S=0;for(let C=0;C<Js;++C){let A=C/x,M=Math.exp(-A*A/2);p.push(M),C===0?S+=M:C<m&&(S+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[s],w=3*v*(s>y-Dr?s-y+Dr:0),T=4*(this._cubeSize-v);fl(e,w,T,3*v,2*v),l.setRenderTarget(e),l.render(u,lu)}};function T1(i){let t=[],e=[],n=[],s=i,r=i-Dr+1+zd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Dr?l=zd[o-i+Dr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let C=T%3*2/3-1,A=T>2?0:-1,M=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];S.set(M,x*g*T),y.set(d,m*g*T);let _=[T,T,T,T,T,T];v.set(_,p*g*T)}let w=new Me;w.setAttribute("position",new Ee(S,x)),w.setAttribute("uv",new Ee(y,m)),w.setAttribute("faceIndex",new Ee(v,p)),t.push(w),s>Dr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vd(i,t,e){let n=new Ei(i,t,e);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function A1(i,t,e){let n=new Float32Array(Js),s=new B(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Gd(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Wd(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function R1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Tc||l===Ac,h=l===Ws||l===Xs;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new pl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new pl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function C1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function I1(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let y=0,v=S.length;y<v;y+=3){let w=S[y+0],T=S[y+1],C=S[y+2];d.push(w,T,T,C,C,w)}}else if(g!==void 0){let S=g.array;x=g.version;for(let y=0,v=S.length/3-1;y<v;y+=3){let w=y+0,T=y+1,C=y+2;d.push(w,T,T,C,C,w)}}else return;let m=new(iu(d)?bo:Mo)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function P1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function L1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D1(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*w*4*u),C=new yo(T,v,w,u);C.type=ai,C.needsUpdate=!0;let A=y*4;for(let _=0;_<u;_++){let P=m[_],F=p[_],G=S[_],K=v*w*4*_;for(let U=0;U<P.count;U++){let N=U*A;f===!0&&(s.fromBufferAttribute(P,U),T[K+N+0]=s.x,T[K+N+1]=s.y,T[K+N+2]=s.z,T[K+N+3]=0),g===!0&&(s.fromBufferAttribute(F,U),T[K+N+4]=s.x,T[K+N+5]=s.y,T[K+N+6]=s.z,T[K+N+7]=0),x===!0&&(s.fromBufferAttribute(G,U),T[K+N+8]=s.x,T[K+N+9]=s.y,T[K+N+10]=s.z,T[K+N+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new Gt(v,w)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function F1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var lp=new Sn,Xd=new wo(1,1),hp=new yo,up=new Za,fp=new So,qd=[],Yd=[],Zd=new Float32Array(16),$d=new Float32Array(9),Kd=new Float32Array(4);function Nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function gl(i,t){let e=Yd[t];e===void 0&&(e=new Int32Array(t),Yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),un(e,n)}}function k1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;$d.set(n),i.uniformMatrix3fv(this.addr,!1,$d),un(e,n)}}function H1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),un(e,n)}}function V1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function q1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xd.compareFunction=eu,r=Xd):r=lp,e.setTexture2D(t||r,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||up,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fp,s)}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hp,s)}function tv(i){switch(i){case 5126:return N1;case 35664:return U1;case 35665:return B1;case 35666:return O1;case 35674:return z1;case 35675:return k1;case 35676:return H1;case 5124:case 35670:return V1;case 35667:case 35671:return G1;case 35668:case 35672:return W1;case 35669:case 35673:return X1;case 5125:return q1;case 36294:return Y1;case 36295:return Z1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return Q1}}function ev(i,t){i.uniform1fv(this.addr,t)}function nv(i,t){let e=Nr(t,this.size,2);i.uniform2fv(this.addr,e)}function iv(i,t){let e=Nr(t,this.size,3);i.uniform3fv(this.addr,e)}function sv(i,t){let e=Nr(t,this.size,4);i.uniform4fv(this.addr,e)}function rv(i,t){let e=Nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ov(i,t){let e=Nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function av(i,t){let e=Nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cv(i,t){i.uniform1iv(this.addr,t)}function lv(i,t){i.uniform2iv(this.addr,t)}function hv(i,t){i.uniform3iv(this.addr,t)}function uv(i,t){i.uniform4iv(this.addr,t)}function fv(i,t){i.uniform1uiv(this.addr,t)}function dv(i,t){i.uniform2uiv(this.addr,t)}function pv(i,t){i.uniform3uiv(this.addr,t)}function mv(i,t){i.uniform4uiv(this.addr,t)}function gv(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lp,r[o])}function xv(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||up,r[o])}function vv(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fp,r[o])}function _v(i,t,e){let n=this.cache,s=t.length,r=gl(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hp,r[o])}function yv(i){switch(i){case 5126:return ev;case 35664:return nv;case 35665:return iv;case 35666:return sv;case 35674:return rv;case 35675:return ov;case 35676:return av;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return hv;case 35669:case 35673:return uv;case 5125:return fv;case 36294:return dv;case 36295:return pv;case 36296:return mv;case 35678:case 36198:case 36298:case 36306:case 35682:return gv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return _v}}var mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tv(e.type)}},gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yv(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function Jd(i,t){i.seq.push(t),i.map[t.id]=t}function Mv(i,t,e){let n=i.name,s=n.length;for(pu.lastIndex=0;;){let r=pu.exec(n),o=pu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jd(e,c===void 0?new mu(a,i,t):new gu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new xu(a),Jd(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Mv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function jd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bv=37297,Sv=0;function Ev(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Qd=new we;function wv(i){Fe._getMatrix(Qd,Fe.workingColorSpace,i);let t=`mat3( ${Qd.elements.map(e=>e.toFixed(4))} )`;switch(Fe.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ev(i.getShaderSource(t),a)}else return r}function Tv(i,t){let e=wv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Av(i,t){let e;switch(t){case fd:e="Linear";break;case dd:e="Reinhard";break;case pd:e="Cineon";break;case md:e="ACESFilmic";break;case xd:e="AgX";break;case wc:e="Neutral";break;case gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dl=new B;function Rv(){Fe.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function Iv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Jo(i){return i!==""}function ep(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(Lv,Fv)}var Dv=new Map;function Fv(i,t){let e=Te[t];if(e===void 0){let n=Dv.get(t);if(n!==void 0)e=Te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vu(e)}var Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(Nv,Uv)}function Uv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Bv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Ov(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ws:case Xs:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Xs:t="ENVMAP_MODE_REFRACTION";break}return t}function kv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case hd:t="ENVMAP_BLENDING_MIX";break;case ud:t="ENVMAP_BLENDING_ADD";break}return t}function Hv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Vv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Bv(e),c=Ov(e),h=zv(e),u=kv(e),d=Hv(e),f=Cv(e),g=Iv(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jo).join(`
`),p.length>0&&(p+=`
`)):(m=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),p=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Te.tonemapping_pars_fragment:"",e.toneMapping!==yi?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,Tv("linearToOutputTexel",e.outputColorSpace),Rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jo).join(`
`)),o=vu(o),o=ep(o,e),o=np(o,e),a=vu(a),a=ep(a,e),a=np(a,e),o=ip(o),a=ip(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+o,v=S+p+a,w=jd(s,s.VERTEX_SHADER,y),T=jd(s,s.FRAGMENT_SHADER,v);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(w)||"",K=s.getShaderInfoLog(T)||"",U=F.trim(),N=G.trim(),$=K.trim(),et=!0,lt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{let L=tp(s,w,"vertex"),q=tp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+L+`
`+q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||$==="")&&(lt=!1);lt&&(P.diagnostics={runnable:et,programLog:U,vertexShader:{log:N,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(w),s.deleteShader(T),A=new Fr(s,x),M=Pv(s,x)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,bv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var Gv=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yu(t),e.set(t,n)),n}},yu=class{constructor(t){this.id=Gv++,this.code=t,this.usedTimes=0}};function Wv(i,t,e,n,s,r,o){let a=new Mr,l=new _u,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,P,F,G){let K=F.fog,U=G.geometry,N=M.isMeshStandardMaterial?F.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||N),et=$&&$.mapping===Xo?$.image.height:null,lt=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let L=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,q=L!==void 0?L.length:0,at=0;U.morphAttributes.position!==void 0&&(at=1),U.morphAttributes.normal!==void 0&&(at=2),U.morphAttributes.color!==void 0&&(at=3);let Q,J,nt,z;if(lt){let Se=Ci[lt];Q=Se.vertexShader,J=Se.fragmentShader}else Q=M.vertexShader,J=M.fragmentShader,l.update(M),nt=l.getVertexShaderID(M),z=l.getFragmentShaderID(M);let rt=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ft=G.isInstancedMesh===!0,Y=G.isBatchedMesh===!0,ct=!!M.map,_t=!!M.matcap,R=!!$,V=!!M.aoMap,Z=!!M.lightMap,ut=!!M.bumpMap,mt=!!M.normalMap,Tt=!!M.displacementMap,bt=!!M.emissiveMap,ft=!!M.metalnessMap,Lt=!!M.roughnessMap,ne=M.anisotropy>0,I=M.clearcoat>0,b=M.dispersion>0,X=M.iridescence>0,dt=M.sheen>0,Dt=M.transmission>0,vt=ne&&!!M.anisotropyMap,te=I&&!!M.clearcoatMap,Vt=I&&!!M.clearcoatNormalMap,se=I&&!!M.clearcoatRoughnessMap,$t=X&&!!M.iridescenceMap,Nt=X&&!!M.iridescenceThicknessMap,ht=dt&&!!M.sheenColorMap,It=dt&&!!M.sheenRoughnessMap,Ut=!!M.specularMap,wt=!!M.specularColorMap,oe=!!M.specularIntensityMap,k=Dt&&!!M.transmissionMap,Ot=Dt&&!!M.thicknessMap,zt=!!M.gradientMap,qt=!!M.alphaMap,kt=M.alphaTest>0,Mt=!!M.alphaHash,jt=!!M.extensions,ue=yi;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ue=i.toneMapping);let De={shaderID:lt,shaderType:M.type,shaderName:M.name,vertexShader:Q,fragmentShader:J,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Y,batchingColor:Y&&G._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&G.instanceColor!==null,instancingMorph:Ft&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Vn,alphaToCoverage:!!M.alphaToCoverage,map:ct,matcap:_t,envMap:R,envMapMode:R&&$.mapping,envMapCubeUVHeight:et,aoMap:V,lightMap:Z,bumpMap:ut,normalMap:mt,displacementMap:d&&Tt,emissiveMap:bt,normalMapObjectSpace:mt&&M.normalMapType===bd,normalMapTangentSpace:mt&&M.normalMapType===hl,metalnessMap:ft,roughnessMap:Lt,anisotropy:ne,anisotropyMap:vt,clearcoat:I,clearcoatMap:te,clearcoatNormalMap:Vt,clearcoatRoughnessMap:se,dispersion:b,iridescence:X,iridescenceMap:$t,iridescenceThicknessMap:Nt,sheen:dt,sheenColorMap:ht,sheenRoughnessMap:It,specularMap:Ut,specularColorMap:wt,specularIntensityMap:oe,transmission:Dt,transmissionMap:k,thicknessMap:Ot,gradientMap:zt,opaque:M.transparent===!1&&M.blending===Ls&&M.alphaToCoverage===!1,alphaMap:qt,alphaTest:kt,alphaHash:Mt,combine:M.combine,mapUv:ct&&x(M.map.channel),aoMapUv:V&&x(M.aoMap.channel),lightMapUv:Z&&x(M.lightMap.channel),bumpMapUv:ut&&x(M.bumpMap.channel),normalMapUv:mt&&x(M.normalMap.channel),displacementMapUv:Tt&&x(M.displacementMap.channel),emissiveMapUv:bt&&x(M.emissiveMap.channel),metalnessMapUv:ft&&x(M.metalnessMap.channel),roughnessMapUv:Lt&&x(M.roughnessMap.channel),anisotropyMapUv:vt&&x(M.anisotropyMap.channel),clearcoatMapUv:te&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(M.sheenRoughnessMap.channel),specularMapUv:Ut&&x(M.specularMap.channel),specularColorMapUv:wt&&x(M.specularColorMap.channel),specularIntensityMapUv:oe&&x(M.specularIntensityMap.channel),transmissionMapUv:k&&x(M.transmissionMap.channel),thicknessMapUv:Ot&&x(M.thicknessMap.channel),alphaMapUv:qt&&x(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(mt||ne),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!U.attributes.uv&&(ct||qt),fog:!!K,useFog:M.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:G.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:at,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ct&&M.map.isVideoTexture===!0&&Fe.getTransfer(M.map.colorSpace)===ke,decodeVideoTextureEmissive:bt&&M.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(M.emissiveMap.colorSpace)===ke,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ri,flipSided:M.side===Fn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:jt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&M.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)_.push(P),_.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(S(_,M),y(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function S(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function y(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let _=g[M.type],P;if(_){let F=Ci[_];P=Dd.clone(F.uniforms)}else P=M.uniforms;return P}function w(M,_){let P;for(let F=0,G=h.length;F<G;F++){let K=h[F];if(K.cacheKey===_){P=K,++P.usedTimes;break}}return P===void 0&&(P=new Vv(i,_,M,r),h.push(P)),P}function T(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:A}}function Xv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function op(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||qv),n.length>1&&n.sort(d||rp),s.length>1&&s.sort(d||rp)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Yv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new op,i.set(n,[o])):s>=r.length?(o=new op,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ae};break;case"SpotLight":e={position:new B,direction:new B,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function $v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kv=0;function Jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jv(i){let t=new Zv,e=$v(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new ye,o=new ye;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,y=0,v=0,w=0,T=0,C=0;c.sort(Jv);for(let M=0,_=c.length;M<_;M++){let P=c[M],F=P.color,G=P.intensity,K=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*G,u+=F.g*G,d+=F.b*G;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],G);C++}else if(P.isDirectionalLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,et=e.get(P);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,n.directionalShadow[f]=et,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=P.shadow.matrix,S++}n.directional[f]=N,f++}else if(P.isSpotLight){let N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(F).multiplyScalar(G),N.distance=K,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[x]=N;let $=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,$.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=$.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,n.spotShadow[x]=et,n.spotShadowMap[x]=U,v++}x++}else if(P.isRectAreaLight){let N=t.get(P);N.color.copy(F).multiplyScalar(G),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=N,m++}else if(P.isPointLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let $=P.shadow,et=e.get(P);et.shadowIntensity=$.intensity,et.shadowBias=$.bias,et.shadowNormalBias=$.normalBias,et.shadowRadius=$.radius,et.shadowMapSize=$.mapSize,et.shadowCameraNear=$.camera.near,et.shadowCameraFar=$.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=N,g++}else if(P.isHemisphereLight){let N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(G),N.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qt.LTC_FLOAT_1,n.rectAreaLTC2=Qt.LTC_FLOAT_2):(n.rectAreaLTC1=Qt.LTC_HALF_1,n.rectAreaLTC2=Qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==S||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==w||A.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=S,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=w,A.numLightProbes=C,n.version=Kv++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ap(i){let t=new jv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Qv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ap(i),t.set(s,[a])):r>=o.length?(a=new ap(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`;function n_(i,t,e){let n=new Er,s=new Gt,r=new Gt,o=new Re,a=new sc({depthPacking:Md}),l=new rc,c={},h=e.maxTextureSize,u={[Vi]:Fn,[Fn]:Vi,[Ri]:Ri},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(T,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Xi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=p!==Ai&&this.type===Ai,K=p===Ai&&this.type!==Ai;for(let U=0,N=T.length;U<N;U++){let $=T[U],et=$.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let lt=et.getFrameExtents();if(s.multiply(lt),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,et.mapSize.y=r.y)),et.map===null||G===!0||K===!0){let q=this.type!==Ai?{minFilter:kn,magFilter:kn}:{};et.map!==null&&et.map.dispose(),et.map=new Ei(s.x,s.y,q),et.map.texture.name=$.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();let L=et.getViewportCount();for(let q=0;q<L;q++){let at=et.getViewport(q);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),F.viewport(o),et.updateMatrices($,q),n=et.getFrustum(),v(C,A,et.camera,$,this.type)}et.isPointLightShadow!==!0&&this.type===Ai&&S(et,A),et.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,P)};function S(T,C){let A=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ei(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,A,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,A,f,x,null)}function y(T,C,A,M){let _=null,P=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)_=P;else if(_=A.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let F=_.uuid,G=C.uuid,K=c[F];K===void 0&&(K={},c[F]=K);let U=K[G];U===void 0&&(U=_.clone(),K[G]=U,C.addEventListener("dispose",w)),_=U}if(_.visible=C.visible,_.wireframe=C.wireframe,M===Ai?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,A.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=i.properties.get(_);F.light=A}return _}function v(T,C,A,M,_){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===Ai)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let G=t.update(T),K=T.material;if(Array.isArray(K)){let U=G.groups;for(let N=0,$=U.length;N<$;N++){let et=U[N],lt=K[et.materialIndex];if(lt&&lt.visible){let L=y(T,lt,M,_);T.onBeforeShadow(i,T,C,A,G,L,et),i.renderBufferDirect(A,null,G,L,T,et),T.onAfterShadow(i,T,C,A,G,L,et)}}}else if(K.visible){let U=y(T,K,M,_);T.onBeforeShadow(i,T,C,A,G,U,null),i.renderBufferDirect(A,null,G,U,T,null),T.onAfterShadow(i,T,C,A,G,U,null)}}let F=T.children;for(let G=0,K=F.length;G<K;G++)v(F[G],C,A,M,_)}function w(T){T.target.removeEventListener("dispose",w);for(let A in c){let M=c[A],_=T.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var i_={[xc]:vc,[_c]:bc,[yc]:Sc,[Ds]:Mc,[vc]:xc,[bc]:_c,[Sc]:yc,[Mc]:Ds};function s_(i,t){function e(){let k=!1,Ot=new Re,zt=null,qt=new Re(0,0,0,0);return{setMask:function(kt){zt!==kt&&!k&&(i.colorMask(kt,kt,kt,kt),zt=kt)},setLocked:function(kt){k=kt},setClear:function(kt,Mt,jt,ue,De){De===!0&&(kt*=ue,Mt*=ue,jt*=ue),Ot.set(kt,Mt,jt,ue),qt.equals(Ot)===!1&&(i.clearColor(kt,Mt,jt,ue),qt.copy(Ot))},reset:function(){k=!1,zt=null,qt.set(-1,0,0,0)}}}function n(){let k=!1,Ot=!1,zt=null,qt=null,kt=null;return{setReversed:function(Mt){if(Ot!==Mt){let jt=t.get("EXT_clip_control");Mt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Ot=Mt;let ue=kt;kt=null,this.setClear(ue)}},getReversed:function(){return Ot},setTest:function(Mt){Mt?rt(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Mt){zt!==Mt&&!k&&(i.depthMask(Mt),zt=Mt)},setFunc:function(Mt){if(Ot&&(Mt=i_[Mt]),qt!==Mt){switch(Mt){case xc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case _c:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qt=Mt}},setLocked:function(Mt){k=Mt},setClear:function(Mt){kt!==Mt&&(Ot&&(Mt=1-Mt),i.clearDepth(Mt),kt=Mt)},reset:function(){k=!1,zt=null,qt=null,kt=null,Ot=!1}}}function s(){let k=!1,Ot=null,zt=null,qt=null,kt=null,Mt=null,jt=null,ue=null,De=null;return{setTest:function(Se){k||(Se?rt(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Se){Ot!==Se&&!k&&(i.stencilMask(Se),Ot=Se)},setFunc:function(Se,Qe,bn){(zt!==Se||qt!==Qe||kt!==bn)&&(i.stencilFunc(Se,Qe,bn),zt=Se,qt=Qe,kt=bn)},setOp:function(Se,Qe,bn){(Mt!==Se||jt!==Qe||ue!==bn)&&(i.stencilOp(Se,Qe,bn),Mt=Se,jt=Qe,ue=bn)},setLocked:function(Se){k=Se},setClear:function(Se){De!==Se&&(i.clearStencil(Se),De=Se)},reset:function(){k=!1,Ot=null,zt=null,qt=null,kt=null,Mt=null,jt=null,ue=null,De=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,y=null,v=null,w=null,T=null,C=new ae(0,0,0),A=0,M=!1,_=null,P=null,F=null,G=null,K=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,$=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(et)[1]),N=$>=1):et.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),N=$>=2);let lt=null,L={},q=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),Q=new Re().fromArray(q),J=new Re().fromArray(at);function nt(k,Ot,zt,qt){let kt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(k,Mt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<zt;jt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(Ot+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return Mt}let z={};z[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Ds),ut(!1),mt(Vh),rt(i.CULL_FACE),V(Xi);function rt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function xt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ft(k,Ot){return u[k]!==Ot?(i.bindFramebuffer(k,Ot),u[k]=Ot,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ot),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Y(k,Ot){let zt=f,qt=!1;if(k){zt=d.get(Ot),zt===void 0&&(zt=[],d.set(Ot,zt));let kt=k.textures;if(zt.length!==kt.length||zt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,jt=kt.length;Mt<jt;Mt++)zt[Mt]=i.COLOR_ATTACHMENT0+Mt;zt.length=kt.length,qt=!0}}else zt[0]!==i.BACK&&(zt[0]=i.BACK,qt=!0);qt&&i.drawBuffers(zt)}function ct(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let _t={[cs]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};_t[$f]=i.MIN,_t[Kf]=i.MAX;let R={[Jf]:i.ZERO,[jf]:i.ONE,[Qf]:i.SRC_COLOR,[Ha]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[ed]:i.DST_ALPHA,[td]:i.ONE_MINUS_SRC_COLOR,[Va]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ad]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function V(k,Ot,zt,qt,kt,Mt,jt,ue,De,Se){if(k===Xi){x===!0&&(xt(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),k!==qf){if(k!==m||Se!==M){if((p!==cs||v!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,v=cs),Se)switch(k){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wh:i.blendFunc(i.ONE,i.ONE);break;case Xh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,y=null,w=null,T=null,C.set(0,0,0),A=0,m=k,M=Se}return}kt=kt||Ot,Mt=Mt||zt,jt=jt||qt,(Ot!==p||kt!==v)&&(i.blendEquationSeparate(_t[Ot],_t[kt]),p=Ot,v=kt),(zt!==S||qt!==y||Mt!==w||jt!==T)&&(i.blendFuncSeparate(R[zt],R[qt],R[Mt],R[jt]),S=zt,y=qt,w=Mt,T=jt),(ue.equals(C)===!1||De!==A)&&(i.blendColor(ue.r,ue.g,ue.b,De),C.copy(ue),A=De),m=k,M=!1}function Z(k,Ot){k.side===Ri?xt(i.CULL_FACE):rt(i.CULL_FACE);let zt=k.side===Fn;Ot&&(zt=!zt),ut(zt),k.blending===Ls&&k.transparent===!1?V(Xi):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let qt=k.stencilWrite;a.setTest(qt),qt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),bt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(k){_!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),_=k)}function mt(k){k!==Wf?(rt(i.CULL_FACE),k!==P&&(k===Vh?i.cullFace(i.BACK):k===Xf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),P=k}function Tt(k){k!==F&&(N&&i.lineWidth(k),F=k)}function bt(k,Ot,zt){k?(rt(i.POLYGON_OFFSET_FILL),(G!==Ot||K!==zt)&&(i.polygonOffset(Ot,zt),G=Ot,K=zt)):xt(i.POLYGON_OFFSET_FILL)}function ft(k){k?rt(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Lt(k){k===void 0&&(k=i.TEXTURE0+U-1),lt!==k&&(i.activeTexture(k),lt=k)}function ne(k,Ot,zt){zt===void 0&&(lt===null?zt=i.TEXTURE0+U-1:zt=lt);let qt=L[zt];qt===void 0&&(qt={type:void 0,texture:void 0},L[zt]=qt),(qt.type!==k||qt.texture!==Ot)&&(lt!==zt&&(i.activeTexture(zt),lt=zt),i.bindTexture(k,Ot||z[k]),qt.type=k,qt.texture=Ot)}function I(){let k=L[lt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(k){Q.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Q.copy(k))}function It(k){J.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function Ut(k,Ot){let zt=c.get(Ot);zt===void 0&&(zt=new WeakMap,c.set(Ot,zt));let qt=zt.get(k);qt===void 0&&(qt=i.getUniformBlockIndex(Ot,k.name),zt.set(k,qt))}function wt(k,Ot){let qt=c.get(Ot).get(k);l.get(Ot)!==qt&&(i.uniformBlockBinding(Ot,qt,k.__bindingPointIndex),l.set(Ot,qt))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,L={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,y=null,v=null,w=null,T=null,C=new ae(0,0,0),A=0,M=!1,_=null,P=null,F=null,G=null,K=null,Q.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:xt,bindFramebuffer:Ft,drawBuffers:Y,useProgram:ct,setBlending:V,setMaterial:Z,setFlipSided:ut,setCullFace:mt,setLineWidth:Tt,setPolygonOffset:bt,setScissorTest:ft,activeTexture:Lt,bindTexture:ne,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:X,texImage2D:$t,texImage3D:Nt,updateUBOMapping:Ut,uniformBlockBinding:wt,texStorage2D:Vt,texStorage3D:se,texSubImage2D:dt,texSubImage3D:Dt,compressedTexSubImage2D:vt,compressedTexSubImage3D:te,scissor:ht,viewport:It,reset:oe}}function r_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return f?new OffscreenCanvas(I,b):_o("canvas")}function x(I,b,X){let dt=1,Dt=ne(I);if((Dt.width>X||Dt.height>X)&&(dt=X/Math.max(Dt.width,Dt.height)),dt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let vt=Math.floor(dt*Dt.width),te=Math.floor(dt*Dt.height);u===void 0&&(u=g(vt,te));let Vt=b?g(vt,te):u;return Vt.width=vt,Vt.height=te,Vt.getContext("2d").drawImage(I,0,0,vt,te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Dt.width+"x"+Dt.height+") to ("+vt+"x"+te+")."),Vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Dt.width+"x"+Dt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,b,X,dt,Dt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt=b;if(b===i.RED&&(X===i.FLOAT&&(vt=i.R32F),X===i.HALF_FLOAT&&(vt=i.R16F),X===i.UNSIGNED_BYTE&&(vt=i.R8)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.R8UI),X===i.UNSIGNED_SHORT&&(vt=i.R16UI),X===i.UNSIGNED_INT&&(vt=i.R32UI),X===i.BYTE&&(vt=i.R8I),X===i.SHORT&&(vt=i.R16I),X===i.INT&&(vt=i.R32I)),b===i.RG&&(X===i.FLOAT&&(vt=i.RG32F),X===i.HALF_FLOAT&&(vt=i.RG16F),X===i.UNSIGNED_BYTE&&(vt=i.RG8)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.RG8UI),X===i.UNSIGNED_SHORT&&(vt=i.RG16UI),X===i.UNSIGNED_INT&&(vt=i.RG32UI),X===i.BYTE&&(vt=i.RG8I),X===i.SHORT&&(vt=i.RG16I),X===i.INT&&(vt=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),X===i.UNSIGNED_INT&&(vt=i.RGB32UI),X===i.BYTE&&(vt=i.RGB8I),X===i.SHORT&&(vt=i.RGB16I),X===i.INT&&(vt=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),X===i.UNSIGNED_INT&&(vt=i.RGBA32UI),X===i.BYTE&&(vt=i.RGBA8I),X===i.SHORT&&(vt=i.RGBA16I),X===i.INT&&(vt=i.RGBA32I)),b===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),b===i.RGBA){let te=Dt?go:Fe.getTransfer(dt);X===i.FLOAT&&(vt=i.RGBA32F),X===i.HALF_FLOAT&&(vt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(vt=te===ke?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function v(I,b){let X;return I?b===null||b===ps||b===Ir?X=i.DEPTH24_STENCIL8:b===ai?X=i.DEPTH32F_STENCIL8:b===Rr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ps||b===Ir?X=i.DEPTH_COMPONENT24:b===ai?X=i.DEPTH_COMPONENT32F:b===Rr&&(X=i.DEPTH_COMPONENT16),X}function w(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==kn&&I.minFilter!==Hn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function T(I){let b=I.target;b.removeEventListener("dispose",T),A(b),b.isVideoTexture&&h.delete(b)}function C(I){let b=I.target;b.removeEventListener("dispose",C),_(b)}function A(I){let b=n.get(I);if(b.__webglInit===void 0)return;let X=I.source,dt=d.get(X);if(dt){let Dt=dt[b.__cacheKey];Dt.usedTimes--,Dt.usedTimes===0&&M(I),Object.keys(dt).length===0&&d.delete(X)}n.remove(I)}function M(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let X=I.source,dt=d.get(X);delete dt[b.__cacheKey],o.memory.textures--}function _(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(b.__webglFramebuffer[dt]))for(let Dt=0;Dt<b.__webglFramebuffer[dt].length;Dt++)i.deleteFramebuffer(b.__webglFramebuffer[dt][Dt]);else i.deleteFramebuffer(b.__webglFramebuffer[dt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[dt])}else{if(Array.isArray(b.__webglFramebuffer))for(let dt=0;dt<b.__webglFramebuffer.length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[dt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let dt=0;dt<b.__webglColorRenderbuffer.length;dt++)b.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[dt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=I.textures;for(let dt=0,Dt=X.length;dt<Dt;dt++){let vt=n.get(X[dt]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(X[dt])}n.remove(I)}let P=0;function F(){P=0}function G(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function K(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function U(I,b){let X=n.get(I);if(I.isVideoTexture&&ft(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let dt=I.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(X,I,b);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function N(I,b){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){z(X,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function $(I,b){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){z(X,I,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function et(I,b){let X=n.get(I);if(I.version>0&&X.__version!==I.version){rt(X,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let lt={[Ga]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},L={[kn]:i.NEAREST,[_d]:i.NEAREST_MIPMAP_NEAREST,[qo]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},q={[Sd]:i.NEVER,[Cd]:i.ALWAYS,[Ed]:i.LESS,[eu]:i.LEQUAL,[wd]:i.EQUAL,[Rd]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function at(I,b){if(b.type===ai&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Hn||b.magFilter===Rc||b.magFilter===qo||b.magFilter===oi||b.minFilter===Hn||b.minFilter===Rc||b.minFilter===qo||b.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,lt[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,lt[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,lt[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,L[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,L[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kn||b.minFilter!==qo&&b.minFilter!==oi||b.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Q(I,b){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",T));let dt=b.source,Dt=d.get(dt);Dt===void 0&&(Dt={},d.set(dt,Dt));let vt=K(b);if(vt!==I.__cacheKey){Dt[vt]===void 0&&(Dt[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Dt[vt].usedTimes++;let te=Dt[I.__cacheKey];te!==void 0&&(Dt[I.__cacheKey].usedTimes--,te.usedTimes===0&&M(b)),I.__cacheKey=vt,I.__webglTexture=Dt[vt].texture}return X}function J(I,b,X){return Math.floor(Math.floor(I/X)/b)}function nt(I,b,X,dt){let vt=I.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,X,dt,b.data);else{vt.sort((Nt,ht)=>Nt.start-ht.start);let te=0;for(let Nt=1;Nt<vt.length;Nt++){let ht=vt[te],It=vt[Nt],Ut=ht.start+ht.count,wt=J(It.start,b.width,4),oe=J(ht.start,b.width,4);It.start<=Ut+1&&wt===oe&&J(It.start+It.count-1,b.width,4)===wt?ht.count=Math.max(ht.count,It.start+It.count-ht.start):(++te,vt[te]=It)}vt.length=te+1;let Vt=i.getParameter(i.UNPACK_ROW_LENGTH),se=i.getParameter(i.UNPACK_SKIP_PIXELS),$t=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Nt=0,ht=vt.length;Nt<ht;Nt++){let It=vt[Nt],Ut=Math.floor(It.start/4),wt=Math.ceil(It.count/4),oe=Ut%b.width,k=Math.floor(Ut/b.width),Ot=wt,zt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,oe,k,Ot,zt,X,dt,b.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,se),i.pixelStorei(i.UNPACK_SKIP_ROWS,$t)}}function z(I,b,X){let dt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(dt=i.TEXTURE_3D);let Dt=Q(I,b),vt=b.source;e.bindTexture(dt,I.__webglTexture,i.TEXTURE0+X);let te=n.get(vt);if(vt.version!==te.__version||Dt===!0){e.activeTexture(i.TEXTURE0+X);let Vt=Fe.getPrimaries(Fe.workingColorSpace),se=b.colorSpace===qi?null:Fe.getPrimaries(b.colorSpace),$t=b.colorSpace===qi||Vt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Nt=x(b.image,!1,s.maxTextureSize);Nt=Lt(b,Nt);let ht=r.convert(b.format,b.colorSpace),It=r.convert(b.type),Ut=y(b.internalFormat,ht,It,b.colorSpace,b.isVideoTexture);at(dt,b);let wt,oe=b.mipmaps,k=b.isVideoTexture!==!0,Ot=te.__version===void 0||Dt===!0,zt=vt.dataReady,qt=w(b,Nt);if(b.isDepthTexture)Ut=v(b.format===Pr,b.type),Ot&&(k?e.texStorage2D(i.TEXTURE_2D,1,Ut,Nt.width,Nt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,Nt.width,Nt.height,0,ht,It,null));else if(b.isDataTexture)if(oe.length>0){k&&Ot&&e.texStorage2D(i.TEXTURE_2D,qt,Ut,oe[0].width,oe[0].height);for(let kt=0,Mt=oe.length;kt<Mt;kt++)wt=oe[kt],k?zt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,wt.width,wt.height,ht,It,wt.data):e.texImage2D(i.TEXTURE_2D,kt,Ut,wt.width,wt.height,0,ht,It,wt.data);b.generateMipmaps=!1}else k?(Ot&&e.texStorage2D(i.TEXTURE_2D,qt,Ut,Nt.width,Nt.height),zt&&nt(b,Nt,ht,It)):e.texImage2D(i.TEXTURE_2D,0,Ut,Nt.width,Nt.height,0,ht,It,Nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Ut,oe[0].width,oe[0].height,Nt.depth);for(let kt=0,Mt=oe.length;kt<Mt;kt++)if(wt=oe[kt],b.format!==ti)if(ht!==null)if(k){if(zt)if(b.layerUpdates.size>0){let jt=cu(wt.width,wt.height,b.format,b.type);for(let ue of b.layerUpdates){let De=wt.data.subarray(ue*jt/wt.data.BYTES_PER_ELEMENT,(ue+1)*jt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,ue,wt.width,wt.height,1,ht,De)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,wt.width,wt.height,Nt.depth,ht,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,kt,Ut,wt.width,wt.height,Nt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,wt.width,wt.height,Nt.depth,ht,It,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,kt,Ut,wt.width,wt.height,Nt.depth,0,ht,It,wt.data)}else{k&&Ot&&e.texStorage2D(i.TEXTURE_2D,qt,Ut,oe[0].width,oe[0].height);for(let kt=0,Mt=oe.length;kt<Mt;kt++)wt=oe[kt],b.format!==ti?ht!==null?k?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,kt,0,0,wt.width,wt.height,ht,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,kt,Ut,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?zt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,wt.width,wt.height,ht,It,wt.data):e.texImage2D(i.TEXTURE_2D,kt,Ut,wt.width,wt.height,0,ht,It,wt.data)}else if(b.isDataArrayTexture)if(k){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Ut,Nt.width,Nt.height,Nt.depth),zt)if(b.layerUpdates.size>0){let kt=cu(Nt.width,Nt.height,b.format,b.type);for(let Mt of b.layerUpdates){let jt=Nt.data.subarray(Mt*kt/Nt.data.BYTES_PER_ELEMENT,(Mt+1)*kt/Nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,Nt.width,Nt.height,1,ht,It,jt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Nt.width,Nt.height,Nt.depth,ht,It,Nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,Nt.width,Nt.height,Nt.depth,0,ht,It,Nt.data);else if(b.isData3DTexture)k?(Ot&&e.texStorage3D(i.TEXTURE_3D,qt,Ut,Nt.width,Nt.height,Nt.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Nt.width,Nt.height,Nt.depth,ht,It,Nt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,Nt.width,Nt.height,Nt.depth,0,ht,It,Nt.data);else if(b.isFramebufferTexture){if(Ot)if(k)e.texStorage2D(i.TEXTURE_2D,qt,Ut,Nt.width,Nt.height);else{let kt=Nt.width,Mt=Nt.height;for(let jt=0;jt<qt;jt++)e.texImage2D(i.TEXTURE_2D,jt,Ut,kt,Mt,0,ht,It,null),kt>>=1,Mt>>=1}}else if(oe.length>0){if(k&&Ot){let kt=ne(oe[0]);e.texStorage2D(i.TEXTURE_2D,qt,Ut,kt.width,kt.height)}for(let kt=0,Mt=oe.length;kt<Mt;kt++)wt=oe[kt],k?zt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,ht,It,wt):e.texImage2D(i.TEXTURE_2D,kt,Ut,ht,It,wt);b.generateMipmaps=!1}else if(k){if(Ot){let kt=ne(Nt);e.texStorage2D(i.TEXTURE_2D,qt,Ut,kt.width,kt.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,It,Nt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,ht,It,Nt);m(b)&&p(dt),te.__version=vt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function rt(I,b,X){if(b.image.length!==6)return;let dt=Q(I,b),Dt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let vt=n.get(Dt);if(Dt.version!==vt.__version||dt===!0){e.activeTexture(i.TEXTURE0+X);let te=Fe.getPrimaries(Fe.workingColorSpace),Vt=b.colorSpace===qi?null:Fe.getPrimaries(b.colorSpace),se=b.colorSpace===qi||te===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let $t=b.isCompressedTexture||b.image[0].isCompressedTexture,Nt=b.image[0]&&b.image[0].isDataTexture,ht=[];for(let Mt=0;Mt<6;Mt++)!$t&&!Nt?ht[Mt]=x(b.image[Mt],!0,s.maxCubemapSize):ht[Mt]=Nt?b.image[Mt].image:b.image[Mt],ht[Mt]=Lt(b,ht[Mt]);let It=ht[0],Ut=r.convert(b.format,b.colorSpace),wt=r.convert(b.type),oe=y(b.internalFormat,Ut,wt,b.colorSpace),k=b.isVideoTexture!==!0,Ot=vt.__version===void 0||dt===!0,zt=Dt.dataReady,qt=w(b,It);at(i.TEXTURE_CUBE_MAP,b);let kt;if($t){k&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,oe,It.width,It.height);for(let Mt=0;Mt<6;Mt++){kt=ht[Mt].mipmaps;for(let jt=0;jt<kt.length;jt++){let ue=kt[jt];b.format!==ti?Ut!==null?k?zt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,0,0,ue.width,ue.height,Ut,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,oe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,0,0,ue.width,ue.height,Ut,wt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt,oe,ue.width,ue.height,0,Ut,wt,ue.data)}}}else{if(kt=b.mipmaps,k&&Ot){kt.length>0&&qt++;let Mt=ne(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,oe,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Nt){k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ht[Mt].width,ht[Mt].height,Ut,wt,ht[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,oe,ht[Mt].width,ht[Mt].height,0,Ut,wt,ht[Mt].data);for(let jt=0;jt<kt.length;jt++){let De=kt[jt].image[Mt].image;k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,0,0,De.width,De.height,Ut,wt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,oe,De.width,De.height,0,Ut,wt,De.data)}}else{k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Ut,wt,ht[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,oe,Ut,wt,ht[Mt]);for(let jt=0;jt<kt.length;jt++){let ue=kt[jt];k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,0,0,Ut,wt,ue.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,jt+1,oe,Ut,wt,ue.image[Mt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),vt.__version=Dt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function xt(I,b,X,dt,Dt,vt){let te=r.convert(X.format,X.colorSpace),Vt=r.convert(X.type),se=y(X.internalFormat,te,Vt,X.colorSpace),$t=n.get(b),Nt=n.get(X);if(Nt.__renderTarget=b,!$t.__hasExternalTextures){let ht=Math.max(1,b.width>>vt),It=Math.max(1,b.height>>vt);Dt===i.TEXTURE_3D||Dt===i.TEXTURE_2D_ARRAY?e.texImage3D(Dt,vt,se,ht,It,b.depth,0,te,Vt,null):e.texImage2D(Dt,vt,se,ht,It,0,te,Vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Dt,Nt.__webglTexture,0,Tt(b)):(Dt===i.TEXTURE_2D||Dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,Dt,Nt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(I,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let dt=b.depthTexture,Dt=dt&&dt.isDepthTexture?dt.type:null,vt=v(b.stencilBuffer,Dt),te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=Tt(b);bt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt,vt,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,vt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,vt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,I)}else{let dt=b.textures;for(let Dt=0;Dt<dt.length;Dt++){let vt=dt[Dt],te=r.convert(vt.format,vt.colorSpace),Vt=r.convert(vt.type),se=y(vt.internalFormat,te,Vt,vt.colorSpace),$t=Tt(b);X&&bt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,se,b.width,b.height):bt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,se,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let dt=n.get(b.depthTexture);dt.__renderTarget=b,(!dt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);let Dt=dt.__webglTexture,vt=Tt(b);if(b.depthTexture.format===vr)bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Dt,0);else if(b.depthTexture.format===Pr)bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Dt,0);else throw new Error("Unknown depthTexture format")}function ct(I){let b=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let dt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),dt){let Dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,dt.removeEventListener("dispose",Dt)};dt.addEventListener("dispose",Dt),b.__depthDisposeCallback=Dt}b.__boundDepthTexture=dt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let dt=I.texture.mipmaps;dt&&dt.length>0?Y(b.__webglFramebuffer[0],I):Y(b.__webglFramebuffer,I)}else if(X){b.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[dt]),b.__webglDepthbuffer[dt]===void 0)b.__webglDepthbuffer[dt]=i.createRenderbuffer(),Ft(b.__webglDepthbuffer[dt],I,!1);else{let Dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,vt)}}else{let dt=I.texture.mipmaps;if(dt&&dt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ft(b.__webglDepthbuffer,I,!1);else{let Dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,vt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(I,b,X){let dt=n.get(I);b!==void 0&&xt(dt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ct(I)}function R(I){let b=I.texture,X=n.get(I),dt=n.get(b);I.addEventListener("dispose",C);let Dt=I.textures,vt=I.isWebGLCubeRenderTarget===!0,te=Dt.length>1;if(te||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=b.version,o.memory.textures++),vt){X.__webglFramebuffer=[];for(let Vt=0;Vt<6;Vt++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[Vt]=[];for(let se=0;se<b.mipmaps.length;se++)X.__webglFramebuffer[Vt][se]=i.createFramebuffer()}else X.__webglFramebuffer[Vt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let Vt=0;Vt<b.mipmaps.length;Vt++)X.__webglFramebuffer[Vt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(te)for(let Vt=0,se=Dt.length;Vt<se;Vt++){let $t=n.get(Dt[Vt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&bt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Vt=0;Vt<Dt.length;Vt++){let se=Dt[Vt];X.__webglColorRenderbuffer[Vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Vt]);let $t=r.convert(se.format,se.colorSpace),Nt=r.convert(se.type),ht=y(se.internalFormat,$t,Nt,se.colorSpace,I.isXRRenderTarget===!0),It=Tt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,ht,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,X.__webglColorRenderbuffer[Vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),at(i.TEXTURE_CUBE_MAP,b);for(let Vt=0;Vt<6;Vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)xt(X.__webglFramebuffer[Vt][se],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,se);else xt(X.__webglFramebuffer[Vt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(te){for(let Vt=0,se=Dt.length;Vt<se;Vt++){let $t=Dt[Vt],Nt=n.get($t),ht=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Nt.__webglTexture),at(ht,$t),xt(X.__webglFramebuffer,I,$t,i.COLOR_ATTACHMENT0+Vt,ht,0),m($t)&&p(ht)}e.unbindTexture()}else{let Vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Vt,dt.__webglTexture),at(Vt,b),b.mipmaps&&b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)xt(X.__webglFramebuffer[se],I,b,i.COLOR_ATTACHMENT0,Vt,se);else xt(X.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,Vt,0);m(b)&&p(Vt),e.unbindTexture()}I.depthBuffer&&ct(I)}function V(I){let b=I.textures;for(let X=0,dt=b.length;X<dt;X++){let Dt=b[X];if(m(Dt)){let vt=S(I),te=n.get(Dt).__webglTexture;e.bindTexture(vt,te),p(vt),e.unbindTexture()}}}let Z=[],ut=[];function mt(I){if(I.samples>0){if(bt(I)===!1){let b=I.textures,X=I.width,dt=I.height,Dt=i.COLOR_BUFFER_BIT,vt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(I),Vt=b.length>1;if(Vt)for(let $t=0;$t<b.length;$t++)e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer);let se=I.texture.mipmaps;se&&se.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let $t=0;$t<b.length;$t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Dt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Dt|=i.STENCIL_BUFFER_BIT)),Vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[$t]);let Nt=n.get(b[$t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,X,dt,0,0,X,dt,Dt,i.NEAREST),l===!0&&(Z.length=0,ut.length=0,Z.push(i.COLOR_ATTACHMENT0+$t),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Z.push(vt),ut.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Vt)for(let $t=0;$t<b.length;$t++){e.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,te.__webglColorRenderbuffer[$t]);let Nt=n.get(b[$t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Tt(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ft(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Lt(I,b){let X=I.colorSpace,dt=I.format,Dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Vn&&X!==qi&&(Fe.getTransfer(X)===ke?(dt!==ti||Dt!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function ne(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=F,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=$,this.setTextureCube=et,this.rebindTextures=_t,this.setupRenderTarget=R,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=bt}function o_(i,t){function e(n,s=qi){let r,o=Fe.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===ti)return i.RGBA;if(n===vr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===Dc)return i.RED_INTEGER;if(n===tu)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Yo||n===Zo||n===$o||n===Ko)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Bc||n===Oc||n===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Hc||n===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kc||n===Hc)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c||n===Kc||n===Jc||n===jc||n===Qc||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===sl||n===rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===il)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var a_=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new To(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:a_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Mu,p={},S=e.getContextAttributes(),y=null,v=null,w=[],T=[],C=new Gt,A=null,M=new gn;M.viewport=new Re;let _=new gn;_.viewport=new Re;let P=[M,_],F=new mc,G=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let rt=w[z];return rt===void 0&&(rt=new br,w[z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(z){let rt=w[z];return rt===void 0&&(rt=new br,w[z]=rt),rt.getGripSpace()},this.getHand=function(z){let rt=w[z];return rt===void 0&&(rt=new br,w[z]=rt),rt.getHandSpace()};function U(z){let rt=T.indexOf(z.inputSource);if(rt===-1)return;let xt=w[rt];xt!==void 0&&(xt.update(z.inputSource,z.frame,c||o),xt.dispatchEvent({type:z.type,data:z.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",$);for(let z=0;z<w.length;z++){let rt=T[z];rt!==null&&(T[z]=null,w[z].disconnect(rt))}G=null,K=null,m.reset();for(let z in p)delete p[z];t.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Ft=null,Y=null;S.depth&&(Y=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=S.stencil?Pr:vr,Ft=S.stencil?Ir:ps);let ct={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ei(d.textureWidth,d.textureHeight,{format:ti,type:Mi,depthTexture:new wo(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ei(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(z){for(let rt=0;rt<z.removed.length;rt++){let xt=z.removed[rt],Ft=T.indexOf(xt);Ft>=0&&(T[Ft]=null,w[Ft].disconnect(xt))}for(let rt=0;rt<z.added.length;rt++){let xt=z.added[rt],Ft=T.indexOf(xt);if(Ft===-1){for(let ct=0;ct<w.length;ct++)if(ct>=T.length){T.push(xt),Ft=ct;break}else if(T[ct]===null){T[ct]=xt,Ft=ct;break}if(Ft===-1)break}let Y=w[Ft];Y&&Y.connect(xt)}}let et=new B,lt=new B;function L(z,rt,xt){et.setFromMatrixPosition(rt.matrixWorld),lt.setFromMatrixPosition(xt.matrixWorld);let Ft=et.distanceTo(lt),Y=rt.projectionMatrix.elements,ct=xt.projectionMatrix.elements,_t=Y[14]/(Y[10]-1),R=Y[14]/(Y[10]+1),V=(Y[9]+1)/Y[5],Z=(Y[9]-1)/Y[5],ut=(Y[8]-1)/Y[0],mt=(ct[8]+1)/ct[0],Tt=_t*ut,bt=_t*mt,ft=Ft/(-ut+mt),Lt=ft*-ut;if(rt.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Lt),z.translateZ(ft),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Y[10]===-1)z.projectionMatrix.copy(rt.projectionMatrix),z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let ne=_t+ft,I=R+ft,b=Tt-Lt,X=bt+(Ft-Lt),dt=V*R/I*ne,Dt=Z*R/I*ne;z.projectionMatrix.makePerspective(b,X,dt,Dt,ne,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function q(z,rt){rt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(rt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let rt=z.near,xt=z.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),F.near=_.near=M.near=rt,F.far=_.far=M.far=xt,(G!==F.near||K!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),G=F.near,K=F.far),F.layers.mask=z.layers.mask|6,M.layers.mask=F.layers.mask&3,_.layers.mask=F.layers.mask&5;let Ft=z.parent,Y=F.cameras;q(F,Ft);for(let ct=0;ct<Y.length;ct++)q(Y[ct],Ft);Y.length===2?L(F,M,_):F.projectionMatrix.copy(M.projectionMatrix),at(z,F,Ft)};function at(z,rt,xt){xt===null?z.matrix.copy(rt.matrixWorld):(z.matrix.copy(xt.matrixWorld),z.matrix.invert(),z.matrix.multiply(rt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(rt.projectionMatrix),z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=vo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(z){return p[z]};let Q=null;function J(z,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ft=!1;xt.length!==F.cameras.length&&(F.cameras.length=0,Ft=!0);for(let R=0;R<xt.length;R++){let V=xt[R],Z=null;if(f!==null)Z=f.getViewport(V);else{let mt=u.getViewSubImage(d,V);Z=mt.viewport,R===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let ut=P[R];ut===void 0&&(ut=new gn,ut.layers.enable(R),ut.viewport=new Re,P[R]=ut),ut.matrix.fromArray(V.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(V.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Z.x,Z.y,Z.width,Z.height),R===0&&(F.matrix.copy(ut.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ft===!0&&F.cameras.push(ut)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let R=u.getDepthInformation(xt[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Y&&Y.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let R=0;R<xt.length;R++){let V=xt[R].camera;if(V){let Z=p[V];Z||(Z=new To,p[V]=Z);let ut=u.getCameraImage(V);Z.sourceTexture=ut}}}}for(let xt=0;xt<w.length;xt++){let Ft=T[xt],Y=w[xt];Ft!==null&&Y!==void 0&&Y.update(Ft,rt,c||o)}Q&&Q(z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let nt=new cp;nt.setAnimationLoop(J),this.setAnimationLoop=function(z){Q=z},this.dispose=function(){}}},$s=new ln,l_=new ye;function h_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),y=S.envMap,v=S.envMapRotation;y&&(m.envMap.value=y,$s.copy(v),$s.x*=-1,$s.y*=-1,$s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler($s)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let v=y.program;n.uniformBlockBinding(S,v)}function c(S,y){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(S,w);let T=t.render.frame;r[S.id]!==T&&(d(S),r[S.id]=T)}function h(S){let y=u();S.__bindingPointIndex=y;let v=i.createBuffer(),w=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=s[S.id],v=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,C=v.length;T<C;T++){let A=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,_=A.length;M<_;M++){let P=A[M];if(f(P,T,M,w)===!0){let F=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],K=0;for(let U=0;U<G.length;U++){let N=G[U],$=x(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,F+K,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,K),K+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,v,w){let T=S.value,C=y+"_"+v;if(w[C]===void 0)return typeof T=="number"||typeof T=="boolean"?w[C]=T:w[C]=T.clone(),!0;{let A=w[C];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return w[C]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function g(S){let y=S.uniforms,v=0,w=16;for(let C=0,A=y.length;C<A;C++){let M=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,P=M.length;_<P;_++){let F=M[_],G=Array.isArray(F.value)?F.value:[F.value];for(let K=0,U=G.length;K<U;K++){let N=G[K],$=x(N),et=v%w,lt=et%$.boundary,L=et+lt;v+=lt,L!==0&&w-L<$.storage&&(v+=w-L),F.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=$.storage}}}let T=v%w;return T>0&&(v+=w-T),S.__size=v,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ml=class{constructor(t={}){let{canvas:e=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=en;let T=0,C=0,A=null,M=-1,_=null,P=new Re,F=new Re,G=null,K=new ae(0),U=0,N=e.width,$=e.height,et=1,lt=null,L=null,q=new Re(0,0,N,$),at=new Re(0,0,N,$),Q=!1,J=new Er,nt=!1,z=!1,rt=new ye,xt=new B,Ft=new Re,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function _t(){return A===null?et:1}let R=n;function V(E,H){return e.getContext(E,H)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),R===null){let H="webgl2";if(R=V(H,E),R===null)throw V(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Z,ut,mt,Tt,bt,ft,Lt,ne,I,b,X,dt,Dt,vt,te,Vt,se,$t,Nt,ht,It,Ut,wt,oe;function k(){Z=new C1(R),Z.init(),Ut=new o_(R,Z),ut=new b1(R,Z,t,Ut),mt=new s_(R,Z),ut.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),Tt=new L1(R),bt=new Xv,ft=new r_(R,Z,mt,bt,ut,Ut,Tt),Lt=new E1(v),ne=new R1(v),I=new O0(R),wt=new y1(R,I),b=new I1(R,I,Tt,wt),X=new F1(R,b,I,Tt),Nt=new D1(R,ut,ft),Vt=new S1(bt),dt=new Wv(v,Lt,ne,Z,ut,wt,Vt),Dt=new h_(v,bt),vt=new Yv,te=new Qv(Z),$t=new _1(v,Lt,ne,mt,X,f,l),se=new n_(v,X,ut),oe=new u_(R,Tt,ut,mt),ht=new M1(R,Z,Tt),It=new P1(R,Z,Tt),Tt.programs=dt.programs,v.capabilities=ut,v.extensions=Z,v.properties=bt,v.renderLists=vt,v.shadowMap=se,v.state=mt,v.info=Tt}k();let Ot=new bu(v,R);this.xr=Ot,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=Z.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Z.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(N,$,!1))},this.getSize=function(E){return E.set(N,$)},this.setSize=function(E,H,j=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,$=H,e.width=Math.floor(E*et),e.height=Math.floor(H*et),j===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(N*et,$*et).floor()},this.setDrawingBufferSize=function(E,H,j){N=E,$=H,et=j,e.width=Math.floor(E*j),e.height=Math.floor(H*j),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(q)},this.setViewport=function(E,H,j,W){E.isVector4?q.set(E.x,E.y,E.z,E.w):q.set(E,H,j,W),mt.viewport(P.copy(q).multiplyScalar(et).round())},this.getScissor=function(E){return E.copy(at)},this.setScissor=function(E,H,j,W){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,H,j,W),mt.scissor(F.copy(at).multiplyScalar(et).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(E){mt.setScissorTest(Q=E)},this.setOpaqueSort=function(E){lt=E},this.setTransparentSort=function(E){L=E},this.getClearColor=function(E){return E.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,j=!0){let W=0;if(E){let D=!1;if(A!==null){let it=A.texture.format;D=it===Nc||it===Fc||it===Dc}if(D){let it=A.texture.type,At=it===Mi||it===ps||it===Rr||it===Ir||it===Ic||it===Pc,Rt=$t.getClearColor(),Et=$t.getClearAlpha(),Xt=Rt.r,Wt=Rt.g,Kt=Rt.b;At?(g[0]=Xt,g[1]=Wt,g[2]=Kt,g[3]=Et,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Xt,x[1]=Wt,x[2]=Kt,x[3]=Et,R.clearBufferiv(R.COLOR,0,x))}else W|=R.COLOR_BUFFER_BIT}H&&(W|=R.DEPTH_BUFFER_BIT),j&&(W|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),$t.dispose(),vt.dispose(),te.dispose(),bt.dispose(),Lt.dispose(),ne.dispose(),X.dispose(),wt.dispose(),oe.dispose(),dt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",bn),Ot.removeEventListener("sessionend",Ni),tt.stop()};function zt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=Tt.autoReset,H=se.enabled,j=se.autoUpdate,W=se.needsUpdate,D=se.type;k(),Tt.autoReset=E,se.enabled=H,se.autoUpdate=j,se.needsUpdate=W,se.type=D}function kt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Mt(E){let H=E.target;H.removeEventListener("dispose",Mt),jt(H)}function jt(E){ue(E),bt.remove(E)}function ue(E){let H=bt.get(E).programs;H!==void 0&&(H.forEach(function(j){dt.releaseProgram(j)}),E.isShaderMaterial&&dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,j,W,D,it){H===null&&(H=Y);let At=D.isMesh&&D.matrixWorld.determinant()<0,Rt=Zt(E,H,j,W,D);mt.setMaterial(W,At);let Et=j.index,Xt=1;if(W.wireframe===!0){if(Et=b.getWireframeAttribute(j),Et===void 0)return;Xt=2}let Wt=j.drawRange,Kt=j.attributes.position,pe=Wt.start*Xt,Le=(Wt.start+Wt.count)*Xt;it!==null&&(pe=Math.max(pe,it.start*Xt),Le=Math.min(Le,(it.start+it.count)*Xt)),Et!==null?(pe=Math.max(pe,0),Le=Math.min(Le,Et.count)):Kt!=null&&(pe=Math.max(pe,0),Le=Math.min(Le,Kt.count));let We=Le-pe;if(We<0||We===1/0)return;wt.setup(D,W,Rt,j,Et);let Oe,Ge=ht;if(Et!==null&&(Oe=I.get(Et),Ge=It,Ge.setIndex(Oe)),D.isMesh)W.wireframe===!0?(mt.setLineWidth(W.wireframeLinewidth*_t()),Ge.setMode(R.LINES)):Ge.setMode(R.TRIANGLES);else if(D.isLine){let me=W.linewidth;me===void 0&&(me=1),mt.setLineWidth(me*_t()),D.isLineSegments?Ge.setMode(R.LINES):D.isLineLoop?Ge.setMode(R.LINE_LOOP):Ge.setMode(R.LINE_STRIP)}else D.isPoints?Ge.setMode(R.POINTS):D.isSprite&&Ge.setMode(R.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)_r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ge.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Ge.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let me=D._multiDrawStarts,Ze=D._multiDrawCounts,Ue=D._multiDrawCount,Xn=Et?I.get(Et).bytesPerElement:1,ir=bt.get(W).currentProgram.getUniforms();for(let qn=0;qn<Ue;qn++)ir.setValue(R,"_gl_DrawID",qn),Ge.render(me[qn]/Xn,Ze[qn])}else if(D.isInstancedMesh)Ge.renderInstances(pe,We,D.count);else if(j.isInstancedBufferGeometry){let me=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ze=Math.min(j.instanceCount,me);Ge.renderInstances(pe,We,Ze)}else Ge.render(pe,We)};function De(E,H,j){E.transparent===!0&&E.side===Ri&&E.forceSinglePass===!1?(E.side=Fn,E.needsUpdate=!0,pt(E,H,j),E.side=Vi,E.needsUpdate=!0,pt(E,H,j),E.side=Ri):pt(E,H,j)}this.compile=function(E,H,j=null){j===null&&(j=E),p=te.get(j),p.init(H),y.push(p),j.traverseVisible(function(D){D.isLight&&D.layers.test(H.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),E!==j&&E.traverseVisible(function(D){D.isLight&&D.layers.test(H.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();let W=new Set;return E.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let it=D.material;if(it)if(Array.isArray(it))for(let At=0;At<it.length;At++){let Rt=it[At];De(Rt,j,D),W.add(Rt)}else De(it,j,D),W.add(it)}),p=y.pop(),W},this.compileAsync=function(E,H,j=null){let W=this.compile(E,H,j);return new Promise(D=>{function it(){if(W.forEach(function(At){bt.get(At).currentProgram.isReady()&&W.delete(At)}),W.size===0){D(E);return}setTimeout(it,10)}Z.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Se=null;function Qe(E){Se&&Se(E)}function bn(){tt.stop()}function Ni(){tt.start()}let tt=new cp;tt.setAnimationLoop(Qe),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(E){Se=E,Ot.setAnimationLoop(E),E===null?tt.stop():tt.start()},Ot.addEventListener("sessionstart",bn),Ot.addEventListener("sessionend",Ni),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(H),H=Ot.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,H,A),p=te.get(E,y.length),p.init(H),y.push(p),rt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),J.setFromProjectionMatrix(rt,mi,H.reversedDepth),z=this.localClippingEnabled,nt=Vt.init(this.clippingPlanes,z),m=vt.get(E,S.length),m.init(),S.push(m),Ot.enabled===!0&&Ot.isPresenting===!0){let it=v.xr.getDepthSensingMesh();it!==null&&ot(it,H,-1/0,v.sortObjects)}ot(E,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(lt,L),ct=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,ct&&$t.addToRenderList(m,E),this.info.render.frame++,nt===!0&&Vt.beginShadows();let j=p.state.shadowsArray;se.render(j,E,H),nt===!0&&Vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,D=m.transmissive;if(p.setupLights(),H.isArrayCamera){let it=H.cameras;if(D.length>0)for(let At=0,Rt=it.length;At<Rt;At++){let Et=it[At];St(W,D,E,Et)}ct&&$t.render(E);for(let At=0,Rt=it.length;At<Rt;At++){let Et=it[At];yt(m,E,Et,Et.viewport)}}else D.length>0&&St(W,D,E,H),ct&&$t.render(E),yt(m,E,H);A!==null&&C===0&&(ft.updateMultisampleRenderTarget(A),ft.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(v,E,H),wt.resetDefaultState(),M=-1,_=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&Vt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ot(E,H,j,W){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){W&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(rt);let At=X.update(E),Rt=E.material;Rt.visible&&m.push(E,At,Rt,j,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let At=X.update(E),Rt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ft.copy(At.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(rt)),Array.isArray(Rt)){let Et=At.groups;for(let Xt=0,Wt=Et.length;Xt<Wt;Xt++){let Kt=Et[Xt],pe=Rt[Kt.materialIndex];pe&&pe.visible&&m.push(E,At,pe,j,Ft.z,Kt)}}else Rt.visible&&m.push(E,At,Rt,j,Ft.z,null)}}let it=E.children;for(let At=0,Rt=it.length;At<Rt;At++)ot(it[At],H,j,W)}function yt(E,H,j,W){let D=E.opaque,it=E.transmissive,At=E.transparent;p.setupLightsView(j),nt===!0&&Vt.setGlobalState(v.clippingPlanes,j),W&&mt.viewport(P.copy(W)),D.length>0&&gt(D,H,j),it.length>0&&gt(it,H,j),At.length>0&&gt(At,H,j),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function St(E,H,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Ei(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Cr:Mi,minFilter:oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));let it=p.state.transmissionRenderTarget[W.id],At=W.viewport||P;it.setSize(At.z*v.transmissionResolutionScale,At.w*v.transmissionResolutionScale);let Rt=v.getRenderTarget(),Et=v.getActiveCubeFace(),Xt=v.getActiveMipmapLevel();v.setRenderTarget(it),v.getClearColor(K),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),ct&&$t.render(j);let Wt=v.toneMapping;v.toneMapping=yi;let Kt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),nt===!0&&Vt.setGlobalState(v.clippingPlanes,W),gt(E,j,W),ft.updateMultisampleRenderTarget(it),ft.updateRenderTargetMipmap(it),Z.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Le=0,We=H.length;Le<We;Le++){let Oe=H[Le],Ge=Oe.object,me=Oe.geometry,Ze=Oe.material,Ue=Oe.group;if(Ze.side===Ri&&Ge.layers.test(W.layers)){let Xn=Ze.side;Ze.side=Fn,Ze.needsUpdate=!0,st(Ge,j,W,me,Ze,Ue),Ze.side=Xn,Ze.needsUpdate=!0,pe=!0}}pe===!0&&(ft.updateMultisampleRenderTarget(it),ft.updateRenderTargetMipmap(it))}v.setRenderTarget(Rt,Et,Xt),v.setClearColor(K,U),Kt!==void 0&&(W.viewport=Kt),v.toneMapping=Wt}function gt(E,H,j){let W=H.isScene===!0?H.overrideMaterial:null;for(let D=0,it=E.length;D<it;D++){let At=E[D],Rt=At.object,Et=At.geometry,Xt=At.group,Wt=At.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),Rt.layers.test(j.layers)&&st(Rt,H,j,Et,Wt,Xt)}}function st(E,H,j,W,D,it){E.onBeforeRender(v,H,j,W,D,it),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),D.onBeforeRender(v,H,j,W,E,it),D.transparent===!0&&D.side===Ri&&D.forceSinglePass===!1?(D.side=Fn,D.needsUpdate=!0,v.renderBufferDirect(j,H,W,D,E,it),D.side=Vi,D.needsUpdate=!0,v.renderBufferDirect(j,H,W,D,E,it),D.side=Ri):v.renderBufferDirect(j,H,W,D,E,it),E.onAfterRender(v,H,j,W,D,it)}function pt(E,H,j){H.isScene!==!0&&(H=Y);let W=bt.get(E),D=p.state.lights,it=p.state.shadowsArray,At=D.state.version,Rt=dt.getParameters(E,D.state,it,H,j),Et=dt.getProgramCacheKey(Rt),Xt=W.programs;W.environment=E.isMeshStandardMaterial?H.environment:null,W.fog=H.fog,W.envMap=(E.isMeshStandardMaterial?ne:Lt).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Xt===void 0&&(E.addEventListener("dispose",Mt),Xt=new Map,W.programs=Xt);let Wt=Xt.get(Et);if(Wt!==void 0){if(W.currentProgram===Wt&&W.lightsStateVersion===At)return Ht(E,Rt),Wt}else Rt.uniforms=dt.getUniforms(E),E.onBeforeCompile(Rt,v),Wt=dt.acquireProgram(Rt,Et),Xt.set(Et,Wt),W.uniforms=Rt.uniforms;let Kt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Kt.clippingPlanes=Vt.uniform),Ht(E,Rt),W.needsLights=Bt(E),W.lightsStateVersion=At,W.needsLights&&(Kt.ambientLightColor.value=D.state.ambient,Kt.lightProbe.value=D.state.probe,Kt.directionalLights.value=D.state.directional,Kt.directionalLightShadows.value=D.state.directionalShadow,Kt.spotLights.value=D.state.spot,Kt.spotLightShadows.value=D.state.spotShadow,Kt.rectAreaLights.value=D.state.rectArea,Kt.ltc_1.value=D.state.rectAreaLTC1,Kt.ltc_2.value=D.state.rectAreaLTC2,Kt.pointLights.value=D.state.point,Kt.pointLightShadows.value=D.state.pointShadow,Kt.hemisphereLights.value=D.state.hemi,Kt.directionalShadowMap.value=D.state.directionalShadowMap,Kt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Kt.spotShadowMap.value=D.state.spotShadowMap,Kt.spotLightMatrix.value=D.state.spotLightMatrix,Kt.spotLightMap.value=D.state.spotLightMap,Kt.pointShadowMap.value=D.state.pointShadowMap,Kt.pointShadowMatrix.value=D.state.pointShadowMatrix),W.currentProgram=Wt,W.uniformsList=null,Wt}function Ct(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Fr.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Ht(E,H){let j=bt.get(E);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Zt(E,H,j,W,D){H.isScene!==!0&&(H=Y),ft.resetTextureUnits();let it=H.fog,At=W.isMeshStandardMaterial?H.environment:null,Rt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vn,Et=(W.isMeshStandardMaterial?ne:Lt).get(W.envMap||At),Xt=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Wt=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Kt=!!j.morphAttributes.position,pe=!!j.morphAttributes.normal,Le=!!j.morphAttributes.color,We=yi;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(We=v.toneMapping);let Oe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ge=Oe!==void 0?Oe.length:0,me=bt.get(W),Ze=p.state.lights;if(nt===!0&&(z===!0||E!==_)){let Dn=E===_&&W.id===M;Vt.setState(W,E,Dn)}let Ue=!1;W.version===me.__version?(me.needsLights&&me.lightsStateVersion!==Ze.state.version||me.outputColorSpace!==Rt||D.isBatchedMesh&&me.batching===!1||!D.isBatchedMesh&&me.batching===!0||D.isBatchedMesh&&me.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&me.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&me.instancing===!1||!D.isInstancedMesh&&me.instancing===!0||D.isSkinnedMesh&&me.skinning===!1||!D.isSkinnedMesh&&me.skinning===!0||D.isInstancedMesh&&me.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&me.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&me.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&me.instancingMorph===!1&&D.morphTexture!==null||me.envMap!==Et||W.fog===!0&&me.fog!==it||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==Vt.numPlanes||me.numIntersection!==Vt.numIntersection)||me.vertexAlphas!==Xt||me.vertexTangents!==Wt||me.morphTargets!==Kt||me.morphNormals!==pe||me.morphColors!==Le||me.toneMapping!==We||me.morphTargetsCount!==Ge)&&(Ue=!0):(Ue=!0,me.__version=W.version);let Xn=me.currentProgram;Ue===!0&&(Xn=pt(W,H,D));let ir=!1,qn=!1,no=!1,$e=Xn.getUniforms(),ii=me.uniforms;if(mt.useProgram(Xn.program)&&(ir=!0,qn=!0,no=!0),W.id!==M&&(M=W.id,qn=!0),ir||_!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),$e.setValue(R,"projectionMatrix",E.projectionMatrix),$e.setValue(R,"viewMatrix",E.matrixWorldInverse);let On=$e.map.cameraPosition;On!==void 0&&On.setValue(R,xt.setFromMatrixPosition(E.matrixWorld)),ut.logarithmicDepthBuffer&&$e.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&$e.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,qn=!0,no=!0)}if(D.isSkinnedMesh){$e.setOptional(R,D,"bindMatrix"),$e.setOptional(R,D,"bindMatrixInverse");let Dn=D.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),$e.setValue(R,"boneTexture",Dn.boneTexture,ft))}D.isBatchedMesh&&($e.setOptional(R,D,"batchingTexture"),$e.setValue(R,"batchingTexture",D._matricesTexture,ft),$e.setOptional(R,D,"batchingIdTexture"),$e.setValue(R,"batchingIdTexture",D._indirectTexture,ft),$e.setOptional(R,D,"batchingColorTexture"),D._colorsTexture!==null&&$e.setValue(R,"batchingColorTexture",D._colorsTexture,ft));let si=j.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&Nt.update(D,j,Xn),(qn||me.receiveShadow!==D.receiveShadow)&&(me.receiveShadow=D.receiveShadow,$e.setValue(R,"receiveShadow",D.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ii.envMap.value=Et,ii.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&H.environment!==null&&(ii.envMapIntensity.value=H.environmentIntensity),qn&&($e.setValue(R,"toneMappingExposure",v.toneMappingExposure),me.needsLights&&le(ii,no),it&&W.fog===!0&&Dt.refreshFogUniforms(ii,it),Dt.refreshMaterialUniforms(ii,W,et,$,p.state.transmissionRenderTarget[E.id]),Fr.upload(R,Ct(me),ii,ft)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Fr.upload(R,Ct(me),ii,ft),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&$e.setValue(R,"center",D.center),$e.setValue(R,"modelViewMatrix",D.modelViewMatrix),$e.setValue(R,"normalMatrix",D.normalMatrix),$e.setValue(R,"modelMatrix",D.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Dn=W.uniformsGroups;for(let On=0,Kl=Dn.length;On<Kl;On++){let ws=Dn[On];oe.update(ws,Xn),oe.bind(ws,Xn)}}return Xn}function le(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Bt(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,H,j){let W=bt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),bt.get(E.texture).__webglTexture=H,bt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let j=bt.get(E);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let ie=R.createFramebuffer();this.setRenderTarget=function(E,H=0,j=0){A=E,T=H,C=j;let W=!0,D=null,it=!1,At=!1;if(E){let Et=bt.get(E);if(Et.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(R.FRAMEBUFFER,null),W=!1;else if(Et.__webglFramebuffer===void 0)ft.setupRenderTarget(E);else if(Et.__hasExternalTextures)ft.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Kt=E.depthTexture;if(Et.__boundDepthTexture!==Kt){if(Kt!==null&&bt.has(Kt)&&(E.width!==Kt.image.width||E.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(E)}}let Xt=E.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(At=!0);let Wt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?D=Wt[H][j]:D=Wt[H],it=!0):E.samples>0&&ft.useMultisampledRTT(E)===!1?D=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?D=Wt[j]:D=Wt,P.copy(E.viewport),F.copy(E.scissor),G=E.scissorTest}else P.copy(q).multiplyScalar(et).floor(),F.copy(at).multiplyScalar(et).floor(),G=Q;if(j!==0&&(D=ie),mt.bindFramebuffer(R.FRAMEBUFFER,D)&&W&&mt.drawBuffers(E,D),mt.viewport(P),mt.scissor(F),mt.setScissorTest(G),it){let Et=bt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,j)}else if(At){let Et=H;for(let Xt=0;Xt<E.textures.length;Xt++){let Wt=bt.get(E.textures[Xt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Xt,Wt.__webglTexture,j,Et)}}else if(E!==null&&j!==0){let Et=bt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Et.__webglTexture,j)}M=-1},this.readRenderTargetPixels=function(E,H,j,W,D,it,At,Rt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At]),Et){mt.bindFramebuffer(R.FRAMEBUFFER,Et);try{let Xt=E.textures[Rt],Wt=Xt.format,Kt=Xt.type;if(!ut.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-W&&j>=0&&j<=E.height-D&&(E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Rt),R.readPixels(H,j,W,D,Ut.convert(Wt),Ut.convert(Kt),it))}finally{let Xt=A!==null?bt.get(A).__webglFramebuffer:null;mt.bindFramebuffer(R.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(E,H,j,W,D,it,At,Rt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&At!==void 0&&(Et=Et[At]),Et)if(H>=0&&H<=E.width-W&&j>=0&&j<=E.height-D){mt.bindFramebuffer(R.FRAMEBUFFER,Et);let Xt=E.textures[Rt],Wt=Xt.format,Kt=Xt.type;if(!ut.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,pe),R.bufferData(R.PIXEL_PACK_BUFFER,it.byteLength,R.STREAM_READ),E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Rt),R.readPixels(H,j,W,D,Ut.convert(Wt),Ut.convert(Kt),0);let Le=A!==null?bt.get(A).__webglFramebuffer:null;mt.bindFramebuffer(R.FRAMEBUFFER,Le);let We=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Pd(R,We,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,pe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,it),R.deleteBuffer(pe),R.deleteSync(We),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,j=0){let W=Math.pow(2,-j),D=Math.floor(E.image.width*W),it=Math.floor(E.image.height*W),At=H!==null?H.x:0,Rt=H!==null?H.y:0;ft.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,j,0,0,At,Rt,D,it),mt.unbindTexture()};let Yt=R.createFramebuffer(),ce=R.createFramebuffer();this.copyTextureToTexture=function(E,H,j=null,W=null,D=0,it=null){it===null&&(D!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=D,D=0):it=0);let At,Rt,Et,Xt,Wt,Kt,pe,Le,We,Oe=E.isCompressedTexture?E.mipmaps[it]:E.image;if(j!==null)At=j.max.x-j.min.x,Rt=j.max.y-j.min.y,Et=j.isBox3?j.max.z-j.min.z:1,Xt=j.min.x,Wt=j.min.y,Kt=j.isBox3?j.min.z:0;else{let si=Math.pow(2,-D);At=Math.floor(Oe.width*si),Rt=Math.floor(Oe.height*si),E.isDataArrayTexture?Et=Oe.depth:E.isData3DTexture?Et=Math.floor(Oe.depth*si):Et=1,Xt=0,Wt=0,Kt=0}W!==null?(pe=W.x,Le=W.y,We=W.z):(pe=0,Le=0,We=0);let Ge=Ut.convert(H.format),me=Ut.convert(H.type),Ze;H.isData3DTexture?(ft.setTexture3D(H,0),Ze=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ft.setTexture2DArray(H,0),Ze=R.TEXTURE_2D_ARRAY):(ft.setTexture2D(H,0),Ze=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);let Ue=R.getParameter(R.UNPACK_ROW_LENGTH),Xn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ir=R.getParameter(R.UNPACK_SKIP_PIXELS),qn=R.getParameter(R.UNPACK_SKIP_ROWS),no=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Oe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Oe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Xt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Kt);let $e=E.isDataArrayTexture||E.isData3DTexture,ii=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let si=bt.get(E),Dn=bt.get(H),On=bt.get(si.__renderTarget),Kl=bt.get(Dn.__renderTarget);mt.bindFramebuffer(R.READ_FRAMEBUFFER,On.__webglFramebuffer),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Kl.__webglFramebuffer);for(let ws=0;ws<Et;ws++)$e&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,D,Kt+ws),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,bt.get(H).__webglTexture,it,We+ws)),R.blitFramebuffer(Xt,Wt,At,Rt,pe,Le,At,Rt,R.DEPTH_BUFFER_BIT,R.NEAREST);mt.bindFramebuffer(R.READ_FRAMEBUFFER,null),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(D!==0||E.isRenderTargetTexture||bt.has(E)){let si=bt.get(E),Dn=bt.get(H);mt.bindFramebuffer(R.READ_FRAMEBUFFER,Yt),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ce);for(let On=0;On<Et;On++)$e?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,si.__webglTexture,D,Kt+On):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,si.__webglTexture,D),ii?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Dn.__webglTexture,it,We+On):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Dn.__webglTexture,it),D!==0?R.blitFramebuffer(Xt,Wt,At,Rt,pe,Le,At,Rt,R.COLOR_BUFFER_BIT,R.NEAREST):ii?R.copyTexSubImage3D(Ze,it,pe,Le,We+On,Xt,Wt,At,Rt):R.copyTexSubImage2D(Ze,it,pe,Le,Xt,Wt,At,Rt);mt.bindFramebuffer(R.READ_FRAMEBUFFER,null),mt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ii?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Ze,it,pe,Le,We,At,Rt,Et,Ge,me,Oe.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(Ze,it,pe,Le,We,At,Rt,Et,Ge,Oe.data):R.texSubImage3D(Ze,it,pe,Le,We,At,Rt,Et,Ge,me,Oe):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,it,pe,Le,At,Rt,Ge,me,Oe.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,it,pe,Le,Oe.width,Oe.height,Ge,Oe.data):R.texSubImage2D(R.TEXTURE_2D,it,pe,Le,At,Rt,Ge,me,Oe);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ue),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Xn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ir),R.pixelStorei(R.UNPACK_SKIP_ROWS,qn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,no),it===0&&H.generateMipmaps&&R.generateMipmap(Ze),mt.unbindTexture()},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&ft.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ft.setTextureCube(E,0):E.isData3DTexture?ft.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ft.setTexture2DArray(E,0):ft.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){T=0,C=0,A=null,mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Fe._getUnpackColorSpace()}};function pp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Me,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=dp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=dp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function dp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ee(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var jo=new B;function ci(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;jo.copy(t),jo[n]=0,jo.normalize();let c=.5*o/(o+a),h=1-jo.angleTo(i)/l;return Math.sign(jo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var xl=class i extends Ti{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new B,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[S+0]=ci(x,c,"z","y",r,n),f[S+1]=1-ci(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[S+0]=1-ci(x,c,"z","y",r,n),f[S+1]=1-ci(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[S+0]=1-ci(x,c,"x","z",r,t),f[S+1]=ci(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[S+0]=1-ci(x,c,"x","z",r,t),f[S+1]=1-ci(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[S+0]=1-ci(x,c,"x","y",r,t),f[S+1]=1-ci(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[S+0]=ci(x,c,"x","y",r,t),f[S+1]=1-ci(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};async function f_(i,t){if(typeof i!="string")return new Blob([i]).stream();let e=i.split("/").pop(),n=await(globalThis.__soon?.[e]??fetch(i)).then(o=>o.ok?o:fetch(i),()=>fetch(i));if(!n.ok)throw Error(`${i}: ${n.status}`);let s=+n.headers.get("content-length")||11e5,r=0;return n.body.pipeThrough(new TransformStream({transform(o,a){r+=o.length,t(Math.min(1,r/s)),a.enqueue(o)}}))}async function mp(i,t){let e=(await f_(i,t)).pipeThrough(new DecompressionStream("deflate-raw")),n=await new Response(e).arrayBuffer(),s=new Uint32Array(n,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),o=4+s;for(let a of r){if(!a)continue;let{n:l,i:c}=a,h=c/3,u=_=>{let P=new Uint8Array(n,o,_*2),F=new Int16Array(_);o+=_*2;for(let G=0;G<_;G++){let K=P[G]|P[_+G]<<8;F[G]=K>>1^-(K&1)}return F},d=[u(l),u(l),u(l)],f=[u(l),u(l)],g=u(h),x=u(h),m=u(h),p=new Uint8Array(n,o,l*9);o+=l*9;let S=new ArrayBuffer(l*24),y=new Int16Array(S),v=new Uint32Array(S),w=new Uint8Array(S),T=new Uint16Array(c);for(let _=0;_<3;_++){let P=0;for(let F=0;F<l;F++)y[F*12+_]=P=P+d[_][F]<<16>>16}let C=0,A=0;for(let _=0;_<l;_++){C=C+f[0][_]<<16>>16,A=A+f[1][_]<<16>>16;let P=C/511,F=A/511,G=1-Math.abs(P)-Math.abs(F);if(G<0){let N=P;P=(1-Math.abs(F))*(P<0?-1:1),F=(1-Math.abs(N))*(F<0?-1:1)}let K=Math.hypot(P,F,G),U=N=>Math.round(N/K*511)&1023;v[_*6+2]=U(P)|U(F)<<10|U(G)<<20}for(let _=0,P=0;_<h;_++){let F=P-g[_],G=F-x[_],K=P-m[_];T[_*3]=F,T[_*3+1]=G,T[_*3+2]=K,P=Math.max(P,F+1,G+1,K+1)}[20,21,22,12,13,14,17,18,23].forEach((_,P)=>{let F=0;for(let G=0;G<l;G++)w[G*24+_]=F=F+p[P*l+G]&255});for(let _=0;_<l;_++)w[_*24+16]=255-w[_*24+17]-w[_*24+18];a.vertex=S,a.index=T}return r}var bi=(i,t,e)=>i<t?t:i>e?e:i,gs=(i,t,e)=>i+(t-i)*e,vl=(i,t,e)=>{let n=bi((e-i)/(t-i),0,1);return n*n*(3-2*n)};var js=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Qo=(i,t,e=[0,0,0])=>{let n=i[1]*t[2]-i[2]*t[1],s=i[2]*t[0]-i[0]*t[2],r=i[0]*t[1]-i[1]*t[0];return e[0]=n,e[1]=s,e[2]=r,e},Yi=i=>Math.hypot(i[0],i[1],i[2]),wn=(i,t=i)=>{let e=Math.hypot(i[0],i[1],i[2])||1;return t[0]=i[0]/e,t[1]=i[1]/e,t[2]=i[2]/e,t},fn=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],qe=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Ur=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],dn=(i,t,e)=>[gs(i[0],t[0],e),gs(i[1],t[1],e),gs(i[2],t[2],e)];var yl=18,d_=[0,1,0],gp=[0,-.45,-1],xp=[0,0,1],Br=(i,t,e)=>{let n=Math.cos(i),s=Math.sin(i),r=Math.cos(t),o=Math.sin(t),a=Math.cos(e),l=Math.sin(e),c=[a,l,0],h=[-l*n,a*n,s],u=[l*s,-a*s,n],d=f=>[f[0]*r+f[2]*o,f[1],-f[0]*o+f[2]*r];return[d(c),d(h),d(u)]},ei=(i,t)=>[i[0][0]*t[0]+i[1][0]*t[1]+i[2][0]*t[2],i[0][1]*t[0]+i[1][1]*t[1]+i[2][1]*t[2],i[0][2]*t[0]+i[1][2]*t[1]+i[2][2]*t[2]],vp=(i,t)=>t.map(e=>ei(i,e)),p_=i=>[0,1,2].map(t=>[i[0][t],i[1][t],i[2][t]]),_p=(i,t)=>{let e=wn(i.slice()),n=wn(qe(t,Ur(e,js(t,e))));return[Qo(e,n),e,n]},m_=(i,t)=>{let e=Qo(i,t),n=js(i,t),s=1/(1+Math.max(n,-.99));return[[n+s*e[0]*e[0],s*e[0]*e[1]+e[2],s*e[0]*e[2]-e[1]],[s*e[0]*e[1]-e[2],n+s*e[1]*e[1],s*e[1]*e[2]+e[0]],[s*e[0]*e[2]+e[1],s*e[1]*e[2]-e[0],n+s*e[2]*e[2]]]},yp=i=>{if(i.L)return i.L;let t=wn(qe(i.haL,i.elL)),e=i.L={arm:Yi(qe(i.elL,i.shL)),fore:Yi(qe(i.haL,i.elL)),hand:Yi(qe(i.fiL,i.haL)),thigh:Yi(qe(i.knL,i.hiL)),shin:Yi(qe(i.anL,i.knL)),heel:i.anL[1],d:{L:t,R:[-t[0],t[1],t[2]]},rest:{}};for(let n of["L","R"])e.rest[n]=[[i["sh"+n],i["el"+n],gp],[i["el"+n],i["ha"+n],gp],[i["hi"+n],i["kn"+n],xp],[i["kn"+n],i["an"+n],xp]].map(([s,r,o])=>p_(_p(qe(r,s),o)));return e.toe={L:Math.atan2(i.toL[0]-i.anL[0],i.toL[2]-i.anL[2])},e.toe.R=-e.toe.L,e};function wu(i,t,e,n,s){let r=qe(t,i),o=Yi(r)||1,a=bi(o,.05,(e+n)*.995),l=Ur(r,1/o),c=(e*e-n*n+a*a)/(2*a),h=Math.sqrt(Math.max(0,e*e-c*c)),u=wn(qe(s,Ur(l,js(s,l))));return[fn(fn(i,l,c),u,h),fn(i,l,a),u]}function Mp(i,t,e,n,s){let r=e.map((f,g)=>gs(f,n[g],.5)),o=Br(...e),a=Br(...r),l=Br(...n),c=Br(...s),h=fn(t,ei(o,qe(i.spine,i.hips))),u=fn(h,ei(a,qe(i.chest,i.spine))),d=f=>fn(u,ei(l,qe(f,i.chest)));return{H:t,hip:o,mid:a,chest:l,head:c,waist:h,ribs:u,neck:d(i.head),C:d,P:f=>fn(t,ei(o,qe(f,i.hips)))}}var bp=()=>.024;function Sp(i,t,e){if(i.sit)return g_(i,t,e);let n=yp(e),{lean:s,crouch:r,air:o,cheer:a,fall:l,t:c,grab:h=0,tuck:u=0,low:d=0,wide:f=1,both:g=0,deck:x=bp}=i,m=i.goofy?-1:1,p=Math.abs(s),S=-s*m,y=Math.max(0,-S),v=Math.max(0,S),w=Math.sin(c*2.1)*.004,T=bi(.34+d*.8+r*.42+p*.3+u*.34+h*.55-a*.22,.05,1),C=[[m*.034,.176+u*.012],[m*.042,-.186-u*.012]].map(([Q,J])=>[Q,x(Q,J)+n.heel,J]),A=[m*(.004+.07*T)+v*m*-.03+y*m*.022,n.heel+.024+gs(.292,.176,T)+w,-.012+u*.022+Math.sin(c*1.7)*.005],M=.16+T*.46+h*.42-a*.34,_=Mp(e,A,[M*.55-y*.1,-m*(1.08-v*.1),0],[M+v*.1-y*.06-a*.06,-m*(.74+S*.2-a*.16)+Math.sin(c*1.3)*.03,s*-.05-m*u*.05],[.02+M*.16+h*.15-a*.16,-m*(.3-u*.1)+s*.34+Math.sin(c*.7)*.06,s*-.12]),P=m>0?"L":"R",F=m>0?"R":"L",G={};for(let[Q,J]of[[0,P],[1,F]]){let nt=C[Q],z=-m*(Q?1.42:1),rt=wn(Q?[-m*.92,.1,.3-v*.1]:[-m*.86,.1,.42+y*.1]);if(l>0){let _t=c*13+Q*2.6;nt=dn(nt,fn(A,[m*(Q?-.09:.09)+Math.sin(_t)*.05,-.235+Math.cos(_t)*.035,(Q?-.13:.13)+Math.cos(_t)*.05]),l)}let xt=_.P(e["hi"+J]),[Ft,Y,ct]=wu(xt,nt,n.thigh,n.shin,rt);Object.assign(G,{["hi"+J]:xt,["kn"+J]:Ft,["an"+J]:Y,["pole"+J]:ct,["foot"+J]:Br(l*(.45+.2*Math.sin(c*11+Q)),z-n.toe[J],0)})}let K=Math.sin(c*2.6)*.05+Math.sin(c*4.1+1)*.03,U=Math.sin(c*2.2+2)*.05+Math.sin(c*5.1)*.025,N=n.arm+n.fore,$=(Q,J,nt,z,rt=.93)=>fn(_.C(e["sh"+Q]),ei(_.chest,wn([(Q==="L"?1:-1)*J,nt,z])),N*rt),et=(f-1)*.5,lt=$(P,.92,.04+K+et,.2,.92),L=$(F,.9,.16-U+et,-.02,.92),q=vl(.4,.92,p)*(1-o);if(q>0){let Q=s>0==_.C(e.shL)[0]>_.C(e.shR)[0]?"L":"R",J=_.C(e["sh"+Q]),nt=[Math.sign(s)*.36,.33,J[2]-.02],z=qe(nt,J),rt=fn(J,wn(z),Math.min(Yi(z),N*.97)),xt=$(Q==="L"?"R":"L",.8,.52,.05,.94);Q===P?(lt=dn(lt,rt,q),L=dn(L,xt,q*.8)):(L=dn(L,rt,q),lt=dn(lt,xt,q*.8))}u>0&&(lt=dn(lt,$(P,.62,-.1+K,.78,.9),u*.8),L=dn(L,$(F,.86,.34-U,-.32,.92),u*.8)),o>0&&(lt=dn(lt,$(P,.86,.46+K,.2,.94),o*.8),L=dn(L,$(F,.86,.4-U,0,.94),o*.8));let at=[-m*.118,x(0,.01)+.01,.012];if(h>0&&(L=dn(L,at,h),lt=dn(lt,$(P,.62,.78,0,.96),h)),a>0){let Q=Math.sin(c*13)*.1;lt=dn(lt,$(P,.6,.8+Q,.06,.95),a),L=dn(L,dn($(F,.86,.1,.2,.9),$(F,.6,.8-Q,.06,.95),g),a*.9)}if(l>0){let Q=c*15;lt=dn(lt,$(P,.75,.55+Math.sin(Q)*.4,Math.cos(Q)*.5,.95),l),L=dn(L,$(F,.75,.55+Math.cos(Q*1.1)*.4,Math.sin(Q*1.1)*.5,.95),l)}return Eu(G,_,e,n,P,lt,{lift:.22*(1-q),curl:Math.max(.16,a*.95)}),Eu(G,_,e,n,F,L,{lift:.22*(1-q)*(1-h),curl:Math.max(.16,g*a*.95,h*.95),aim:h,pole:h?[-m*.2,.1,-1]:null}),Ep(t,e,n,_,G),G.top=fn(_.neck,ei(_.head,qe([0,1,0],e.head))),G.nod=_.head[1],G}function Eu(i,t,e,n,s,r,{lift:o=.2,curl:a=.16,pole:l=null,aim:c=0}={}){let h=s==="L"?1:-1,u=t.C(e["sh"+s]),d=bi(js(wn(qe(r,u)),t.chest[1]),-.4,1),f=fn(u,ei(t.chest,[-h*.016,.03,0]),vl(-.1,1,d)),g=ei(t.chest,wn([h*.12,-.62+vl(.3,1,d)*.5,-.78])),[x,m,p]=wu(f,r,n.arm,n.fore,l?wn(dn(g,l,c)):g);Object.assign(i,{["sh"+s]:f,["el"+s]:x,["ha"+s]:m,["bow"+s]:p,["lift"+s]:o,["curl"+s]:a,["aim"+s]:c})}function g_({sit:i,t,shake:e=0,up:n=0,look:s=0,deck:r=bp},o,a){let l=yp(a),c=i>1.5,h=Math.sin(t*1.7),u=Math.sin(t*24)*e,d={},f=Mp(a,[0,c?.07:r(0,-.1)+.062,-.1+h*.003],[c?-.2:-.06,0,u*.05],[.24+h*.03-n*.2,u*.2+s*.25,n*.08],[.14-n*.24+h*.02,s*.8+u*.7,Math.sin(t*.8)*.05+u*.14]);for(let[g,x]of[["L",1],["R",-1]]){let m=Math.sin(t*2.4+x*1.5)*.03,p=f.P(a["hi"+g]),S=c?[x*.115,l.heel-.006,.15+x*.012]:[x*.195,-.09,.045+m],[y,v,w]=wu(p,S,l.thigh,l.shin,wn(c?[x*.3,1,.15]:[x*.55,.55,.85]));Object.assign(d,{["hi"+g]:p,["kn"+g]:y,["an"+g]:v,["pole"+g]:w,["foot"+g]:Br(c?-.5:.55+m*3,x*(c?.3:.2)-l.toe[g],0)});let T=f.C(a["sh"+g]),C=c?[x*.165,.04,-.205]:[x*.07,r(0,.06)+.022,.055],A=fn(T,ei(f.chest,wn([x*.42,.8+Math.sin(t*15)*.16,.42])),(l.arm+l.fore)*.84),M=x>0?n:0;Eu(d,f,a,l,g,dn(C,A,M),{lift:M>.5?.1:c?.9:.55,curl:M>.02?Math.max(.2,M):.1})}return Ep(o,a,l,f,d),d.top=fn(f.neck,ei(f.head,qe([0,1,0],a.head))),d.nod=f.head[1],d}function Ep(i,t,e,n,s){let r=(o,a,l,c)=>{let h=ei(a,l),u=o*12;for(let d=0;d<3;d++)i[u+d*4]=a[0][d],i[u+d*4+1]=a[1][d],i[u+d*4+2]=a[2][d],i[u+d*4+3]=c[d]-h[d]};r(0,n.hip,t.hips,n.H),r(1,n.mid,t.spine,n.waist),r(2,n.chest,t.chest,n.ribs),r(3,n.head,t.head,n.neck);for(let[o,a,l,c]of[["L",4,10,16],["R",7,13,17]]){let h=(M,_,P,F)=>vp(_p(qe(P,_),F),e.rest[o][M]),u=s["sh"+o],d=s["el"+o],f=s["ha"+o],g=h(0,u,d,s["bow"+o]),x=h(1,d,f,s["bow"+o]),m=wn(qe(f,d)),p=wn(fn(m,d_,s["lift"+o])),S=vp(m_(m,p),x),y=S[2],v=Math.cos(s["curl"+o]*1.45),w=Math.sin(s["curl"+o]*1.45)*(o==="L"?1:-1),T=y,C=M=>fn(fn(Ur(M,v),Qo(T,M),w*-1),T,js(T,M)*(1-v)),A=fn(f,ei(S,qe(t["fi"+o],t["ha"+o])));r(a,g,t["sh"+o],u),r(a+1,x,t["el"+o],d),r(a+2,S,t["ha"+o],f),r(c,S.map(C),t["fi"+o],A),r(l,h(2,s["hi"+o],s["kn"+o],s["pole"+o]),t["hi"+o],s["hi"+o]),r(l+1,h(3,s["kn"+o],s["an"+o],s["pole"+o]),t["kn"+o],s["kn"+o]),r(l+2,s["foot"+o],t["an"+o],s["an"+o])}}var x_={short:i=>Math.pow(Math.sin(Math.PI*bi(i*.83+.135,0,1)),.72)*(1-Math.pow(i,11)),long:i=>Math.pow(Math.sin(Math.PI*bi(i*.8+.13,0,1)),.46)*Math.pow(1-Math.pow(i,18),.5),fish:i=>Math.pow(Math.sin(Math.PI*bi(i*.72+.22,0,1)),.7)*(1-Math.pow(i,9)),gun:i=>Math.pow(Math.sin(Math.PI*bi(i*.92+.06,0,1)),.9)},wp=(i,t)=>{let e=Tp[i][0],n=bi(t/e+.5,0,1);return _l(n)+.021},Tp={short:[1.32,.15],long:[1.62,.152],fish:[1.18,.172],gun:[1.58,.136]},_l=i=>.085*Math.pow(Math.max(0,i-.42)/.58,2.4)+.03*Math.pow(Math.max(0,.4-i)/.4,2);function Ap(i){let[t,e]=Tp[i],n=56,s=14,r=[],o=[],a=[],l=[],c=[],h=x_[i],u=(m,p)=>{let S=e*Math.max(0,h(m)),y=Math.cos(p),v=Math.sin(p),w=v>=0,T=Math.sign(y)*Math.pow(Math.abs(y),.8),C=(m-.5)*t;i==="fish"&&m<.12&&(C-=Math.max(0,Math.abs(T)-.22)*.13*(1-m/.12));let A=Math.min(1,S/e*1.7)*(w?.026:.024)*Math.pow(Math.abs(v),w?.82:.55);return[T*S,_l(m)+(w?A:-A)-.004,C]},d=s*2;for(let m=0;m<=n;m++)for(let p=0;p<=d;p++){let S=bi(m/n,.003,.997),y=p/d*Math.PI*2,v=.004,w=.02;r.push(...u(S,y)),l.push(Math.min(1,Math.pow(Math.abs(Math.cos(y)),.8))),c.push(0);let T=qe(u(Math.min(.999,S+v),y),u(Math.max(.001,S-v),y)),C=qe(u(S,y+w),u(S,y-w)),A=Qo(C,T);A=Yi(A)>1e-9?wn(A):[0,0,m?1:-1];let M=[Math.cos(y),Math.sin(y)*.4,0];if(js(A,M)<0&&(A=Ur(A,-1)),o.push(...A),m<n&&p<d){let _=m*(d+1)+p,P=_+d+1;a.push(_,_+1,P,_+1,P+1,P)}}for(let[m,p,S,y]of[[0,-.41,.095,0],[.082,-.325,.074,.22],[-.082,-.325,.074,-.22]])for(let v of[1,-1]){let w=r.length/3,T=_l(p+.5)-.018,C=6,A=6;for(let M=0;M<=A;M++)for(let _=0;_<=C;_++){let P=M/A,F=_/C,G=.062-.115*P*P,K=-.038-.075*Math.pow(P,1.5),U=p*t+gs(G,K,F),N=.0065*Math.sin(Math.PI*Math.pow(F,.6))*(1-P*.8);if(r.push(m*h(p+.5)*(i==="gun"?.8:1)+y*S*P+v*N,T-S*Math.sin(P*1.57),U),o.push(...wn([v,-.1,gs(.5,-.3,F)])),l.push(P),c.push(1),M<A&&_<C){let $=w+M*(C+1)+_,et=$+C+1;a.push($,$+1,et,$+1,et+1,et)}}}let f=22,g=6,x=r.length/3;for(let m=0;m<=f;m++)for(let p=0;p<=g;p++)if(r.push(m/f,p/g*Math.PI*2,0),o.push(0,1,0),l.push(m/f),c.push(2),m<f&&p<g){let S=x+m*(g+1)+p,y=S+g+1;a.push(S,S+1,y,S+1,y+1,y)}return{p:Float32Array.from(r),n:Float32Array.from(o),rim:l,part:c,i:Uint16Array.from(a),length:t,tail:[0,_l(.05)+.016,-.455*t]}}var Rp=1.3,Tu=.9,Cp="short",__=i=>{let t=new ae(i);return`vec3(${[t.r,t.g,t.b].map(e=>e.toFixed(4))})`},y_=Object.entries({SKIN:"#e6ae80",MANE:"#ffd494",WEAR:"#ff9a1a",TRIM:"#ffffff",LEGS:"#0e8fa0",INK:"#ffa51f",CREAM:"#fff6e6",EYES:"#2f9bc4"}).map(([i,t])=>`const vec3 ${i}=${__(t)};`).join(""),M_=`
float line(float d,float w){float a=fwidth(d);return 1.-smoothstep(w-a,w+a,abs(d));}
float inside(float d){float a=fwidth(d);return 1.-smoothstep(-a,a,d);}
float dots(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
`,b_=`
uniform vec2 uMood;// моргание, улыбка
vec3 cloth(vec3 b){float low=step(b.y,.35),n=mix(6.,4.,low),c=.0494+(.385-b.y)*.22;return vec3(atan(b.z,mix(b.x,abs(b.x)-c,low))/6.28319*n,b.y*13.,n);}
float bloom(vec2 p,float n,float seed,float w){vec2 c=floor(p),f=fract(p)-.5;c.x=mod(c.x,n);float h=dots(c+seed);f-=(vec2(dots(c+seed+3.),dots(c+seed+9.))-.5)*.16;float a=atan(f.x,f.y)+h*6.28,r=length(f);
 return (1.-smoothstep(-w,w,r-(.20+.20*abs(cos(a*2.5)))*(.86+.24*h)))*smoothstep(-w,w,r-.066)*step(.10,h);}
vec3 face(vec3 a,vec3 h){
 float sx=sign(h.x),bl=uMood.x,joy=uMood.y;vec2 q=vec2(abs(h.x),h.y),ec=vec2(.0470,.0040),e=q-ec;e=vec2(e.x*.995+e.y*.08,e.y*.995-e.x*.08)/vec2(.0265,.0315);float lidY=mix(-.92,.80+.08*joy,bl);
 float open=max(length(vec2(e.x,e.y/max(bl,.10)))-1.,(e.y-lidY)*.95),w=inside(open)*step(.08,bl);
 a=mix(a,a*vec3(.78,.60,.54),line(length(e*vec2(.93,.90))-1.02,.035)*step(.1,e.y)*.55);
 vec3 ey=mix(vec3(.97,.98,1.),vec3(.66,.70,.80),smoothstep(lidY-.45,lidY,e.y)*.7);vec2 ir=vec2(q.x-ec.x+.0030,q.y-ec.y+.0010);float r=length(ir*vec2(1.,.94));
 vec3 iris=EYES*mix(1.55,.55,smoothstep(-.014,.012,ir.y));iris=mix(iris,EYES*.28,smoothstep(.0135,.0185,r));ey=mix(ey,iris,inside(r-.0186));ey=mix(ey,vec3(.012,.009,.012),inside(r-.0098));
 vec2 hl=vec2(h.x-sx*(ec.x-.0030)-.0068,ir.y-.0074);ey=mix(ey,vec3(1.5),inside(length(hl)-.0054));ey=mix(ey,vec3(1.),inside(length(hl+vec2(.0140,.0150))-.0027)*.7);a=mix(a,ey,w);
 a=mix(a,MANE*.12+vec3(.012,.006,.006),line(open*.029-.0004,.0026)*step(.16-(1.-bl)*2.,e.y-lidY*.35)*.96);
 float bx=q.x-.0490,by=q.y-.0510+bx*bx*7.-.0050*joy+bx*.05;a=mix(a,MANE*.42,inside(max(abs(by)-.0056*(1.-smoothstep(.004,.030,bx)*.55),abs(bx)-.0275))*.95);
 float m=q.y+.0680-h.x*h.x*9.,hw=mix(.026,.034,joy),op=.0025+.0215*joy,sh=1.-pow(min(1.,q.x/hw),2.4),mo=inside(max(q.x-hw,max(m-.0018*sh,-(m+op*sh))));
 vec3 in_=mix(vec3(.26,.030,.045),vec3(.86,.25,.24),smoothstep(-op*.50,-op*.85,m+h.x*h.x*4.)*joy);in_=mix(in_,vec3(.98,.98,.96),smoothstep(-.0088,-.0076,m)*step(.3,joy));
 a=mix(a,in_,mo);a=mix(a,a*.60,line(length(vec2(q.x-hw-.0010,(m-.0010)*.9)),.0022)*.55);
 vec2 z=q-vec2(.0840,-.0290);z=vec2(z.x*.97+z.y*.22,z.y*.97-z.x*.22);return mix(a,mix(INK,vec3(1.),.10),inside(max(abs(z.x)-.0165,abs(abs(z.y)-.0068)-.0040))*.95);
}
vec3 paint(int k,vec3 b,vec4 t){
 if(k==0){vec3 a=mix(SKIN,SKIN*vec3(1.06,.66,.58),t.y*.60),h=vec3(b.x/HEAD_K,(b.y-HEAD_Y)/HEAD_K-.122,(b.z-.004)/HEAD_K);a=mix(a,MANE*.62,t.w*.86);vec3 f=face(a,h);return h.y>-.135&&h.y<.10&&h.z>.02?f:a;}
 if(k==1){float q=b.y*95.+b.x*62.+sin(b.z*30.+b.x*18.)*1.2,st=sin(q)*(1.-smoothstep(.5,2.,fwidth(q)));return mix(MANE*.66,MANE*1.14,smoothstep(0.,.55,t.y))*(.965+.05*st);}
 if(k==4){float ax=abs(b.x);vec2 ar=vec2(ax,b.y)-ARM.xy;float al=dot(ar,ARM.zw),up=dot(ar,vec2(-ARM.w,ARM.z)),arm=step(ARM.x*.96,ax)*step(.006,al)*step(abs(up),.060),body=1.-arm,rear=step(b.z,-.004),side=abs(b.z+.004)-.024+.05*smoothstep(.56,.61,b.y);
  vec2 q=vec2(b.x,b.y-.575);vec3 a=mix(WEAR,LEGS,inside(side)*step(.045,ax)*body);a=mix(a,TRIM,line(side,.0030)*step(.045,ax)*body);float w1=q.y+.012+.0085*sin(q.x*62.),w2=w1+.027;
  a=mix(a,TRIM,inside(length(q-vec2(0.,.004))-.0430)*inside(-w1+.004)*rear*body);a=mix(a,TRIM,(line(w1+.0105,.0050)+line(w2+.0105,.0050))*step(ax,.062)*rear*body);
  a=mix(a,TRIM,inside(length(q-vec2(.040,.010))-.0140)*(1.-rear));return mix(a,TRIM,line(al-.080,.0055)*arm);}
 vec3 a=LEGS,g=cloth(b);a=mix(a,TRIM,bloom(g.xy,g.z,1.+step(0.,b.x)*step(g.z,4.5)*5.,length(fwidth(b))*9.));
 a=mix(a,mix(TRIM,a,.10),inside(abs(b.y-.430)-.0085));return mix(a,TRIM,inside(max(abs(abs(b.x)-.008-(.436-b.y)*.16)-.0030,abs(b.y-.406)-.024))*step(0.,b.z));
}
`,S_=`
vec3 deck(vec3 b,vec3 n){float z=b.z/LONG+.5,e=abs(b.x)-.034-.05*smoothstep(.5,1.,z);vec3 a=mix(INK,CREAM,inside(e));a=mix(a,vec3(1.),line(e-.006,.004));
 float pad=inside(max(max(.052-z,z-.205),abs(b.x)-.060+.35*max(0.,.10-z)))*step(.2,n.y);return mix(a,vec3(.030,.032,.040)*(.75+.5*step(.5,fract((b.x+abs(b.z+LONG*.36)*.6)*62.))),pad);}
`;function Ip(i,t,e,n,s,r=""){let o=new Je;return o.onBeforeCompile=a=>{Object.assign(a.uniforms,{uOwn:t,uT:i.time},e.uniforms),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB,vL;uniform float uT;${e.vary}${e.vertex}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;vL=normal;${r}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB,vL;uniform float uOwn;${e.vary}${y_}${M_}${n}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=${s};`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*(uOwn+f*.35);}`)},o.customProgramCacheKey=()=>s,o}var Or=Ap(Cp);function Pp(i,t){let e=Or.part.findIndex(o=>o>1),n=new Me,s=Or.i.findIndex(o=>o>=e);n.setAttribute("position",new Ee(Or.p.slice(0,e*3),3)),n.setAttribute("normal",new Ee(Or.n.slice(0,e*3),3)),n.setIndex(new Ee(Or.i.slice(0,s),1));let r=new de(n,Ip(i,t,{uniforms:{},vary:"",vertex:""},S_.replaceAll("LONG",Or.length.toFixed(3)),"deck(vB,normalize(vL))"));return r.scale.setScalar(Rp*Tu),r.castShadow=r.receiveShadow=!0,r}async function Lp(i,t,e){let n=(await mp(Uint8Array.from(atob(e),U=>U.charCodeAt(0)),()=>{}))[1],s=n.n,r=new Int16Array(n.vertex),o=new Int32Array(n.vertex),a=new Uint8Array(n.vertex),l=n.J,c=new Float32Array(s*3),h=new Float32Array(s*3),u=new Uint8Array(s*4),d=new Uint8Array(s*4),f=new Uint8Array(s*4);for(let U=0;U<s;U++){for(let N=0;N<3;N++)c[U*3+N]=r[U*12+N]/32767*1.3,h[U*3+N]=(o[U*6+2]<<22-N*10>>22)/511;for(let N=0;N<4;N++)f[U*4+N]=a[U*24+20+N],N<3&&(u[U*4+N]=a[U*24+12+N],d[U*4+N]=a[U*24+16+N])}let g=new Me,x=(U,N,$,et)=>g.setAttribute(U,new Ee(N,$,et));x("position",c,3),x("normal",h,3),x("skinIndex",u,4),x("skinWeight",d,4,!0),x("aK",f,4,!0),g.setIndex(new Ee(n.index,1));let m=new Gt(1,.6),p=new B,S=[l.elL[0]-l.shL[0],l.elL[1]-l.shL[1]],y=Math.hypot(...S),v=U=>U.toFixed(4),w=b_.replaceAll("HEAD_K",v(n.k)).replaceAll("HEAD_Y",v(l.head[1])).replaceAll("ARM",`vec4(${[l.shL[0],l.shL[1],S[0]/y,S[1]/y].map(v)})`),T=new Us(g,Ip(i,i.rider.own,{uniforms:{uMood:{value:m},uWind:{value:p}},vary:"varying vec4 vK;",vertex:"attribute vec4 aK;uniform vec3 uWind;"},w,"paint(int(vK.z+.5),vB,vK)*mix(.6,1.,vK.x)","vK=vec4(aK.xy,aK.z*255.,aK.w);if(abs(vK.z-1.)<.5){float s=max(0.,aK.y-.16)*1.19;s*=s;float f=uT*8.+position.x*34.+position.z*21.-aK.y*3.;transformed+=(uWind+vec3(sin(f),sin(f*1.3+1.)*.6,cos(f*.9))*.010)*s;}")),C=Array.from({length:yl},()=>{let U=new ls;return U.matrixAutoUpdate=U.matrixWorldAutoUpdate=!1,U}),A=new Float32Array(yl*12);T.bindMode="detached",T.bind(new Bs(C,C.map(()=>new ye)),new ye),T.scale.setScalar(Rp),T.castShadow=T.receiveShadow=!0,T.frustumCulled=!1,i.rider.body.add(T);let M=(U,N)=>wp(Cp,N/Tu)*Tu,_=2,P=9,F=t.up,G=0,K=0;return i.rider.act=(U,N,$)=>{P=t.up&&!F?0:P+N,F=t.up,G+=((P<1.7?1:0)-G)*(1-Math.exp(-N*9)),K+=(xe($*1.35,-.9,.9)-K)*(1-Math.exp(-N*7)),m.y+=((G>.3?1:.6)-m.y)*(1-Math.exp(-N*10)),_-=N,_<-.14&&(_=1.7+Math.random()*3.2),m.x=_<0?Math.abs(_+.07)/.07:1,p.set(-K*.02,.012+G*.01,-.055-.012*Math.sin(U*3.1)),Sp({goofy:!0,lean:K*(1-G*.6),crouch:.12+.1*Math.sin(U*2.4+.6),air:0,fall:0,cheer:G,both:1,wide:1,deck:M,t:U},A,l);for(let et=0;et<yl;et++){let lt=et*12;C[et].matrixWorld.set(A[lt],A[lt+1],A[lt+2],A[lt+3],A[lt+4],A[lt+5],A[lt+6],A[lt+7],A[lt+8],A[lt+9],A[lt+10],A[lt+11],0,0,0,1)}},i.rider.act(0,.016,0),T}var Pt=(i,t,e)=>new B(i,t,e),xe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ee=(i,t,e)=>i+(t-i)*e,_e=(i,t,e)=>{let n=xe((e-i)/(t-i));return n*n*(3-2*n)},je=i=>new ae(i),Au=11,pn=()=>(Au=Au*16807%2147483647,(Au-1)/2147483646),He=(i,t)=>i+pn()*(t-i),Dp=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ru=new Float64Array(65536).fill(-1),Ml=(i,t)=>{if(i<-128||i>127||t<-128||t>127)return Dp(i,t);let e=(i+128)*256+t+128;return Ru[e]<0?Ru[e]=Dp(i,t):Ru[e]},Pe=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return ee(ee(Ml(e,n),Ml(e+1,n),o),ee(Ml(e,n+1),Ml(e+1,n+1),o),a)},Qs=(i,t)=>Pe(i,t)*.55+Pe(i*2.1+5,t*2.1+9)*.3+Pe(i*4.3+1,t*4.3+3)*.15,ta=i=>Math.atan2(Math.sin(i),Math.cos(i)),tn=14,li=1.15,zr=i=>9.5+.55*Math.sin(2*i+.6)+.3*Math.sin(3*i+1),bl=Math.atan2(2.4,-9.3),kr=(i,t)=>new vn(i.map(([e,n])=>Pt(e,0,n))).getPoints(t),Fp=kr([[2.3,-6.3],[.9,-4.6],[-1.3,-2.6],[-1,-.2],[.7,1.7],[.1,4],[1,6.4],[1.4,9]],54),Pu=[kr([[-6,-2.4],[-4.6,-.9],[-2.6,-.75],[-1.1,-.75],[.6,-.8],[2.2,-.4],[3.3,.5]],26),kr([[2.2,-.4],[3.6,-1.7],[5.4,-2.5]],14),kr([[3.3,.5],[3.1,2.6],[4.4,4.2],[5.2,5.2]],16),kr([[-4.6,-.9],[-4.4,.6],[-3.4,2.4]],12)],Hr=(i,t,e)=>{let n=1e9;for(let s=0;s<i.length-1;s++){let r=i[s],o=i[s+1],a=o.x-r.x,l=o.z-r.z,c=xe(((t-r.x)*a+(e-r.z)*l)/(a*a+l*l)),h=t-r.x-a*c,u=e-r.z-l*c,d=h*h+u*u;d<n&&(n=d)}return Math.sqrt(n)},Zi=(i,t,e,n,s)=>Math.exp(-((i-e)**2+(t-n)**2)/(2*s*s)),Np=[[3.9,1.3,1.7,1.05],[4.5,-.9,1,1.05],[2.6,-2.5,1,1.1],[-3.4,3.2,1.2,1],[-5.6,1.7,2.1,1.05],[6.3,-4,2.3,1.15],[-2.9,-4.6,1.1,1.2]],E_=(i,t)=>Math.min(Hr(Fp,i,t),Math.hypot(i-2.3,t+6.3)-.55),Up=(i,t)=>{let e=[];return(n,s)=>{let r=Math.floor(n)+16,o=Math.floor(s)+16;if(r<0||r>31||o<0||o>31)return Hr(i,n,s);let a=e[r*32+o];if(!a){a=e[r*32+o]=[];for(let c=0;c<i.length-1;c++)Hr([i[c],i[c+1]],r-15.5,o-15.5)<t+.72&&a.push([i[c],i[c+1]])}let l=99;for(let c of a)l=Math.min(l,Hr(c,n,s));return l}},w_=Up(Fp,1.1),Cu=[...Pu,kr([[4.7,4.55],[5.2,5.2],[5.25,6.3]],8)].map(i=>Up(i,.5));function be(i,t,e=Math.min(w_(i,t),Math.hypot(i-2.3,t+6.3)-.55)){let n=Math.hypot(i,t),s=Math.atan2(i,t),r=.95+(Qs(i*.35+3,t*.35)-.5)*.75;r+=2.4*Zi(i,t,-6.2,-3.6,1.45)+3.2*Zi(i,t,2.4,-9.3,1.75)+1.7*Zi(i,t,-3.6,-11,1.8)+1.2*Zi(i,t,11,-4.4,1.6)+1.1*Zi(i,t,-11.6,1.2,1.4)+.9*Zi(i,t,7.6,-9.6,1.5);for(let[h,u,d,f]of Np){let g=Math.hypot(i-h,t-u);g<d*1.5&&(r=ee(f,r,_e(d*.75,d*1.5,g)))}let o=Zi(i,t,-6.2,-3.6,.62),a=Zi(i,t,2.4,-9.3,.95);r=ee(r,3.2,o*.7),r=ee(r,3.72,Math.min(1,a*1.25)),r=ee(r,3.66,Math.min(1,Zi(i,t,1.32,-8.78,.62)*1.4)),Math.abs(ta(s-bl))>.2&&(r=ee(li-.1,r,_e(.5,1.25,Math.abs(n-zr(s)))));let l=Math.hypot((i-1.5)/9,(t-13)/7.5)+(Qs(i*.5+7,t*.5)-.5)*.2,c=1-_e(.6,.97,l);return r=ee(r,.24,1-_e(.9,1.25,l)),r=ee(r,-1.5,c),r=ee(-.6,r,_e(.34,1.08,e)),r-_e(13.1,14,n)*.3*(1-c)}var Lu=(i,t)=>[Pe(Math.sin(i)*4+9,Math.cos(i)*4+t*5),Pe(Math.sin(i)*9+3,Math.cos(i)*9+t*9)],Bp=(i,t,e)=>tn*(1-Math.pow(i,1.55)*.94)*(1+((t-.8)*.2+(e-.5)*.08)*Math.min(1,i*5)),Op=(i,t,e)=>ee(i,-10.5-2*e,Math.pow(t,.92));function zp(i,t){let e=be(tn*Math.sin(i),tn*Math.cos(i)),n=0,s=1;for(let a=0;a<22;a++){let l=(n+s)/2;Op(e,l,Lu(i,l)[0])>t?n=l:s=l}let[r,o]=Lu(i,n);return n<1e-4?tn:Bp(n,r,o)}var Si={th:-1.42,y:-2.12,a:5.15,b:2.5,p:2.7},Iu=new Map,Jt=(i,t,e,n=.04)=>{let s=i+" "+t+" "+e+" "+n;return Iu.has(s)||Iu.set(s,new xl(i,t,e,1,Math.min(n,i/2.1,t/2.1,e/2.1))),Iu.get(s)},ve=(i,t,e,n=14)=>new Kn(i,t,e,n),Pn=(i,t,e=12)=>new Ao(i,t,e),Ce=(i,t=2)=>new Uo(i,t),ni=(i,t=[0,0,0],e=[1,1,1])=>new ye().compose(Pt(...i),new Cn().setFromEuler(new ln(...t)),Pt(...e));function O(i,t,e=[0,0,0],n=[0,0,0],s=[1,1,1],r=.22){let o=!!i.index,a=o?i.toNonIndexed():i,l=x=>{let m=a.attributes[x];return new Ee(o?m.array:m.array.slice(),m.itemSize)};i=new Me,i.setAttribute("position",l("position")),i.setAttribute("normal",l("normal")),i.computeBoundingBox();let{min:c,max:h}=i.boundingBox,u=i.attributes.position,d=je(t),f=new Float32Array(u.count*3),g=h.y-c.y||1;for(let x=0;x<u.count;x++){let m=1-r*(1-(u.getY(x)-c.y)/g);f[x*3]=d.r*m,f[x*3+1]=d.g*m,f[x*3+2]=d.b*m}return i.setAttribute("color",new Ee(f,3)),i.applyMatrix4(ni(e,n,s))}var Ae=i=>pp(i,!1),T_=(i,t,e,n,s=0,r=1)=>i.clone().applyMatrix4(ni([t,e,n],[0,s,0],[r,r,r]));async function kp(i,t,e){let n=performance.now(),s=async(tt=10)=>{performance.now()-n>tt&&(await e(),n=performance.now())},r=[],o=[],a=[],l=[],c=[],h=(tt,ot,yt,St="#ffc66b",gt=1,st=pn()*9,pt=0)=>c.push([tt,ot,yt,je(St),gt,st,pt]),u=new Je({vertexColors:!0}),d=(tt,ot=u,yt=!0,St=!0)=>{let gt=new de(tt,ot);return gt.castShadow=yt,gt.receiveShadow=St,gt},f=new xn({color:"#8fc4e8"});t.paneMat=f;let g=512,x=new Uint8Array(g*g*4),m=new Uint8Array(g*g*4),p=je(),S=(tt,ot,yt=1)=>{p.copy(tt).convertLinearToSRGB(),x[ot]=xe(p.r*yt)*255,x[ot+1]=xe(p.g*yt)*255,x[ot+2]=xe(p.b*yt)*255,x[ot+3]=255},y=je("#55a84a"),v=je("#93cc56"),w=je("#3a8f50"),T=je("#f6dda4"),C=je("#d9c78e"),A=je("#bfa888"),M=je("#e9c98f"),_=je("#8d5b3a"),P=je("#b4dd5f"),F=je(),G=(tt,ot,yt)=>F.copy(y).lerp(v,_e(.3,.72,Qs(tt*.55,ot*.55))).lerp(w,_e(.55,.8,Qs(tt*.4+20,ot*.4))*.65).lerp(P,_e(1.6,3.6,yt)*.6);for(let tt=0;tt<g;tt++){await s();for(let ot=0;ot<g;ot++){let yt=-tn+2*tn*(ot+.5)/g,St=-tn+2*tn*(tt+.5)/g,gt=tt*g+ot,st=Math.hypot(yt,St);if(st>tn+.3)continue;let pt=be(yt,St),Ct=Pe(yt*5,St*5),Ht=Math.atan2(yt,St),Zt=.6;if(pt>.3)for(let le of Cu)Zt=Math.min(Zt,le(yt,St));m[gt*4]=xe((pt+1.5)/2.5)*255,m[gt*4+1]=Zt/.6*255,m[gt*4+2]=Math.abs(ta(Ht-bl))>.2?xe(Math.abs(st-zr(Ht)))*255:255,m[gt*4+3]=255,G(yt,St,pt),Math.abs(yt+5.6)<1.5&&Math.abs(St-1.7)<1.15&&F.lerp(_,.92),S(F,gt*4,.95+Ct*.1)}}let K=new hs(x,g,g);K.colorSpace=en,K.magFilter=Hn,K.minFilter=oi,K.generateMipmaps=!0,K.anisotropy=4,K.needsUpdate=!0;let U=new hs(m,g,g);U.magFilter=U.minFilter=Hn,U.needsUpdate=!0;let N=async(tt,ot,yt)=>{let St=[],gt=[],st=[];for(let Zt=0;Zt<=tt;Zt++){await s();for(let le=0;le<=ot;le++){let Bt=tn*Zt/tt,ie=le/ot*Math.PI*2,Yt=Bt*Math.sin(ie),ce=Bt*Math.cos(ie);St.push(Yt,yt(Yt,ce),ce),gt.push((Yt+tn)/2/tn,(ce+tn)/2/tn)}}for(let Zt=0;Zt<tt;Zt++)for(let le=0;le<ot;le++){let Bt=Zt*(ot+1)+le,ie=Bt+ot+1;st.push(Bt,ie,ie+1,Bt,ie+1,Bt+1)}let pt=new Me;pt.setAttribute("position",new fe(St,3)),pt.setAttribute("uv",new fe(gt,2)),pt.setIndex(st),pt.computeVertexNormals();let Ct=pt.attributes.normal.array,Ht=(ot+1)*3;return Ct.copyWithin(Ct.length-Ht,Ct.length-2*Ht,Ct.length-Ht),pt},$=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;t.NOISE=$;let et=new Je({map:K}),lt=tt=>`vec3(${tt.r.toFixed(4)},${tt.g.toFixed(4)},${tt.b.toFixed(4)})`;et.onBeforeCompile=tt=>{tt.uniforms.uH={value:U},tt.vertexShader=tt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D uH;`+$).replace("#include <map_fragment>",`#include <map_fragment>
    {vec2 q=vW.xz+vW.y*vec2(.9,-.7);vec3 F=texture2D(uH,vMapUv).rgb;float hh=F.r*2.5-1.5,near=smoothstep(.026,.01,fwidth(vW.x)+fwidth(vW.z));
    float a=vn(q*vec2(9.,3.2)+vn(q*2.)*3.),b=vn(q*vec2(3.,11.)+7.),e2=vn(q*13.+9.),e3=near>0.?vn(q*39.+3.):.5,eg=(vn(q*4.7)-.5)*.74+(e2-.5)*.25+(e3-.5)*.08;
    vec3 k=diffuseColor.rgb*(.88+.16*a+.1*b);k*=1.+near*.16*(vn(q*vec2(46.,15.)+vn(q*7.)*5.)-.5);
    float f=hh+eg*.17,w=max(.006,fwidth(f)*.75),S=1.-smoothstep(.45-w,.45+w,f);
    k*=1.+.2*(1.-smoothstep(.45,.56,f));k=mix(k,${lt(T)}*(.93+.1*a+near*.08*(e3-.5))*(1.-.3*smoothstep(.35,.45,f)),S);k=mix(k,${lt(C)},1.-smoothstep(-.5,.02,hh));
    float d=F.g*.6+eg*.11,wd=max(.005,fwidth(d)*.75),D=(1.-smoothstep(.23-wd,.23+wd,d))*(1.-S);k*=1.+.16*(1.-smoothstep(.23,.31,d))*(1.-S);k=mix(k,${lt(M)}*(.88+.16*b+near*.1*(e3-.5))*(1.-.26*smoothstep(.12,.23,d)),D);
    float g=F.b+eg*.15,wg=max(.006,fwidth(g)*.75),B=(1.-smoothstep(.43-wg,.43+wg,g))*.96;k=mix(k,${lt(A)}*(.84+.2*e2+near*.24*(e3-.5))*(1.-.2*smoothstep(.3,.43,g)),B);
    diffuseColor.rgb=k;}`)};let L=t.lite?74:104,q=t.lite?150:300,at=await N(L,q,(tt,ot)=>be(tt,ot)),Q=at.attributes.position.array;if(!t.lite)for(let tt=1,ot=L*(q+1);tt<q;tt+=2)for(let yt=0;yt<3;yt++)Q[(ot+tt)*3+yt]=(Q[(ot+tt-1)*3+yt]+Q[(ot+tt+1)*3+yt])/2;let J=d(at,et);i.add(J),await s();{let yt=[],St=[],gt=[],st=je(),pt=[],Ct=[],Ht=["#4f9a3d","#94623f","#a8764e","#b99478","#9d8272","#b39a8b","#8f7c80","#84738a"].map(je);for(let D=0;D<=150;D++){let it=D/150*Math.PI*2;pt.push(be(tn*Math.sin(it),tn*Math.cos(it)))}let Zt=pt.map((D,it)=>{let At=it%150/150*Math.PI*2,Rt=tn*.985*Math.sin(At),Et=tn*.985*Math.cos(At),Xt=be(Rt,Et),Wt=Pe(Rt*5,Et*5);return G(Rt,Et,Xt).lerp(T,1-_e(.34,.56,Xt+(Wt-.5)*.1)).lerp(C,1-_e(-.5,.02,Xt)).clone()}),le=D=>st.copy(Zt[D]);for(let D=0;D<=24;D++)for(let it=0;it<=150;it++){let At=D/24,Rt=it%150/150*Math.PI*2,[Et,Xt]=Lu(Rt,At),Wt=D?Bp(At,Et,Xt):tn,Kt=D?Op(pt[it],At,Et):pt[it];yt.push(Wt*Math.sin(Rt),Kt,Wt*Math.cos(Rt));let pe=xe((pt[it]-Kt)/11*9+(Xt-.5)*.9,0,6.99);st.copy(Ht[Math.floor(pe)]).lerp(Ht[Math.floor(pe)+1],_e(.7,1,pe%1)).multiplyScalar(1-At*.25),St.push(st.r,st.g,st.b)}for(let D=0;D<=24;D++)for(let it=0;it<=150;it++){let At=_e(.03,.5,pt[it]);le(it),Ct.push(st.r,st.g,st.b,(pt[it]-yt[(D*151+it)*3+1]+(1-At)*.5)/Math.max(At,.05))}for(let D=0;D<24;D++)for(let it=0;it<150;it++){let At=D*151+it,Rt=At+150+1;gt.push(At,Rt,Rt+1,At,Rt+1,At+1)}let Bt=new Me;Bt.setAttribute("position",new fe(yt,3)),Bt.setAttribute("lip",new fe(Ct,4)),Bt.setAttribute("color",new fe(St,3)),Bt.setIndex(gt),Bt.computeVertexNormals();let ie=new Je({vertexColors:!0});ie.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 lip;varying vec4 vL;varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=lip;vP=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vL;varying vec3 vP;${$}
      vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
      vec4 blocks(vec3 p,out float crack){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;vec3 id=i;for(int z=-1;z<2;z++)for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec3 g=vec3(x,y,z),o=h33(i+g),r=g+o*.8+.1-f;float d=dot(r,r);if(d<a){b=a;a=d;id=i+g;}else if(d<b)b=d;}crack=sqrt(b)-sqrt(a);return vec4(h33(id+7.7),h33(id+3.1).x);}
      vec4 bk;float ck;`).replace("#include <color_fragment>",`#include <color_fragment>
      {float dn=vL.w,wv=(vn(vP.xz*.55)-.5)*1.1+(vn(vP.xz*2.3)-.5)*.25;bk=blocks(vP*vec3(1.05,1.5,1.05)+vec3(0.,wv,0.),ck);
      float d=dn+wv*.6+(bk.w-.5)*.35;vec3 k=mix(vec3(.30,.135,.065),vec3(.42,.215,.105),smoothstep(.5,1.5,d));k=mix(k,vec3(.52,.33,.19),smoothstep(1.7,2.1,d));k=mix(k,vec3(.40,.28,.22),smoothstep(3.,3.5,d));k=mix(k,vec3(.33,.27,.27),smoothstep(4.8,5.6,d));k=mix(k,vec3(.24,.21,.26),smoothstep(7.,8.6,d));
      k*=.84+.34*bk.x;k*=mix(.45,1.,smoothstep(.0,.16,ck));k*=.93+.14*vn(vP.xy*9.+vP.z*7.);diffuseColor.rgb=k;}
      {vec2 cv=vec2(dot(vP.xz,vec2(${Math.cos(Si.th).toFixed(4)},${(-Math.sin(Si.th)).toFixed(4)})),vP.y-(${Si.y.toFixed(3)}))/vec2(${Si.a.toFixed(3)},${Si.b.toFixed(3)});if(dot(vP.xz,vec2(${Math.sin(Si.th).toFixed(4)},${Math.cos(Si.th).toFixed(4)}))>3.&&pow(abs(cv.x),${Si.p.toFixed(2)})+pow(abs(cv.y),${Si.p.toFixed(2)})<1.)discard;}
      {float a=atan(vP.x,vP.z)*14.,e=.13+.2*vn(vec2(a*1.1,3.))+.1*vn(vec2(a*3.7,8.)),w=clamp(fwidth(vL.w),.004,.05);
      diffuseColor.rgb*=mix(1.,.62,1.-smoothstep(e,e+.3,vL.w));diffuseColor.rgb=mix(diffuseColor.rgb,vL.rgb*(.96-.26*vL.w/e),1.-smoothstep(e-w,e+w,vL.w));}`).replace("#include <normal_fragment_maps>","{float rk=smoothstep(.25,.6,vL.w);vec3 tl=(bk.xyz-.5)*vec3(1.5,1.1,1.5)*rk;normal=normalize(normal+(viewMatrix*vec4(tl,0.)).xyz);}")};let Yt=d(Bt,ie,!1,!0);i.add(Yt);let ce=[],E=[],H=[],j=0;for(let D=0;D<=150;D++){let it=D/150*Math.PI*2,At=(tn-.01)*Math.sin(it),Rt=(tn-.01)*Math.cos(it),Et=Math.min(0,pt[D]);ce.push(At,.02,Rt,At*1.001,Et-.05,Rt*1.001),E.push(it,1,it,0),D<150&&(pt[D]<0||pt[D+1]<0)&&H.push(j,j+1,j+3,j,j+3,j+2),j+=2}let W=new Me;W.setAttribute("position",new fe(ce,3)),W.setAttribute("uv",new fe(E,2)),W.setIndex(H),i.add(new de(W,new Be({transparent:!0,side:2,uniforms:{uT:t.time,uA:t.w1,uB:t.w2,uF:t.foam,uL:t.lum},vertexShader:"varying vec2 v;varying float y;void main(){v=uv;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying float y;uniform float uT,uL;uniform vec3 uA,uB,uF;${$}
    void main(){float s=(v.x>3.14159?v.x-6.28318:v.x)*14.,c=vn(vec2(v.x*22.+uT*.3,v.y*4.-uT*.5));vec3 k=mix(uB,uA,v.y*.8+c*.25);
    float ray=vn(vec2(s*1.9+y*1.5+uT*.17,1.5))*.6+vn(vec2(s*4.3+y*3.2-uT*.23,7.))*.4;k+=uA*.42*smoothstep(.5,.82,ray)*smoothstep(-1.45,-.1,y);
    float px=fwidth(s);if(px<.12)for(int i=0;i<${t.lite?6:9};i++){float n=float(i),r1=h21(vec2(n,3.7)),r2=h21(vec2(n*1.7,9.1)),dir=mod(n,2.)<.5?1.:-1.,big=.25+.17*r2;
      vec2 p=vec2((s-(mod(n*2.31+r1*2.+dir*uT*(.13+.16*r1),20.8)-9.))*dir,y+.42+.72*fract(r2*5.3)-.05*sin(uT*1.1+n*2.))/big;if(abs(p.x)>1.||abs(p.y)>.6)continue;
      p.y+=.07*sin(p.x*5.-uT*(6.+3.*r1)+n)*smoothstep(.35,-.6,p.x);float aa=px/big*1.3,body=length(p*vec2(1.,1.9+.5*r1))-.5,tail=max(abs(p.y)-(-p.x-.36)*.8,max(-p.x-.74+.35*abs(p.y),p.x+.4)),fin=max(abs(p.x+.04)-.17,abs(p.y-.2)-.13+.4*abs(p.x+.12));
      float d=min(min(body,tail),fin);vec3 h=mod(n,3.)<.5?vec3(1.,.19,.015):mod(n,3.)<1.5?vec3(1.,.47,.02):vec3(.93,.09,.13);h=mix(h,h*1.1+.07,smoothstep(.02,-.24,p.y));h=mix(h,vec3(1.,.95,.86),smoothstep(aa,-aa,abs(p.x-.13+.25*p.y*p.y)-.055)*step(body,.02));
      h=mix(h,vec3(.05,.04,.08),smoothstep(aa,-aa,length(p-vec2(.32,.045))-.05));k=mix(k,mix(h,k,.08+.16*clamp(-y,0.,1.)),smoothstep(aa,-aa,d)*smoothstep(.12,.07,px));}
    k*=uL;k+=smoothstep(.93,1.,v.y)*.35*uL;gl_FragColor=vec4(k,.86);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`})))}await s();let nt=new Bo({roughness:.22,metalness:0,transparent:!0});t.wet={value:.3};let z=Te.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap[^;]*?\)) : 1\.0;/,"directLight.color *= mix( uWet, 1.0, receiveShadow ? $1 : 1.0 );");nt.onBeforeCompile=tt=>{Object.assign(tt.uniforms,{uT:t.time,uH:{value:U},uA:t.w1,uB:t.w2,uF:t.foam,uS:t.skyC,uP:t.surf,uD:t.surfD,uL:t.lum,uSf:t.self,uSea:t.sea,uIs:t.isle,uWet:t.wet});let ot=`uniform float uT,uL,uSf,uSea,uWet;uniform vec4 uIs;uniform sampler2D uH;uniform vec3 uA,uB,uF,uS;uniform vec2 uP,uD;varying vec3 vW;varying float vB;varying vec2 vU;${$}`;tt.vertexShader=tt.vertexShader.replace("#include <common>",`#include <common>
`+ot).replace("#include <begin_vertex>",`#include <begin_vertex>
    vU=uv;float hh=texture2D(uH,uv).r*2.5-1.5;float sea=smoothstep(-.5,-1.4,hh);vec2 q=position.xz-uP,nr=normalize(uP),tg=vec2(nr.y,-nr.x);float al=dot(q,tg)+.45*dot(uD,tg),sd=-dot(q,nr);
    float rad=length(position.xz);float edge=1.-smoothstep(13.4,14.,rad);
    vB=.95*uSea*(1.-.72*uIs.z)*exp(-pow((sd-.74)/.44,2.))*exp(-pow(al/1.75,2.))*edge;
    transformed.y+=sea*edge*(sin(position.x*1.1+uT*1.2)*.05+sin(position.z*1.7-uT*1.5+position.x*.6)*.05)+vB;vW=transformed;`),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
`+ot+"float foamK,glint;").replace("#include <lights_fragment_begin>",z).replace("#include <color_fragment>",`float dep=-(texture2D(uH,vU).r*2.5-1.5);vec2 q=vW.xz;if(dep<-.3||(dep<-.01&&length(q)>13.8))discard;
      float n1=vn(q*2.2+vec2(uT*.25,-uT*.35)),n2=vn(q*5.+vec2(-uT*.5,uT*.4)),n3=vn(q*11.+uT*.3);
      vec3 cw=mix(uA,uB,smoothstep(.1,1.35,dep+(n1-.5)*.35));
      float ln=sin(dep*15.-uT*1.7+n1*4.);
      foamK=(1.-smoothstep(.03,.12,dep+(n2-.5)*.09));
      foamK=max(foamK,smoothstep(.55,.8,ln)*(1.-smoothstep(.1,.62,dep))*step(.42,n2)*.85);
      float cap=smoothstep(.74,.93,vn(q*vec2(1.1,4.2)+vec2(uT*.2,-uT*.45))*.72+n1*.28)*smoothstep(.7,1.3,dep)*.55;
      foamK=max(foamK,cap);foamK=max(foamK,smoothstep(.56,.74,vB+(n3-.5)*.3));
      foamK=max(foamK,smoothstep(13.62,13.98,length(q)+(n2-.5)*.34)*.8);
      cw+=uA*smoothstep(.12,.4,vB)*.35;
      {vec2 gq=q*.95+vec2(uT*.06,-uT*.04),id=floor(gq);float r1=h21(id),r2=h21(id+17.3);vec2 d=(fract(gq)-.5-(vec2(r1,r2)-.5)*.55)/.95;float tw=pow(max(0.,sin(uT*(.7+r1*1.3)+r2*6.283)),5.),aa=fwidth(q.y)*.7+.004,ln2=min(abs(d.x),abs(d.y)),m=max(abs(d.x),abs(d.y)),L=.2*tw+.02;
      glint=tw*(smoothstep(aa+.03*max(0.,1.-m/L),0.,ln2)*smoothstep(L,L*.2,m)+.6*smoothstep(.1*tw+.01,0.,length(d)))*smoothstep(.35,1.,dep)*step(.35,r2);}
      if(uIs.z>.01){vec2 iq=q-uIs.xy;iq=vec2(dot(iq,vec2(.9713,-.2377))/1.36,dot(iq,vec2(.2377,.9713))/.84);float ie=length(iq)+(n2-.5)*.12;cw=mix(cw,uA*1.12,uIs.z*(1.-smoothstep(1.02,1.8,ie))*.85);foamK=max(foamK,uIs.z*(1.-smoothstep(.03,.17,abs(ie-1.03))));foamK=max(foamK,uIs.z*.75*smoothstep(.09,0.,abs(ie-1.34-.08*sin(uT*1.3)))*step(.42,n1));}
      float ca=pow(1.-abs(sin(n1*6.+n2*3.+uT*.6)),6.);cw+=ca*.14*uA*(1.-smoothstep(.2,1.1,dep));
      diffuseColor=vec4(mix(cw,uF,foamK),mix(mix(.72,.95,smoothstep(0.,.9,dep)),1.,foamK));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.42,.9,foamK);`).replace("#include <normal_fragment_maps>",`{vec2 e=vec2(.07,0.);vec2 a=q*2.6+vec2(uT*.45,uT*.3),b=q*6.3-vec2(uT*.6,-uT*.5);
      vec2 g=vec2(vn(a+e.xy)-vn(a-e.xy),vn(a+e.yx)-vn(a-e.yx))*1.5+vec2(vn(b+e.xy)-vn(b-e.xy),vn(b+e.yx)-vn(b-e.yx))*.95;
      normal=normalize((viewMatrix*vec4(normalize(vec3(-g.x*1.15,1.,-g.y*1.15)),0.)).xyz);}`).replace("#include <emissivemap_fragment>","{float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSf+uS*(fr*.75+.05)*(1.-foamK)+uF*glint*uL*.95;}")};let rt=d(await N(t.lite?72:96,t.lite?150:220,()=>0),nt,!1,!0);rt.renderOrder=1,i.add(rt),await s();let xt=new Be({transparent:!0,side:2,depthWrite:!1,uniforms:{uT:t.time,uA:t.w1,uF:t.foam,uL:t.lum},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT,uL;uniform vec3 uA,uF;${$}void main(){float s=vn(vec2(v.x*13.,v.y*4.5-uT*2.3)),s2=vn(vec2(v.x*30.,v.y*9.-uT*3.6));float k=s*.6+s2*.4;float ed=smoothstep(0.,.16,v.x+(s2-.5)*.1)*smoothstep(1.,.84,v.x+(s2-.5)*.1);float a=ed*(1.-smoothstep(.35,1.,v.y+(s-.5)*.5));vec3 c=mix(mix(uA,uF,.38),uF,smoothstep(.32,.72,k+v.y*.3))*uL;gl_FragColor=vec4(c,a*(.72+.28*k));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Ft=(tt,ot,yt)=>{let St=[],gt=[],st=[];for(let Ht=0;Ht<=ot;Ht++)for(let Zt=0;Zt<=tt;Zt++)St.push(...yt(Zt/tt-.5,Ht/ot)),gt.push(Zt/tt,Ht/ot);for(let Ht=0;Ht<ot;Ht++)for(let Zt=0;Zt<tt;Zt++){let le=Ht*(tt+1)+Zt,Bt=le+tt+1;st.push(le,Bt,Bt+1,le,Bt+1,le+1)}let pt=new Me;pt.setAttribute("position",new fe(St,3)),pt.setAttribute("uv",new fe(gt,2)),pt.setIndex(st);let Ct=new de(pt,xt);Ct.renderOrder=2,i.add(Ct)};for(let[tt,ot,yt]of[[-.2,.24,9],[.36,.13,7],[.02,.07,5]])Ft(10,26,(St,gt)=>{let st=tt+St*ot*(1+gt*.35),pt=tn-.12+.95*(1-Math.exp(-3.5*gt));return[pt*Math.sin(st),.04-yt*Math.pow(gt,1.45),pt*Math.cos(st)]});Ft(6,18,(tt,ot)=>{let yt=2.3+tt*.95,St=-8.05+ot*1;return[yt,Math.max(.03,be(yt,St)+.09),St+.08]}),await s();let Y=[];for(let tt=0;tt<160;tt++){let ot=-tt/160*Math.PI*2,yt=zr(ot);Y.push(Pt(yt*Math.sin(ot),li,yt*Math.cos(ot)))}let ct=new vn(Y,!0);ct.arcLengthDivisions=1200;let _t=ct.getLength();t.track=ct,t.trackLen=_t;let R=tt=>Math.abs(ta(Math.atan2(tt.x,tt.z)-bl))<.215;for(let tt of[-.17,.17]){let ot=[];for(let yt=0;yt<300;yt++){let St=yt/300,gt=ct.getPointAt(St),st=ct.getTangentAt(St);ot.push(Pt(gt.x-st.z*tt,li+.05,gt.z+st.x*tt))}i.add(d(O(new _i(new vn(ot,!0),460,.026,5,!0),"#8a8f9c",void 0,void 0,void 0,0)))}await s();let V=(tt,ot,yt=u,St=!0)=>{let gt=new vi(tt,yt,ot.length);return ot.forEach((st,pt)=>{gt.setMatrixAt(pt,st.m||ni(st.p,st.r,st.s)),st.c&&gt.setColorAt(pt,st.c)}),gt.castShadow=St,gt.receiveShadow=!0,i.add(gt),gt};{let tt=[],ot=Math.round(_t/.3);for(let yt=0;yt<ot;yt++){let St=ct.getPointAt(yt/ot),gt=ct.getTangentAt(yt/ot);tt.push({p:[St.x,li-.02,St.z],r:[0,Math.atan2(gt.x,gt.z),0]})}V(O(new Ti(.52,.06,.12),"#7d5236"),tt,u,!1)}await s();{let ot=new Gn;ot.moveTo(-1.22/2,-2.7),ot.lineTo(-1.22/2+.2,-2.7),ot.lineTo(-1.22/2+.2,-.85),ot.absarc(0,-.85,1.22/2-.2,Math.PI,0,!0),ot.lineTo(1.22/2-.2,-2.7),ot.lineTo(1.22/2,-2.7),ot.lineTo(1.22/2,0),ot.lineTo(-1.22/2,0);let yt=new jn(ot,{depth:.56,bevelEnabled:!1,curveSegments:10});yt.translate(0,0,-.28);let St=Ae([O(yt,"#dcbf98",void 0,void 0,void 0,.3),O(Jt(1.22+.02,.1,.74,.03),"#b98f68",[0,-.02,0]),O(Jt(1.22+.02,.13,.06,.02),"#e6cda8",[0,.09,.34]),O(Jt(1.22+.02,.13,.06,.02),"#e6cda8",[0,.09,-.34]),O(Jt(.24,.16,.66,.03),"#c9a87f",[-1.22/2,-.92,0])]),gt=[],st=Math.round(_t/1.22);for(let pt=0;pt<st;pt++){let Ct=ct.getPointAt(pt/st),Ht=ct.getTangentAt(pt/st);if(be(Ct.x,Ct.z)<.86&&(gt.push({p:[Ct.x,li-.07,Ct.z],r:[0,Math.atan2(Ht.x,Ht.z)+Math.PI/2,0]}),gt.length%2))for(let Zt of[-.36,.36]){let le=Ct.x-Ht.z*Zt,Bt=Ct.z+Ht.x*Zt;o.push(O(ve(.018,.025,.42,6),"#4a3b3a",[le,li+.22,Bt])),l.push(O(Ce(.065,1),"#fff0c4",[le,li+.46,Bt],void 0,void 0,0)),h(le,li+.46,Bt,"#ffb850",1.7)}}V(St,gt)}for(let tt of[-1,1]){await s();let ot=bl+tt*.215,yt=zr(ot),St=yt*Math.sin(ot),gt=yt*Math.cos(ot),st=new Gn;st.moveTo(-.72,-.4),st.lineTo(-.72,1.25),st.absarc(0,1.05,.74,Math.PI*.92,Math.PI*.08,!0),st.lineTo(.72,-.4);let pt=new zs;pt.moveTo(-.42,-.4),pt.lineTo(-.42,.78),pt.absarc(0,.78,.42,Math.PI,0,!0),pt.lineTo(.42,-.4),st.holes.push(pt);let Ct=ot+Math.PI/2,Ht=Ae([O(new jn(st,{depth:.34,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}),"#cdb594",[0,0,-.17]),O(Jt(.9,1.25,.05,.01),"#241a22",[0,.55,-tt*.1],void 0,void 0,0)]);o.push(Ht.applyMatrix4(ni([St,li-.05,gt],[0,Ct,0])))}await s();let Z=[],ut=(tt,ot,yt=.5)=>{let St=Math.hypot(tt,ot),gt=Math.atan2(tt,ot);if(St>13.3||Math.abs(St-zr(gt))<.8+yt*.3||be(tt,ot)<.62||E_(tt,ot)<1.05)return!0;for(let pt of Pu)if(Hr(pt,tt,ot)<.45)return!0;for(let[pt,Ct,Ht]of Np)if(Math.hypot(tt-pt,ot-Ct)<Ht*1.08)return!0;if(Math.hypot(tt+6.2,ot+3.6)<1.7)return!0;for(let[pt,Ct,Ht]of[[2.6,4,2.1],[-3.1,4.4,1.15],[7,-1.9,1.5],[5.4,3.9,2.5]])if(Math.hypot(tt-pt,ot-Ct)<Ht)return!0;return Z.some(pt=>Math.hypot(pt[0]-tt,pt[1]-ot)<yt)},mt=[],Tt=[];for(let tt=0;tt<1500&&mt.length+Tt.length<185;tt++){tt%40===0&&await s();let ot=pn()*6.283,yt=Math.sqrt(pn())*13.3,St=yt*Math.sin(ot),gt=yt*Math.cos(ot),st=Qs(St*.35+40,gt*.35);if(st<(yt>9?.4:.56)||ut(St,gt,.62))continue;Z.push([St,gt]);let pt=He(.72,1.25),Ct=be(St,gt);(gt<-4||st>.62||pn()<.25?Tt:mt).push({p:[St,Ct-.06,gt],r:[0,pn()*6,0],s:[pt,pt*He(.9,1.2),pt],c:je().setHSL(0,0,He(.82,1.12))})}let bt=(tt,ot,yt,St)=>{let gt=Ce(tt,ot),st=gt.attributes.position,pt=Pt(0,0,0);for(let Ct=0;Ct<st.count;Ct++){pt.fromBufferAttribute(st,Ct);let Ht=Pe(pt.x/tt*2.3+St,pt.y/tt*2.3+pt.z/tt*1.7+St*2);pt.multiplyScalar(1+(Ht-.5)*yt),st.setXYZ(Ct,pt.x,pt.y,pt.z)}return gt},ft=new Je({vertexColors:!0});ft.onBeforeCompile=tt=>{tt.uniforms.uT=t.time,tt.vertexShader=tt.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
{float p=instanceMatrix[3].x*.7+instanceMatrix[3].z*.5;transformed.x+=sin(uT*1.5+p)*.045*position.y*position.y;transformed.z+=cos(uT*1.2+p)*.025*position.y*position.y;}
#endif`)};let Lt=Ae([O(ve(.06,.1,.5,7),"#7a4f35",[0,.22,0]),O(bt(.44,2,.34,1),"#58a942",[0,.78,0],void 0,void 0,.5),O(bt(.32,2,.34,4),"#74bf49",[.24,.98,.1],void 0,void 0,.42),O(bt(.31,2,.34,8),"#4b9d40",[-.25,.9,-.09],void 0,void 0,.5),O(bt(.24,1,.3,3),"#8fd055",[0,1.2,.02],void 0,void 0,.32)]),ne=Ae([O(ve(.05,.08,.35,6),"#6b4630",[0,.15,0]),O(Pn(.42,.6,9),"#2c7d4d",[0,.52,0],void 0,void 0,.5),O(Pn(.34,.52,9),"#358c50",[0,.84,0],[0,.4,0],void 0,.45),O(Pn(.25,.46,9),"#43a057",[0,1.13,0],[0,.8,0],void 0,.4),O(Pn(.14,.32,9),"#5bb862",[0,1.4,0],void 0,void 0,.3)]),I=[[Lt,mt],[ne,Tt]].map(([tt,ot])=>({o:V(tt,ot,ft),l:ot,k:new Float32Array(ot.length).fill(1)}));t.duck=(tt,ot,yt,St)=>{let gt=ot.x-tt.x,st=ot.z-tt.z,pt=gt*gt+st*st;for(let Ct of I){let Ht=!1;Ct.l.forEach((Zt,le)=>{let Bt=Zt.p[0]-tt.x,ie=Zt.p[2]-tt.z,Yt=(Bt*gt+ie*st)/pt,ce=Math.abs(Bt*st-ie*gt)/Math.sqrt(pt),E=ee(1.6,3.7,xe(Yt)),H=1-.66*yt*_e(1.02,.93,Yt)*_e(-.05,.1,Yt)*_e(E+1.1,E-.3,ce);if(Math.abs(H-Ct.k[le])<.004)return;Ct.k[le]+=(H-Ct.k[le])*Math.min(1,St*5);let j=Ct.k[le];Ct.o.setMatrixAt(le,ni(Zt.p,Zt.r,[Zt.s[0]*ee(1,j,.7),Zt.s[1]*j,Zt.s[2]*ee(1,j,.7)])),Ht=!0}),Ht&&(Ct.o.instanceMatrix.needsUpdate=!0)}};let b=[],X=[],dt=["#ffffff","#ffd84f","#ff8fb0","#b69cff","#ff7a4f"].map(je);for(let tt=0;tt<5200&&b.length<(t.lite?900:1500);tt++){tt%60===0&&await s();let ot=pn()*6.283,yt=Math.sqrt(pn())*13.6,St=yt*Math.sin(ot),gt=yt*Math.cos(ot),st=be(St,gt);if(st<.6||Math.abs(yt-zr(ot))<.55||Math.abs(St+5.6)<1.6&&Math.abs(gt-1.7)<1.25||Pu.some(Ct=>Hr(Ct,St,gt)<.3))continue;let pt=He(.6,1.3);Qs(St*.9+60,gt*.9)>.56&&X.length<420?X.push({p:[St,st+.1,gt],s:[pt,pt,pt],c:dt[Math.floor(Qs(St*.5,gt*.5+80)*9.9)%5]}):b.push({p:[St,st-.02,gt],r:[0,pn()*6,0],s:[pt,pt,pt],c:je().setHSL(.27+pn()*.05,.55,He(.38,.56))})}let Dt=tt=>Cu[Cu.length-1](tt.p[0],tt.p[2])>.3;for(let tt of[b,X])tt.splice(0,1e4,...tt.filter(ot=>Dt(ot)&&(tt===b||!Z.some(yt=>Math.hypot(yt[0]-ot.p[0],yt[1]-ot.p[2])<.5))));V(Ae([-1,0,1].map(tt=>O(Pn(.024,.2,3),"#ffffff",[tt*.045,.09,Math.abs(tt)*.02],[0,0,-tt*.35],void 0,.35))),b,ft,!1),V(Ae([O(ve(.03,.058,.035,6),"#ffffff",void 0,void 0,void 0,.12),O(Pn(.02,.03,5),"#ffe9a0",[0,.03,0],void 0,void 0,0),O(ve(.008,.008,.12,3),"#6bb04a",[0,-.06,0],void 0,void 0,0)]),X,u,!1),await s();let vt="#8a5a3b",te=(tt,ot,yt,St,gt,st,pt,Ct,Ht=1)=>{let Zt=[],le=[],Bt=St*.62,ie=Math.atan2(Bt,St/2+.02),Yt=Math.hypot(Bt,St/2)+.2,ce=new Gn;ce.moveTo(-St/2,0),ce.lineTo(St/2,0),ce.lineTo(0,Bt),Zt.push(O(Jt(St,st,gt,.04),pt,[0,st/2,0]),O(Jt(St+.1,.18,gt+.1,.04),"#b9a390",[0,.06,0]),O(new jn(ce,{depth:gt-.02,bevelEnabled:!1}),pt,[0,st-.02,-gt/2+.01],void 0,void 0,0));for(let it of[-1,1]){Zt.push(O(Jt(Yt,.12,gt+.34,.05),Ct,[it*(St/4+.055),st+Bt/2+.02,0],[0,0,-it*ie],void 0,.1));for(let At of[-1,1])Zt.push(O(Jt(.08,st,.08,.02),vt,[it*St/2,st/2,At*gt/2]))}Zt.push(O(Jt(.13,.13,gt+.4,.05),je(Ct).multiplyScalar(.75).getStyle(),[0,st+Bt+.07,0]),O(Jt(St+.02,.07,.05,.02),vt,[0,st,gt/2+.02]),O(Jt(.2,.62,.2,.03),"#c58a6b",[St*.24,st+Bt*.82,-gt*.22]),O(Jt(.26,.08,.26,.03),"#8d6a5a",[St*.24,st+Bt*.82+.32,-gt*.22])),Zt.push(O(Jt(.27,.5,.07,.03),"#6b3f2a",[0,.29,gt/2+.02]),O(Ce(.02,1),"#ffd977",[.08,.3,gt/2+.07]));let E=(it,At,Rt,Et)=>{Zt.push(O(Jt(.27,.3,.05,.02),"#fff6e4",[it,At,Rt],[0,Et,0])),le.push(O(Jt(.2,.22,.06,.01),"#ffffff",[it+Math.sin(Et)*.012,At,Rt+Math.cos(Et)*.012],[0,Et,0],void 0,0)),Zt.push(O(Jt(.02,.23,.08,.005),"#fff6e4",[it,At,Rt],[0,Et,0]),O(Jt(.21,.02,.08,.005),"#fff6e4",[it,At,Rt],[0,Et,0]),O(Jt(.3,.07,.09,.02),"#d9694f",[it+Math.sin(Et)*.03,At-.19,Rt+Math.cos(Et)*.03],[0,Et,0]))};E(-St*.31,st*.56,gt/2+.01,0),E(St*.31,st*.56,gt/2+.01,0);for(let it of[-1,1])E(it*(St/2+.01),st*.56,gt*.2,it*Math.PI/2),E(it*(St/2+.01),st*.56,-gt*.2,it*Math.PI/2);E(0,st+Bt*.34,gt/2+.01,0);let H=be(tt,ot)-.02,j=ni([tt,H,ot],[0,yt,0],[Ht,Ht,Ht]);for(let it of Zt)o.push(it.applyMatrix4(j));for(let it of le)a.push(it.applyMatrix4(j));let W=(it,At,Rt)=>Pt(it,At,Rt).applyMatrix4(j),D=W(0,st*.55,gt/2+.35);h(D.x,D.y,D.z,"#ffab4a",2.5*Ht);for(let it of[-1,1])D=W(it*(St/2+.3),st*.55,0),h(D.x,D.y,D.z,"#ff9f40",2*Ht);return W(St*.24,st+Bt*.82+.4,-gt*.22)},Vt=[];for(let tt of[[3.9,1.2,.25,1.45,1.35,.95,"#fff0d2","#e2633f",1.12],[4.7,-1.1,-.5,1,1,.8,"#ffe3bd","#3f86b8"],[2.55,-2.6,.55,1.05,1,.85,"#fbeedb","#c9543f"],[-3.4,3.2,.7,1.1,1,.8,"#ffe9c9","#5b9a5a"],[-2.9,-4.6,.2,1.1,1.05,.85,"#fff1dc","#d98a35"]])Vt.push(te(...tt)),await s();await s();{for(let gt=0;gt<15;gt++){let st=gt/14-.5;o.push(O(Jt(.155,.06,.86,.02),gt%2?"#b57a4a":"#a56c40",[-1.05+st*2.5,.98+.5*(1-4*st*st),-.75],[0,0,-4*st*1/2.5*.98]))}for(let gt of[-.4,.4]){let st=[],pt=[];for(let Ct=0;Ct<=12;Ct++){let Ht=Ct/12-.5;st.push(Pt(-1.05+Ht*2.5,.98+.42+.5*(1-4*Ht*Ht),-.75+gt)),pt.push(Pt(-1.05+Ht*2.5,.98-.06+.5*(1-4*Ht*Ht),-.75+gt)),Ct%2===0&&o.push(O(Jt(.05,.44,.05,.01),"#8a5a3b",[st[Ct].x,st[Ct].y-.2,st[Ct].z]))}for(let Ct of[st,pt])o.push(O(new _i(new vn(Ct),20,.038,6),"#8a5a3b"))}}let se=(tt,ot,yt=be(tt,ot))=>{o.push(O(ve(.022,.035,.78,6),"#4b3a3f",[tt,yt+.37,ot]),O(Pn(.12,.1,4),"#4b3a3f",[tt,yt+.97,ot],[0,.78,0])),l.push(O(Jt(.13,.16,.13,.03),"#fff0c4",[tt,yt+.84,ot],void 0,void 0,0)),h(tt,yt+.84,ot,"#ffb54d",1.9)};for(let[tt,ot]of[[-2.35,-1.25],[-2.35,-.22],[.28,-1.28],[.28,-.24],[1.7,.1],[1.72,2.35],[-4.1,-1.35],[3.3,-1.1],[4.6,-2.6],[-3.9,1.1],[7.15,2.5],[-5.3,-2]])se(tt,ot);await s();let $t=Pt(-6.2,be(-6.2,-3.6)-.12,-3.6),Nt=.42;{let tt=[O(ve(.5,.8,2.1,12),"#fff1d8",[0,1.05,0]),O(ve(.84,.9,.26,12),"#b89c86",[0,.1,0]),O(ve(.63,.65,.08,12),vt,[0,1.25,0]),O(ve(.54,.56,.1,12),vt,[0,2.08,0]),O(Pn(.68,.85,12),"#d5553d",[0,2.52,0],void 0,void 0,.3),O(Ce(.07,1),"#ffd35c",[0,2.98,0]),O(Jt(.36,.62,.1,.04),"#7a4a30",[0,.42,.74],[-.14,0,0]),O(ve(.07,.07,.5,8),vt,[0,2.12,.62],[Math.PI/2,0,0])];for(let st of[0,1]){let pt=1.02+st*.62,Ct=.67-st*.07;tt.push(O(Jt(.25,.28,.06,.03),"#fff9ea",[0,pt,Ct])),a.push(O(Jt(.18,.21,.07,.01),"#fff",[0,pt,Ct+.012],void 0,void 0,0).applyMatrix4(ni([$t.x,$t.y,$t.z],[0,Nt,0])))}for(let st of tt)o.push(st.applyMatrix4(ni([$t.x,$t.y,$t.z],[0,Nt,0])));h($t.x+.45,$t.y+1.2,$t.z+1.1,"#ffab4a",2.8);let ot=[O(Ce(.13,1),"#b5452f")];for(let st=0;st<4;st++){let pt=[O(Jt(.07,1.8,.06,.02),vt,[0,.95,0]),O(Jt(.42,1.32,.025,.01),"#fffaf0",[.25,1.1,.01],void 0,void 0,.08)];for(let Ct=0;Ct<5;Ct++)pt.push(O(Jt(.46,.028,.05,.01),"#a8754e",[.25,.5+Ct*.3,.015]));pt.push(O(Jt(.028,1.34,.05,.01),"#a8754e",[.46,1.1,.015])),ot.push(Ae(pt).applyMatrix4(ni([0,0,0],[0,0,st*Math.PI/2])))}let yt=d(Ae(ot)),St=new ze;St.position.copy($t).add(Pt(Math.sin(Nt)*.9,2.12,Math.cos(Nt)*.9)),St.rotation.y=Nt,St.add(yt),i.add(St);let gt=t.mill={a:0,v:.75,at:St.position};r.push((st,pt)=>{gt.v=ee(gt.v,.75,1-Math.exp(-pt*.9)),gt.a+=gt.v*pt,yt.rotation.z=-gt.a})}await s();{for(let st=0;st<5;st++){await s();let pt=.8+st*.45;o.push(O(Jt(2.7,.16,.27,.07),"#7b4c30",[-5.6,1.06,pt]));for(let Ct=0;Ct<9;Ct++){let Ht=-6.8+Ct*.3,Zt=1.06+.1;st%3===0?o.push(O(Ce(.105,1),"#7ccf55",[Ht,Zt+.06,pt],void 0,[1,.8,1],.4),O(Ce(.06,1),"#c5ee8d",[Ht,Zt+.11,pt])):st%3===1?o.push(O(Ce(.11,1),"#ff8c2e",[Ht,Zt+.06,pt],void 0,[1.1,.8,1.1],.35),O(ve(.014,.02,.08,4),"#4e8a3a",[Ht,Zt+.17,pt])):o.push(O(Pn(.06,.24,5),"#4faa3f",[Ht,Zt+.14,pt],void 0,void 0,.4),O(Ce(.045,1),"#f04438",[Ht+.05,Zt+.1,pt+.05]))}}let ot=st=>{for(let pt=0;pt<st.length-1;pt++){let[Ct,Ht]=[st[pt],st[pt+1]],Zt=Math.max(1,Math.round(Math.hypot(Ht[0]-Ct[0],Ht[1]-Ct[1])/.5));for(let le=0;le<Zt;le++){let Bt=ee(Ct[0],Ht[0],le/Zt),ie=ee(Ct[1],Ht[1],le/Zt),Yt=ee(Ct[0],Ht[0],(le+1)/Zt),ce=ee(Ct[1],Ht[1],(le+1)/Zt),E=be(Bt,ie),H=be(Yt,ce),j=Math.hypot(Yt-Bt,ce-ie),W=-Math.atan2(ce-ie,Yt-Bt);o.push(O(Jt(.07,.42,.07,.02),"#c79a6b",[Bt,E+.18,ie]));for(let D of[.16,.3])o.push(O(Jt(j,.045,.035,.01),"#d9b07f",[(Bt+Yt)/2,(E+H)/2+D,(ie+ce)/2],[0,W,Math.atan2(H-E,j)]))}}};await s(),ot([[-7.3,.45],[-7.3,2.95],[-3.95,2.95]]);let yt=Ae([O(bt(.2,2,.3,2),"#fffaf0",[0,.27,0],void 0,[1,.85,1.25],.28),O(Ce(.095,1),"#ffeedd",[0,.36,.27],void 0,[.9,1,1.15]),O(bt(.08,1,.3,5),"#ffffff",[0,.45,.23]),O(Ce(.04,1),"#f3b7a6",[.1,.37,.24],void 0,[1.5,.6,.8]),O(Ce(.04,1),"#f3b7a6",[-.1,.37,.24],void 0,[1.5,.6,.8]),...[[-.09,.13],[.09,.13],[-.09,-.13],[.09,-.13]].map(([st,pt])=>O(ve(.025,.025,.16,5),"#4a3a3a",[st,.08,pt]))]),St=[[3.05,-8.5,.1],[1.22,-9.45,.9],[-8.6,1.7,1],[-9,.6,2.6],[-8,-4.6,1.2],[6.95,3.75,4.9],[-2.3,1.2,1.6],[3.55,-9,-.5]].map(([st,pt,Ct])=>({x:st,z:pt,r:Ct})),gt=V(yt,St.map(st=>({p:[st.x,be(st.x,st.z),st.z],r:[0,st.r,0]})));t.sheep=St,t.herd=gt,r.push((st,pt)=>{St.forEach((Ct,Ht)=>{Ct.hop=Math.max(0,(Ct.hop||0)-pt*1.7);let Zt=Math.max(0,Math.sin(st*2.2+Ht*1.9))**6*.12+Math.sin(Math.PI*Ct.hop)*.75;gt.setMatrixAt(Ht,ni([Ct.x,be(Ct.x,Ct.z,9)+Zt,Ct.z],[0,Ct.r+Math.sin(st*.4+Ht)*.4,0]))}),gt.instanceMatrix.needsUpdate=!0}),St.forEach(st=>{st.h=be(st.x,st.z)})}await s();let ht=6.5,It=-4.5,Ut=be(ht,It),wt=1.75,oe=Ut+2.15,k=.32;{let tt=[];for(let Bt of[-.34,.34])for(let ie of[-1,1])tt.push(O(Jt(.1,2.4,.1,.03),"#f4f0ff",[ie*.5,1.08,Bt],[0,0,ie*.44]));tt.push(O(ve(.1,.1,.9,10),"#ffcf4a",[0,2.15,0],[Math.PI/2,0,0]),O(Jt(2.1,.16,1.2,.05),"#d9694f",[0,.05,0]));for(let Bt of tt)o.push(Bt.applyMatrix4(ni([ht,Ut,It],[0,k,0])));let ot=[];for(let Bt of[-.2,.2]){ot.push(O(new cn(wt,.045,6,40),"#ff6d5a",[0,0,Bt],void 0,void 0,0),O(new cn(wt*.55,.028,5,30),"#ffd257",[0,0,Bt],void 0,void 0,0));for(let ie=0;ie<10;ie++)ot.push(O(Jt(.045,wt,.04,.01),ie%2?"#ffffff":"#ffe08a",[Math.cos(ie*.628)*wt/2,Math.sin(ie*.628)*wt/2,Bt],[0,0,ie*.628-Math.PI/2],void 0,0))}let yt=new ze;yt.position.set(ht,oe,It),yt.rotation.y=k;let St=d(Ae(ot));yt.add(St),i.add(yt),t.hold=yt,t.WR=wt;let gt=Ae([O(Jt(.36,.2,.34,.07),"#ffffff",[0,-.27,0]),O(Pn(.27,.15,8),"#ffffff",[0,.02,0]),O(ve(.012,.012,.26,4),"#999",[.14,-.1,0]),O(ve(.012,.012,.26,4),"#999",[-.14,-.1,0])]),st=["#ff5f57","#ffb52e","#3fc27a","#38a3e8","#a26bf0"].map(je),pt=new vi(gt,u,10);for(let Bt=0;Bt<10;Bt++)pt.setColorAt(Bt,st[Bt%5]);pt.castShadow=!0,yt.add(pt);let Ct=[];for(let Bt=0;Bt<40;Bt++){let ie=Bt/40*6.283;if(Ct.push([Math.cos(ie)*wt,Math.sin(ie)*wt,.27,st[Bt%5],.62,Bt*.32,0]),Bt%4===0)for(let Yt of[.3,.55,.8])Ct.push([Math.cos(ie)*wt*Yt,Math.sin(ie)*wt*Yt,.27,je("#ffe19a"),.42,Bt*.2+Yt*3,0])}t.wheelBulbs=Ct,t.wheel=St;let Ht=t.turn={a:0,v:.22,at:yt.position};r.push((Bt,ie)=>{Ht.v=ee(Ht.v,.22,1-Math.exp(-ie*.8)),Ht.a+=Ht.v*ie,St.rotation.z=Ht.a;for(let Yt=0;Yt<10;Yt++){let ce=Ht.a+Yt*.628;pt.setMatrixAt(Yt,ni([Math.cos(ce)*wt,Math.sin(ce)*wt,0],[0,0,Math.sin(Bt*1.3+Yt)*.06]))}pt.instanceMatrix.needsUpdate=!0});let Zt=(Bt,ie,Yt,ce,E,H)=>{let j=be(Bt,ie),W=14;for(let D=0;D<W;D++){let it=D/W*6.2832,At=D%2?E:H;o.push(O(new Kn(.03,Yt,ce*.55,2,1,!0,it,6.2832/W),At,[Bt,j+ce*.72,ie],void 0,void 0,.25),O(new Kn(Yt,Yt*.94,ce*.45,2,1,!0,it,6.2832/W),At,[Bt,j+ce*.22,ie],void 0,void 0,.25)),h(Bt+Math.sin(it)*Yt*1.03,j+ce*.46,ie+Math.cos(it)*Yt*1.03,D%2?"#ffd977":"#ff8f6b",.62,D)}o.push(O(ve(.015,.015,.4,4),"#fff",[Bt,j+ce*1.15,ie]),O(Jt(.24,.13,.02,.005),"#ffcf3f",[Bt+.12,j+ce*1.28,ie])),h(Bt,j+.5,ie+Yt+.35,"#ffb04a",2.8)};Zt(4.75,-4.6,.78,1.4,"#ff6157","#fff7ea"),Zt(7.7,-2.35,.6,1.1,"#3fa4e0","#fff7ea"),Zt(5.6,-2.95,.42,.85,"#ffc23d","#fff7ea");let le=[[3.9,-3.5],[5.05,-2.05],[6.8,-1.75],[8.5,-2.9]].map(([Bt,ie])=>{let Yt=be(Bt,ie);return o.push(O(ve(.025,.035,1.5,6),"#8a5a3b",[Bt,Yt+.72,ie])),Pt(Bt,Yt+1.46,ie)});for(let Bt=0;Bt<le.length-1;Bt++)for(let ie=1;ie<10;ie++){let Yt=ie/10,ce=le[Bt].clone().lerp(le[Bt+1],Yt);ce.y-=Math.sin(Yt*Math.PI)*.32,o.push(O(Pn(.055,.13,3),["#ff5f57","#ffc531","#3fb8e8","#6fce5a"][ie%4],[ce.x,ce.y-.05,ce.z],[Math.PI,0,0],void 0,0)),h(ce.x,ce.y,ce.z,["#ff7a66","#ffd65c","#66d4ff","#9bf07c"][ie%4],.6,ie*.7)}}await s();{let yt=be(9.7,8.7)-.05,St=[];for(let Yt=0;Yt<9;Yt++){let ce=Yt*.7;St.push(O(bt(He(.2,.38),1,.5,Yt),"#a99688",[Math.sin(ce)*.62,.06,Math.cos(ce)*.62]))}for(let Yt=0;Yt<6;Yt++)St.push(O(ve(.4-Yt*.034-.034,.4-Yt*.034,.42,16),Yt%2?"#e5503f":"#fffaf0",[0,.32+Yt*.42,0],void 0,void 0,0));St.push(O(ve(.32,.3,.07,16),"#4b4350",[0,2.72,0]),O(Pn(.25,.28,14),"#d2452f",[0,3.2,0]));for(let Yt of St)o.push(Yt.applyMatrix4(ni([9.7,yt,8.7])));a.push(O(ve(.15,.15,.32,12),"#fff",[9.7,yt+2.92,8.7],void 0,void 0,0)),h(9.7,yt+2.92,8.7,"#ffe9a8",3.4,0);let gt=new Be({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uN:t.night,uK:t.beam},vertexShader:"varying float v;varying vec3 n,e;void main(){v=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float v;varying vec3 n,e;uniform float uN,uK;void main(){float s=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(vec3(1.,.86,.55)*uN*uK*.34*v*v*s*s,1.);}"}),st=new Kn(.05,.85,7.5,32,1,!0);st.translate(0,-3.75,0),st.rotateX(-Math.PI/2);let pt=new ze,Ct=new de(st,gt),Ht=Ct.clone();Ht.rotation.y=Math.PI,pt.add(Ct,Ht),pt.position.set(9.7,yt+2.92,8.7),Ct.renderOrder=Ht.renderOrder=5,i.add(pt),r.push(Yt=>{pt.rotation.y=Yt*.6,pt.visible=t.night.value*t.beam.value>.02}),t.palmG=()=>{let Yt=[],ce=[Pt(0,0,0),Pt(.06,.5,0),Pt(.2,1,0),Pt(.44,1.45,0)];Yt.push(O(new _i(new vn(ce),10,.06,7),"#a77a50"));for(let E=0;E<8;E++){let H=E/8*6.283,j=Ce(.42,2);j.scale(1,.1,.24),j.translate(.38,0,0);let W=j.attributes.position;for(let D=0;D<W.count;D++){let it=W.getX(D);W.setY(D,W.getY(D)-it*it*.42)}j.computeVertexNormals(),Yt.push(O(j,E%2?"#4fae46":"#6cc451",[.44,1.47,0],[0,H,0],void 0,.3))}return Yt.push(O(Ce(.07,1),"#7a4c2c",[.5,1.38,.06]),O(Ce(.07,1),"#7a4c2c",[.38,1.37,-.05])),Ae(Yt)};let Zt=(Yt,ce,E,H)=>o.push(T_(t.palmG(),Yt,be(Yt,ce)-.05,ce,H,E));Zt(8.75,6.75,1.1,.3),Zt(9.75,6.6,.85,2.4),Zt(-4.6,6.1,1,2.8),Zt(-5.3,6.6,.8,.6);let le=7.95,Bt=7.75,ie=be(le,Bt);o.push(O(ve(.02,.02,.9,5),"#fff",[le,ie+.42,Bt],[0,0,.12]));for(let Yt=0;Yt<10;Yt++)o.push(O(new Kn(.02,.5,.22,1,1,!0,Yt*.6283,.6283),Yt%2?"#ff6b57":"#fff7ea",[le-.05,ie+.86,Bt],[0,0,.12],void 0,.1));o.push(O(Jt(.5,.03,.26,.01),"#4fc3d9",[le+.15,ie+.03,Bt+.3],[0,.4,0])),["#ffcf3f","#ff7f6b","#53c7c0"].forEach((Yt,ce)=>{let E=Ce(.36,2);E.scale(.28,1,.08),o.push(O(E,Yt,[8.75+ce*.24,be(8.95,7.75)+.34,7.8-ce*.05],[-.18,0,.08-ce*.08],void 0,.1))})}await s(0),i.add(d(Ae(o))),await s(0),i.add(d(Ae(a),f,!1,!1),d(Ae(l),new xn({vertexColors:!0}),!1,!1)),await s();let Ot=t.lite?90:140,zt=Array.from({length:Ot},()=>({t:9,l:1,p:Pt(0,0,0),v:Pt(0,0,0),s:0,a:1})),qt=0;t.smokeA={value:je("#ffffff")},t.smokeB={value:je("#cfe0f0")},t.sunDir={value:Pt(0,1,0)};let kt=new En(2,2),Mt=new us(new Float32Array(Ot*2),2);kt.setAttribute("aP",Mt);let jt=new vi(kt,new Be({transparent:!0,depthWrite:!1,uniforms:{uA:t.smokeA,uB:t.smokeB,uS:t.sunDir},vertexShader:"attribute vec2 aP;varying vec2 p;varying float a,s;varying vec3 l;uniform vec3 uS;void main(){p=position.xy*1.18;a=aP.x;s=aP.y;l=mat3(viewMatrix)*uS;vec4 c=viewMatrix*vec4(instanceMatrix[3].xyz,1.);c.xy+=p*instanceMatrix[0].x;gl_Position=projectionMatrix*c;}",fragmentShader:`varying vec2 p;varying float a,s;varying vec3 l;uniform vec3 uA,uB;${$}
  void main(){vec2 w=vec2(vn(p*1.9+s*17.),vn(p*1.9+s*17.+31.))-.5,q=p+w*.62;float r2=dot(q,q);if(r2>1.)discard;vec3 m=normalize(vec3(q+w*.5,sqrt(1.-r2)+.15));gl_FragColor=vec4(mix(uB,uA,smoothstep(-.3,.8,dot(m,l))),a*smoothstep(1.,.35,r2));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}),Ot);jt.frustumCulled=!1,jt.renderOrder=4,i.add(jt);let ue=(tt,ot,yt,St,gt=.85)=>{let st=zt[qt=(qt+1)%Ot];st.t=0,st.l=St,st.p.copy(tt),st.v.copy(ot),st.s=yt,st.a=gt,st.q=Math.random()*9},De=new ye;r.push((tt,ot)=>{zt.forEach((yt,St)=>{yt.t+=ot;let gt=yt.t/yt.l;gt<1&&(yt.p.addScaledVector(yt.v,ot),yt.v.multiplyScalar(1-ot*1.1));let st=gt<1?yt.s*(.55+1.05*Math.sqrt(gt)):0;Mt.array[St*2]=gt<1?yt.a*Math.min(1,gt*12)*Math.pow(1-gt,1.35):0,Mt.array[St*2+1]=yt.q||0,De.makeScale(st,st*.9,st).setPosition(yt.p),jt.setMatrixAt(St,De)}),jt.instanceMatrix.needsUpdate=Mt.needsUpdate=!0});let Se=0;r.push((tt,ot)=>{if(Se+=ot,Se>.55){Se=0;let yt=Vt[Math.floor(Math.random()*Vt.length)];ue(yt,Pt(He(.06,.18),He(.34,.5),.04),He(.08,.15),He(1.8,2.8),.6)}}),await s();{let tt="#f6c44c",ot="#39364a",yt="#dd3f2c",St="#15807a",gt=(Rt,Et,Xt=.14)=>[O(ve(Xt,Xt,.07,14),ot,[Rt,Xt+.06,Et],[0,0,Math.PI/2],void 0,0),O(ve(Xt*.55,Xt*.55,.085,10),"#f0563f",[Rt,Xt+.06,Et],[0,0,Math.PI/2],void 0,0)],st=[O(Jt(.44,.13,1.32,.04),ot,[0,.24,0]),O(ve(.215,.215,.8,20),St,[0,.5,.2],[Math.PI/2,0,0]),O(ve(.18,.2,.06,20),ot,[0,.5,.62],[Math.PI/2,0,0],void 0,0),...[-.12,.18,.48].map(Rt=>O(ve(.224,.224,.045,20),tt,[0,.5,Rt],[Math.PI/2,0,0],void 0,0)),O(ve(.075,.06,.28,12),ot,[0,.82,.42]),O(ve(.14,.085,.13,14),ot,[0,1,.42]),O(ve(.147,.147,.035,14),yt,[0,1.07,.42]),O(Ce(.105,2),tt,[0,.72,.06]),O(Jt(.5,.52,.44,.05),yt,[0,.58,-.42]),O(Jt(.62,.08,.6,.04),"#b92f26",[0,.88,-.42]),O(Jt(.64,.03,.62,.01),tt,[0,.835,-.42],void 0,void 0,0),O(Jt(.52,.05,.46,.02),tt,[0,.36,-.42]),O(Jt(.46,.16,.1,.03),yt,[0,.22,.68]),O(Pn(.26,.24,4),tt,[0,.2,.74],[Math.PI/2,Math.PI/4,0],[1,1,.5]),O(ve(.08,.08,.1,12),tt,[0,.74,.6],[Math.PI/2,0,0])];for(let Rt of[-.21,.21])for(let Et of[.42,.06,-.38])st.push(...gt(Rt,Et,Et<0?.17:.14));let pt=[O(ve(.062,.062,.02,12),"#fff",[0,.74,.655],[Math.PI/2,0,0],void 0,0),...[-1,1].map(Rt=>O(Jt(.02,.2,.24,.005),"#fff",[Rt*.25,.66,-.42],void 0,void 0,0)),O(Jt(.3,.16,.02,.005),"#fff",[0,.7,-.198],void 0,void 0,0)],Ct=t.cars=[],Ht=(Rt,Et,Xt)=>{let Wt=new ze;return Wt.add(d(Rt)),Xt&&Wt.add(d(Ae(Xt),f,!1,!1)),i.add(Wt),Ct.push({o:Wt,off:Et}),Wt},Zt=Ht(Ae(st),0,pt),le=[-1,1].map(Rt=>{let Et=d(O(Jt(.03,.045,.86,.01),"#e8e4da",void 0,void 0,void 0,0));return Et.position.x=Rt*.265,Zt.add(Et),Et}),Bt=(Rt,Et)=>{let Xt=[O(Jt(.44,.1,.86,.03),ot,[0,.24,0]),O(Jt(.5,.3,.84,.05),Rt,[0,.42,0]),O(Jt(.53,.05,.88,.02),"#fff3d6",[0,.56,0]),O(Jt(.06,.05,.3,.01),ot,[0,.23,.56])];for(let Wt of[-.21,.21])for(let Kt of[-.26,.26])Xt.push(...gt(Wt,Kt,.12));return Ae(Xt.concat(Et))},ie=(Rt,Et,Xt)=>Array.from({length:Xt},(Wt,Kt)=>O(Ce(Et,1),Array.isArray(Rt)?Rt[Kt%Rt.length]:Rt,[(Kt*37%10/10-.45)*.36,.6+Kt%3*Et*.55,(Kt*53%17/17-.47)*.7]));Ht(Bt(St,ie(["#e8382f","#ff5a3c","#f0483a"],.1,16)),1.24),Ht(Bt("#f2ab2f",[O(bt(.3,2,.3,6),"#ffd766",[0,.62,0],void 0,[.78,.72,1.28],.3)]),2.24),Ht(Bt("#3f86cf",ie(["#ff8c2e","#ffa544"],.13,9)),3.24);let Yt=new Ho("#ffe6bd",0,8,.46,1,1.35);Yt.position.set(0,.8,.6),Yt.target.position.set(0,-.1,5),Zt.add(Yt,Yt.target),t.head=Yt;let ce=new Kn(.05,.75,3.6,16,1,!0);ce.translate(0,-1.8,0),ce.rotateX(-Math.PI/2);let E=new de(ce,new Be({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uN:t.night},vertexShader:"varying float v;varying vec3 n,e;void main(){v=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float v;varying vec3 n,e;uniform float uN;void main(){float s=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(vec3(1.,.84,.5)*uN*.5*v*v*s*s*s,1.);}"}));E.position.set(0,.74,.66),E.rotation.x=.1,E.renderOrder=5,Zt.add(E);let H=0,j=.1,W=Pt(0,0,0),D=Pt(0,0,0);t.trainPos=Pt(0,li,0);let it=_t*.93;t.trainMid=Pt(0,li,9.5);let At=t.train={v:1.45,to(Rt){let Et=0,Xt=9;for(let Wt=0;Wt<160;Wt++){ct.getPointAt(Wt/160,W);let Kt=Math.abs(ta(Math.atan2(W.x,W.z)-Rt));Kt<Xt&&(Xt=Kt,Et=Wt)}it=Et/160*_t},where(Rt){let Et=9,Xt=Pt(0,0,0);for(let Wt=0;Wt<160;Wt++){ct.getPointAt(Wt/160,W);let Kt=Math.abs(ta(Math.atan2(W.x,W.z)-Rt));Kt<Et&&(Et=Kt,Xt.copy(W))}return Xt}};r.push((Rt,Et)=>{At.v=ee(At.v,1.45,1-Math.exp(-Et*.7)),it+=Et*At.v;for(let Wt of Ct){let Kt=((it-Wt.off)%_t+_t)%_t;ct.getPointAt((Kt+.3)%_t/_t,D),ct.getPointAt((Kt-.3+_t)%_t/_t,W),Wt.o.position.addVectors(W,D).multiplyScalar(.5),Wt.o.position.y=li+.02+Math.sin(Rt*9+Wt.off*3)*.006,D.y=W.y=Wt.o.position.y,D.sub(W).add(Wt.o.position),Wt.o.lookAt(D)}t.trainPos.copy(Ct[0].o.position),ct.getPointAt(((it-1.35)%_t+_t)%_t/_t,t.trainMid);let Xt=it/.15;if(le.forEach((Wt,Kt)=>{Wt.position.y=.2+Math.sin(Xt+Kt*1.57)*.055,Wt.position.z=.02+Math.cos(Xt+Kt*1.57)*.055}),H+=Et,(H>j||At.puff>0&&H>.035)&&!R(t.trainPos)){At.puff>0&&At.puff--,H=0,j=He(.07,.17);let Wt=pn()<.3;W.set(0,1.14,.42).applyMatrix4(Ct[0].o.matrixWorld),ue(W,Pt(He(-.2,.2),He(.8,1.35),He(-.2,.2)),Wt?He(.2,.27):He(.09,.17),Wt?He(1.1,1.6):He(.7,1.15),Wt?.75:.9)}})}await s();{let tt=new ze,ot=new ze;tt.add(ot),i.add(tt),t.surfPos=Pt(0,0,0),t.rider={body:ot,own:{value:0},act:null},ot.add(Pp(t,t.rider.own));let yt=.235,St=1.24,gt=.24,st=12,pt=(W,D)=>{let it=gt+yt*Math.cos(W),At=st+St*Math.sin(W);return D.set(At*Math.sin(it),0,At*Math.cos(it))},Ct=Pt(0,0,0),Ht=Pt(0,0,0),Zt=Pt(0,0,0),le=46,Bt=new Float32Array(le*6),ie=new Float32Array(le*4),Yt=[];for(let W=0;W<le;W++)ie.set([0,W/(le-1),1,W/(le-1)],W*4),W<le-1&&Yt.push(W*2,W*2+1,W*2+3,W*2,W*2+3,W*2+2);let ce=new Me;ce.setAttribute("position",new Ee(Bt,3)),ce.setAttribute("uv",new Ee(ie,2)),ce.setIndex(Yt);let E=new de(ce,new Be({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:t.time,uF:t.foam,uL:t.lum,uSea:t.sea},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 w;uniform float uT,uL,uSea;uniform vec3 uF;${$}void main(){float n=vn(w.xz*7.)*.6+vn(w.xz*15.)*.4;float e=abs(v.x-.5)*2.;float k=smoothstep(.35,.95,e)*(1.-smoothstep(.93,1.,e))+(1.-v.y)*.55;float a=smoothstep(.42,.62,n+k*.55-v.y*.42)*(1.-v.y);gl_FragColor=vec4(uF*uL,a*.95*uSea);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));E.frustumCulled=!1,E.renderOrder=3,i.add(E),t.swell=(W,D)=>{let it=t.surf.value,At=t.surfD.value,Rt=Math.hypot(it.x,it.y)||1,Et=it.x/Rt,Xt=it.y/Rt,Wt=W-it.x,Kt=D-it.y,pe=Wt*Xt-Kt*Et+.45*(At.x*Xt-At.y*Et),Le=-(Wt*Et+Kt*Xt);return .95*t.sea.value*(1-.72*t.isle.value.z)*Math.exp(-(((Le-.74)/.44)**2))*Math.exp(-((pe/1.75)**2))};let H=t.loop={f:4.2,start:3.9,a:gt,r:st,path:pt},j=0;r.push((W,D)=>{let At=Math.hypot(yt*st*Math.sin(H.f),St*Math.cos(H.f));H.f+=D*1.75/Math.max(.9,At);let Rt=H.f;pt(Rt,Ct),pt(Rt+.02,Ht),pt(Rt+.3,Zt);let Et=Ht.clone().sub(Ct).normalize(),Xt=Zt.clone().sub(Ct).normalize(),Wt=Et.x*Xt.z-Et.z*Xt.x;t.surf.value.set(Ct.x,Ct.z),t.surfD.value.set(Et.x,Et.z);let Kt=.16+Math.sin(W*2.4)*.035;tt.position.set(Ct.x,Kt,Ct.z),tt.lookAt(Ct.x+Et.x,Kt+.06+Math.sin(W*2.4+1)*.05,Ct.z+Et.z),ot.rotation.z=xe(-Wt*.9,-.42,.42),t.rider.own.value=.06+t.night.value*.4,t.sea.value>.02&&t.rider.act?.(W,D,Wt),t.surfPos.copy(tt.position),tt.scale.setScalar(Math.max(.001,t.sea.value));for(let pe=0;pe<le;pe++){let Le=pe/(le-1),We=Rt-(.12+Le*3.4)/Math.max(.9,At);pt(We,Ht),pt(We+.01,Zt),Zt.sub(Ht).normalize();let Oe=.1+Le*.52;Bt[pe*6]=Ht.x-Zt.z*Oe,Bt[pe*6+1]=.13-Le*.02,Bt[pe*6+2]=Ht.z+Zt.x*Oe,Bt[pe*6+3]=Ht.x+Zt.z*Oe,Bt[pe*6+4]=.13-Le*.02,Bt[pe*6+5]=Ht.z-Zt.x*Oe}ce.attributes.position.needsUpdate=!0,j+=D,j>.07&&t.sea.value>.5&&(j=0,Ht.copy(Ct).addScaledVector(Et,-.55),Ht.y=.16,ue(Ht,Pt(-Et.x*.3+He(-.35,.35),He(.6,1.1),-Et.z*.3+He(-.35,.35)),He(.05,.1),.6))})}await s();for(let tt=0;tt<46;tt++){let ot=pn()*6.283,yt=Math.sqrt(pn())*11,St=yt*Math.sin(ot),gt=yt*Math.cos(ot);be(St,gt)>.5&&h(St,be(St,gt)+He(.3,.9),gt,"#d8ff7a",.5,pn()*20,1)}t.px={value:900};let Qe=(tt,ot,yt=t.night)=>{let St=new Me,gt=(pt,Ct)=>new fe(tt.flatMap(Ct),pt);St.setAttribute("position",gt(3,pt=>[pt[0],pt[1],pt[2]])),St.setAttribute("aC",gt(3,pt=>{let Ct=pt[3].clone().convertLinearToSRGB();return[Ct.r,Ct.g,Ct.b]})),St.setAttribute("aS",gt(3,pt=>[pt[4],pt[5],pt[6]]));let st=new Wi(St,new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:{uT:t.time,uN:yt,uX:t.px},vertexShader:"attribute vec3 aC,aS;varying vec3 c;uniform float uT,uN,uX;void main(){vec3 p=position;p+=aS.z*vec3(sin(uT*.7+aS.y)*.5,sin(uT*1.1+aS.y*2.)*.25,cos(uT*.6+aS.y)*.5);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(aS.x*uX/-m.z,190.);float tw=mix(.86+.14*sin(uT*2.6+aS.y),pow(max(0.,sin(uT*1.4+aS.y)),2.),aS.z);c=aC*uN*tw;}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.4);gl_FragColor=vec4(c*(g*.62+smoothstep(.2,.02,d)*.8),1.);}"}));st.frustumCulled=!1,st.renderOrder=6,ot.add(st)};Qe(c,i),Qe(t.wheelBulbs,t.wheel),await s();{let ot=new Me,yt=new Float32Array(960*3),St=new Float32Array(960*3),gt=new Float32Array(960*3),st=new Float32Array(960).fill(-99);ot.setAttribute("position",new Ee(yt,3)),ot.setAttribute("aV",new Ee(St,3)),ot.setAttribute("aC",new Ee(gt,3)),ot.setAttribute("aB",new Ee(st,1));let pt=new Wi(ot,new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:{uT:t.time,uN:t.night,uX:t.px},vertexShader:"attribute vec3 aV,aC;attribute float aB;varying vec3 c;uniform float uT,uN,uX;void main(){float a=uT-aB;float l=clamp(a/2.1,0.,1.);vec3 p=position+aV*(1.-exp(-2.3*a))/2.3;p.y-=.5*a*a;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float f=(1.-l)*step(0.,a)*step(a,2.1);gl_PointSize=f>0.?(.15+.2*f)*uX/-m.z:0.;c=(aC*1.15+.25*smoothstep(.35,.1,l))*uN*f*smoothstep(.0,.16,a)*(.72+.28*sin(a*30.+aV.x*9.));}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(pow(max(0.,1.-d),1.6)*.95),1.);}"}));pt.frustumCulled=!1,pt.renderOrder=7,i.add(pt);let Ct=0,Ht=.4,Zt=["#ff5a4d","#ffd24a","#5fe08a","#5cc4ff","#ff7ad1","#c79bff"].map(Bt=>new ae().setStyle(Bt,Vn)),le=t.burst=(Bt,ie,Yt,ce)=>{let E=Yt?Yt[0]:Zt[Math.floor(pn()*6)],H=Yt?Yt[1]:Zt[Math.floor(pn()*6)],j=ce||He(4.2,7),W=!Yt&&pn()<.3;for(let D=0;D<96;D++){let it=(Ct*96+D)%960,At=pn()*2-1,Rt=pn()*6.283,Et=Math.sqrt(1-At*At),Xt=j*(W?1:He(.82,1.05));yt.set(ie,it*3),St.set(W?[Math.cos(Rt)*Xt,Math.sin(Rt)*Xt*.9,Math.sin(Rt)*Xt*.4]:[Et*Math.cos(Rt)*Xt,At*Xt,Et*Math.sin(Rt)*Xt],it*3);let Wt=D%3?E:H;gt.set([Wt.r,Wt.g,Wt.b],it*3),st[it]=Bt}Ct=(Ct+1)%10;for(let D of["position","aV","aC","aB"])ot.attributes[D].needsUpdate=!0};t.wild=1,r.push((Bt,ie)=>{t.night.value<.75||(Ht-=ie*t.wild,!(Ht>0)&&(Ht=He(.3,.85),le(Bt,[He(-3,8.5),He(5.6,8.4),He(-11,-6)])))})}let bn=new Ar("#ffae55",0,9,1.3),Ni=new Ar("#ffa060",0,9,1.3);return bn.position.set(2.2,2.7,.4),Ni.position.set(6,3.1,-2.6),i.add(bn,Ni),t.lamps=[bn,Ni],{terrain:J,inTun:R,emit:ue,pts:Qe,tick:(tt,ot,yt)=>{for(let St of r)St(tt,ot,yt)}}}var Fu=Math.PI*2,Nu=["#6bd6ff","#ff75a8","#ff9e45","#73ff9e","#c78fff","#ffed6b"],Du=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},$i=(i,t,e,n,s,r=0)=>{i.beginPath(),i.ellipse(t,e,n,s,r,0,Fu),i.fill()},xs=(i,t)=>i.fill(new Path2D(t)),Sl=(i,t,e)=>{i.lineWidth=t,i.stroke(new Path2D(e))},A_=(i,t)=>{t(),i.save(),i.translate(512,0),i.scale(-1,1),t(),i.restore()},R_=[i=>{$i(i,256,286,70,84),A_(i,()=>{xs(i,"M236 222L170 92L262 196Z"),xs(i,"M200 250C150 150 80 118 14 146C46 176 52 214 44 262C80 236 106 246 116 290C138 262 166 272 176 318C186 296 204 296 214 306Z")}),xs(i,"M230 355L244 398L256 368L268 398L282 355Z")},i=>{for(let[t,e,n]of[[256,196,104],[160,246,78],[356,240,86],[96,300,56],[420,298,58],[196,292,80],[312,296,82]])$i(i,t,e,n,n);i.fillRect(96,292,324,62);for(let[t,e,n]of[[150,392,1],[262,420,1.25],[372,390,.95]])xs(i,`M${t} ${e-34*n}C${t+10*n} ${e-10*n} ${t+20*n} ${e} ${t+20*n} ${e+12*n}A${20*n} ${20*n} 0 1 1 ${t-20*n} ${e+12*n}C${t-20*n} ${e} ${t-10*n} ${e-10*n} ${t} ${e-34*n}Z`)},i=>{xs(i,"M108 302C40 292 14 210 52 128C62 172 82 180 98 176C86 206 104 232 134 240C170 248 190 270 186 300Z"),$i(i,214,318,118,70,-.12),$i(i,292,276,66,78,.5),xs(i,"M262 256C262 192 296 168 336 172L352 182L482 234C494 246 488 262 470 262L392 266L448 300C444 314 428 318 410 314L330 296C300 300 266 290 262 256Z"),xs(i,"M276 204L262 74L330 176Z"),xs(i,"M322 180L348 66L382 196Z"),Sl(i,36,"M262 340L330 388L382 390"),Sl(i,30,"M230 340L262 404L300 420"),Sl(i,36,"M146 346L106 392L138 420"),Sl(i,30,"M184 362L170 410")}],C_=[{eyes:[[-32,28,54,1],[32,28,54,-1]],mouth:"grin",my:69,mw:51},{eyes:[[-56,-3,59,-1],[56,-3,59,1]],mouth:"oh",my:72,mw:30},{eyes:[[72,-8,51,-1]],mouth:"wolf"}];function I_(i,t,e,n,s,r){if(i.save(),i.translate(256+t,256+e),i.scale(n/96*s,n/96),i.translate(-48,-48),r){i.strokeStyle="#ffeaa6",i.lineWidth=12,i.beginPath(),i.moveTo(26,26),i.lineTo(68,48),i.lineTo(26,70),i.stroke(),i.restore();return}i.shadowColor="rgba(255,190,90,.9)",i.shadowBlur=16,i.beginPath(),i.moveTo(8,10),i.quadraticCurveTo(50,30,96,33),i.lineTo(96,96),i.lineTo(0,96),i.lineTo(0,10),i.closePath(),i.clip();let o=i.createRadialGradient(44,56,4,48,50,40);o.addColorStop(0,"#fffef2"),o.addColorStop(.6,"#ffeaa6"),o.addColorStop(1,"#ffbe55"),i.fillStyle=o,$i(i,48,50,33,38),i.shadowBlur=0,i.fillStyle="#170d33",$i(i,48,62,13,16),i.fillStyle="#fff",$i(i,43,56,5,5),i.restore()}function P_(i,t,e){let n=C_[t];for(let[s,r,o,a]of n.eyes)I_(i,s,r,o,a,e);if(i.fillStyle="#170d33",n.mouth==="wolf"){if($i(i,474,250,17,15),!e){i.fillStyle="#fff8e2";for(let s of[0,1,2]){let r=463-s*38,o=266+s*2;i.beginPath(),i.moveTo(r-11,o),i.lineTo(r+11,o),i.lineTo(r-6,o+27),i.fill()}}return}if(n.mouth==="oh"||e){$i(i,256,256+n.my,n.mw*.5,n.mw*.6);return}i.save(),i.translate(256-n.mw/2,256+n.my-n.mw*.28),i.scale(n.mw/128,n.mw/128),i.beginPath(),i.moveTo(14,18),i.quadraticCurveTo(64,44,114,18),i.quadraticCurveTo(96,66,64,66),i.quadraticCurveTo(32,66,14,18),i.fill(),i.fillStyle="#fff8dd";for(let s of[-1,1])i.beginPath(),i.moveTo(64+s*36,28),i.lineTo(64+s*18,33),i.lineTo(64+s*26,49),i.fill();i.restore()}function L_(i){let t=Du(768,640),e=t.getContext("2d"),n=r=>o=>{let a=o.createLinearGradient(0,70,0,440);return r.forEach(([l,c])=>a.addColorStop(l,c)),a},s=(r,o,a=0)=>{let l=Du(512,512),c=l.getContext("2d");return c.drawImage(r,0,a),c.globalCompositeOperation="source-in",c.fillStyle=o(c),c.fillRect(0,0,512,512),a&&(c.globalCompositeOperation="destination-in",c.drawImage(r,0,0)),l};return R_.forEach((r,o)=>{let a=Du(512,512),l=a.getContext("2d");l.fillStyle=l.strokeStyle="#fff",l.lineCap=l.lineJoin="round",l.translate(256,256),l.scale(.88,.88),l.translate(-256,-256),r(l);let c=s(a,n([[0,"#d6d2ff"],[.45,"#9384f2"],[1,"#5b45c6"]])),h=s(a,n([[0,"#4a3694"],[.55,"#27175c"],[1,"#160b3a"]]),13);for(let u of[0,1])e.save(),e.translate(o*256,u*256),e.beginPath(),e.rect(0,0,256,256),e.clip(),e.scale(.5,.5),e.shadowColor="#7d5cff",e.shadowBlur=17,e.drawImage(c,0,0),e.shadowBlur=8,e.drawImage(c,0,0),e.shadowBlur=0,e.drawImage(h,0,0),e.lineCap=e.lineJoin="round",e.translate(256,256),e.scale(.88,.88),e.translate(-256,-256),P_(e,o,u),e.restore()}),i.forEach((r,o)=>{e.save(),e.translate(o*128+64,576),e.strokeStyle=Nu[o],e.shadowColor=Nu[o],e.shadowBlur=9,e.fillStyle="#0e0a2b",e.lineWidth=5,e.beginPath(),e.arc(0,0,50,0,Fu),e.fill(),e.stroke(),e.lineWidth=9,e.lineCap=e.lineJoin="round",e.beginPath(),r==="O"?e.arc(0,0,25,0,Fu):r.forEach(([a,l],c)=>e[c?"lineTo":"moveTo"](a*27,-l*27)),e.shadowBlur=12,e.stroke(),e.shadowBlur=0,e.strokeStyle="#ffffff",e.globalAlpha=.5,e.lineWidth=4,e.stroke(),e.restore()}),t}function Hp(i,t){let e=new Os(L_(t));e.colorSpace=en,e.anisotropy=4;let n=(c,h,u,d)=>{let f=e.clone();f.repeat.set(c,h);let g=new de(new En(u,d,6,1),new xn({map:f,transparent:!0,depthWrite:!1,toneMapped:!1}));return g.renderOrder=7,g.visible=!1,g.frustumCulled=!1,i.add(g),g},s=[0,1].map(()=>({body:n(1/3,.4,1,1),tag:n(1/6,.2,.36,.36),n:0,t:-9,die:9,at:Pt(0,0,0)})),r=Pt(0,0,0),o=Pt(0,0,0),a=0,l=(c,h)=>{let u=h%3,d=c.die<9?1:0;c.n=h,c.body.material.map.offset.set(u/3,d?.2:.6),c.tag.material.map.offset.set(h/6,0)};return{send(c){a^=1;let h=s[a];h.t=0,h.die=9,l(h,c)},hit(){let c=s[a];c.die>=9&&(c.die=0,l(c,c.n))},get at(){return s[a].at},get up(){return s[a].t>=0&&s[a].die>=9},color:c=>Nu[c],tick(c,h,u,d,f,g){r.setFromMatrixColumn(u.matrixWorld,0),o.setFromMatrixColumn(u.matrixWorld,1),s.forEach((x,m)=>{if(x.t<0)return;x.t+=h,x.die<9&&(x.die+=h);let p=x.n%3,S=xe(x.t/1.5),y=1-(1-S)**3,v=x.die<9?xe(x.die/.5):0,w=g*xe(x.t/.5)*(1-v),T=Math.sin(c*(p?2.1:7.5)+m*2);if(x.at.copy(d).addScaledVector(r,ee(-1.5,0,y)*f+Math.sin(c*.9+m)*.1).addScaledVector(o,ee(1.3,0,y)*f+Math.sin(c*1.5+m*3)*.1+(p?0:T*.03)+v*.5),x.body.visible=x.tag.visible=w>.01,!x.body.visible){x.die<9&&v>=1&&(x.t=-9);return}let C=f*(1+(x.die<9?Math.sin(Math.min(1,x.die*6)*Math.PI)*.28-v*.3:0));x.body.position.copy(x.at),x.body.quaternion.copy(u.quaternion),x.body.rotateZ(p===2?Math.sin(c*3.2)*.07:Math.sin(c*1.3+m)*.05+v*.9),x.body.scale.set(C*(p?1+T*.025:1-.11*(T*.5+.5)),C*(p?1-T*.03:1),1),x.body.material.opacity=w;let A=_e(.9,1.3,x.t)*(x.die<9?0:1);x.tag.visible=A>.01,x.tag.position.copy(x.at).addScaledVector(o,-.5*f).addScaledVector(r,Math.sin(c*1.7+m)*.04),x.tag.quaternion.copy(u.quaternion),x.tag.scale.setScalar(f*(A+.18*Math.sin(A*Math.PI))),x.tag.material.opacity=w})}}}var Ki=Math.PI*2,ea="#ffcf5e",tr=i=>new ae().setStyle(i,Vn),Vr=[[[-.95,0],[.95,0]],[[0,.95],[0,-.95]],[[-.74,.78],[0,-.8],[.74,.78]],[[-.74,-.78],[0,.8],[.74,-.78]],"O",[[.38,.98],[-.44,.06],[.42,-.02],[-.36,-.98]]],na=(i,t)=>{let e=new Gn;for(let n=0;n<10;n++){let s=n/10*Ki,r=n%2?i*.46:i;e[n?"lineTo":"moveTo"](Math.sin(s)*r,Math.cos(s)*r)}return new jn(e,{depth:t,bevelEnabled:!1})},D_=(i,t)=>{let e=new Gn;return e.absarc(0,0,i,.7,Ki-.7,!1),e.absarc(i*.52,0,i*.72,Ki-1.13,1.13,!0),new jn(e,{depth:t,bevelEnabled:!1,curveSegments:10})};function Vp(i,t,e){let n=Pt(2.4,be(2.4,-9.3),-9.3),s=new Je({vertexColors:!0}),r=new xn({color:"#ffe7a0"}),o={value:0};s.onBeforeCompile=ft=>{ft.uniforms.uOwn=o,ft.fragmentShader=ft.fragmentShader.replace("#include <common>",`#include <common>
uniform float uOwn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*uOwn;`)};let a=(ft,Lt,ne)=>{let I=new de(ft,Lt);return I.castShadow=Lt===s,I.receiveShadow=Lt===s,ne.add(I),I},l=new ze;l.position.copy(n),l.rotation.y=.22,i.add(l);let c="#7a4630",h=[O(Jt(1.02,.2,.62,.07),c,[0,.3,0]),O(Jt(1.1,.06,.68,.02),ea,[0,.41,0],void 0,void 0,0),O(Jt(.72,.16,.5,.06),"#8f5638",[0,.5,0])],u=[];for(let ft of[-.5,.5])for(let Lt of[-.33,.33]){let ne=Math.sign(Lt);h.push(O(new cn(.225,.045,8,26),ea,[ft,.25,Lt],void 0,void 0,.1),O(ve(.2,.2,.035,22),"#5f3426",[ft,.25,Lt],[Math.PI/2,0,0],void 0,0));for(let I=0;I<5;I++)h.push(O(Jt(.03,.2,.05,.01),ea,[ft+Math.sin(I/5*Ki)*.11,.25+Math.cos(I/5*Ki)*.11,Lt+ne*.012],[0,0,-I/5*Ki],void 0,0));u.push(O(na(.085,.02),"#fff",[ft,.25,Lt+(ne>0?.045:-.065)]))}for(let ft of[-1,1])for(let Lt of[-.25,.25])h.push(O(new cn(.13,.038,8,20,4.4),ea,[ft*.52,.62,Lt],[0,0,ft>0?-.9:1.2+Math.PI*.5],void 0,.1));for(let ft of[-.3,0,.3])u.push(O(na(ft?.055:.08,.02),"#fff",[ft,.3,.315]));a(Ae(h),s,l),a(Ae(u),r,l);let d=new ze;d.position.set(0,.56,0),l.add(d);let f=[[0,0],[.2,.01],[.31,.1],[.335,.26],[.3,.52],[.25,.8],[.24,.98],[.29,1.18],[.37,1.32],[.38,1.36],[.32,1.36],[.24,1.2],[.2,.96],[0,.9]].map(([ft,Lt])=>new Gt(ft,Lt)),g=ft=>{for(let Lt=1;Lt<9;Lt++)if(ft<=f[Lt].y)return ee(f[Lt-1].x,f[Lt].x,(ft-f[Lt-1].y)/(f[Lt].y-f[Lt-1].y));return .37},x=[O(new Hs(f,30),"#6a45c9",void 0,void 0,void 0,.3)],m=[];for(let[ft,Lt]of[[.1,.034],[.44,.028],[.86,.028],[1.345,.044]])x.push(O(new cn(g(ft)+.008,Lt,8,34),ea,[0,ft,0],[Math.PI/2,0,0],void 0,0));for(let ft=0;ft<6;ft++){let Lt=ft/6*Ki,ne=(I,b,X=0)=>m.push(O(I,"#fff",[Math.sin(Lt)*(g(b)+.002),b,Math.cos(Lt)*(g(b)+.002)],[X,Lt,0],void 0,0));ne(ft%2?na(.072,.02):D_(.105,.02),.27),ne(na(ft%2?.095:.05,.02),.64),ne(na(.05,.02),1.08,-.2)}a(Ae(x),s,d),a(Ae(m),r,d);let p=n.x+1.02,S=n.z+.42,y=be(p,S);{let ft=[O(ve(.035,.05,1.35,8),"#6b4030",[0,.67,0]),O(new cn(.17,.032,6,14,Math.PI),"#6b4030",[-.17,1.34,0],void 0,void 0,0),O(Jt(.2,.05,.2,.02),"#c98a3c",[-.34,1.3,0]),O(Jt(.18,.04,.18,.02),"#c98a3c",[-.34,1,0])],Lt=new ze;Lt.position.set(p,y-.04,S),Lt.rotation.y=-.3,a(Ae(ft),s,Lt),a(O(Jt(.15,.24,.15,.03),"#ffd98a",[-.34,1.15,0]),new xn({color:"#ffcf7a"}),Lt),i.add(Lt)}let v=Pt(p-.5,y+1.7,S+.75),w={uT:t.time,a:{value:[0,1,2].map(()=>new Re(9,9,9,9))},uO:{value:0},uH:{value:new B(9,9,0)},uA:{value:0},uB:{value:0}},T=new de(new En(5,5),new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:w,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT,uO,uA,uB;uniform vec4 a[3];uniform vec3 uH;${t.NOISE}
float seg(vec2 q,vec4 s){vec2 d=s.zw-s.xy,e=q-s.xy;return length(e-d*clamp(dot(e,d)/max(dot(d,d),1e-5),0.,1.));}
void main(){if(uA<.003)discard;vec2 q=p+(vec2(vn(p*5.+uT*.9),vn(p*5.+9.-uT*.8))-.5)*.035;q*=1.-uB*.22;float d=9.;
if(uO>0.){float g=atan(q.x,q.y);g=g<0.?g+6.28318:g;d=g<uO*6.28318?abs(length(q)-.86):min(length(q-vec2(0.,.86)),length(q-uH.xy));}else for(int i=0;i<3;i++)d=min(d,seg(q,a[i]));
float edge=smoothstep(2.5,1.7,length(p)),core=smoothstep(.062,.02,d),halo=exp(-d*8.5)*.62+exp(-d*2.7)*.17;float sp=length(q-uH.xy);
vec3 c=vec3(1.,.96,.78)*core+vec3(1.,.73,.32)*halo+uH.z*(vec3(1.,.95,.8)*exp(-sp*11.)*1.5+vec3(1.,.7,.3)*exp(-sp*3.2)*.5);gl_FragColor=vec4(c*uA*edge*(1.+uB*1.2),1.);}`}));T.renderOrder=8,T.frustumCulled=!1,i.add(T);let C=64,A=new Me;A.setAttribute("position",new Ee(new Float32Array(C*3),3)),A.setAttribute("aI",new Ee(Float32Array.from({length:C},(ft,Lt)=>Lt/C),1));let M={uT:t.time,uU:{value:-1},uX:null,p0:{value:Pt(0,0,0)},p1:{value:Pt(0,0,0)},p2:{value:Pt(0,0,0)}};M.uX=t.px;let _=new Wi(A,new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:M,vertexShader:"attribute float aI;uniform float uT,uU,uX;uniform vec3 p0,p1,p2;varying vec3 c;void main(){float u=uU-aI*.42;float on=step(0.,u)*step(uU,1.42);u=min(u,1.);vec3 p=mix(mix(p0,p1,u),mix(p1,p2,u),u);p+=vec3(sin(aI*91.),sin(aI*57.),sin(aI*33.))*.16*aI;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float f=(1.-aI)*on*(u<1.?1.:0.);gl_PointSize=f>0.?(.1+.62*f*f)*uX/-m.z:0.;c=mix(vec3(.72,.42,1.),vec3(1.,.86,.52),f)*f*(.75+.25*sin(uT*40.+aI*50.));}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(pow(max(0.,1.-d),2.)+smoothstep(.25,.0,d)*.6),1.);}"}));_.frustumCulled=!1,_.renderOrder=9,i.add(_);let P=9,F=new Me,G=new Float32Array(P*3),K=new Float32Array(P).fill(-99);F.setAttribute("position",new Ee(G,3)),F.setAttribute("aB",new Ee(K,1));let U=new Wi(F,new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:{uT:t.time,uN:t.night,uX:t.px},vertexShader:"attribute float aB;uniform float uT,uN,uX;varying vec2 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float a=uT-aB;float on=smoothstep(0.,.5,a)*smoothstep(60.,54.,a)*smoothstep(.85,1.,uN);c=vec2(on*(.8+.2*sin(a*2.3)),a);gl_PointSize=on>0.?(1.05+.5*exp(-a*3.))*uX/-m.z:0.;}",fragmentShader:"varying vec2 c;void main(){vec2 q=(gl_PointCoord-.5)*2.;float d=length(q);float s=.018/(abs(q.x)+.018)*max(0.,1.-abs(q.y)*1.4)*0.+exp(-abs(q.x)*22.)*pow(max(0.,1.-abs(q.y)),2.)+exp(-abs(q.y)*22.)*pow(max(0.,1.-abs(q.x)),2.);gl_FragColor=vec4(vec3(1.,.93,.74)*c.x*(s*.8+exp(-d*7.)*1.1)*smoothstep(1.,.7,d),1.);}"}));U.frustumCulled=!1,U.renderOrder=8,i.add(U);let N=Hp(i,Vr),$=Pt(0,0,0),et=new ae,lt=Pt(0,0,0),L=Pt(0,0,0),q=Pt(0,0,0),at=Pt(0,0,0),Q=Pt(0,0,0),J=2,nt=-.6,z=!1,rt=!1,xt=0,Ft=0,Y=!1,ct=[[tr("#ffd76a"),tr("#c79bff")],[tr("#fff0b8"),tr("#ff8ad8")],[tr("#ffd76a"),tr("#7fd4ff")]];function _t(ft,Lt){let ne=w.a.value;w.uO.value=0;for(let X of ne)X.set(9,9,9,9);if(ft==="O"){w.uO.value=Math.max(.001,Lt),w.uH.value.set(Math.sin(Lt*Ki)*.86,Math.cos(Lt*Ki)*.86,w.uH.value.z);return}let I=ft.slice(1).map((X,dt)=>Math.hypot(X[0]-ft[dt][0],X[1]-ft[dt][1])),b=I.reduce((X,dt)=>X+dt,0)*Lt;for(let X=0;X<I.length&&b>0;X++){let dt=Math.min(1,b/I[X]),[Dt,vt]=ft[X],te=ee(Dt,ft[X+1][0],dt),Vt=ee(vt,ft[X+1][1],dt);ne[X].set(Dt,vt,te,Vt),w.uH.value.x=te,w.uH.value.y=Vt,b-=I[X]}}let R=1.15,V=1.8,Z=2.3,ut=4.6,mt=-1;function Tt(ft,Lt,ne,I){o.value=t.night.value*.62;let b=I>.55&&t.night.value>.85;(b||nt>0)&&(nt+=Lt),!b&&nt>ut&&(nt=-.4),nt>ut&&(nt=0,J=(J+1)%Vr.length,z=rt=!1),nt<=0&&(z=rt=!1,mt!==J&&b&&(mt=J,N.send(J),nt=-1.5)),nt>Z+.75&&mt!==(J+1)%Vr.length&&b&&(mt=(J+1)%Vr.length,N.send(mt)),L.setFromMatrixColumn(ne.matrixWorld,0),q.setFromMatrixColumn(ne.matrixWorld,1);let X=[[-.35,.1],[.55,-.1],[0,.15],[-.5,-.05],[.3,.1],[.05,0]][J];lt.copy(n).addScaledVector(L,(Y?1.35:1.5)+X[0]*.5).addScaledVector(q,(Y?4.1:4.5)+X[1]),T.quaternion.copy(ne.quaternion),$.copy(n).addScaledVector(L,Y?-2.1:-1.75).addScaledVector(q,Y?4.45:4.75),N.tick(ft,Lt,ne,$,Y?2.7:2.35,I*_e(.8,.95,t.night.value));let dt=xe(nt/R),Dt=dt*dt*(3-2*dt);nt>0&&_t(Vr[J],Dt);let vt=xe((nt-R-.2)/(V-R-.2)),te=vt*vt;w.uA.value=I*(nt>0&&nt<V?_e(0,.12,nt)*(1-te*.35)*(1+.16*Math.sin(ft*7)*(dt>=1)):0),w.uB.value=0,T.position.copy(lt).lerp(at,te),T.scale.setScalar((Y?1:1.05)*ee(1,.2,te)),w.uH.value.z=dt<1?1:Math.max(0,1-(nt-R)*3),at.set(0,1.34,0).applyMatrix4(d.matrixWorld),Q.copy(nt>R?N.at:lt).sub(n).normalize();let Vt=xe(Q.dot(L)*.9,-.4,.4),se=_e(R,V,nt)*(nt<V);xt=Math.max(0,xt-Lt*2.6);let $t=xt*xt;if(d.rotation.z=ee(d.rotation.z,-Vt,1-Math.exp(-Lt*5)),d.scale.set(1+se*.1-$t*.06,1-se*.16+$t*.14*Math.cos(xt*14),1+se*.1-$t*.06),l.position.y=n.y-$t*.05,nt>V&&!z&&nt<Z){z=!0,xt=1,M.p0.value.copy(at),M.p2.value.copy(N.at),M.p1.value.copy(at).lerp(N.at,.5).addScaledVector(L,.9).addScaledVector(q,.7);for(let Nt=0;Nt<9;Nt++)e.emit(at,Pt((Math.random()-.5)*1.3,.5+Math.random()*.9,(Math.random()-.5)*1.3),.14+Math.random()*.14,1.1)}if(M.uU.value=nt>V&&nt<V+1?(nt-V)/(Z-V):-1,nt>Z&&!rt){rt=!0,lt.copy(N.at),N.hit(),et.setStyle(N.color(J),Vn),t.burst(ft,[lt.x,lt.y,lt.z],[et.clone(),tr("#fff0b8")],5.2),t.burst(ft,[lt.x,lt.y,lt.z],ct[J%3],2.6);let Nt=Ft++%P,ht=Ft*2.4;G.set([lt.x+Math.cos(ht)*2.6,lt.y+.9+Math.sin(ht*1.7)*1.1,lt.z-1.5],Nt*3),K[Nt]=ft,F.attributes.position.needsUpdate=F.attributes.aB.needsUpdate=!0}}return{at:n,lamp:v,tick:Tt,fire:()=>!N.up||nt<-.6||nt>=R?!1:(nt=R+.15,_t(Vr[J],1),!0),foes:N,size(ft){Y=ft},get clock(){return nt},set clock(ft){nt=ft},set n(ft){J=ft}}}var _s=Math.PI*2,ge=Math.sin,Ji=Math.cos,wl=[0,0,0,0,0,0],F_=Pt(1,0,0),N_=Pt(0,1,0),U_=Pt(0,0,1),Gp=new Cn;function Wp(i,t){let e=i.n,n=(y,v,w)=>new y(t.buffer,t.byteOffset+v,e*w),s=n(Int16Array,i.pos,3),r=n(Int8Array,i.nor,3),o=n(Int16Array,i.uv,2),a=n(Uint8Array,i.wi,4),l=n(Uint8Array,i.ww,4),c=new Uint16Array(t.buffer,t.byteOffset+i.idx,i.t*3),h=new Float32Array(e*3),u=new Float32Array(e*3),d=new Float32Array(e*2),f=new Uint16Array(e*4),g=new Float32Array(e*4),x=new Uint16Array(i.t*3);for(let y=0;y<3;y++){let v=0;for(let w=0;w<e;w++)v=v+s[y*e+w]&65535,h[w*3+y]=i.lo[y]+v*i.sc,u[w*3+y]=r[y*e+w]/127}for(let y=0;y<2;y++){let v=0;for(let w=0;w<e;w++)v=v+o[y*e+w]&65535,d[w*2+y]=v/16383}for(let y=0;y<e;y++){let v=0;for(let w=0;w<4;w++)f[y*4+w]=a[w*e+y],v+=g[y*4+w]=l[w*e+y];for(let w=0;w<4;w++)g[y*4+w]/=v}let m=0;for(let y=0;y<x.length;y++){let v=c[y];m=m+(v>>>1^-(v&1))&65535,x[y]=m}let p=new Me,S=(y,v,w)=>p.setAttribute(y,new Ee(v,w));return S("position",h,3),S("normal",u,3),S("uv",d,2),S("skinIndex",f,4),S("skinWeight",g,4),p.setIndex(new Ee(x,1)),p}var Tl=class{constructor(t,e,n,s){this.k=s/t.h,this.root=new ze,this.body=new ze,this.root.add(this.body),this.body.scale.setScalar(this.k),this.names=t.bones,this.B={},this.rest={},this.cur={};let r=[];t.bones.forEach((o,a)=>{let l=new ls,c=t.joint[a],h=t.par[a],u=h>=0?t.joint[h]:[0,0,0];l.position.set(c[0]-u[0],c[1]-u[1],c[2]-u[2]),this.rest[o]=l.position.clone(),this.B[o]=l,r.push(l),h>=0&&r[h].add(l)}),this.mesh=new Us(e,n),this.body.add(this.mesh),r.forEach((o,a)=>t.par[a]<0&&this.mesh.add(o)),this.mesh.updateMatrixWorld(!0),this.mesh.bind(new Bs(r)),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.J=t.joint}pose(t,e=0,n=0){let s=n&&e?1-Math.exp(-n*e):1;for(let r of this.names){let o=t[r]||wl,a=this.cur[r]||(this.cur[r]=[0,0,0,0,0,0]);for(let h=0;h<6;h++)a[h]+=((o[h]||0)-a[h])*s;let l=this.B[r],c=this.rest[r];l.quaternion.setFromAxisAngle(F_,a[0]).multiply(Gp.setFromAxisAngle(N_,a[1])).multiply(Gp.setFromAxisAngle(U_,a[2])),l.position.set(c.x+a[3],c.y+a[4],c.z+a[5])}}},Gr=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s of new Set([...Object.keys(i),...Object.keys(t)])){let r=i[s]||wl,o=t[s]||wl;n[s]=[0,1,2,3,4,5].map(a=>ee(r[a]||0,o[a]||0,e))}return n},Xp=(i,t)=>{t=(t%1+1)%1;let e=i.length,n=0;for(;n<e-1&&i[n+1][0]<=t;)n++;let s=i[n],r=i[(n+1)%e],o=i[(n-1+e)%e],a=i[(n+2)%e],l=(r[0]-s[0]+1)%1||1,c=(t-s[0]+1)%1/l;return[1,2,3].map(h=>.5*(2*s[h]+(r[h]-o[h])*c+(2*o[h]-5*s[h]+4*r[h]-a[h])*c*c+(3*s[h]-o[h]-3*r[h]+a[h])*c*c*c))},qp=[[0,-.92,.35,-.25],[.13,-.3,.55,.05],[.3,.62,.3,.55],[.42,.95,.85,.9],[.56,.55,1.85,.7],[.7,-.45,2,.3],[.86,-1.18,1.05,-.2]],B_=(i,t)=>{let e=Xp(qp,i),n=Xp(qp,i+.5),s=ge(i*_s),r=Ji(i*_s),o=Ji((i-.13)*2*_s),a=.3*t;return{Hips:[a*.35,s*.16*t,-r*.07*t,0,-.018*t-o*.042*t,0],Spine:[a*.4,-s*.1*t,r*.04*t],Spine1:[a*.3,-s*.12*t,0],Spine2:[a*.15,-s*.14*t,r*.03*t],Neck:[-a*.5,s*.1*t,0],Head:[-a*.75+o*.05*t,s*.11*t,r*.035*t],LeftUpLeg:[e[0]*t-a*.35,0,.05],LeftLeg:[e[1]*t,0,0],LeftFoot:[e[2]*t,0,0],RightUpLeg:[n[0]*t-a*.35,0,-.05],RightLeg:[n[1]*t,0,0],RightFoot:[n[2]*t,0,0],LeftShoulder:[0,0,-.1],RightShoulder:[0,0,.1],LeftArm:[r*.95*t+.1,0,-1.22+.12*t],RightArm:[-r*.95*t+.1,0,1.22-.12*t],LeftForeArm:[0,-(.35+1.75*t*(.75-.25*r)),0],RightForeArm:[0,.35+1.75*t*(.75+.25*r),0]}},Wr=i=>{let t=ge(i*2.1),e=ge(i*.9);return{Hips:[0,e*.05,e*.025,e*.012,-.006+t*.004,0],Spine:[.02+t*.012,0,-e*.02],Spine1:[t*.018,0,0],Spine2:[t*.018,0,0],Neck:[0,e*.06,0],Head:[-.02+ge(i*1.3)*.03,ge(i*.53)*.22+ge(i*.31)*.12,e*.03],LeftArm:[.05+t*.02,0,-1.26+t*.015],RightArm:[.05+t*.02,0,1.26-t*.015],LeftForeArm:[0,-.35,0],RightForeArm:[0,.35,0],LeftUpLeg:[0,0,.05],RightUpLeg:[0,0,-.05]}},Yp={Hips:[.35,0,0],Spine:[.35,0,0],Spine1:[.25,0,0],Head:[.1,0,0],LeftUpLeg:[-1.75,0,.12],LeftLeg:[2,0,0],RightUpLeg:[-1.75,0,-.12],RightLeg:[2,0,0],LeftArm:[-1.1,0,-1],RightArm:[-1.1,0,1],LeftForeArm:[0,-1.6,0],RightForeArm:[0,1.6,0]},El=i=>({...Wr(i),Hips:[-.05,0,0],Spine:[-.08,0,0],Spine2:[-.12,0,0],Head:[-.2,0,.08],LeftArm:[0,0,1.05+ge(i*9)*.12],RightArm:[0,0,-1.05-ge(i*9)*.12],LeftForeArm:[0,0,.35],RightForeArm:[0,0,-.35]}),Uu=(i,t=.235)=>{let e=ge(i*2.1);return{...Wr(i),Hips:[-.1,0,0,0,-t,0],Spine:[.1+e*.012,0,0],Spine1:[.08+e*.015,0,0],LeftUpLeg:[-1.42,0,.26],LeftLeg:[.22,0,0],LeftFoot:[.12,0,0],RightUpLeg:[-1.42,0,-.26],RightLeg:[.22,0,0],RightFoot:[.12,0,0],LeftArm:[-.35,0,-1],RightArm:[-.35,0,1],LeftForeArm:[0,-.45,0],RightForeArm:[0,.45,0]}},O_=i=>{let t=ge(i*1.35)*.5+.5;return{Hips:[.1,0,0],Spine:[.2+t*.025,0,0],Spine1:[.2,0,0],Spine2:[.16-t*.04,0,0],Neck:[-.05,0,.1],Head:[-.12+t*.03,0,.16],LeftUpLeg:[-1.6,0,.1],LeftLeg:[1.7,0,0],RightUpLeg:[-1.25,0,-.1],RightLeg:[1.5,0,0],LeftArm:[-1.35,0,-.75],LeftForeArm:[0,-1.55,0],RightArm:[-1.05,0,.55],RightForeArm:[0,1.5,0]}},z_=(i,t)=>({...Wr(i),Hips:[.2+t*.16,0,0,0,-.03,t*.05],Spine:[.12+t*.1,0,0],Spine1:[.08,0,0],Head:[-.22-t*.1,0,0],LeftArm:[-1.45,-.25,-.32],RightArm:[-1.45,.25,.32],LeftForeArm:[0,-.25-(1-t)*.7,0],RightForeArm:[0,.25+(1-t)*.7,0],LeftUpLeg:[-.35-t*.1,0,.08],LeftLeg:[.35,0,0],RightUpLeg:[.38-t*.1,0,-.08],RightLeg:[.25,0,0]}),k_=i=>({...Wr(i),LeftArm:[-.25,0,-.5+ge(i*2.2)*.1],RightArm:[-.25,0,.5-ge(i*2.2+.6)*.1],LeftForeArm:[0,-.8,0],RightForeArm:[0,.8,0],LeftUpLeg:[-.3+ge(i*4)*.25,0,.1],RightUpLeg:[-.3-ge(i*4)*.25,0,-.1]}),Zp=(i,t,e=1)=>e<=0?i:Gr(i,{...i,RightArm:[0,0,-.62],RightForeArm:[0,0,-.75+ge(t*8.5)*.42],Head:[-.08,.08,-.1],Spine2:[0,0,.07]},e),vs=[[0,.54,-.145],[.02,.505,-.275],[.09,.525,-.39],[.19,.615,-.465],[.28,.75,-.48],[.34,.88,-.45],[.38,1,-.44],[.45,1.09,-.49],[.55,1.1,-.56]],$p=[.052,.054,.056,.058,.058,.056,.054,.048,.03],Bu=class{constructor(t,e){this.rig=t,this.n=vs.map(()=>({p:Pt(0,0,0),v:Pt(0,0,0)}));let n=this.R=21,s=this.S=7,r=new Float32Array((n*(s+1)+1)*3),o=new Float32Array(r.length),a=[],l=x=>{let m=new ae(x);return[m.r,m.g,m.b]},c=l("#dd6526"),h=l("#a53f16"),u=l("#43211a");for(let x=0;x<n;x++){let m=x/(n-1),p=_e(.35,.62,ge(m*34+.6)),S=_e(.74,.8,m),y=[0,1,2].map(v=>ee(ee(c[v],h[v],p),u[v],S));for(let v=0;v<=s;v++)o.set(y,(x*(s+1)+v)*3);if(x)for(let v=0;v<s;v++){let w=(x-1)*(s+1)+v,T=x*(s+1)+v;a.push(w,w+1,T+1,w,T+1,T)}}let d=n*(s+1),f=(n-1)*(s+1);o.set(u,d*3);for(let x=0;x<s;x++)a.push(f+x,f+x+1,d);let g=this.g=new Me;g.setAttribute("position",new Ee(r,3)),g.setAttribute("normal",new Ee(new Float32Array(r.length),3)),g.setAttribute("color",new Ee(o,3)),g.setIndex(a),this.mesh=new de(g,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.t=0,this.on=!1,this.lp=Pt(0,0,0),this.q=Pt(0,0,0)}step(t,e=1,n=0){let s=this.rig.B.Hips.matrixWorld,r=this.rig.k,o=this.rig.J[0],a=this.q,l=this.rig.root.position;if(this.t+=t,this.on){let w=l.x-this.lp.x,T=l.y-this.lp.y,C=l.z-this.lp.z;for(let A of this.n)A.p.x+=w*.985,A.p.y+=T*.72,A.p.z+=C*.985}this.lp.copy(l);let c=Math.min(t,.034)/2;for(let w=0;w<2;w++)for(let T=0;T<this.n.length;T++){let C=this.n[T],A=T/8,M=ge(this.t*3.2-A*2.6)*.13*A*e,_=vs[T],P=n*A,F=ee(_[0],.3+.22*A,P),G=ee(_[1],.5-.06*A,P),K=ee(_[2],-.2+.5*A*A,P);if(a.set(F-o[0]+M,G-o[1]+ge(this.t*2.3-A*3)*.02*A,K-o[2]).applyMatrix4(s),!T||!this.on){C.p.copy(a),C.v.set(0,0,0);continue}let U=ee(900,210,A),N=ee(46,17,A);C.v.x+=((a.x-C.p.x)*U-C.v.x*N)*c,C.v.y+=((a.y-C.p.y)*U-C.v.y*N)*c,C.v.z+=((a.z-C.p.z)*U-C.v.z*N)*c,C.p.addScaledVector(C.v,c)}this.on=!0;for(let w=1;w<this.n.length;w++){let T=Math.hypot(vs[w][0]-vs[w-1][0],vs[w][1]-vs[w-1][1],vs[w][2]-vs[w-1][2])*r,C=a.copy(this.n[w].p).sub(this.n[w-1].p),A=C.length()||1;this.n[w].p.copy(this.n[w-1].p).addScaledVector(C,xe(T/A,.8,1.15))}let h=this.g.attributes.position.array,u=this.g.attributes.normal.array,d=this.S,f=this.R,g=(w,T)=>{let C=w*8,A=Math.min(7,C|0),M=C-A,_=N=>this.n[xe(N,0,8)].p,P=_(A-1),F=_(A),G=_(A+1),K=_(A+2),U=(N,$,et,lt)=>.5*(2*$+(et-N)*M+(2*N-5*$+4*et-lt)*M*M+(3*$-N-3*et+lt)*M*M*M);return T.set(U(P.x,F.x,G.x,K.x),U(P.y,F.y,G.y,K.y),U(P.z,F.z,G.z,K.z))},x=w=>{let T=w*8,C=Math.min(7,T|0);return ee($p[C],$p[C+1],T-C)*r},m=Pt(0,0,0),p=Pt(0,0,0),S=Pt(0,0,0),y=Pt(1,0,0).transformDirection(s),v=Pt(0,0,0);for(let w=0;w<f;w++){let T=w/(f-1);g(T,m),w===f-1?p.copy(m).sub(S):g(Math.min(1,T+.04),p).sub(m),p.normalize(),y.addScaledVector(p,-y.dot(p)).normalize(),v.crossVectors(p,y);let C=x(T);for(let A=0;A<=d;A++){let M=A/d*_s,_=Ji(M),P=ge(M),F=(w*(d+1)+A)*3;u[F]=y.x*_+v.x*P,u[F+1]=y.y*_+v.y*P,u[F+2]=y.z*_+v.z*P,h[F]=m.x+u[F]*C,h[F+1]=m.y+u[F+1]*C,h[F+2]=m.z+u[F+2]*C}if(w===f-1){let A=f*(d+1)*3;h[A]=m.x+p.x*C*.9,h[A+1]=m.y+p.y*C*.9,h[A+2]=m.z+p.z*C*.9,u[A]=p.x,u[A+1]=p.y,u[A+2]=p.z}S.copy(m)}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0}};function H_(){let i=[],t=["#c48640","#a5672b","#d69c50"];for(let e=0;e<6;e++){let n=.125+e*.0145,s=.125+(e+1)*.0145;i.push(O(ve(s+.012,n+.012,.054,20),t[e%3],[0,-.17+e*.058,0],void 0,[1,1,.74],.35))}i.push(O(new cn(.212,.024,7,26),"#e8bd7c",[0,.175,0],[Math.PI/2,0,0],[1,.74,1],.1),O(ve(.19,.19,.02,20),"#4a2c12",[0,.13,0],void 0,[1,1,.74],0));for(let e of[-1,1])i.push(O(Jt(.045,.34,.03,.01),"#8a5230",[e*.13,.03,.17],[.1,0,0],void 0,.1),O(Jt(.045,.03,.26,.01),"#8a5230",[e*.135,.2,.27],void 0,void 0,0));return Ae(i)}function Kp(i,t,e,n,{burrow:s,bay:r,tree:o,book:a}){let l=Uint8Array.from(atob(n.bin),ht=>ht.charCodeAt(0)),c=ht=>{let It=new Sn,Ut=new Image;return Ut.onload=()=>{It.image=Ut,It.needsUpdate=!0},Ut.src=ht,It.colorSpace=en,It.anisotropy=4,It.generateMipmaps=!0,It.minFilter=oi,[It,Ut]},h={value:0},u=(ht,It)=>{let Ut=new Je(ht);return Ut.onBeforeCompile=wt=>{It?.(wt),wt.uniforms.uOwn=h,wt.fragmentShader=wt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uOwn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*(uOwn+f*.35);}`)},Ut},d={value:0},f=ht=>{ht.uniforms.uShut=d,ht.fragmentShader=ht.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uShut;vec3 lid(vec3 c,vec2 uv,vec2 o,vec2 up,vec2 r,vec3 fur){vec2 d=uv-o,q=vec2(dot(d,vec2(-up.y,up.x))/r.x,dot(d,up)/r.y);float in1=smoothstep(1.16,1.04,length(q)),edge=mix(1.25,-.62,uShut)+.5*q.x*q.x*uShut,on=max(smoothstep(edge-.06,edge+.06,q.y),smoothstep(.8,1.,uShut));
      vec3 k=mix(c,fur*(.9+.16*q.y),on*in1);return mix(k,vec3(.045,.018,.012),smoothstep(.17,.09,abs(q.y-edge))*smoothstep(1.02,.9,abs(q.x))*step(.02,uShut)*in1);}`).replace("#include <map_fragment>",`#include <map_fragment>
      if(uShut>.01){vec3 fur=vec3(.90,.145,.006);diffuseColor.rgb=lid(diffuseColor.rgb,vMapUv,EYE1,fur);diffuseColor.rgb=lid(diffuseColor.rgb,vMapUv,EYE2,fur);}`.replace("EYE1","vec2(.1953,.8073),vec2(.96,.28),vec2(.052,.0475)").replace("EYE2","vec2(.3685,.6250),vec2(.87,.49),vec2(.052,.0475)"))},[g,x]=c(n.pic.meow),[m,p]=c(n.pic.lamb),S=u({map:g},f),y=n.pic.page.map(c),v=u({map:m}),w=u({vertexColors:!0}),T=Wp(n.meow,l),C=Wp(n.lamb,l),A=1.02,M=new Tl(n.meow,T,S,A),_=new Bu(M,w);i.add(M.root,_.mesh);let P=new de(H_(),new Je({vertexColors:!0}));P.castShadow=!0,P.position.set(0,0,-.19),M.B.Spine2.add(P);let F=new vn([[-3.9,-.95],[-4.6,-1.75],[-5.9,-1.95],[-7.3,-1.85],[-8.3,-1.05],[-7.9,-.15],[-6.5,.12],[-4.9,-.05]].map(([ht,It])=>Pt(ht,0,It)),!0);F.arcLengthDivisions=300;let G=F.getLength(),K=[1.35,2.15,2.85,3.75].map((ht,It)=>{let Ut=new Tl(n.lamb,C,v,.46+It%2*.05);return i.add(Ut.root),{r:Ut,gap:ht,side:[-.16,.2,-.05,.14][It],ph:It*.37,hop:0}}),U=Pt(0,0,0),N=Pt(0,0,0),$=0,et=(ht,It,Ut,wt)=>{let oe=(It/G%1+1)%1;F.getPointAt(oe,U),F.getTangentAt(oe,N),U.x+=N.z*Ut,U.z-=N.x*Ut,U.y=be(U.x,U.z)+wt;let k=be(U.x+N.x*.3,U.z+N.z*.3),Ot=be(U.x-N.x*.3,U.z-N.z*.3);ht.position.copy(U),ht.rotation.set(0,Math.atan2(N.x,N.z),0),ht.rotateX(-Math.atan2(k-Ot,.6)*.75)},lt=new Je({vertexColors:!0}),L=new de(Ae(Array.from({length:8},(ht,It)=>O(new cn(.27,.088,10,6,_s/8+.01),It%2?"#fff7ea":"#f0483a",[0,0,0],[Math.PI/2,0,It*_s/8],void 0,.1))),lt);L.castShadow=!0,i.add(L),L.visible=!1;let q=1.34,at=-8.72,Q=.3,J=(()=>{let ht=[],It=[],Ut=[],wt=["#c9473f","#f3e3cb","#3f6fb0","#e9b04c","#6fae9c","#8d56a8"].map(Mt=>new ae(Mt)),oe=7,k=5,Ot=.185,zt=5;for(let Mt=0;Mt<oe;Mt++)for(let jt=0;jt<k;jt++){let ue=wt[(Mt*2+jt*3+Mt*jt%2)%6],De=ht.length/3;for(let Se=0;Se<=zt;Se++)for(let Qe=0;Qe<=zt;Qe++){let bn=(Mt+Se/zt-oe/2)*Ot,Ni=(jt+Qe/zt-k/2)*Ot,tt=q+bn*Ji(Q)+Ni*ge(Q),ot=at-bn*ge(Q)+Ni*Ji(Q),yt=Math.pow(ge(Math.PI*Se/zt)*ge(Math.PI*Qe/zt),.5),St=Mt===0&&Se===0||Mt===oe-1&&Se===zt||jt===0&&Qe===0||jt===k-1&&Qe===zt;ht.push(tt,be(tt,ot)+(St?.005:.03+.05*yt),ot);let gt=.55+.45*yt;if(It.push(ue.r*gt,ue.g*gt,ue.b*gt),Se<zt&&Qe<zt){let st=De+Se*(zt+1)+Qe;Ut.push(st,st+1,st+zt+2,st,st+zt+2,st+zt+1)}}}let qt=new Me;qt.setAttribute("position",new fe(ht,3)),qt.setAttribute("color",new fe(It,3)),qt.setIndex(Ut),qt.computeVertexNormals();let kt=new de(qt,u({vertexColors:!0}));return kt.receiveShadow=!0,i.add(kt),kt})(),nt="",z=0,rt=9,xt=2,Ft=0,Y=9,ct=0,_t=0,R=Pt(0,0,0),V=new ln,Z={x:0,y:0,on:0},ut=(ht,It,Ut,wt)=>{M.root.position.set(ht,It+ge(Math.PI*Math.max(0,z))*.55,Ut),M.root.rotation.set(0,wt,0,"YXZ")},mt=ht=>z>0?Gr(ht,ge(Math.PI*z)>.5?El(Tt):Yp,Math.min(1,ge(Math.PI*z)*2)):ht,Tt=0,bt=(ht,It)=>{let Ut=ht.Head||wl;return{...ht,Head:[Ut[0]-_t*.32*It,Ut[1]+ct*.6*It,Ut[2]]}},ft={dash(ht,It){$+=2.35*It;let wt=ge(Math.PI*Math.max(0,z))*.75;return et(M.root,$,0,wt),M.pose(Gr(B_($/1.42,1),Yp,ge(Math.PI*Math.max(0,z))),It,26),1.2},surf(ht,It){let Ut=xe(r.k),wt=r.at.x,oe=r.at.z+ee(.46,.1,Ut),k=t.swell(wt,oe),Ot=(ge(ht*1.9)*.03+k*.95)*(1-Ut);ut(wt,ee(-.35,r.high+.02,Ut)+Ot,oe,.24+ge(ht*.5)*.25);{let kt=(t.swell(wt+.22,oe)-t.swell(wt-.22,oe))/.44,Mt=(t.swell(wt,oe+.22)-t.swell(wt,oe-.22))/(2*.22);Lt+=(xe(Mt*.55,-.5,.5)*(1-Ut)-Lt)*Math.min(1,It*10),ne+=(xe(-kt*.55,-.5,.5)*(1-Ut)-ne)*Math.min(1,It*10),M.root.rotation.x=Lt,M.root.rotation.z=ne}let zt=r.up?_e(.5,.95,Ut):0;return zt>.9&&(M.root.position.y+=Math.abs(ge(ht*6.5))*.16*_e(4.2,2.6,Dt)),M.pose(mt(bt(Gr(Gr(k_(ht),Zp(Wr(ht),ht),zt),El(ht),zt*_e(4.2,2.8,Dt)),1-zt*.5)),It,12),1},cannon(ht,It){return M.root.position.set(q+.52,be(q,at)+.25,at+.02),M.root.rotation.set(-.12,.42,1.36,"YXZ"),M.pose(O_(ht),It,8),Ft=Y<1.4?.35:1,.15},trains(ht,It){let Ut=t.cars[1].o;R.set(0,.7,-.1).applyMatrix4(Ut.matrixWorld),V.setFromRotationMatrix(Ut.matrixWorld,"YXZ");let wt=e.inTun(R);ut(R.x,R.y-(wt?.12:0),R.z,V.y+.95);let oe=_e(.1,.5,ge(ht*.7));return M.pose(mt(wt?{...Uu(ht),Spine:[.7,0,0],Spine1:[.5,0,0],Head:[.2,0,0]}:bt(Zp(Uu(ht),ht,oe),.8)),It,10),.8},digger(ht,It){let Ut=ht%9,wt=_e(4.2,4.5,Ut)*(1-_e(6.6,7.1,Ut));s.at(s.PIT+1.02,s.ledge+.02+Math.abs(ge(ht*7))*.05*wt,9.45,R),ut(R.x,R.y-ge(Math.PI*Math.max(0,z))*.45,R.z,s.TH-1.05+wt*.55);let oe={...Wr(ht),Hips:[.42,0,0,0,-.1,0],Spine:[.22,0,0],Head:[-.42+ge(ht*2)*.03,0,.05],LeftUpLeg:[-.85,0,.16],LeftLeg:[.95,0,0],RightUpLeg:[-.6,0,-.16],RightLeg:[.95,0,0],LeftArm:[-.75,0,-.95],RightArm:[-.75,0,.95],LeftForeArm:[0,-.7,0],RightForeArm:[0,.7,0]};return M.pose(mt(Gr(oe,El(ht),wt)),It,14),1+wt},books(ht,It){let Ut=Uu(ht),wt=a.word;I+=((wt?wt[0]:0)-I)*Math.min(1,It*6),b+=((wt?wt[2]:-.3)-b)*Math.min(1,It*6);let oe=I*.5;return ut(3.92,be(3.92,3.62)+.02,3.62,-.98),M.pose(mt(bt({...Ut,Head:[.12+b*.3,-.18+oe,.06],Neck:[.1,0,0],LeftArm:[-.95,0,-.75],LeftForeArm:[0,-.35,0]},.35)),It,9),.7},stories(ht,It){let Ut=o.feet,wt=be(Ut.x,Ut.z);if(o.count===10&&o.full>0)return ut(Ut.x,wt+Math.abs(ge(ht*7))*.2,Ut.z,o.AZ+.15+ge(ht*3.5)*.3),M.pose(El(ht),It,14),1.6;let k=Math.max(0,o.quiet)%1.9,Ot=o.quiet>0?ge(Math.PI*xe((k-.9)/.5)):0;return k<X&&o.quiet>0&&(dt=!1),k>1.15&&!dt&&(dt=!0,o.drop(void 0,!1)),X=k,ut(Ut.x,wt,Ut.z,o.AZ+1.02),M.pose(mt(z_(ht,Ot)),It,16),.9}};ft.top=ft.about=ft.trains;let Lt=0,ne=0,I=0,b=0,X=0,dt=!1,Dt=9,vt={cannon:0},te=()=>{for(let ht=0;ht<9;ht++){let It=ht/9*_s;R.copy(M.root.position),R.y+=.3+ht%3*.22,e.emit(R,Pt(Ji(It)*.7,.25+ht%3*.2,ge(It)*.7),.16+ht%3*.05,.55+ht%4*.08,.95)}};function Vt(ht,It,Ut){Tt=ht,h.value=.1+t.night.value*.42,z=Math.max(0,z-It*1.7),rt+=It,Y+=It,Dt=r.up?Dt+It:0;let wt=ft[Ut]?Ut:"dash",oe=ft[wt]!==ft[nt];oe&&nt&&te(),Ft=0,ct+=((Z.on?Z.x:0)-ct)*Math.min(1,It*5),_t+=((Z.on?Z.y:0)-_t)*Math.min(1,It*5),nt=wt,P.visible=nt==="dash",L.visible=nt==="surf",oe&&(_.on=!1,z=0);let k=ft[nt](ht,oe?0:It);oe&&(rt=0,M.root.updateMatrixWorld(!0),te());let Ot=rt<.5?1+2.7*(rt/.5-1)**3+1.7*(rt/.5-1)**2:1;M.root.scale.setScalar(Math.max(.01,Ot)),_.mesh.visible=rt>.12,M.root.updateMatrixWorld(!0),_.step(It,k,nt==="cannon"?1:0),L.visible&&(L.position.set(0,.4,0).applyMatrix4(M.root.matrixWorld),L.rotation.copy(M.root.rotation),L.rotation.x+=ge(ht*1.9+1)*.06,L.scale.setScalar(Math.max(.01,Ot))),xt-=It,xt<-.16&&(xt=1.6+Math.random()*3.4);let zt=Ft||(xt<0?1-Math.abs(xt+.08)/.08:0);d.value+=(zt-d.value)*Math.min(1,It*(Ft?7:40));for(let qt of K){qt.hop=Math.max(0,qt.hop-It*2),nt!=="dash"&&(qt.run=(qt.run||0)+2.1*It);let kt=$+(qt.run||0)+qt.gap+ge(ht*.7+qt.ph*9)*.16,Mt=(kt/.62+qt.ph)*_s,jt=Math.max(0,ge(Mt));et(qt.r.root,kt,qt.side,jt*.12+ge(Math.PI*qt.hop)*.8);let ue=ge(Mt),De=ge(Mt+2.3);qt.r.pose({Body:[-.16*Ji(Mt),0,0],Neck:[.12*Ji(Mt+.6),ge(ht*1.3+qt.ph*7)*.3,0],Head:[-.1+.1*Ji(Mt),0,0],EarL:[0,0,.3+.35*ge(Mt+1)],EarR:[0,0,-.3-.35*ge(Mt+1)],Tail:[.4*ge(Mt*2),0,0],LegFL:[ue*.95,0,0],LegFR:[ge(Mt+.5)*.95,0,0],LegBL:[De*.95,0,0],LegBR:[ge(Mt+2.8)*.95,0,0]},It,40)}if(nt==="dash"&&K[0].run){$+=K[0].run;for(let qt of K)qt.run=0}}function se(){Y=0,nt!=="cannon"&&(z=1,nt==="dash"&&K.forEach(ht=>{ht.hop=1}))}a.pages(y.map(ht=>ht[0]));let $t=C.clone();$t.deleteAttribute("skinIndex"),$t.deleteAttribute("skinWeight");let Nt=new vi($t,v,t.sheep.length);return Nt.castShadow=Nt.receiveShadow=!0,Nt.frustumCulled=!1,Nt.instanceMatrix=t.herd.instanceMatrix,i.add(Nt),t.herd.visible=!1,{cat:M,tick:Vt,shut:d,poke:se,look:Z,ready:Promise.all([x,p,...y.map(ht=>ht[1])].map(ht=>ht.decode().catch(()=>0))),get act(){return nt}}}var ia=Math.PI*2,{th:ys,y:Rl,a:Cl,b:ku,p:Jp}=Si,Ou=8.1,Il=[[-3.75,-.72,9.9,1.35],[1.75,-.66,9.7,1.3],[4.2,-2.42,9.75,1.2],[-1.85,-2.4,9.8,1.35],[.95,-3.82,9.4,1.1]],Pl=[-2.35,.3,10.6],Wn=[{y:-1.62,l:-4.35,r:-.5},{y:-1.62,l:1.15,r:4.5},{y:-3.05,l:-4.7,r:.72},{y:-3.05,l:1.5,r:4.75}],Al=-4.34,Xr=1.11,V_=[1.75,.98,.4],G_=[.3,.47,.66],W_=[1.2,1.04,.58];function zu(i,t=1){let e=i.attributes.position,n=i.attributes.normal,s=i.attributes.color;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),l=e.getZ(r),c=n.getX(r),h=n.getY(r),u=n.getZ(r),d=[0,0,0],f=(.62+.34*h+.2*u)*(.72+.4*_e(-4.6,.2,a));for(let g=0;g<3;g++)d[g]=G_[g]*f;for(let[g,x,m,p]of Il){let S=g-o,y=x-a,v=m-l,w=S*S+y*y+v*v,T=Math.sqrt(w)||1,C=p*xe(.3+.7*(S*c+y*h+v*u)/T)/(.55+w*1.05);for(let A=0;A<3;A++)d[A]+=V_[A]*C}{let g=Math.exp(-((o-Pl[0]-(Pl[1]-a)*.34)**2)*1.1)*xe(.35+.65*h)*_e(-4.6,-.4,a)*.95;for(let x=0;x<3;x++)d[x]+=W_[x]*g}s.setXYZ(r,s.getX(r)*d[0]*t,s.getY(r)*d[1]*t,s.getZ(r)*d[2]*t)}return i}var sa=(i,t=1)=>{let e=Math.cos(i),n=Math.sin(i),s=t*(1+(Pe(e*2.4+5,n*2.4+8)-.5)*.13+(Pe(e*7+1,n*7+2)-.5)*.05);return[Math.sign(e)*Math.abs(e)**(2/Jp)*Cl*s,Rl+Math.sign(n)*Math.abs(n)**(2/Jp)*ku*s]},ra=(i,t)=>{let e=zp(ys+Math.atan2(i,12),t);return Math.sqrt(Math.max(1,e*e-i*i))};async function jp(i,t,e,n){let s=new ze;s.rotation.y=ys,i.add(s);let r=new xn({vertexColors:!0}),o=(L,q=r)=>{let at=new de(L,q);return s.add(at),at},a=96,l=15,c=[],h=[],u=[];for(let L=0;L<=l;L++){let q=L/l,at=1-(1-Math.min(1,q/.62))**2.4,Q=q<.62?1.05-.2*q/.62:.85*(1-(q-.62)/.38);for(let J=0;J<=a;J++){let nt=J/a*ia,[z,rt]=sa(nt),xt=z*Q,Ft=Rl+(rt-Rl)*Q,Y=ra(xt,Ft)-.1;c.push(xt,Ft,ee(Y,Ou+(Pe(xt*1.3+3,Ft*1.3)-.5)*.5,at))}}for(let L=0;L<l;L++)for(let q=0;q<a;q++){let at=L*(a+1)+q,Q=at+a+1;h.push(at,Q,Q+1,at,Q+1,at+1)}let d=new Me;d.setAttribute("position",new fe(c,3)),d.setIndex(h),d.computeVertexNormals(),d.setAttribute("color",new fe(new Float32Array(c.length).fill(1),3)),zu(d),o(d,new Be({side:2,vertexColors:!0,uniforms:{uT:t.time},vertexShader:"varying vec3 q,c;void main(){q=position;c=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 q,c;uniform float uT;${t.NOISE}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
void main(){float y=q.y,x=q.x,far=1.-smoothstep(${(Ou+.3).toFixed(2)},${(Ou+1.5).toFixed(2)},q.z);
vec3 deep=mix(vec3(.006,.03,.075),vec3(.02,.105,.17),smoothstep(-4.8,-.2,y+fb(vec2(x*.4,y*.5))*1.4));deep+=vec3(.045,.12,.115)*exp(-pow((x+1.2)*.3,2.)-pow((y+1.3)*.55,2.))*(.6+.8*fb(vec2(x*.9,y*1.1+3.)));
float h1=-2.7+1.5*fb(vec2(x*.55+3.,1.)),h2=-3.75+1.5*fb(vec2(x*.8+9.,4.)),l=fb(vec2(x*3.,y*3.));
deep=mix(deep,vec3(.012,.066,.1)+l*.022,smoothstep(.06,-.06,y-h1+l*.3));deep=mix(deep,vec3(.007,.038,.066)+l*.018,smoothstep(.05,-.05,y-h2+l*.35));
float s1=vn(q.xy*vec2(2.1,2.6)+q.z),s2=vn(vec2(x*4.3+q.z*3.,y*4.9)),st=smoothstep(.6,.7,vn(vec2(x*2.3+q.z*1.7,y*2.9+4.)));
vec3 soil=mix(vec3(.16,.075,.04),vec3(.34,.17,.085),s1*.6+s2*.5);soil=mix(soil,vec3(.24,.25,.33)*(.7+.6*s2),st*.75);
vec3 k=mix(soil*c*1.5,deep*(.8+c*.7)+c*c*vec3(.035,.03,.016),far);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),await e();let f=[],g=[],x=[],m=[];for(let L=0;L<90;L++){let q=L/90*ia,[at,Q]=sa(q);x.push(Pt(at,Q,ra(at,Q)-.02)),m.push(.2+(Pe(L*.8,3)-.5)*.16)}{let L=new vn(x,!0),q=200,at=9,Q=[],J=[],nt=Pt(0,0,0),z=Pt(0,0,0),rt=Pt(0,0,0),xt=Pt(0,0,0);for(let Y=0;Y<=q;Y++){L.getPointAt(Y/q,nt),L.getTangentAt(Y/q,rt),z.set(nt.x/Cl/Cl,(nt.y-Rl)/ku/ku,0).normalize(),z.addScaledVector(rt,-z.dot(rt)).normalize(),xt.crossVectors(rt,z);let ct=m[Math.floor(Y/q*90)%90];for(let _t=0;_t<=at;_t++){let R=_t/at*ia,V=Y%q,Z=ct*(.8+Pe(V*.45+_t*.9,_t*1.7)*.5);Q.push(nt.x+(z.x*Math.cos(R)+xt.x*Math.sin(R))*Z,nt.y+(z.y*Math.cos(R)+xt.y*Math.sin(R))*Z,nt.z+(z.z*Math.cos(R)+xt.z*Math.sin(R))*Z)}}for(let Y=0;Y<q;Y++)for(let ct=0;ct<at;ct++){let _t=Y*(at+1)+ct,R=_t+at+1;J.push(_t,R,R+1,_t,R+1,_t+1)}let Ft=new Me;Ft.setAttribute("position",new fe(Q,3)),Ft.setIndex(J),Ft.computeVertexNormals(),g.push(O(Ft,"#7a4a2e",void 0,void 0,void 0,.15))}let p=["#8d93ab","#777d98","#a3a6b8"],S=(L,q)=>{let at=Ce(L,1),Q=at.attributes.position;for(let J=0;J<Q.count;J++){let nt=.82+Pe(Q.getX(J)/L*1.7+q,Q.getY(J)/L*1.7+Q.getZ(J)/L+q)*.42;Q.setXYZ(J,Q.getX(J)*nt,Q.getY(J)*nt*.82,Q.getZ(J)*nt)}return at.computeVertexNormals(),at};for(let L=0;L<64;L++){let q=Pe(L*.37,1),at=L/64*ia+(Pe(L*1.9,4)-.5)*.16;if(q<.42)continue;let[Q,J]=sa(at,1+(Pe(L*2.3,5)-.5)*.09),nt=.07+Pe(L*3.1,9)**2*.3;g.push(O(S(nt,L),["#9a7257","#a39a94","#7f5c44","#b5a294"][L%4],[Q,J,ra(Q,J)+.04],[L,L*2,0],void 0,.15))}for(let L=0;L<40;L++){let q=-Math.PI/2+(L/39-.5)*2.5,at=Pe(L*1.7,12),[Q,J]=sa(q,.985),nt=Math.abs(Q-.1)<3.3;for(let z=0;z<(nt?1:2);z++)f.push(O(S(.27+at*.13,L+z*50),z?"#6b3f27":["#7a4a2e","#5e3722"][L%2],[Q*(1-z*.05),J+(nt?-.08:.02)+z*.1,ra(Q,J)-.3-z*.5],[L,L*1.3,0],[1.2,.7,1.1],.25))}let y=(L,q,at,Q,J,nt,z=.2)=>{let Ft=new vn([Pt(0,0,0),Pt(z*.3,-Q*.3,.04),Pt(-z*.25,-Q*.62,.02),Pt(z*.5,-Q,0)]),Y=new _i(Ft,12,J,5),ct=Y.attributes.position,_t=Pt(0,0,0);for(let R=0;R<=12;R++){Ft.getPointAt(R/12,_t);let V=1-.82*R/12;for(let Z=0;Z<=5;Z++){let ut=R*6+Z;ct.setXYZ(ut,_t.x+(ct.getX(ut)-_t.x)*V,_t.y+(ct.getY(ut)-_t.y)*V,_t.z+(ct.getZ(ut)-_t.z)*V)}}return O(Y,nt,[L,q,at],void 0,void 0,.3)};for(let L=0;L<15;L++){let q=-4.6+L*.66+Pe(L,2)*.3,at=.5+Pe(L,7)*.9,Q=sa(Math.PI/2+-q/Cl*1.1)[1];(L%2?g:f).push(y(q,Q+.02,ra(q,Q)+.05-(L%2?0:.5+Pe(L,4)*2),at,.035,L%3?"#a8653a":"#7f4a2b",(Pe(L,3)-.5)*.5))}let v=(()=>{let L=new Me;return L.setAttribute("position",new fe([-.045,.02,0,.045,.02,0,.085,-.07,.05,-.085,-.07,.05,.06,-.16,.075,-.06,-.16,.075,0,-.235,.07],3)),L.setIndex([0,3,1,1,3,2,3,5,2,2,5,4,5,6,4]),L.computeVertexNormals(),L})(),w=L=>{let q=[];for(let at=0;at<4;at++)q.push(O(Pn(.022,L*(.7+.3*(at%2)),4),at%2?"#9ccf4a":"#5f9e35",[(at-1.5)*.05,L*.35,0],[0,0,(1.5-at)*.32],void 0,.5));return Ae(q)},T=(L,q,at,Q,J,nt)=>{let z=q-L,rt=(L+q)/2;f.push(O(Jt(z,.4,J,.12),"#6b3d25",[rt,at-.24,Q],void 0,void 0,.35),O(Jt(z+.05,.1,J+.06,.05),"#7fb63c",[rt,at-.03,Q],void 0,void 0,.3),O(Jt(z-.1,.03,J-.1,.01),"#a6d552",[rt,at+.02,Q],void 0,void 0,0));for(let xt=0;xt<2;xt++)for(let Ft=0;Ft<z/.125;Ft++){let Y=Pe(Ft*1.7,nt+xt*9),ct=Pe(Ft*2.3,nt+4+xt),_t=L+.06+Ft*.125+(Y-.5)*.1;ct<.2||f.push(O(v,xt?Y>.5?"#9ed04c":"#7fb63c":"#4f8a30",[_t,at-.02-xt*.01,Q+J/2+.01+xt*.03],[(Y-.5)*.4,(ct-.5)*1.2,(Y-.5)*1.1],[.62+Y*.5,(xt?.4:.75)+ct*.75,1],.4))}for(let xt=0;xt<z/.34;xt++){let Ft=L+.2+xt*.34,Y=Pe(xt*3.1,nt);f.push(O(S(.07+Y*.1,xt+nt),p[xt%3],[Ft,at-.27-xt%2*.07,Q+J/2-.01],[xt,xt,0],[1.15,1,.6],.1)),xt%2&&f.push(y(Ft+.1,at-.42,Q+J/2-.1-Y*.5,.2+Y*.34,.022,"#8a5230",(Y-.5)*.3)),Y>.56&&f.push(w(.24+Y*.1).translate(Ft,at+.03,Q+J*(.32-Y*.5))),Y<.36&&f.push(O(Ce(.045,1),"#fff6da",[Ft,at+.12,Q+J*.36],void 0,[1,.6,1],0),O(Ce(.022,1),"#ffcb3f",[Ft,at+.15,Q+J*.36],void 0,void 0,0))}};Wn.forEach((L,q)=>T(L.l,L.r,L.y,9.25,1.4,q*7+3)),T(-3.35,3.45,Al,8.62,1.2,41),f.push(O(Jt(.82,.2,1.3,.06),"#53301e",[Xr,Wn[2].y-.42,9.25],void 0,void 0,.2)),await e();let C=(L,q,at,Q)=>{let J=at-q+.22;for(let nt of[-.13,.13])f.push(O(Jt(.045,J,.045,.015),"#e0b56b",[L+nt,q+J/2,Q],void 0,void 0,.15));for(let nt=0;nt<J/.16-.5;nt++)f.push(O(Jt(.26,.035,.035,.01),"#c9934a",[L,q+.1+nt*.16,Q+.01],void 0,void 0,0))};C(-3,Wn[2].y,Wn[0].y,10.02),C(3.35,Wn[3].y,Wn[1].y,10.02),C(-.62,Al,Wn[2].y,9.32),C(-2.35,Wn[0].y,.62,9.9);{let q=Al,at=8.3;for(let Q=0;Q<9;Q++){let J=Math.PI*(1-Q/8),nt=.52;f.push(O(S(.17,Q+60),p[Q%3],[2.2+Math.cos(J)*nt,q+.62+Math.sin(J)*nt*.95,at+.05],[Q,0,0],[1,1.15,.8],.1))}for(let Q of[-1,1])for(let J=0;J<3;J++)f.push(O(S(.17,J*3+Q+80),p[(J+1)%3],[2.2+Q*.52,q+.1+J*.22,at+.05],[J,Q,0],[1,1,.8],.1));for(let Q=0;Q<5;Q++)f.push(O(Jt(.17,1.02-Math.abs(Q-2)*.06,.06,.02),Q%2?"#b9763a":"#a5652e",[2.2-.34+Q*.17,q+.5-Math.abs(Q-2)*.03,at+.02],void 0,void 0,.2));for(let Q of[.24,.78])f.push(O(Jt(.84,.06,.03,.01),"#5b6478",[2.2,q+Q,at+.06],void 0,void 0,0));f.push(O(new cn(.065,.016,6,14),"#cfd6e6",[2.2+.22,q+.5,at+.09],void 0,void 0,0))}let A=(L,q,at,Q,J,nt)=>{let z=[[0,-1.42],[.022,-1.1],[.05,-.86],[.12,-.68],[.29,-.5],[.43,-.27],[.475,-.04],[.42,.16],[.28,.3],[.13,.36],[0,.37]].map(([ct,_t])=>new Gt(ct,_t)),rt=O(new Hs(new vn(z.map(ct=>Pt(ct.x,ct.y,0))).getPoints(26).map(ct=>new Gt(Math.max(0,ct.x),ct.y)),26),J,void 0,void 0,void 0,0),xt=rt.attributes.color,Ft=rt.attributes.position,Y=new ae(nt);for(let ct=0;ct<Ft.count;ct++){let _t=_e(-.35,.05,Ft.getY(ct)+Math.sin(Math.atan2(Ft.getX(ct),Ft.getZ(ct))*5)*.04);xt.setXYZ(ct,ee(Y.r,xt.getX(ct),_t),ee(Y.g,xt.getY(ct),_t),ee(Y.b,xt.getZ(ct),_t))}rt.scale(Q,Q,Q).translate(L,q,at);for(let ct=0;ct<xt.count;ct++){let _t=.5+.5*Math.max(0,rt.attributes.normal.getZ(ct))+.22*rt.attributes.normal.getX(ct),R=1+.1*Math.sin(Ft.getY(ct)*22);xt.setXYZ(ct,xt.getX(ct)*2.1*_t*R,xt.getY(ct)*1.75*_t*R,xt.getZ(ct)*1.35*_t*R)}f.push(rt);for(let ct=0;ct<6;ct++){let _t=ct/6*ia,R=Ce(.22,1);R.scale(1.25,.16,.6),R.translate(.3,0,0),f.push(O(R,ct%2?"#7fc046":"#5a9f3a",[L,q+.5*Q,at+.12],[0,_t,-.42],[Q*1.25,Q,Q*1.25],.3))}};A(-.75,-.3,10.2,.84,"#a03f97","#d98fbe"),A(.85,-.12,10.9,.98,"#f2dba0","#ffeec2"),A(3.1,-.3,10.3,.8,"#a03f97","#d98fbe"),A(-4.15,-.35,10.6,.56,"#f2dba0","#ffeec2");for(let[L,q,at]of Il)f.push(O(Jt(.022,.44,.022,.01),"#4a3426",[L,q+.36,at],void 0,void 0,0),O(Pn(.12,.08,6),"#5b4632",[L,q+.14,at],void 0,void 0,0),O(Jt(.17,.03,.17,.01),"#5b4632",[L,q-.13,at],void 0,void 0,0));o(zu(Ae(f)));{let L=o(Ae(g),new Je({vertexColors:!0}));L.receiveShadow=!0}await e();let M=[];for(let[L,q,at]of Il)M.push(O(Jt(.13,.2,.13,.03),"#ffd37a",[L,q,at],void 0,void 0,0));o(Ae(M),new xn({vertexColors:!0,toneMapped:!1}));let _=[[-1.35,Wn[0].y+.42],[4,Wn[1].y+.42],[-3.95,Wn[2].y+.42]].map(([L,q])=>{let at=o(zu(Ae([O(ve(.2,.2,.045,22),"#ffc83d",void 0,[Math.PI/2,0,0],void 0,0),O(new cn(.2,.03,7,24),"#ffe08a",void 0,void 0,void 0,0),O(Jt(.13,.13,.07,.02),"#fff1c0",void 0,[0,0,.785],void 0,0)]).translate(L,q,9.5),1.5).translate(-L,-q,-9.5));return at.position.set(L,q,9.5),at}),P=Ae([O(Ce(.27,2),"#75708a",[0,.33,0],void 0,[.95,1.12,.9],.25),O(Ce(.2,2),"#a9a3b8",[0,.28,.1],void 0,[.85,1,.85],.2),O(Ce(.19,2),"#75708a",[0,.62,.04],void 0,[1,.95,1.05],.1),O(Ce(.085,1),"#a9a3b8",[0,.57,.2],void 0,[1.1,.8,1.2],0),O(Ce(.05,1),"#ff9db0",[0,.6,.3],void 0,void 0,0),...[-1,1].flatMap(L=>[O(Ce(.03,1),"#241c2c",[L*.075,.66,.2],void 0,void 0,0),O(Ce(.068,1),"#ffa9b8",[L*.27,.33,.12],void 0,[1,.8,1.1],.1),O(Ce(.085,1),"#ffa9b8",[L*.12,.045,.08],void 0,[1,.6,1.5],.1)]),O(Ce(.205,2),"#ffd12e",[0,.7,.02],void 0,[1.02,.72,1.02],.25),O(ve(.25,.25,.03,18),"#f0b41c",[0,.68,.05],void 0,[1,1,1.1],0),O(ve(.055,.065,.05,10),"#fff7d0",[0,.77,.2],[1.35,0,0],void 0,0),O(S(.24,7),"#9b8f86",[0,.42,-.29],void 0,[1,1.25,.9],.3),O(ve(.05,.07,.07,8),"#7c7068",[0,.69,-.24],[-.4,0,0],void 0,0)]),F=new Je({vertexColors:!0}),G=[0,1,2].map(()=>{let L=new de(P,r);return s.add(L),L});{let L=P.attributes.color,q=P.attributes.normal;for(let at=0;at<L.count;at++){let Q=.72+.34*q.getY(at)+.3*q.getZ(at);L.setXYZ(at,L.getX(at)*Q*1.02,L.getY(at)*Q,L.getZ(at)*Q*.96)}}F.dispose();let K=new Be({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uT:t.time},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT;${t.NOISE}void main(){float e=smoothstep(0.,.35,v.x)*smoothstep(1.,.65,v.x),n=.6+.5*vn(vec2(v.x*5.+uT*.12,v.y*1.5));gl_FragColor=vec4(vec3(1.,.88,.52)*e*n*v.y*v.y*.42,1.);}`});for(let[L,q,at,Q]of[[Pl[0],1.15,4.4,9.9],[Pl[0]+.5,.5,3.6,10.2],[2,.7,3.4,10.4]]){let J=new En(q,at);J.translate(0,-at/2,0);let nt=J.attributes.position;for(let rt=0;rt<nt.count;rt++)nt.setX(rt,nt.getX(rt)*(1-nt.getY(rt)/at*.5)-nt.getY(rt)*.34);let z=o(J,K);z.position.set(L,.28,Q),z.renderOrder=6}let U=Il.map(([L,q,at])=>[L,q,at+.1,new ae("#ffb44a"),2.6,L,0]);for(let L=0;L<26;L++)U.push([-4.4+Pe(L,1)*8.8,-4.1+Pe(L,2)*3.8,9+Pe(L,3)*1.6,new ae(L%3?"#9fe8d8":"#ffe08a"),.16+Pe(L,4)*.16,L*2.7,.55]);n(U,s,{value:1});let N=(L,q,at,Q,J,nt=0,z=1)=>{L.position.set(q,at+J,9.35),L.rotation.set(0,Q,nt,"YXZ"),L.scale.set(z,z,z)},$=0;function et(L,q){if(s.visible=Math.cos(Math.atan2(q.x,q.z)-ys)>-.5,!s.visible)return 0;let at=(z,rt,xt,Ft,Y,ct)=>{let _t=(Ft-xt)*2,R=((L*Y+ct)%_t+_t)%_t,V=R<_t/2,Z=V?xt+R:Ft-(R-_t/2),ut=Math.abs(Math.sin(L*Y*9+ct))*.045;N(z,Z,rt+.02,V?1.25:-1.25,ut,Math.sin(L*Y*9+ct)*.07)};at(G[1],Wn[1].y,1.6,4.1,.5,1),at(G[2],Al,-2.9,-1.1,.42,3),G[2].position.z=8.75;let Q=L%9,J=-2.4,nt=Wn[2].y+.02;if($=0,Q<4){let z=Q/4;N(G[0],ee(J,Xr,z),nt,1.25,Math.abs(Math.sin(L*8))*.05,Math.sin(L*8)*.08)}else if(Q<4.35){let z=(Q-4)/.35;N(G[0],Xr,nt-.36*z*z,ee(1.25,.2,z),0),$=z}else if(Q<7.6){let z=Q-4.35,rt=Math.exp(-z*.5);N(G[0],Xr+Math.sin(L*17)*.025*rt,nt-.36+Math.abs(Math.sin(L*6))*.04,.2+Math.sin(L*5)*.3,0,Math.sin(L*17)*.09*rt),$=1}else{let z=_e(7.6,9,Q),rt=Math.sin(Math.PI*xe(z*1.6))*.5;N(G[0],ee(Xr,J,_e(.2,1,z)),nt-.36*(1-xe(z*3))+rt,ee(.2,-1.25,xe(z*3)),0,0)}return Q}return{hold:s,tick:et,at:(L,q,at,Q)=>Q.set(L*Math.cos(ys)+at*Math.sin(ys),q,-L*Math.sin(ys)+at*Math.cos(ys)),TH:ys,PIT:Xr,ledge:Wn[3].y,get fell(){return $}}}var qr=Math.PI*2,Qp=i=>{let e=i-1;return i<=0?0:i>=1?1:1+(1.9+1)*e*e*e+1.9*e*e};function tm(i,t,e){let{a:n,r:s}=t.loop,r=Pt(s*Math.sin(n),0,s*Math.cos(n)),o=1.36,a=.84,l=new Je({vertexColors:!0}),c=new ze;c.position.copy(r),c.rotation.y=n,i.add(c);let h=[],u=Ce(1,5),d=u.attributes.position,f=(U,N)=>{let $=(U/o)**2+(N/a)**2;return .5*Math.sqrt(Math.max(0,1-$))*(.86+.28*Pe(U*2.1+4,N*2.1+7))};for(let U=0;U<d.count;U++){let N=d.getX(U)*o,$=d.getZ(U)*a,et=d.getY(U);d.setXYZ(U,N,et>0?f(N,$):et*.5,$)}u.computeVertexNormals();{let U=O(u,"#f8dc9c",void 0,void 0,void 0,0),N=U.attributes.color,$=U.attributes.position,et=new ae("#c99a5c"),lt=new ae("#fbe3ab"),L=new ae;for(let q=0;q<N.count;q++)L.copy(et).lerp(lt,_e(.03,.2,$.getY(q)+(Pe($.getX(q)*6,$.getZ(q)*6)-.5)*.06)),N.setXYZ(q,L.r,L.g,L.b);h.push(U)}h.push(t.palmG().scale(.92,.92,.92).rotateY(2.5).translate(-.72,f(-.72,-.08)-.05,-.08));{let $=f(.74,-.12);h.push(O(ve(.018,.018,.86,6),"#fff",[.74,$+.4,-.12],[0,0,.1]));for(let et=0;et<10;et++)h.push(O(new Kn(.02,.42,.2,1,1,!0,et*qr/10,qr/10),et%2?"#ff9a2e":"#fff7ea",[.74-.04,$+.84,-.12],[0,0,.1],void 0,.1))}["#fff7ea","#ff8a2c"].forEach((U,N)=>{let $=Ce(.36,2);$.scale(.27,1,.07),h.push(O($,U,[1.02+N*.16,f(1.02,.1)+.27,.12-N*.07],[-.12,0,-.1-N*.08],void 0,.1))}),h.push(O(Ce(.1,2),"#ff6b57",[-.3,f(-.3,.5)+.08,.5],void 0,void 0,.15));let g=new de(Ae(h),l);g.castShadow=g.receiveShadow=!0,c.add(g);let x=120,m=[],p=[],S=[],y=Pt(0,0,0),v=Pt(0,0,0);for(let U=0;U<=x;U++){let N=U/x*qr+t.loop.start;t.loop.path(N,y),t.loop.path(N+.01,v),v.sub(y).normalize();for(let $ of[-1,1])m.push(y.x-v.z*.15*$,.15,y.z+v.x*.15*$),p.push(U/x,$*.5+.5);if(U<x){let $=U*2;S.push($,$+1,$+3,$,$+3,$+2)}}let w=new Me;w.setAttribute("position",new fe(m,3)),w.setAttribute("uv",new fe(p,2)),w.setIndex(S);let T={value:0},C={value:1},A=new de(w,new Be({transparent:!0,depthWrite:!1,side:2,uniforms:{uP:T,uA:C,uT:t.time,uL:t.lum},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uP,uA,uT,uL;${t.NOISE}void main(){if(v.x>uP)discard;float e=1.-abs(v.y-.5)*2.,n=vn(vec2(v.x*150.-uT*1.5,v.y*3.)),head=smoothstep(uP-.05,uP,v.x);float a=smoothstep(.0,.55,e+(n-.5)*.35);gl_FragColor=vec4(mix(vec3(1.,.72,.2),vec3(1.,.96,.8),smoothstep(.45,.95,e+head*.4))*mix(.55,1.,uL),a*uA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));A.frustumCulled=!1,A.renderOrder=3,i.add(A);let M=0,_=0,P=0,F=!1,G=Pt(0,0,0);function K(U,N){let $=t.loop,et=($.f-$.start)/qr,lt=Math.floor(et),L=et-lt,q=(lt%3+3)%3,at=q===0||q===2&&L>.9||t.sea.value<.5?0:1;if(F=at>0,_+=((at-M)*(at?46:30)-_*(at?7.5:10))*N,M+=_*N,c.position.y=ee(-1.02,.02,M),c.visible=M>.02,g.scale.set(ee(.8,1,M),ee(.7,1,M),ee(.8,1,M)),T.value=q===0?L:1,C.value=(q===0?1:q===1?xe(1-L*9):0)*t.sea.value,A.visible=C.value>.01,t.isle.value.set(r.x,r.z,xe(M),0),at!==P){P=at;for(let Q=0;Q<26;Q++){let J=Q/26*qr,nt=Math.cos(J)*o*.95,z=Math.sin(J)*a*.95;G.set(r.x+nt*Math.cos(n)+z*Math.sin(n),.1,r.z-nt*Math.sin(n)+z*Math.cos(n)),e.emit(G,Pt(Math.cos(J)*.7,1.1+Math.random()*.9,Math.sin(J)*.7),.07+Math.random()*.1,.7+Math.random()*.4,1)}}}return{at:r,tick:K,get k(){return M},get up(){return F},high:f(0,.12)}}function em(i,t){let e={value:0},n=J=>{let nt=new Je(J);return nt.onBeforeCompile=z=>{z.uniforms.uOwn=e,z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
uniform float uOwn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.9,.72)*uOwn;`)},nt},s=n({vertexColors:!0}),r=J=>.6*(1-J)*(1-J)*J+1.5*(1-J)*J*J+.84*J*J*J,o=J=>.72*(1-J)*(1-J)*J+.6*(1-J)*J*J+.08*J*J*J,a=J=>{let nt=new Gn;return nt.moveTo(0,0),nt.bezierCurveTo(.2,.24,.5,.2,.84,.08),nt.lineTo(.84,.02),nt.lineTo(0,-.04),O(new jn(nt,{depth:1.05,bevelEnabled:!1,curveSegments:14}),"#fff8ea",[0,.06,-.525],void 0,[J,1,1],.14)},l=a(1);l.rotateY(Math.PI);let c=new de(Ae([a(1),l,O(Jt(1.84,.06,1.2,.02),"#d2452f",[0,.03,0])]),s);c.castShadow=c.receiveShadow=!0;let h=(J,nt,z,rt,xt,Ft)=>{let Y=[],ct=[],_t=[];for(let Z=0;Z<=12;Z++){let ut=Z/12,mt=ee(J,nt,ut);for(let Tt of[0,1])Y.push(xt*r(mt),o(mt)+.068,ee(rt,z,Tt)),ct.push(Ft||xt<0?1-ut:ut,Tt);if(Z<12){let Tt=Z*2;_t.push(Tt,Tt+2,Tt+3,Tt,Tt+3,Tt+1)}}let V=new Me;return V.setAttribute("position",new fe(Y,3)),V.setAttribute("uv",new fe(ct,2)),V.setIndex(_t),V.computeVertexNormals(),V},u=5,d=()=>(u=u*16807%2147483647)/2147483647,f=(J,nt,z,rt)=>{let xt=[],Ft=[],Y=[],ct=z,_t=[];for(let V of J){let Z=.13,ut=.8+d()*.12;for(;Z<ut;){let mt=.07+d()*.13,Tt=Math.min(.93,Z+mt),bt=xt.length/3;for(let Lt of[Z,(Z+Tt)/2,Tt])for(let ne of[-.027,.027])xt.push(nt*r(Lt),o(Lt)+.071,V+ne),Ft.push(ct);let ft=nt>0;for(let Lt of[0,2])ft?Y.push(bt+Lt,bt+Lt+1,bt+Lt+3,bt+Lt,bt+Lt+3,bt+Lt+2):Y.push(bt+Lt,bt+Lt+3,bt+Lt+1,bt+Lt,bt+Lt+2,bt+Lt+3);_t.push([nt*r((Z+Tt)/2),o((Z+Tt)/2),V]),Z=Tt+.035,ct++}}let R=new Me;return R.setAttribute("position",new fe(xt,3)),R.setAttribute("aW",new fe(Ft,1)),R.setIndex(Y),{g:R,n:ct-z,at:_t}},g={value:-1},x=new Be({side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uW:g,uL:t.lum},vertexShader:"attribute float aW;uniform float uW;varying float k,r;void main(){k=1.-smoothstep(.0,.9,abs(aW-uW));r=step(aW,uW)*step(0.,uW);gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,.012*k,0.),1.);}",fragmentShader:`varying float k,r;uniform float uL;void main(){vec3 c=mix(vec3(.36,.27,.22),vec3(.17,.10,.075),r)*mix(.75,1.,uL);gl_FragColor=vec4(mix(c,vec3(1.,.47,.03),k),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),m=[-.4,-.26,-.12,.02,.16,.3,.42];u=5;let p=f(m,1,0);u=5;let S=f(m,1,0),y=f([.2,.32,.43],-1,900),v=new ae("#e9d8b8"),w=[0,1].map(()=>n({color:v,side:2})),T=new ze,C=new ze;{let J=new Gn;J.moveTo(0,0),J.bezierCurveTo(.2,.24,.5,.2,.84,.08),J.lineTo(.84,.072),J.bezierCurveTo(.5,.192,.2,.232,0,-.008);let nt=new de(O(new jn(J,{depth:1.02,bevelEnabled:!1,curveSegments:14}),"#fffdf4",[0,.003,-.51],void 0,void 0,0),s);nt.castShadow=!0,C.add(nt),C.position.y=.064}let A=[-.44,.1],M=[.12,.95],_=new de(h(M[0],M[1],A[0],A[1],-1),w[0]),P=new de(h(M[0],M[1],A[0],A[1],1,!0),w[1]),F=new de(S.g,x),G=new de(p.g,x),K=new de(y.g,x);{let J=y.g.clone(),nt=J.attributes.position;for(let rt=0;rt<nt.count;rt++)nt.setX(rt,-nt.getX(rt));let z=new de(J,x);z.position.y=-.066,P.position.y=-.064,C.add(z),z.name="rear",P.add(z),z.position.y=-.002}F.position.y=-.062,C.add(F,P);let U=Pt(2.62,0,3.3),N=be(U.x,U.z)+.13;T.position.set(U.x,N,U.z),T.rotation.set(.24,.12,0),T.add(c,_,G,K,C),i.add(T),t.book=T;let $=[],et=0,lt=0,L=1.05,q=p.n/2.7,at=()=>{[et,et+1].forEach((J,nt)=>{let z=w[nt];$.length&&(z.map=$[J%$.length],z.color.set("#ffffff"),z.needsUpdate=!0)})};function Q(J,nt){lt+=nt,lt>q+.7+L&&(lt=0,et++,at()),e.value=t.night.value*.3+.03;let z=lt<q?Math.floor(lt*2.7):-1;g.value+=(z<0?-9-g.value:z-g.value)*Math.min(1,nt*(z<0?30:16));let rt=xe((lt-q-.7)/L),xt=Math.PI*rt*rt*(3-2*rt),Ft=Math.cos(xt);C.rotation.z=xt,C.scale.y=Math.abs(Ft)<.02?.02:Ft,F.visible=xt<1.5,P.visible=xt>1.6,C.visible=rt>0}return{tick:Q,at:U,pages(J){$=J,at()},turn(){lt<q+.7&&(lt=q+.7)},get word(){return lt<q?p.at[Math.min(p.n-1,Math.floor(lt*2.7))]:null}}}function nm(i,t,e){let o=be(5.45,2.5)-.04,a=Pt(Math.cos(.3),0,-Math.sin(.3)),l=Pt(Math.sin(.3),0,Math.cos(.3)),c=new Je({vertexColors:!0});c.onBeforeCompile=Y=>{Y.uniforms.uN=t.night,Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*uN*.34;`)};let h=(Y,ct,_t=.26)=>{let R=Ce(Y,3),V=R.attributes.position,Z=Pt(0,0,0);for(let ut=0;ut<V.count;ut++)Z.fromBufferAttribute(V,ut),Z.multiplyScalar(1+(Pe(Z.x/Y*2.4+ct,Z.y/Y*2.4+Z.z/Y*1.8+ct*2)-.5)*_t),V.setXYZ(ut,Z.x,Z.y,Z.z);return R},u=[[0,2.02,0,.86],[.66,2.1,.12,.56],[-.66,2.04,.1,.58],[.22,2.6,-.05,.56],[-.32,2.5,.05,.52],[.05,1.74,.42,.5]],d=["#4ea63f","#68ba47","#58ae43","#86cb52","#76c24b","#5bb145"],f=new vn([Pt(0,0,0),Pt(.05,.55,0),Pt(-.03,1.1,0),Pt(0,1.6,0)]),g=new _i(f,8,.15,9),x=g.attributes.position;for(let Y=0;Y<x.count;Y++){let ct=1.35-.5*xe(x.getY(Y)/1.3)+.5*Math.max(0,.2-x.getY(Y))*3;x.setX(Y,x.getX(Y)*ct),x.setZ(Y,x.getZ(Y)*ct)}g.computeVertexNormals();let m=new ze;m.position.set(5.45,o,2.5),m.rotation.y=.3,i.add(m);let p=(Y,ct)=>{let _t=new de(Y,c);return _t.castShadow=_t.receiveShadow=!0,ct.add(_t),_t};p(Ae([O(g,"#7f5236",void 0,void 0,void 0,.3),O(ve(.05,.07,.6,7),"#7f5236",[.26,1.35,.04],[0,0,-.75]),O(ve(.05,.07,.55,7),"#7f5236",[-.26,1.32,.02],[0,0,.75])]),m);let S=()=>{let Y=[],ct=new ae("#3f8f3a"),_t=new ae("#9ad95c"),R=new ae,V=Pt(0,0,0),Z=Pt(0,1,0),ut=new Cn,mt=new ln,Tt=t.lite?190:300;for(let bt=0;bt<Tt;bt++){let ft=1-2*(bt+.5)/Tt,Lt=bt*2.39996,ne=Math.sqrt(1-ft*ft);if(V.set(Math.cos(Lt)*ne,ft,Math.sin(Lt)*ne),ft<-.72)continue;let I=Pt(0,2.12,.04),b=0;for(let[dt,Dt,vt,te]of u){let Vt=Pt(dt,Dt,vt).sub(I),se=Vt.dot(V),$t=se*se-Vt.lengthSq()+te*te;$t>0&&(b=Math.max(b,se+Math.sqrt($t)))}I.addScaledVector(V,b-.05);let X=Ce(.1+Pe(bt*1.7,3)*.075,1);X.scale(1.1,.72,1),mt.setFromQuaternion(ut.setFromUnitVectors(Z,V)),Y.push(O(X,"#"+R.copy(ct).lerp(_t,xe(.12+.62*(ft*.5+.5)+(Pe(bt*2.3,8)-.5)*.5)).getHexString(),[I.x,I.y-1.35,I.z],[mt.x,mt.y,mt.z],void 0,.3))}return Y},y=new ze;y.position.y=1.35,m.add(y),p(Ae(u.map(([Y,ct,_t,R],V)=>O(h(R,V*3+2),d[V],[Y,ct-1.35,_t],void 0,void 0,.5)).concat(S())),y);let v=Ae([O(h(.118,9,.1),"#e5342b",void 0,void 0,[1.05,.95,1.05],.3),O(ve(.008,.012,.08,5),"#5a3a22",[0,.12,0],[0,0,.2],void 0,0),O(Ce(.05,1),"#6fbf45",[.05,.14,0],[0,0,.5],[1,.25,.6],0)]),w=new vi(v,c,10);w.castShadow=!0,w.frustumCulled=!1,i.add(w);let T=[[-.42,2.5],[.06,2.68],[.5,2.46],[-.92,2.08],[-.3,2.08],[.28,2.12],[.92,2.14],[-.56,1.66],[.02,1.6],[.55,1.72]],C=T.map(([Y,ct])=>{let _t=0;for(let[R,V,Z,ut]of u){let mt=(Y-R)**2+(ct-V)**2;mt<ut*ut&&(_t=Math.max(_t,Z+Math.sqrt(ut*ut-mt)))}return Pt(5.45,o+ct,2.5).addScaledVector(a,Y).addScaledVector(l,_t+.01)}),A=Pt(5.45,0,2.5).addScaledVector(a,.28).addScaledVector(l,1.5);A.y=be(A.x,A.z);{let Y=["#c48640","#a5672b","#d69c50"],ct=[];for(let R=0;R<6;R++){let V=.27+R*.024;ct.push(O(ve(V+.034,V+.012,.068,24),Y[R%3],[0,.05+R*.062,0],void 0,void 0,.35))}ct.push(O(new cn(.425,.036,8,30),"#e8bd7c",[0,.4,0],[Math.PI/2,0,0],void 0,.1),O(ve(.39,.39,.02,24),"#4a2c12",[0,.3,0],void 0,void 0,0),O(new cn(.42,.028,7,26,Math.PI),"#b57a3a",[0,.4,0],[0,.6,0],void 0,.2));let _t=new de(Ae(ct),c);_t.castShadow=_t.receiveShadow=!0,_t.position.copy(A),_t.position.y-=.02,i.add(_t)}let M=Array.from({length:10},(Y,ct)=>{let _t=ct<6?0:1,R=(_t?(ct-6)/4:ct/6)*qr+_t*.5,V=_t?.15:.25;return Pt(A.x+Math.cos(R)*V,A.y+.38+_t*.15,A.z+Math.sin(R)*V)}),_=document.createElement("canvas");_.width=640,_.height=256;let P=new Os(_);P.colorSpace=en;let F=()=>{let Y=_.getContext("2d");Y.clearRect(0,0,640,256),Y.font="800 104px Onest, system-ui, sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.lineJoin="round";for(let ct=0;ct<10;ct++){let _t=64+ct%5*128,R=64+(ct>4)*128;Y.lineWidth=20,Y.strokeStyle="#3a1608",Y.strokeText(ct+1,_t,R+4),Y.fillStyle="#ffd34d",Y.fillText(ct+1,_t,R+4)}P.needsUpdate=!0};F(),document.fonts?.load("800 104px Onest").then(F).catch(()=>0);let G=Array.from({length:10},(Y,ct)=>{let _t=new En(.62,.62),R=_t.attributes.uv;for(let Z=0;Z<4;Z++)R.setXY(Z,(ct%5+R.getX(Z))/5,(1-(ct>4)+R.getY(Z))/2);let V=new de(_t,new xn({map:P,transparent:!0,depthTest:!1,toneMapped:!1}));return V.renderOrder=12,V.visible=!1,i.add(V),{m:V,t:9,at:Pt(0,0,0)}}),K=C.map(()=>({s:"tree",t:9,slot:0})),U=new ye,N=new Cn,$=new ln,et=Pt(1,1,1),lt=Pt(0,0,0),L=Pt(0,0,0),q=0,at=0,Q=0,J=0,nt=0,z=[8,4,1,6,3,9,5,0,7,2];function rt(Y,ct=!0){if(Y===void 0&&(Y=z.find(V=>K[V].s==="tree")),Y===void 0||K[Y].s!=="tree")return!1;let _t=K[Y];_t.s="fall",_t.t=0,_t.slot=q++;let R=G[_t.slot];return R.t=0,R.at.copy(C[Y]).addScaledVector(l,.5),J=Math.max(J,ct?.7:1),ct&&(Q=-1.2),!0}function xt(Y,ct,_t,R){J=Math.max(0,J-ct*1.7),y.rotation.set(Math.sin(Y*23)*.035*J,0,Math.sin(Y*19)*.06*J+Math.sin(Y*1.1)*.008),R&&(Q+=ct),q===10&&at===10&&(nt+=ct,nt>3.6&&(nt=0,q=at=0,Q=-.8,K.forEach((V,Z)=>{V.s="grow",V.t=-Z*.09}))),K.forEach((V,Z)=>{V.t+=ct;let ut=1,mt=C[Z];if($.set(0,Z,0),V.s==="tree")lt.copy(mt),lt.x+=Math.sin(Y*19+Z)*.03*J,lt.y+=Math.sin(Y*23+Z*2)*.02*J;else if(V.s==="fall"){let Tt=xe(V.t/.72),bt=M[V.slot];L.lerpVectors(mt,bt,Tt),lt.set(L.x,ee(mt.y,bt.y,Tt*Tt)+Math.sin(Math.PI*Tt)*.28,L.z),$.set(Tt*5,Z,Tt*3),V.t<.1&&(ut=1+Math.sin(V.t*31)*.25),Tt>=1&&(V.s="in",V.t=0,at++)}else if(V.s==="in"){let Tt=Math.exp(-V.t*5)*Math.abs(Math.sin(V.t*13))*.16;lt.copy(M[V.slot]),lt.y+=Tt,q===10&&at===10&&(lt.y+=Math.abs(Math.sin(nt*7-V.slot*.5))*.14*Math.exp(-nt*.9))}else{let Tt=xe(V.t/.5);V.t<0?(lt.copy(M[Z]),ut=xe(1+(V.t+Z*.09)*-8)):(lt.copy(mt),ut=Qp(Tt),Tt>=1&&(V.s="tree"))}et.setScalar(Math.max(.001,ut)),w.setMatrixAt(Z,U.compose(lt,N.setFromEuler($),et))}),w.instanceMatrix.needsUpdate=!0;for(let V of G){V.t+=ct;let Z=V.t<1.15;V.m.visible=Z,Z&&(V.m.position.copy(V.at),V.m.position.y+=.15+V.t*.5,V.m.quaternion.copy(_t.quaternion),V.m.scale.setScalar(Qp(xe(V.t/.22))*(1-_e(.85,1.15,V.t))))}}function Ft(Y,ct,_t,R,V){let Z,ut=1e9;return C.forEach((mt,Tt)=>{if(K[Tt].s!=="tree")return;L.copy(mt).project(V);let bt=Math.hypot((L.x*.5+.5)*_t-Y,(.5-L.y*.5)*R-ct);bt<ut&&(ut=bt,Z=Tt)}),[Z,ut]}return{tick:xt,drop:rt,near:Ft,home:C,basket:A,feet:Pt(5.45,0,2.5).addScaledVector(a,-.62).addScaledVector(l,.34),AZ:.3,get count(){return q},get said(){return Math.min(...G.map(Y=>Y.t))},get full(){return nt},get quiet(){return Q},set quiet(Y){Q=Y},get shake(){return J}}}var Yr=Math.tan(30*Math.PI/360),im=i=>{let t=document.querySelector(".pill-nav");return t?Math.min(.3,Math.max(0,(t.getBoundingClientRect().bottom+6)/i)):0},sm=(i,t,e)=>Math.max(15.6/(Yr*i/t),13.1/(Yr*(1-e))),rm=(i,t)=>[i?.5:.57,.5+t/2];var ju=(i,t=document)=>t.querySelector(i),Bl=document.documentElement,ca=ju("#isle"),Fi=ju("canvas",ca),Zu=new URLSearchParams(location.search),Ll=Zu.has("lab"),nn=i=>new ae().setStyle(i,Vn),re=i=>new ae(i),jr=Math.PI*2,la={morning:{top:nn("#0d4fa8"),mid:nn("#2f90de"),bot:nn("#bfe9f7"),sun:re("#fff0cc"),hs:re("#d4edff"),hg:re("#93a07a"),w1:re("#45d6cc"),w2:re("#0f78c0"),foam:re("#ffffff"),skyC:re("#a9defa"),cloud:re("#ffffff"),cloudE:re("#c6dbee"),pane:re("#79b7e0"),n:{sunI:3.3,hi:1.6,night:0,ex:1.02,lum:1,az:-.75,el:.92,ce:.42,self:.04}},noon:{top:nn("#0a5bb8"),mid:nn("#25a0e8"),bot:nn("#bff2f6"),sun:re("#fff8e4"),hs:re("#d9f1ff"),hg:re("#9aa67f"),w1:re("#4fe3d4"),w2:re("#0a7fd0"),foam:re("#ffffff"),skyC:re("#a4e2ff"),cloud:re("#ffffff"),cloudE:re("#c8dff2"),pane:re("#79b7e0"),n:{sunI:3.55,hi:1.7,night:0,ex:1.03,lum:1,az:.1,el:1.02,ce:.44,self:.05}},sunrise:{top:nn("#3b3f9c"),mid:nn("#e58aa0"),bot:nn("#ffd9a8"),sun:re("#ffc58a"),hs:re("#f3c6dc"),hg:re("#9a8a86"),w1:re("#8fdccf"),w2:re("#4b78c4"),foam:re("#fff4e6"),skyC:re("#ffb79c"),cloud:re("#fffaf2"),cloudE:re("#d8c3cf"),pane:re("#ffd98a"),n:{sunI:4.6,hi:1.5,night:.16,ex:1.03,lum:.92,az:1.5,el:.42,ce:.34,self:.26}},sunset:{top:nn("#3f3590"),mid:nn("#f0815c"),bot:nn("#ffd592"),sun:re("#ffb467"),hs:re("#ffc4ad"),hg:re("#a8707a"),w1:re("#7fd6c4"),w2:re("#3f6fc0"),foam:re("#fff0dc"),skyC:re("#ff9f78"),cloud:re("#fff4e6"),cloudE:re("#d3b3bd"),pane:re("#ffcf70"),n:{sunI:5.2,hi:1.45,night:.3,ex:1.04,lum:.88,az:-2.3,el:.4,ce:.34,self:.34}},dusk:{top:nn("#141a55"),mid:nn("#4b3f9a"),bot:nn("#c77fa6"),sun:re("#c9a8ff"),hs:re("#a59af0"),hg:re("#5c4b78"),w1:re("#5fb0cc"),w2:re("#28509c"),foam:re("#e0dcff"),skyC:re("#9a7fd6"),cloud:re("#c4bbe0"),cloudE:re("#8379ab"),pane:re("#ffc964"),n:{sunI:1.7,hi:1.15,night:.8,ex:1.1,lum:.66,az:-2.6,el:.5,ce:.24,self:.16}},spell:{top:nn("#060a2c"),mid:nn("#1b2368"),bot:nn("#4a4a9e"),sun:re("#9db6ff"),hs:re("#5f86e8"),hg:re("#2a3f78"),w1:re("#3f93c4"),w2:re("#14357c"),foam:re("#cfe0ff"),skyC:re("#4660c8"),cloud:re("#8d95c2"),cloudE:re("#4d5588"),pane:re("#ffc964"),n:{sunI:1.2,hi:.8,night:1,ex:1.1,lum:.52,az:2.45,el:.8,ce:.2,self:.1}},night:{top:nn("#060a2c"),mid:nn("#1b2368"),bot:nn("#4a4a9e"),sun:re("#c2ceff"),hs:re("#8791e6"),hg:re("#4a4480"),w1:re("#3f93c4"),w2:re("#14357c"),foam:re("#cfe0ff"),skyC:re("#5a70d0"),cloud:re("#8d95c2"),cloudE:re("#4d5588"),pane:re("#ffc964"),n:{sunI:1.15,hi:.92,night:1,ex:1.12,lum:.55,az:2.45,el:.8,ce:.2,self:.1}}},mm=()=>{let i={};for(let t in la.morning)i[t]=t==="n"?{...la.morning.n}:la.morning[t].clone();return i},Ln=mm();function gm(i,t,e,n){let s=Math.abs(t.n.az-e.n.az)>1.6,r=n<.5?t.n.az:e.n.az;for(let o in t)if(o==="n")for(let a in t.n)i.n[a]=ee(t.n[a],e.n[a],n);else i[o].copy(t[o]).lerp(e[o],n);s&&(i.n.az=r,i.n.sunI*=Math.min(1,Math.abs(2*n-1)*1.6))}var Qr={top:{day:"morning",air:.12,cam:[1.14,1.04,.16,0,-1.4,0],free:1},isle:{day:"noon",air:.16,cam:[.62,1.1,.7,1.5,0,1],free:.5},dash:{day:"morning",air:.2,cam:[.3,1.2,-.42,-5.6,2.25,-1],free:.25},surf:{day:"noon",air:.2,cam:[.31,1.2,.2,2.95,.75,11],free:.2,follow:.3},cannon:{day:"spell",air:.2,cam:[.33,1.37,.35,2.7,5.9,-9],free:.2,gal:1,moon:[.86,.7,.87,.6]},trains:{day:"sunrise",air:.2,cam:[.2,1.24,-.34,0,0,0],free:0,ride:1},digger:{day:"noon",air:.2,cam:[.36,1.45,-1.32,-9.9,-1.7,1.5],free:.15},books:{day:"dusk",air:.2,cam:[.27,1.08,.117,3.1,1.3,2.6],free:.2},about:{day:"night",air:.1,cam:[1,1.06,1.117,0,-1.4,0],free:1,gal:.35}},Es=window.meora,da=Es.stops,q_=da.indexOf("games"),nr=i=>xm||(i===q_?Qr[Es.place]?Es.place:"isle":da[i]),xm=null,Qu=!1,Zl=()=>{Qu=!0,Bl.classList.remove("live"),dispatchEvent(new Event("isle:flat"))},sn;try{sn=new ml({canvas:Fi,antialias:!0,powerPreference:"high-performance"})}catch(i){throw Zl(),i}sn.shadowMap.enabled=!0;sn.shadowMap.type=gc;sn.shadowMap.autoUpdate=!1;sn.toneMapping=wc;sn.autoClear=!1;Fi.addEventListener("webglcontextlost",Zl);Fi.addEventListener("webglcontextrestored",()=>{Qu=!1,Bl.classList.remove("flat"),Bl.classList.add("live"),requestAnimationFrame(Yl)});var $l=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<600,Y_=$l?1e6:32e5,tf=[{k:1,sh:$l?3:2},{k:.8,sh:4},{k:.64,sh:6},{k:.5,sh:12}],bs=0,Dl=1,_n=new Sr,Ye=new gn(30,1,1.5,260);_n.add(Ye);var ui=new Go("#fff",3),Fl=new zo("#fff","#8a6",1.5);ui.castShadow=!0;ui.shadow.mapSize.setScalar($l?1536:2048);Object.assign(ui.shadow.camera,{left:-15.5,right:15.5,top:15.5,bottom:-15.5,near:8,far:75});ui.shadow.bias=-5e-4;ui.shadow.normalBias=.035;ui.shadow.radius=3;_n.add(ui,ui.target,Fl);_n.fog=new Eo("#fff",1,100);var he={lite:$l,time:{value:0},night:{value:0},self:{value:0},lum:{value:1},w1:{value:Ln.w1},w2:{value:Ln.w2},foam:{value:Ln.foam},sea:{value:1},isle:{value:new Re},skyC:{value:Ln.skyC},surf:{value:new Gt},surfD:{value:new Gt(1,0)},beam:{value:0}},Un=1,yn=1,$r=!1,Ol=0,ef=50,rn=0,Di=0,ua=0,fa=0,Kr=9,Jr=0,vm=0,_m=0,pa=()=>({z:1,ph:1,th:0,t:Pt(0,0,0),air:0,gal:0,follow:0,moon:new Re,L:mm(),on:Object.fromEntries(Object.keys(Qr).map(i=>[i,0]))}),Hu=pa(),om=pa(),Zr=pa(),Nn={...pa(),L:Ln},Ne={from:pa(),u:1,dur:1,hold:null,id:"top"},Ii=Nn.on,Ve={th:0,ph:1,z:1,t:Pt(0,0,0)},Z_=Pt(2.2,2.7,.4),Qi,Bn,zl,to,Ss,eo;function $u(){Un=ca.clientWidth,yn=ca.clientHeight,$r=getComputedStyle(ca).getPropertyValue("--tall").trim()==="1",Ye.aspect=Un/yn,Ol=im(yn),ef=sm(Un,yn,Ol),Dl=Math.max(.75,Math.min(devicePixelRatio||1,2,Math.sqrt(Y_/(Un*yn)))*tf[bs].k),sn.setPixelRatio(Dl),sn.setSize(Un,yn,!1),he.px&&(he.px.value=yn*Dl/(2*Yr)),hi&&(hi.uAsp.value=Un/yn),Qi&&Qi.size($r),Es.measure()}var am=i=>i*i*i*(i*(i*6-15)+10),$_=i=>{let t=1-(1-i)**1.7;return t*t*(3-2*t)},Vu=.5,nf=(i,t)=>i+Math.round((t-i)/jr)*jr,Pi=Pt(0,0,0);function cm(i,t){let e=Qr[t],n=e.cam,s=e.moon;i.z=n[0],i.ph=n[1],i.th=n[2],i.t.set(n[3],n[4],n[5]),i.air=e.air,i.gal=e.gal||0,i.follow=e.follow||0,gm(i.L,la[e.day],la[e.day],0);for(let r in i.on)i.on[r]=r===t?1:0;s?i.moon.set(s[$r?2:0],s[$r?3:1],$r?.042:.047,1):i.moon.w=0,e.ride&&he.trainMid&&(Pi.copy(he.trainMid),Vu=nf(Math.atan2(Pi.x,Pi.z),Vu),i.th=Vu+n[2],i.t.set(Pi.x*.94+n[3],Pi.y+.55+n[4],Pi.z*.94+n[5]))}function Ku(i,t,e,n){let s=nf(e.th,t.th),r=t.t.distanceTo(e.t),o=Math.sin(Math.PI*n)*Math.min(1,.2+r*.14+Math.abs(s-t.th));i.z=Math.exp(ee(Math.log(t.z),Math.log(e.z),n))*(1+o*Math.min(.95,.05*r+.3*Math.abs(s-t.th))),i.ph=ee(t.ph,e.ph,n)-o*.12,i.th=ee(t.th,s,n),i.t.lerpVectors(t.t,e.t,n),i.air=ee(t.air,e.air,n)*(1-o*.35),i.gal=ee(t.gal,e.gal,n),i.follow=ee(t.follow,e.follow,n);for(let c in i.on)i.on[c]=ee(t.on[c],e.on[c],n);let a=t.moon.w*(1-n)>e.moon.w*n?t:e,l=a===t?1-n:n;i.moon.copy(a.moon),i.moon.x+=((a===t?t.th:s)-i.th)*.3,i.moon.w*=_e(.7,1,l),gm(i.L,t.L,e.L,n)}function Ju(i,t){Ku(i,t,t,0)}function ha(i){let t=Math.min(Math.floor(i),da.length-2),e=am(i-t);if(cm(Hu,nr(t)),e>0?(cm(om,nr(t+1)),Ku(Zr,Hu,om,e)):Ju(Zr,Hu),Ne.u<1?Ku(Nn,Ne.from,Zr,$_(Ne.u)):Ju(Nn,Zr),Ve.z=Nn.z,Ve.ph=xe(Nn.ph+fa,.4,1.62),Ve.th=Nn.th+Di,Ve.t.copy(Nn.t),vm=Nn.air,_m=Nn.gal,Nn.follow>0&&he.surfPos&&(Ve.t.x+=(he.surfPos.x-2.9)*.3*Nn.follow,Ve.t.z+=(he.surfPos.z-11.6)*.1*Nn.follow),Jr<1){let a=am(Jr);Ve.z*=ee(1.16,1,a),Ve.th+=ee(-.7,0,a),Ve.ph-=ee(.14,0,a)}let n=ef*Ve.z,s=Math.sin(Ve.ph);Ye.position.set(Ve.t.x+n*s*Math.sin(Ve.th),Ve.t.y+n*Math.cos(Ve.ph),Ve.t.z+n*s*Math.cos(Ve.th)),Ye.lookAt(Ve.t);let[r,o]=rm($r,Ol);_n.fog.color.copy(Ln.skyC),_n.fog.near=n-6,_n.fog.far=n+84,Ye.setViewOffset(Un,yn,(.5-r)*Un,(.5-o)*yn,Un,yn),Ye.updateMatrixWorld()}var ym=()=>Ne.u<.4?Ne.id:nr(Math.round(rn)),lm=i=>(Pi.copy(i).project(Ye),Math.abs(Pi.x)>1.2||Math.abs(Pi.y)>1.2||Pi.z>1);function Mm(){if(lm(he.trainMid)){for(let i of K_)if(lm(he.train.where(i))){he.train.to(i);return}}}var K_=[-.95,1.5,.5];function sf(i){Ne.id=ym(),Ju(Ne.from,Nn),Ne.from.th=Ve.th,Ne.from.ph=Ve.ph,Ne.from.t.copy(Ve.t),Ne.from.follow=0,Di=ua=fa=0,i!==void 0&&(Ne.hold=i,rn=i),Ne.u=0,nr(Math.round(rn))==="trains"&&Mm(),ha(rn);let t=Math.abs(nf(Zr.th,Ne.from.th)-Ne.from.th);Ne.dur=xe(1.05+.42*t+.03*Ne.from.t.distanceTo(Zr.t),1.15,2.6)}var hi,kl,bm=new Ns,hm=Pt(0,0,0),Gu=Pt(0,0,0);function J_(){hi={uT:he.time,uN:he.night,a:{value:Ln.top},b:{value:Ln.mid},c:{value:Ln.bot},uAsp:{value:Un/yn},uAir:{value:0},uI:{value:new Re(.5,.5,.5,.3)},uS:{value:new Re},uTh:{value:new Gt},uSet:{value:0},uGal:{value:0},uM:{value:new Re(.8,.8,.05,0)}},kl=new Sr,kl.add(new de(new En(2,2),new Be({depthTest:!1,depthWrite:!1,uniforms:hi,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v;uniform float uT,uN,uAsp,uAir,uSet,uGal;uniform vec3 a,b,c;uniform vec4 uS,uI,uM;uniform vec2 uTh;${he.NOISE}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s;}
void main(){vec3 ob=vec3(10.,10.,13.)/255.;vec2 p=vec2(v.x*uAsp,v.y),o=vec2(uI.x*uAsp,uI.y);float y=v.y;
vec2 q=p-o,ab=uI.zw,g0=q/ab,g1=g0/ab;float k0=length(g0),e=k0<1.?0.:k0*(k0-1.)/length(g1);   // как далеко точка от кромки острова, в высотах кадра
float up=smoothstep(-.9,.25,q.y/ab.y),m=(.5*exp(-e/(uAir*.3))+.5*exp(-e/(uAir*1.35)))*mix(.34,1.,up);   // яркая кромка и широкий слабый воздух
vec3 s=mix(a,b,smoothstep(.16,.6,m));s=mix(s,c,smoothstep(.62,1.02,m)*.9);
vec3 k=mix(ob,s,smoothstep(.02,.62,m));
vec2 mp=vec2(uM.x*uAsp,uM.y);float md=length(p-mp),disc=uM.w*smoothstep(uM.z,uM.z*.955,md);
if(uGal>.01){vec2 g=p+vec2(uTh.x*.3,-uTh.y*.25);float f=fb(g*2.3+4.),f2=fb(g*3.9+f*1.7+11.),r=dot(g-vec2(.62*uAsp+.1,.62),vec2(.83,-.56)),bd=exp(-r*r*9.);float w=bd*smoothstep(.34,.78,f)*(.35+1.1*f2);
k+=uGal*(mix(vec3(.20,.13,.62),vec3(.93,.30,.78),smoothstep(.42,.74,f2))*w*.8+vec3(.09,.07,.30)*exp(-r*r*2.2)*f);}
float dark=(1.-smoothstep(.1,.62,max(k.r,max(k.g,k.b))))*(1.-disc);
if(dark>.01){vec2 g=p*24.+vec2(uTh.x*7.,-uTh.y*6.);vec2 i=floor(g),f=fract(g)-.5;float h=h21(i);vec2 e=vec2(h21(i*1.37+17.3),h21(i.yx*1.91+41.7))-.5;float hb=h21(i.yx*2.13+5.1);
float st=smoothstep(.03+.07*hb*hb*hb,0.,length(f-e*.85))*step(.66,h);k+=dark*st*(.5+.4*sin(uT*(.6+h*2.)+h*40.))*vec3(.85,.9,1.05);
vec2 g2=p*58.+vec2(uTh.x*11.,-uTh.y*10.);vec2 i2=floor(g2);float h2=h21(i2*1.17+3.3);vec2 e2=vec2(h21(i2*1.7+7.7),h21(i2.yx*1.3+2.9))-.5;k+=dark*step(.9,h2)*smoothstep(.13,0.,length(fract(g2)-.5-e2*.7))*.34;}
if(uM.w>.01){float cr=fb((p-mp)/uM.z*1.5+3.);k+=uM.w*vec3(.62,.6,1.)*(.2*exp(-max(0.,md-uM.z)*9.)+.09*exp(-max(0.,md-uM.z)*2.6));k=mix(k,mix(vec3(.74,.66,.46),vec3(1.,.95,.76),smoothstep(.34,.62,cr))*(1.-.22*smoothstep(.4,1.,md/uM.z)),disc);}
vec2 sp=vec2(uS.x*uAsp,uS.y);float sd=length(p-sp),day=1.-smoothstep(.35,.75,uN);
k+=uS.z*m*day*(mix(vec3(1.,.95,.75),vec3(1.,.62,.28),uSet)*(.42*exp(-sd*3.6)+.26*exp(-sd*12.)));
gl_FragColor=vec4(k+(h21(gl_FragCoord.xy)-.5)/200.,1.);}`})))}var ji=null,Hl=0,Mn=Pt(0,0,0),Vl=new Wo,Gl=new Gt,j_=new $n(Pt(0,1,0),0),um=new $n,Wl=(i,t)=>{Mn.copy(i),Mn.y+=t;let e=yn/(2*Yr*Mn.distanceTo(Ye.position));return Mn.project(Ye),[(Mn.x*.5+.5)*Un,(.5-Mn.y*.5)*yn,e]},fm={surf:()=>[to.at,.8,1.5],trains:()=>[he.trainMid,.4,1.25],cannon:()=>[Qi.at,0,1.6],dash:()=>[Q_,1.6,1.8]},Q_=Pt(-6.2,2,-3.6);function rf(i,t){let e=da[Math.round(rn)],n=nr(Math.round(rn)),s=(r,o,a,l)=>{let[c,h,u]=Wl(r,o);return Math.hypot(c-i,h-t)<Math.max(l,u*a)};if(Bn&&s(Bn.cat.root.position,.5,.62,26))return["cat"];if(e==="games"){for(let r of Es.games)if(r!==n&&fm[r]&&s(...fm[r](),24))return["game",r]}if(e==="books"||e==="top"){let[r,o]=Ss.near(i,t,Un,yn,Ye),a=Wl(Ss.basket,2)[2];if(r!==void 0&&o<Math.max(e==="top"?16:26,a*.3))return["apple",r];if(s(Ss.basket,.3,.6,20))return["apple"]}return e==="books"&&s(eo.at,1.2,.85,30)?["book"]:s(he.trainMid,.4,1.25,22)?["train"]:n==="cannon"&&t<yn*.72?["sky"]:n==="surf"&&(Gl.set(i/Un*2-1,1-t/yn*2),Vl.setFromCamera(Gl,Ye),Vl.ray.intersectPlane(j_,Mn)&&be(Mn.x,Mn.z)<-.1&&Mn.length()<13.6)?["water",Mn.clone()]:null}function ty(i,t){let[e,n]=rf(i,t)||[];if(e){if(Kr=0,e==="cat"){Bn.poke();let s=Bn.cat.root.position;for(let r=0;r<7;r++)Li.emit(Mn.set(s.x,s.y+.1,s.z),Pt(Math.cos(r*.9)*.9,.5,Math.sin(r*.9)*.9),.09,.5,.9)}else if(e==="game")Es.pick(n);else if(e==="apple")Ss.drop(n);else if(e==="book")eo.turn();else if(e==="train")he.train.v=4.2,he.train.puff=9,Bn?.poke();else if(e==="water")for(let s=0;s<14;s++)Li.emit(n,Pt((Math.random()-.5)*1.4,1.2+Math.random()*1.3,(Math.random()-.5)*1.4),.06+Math.random()*.09,.8,1);else if(e==="sky"){if(Qi.fire())return;Gl.set(i/Un*2-1,1-t/yn*2),Vl.setFromCamera(Gl,Ye),Ye.getWorldDirection(Mn),um.setFromNormalAndCoplanarPoint(Mn,Qi.at),Vl.ray.intersectPlane(um,Mn)&&he.burst(Tn,[Mn.x,Mn.y,Mn.z],null,4.4)}}}var of=i=>{let t=Fi.getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]};Fi.addEventListener("pointerdown",i=>{if(!(!i.isPrimary||i.button)&&(ji=[i.clientX,i.clientY],Hl=0,ua=0,i.pointerType==="mouse"))try{Fi.setPointerCapture(i.pointerId)}catch{}});Fi.addEventListener("pointermove",i=>{if(!i.isPrimary)return;if(!ji){i.pointerType==="mouse"&&(Fi.style.cursor=rf(...of(i))?"pointer":"");return}let t=i.clientX-ji[0],e=i.clientY-ji[1];if(ji=[i.clientX,i.clientY],Hl+=Math.abs(t)+Math.abs(e),Hl<6)return;Kr=0;let n=3.4/Math.min(Un,900);Di-=t*n,ua=-t*n*60,i.pointerType==="mouse"&&(fa=xe(fa-e*n*.45,-.35,.25))});Fi.addEventListener("pointerup",i=>{ji&&Hl<6&&ty(...of(i)),ji=null});Fi.addEventListener("pointercancel",()=>{ji=null});addEventListener("pointermove",i=>{if(i.pointerType!=="mouse"||!Bn)return;let[t,e]=of(i),[n,s]=Wl(Bn.cat.root.position,.7);Bn.look.on=1,Bn.look.x=xe((t-n)/420,-1,1),Bn.look.y=xe((e-s)/420,-1,1)},{passive:!0});document.addEventListener("pointerleave",()=>{Bn&&(Bn.look.on=0)});var af=!1;addEventListener("isle:go",i=>{af&&sf(i.detail)});addEventListener("isle:pick",()=>{af&&sf()});for(let i of["wheel","touchstart","keydown"])addEventListener(i,()=>{Ne.hold=null},{passive:!0});var Wu=0,Tn=Zu.has("t")?+Zu.get("t"):6,Xu=0,qu=700,Nl=!1,oa=0,ey=0,Ul=0,Xl=!1,Li,Ms=[],ql={ms:0,frames:0},Yu=Pt(0,0,0),dm={};function ny(){let i=t=>Ii[t]>.04&&!(dm[t]>.04);if(i("trains")&&Ne.u>=1&&Mm(),i("surf")){let t=Math.floor((he.loop.f-he.loop.start)/jr);he.loop.f-=(t%3+3)%3*jr}Object.assign(dm,Ii)}function aa(i){let t=Ln.n;he.night.value=t.night,he.self.value=t.self,he.lum.value=t.lum,sn.toneMappingExposure=t.ex,ui.color.copy(Ln.sun),ui.intensity=t.sunI,Fl.color.copy(Ln.hs),Fl.groundColor.copy(Ln.hg),Fl.intensity=t.hi;let e=Math.cos(t.el);ui.position.set(Math.sin(t.az)*e*40,Math.sin(t.el)*40,Math.cos(t.az)*e*40),he.paneMat.color.copy(Ln.pane),he.smokeA.value.copy(Ln.cloud),he.smokeB.value.copy(Ln.cloudE),he.sunDir.value.copy(ui.position).normalize(),he.lamps[0].intensity=t.night*16,he.lamps[1].intensity=t.night*(17+Math.sin(Tn*3)),he.head.intensity=t.night*13,he.wet.value=ee(.3,.72,t.night),he.wild=Ii.about>.4?.5:0,he.beam.value=_e(.45,.85,Ve.z),he.sea.value=1-_e(.3,.75,Ii.trains);let n=_e(.55,.95,Ii.cannon);he.lamps[0].position.copy(Ii.cannon>.5?Qi.lamp:Z_);{let o=Ii.cannon>.5;he.lamps[0].color.set(o?"#ffc890":"#ffae55"),he.lamps[0].distance=o?3.2:9,he.lamps[1].distance=o?4.6:9,o&&n>0&&(he.lamps[0].intensity=t.night*6)}ny(),Li.tick(Tn,i,Ve),he.duck(Ye.position,he.trainMid,_e(.2,.9,Ii.trains),i),zl.tick(Tn,Ye.position),to.tick(Tn,i),(Ii.books>.02||Ul<4)&&eo.tick(Tn,i),Ss.tick(Tn,i,Ye,!1),Bn?.tick(Tn,i,ym()),_n.updateMatrixWorld(),Qi.tick(Tn,i,Ye,n);{let o=2*Yr,a=Ye.position.distanceTo(hm.set(0,.8,0));Yu.copy(hm).project(Ye);let l=Yu.x*.5+.5,c=Yu.y*.5+.5;Gu.set(-14*Math.sin(Ve.th),1.4,-14*Math.cos(Ve.th)).project(Ye);let h=Gu.z<1?Gu.y*.5+.5:c+.1;hi.uI.value.set(l,c,14.2/(o*a),Math.max(.06,h-c))}let s=t.az-Ve.th;hi.uS.value.set(.55+.5*Math.sin(s)*.72,.9,_e(.35,-.25,Math.cos(s)),0),hi.uTh.value.set(Ve.th-Di,Ve.ph),hi.uSet.value=xe(t.night*4.5),hi.uAir.value=vm,hi.uGal.value=_m*_e(.6,1,t.night),hi.uM.value.copy(Nn.moon),hi.uM.value.w*=_e(.75,1,t.night),sn.shadowMap.needsUpdate=ey++%tf[bs].sh===0,sn.clear();let r=sn.toneMapping;sn.toneMapping=yi,sn.render(kl,bm),sn.toneMapping=r,sn.render(_n,Ye),Ul++,ql.frames=Ul}function Sm(i){if(Nl||document.hidden)return;if(qu>0){qu-=Math.min(i,250);return}if(Ms.push(Math.min(i,250)),Xu+=Ms[Ms.length-1],Ms.length<45&&(Xu<1200||Ms.length<5))return;let t=ql.ms=Ms.sort((s,r)=>s-r)[Ms.length>>1],e=tf.length-1,n=s=>{bs=s,qu=500,Xl=!0};if(Ms.length=Xu=0,oa&&t>oa*.92)return bs<e?n(e):(Nl=!0,n(0));t>20&&bs<e?(oa=oa||t,n(bs+1)):bs===e?(Nl=!0,t>70&&Zl()):oa=0}function Yl(i){if(Qu)return;requestAnimationFrame(Yl);let t=Wu?i-Wu:16;Wu=i;let e=Math.min(.05,t/1e3);Kr+=e,Jr<1&&(Jr=Math.min(1,Jr+e/2.6)),Xl&&(Xl=!1,$u());let n=Es.where(),s=rn;Ne.hold!==null&&Math.abs(n-Ne.hold)<.02&&(Ne.hold=null);let r=Ne.hold??n;rn=ee(rn,r,1-Math.exp(-e*6.5)),Math.abs(rn-r)<4e-4&&(rn=r),Ne.u<1&&(Ne.u=Math.min(1,Ne.u+e/Ne.dur)),Tn+=e,he.time.value=Tn;let o=Qr[nr(Math.round(rn))].free;ji||(Di+=ua*e,ua*=Math.exp(-e*3.2),fa*=Math.exp(-e*.8),Math.abs(rn-s)>.0015?(Di-=Math.round(Di/jr)*jr,Di*=Math.exp(-e*3.4)):Kr>1.5&&(Di+=e*.075*(o===1?1:o*Math.cos(Tn*.35))*_e(1.5,4,Kr))),ha(rn),aa(e),Sm(t)}var er=()=>new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=i,t.port2.postMessage(0)}),iy=document.currentScript?.src||"",Em=()=>sn.compileAsync?.(_n,Ye),pm=(i,t)=>new Promise(e=>{let n=document.createElement("script");n.src=iy.replace(/isle\.js.*$/,i),n.onerror=()=>e(),n.onload=()=>t().then(Em).then(e,s=>{console.error(s),e()}),document.head.append(n)}),sy=()=>Promise.all([pm("hero.js",async()=>{let i=Kp(_n,he,Li,window.__hero,{burrow:zl,bay:to,tree:Ss,book:eo});delete window.__hero,await i.ready,await Em(),Bn=i}),pm("surfer.js",async()=>{await Lp(he,to,window.__surfer),delete window.__surfer})]);(async()=>{try{Li=await kp(_n,he,er),await er(),Qi=Vp(_n,he,Li),await er(),zl=await jp(_n,he,er,Li.pts),await er(),to=tm(_n,he,Li),eo=em(_n,he),Ss=nm(_n,he,Li),await er(),J_(),$u(),rn=Es.where(),Ne.id=nr(Math.round(rn)),ha(rn),he.time.value=Tn,sn.compileAsync&&(await sn.compileAsync(_n,Ye),await sn.compileAsync(kl,bm));let i=ju(".still img",ca);(rn>.05||Ll||i?.complete&&i.naturalWidth)&&(Jr=1,Kr=1.2),aa(0),await er(),aa(.016),Bl.classList.add("live"),dispatchEvent(new Event("isle:live")),af=!0,addEventListener("resize",()=>{Xl=!0}),Ll||requestAnimationFrame(Yl),window.__frames=()=>Ul,window.__quality=()=>({level:bs,dpr:+Dl.toFixed(2),ms:+ql.ms.toFixed(1),sure:Nl}),Ll&&(window.__isle={stat:ql,get base(){return ef},get lid(){return Ol},watch:Sm,under:rf,seen:Wl,depart:sf,fly:Ne,on:Ii,view:Nn,world:Li,book:eo,burrow:zl,get P(){return rn},quality:window.__quality,get tree(){return Ss},get bay(){return to},U:he,cam:Ve,cannon:Qi,get hero(){return Bn},SPOTS:Qr,way:da,size:$u,renderer:sn,scene:_n,camera:Ye,run:()=>requestAnimationFrame(Yl),step(t){Tn+=t,he.time.value=Tn,Ne.u<1&&(Ne.u=Math.min(1,Ne.u+t/Ne.dur)),ha(rn),aa(t)},at(t,e={}){xm=t,(e.cam||e.day||e.air)&&Object.assign(Qr[t],e),Di=e.spin||0;for(let n=0;n<(e.n||1);n++)Tn+=.05,he.time.value=Tn,ha(rn),aa(.05)}}),await sy()}catch(i){throw Zl(),Ll&&(window.__isleError=String(i.stack||i)),i}})();})();
