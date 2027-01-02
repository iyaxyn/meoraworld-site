/* three.js 0.180, MIT, threejs.org/license */
(()=>{var sd=0,Jh=1,rd=2;var jh=1,wc=2,Ci=3,Wi=0,zn=1,Ii=2,Yi=0,Us=1,Qh=2,tu=3,eu=4,od=5,fs=100,ad=101,cd=102,ld=103,hd=104,ud=200,fd=201,dd=202,pd=203,Ka=204,Ja=205,md=206,gd=207,xd=208,vd=209,_d=210,yd=211,Md=212,bd=213,Sd=214,Tc=0,Ac=1,Rc=2,Bs=3,Cc=4,Ic=5,Pc=6,Lc=7,Dc=0,Ed=1,wd=2,Ei=0,Td=1,Ad=2,Rd=3,Cd=4,Id=5,Pd=6,Fc=7,Uh="attached",Ld="detached",nu=300,Ks=301,Js=302,Nc=303,Uc=304,Jo=306,ja=1e3,us=1001,Qa=1002,Wn=1003,Dd=1004;var jo=1005;var Xn=1006,Bc=1007;var ui=1008;var wi=1009,iu=1010,su=1011,Ur=1012,Oc=1013,vs=1014,fi=1015,Br=1016,zc=1017,kc=1018,Or=1020,ru=35902,ou=35899,au=1021,cu=1022,ri=1023,wr=1026,zr=1027,Hc=1028,Vc=1029,lu=1030,Gc=1031;var Wc=1033,Qo=33776,ta=33777,ea=33778,na=33779,Xc=35840,qc=35841,Yc=35842,Zc=35843,$c=36196,Kc=37492,Jc=37496,jc=37808,Qc=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,ol=37816,al=37817,cl=37818,ll=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,xl=36285,vl=36286;var So=2300,tc=2301,$a=2302,Bh=2400,Oh=2401,zh=2402;var Fd=3200,Nd=3201;var _l=0,Ud=1,Zi="",on="srgb",qn="srgb-linear",Eo="linear",He="srgb";var Fs=7680;var kh=519,Bd=512,Od=513,zd=514,hu=515,kd=516,Hd=517,Vd=518,Gd=519,Hh=35044;var uu="300 es",yi=2e3,wo=2001;var Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,To=180/Math.PI;function js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function Gm(i,t){return(i%t+t)%t}function ah(i,t,e){return(1-e)*i+e*t}function uo(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),R=Math.atan2(E,p*S);m=Math.sin(m*R)/E,a=Math.sin(a*R)/E}let v=a*S;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new N,bf=new Ln,we=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],_=s[4],v=s[7],E=s[2],R=s[5],T=s[8];return r[0]=o*x+a*S+l*E,r[3]=o*m+a*_+l*R,r[6]=o*p+a*v+l*T,r[1]=c*x+h*S+u*E,r[4]=c*m+h*_+u*R,r[7]=c*p+h*v+u*T,r[2]=f*x+d*S+g*E,r[5]=f*m+d*_+g*R,r[8]=f*p+d*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lh.makeScale(t,e)),this}rotate(t){return this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lh=new we;function fu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ao(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=Ao("canvas");return i.style.display="block",i}var Sf={};function Tr(i){i in Sf||(Sf[i]=!0,console.warn(i))}function Xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ef=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wm(){let i={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===He&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===He&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qn]:{primaries:t,whitePoint:n,transfer:Eo,toXYZ:Ef,fromXYZ:wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:He,toXYZ:Ef,fromXYZ:wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var Ue=Wm();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=Ao("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ao("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xm=0,Ar=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hh(s[o].image)):r.push(hh(s[o]))}else r=hh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qm=0,uh=new N,Cn=class i extends Xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=us,s=us,r=Xn,o=ui,a=ri,l=wi,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=js(),this.name="",this.source=new Ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ja:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ja:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=nu;Cn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,E=(p+1)/2,R=(h+f)/4,T=(u+x)/4,A=(g+m)/4;return _>v&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=R/n,r=T/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=R/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=A/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends Xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Cn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ar(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ro=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fo),wa.subVectors(this.max,fo),fr.subVectors(t.a,fo),dr.subVectors(t.b,fo),pr.subVectors(t.c,fo),ss.subVectors(dr,fr),rs.subVectors(pr,dr),Is.subVectors(fr,pr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Is.z,Is.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Is.z,0,-Is.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Is.y,Is.x,0];return!fh(e,fr,dr,pr,wa)||(e=[1,0,0,0,1,0,0,0,1],!fh(e,fr,dr,pr,wa))?!1:(Ta.crossVectors(ss,rs),e=[Ta.x,Ta.y,Ta.z],fh(e,fr,dr,pr,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new N,new N,new N,new N,new N,new N,new N,new N],xi=new N,Ea=new Mi,fr=new N,dr=new N,pr=new N,ss=new N,rs=new N,Is=new N,fo=new N,wa=new N,Ta=new N,Ps=new N;function fh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ym=new Mi,po=new N,dh=new N,bi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ym.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);let e=po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(dh)),this.expandByPoint(po.copy(t.center).sub(dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zi=new N,ph=new N,Aa=new N,os=new N,mh=new N,Ra=new N,gh=new N,Os=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ph.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),os.copy(this.origin).sub(ph);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Aa),a=os.dot(this.direction),l=-os.dot(Aa),c=os.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ph).addScaledVector(Aa,f),d}intersectSphere(t,e){zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){mh.subVectors(e,t),Ra.subVectors(n,t),gh.crossVectors(mh,Ra);let o=this.direction.dot(gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);let l=a*this.direction.dot(Ra.crossVectors(os,Ra));if(l<0)return null;let c=a*this.direction.dot(mh.cross(os));if(c<0||l+c>o)return null;let h=-a*os.dot(gh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),o=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,$m)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),as.crossVectors(n,jn),as.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),as.crossVectors(n,jn)),as.normalize(),Ca.crossVectors(jn,as),s[0]=as.x,s[4]=Ca.x,s[8]=jn.x,s[1]=as.y,s[5]=Ca.y,s[9]=jn.y,s[2]=as.z,s[6]=Ca.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],_=n[7],v=n[11],E=n[15],R=s[0],T=s[4],A=s[8],y=s[12],M=s[1],P=s[5],U=s[9],X=s[13],et=s[2],F=s[6],B=s[10],$=s[14],K=s[3],dt=s[7],L=s[11],q=s[15];return r[0]=o*R+a*M+l*et+c*K,r[4]=o*T+a*P+l*F+c*dt,r[8]=o*A+a*U+l*B+c*L,r[12]=o*y+a*X+l*$+c*q,r[1]=h*R+u*M+f*et+d*K,r[5]=h*T+u*P+f*F+d*dt,r[9]=h*A+u*U+f*B+d*L,r[13]=h*y+u*X+f*$+d*q,r[2]=g*R+x*M+m*et+p*K,r[6]=g*T+x*P+m*F+p*dt,r[10]=g*A+x*U+m*B+p*L,r[14]=g*y+x*X+m*$+p*q,r[3]=S*R+_*M+v*et+E*K,r[7]=S*T+_*P+v*F+E*dt,r[11]=S*A+_*U+v*B+E*L,r[15]=S*y+_*X+v*$+E*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,E=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,R=e*S+n*_+s*v+r*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/R;return t[0]=S*T,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*T,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*T,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,t[4]=_*T,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=v*T,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*T,t[12]=E*T,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*T,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,_=l*h,v=l*u,E=n.x,R=n.y,T=n.z;return s[0]=(1-(x+p))*E,s[1]=(d+v)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(d-v)*R,s[5]=(1-(f+p))*R,s[6]=(m+S)*R,s[7]=0,s[8]=(g+_)*T,s[9]=(m-S)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),a=mr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vi.copy(this);let c=1/r,h=1/o,u=1/a;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,e.setFromRotationMatrix(vi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===yi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===wo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=yi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===yi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===wo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mr=new N,vi=new ye,Zm=new N(0,0,0),$m=new N(1,1,1),as=new N,Ca=new N,jn=new N,Tf=new ye,Af=new Ln,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Af.setFromEuler(this),this.setFromQuaternion(Af,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Km=0,Rf=new N,gr=new Ln,ki=new ye,Ia=new N,mo=new N,Jm=new N,jm=new Ln,Cf=new N(1,0,0),If=new N(0,1,0),Pf=new N(0,0,1),Lf={type:"added"},Qm={type:"removed"},xr={type:"childadded",child:null},xh={type:"childremoved",child:null},sn=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new pn,n=new Ln,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new we}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Cf,t)}rotateY(t){return this.rotateOnAxis(If,t)}rotateZ(t){return this.rotateOnAxis(Pf,t)}translateOnAxis(t,e){return Rf.copy(t).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cf,t)}translateY(t){return this.translateOnAxis(If,t)}translateZ(t){return this.translateOnAxis(Pf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(mo,Ia,this.up):ki.lookAt(Ia,mo,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(ki),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lf),xr.child=t,this.dispatchEvent(xr),xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qm),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lf),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,Jm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new N(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new N,Hi=new N,vh=new N,Vi=new N,vr=new N,_r=new N,Df=new N,_h=new N,yh=new N,Mh=new N,bh=new Re,Sh=new Re,Eh=new Re,hs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_i.subVectors(s,e),Hi.subVectors(n,e),vh.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(Hi),l=_i.dot(vh),c=Hi.dot(Hi),h=Hi.dot(vh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return bh.setScalar(0),Sh.setScalar(0),Eh.setScalar(0),bh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,n),Eh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(Sh,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(t,e,n,s){return _i.subVectors(n,e),Hi.subVectors(t,e),_i.cross(Hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),_i.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),_r.subVectors(r,n),_h.subVectors(t,n);let l=vr.dot(_h),c=_r.dot(_h);if(l<=0&&c<=0)return e.copy(n);yh.subVectors(t,s);let h=vr.dot(yh),u=_r.dot(yh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(vr,o);Mh.subVectors(t,r);let d=vr.dot(Mh),g=_r.dot(Mh);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(_r,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Df.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Df,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(vr,o).addScaledVector(_r,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ce=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ue.workingColorSpace){if(t=Gm(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wh(o,r,t+1/3),this.g=wh(o,r,t),this.b=wh(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Ue.workingToColorSpace(Pn.copy(this),t),Math.round(Ie(Pn.r*255,0,255))*65536+Math.round(Ie(Pn.g*255,0,255))*256+Math.round(Ie(Pn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=on){Ue.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(Pa);let n=ah(cs.h,Pa.h,e),s=ah(cs.s,Pa.s,e),r=ah(cs.l,Pa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new ce;ce.NAMES=qd;var t0=0,Ri=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Us,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Ja,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Sn=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ln=new N,La=new Gt,e0=0,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=uo(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=uo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=uo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=uo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=uo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hh&&(t.usage=this.usage),t}};var Co=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Io=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},n0=0,li=new ye,Th=new sn,yr=new N,Qn=new Mi,go=new Mi,Mn=new N,Me=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fu(t)?Io:Co)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return Th.lookAt(t),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Qn.min,go.min),Qn.expandByPoint(Mn),Mn.addVectors(Qn.max,go.max),Qn.expandByPoint(Mn)):(Qn.expandByPoint(go.min),Qn.expandByPoint(go.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(t,c),Mn.add(yr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new N,l[A]=new N;let c=new N,h=new N,u=new N,f=new Gt,d=new Gt,g=new Gt,x=new N,m=new N;function p(A,y,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(x),a[y].add(x),a[M].add(x),l[A].add(m),l[y].add(m),l[M].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,y=S.length;A<y;++A){let M=S[A],P=M.start,U=M.count;for(let X=P,et=P+U;X<et;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let _=new N,v=new N,E=new N,R=new N;function T(A){E.fromBufferAttribute(s,A),R.copy(E);let y=a[A];_.copy(y),_.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(R,y);let P=v.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,P)}for(let A=0,y=S.length;A<y;++A){let M=S[A],P=M.start,U=M.count;for(let X=P,et=P+U;X<et;X+=3)T(t.getX(X+0)),T(t.getX(X+1)),T(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ee(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ff=new ye,Ls=new Os,Da=new bi,Nf=new N,Fa=new N,Na=new N,Ua=new N,Ah=new N,Ba=new N,Uf=new N,Oa=new N,de=class extends sn{constructor(t=new Me,e=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ah.fromBufferAttribute(u,t),o?Ba.addScaledVector(Ah,h):Ba.addScaledVector(Ah.sub(e),h))}e.add(Ba)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Da.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Da,Nf)===null||Ls.origin.distanceToSquared(Nf)>(t.far-t.near)**2))&&(Ff.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(Ff),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,E=_;v<E;v+=3){let R=a.getX(v),T=a.getX(v+1),A=a.getX(v+2);s=za(this,p,t,n,c,h,u,R,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=za(this,o,t,n,c,h,u,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,E=_;v<E;v+=3){let R=v,T=v+1,A=v+2;s=za(this,p,t,n,c,h,u,R,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,_=m+1,v=m+2;s=za(this,o,t,n,c,h,u,S,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function i0(i,t,e,n,s,r,o,a){let l;if(t.side===zn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Wi,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oa);return c<e.near||c>e.far?null:{distance:c,point:Oa.clone(),object:i}}function za(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Fa),i.getVertexPosition(l,Na),i.getVertexPosition(c,Ua);let h=i0(i,t,e,n,Fa,Na,Ua,Uf);if(h){let u=new N;hs.getBarycoord(Uf,Fa,Na,Ua,u),s&&(h.uv=hs.getInterpolatedAttribute(s,a,l,c,u,new Gt)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,l,c,u,new Gt)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};hs.getNormal(Fa,Na,Ua,f.normal),h.face=f,h.barycoord=u}return h}var hi=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(x,m,p,S,_,v,E,R,T,A,y){let M=v/T,P=E/A,U=v/2,X=E/2,et=R/2,F=T+1,B=A+1,$=0,K=0,dt=new N;for(let L=0;L<B;L++){let q=L*P-X;for(let ot=0;ot<F;ot++){let Q=ot*M-U;dt[x]=Q*S,dt[m]=q*_,dt[p]=et,c.push(dt.x,dt.y,dt.z),dt[x]=0,dt[m]=0,dt[p]=R>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(ot/T),u.push(1-L/A),$+=1}}for(let L=0;L<A;L++)for(let q=0;q<T;q++){let ot=f+q+F*L,Q=f+q+F*(L+1),J=f+(q+1)+F*(L+1),nt=f+(q+1)+F*L;l.push(ot,Q,nt),l.push(Q,J,nt),K+=6}a.addGroup(d,K,y),d+=K,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=Qs(i[e]);for(let s in n)t[s]=n[s]}return t}function s0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var Yd={clone:Qs,merge:Dn},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=s0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},zs=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new N,Bf=new Gt,Of=new Gt,bn=class extends zs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,Bf,Of),e.subVectors(Of,Bf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mr=-90,br=1,sc=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Mr,br,t,e);s.layers=this.layers,this.add(s);let r=new bn(Mr,br,t,e);r.layers=this.layers,this.add(r);let o=new bn(Mr,br,t,e);o.layers=this.layers,this.add(o);let a=new bn(Mr,br,t,e);a.layers=this.layers,this.add(a);let l=new bn(Mr,br,t,e);l.layers=this.layers,this.add(l);let c=new bn(Mr,br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Po=class extends Cn{constructor(t=[],e=Ks,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rc=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:Yi});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=Xn),new sc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ze=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Lo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ks=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var zf=new N,kf=new Re,Hf=new Re,c0=new N,Vf=new ye,ka=new N,Rh=new bi,Gf=new ye,Ch=new Os,Hs=class extends de{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new ye,this.bindMatrixInverse=new ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ka),this.boundingBox.expandByPoint(ka)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ka),this.boundingSphere.expandByPoint(ka)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rh.copy(this.boundingSphere),Rh.applyMatrix4(s),t.ray.intersectsSphere(Rh)!==!1&&(Gf.copy(s).invert(),Ch.copy(t.ray).applyMatrix4(Gf),!(this.boundingBox!==null&&Ch.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ch)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;kf.fromBufferAttribute(s.attributes.skinIndex,t),Hf.fromBufferAttribute(s.attributes.skinWeight,t),zf.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Hf.getComponent(r);if(o!==0){let a=kf.getComponent(r);Vf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(c0.copy(zf).applyMatrix4(Vf),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},ds=class extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ps=class extends Cn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Wn,h=Wn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wf=new ye,l0=new ye,Vs=class i{constructor(t=[],e=[]){this.uuid=js(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ye)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ye;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:l0;Wf.multiplyMatrices(a,e[r]),Wf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ps(e,t,t,ri,fi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ds),this.bones.push(o),this.boneInverses.push(new ye().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},ms=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new ye,Xf=new ye,Ha=[],qf=new Mi,h0=new ye,xo=new de,vo=new bi,ei=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),qf.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),vo.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(n),t.ray.intersectsSphere(vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Xf.multiplyMatrices(n,Sr),xo.matrixWorld=Xf,xo.raycast(t,Ha);for(let o=0,a=Ha.length;o<a;o++){let l=Ha[o];l.instanceId=r,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,Hc,fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ih=new N,u0=new N,f0=new we,ti=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ih.subVectors(n,e).cross(u0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ih),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||f0.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new bi,d0=new Gt(.5,.5),Va=new N,Ir=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],_=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,p-g,E-S).normalize(),s[1].setComponents(c+o,d+h,p+g,E+S).normalize(),s[2].setComponents(c+a,d+u,p+x,E+_).normalize(),s[3].setComponents(c-a,d-u,p-x,E-_).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,E-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,E-v).normalize(),e===yi)s[5].setComponents(c+l,d+f,p+m,E+v).normalize();else if(e===wo)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=d0.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Va.x=s.normal.x>0?t.max.x:t.min.x,Va.y=s.normal.y>0?t.max.y:t.min.y,Va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var oc=class extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yf=new ye,Vh=new Os,Ga=new bi,Wa=new N,qi=class extends sn{constructor(t=new Me,e=new oc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,t.ray.intersectsSphere(Ga)===!1)return;Yf.copy(s).invert(),Vh.copy(t.ray).applyMatrix4(Yf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Wa.fromBufferAttribute(u,m),Zf(Wa,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Wa.fromBufferAttribute(u,g),Zf(Wa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zf(i,t,e,n,s,r,o){let a=Vh.distanceSqToPoint(i);if(a<e){let l=new N;Vh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gs=class extends Cn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Do=class extends Cn{constructor(t,e,n=vs,s,r,o,a=Wn,l=Wn,c,h=wr,u=1){if(h!==wr&&h!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fo=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var On=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function S(){let v=new N,E=new N,R=0,T=(e-t)/n;for(let A=0;A<=r;A++){let y=[],M=A/r,P=M*(e-t)+t;for(let U=0;U<=s;U++){let X=U/s,et=X*l+a,F=Math.sin(et),B=Math.cos(et);E.x=P*F,E.y=-M*n+m,E.z=P*B,u.push(E.x,E.y,E.z),v.set(F,T,B).normalize(),f.push(v.x,v.y,v.z),d.push(X,1-M),y.push(g++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let M=x[y][A],P=x[y+1][A],U=x[y+1][A+1],X=x[y][A+1];(t>0||y!==0)&&(h.push(M,P,X),R+=3),(e>0||y!==r-1)&&(h.push(P,U,X),R+=3)}c.addGroup(p,R,0),p+=R}function _(v){let E=g,R=new Gt,T=new N,A=0,y=v===!0?t:e,M=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let P=g;for(let U=0;U<=s;U++){let et=U/s*l+a,F=Math.cos(et),B=Math.sin(et);T.x=y*B,T.y=m*M,T.z=y*F,u.push(T.x,T.y,T.z),f.push(0,M,0),R.x=F*.5+.5,R.y=B*.5*M+.5,d.push(R.x,R.y),g++}for(let U=0;U<s;U++){let X=E+U,et=P+U;v===!0?h.push(et,et+1,X):h.push(et+1,et,X),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},No=class i extends On{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ac=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let _=new N,v=new N,E=new N;for(let R=0;R<e.length;R+=3)d(e[R+0],_),d(e[R+1],v),d(e[R+2],E),l(_,v,E,S)}function l(S,_,v,E){let R=E+1,T=[];for(let A=0;A<=R;A++){T[A]=[];let y=S.clone().lerp(v,A/R),M=_.clone().lerp(v,A/R),P=R-A;for(let U=0;U<=P;U++)U===0&&A===R?T[A][U]=y:T[A][U]=y.clone().lerp(M,U/P)}for(let A=0;A<R;A++)for(let y=0;y<2*(R-A)-1;y++){let M=Math.floor(y/2);y%2===0?(f(T[A][M+1]),f(T[A+1][M]),f(T[A][M])):(f(T[A][M+1]),f(T[A+1][M+1]),f(T[A+1][M]))}}function c(S){let _=new N;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(S),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let S=new N;for(let _=0;_<r.length;_+=3){S.x=r[_+0],S.y=r[_+1],S.z=r[_+2];let v=m(S)/2/Math.PI+.5,E=p(S)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let _=o[S+0],v=o[S+2],E=o[S+4],R=Math.max(_,v,E),T=Math.min(_,v,E);R>.9&&T<.1&&(_<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),E<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,_){let v=S*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let S=new N,_=new N,v=new N,E=new N,R=new Gt,T=new Gt,A=new Gt;for(let y=0,M=0;y<r.length;y+=9,M+=6){S.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),v.set(r[y+6],r[y+7],r[y+8]),R.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),E.copy(S).add(_).add(v).divideScalar(3);let P=m(E);x(R,M+0,S,P),x(T,M+2,_,P),x(A,M+4,v,P)}}function x(S,_,v,E){E<0&&S.x===1&&(o[_]=S.x-1),v.x===0&&v.z===0&&(o[_]=E/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Gt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new ye;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ie(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ie(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pr=class extends ni{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cc=class extends Pr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xa=new N,Ph=new pu,Lh=new pu,Dh=new pu,hn=class extends ni{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Xa.subVectors(s[0],s[1]).add(s[0]),c=Xa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ph.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Lh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Dh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Lh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Dh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ph.calc(l),Lh.calc(l),Dh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $f(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function p0(i,t){let e=1-i;return e*e*t}function m0(i,t){return 2*(1-i)*i*t}function g0(i,t){return i*i*t}function Mo(i,t,e,n){return p0(i,t)+m0(i,e)+g0(i,n)}function x0(i,t){let e=1-i;return e*e*e*t}function v0(i,t){let e=1-i;return 3*e*e*i*t}function _0(i,t){return 3*(1-i)*i*i*t}function y0(i,t){return i*i*i*t}function bo(i,t,e,n,s){return x0(i,t)+v0(i,e)+_0(i,n)+y0(i,s)}var Uo=class extends ni{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends ni{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(t,s.x,r.x,o.x,a.x),bo(t,s.y,r.y,o.y,a.y),bo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends ni{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends ni{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends ni{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends ni{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y),Mo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set($f(a,l.x,c.x,h.x,u.x),$f(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:cc,CatmullRomCurve3:hn,CubicBezierCurve:Uo,CubicBezierCurve3:lc,EllipseCurve:Pr,LineCurve:Bo,LineCurve3:hc,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:zo,SplineCurve:ko}),fc=class extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new uc[s.type]().fromJSON(s))}return this}},Ws=class extends fc{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Bo(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Oo(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Uo(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ko(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Pr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yn=class extends Ws{constructor(t){super(t),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ws().fromJSON(s))}return this}};function M0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=T0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ho(r,o,e,a,l,c,0),o}function Zd(i,t,e,n,s){let r;if(s===B0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Kf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Kf(o/n|0,i[o],i[o+1],r);return r&&Lr(r,r.next)&&(Go(r),r=r.next),r}function Xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Lr(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Go(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ho(i,t,e,n,s,r,o){if(!i)return;!o&&r&&P0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?S0(i,n,s,r):b0(i)){t.push(l.i,i.i,c.i),Go(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=E0(Xs(i),t),Ho(i,t,e,n,s,r,2)):o===2&&w0(i,t,e,n,s,r):Ho(Xs(i),t,e,n,s,r,1);break}}}function b0(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&yo(s,a,r,l,o,c,g.x,g.y)&&Qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function S0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Qe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),p=Gh(d,g,t,e,n),S=Gh(x,m,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=S;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yo(a,h,l,u,c,f,_.x,_.y)&&Qe(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&yo(a,h,l,u,c,f,v.x,v.y)&&Qe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yo(a,h,l,u,c,f,_.x,_.y)&&Qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=S;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&yo(a,h,l,u,c,f,v.x,v.y)&&Qe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function E0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Lr(n,s)&&Kd(n,e,e.next,s)&&Vo(n,s)&&Vo(s,n)&&(t.push(n.i,e.i,s.i),Go(e),Go(e.next),e=i=s),e=e.next}while(e!==i);return Xs(e)}function w0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&F0(o,a)){let l=Jd(o,a);o=Xs(o,o.next),l=Xs(l,l.next),Ho(o,t,e,n,s,r,0),Ho(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function T0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Zd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(D0(c))}s.sort(A0);for(let r=0;r<s.length;r++)e=R0(s[r],e);return e}function A0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function R0(i,t){let e=C0(i,t);if(!e)return t;let n=Jd(e,i);return Xs(n,n.next),Xs(e,e.next)}function C0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Lr(i,e))return e;do{if(Lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&$d(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Vo(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&I0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function I0(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function P0(i,t,e,n){let s=i;do s.z===0&&(s.z=Gh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Gh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function D0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $d(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function yo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&$d(i,t,e,n,s,r,o,a)}function F0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!N0(i,t)&&(Vo(i,t)&&Vo(t,i)&&U0(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||Lr(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Lr(i,t){return i.x===t.x&&i.y===t.y}function Kd(i,t,e,n){let s=Ya(Qe(i,t,e)),r=Ya(Qe(i,t,n)),o=Ya(Qe(e,n,i)),a=Ya(Qe(e,n,t));return!!(s!==r&&o!==a||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||o===0&&qa(e,i,n)||a===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function N0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vo(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function U0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jd(i,t){let e=Wh(i.i,i.x,i.y),n=Wh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kf(i,t,e,n){let s=Wh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function B0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xh=class{static triangulate(t,e,n=2){return M0(t,e,n)}},Ns=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Jf(t),jf(n,t);let o=t.length;e.forEach(Jf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,jf(n,e[l]);let a=Xh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function jf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ii=class i extends Me{constructor(t=new Yn([new Gt(.5,.5),new Gt(-.5,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:O0,_,v=!1,E,R,T,A;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,E=p.computeFrenetFrames(h,!1),R=new N,T=new N,A=new N),f||(m=0,d=0,g=0,x=0);let y=a.extractPoints(c),M=y.shape,P=y.holes;if(!Ns.isClockWise(M)){M=M.reverse();for(let V=0,Z=P.length;V<Z;V++){let ht=P[V];Ns.isClockWise(ht)&&(P[V]=ht.reverse())}}function X(V){let ht=10000000000000001e-36,pt=V[0];for(let Tt=1;Tt<=V.length;Tt++){let bt=Tt%V.length,ut=V[bt],Lt=ut.x-pt.x,ne=ut.y-pt.y,I=Lt*Lt+ne*ne,b=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(pt.x),Math.abs(pt.y)),W=ht*b*b;if(I<=W){V.splice(bt,1),Tt--;continue}pt=ut}}X(M),P.forEach(X);let et=P.length,F=M;for(let V=0;V<et;V++){let Z=P[V];M=M.concat(Z)}function B(V,Z,ht){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(Z,ht)}let $=M.length;function K(V,Z,ht){let pt,Tt,bt,ut=V.x-Z.x,Lt=V.y-Z.y,ne=ht.x-V.x,I=ht.y-V.y,b=ut*ut+Lt*Lt,W=ut*I-Lt*ne;if(Math.abs(W)>Number.EPSILON){let ft=Math.sqrt(b),Dt=Math.sqrt(ne*ne+I*I),vt=Z.x-Lt/ft,ee=Z.y+ut/ft,Vt=ht.x-I/Dt,se=ht.y+ne/Dt,$t=((Vt-vt)*I-(se-ee)*ne)/(ut*I-Lt*ne);pt=vt+ut*$t-V.x,Tt=ee+Lt*$t-V.y;let Nt=pt*pt+Tt*Tt;if(Nt<=2)return new Gt(pt,Tt);bt=Math.sqrt(Nt/2)}else{let ft=!1;ut>Number.EPSILON?ne>Number.EPSILON&&(ft=!0):ut<-Number.EPSILON?ne<-Number.EPSILON&&(ft=!0):Math.sign(Lt)===Math.sign(I)&&(ft=!0),ft?(pt=-Lt,Tt=ut,bt=Math.sqrt(b)):(pt=ut,Tt=Lt,bt=Math.sqrt(b/2))}return new Gt(pt/bt,Tt/bt)}let dt=[];for(let V=0,Z=F.length,ht=Z-1,pt=V+1;V<Z;V++,ht++,pt++)ht===Z&&(ht=0),pt===Z&&(pt=0),dt[V]=K(F[V],F[ht],F[pt]);let L=[],q,ot=dt.concat();for(let V=0,Z=et;V<Z;V++){let ht=P[V];q=[];for(let pt=0,Tt=ht.length,bt=Tt-1,ut=pt+1;pt<Tt;pt++,bt++,ut++)bt===Tt&&(bt=0),ut===Tt&&(ut=0),q[pt]=K(ht[pt],ht[bt],ht[ut]);L.push(q),ot=ot.concat(q)}let Q;if(m===0)Q=Ns.triangulateShape(F,P);else{let V=[],Z=[];for(let ht=0;ht<m;ht++){let pt=ht/m,Tt=d*Math.cos(pt*Math.PI/2),bt=g*Math.sin(pt*Math.PI/2)+x;for(let ut=0,Lt=F.length;ut<Lt;ut++){let ne=B(F[ut],dt[ut],bt);Ft(ne.x,ne.y,-Tt),pt===0&&V.push(ne)}for(let ut=0,Lt=et;ut<Lt;ut++){let ne=P[ut];q=L[ut];let I=[];for(let b=0,W=ne.length;b<W;b++){let ft=B(ne[b],q[b],bt);Ft(ft.x,ft.y,-Tt),pt===0&&I.push(ft)}pt===0&&Z.push(I)}}Q=Ns.triangulateShape(V,Z)}let J=Q.length,nt=g+x;for(let V=0;V<$;V++){let Z=f?B(M[V],ot[V],nt):M[V];v?(T.copy(E.normals[0]).multiplyScalar(Z.x),R.copy(E.binormals[0]).multiplyScalar(Z.y),A.copy(_[0]).add(T).add(R),Ft(A.x,A.y,A.z)):Ft(Z.x,Z.y,0)}for(let V=1;V<=h;V++)for(let Z=0;Z<$;Z++){let ht=f?B(M[Z],ot[Z],nt):M[Z];v?(T.copy(E.normals[V]).multiplyScalar(ht.x),R.copy(E.binormals[V]).multiplyScalar(ht.y),A.copy(_[V]).add(T).add(R),Ft(A.x,A.y,A.z)):Ft(ht.x,ht.y,u/h*V)}for(let V=m-1;V>=0;V--){let Z=V/m,ht=d*Math.cos(Z*Math.PI/2),pt=g*Math.sin(Z*Math.PI/2)+x;for(let Tt=0,bt=F.length;Tt<bt;Tt++){let ut=B(F[Tt],dt[Tt],pt);Ft(ut.x,ut.y,u+ht)}for(let Tt=0,bt=P.length;Tt<bt;Tt++){let ut=P[Tt];q=L[Tt];for(let Lt=0,ne=ut.length;Lt<ne;Lt++){let I=B(ut[Lt],q[Lt],pt);v?Ft(I.x,I.y+_[h-1].y,_[h-1].x+ht):Ft(I.x,I.y,u+ht)}}}z(),st();function z(){let V=s.length/3;if(f){let Z=0,ht=$*Z;for(let pt=0;pt<J;pt++){let Tt=Q[pt];Y(Tt[2]+ht,Tt[1]+ht,Tt[0]+ht)}Z=h+m*2,ht=$*Z;for(let pt=0;pt<J;pt++){let Tt=Q[pt];Y(Tt[0]+ht,Tt[1]+ht,Tt[2]+ht)}}else{for(let Z=0;Z<J;Z++){let ht=Q[Z];Y(ht[2],ht[1],ht[0])}for(let Z=0;Z<J;Z++){let ht=Q[Z];Y(ht[0]+$*h,ht[1]+$*h,ht[2]+$*h)}}n.addGroup(V,s.length/3-V,0)}function st(){let V=s.length/3,Z=0;xt(F,Z),Z+=F.length;for(let ht=0,pt=P.length;ht<pt;ht++){let Tt=P[ht];xt(Tt,Z),Z+=Tt.length}n.addGroup(V,s.length/3-V,1)}function xt(V,Z){let ht=V.length;for(;--ht>=0;){let pt=ht,Tt=ht-1;Tt<0&&(Tt=V.length-1);for(let bt=0,ut=h+m*2;bt<ut;bt++){let Lt=$*bt,ne=$*(bt+1),I=Z+pt+Lt,b=Z+Tt+Lt,W=Z+Tt+ne,ft=Z+pt+ne;at(I,b,W,ft)}}}function Ft(V,Z,ht){l.push(V),l.push(Z),l.push(ht)}function Y(V,Z,ht){_t(V),_t(Z),_t(ht);let pt=s.length/3,Tt=S.generateTopUV(n,s,pt-3,pt-2,pt-1);C(Tt[0]),C(Tt[1]),C(Tt[2])}function at(V,Z,ht,pt){_t(V),_t(Z),_t(pt),_t(Z),_t(ht),_t(pt);let Tt=s.length/3,bt=S.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);C(bt[0]),C(bt[1]),C(bt[3]),C(bt[1]),C(bt[2]),C(bt[3])}function _t(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function C(V){r.push(V.x),r.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return z0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new uc[s.type]().fromJSON(s)),new i(n,t.options)}},O0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Gt(r,o),new Gt(a,l),new Gt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Gt(o,1-l),new Gt(c,1-u),new Gt(f,1-g),new Gt(x,1-p)]:[new Gt(a,1-l),new Gt(h,1-u),new Gt(d,1-g),new Gt(m,1-p)]}};function z0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wo=class i extends ac{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qs=class i extends Me{constructor(t=[new Gt(0,-.5),new Gt(.5,0),new Gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,f=new Gt,d=new N,g=new N,x=new N,m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let S=0;S<=e;S++){let _=n+S*h*s,v=Math.sin(_),E=Math.cos(_);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*v,u.y=t[R].y,u.z=t[R].x*E,o.push(u.x,u.y,u.z),f.x=S/e,f.y=R/(t.length-1),a.push(f.x,f.y);let T=l[3*R+0]*v,A=l[3*R+1],y=l[3*R+0]*E;c.push(T,A,y)}}for(let S=0;S<e;S++)for(let _=0;_<t.length-1;_++){let v=_+S*t.length,E=v,R=v+t.length,T=v+t.length+1,A=v+1;r.push(E,R,A),r.push(T,A,R)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var En=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*f-o;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let _=S+c*p,v=S+c*(p+1),E=S+1+c*(p+1),R=S+1+c*p;d.push(_,v,R),d.push(v,E,R)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xo=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let R=E/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(R+v,1-_),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let _=h[p][S+1],v=h[p][S],E=h[p+1][S],R=h[p+1][S+1];(p!==0||o>0)&&d.push(_,v,R),(p!==n-1||l<Math.PI)&&d.push(v,E,R)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var un=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Si=class i extends Me{constructor(t=new zo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new Gt,h=new N,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),S(),p()}function m(_){h=t.getPointAt(_/e,h);let v=o.normals[_],E=o.binormals[_];for(let R=0;R<=s;R++){let T=R/s*Math.PI*2,A=Math.sin(T),y=-Math.cos(T);l.x=y*v.x+A*E.x,l.y=y*v.y+A*E.y,l.z=y*v.z+A*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let E=(s+1)*(_-1)+(v-1),R=(s+1)*_+(v-1),T=(s+1)*_+v,A=(s+1)*(_-1)+v;g.push(E,R,A),g.push(R,T,A)}}function S(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new uc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var qo=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ye=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dc=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pc=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Za(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function k0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=t,a=2*e-n;break;case zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:o=t,l=2*n-e;break;case zh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+S*o[c+E]+_*o[l+E]+v*o[u+E];return r}},gc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},xc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Za(e,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Za(t.times,Array),values:Za(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case So:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&k0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=tc;var gs=class extends si{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=So;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};vc.prototype.ValueTypeName="color";var _c=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="number";var yc=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends si{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=So;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="vector";var bc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jd=new bc,Sc=class{constructor(t){this.manager=t!==void 0?t:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Dr=class extends Zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Fh=new ye,Qf=new N,td=new N,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qf),td.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(td),e.updateMatrixWorld(),Fh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qh=class extends Zo{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=To*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},$o=class extends Zs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ed=new ye,_o=new N,Nh=new N,Yh=class extends Zo{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_o.setFromMatrixPosition(t.matrixWorld),n.position.copy(_o),Nh.copy(n.position),Nh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nh),n.updateMatrixWorld(),s.makeTranslation(-_o.x,-_o.y,-_o.z),ed.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ed,n.coordinateSystem,n.reversedDepth)}},Fr=class extends Zs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},$s=class extends zs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends Zo{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Zh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ec=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var mu="\\[\\]\\.:\\/",H0=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",V0="[^"+mu.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",gu),W0=/(WCOD+)?/.source.replace("WCOD",V0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),Y0=new RegExp("^"+G0+W0+X0+q0+"$"),Z0=["material","materials","bones","map"],$h=class{constructor(t,e,n){let s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H0,"")}static parseTrackName(t){let e=Y0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=$h;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Py=new Float32Array(1);var nd=new ye,Ko=class{constructor(t,e,n=0,s=1/0){this.ray=new Os(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nd),this}intersectObject(t,e=!0,n=[]){return Kh(t,this,n,e),n.sort(id),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Kh(t[s],this,n,e);return n.sort(id),n}};function id(i,t){return i.distance-t.distance}function Kh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Kh(r[o],t,e,!0)}}function xu(i,t,e,n){let s=$0(n);switch(e){case au:return i*t;case Hc:return i*t/s.components*s.byteLength;case Vc:return i*t/s.components*s.byteLength;case lu:return i*t*2/s.components*s.byteLength;case Gc:return i*t*2/s.components*s.byteLength;case cu:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case Wc:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:case Zc:return Math.max(i,16)*Math.max(t,8)/4;case Xc:case Yc:return Math.max(i,8)*Math.max(t,8)/2;case $c:case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fl:case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $0(i){switch(i){case wi:case iu:return{byteLength:1,components:1};case Ur:case su:case Br:return{byteLength:2,components:1};case zc:case kc:return{byteLength:2,components:4};case vs:case Oc:case fi:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ng(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,xg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tg=`#define PI 3.141592653589793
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
} // validated`,Ag=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rg=`vec3 transformedNormal = objectNormal;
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
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t1=`PhysicalMaterial material;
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
#endif`,e1=`struct PhysicalMaterial {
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
}`,n1=`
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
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
#endif`,s1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f1=`#if defined( USE_POINTS_UV )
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
#endif`,d1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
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
#endif`,_1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w1=`#ifdef USE_NORMALMAP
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
#endif`,T1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H1=`float getShadowMask() {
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
}`,V1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X1=`#ifdef USE_SKINNING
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
#endif`,q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K1=`#ifdef USE_TRANSMISSION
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
#endif`,J1=`#ifdef USE_TRANSMISSION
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:ig,alphahash_pars_fragment:sg,alphamap_fragment:rg,alphamap_pars_fragment:og,alphatest_fragment:ag,alphatest_pars_fragment:cg,aomap_fragment:lg,aomap_pars_fragment:hg,batching_pars_vertex:ug,batching_vertex:fg,begin_vertex:dg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:xg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:yg,clipping_planes_vertex:Mg,color_fragment:bg,color_pars_fragment:Sg,color_pars_vertex:Eg,color_vertex:wg,common:Tg,cube_uv_reflection_fragment:Ag,defaultnormal_vertex:Rg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Ig,emissivemap_fragment:Pg,emissivemap_pars_fragment:Lg,colorspace_fragment:Dg,colorspace_pars_fragment:Fg,envmap_fragment:Ng,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Bg,envmap_pars_vertex:Og,envmap_physical_pars_fragment:$g,envmap_vertex:zg,fog_vertex:kg,fog_pars_vertex:Hg,fog_fragment:Vg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:Xg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Yg,lights_pars_begin:Zg,lights_toon_fragment:Kg,lights_toon_pars_fragment:Jg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:t1,lights_physical_pars_fragment:e1,lights_fragment_begin:n1,lights_fragment_maps:i1,lights_fragment_end:s1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:o1,logdepthbuf_pars_vertex:a1,logdepthbuf_vertex:c1,map_fragment:l1,map_pars_fragment:h1,map_particle_fragment:u1,map_particle_pars_fragment:f1,metalnessmap_fragment:d1,metalnessmap_pars_fragment:p1,morphinstance_vertex:m1,morphcolor_vertex:g1,morphnormal_vertex:x1,morphtarget_pars_vertex:v1,morphtarget_vertex:_1,normal_fragment_begin:y1,normal_fragment_maps:M1,normal_pars_fragment:b1,normal_pars_vertex:S1,normal_vertex:E1,normalmap_pars_fragment:w1,clearcoat_normal_fragment_begin:T1,clearcoat_normal_fragment_maps:A1,clearcoat_pars_fragment:R1,iridescence_pars_fragment:C1,opaque_fragment:I1,packing:P1,premultiplied_alpha_fragment:L1,project_vertex:D1,dithering_fragment:F1,dithering_pars_fragment:N1,roughnessmap_fragment:U1,roughnessmap_pars_fragment:B1,shadowmap_pars_fragment:O1,shadowmap_pars_vertex:z1,shadowmap_vertex:k1,shadowmask_pars_fragment:H1,skinbase_vertex:V1,skinning_pars_vertex:G1,skinning_vertex:W1,skinnormal_vertex:X1,specularmap_fragment:q1,specularmap_pars_fragment:Y1,tonemapping_fragment:Z1,tonemapping_pars_fragment:$1,transmission_fragment:K1,transmission_pars_fragment:J1,uv_pars_fragment:j1,uv_pars_vertex:Q1,uv_vertex:tx,worldpos_vertex:ex,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:cx,depth_frag:lx,distanceRGBA_vert:hx,distanceRGBA_frag:ux,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:vx,meshlambert_frag:_x,meshmatcap_vert:yx,meshmatcap_frag:Mx,meshnormal_vert:bx,meshnormal_frag:Sx,meshphong_vert:Ex,meshphong_frag:wx,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Fx,sprite_frag:Nx},te={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Pi={basic:{uniforms:Dn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:Dn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ce(0)}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:Dn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:Dn([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:Dn([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new ce(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:Dn([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:Dn([te.points,te.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:Dn([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:Dn([te.common,te.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:Dn([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:Dn([te.sprite,te.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distanceRGBA:{uniforms:Dn([te.common,te.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distanceRGBA_vert,fragmentShader:Te.distanceRGBA_frag},shadow:{uniforms:Dn([te.lights,te.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Pi.physical={uniforms:Dn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var yl={r:0,b:0,g:0},tr=new pn,Ux=new ye;function Bx(i,t,e,n,s,r,o){let a=new ce(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,E=g(_);E===null?p(a,l):E&&E.isColor&&(p(E,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===Jo)?(h===void 0&&(h=new de(new hi(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Qs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),tr.copy(v.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(tr)),h.material.toneMapped=Ue.getTransfer(E.colorSpace)!==He,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new de(new En(2,2),new Be({name:"BackgroundMaterial",uniforms:Qs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ue.getTransfer(E.colorSpace)!==He,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(yl,du(i)),n.buffers.color.setClear(yl.r,yl.g,yl.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m,dispose:S}}function Ox(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,P,U,X,et){let F=!1,B=u(X,U,P);r!==B&&(r=B,c(r.object)),F=d(M,X,U,et),F&&g(M,X,U,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(M,P,U,X),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,U){let X=U.wireframe===!0,et=n[M.id];et===void 0&&(et={},n[M.id]=et);let F=et[P.id];F===void 0&&(F={},et[P.id]=F);let B=F[X];return B===void 0&&(B=f(l()),F[X]=B),B}function f(M){let P=[],U=[],X=[];for(let et=0;et<e;et++)P[et]=0,U[et]=0,X[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:X,object:M,attributes:{},index:null}}function d(M,P,U,X){let et=r.attributes,F=P.attributes,B=0,$=U.getAttributes();for(let K in $)if($[K].location>=0){let L=et[K],q=F[K];if(q===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),L===void 0||L.attribute!==q||q&&L.data!==q.data)return!0;B++}return r.attributesNum!==B||r.index!==X}function g(M,P,U,X){let et={},F=P.attributes,B=0,$=U.getAttributes();for(let K in $)if($[K].location>=0){let L=F[K];L===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(L=M.instanceColor));let q={};q.attribute=L,L&&L.data&&(q.data=L.data),et[K]=q,B++}r.attributes=et,r.attributesNum=B,r.index=X}function x(){let M=r.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let U=r.newAttributes,X=r.enabledAttributes,et=r.attributeDivisors;U[M]=1,X[M]===0&&(i.enableVertexAttribArray(M),X[M]=1),et[M]!==P&&(i.vertexAttribDivisor(M,P),et[M]=P)}function S(){let M=r.newAttributes,P=r.enabledAttributes;for(let U=0,X=P.length;U<X;U++)P[U]!==M[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function _(M,P,U,X,et,F,B){B===!0?i.vertexAttribIPointer(M,P,U,et,F):i.vertexAttribPointer(M,P,U,X,et,F)}function v(M,P,U,X){x();let et=X.attributes,F=U.getAttributes(),B=P.defaultAttributeValues;for(let $ in F){let K=F[$];if(K.location>=0){let dt=et[$];if(dt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),dt!==void 0){let L=dt.normalized,q=dt.itemSize,ot=t.get(dt);if(ot===void 0)continue;let Q=ot.buffer,J=ot.type,nt=ot.bytesPerElement,z=J===i.INT||J===i.UNSIGNED_INT||dt.gpuType===Oc;if(dt.isInterleavedBufferAttribute){let st=dt.data,xt=st.stride,Ft=dt.offset;if(st.isInstancedInterleavedBuffer){for(let Y=0;Y<K.locationSize;Y++)p(K.location+Y,st.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Y=0;Y<K.locationSize;Y++)m(K.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Y=0;Y<K.locationSize;Y++)_(K.location+Y,q/K.locationSize,J,L,xt*nt,(Ft+q/K.locationSize*Y)*nt,z)}else{if(dt.isInstancedBufferAttribute){for(let st=0;st<K.locationSize;st++)p(K.location+st,dt.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let st=0;st<K.locationSize;st++)m(K.location+st);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let st=0;st<K.locationSize;st++)_(K.location+st,q/K.locationSize,J,L,q*nt,q/K.locationSize*st*nt,z)}}else if(B!==void 0){let L=B[$];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(K.location,L);break;case 3:i.vertexAttrib3fv(K.location,L);break;case 4:i.vertexAttrib4fv(K.location,L);break;default:i.vertexAttrib1fv(K.location,L)}}}}S()}function E(){A();for(let M in n){let P=n[M];for(let U in P){let X=P[U];for(let et in X)h(X[et].object),delete X[et];delete P[U]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let U in P){let X=P[U];for(let et in X)h(X[et].object),delete X[et];delete P[U]}delete n[M.id]}function T(M){for(let P in n){let U=n[P];if(U[M.id]===void 0)continue;let X=U[M.id];for(let et in X)h(X[et].object),delete X[et];delete U[M.id]}}function A(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function zx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function kx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ri&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==wi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fi&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:E,maxSamples:R}}function Hx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,_=S*4,v=p.clippingState||null;l.value=v,v=h(g,f,_,d);for(let E=0;E!==_;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Vx(i){let t=new WeakMap;function e(o,a){return a===Nc?o.mapping=Ks:a===Uc&&(o.mapping=Js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nc||a===Uc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new rc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hr=4,Qd=[.125,.215,.35,.446,.526,.582],ir=20,vu=new $s,tp=new ce,_u=null,yu=0,Mu=0,bu=!1,nr=(1+Math.sqrt(5))/2,kr=1/nr,ep=[new N(-nr,kr,0),new N(nr,kr,0),new N(-kr,0,nr),new N(kr,0,nr),new N(0,nr,-kr),new N(0,nr,kr),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Gx=new N,Sl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gx}=r;_u=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_u,yu,Mu),this._renderer.xr.enabled=bu,t.scissorTest=!1,Ml(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_u=this._renderer.getRenderTarget(),yu=this._renderer.getActiveCubeFace(),Mu=this._renderer.getActiveMipmapLevel(),bu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:Br,format:ri,colorSpace:qn,depthBuffer:!1},s=np(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=np(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wx(r)),this._blurMaterial=Xx(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,vu)}_sceneToCubeUV(t,e,n,s,r){let l=new bn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(tp),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Sn({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),m=new de(new hi,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(tp),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;Ml(s,v*E,_>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ks||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ip());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ml(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,vu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ep[(s-r-1)%ep.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new de(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ir-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ir;m>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ir}`);let p=[],S=0;for(let T=0;T<ir;++T){let A=T/x,y=Math.exp(-A*A/2);p.push(y),T===0?S+=y:T<m&&(S+=2*y)}for(let T=0;T<p.length;T++)p[T]=p[T]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],E=3*v*(s>_-Hr?s-_+Hr:0),R=4*(this._cubeSize-v);Ml(e,E,R,3*v,2*v),l.setRenderTarget(e),l.render(u,vu)}};function Wx(i){let t=[],e=[],n=[],s=i,r=i-Hr+1+Qd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Hr?l=Qd[o-i+Hr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let R=0;R<d;R++){let T=R%3*2/3-1,A=R>2?0:-1,y=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];S.set(y,x*g*R),_.set(f,m*g*R);let M=[R,R,R,R,R,R];v.set(M,p*g*R)}let E=new Me;E.setAttribute("position",new Ee(S,x)),E.setAttribute("uv",new Ee(_,m)),E.setAttribute("faceIndex",new Ee(v,p)),t.push(E),s>Hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function np(i,t,e){let n=new Ai(i,t,e);return n.texture.mapping=Jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ml(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Xx(i,t,e){let n=new Float32Array(ir),s=new N(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function ip(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function sp(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Lu(){return`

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
	`}function qx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Nc||l===Uc,h=l===Ks||l===Js;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Sl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Sl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Yx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zx(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let _=0,v=S.length;_<v;_+=3){let E=S[_+0],R=S[_+1],T=S[_+2];f.push(E,R,R,T,T,E)}}else if(g!==void 0){let S=g.array;x=g.version;for(let _=0,v=S.length/3-1;_<v;_+=3){let E=_+0,R=_+1,T=_+2;f.push(E,R,R,T,T,E)}}else return;let m=new(fu(f)?Io:Co)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function $x(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jx(i,t,e){let n=new WeakMap,s=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*E*4*u),T=new Ro(R,v,E,u);T.type=fi,T.needsUpdate=!0;let A=_*4;for(let M=0;M<u;M++){let P=m[M],U=p[M],X=S[M],et=v*E*4*M;for(let F=0;F<P.count;F++){let B=F*A;d===!0&&(s.fromBufferAttribute(P,F),R[et+B+0]=s.x,R[et+B+1]=s.y,R[et+B+2]=s.z,R[et+B+3]=0),g===!0&&(s.fromBufferAttribute(U,F),R[et+B+4]=s.x,R[et+B+5]=s.y,R[et+B+6]=s.z,R[et+B+7]=0),x===!0&&(s.fromBufferAttribute(X,F),R[et+B+8]=s.x,R[et+B+9]=s.y,R[et+B+10]=s.z,R[et+B+11]=X.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Gt(v,E)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function jx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Sp=new Cn,rp=new Do(1,1),Ep=new Ro,wp=new ic,Tp=new Po,op=[],ap=[],cp=new Float32Array(16),lp=new Float32Array(9),hp=new Float32Array(4);function Gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wl(i,t){let e=ap[t];e===void 0&&(e=new Int32Array(t),ap[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),gn(e,n)}}function sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;lp.set(n),i.uniformMatrix3fv(this.addr,!1,lp),gn(e,n)}}function rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),gn(e,n)}}function ov(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function hv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rp.compareFunction=hu,r=rp):r=Sp,e.setTexture2D(t||r,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wp,s)}function gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Tp,s)}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ep,s)}function vv(i){switch(i){case 5126:return Qx;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return cv;case 35669:case 35673:return lv;case 5125:return hv;case 36294:return uv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}function _v(i,t){i.uniform1fv(this.addr,t)}function yv(i,t){let e=Gr(t,this.size,2);i.uniform2fv(this.addr,e)}function Mv(i,t){let e=Gr(t,this.size,3);i.uniform3fv(this.addr,e)}function bv(i,t){let e=Gr(t,this.size,4);i.uniform4fv(this.addr,e)}function Sv(i,t){let e=Gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ev(i,t){let e=Gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wv(i,t){let e=Gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tv(i,t){i.uniform1iv(this.addr,t)}function Av(i,t){i.uniform2iv(this.addr,t)}function Rv(i,t){i.uniform3iv(this.addr,t)}function Cv(i,t){i.uniform4iv(this.addr,t)}function Iv(i,t){i.uniform1uiv(this.addr,t)}function Pv(i,t){i.uniform2uiv(this.addr,t)}function Lv(i,t){i.uniform3uiv(this.addr,t)}function Dv(i,t){i.uniform4uiv(this.addr,t)}function Fv(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sp,r[o])}function Nv(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wp,r[o])}function Uv(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Tp,r[o])}function Bv(i,t,e){let n=this.cache,s=t.length,r=wl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ep,r[o])}function Ov(i){switch(i){case 5126:return _v;case 35664:return yv;case 35665:return Mv;case 35666:return bv;case 35674:return Sv;case 35675:return Ev;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Iv;case 36294:return Pv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Fv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Bv}}var Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vv(e.type)}},wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ov(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function up(i,t){i.seq.push(t),i.map[t.id]=t}function zv(i,t,e){let n=i.name,s=n.length;for(Su.lastIndex=0;;){let r=Su.exec(n),o=Su.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){up(e,c===void 0?new Eu(a,i,t):new wu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Tu(a),up(e,u)),e=u}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);zv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function fp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var kv=37297,Hv=0;function Vv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var dp=new we;function Gv(i){Ue._getMatrix(dp,Ue.workingColorSpace,i);let t=`mat3( ${dp.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vv(i.getShaderSource(t),a)}else return r}function Wv(i,t){let e=Gv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xv(i,t){let e;switch(t){case Td:e="Linear";break;case Ad:e="Reinhard";break;case Rd:e="Cineon";break;case Cd:e="ACESFilmic";break;case Pd:e="AgX";break;case Fc:e="Neutral";break;case Id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bl=new N;function qv(){Ue.getLuminanceCoefficients(bl);let i=bl.x.toFixed(4),t=bl.y.toFixed(4),e=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function Zv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $v(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ia(i){return i!==""}function mp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(Kv,jv)}var Jv=new Map;function jv(i,t){let e=Te[t];if(e===void 0){let n=Jv.get(t);if(n!==void 0)e=Te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Au(e)}var Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xp(i){return i.replace(Qv,t_)}function t_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function e_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ci&&(t="SHADOWMAP_TYPE_VSM"),t}function n_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ks:case Js:t="ENVMAP_TYPE_CUBE";break;case Jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Js:t="ENVMAP_MODE_REFRACTION";break}return t}function s_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ed:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function r_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function o_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=e_(e),c=n_(e),h=i_(e),u=s_(e),f=r_(e),d=Yv(e),g=Zv(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ia).join(`
`),p.length>0&&(p+=`
`)):(m=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),p=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Te.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Xv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,Wv("linearToOutputTexel",e.outputColorSpace),qv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),o=Au(o),o=mp(o,e),o=gp(o,e),a=Au(a),a=mp(a,e),a=gp(a,e),o=xp(o),a=xp(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=S+m+o,v=S+p+a,E=fp(s,s.VERTEX_SHADER,_),R=fp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(E)||"",et=s.getShaderInfoLog(R)||"",F=U.trim(),B=X.trim(),$=et.trim(),K=!0,dt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,R);else{let L=pp(s,E,"vertex"),q=pp(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+L+`
`+q)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||$==="")&&(dt=!1);dt&&(P.diagnostics={runnable:K,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(E),s.deleteShader(R),A=new Vr(s,x),y=$v(s,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,kv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=R,this}var a_=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=a_++,this.code=t,this.usedTimes=0}};function c_(i,t,e,n,s,r,o){let a=new Rr,l=new Ru,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,P,U,X){let et=U.fog,F=X.geometry,B=y.isMeshStandardMaterial?U.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),K=$&&$.mapping===Jo?$.image.height:null,dt=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let L=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=L!==void 0?L.length:0,ot=0;F.morphAttributes.position!==void 0&&(ot=1),F.morphAttributes.normal!==void 0&&(ot=2),F.morphAttributes.color!==void 0&&(ot=3);let Q,J,nt,z;if(dt){let Se=Pi[dt];Q=Se.vertexShader,J=Se.fragmentShader}else Q=y.vertexShader,J=y.fragmentShader,l.update(y),nt=l.getVertexShaderID(y),z=l.getFragmentShaderID(y);let st=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ft=X.isInstancedMesh===!0,Y=X.isBatchedMesh===!0,at=!!y.map,_t=!!y.matcap,C=!!$,V=!!y.aoMap,Z=!!y.lightMap,ht=!!y.bumpMap,pt=!!y.normalMap,Tt=!!y.displacementMap,bt=!!y.emissiveMap,ut=!!y.metalnessMap,Lt=!!y.roughnessMap,ne=y.anisotropy>0,I=y.clearcoat>0,b=y.dispersion>0,W=y.iridescence>0,ft=y.sheen>0,Dt=y.transmission>0,vt=ne&&!!y.anisotropyMap,ee=I&&!!y.clearcoatMap,Vt=I&&!!y.clearcoatNormalMap,se=I&&!!y.clearcoatRoughnessMap,$t=W&&!!y.iridescenceMap,Nt=W&&!!y.iridescenceThicknessMap,lt=ft&&!!y.sheenColorMap,It=ft&&!!y.sheenRoughnessMap,Ut=!!y.specularMap,wt=!!y.specularColorMap,oe=!!y.specularIntensityMap,k=Dt&&!!y.transmissionMap,Ot=Dt&&!!y.thicknessMap,zt=!!y.gradientMap,qt=!!y.alphaMap,Ht=y.alphaTest>0,Mt=!!y.alphaHash,Qt=!!y.extensions,fe=Ei;y.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Ne={shaderID:dt,shaderType:y.type,shaderName:y.name,vertexShader:Q,fragmentShader:J,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Y,batchingColor:Y&&X._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&X.instanceColor!==null,instancingMorph:Ft&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:qn,alphaToCoverage:!!y.alphaToCoverage,map:at,matcap:_t,envMap:C,envMapMode:C&&$.mapping,envMapCubeUVHeight:K,aoMap:V,lightMap:Z,bumpMap:ht,normalMap:pt,displacementMap:f&&Tt,emissiveMap:bt,normalMapObjectSpace:pt&&y.normalMapType===Ud,normalMapTangentSpace:pt&&y.normalMapType===_l,metalnessMap:ut,roughnessMap:Lt,anisotropy:ne,anisotropyMap:vt,clearcoat:I,clearcoatMap:ee,clearcoatNormalMap:Vt,clearcoatRoughnessMap:se,dispersion:b,iridescence:W,iridescenceMap:$t,iridescenceThicknessMap:Nt,sheen:ft,sheenColorMap:lt,sheenRoughnessMap:It,specularMap:Ut,specularColorMap:wt,specularIntensityMap:oe,transmission:Dt,transmissionMap:k,thicknessMap:Ot,gradientMap:zt,opaque:y.transparent===!1&&y.blending===Us&&y.alphaToCoverage===!1,alphaMap:qt,alphaTest:Ht,alphaHash:Mt,combine:y.combine,mapUv:at&&x(y.map.channel),aoMapUv:V&&x(y.aoMap.channel),lightMapUv:Z&&x(y.lightMap.channel),bumpMapUv:ht&&x(y.bumpMap.channel),normalMapUv:pt&&x(y.normalMap.channel),displacementMapUv:Tt&&x(y.displacementMap.channel),emissiveMapUv:bt&&x(y.emissiveMap.channel),metalnessMapUv:ut&&x(y.metalnessMap.channel),roughnessMapUv:Lt&&x(y.roughnessMap.channel),anisotropyMapUv:vt&&x(y.anisotropyMap.channel),clearcoatMapUv:ee&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(y.sheenRoughnessMap.channel),specularMapUv:Ut&&x(y.specularMap.channel),specularColorMapUv:wt&&x(y.specularColorMap.channel),specularIntensityMapUv:oe&&x(y.specularIntensityMap.channel),transmissionMapUv:k&&x(y.transmissionMap.channel),thicknessMapUv:Ot&&x(y.thicknessMap.channel),alphaMapUv:qt&&x(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pt||ne),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!F.attributes.uv&&(at||qt),fog:!!et,useFog:y.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:X.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:at&&y.map.isVideoTexture===!0&&Ue.getTransfer(y.map.colorSpace)===He,decodeVideoTextureEmissive:bt&&y.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(y.emissiveMap.colorSpace)===He,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ii,flipSided:y.side===zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&y.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)M.push(P),M.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(S(M,y),_(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function S(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let M=g[y.type],P;if(M){let U=Pi[M];P=Yd.clone(U.uniforms)}else P=y.uniforms;return P}function E(y,M){let P;for(let U=0,X=h.length;U<X;U++){let et=h[U];if(et.cacheKey===M){P=et,++P.usedTimes;break}}return P===void 0&&(P=new o_(i,M,y,r),h.push(P)),P}function R(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function T(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:R,releaseShaderCache:T,programs:h,dispose:A}}function l_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||h_),n.length>1&&n.sort(f||_p),s.length>1&&s.sort(f||_p)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function u_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yp,i.set(n,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function f_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new ce};break;case"SpotLight":e={position:new N,direction:new N,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function d_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var p_=0;function m_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g_(i){let t=new f_,e=d_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new ye,o=new ye;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,_=0,v=0,E=0,R=0,T=0;c.sort(m_);for(let y=0,M=c.length;y<M;y++){let P=c[y],U=P.color,X=P.intensity,et=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*X,u+=U.g*X,f+=U.b*X;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],X);T++}else if(P.isDirectionalLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,K=e.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=P.shadow.matrix,S++}n.directional[d]=B,d++}else if(P.isSpotLight){let B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(U).multiplyScalar(X),B.distance=et,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[x]=B;let $=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,$.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[x]=$.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=F,v++}x++}else if(P.isRectAreaLight){let B=t.get(P);B.color.copy(U).multiplyScalar(X),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let $=P.shadow,K=e.get(P);K.shadowIntensity=$.intensity,K.shadowBias=$.bias,K.shadowNormalBias=$.normalBias,K.shadowRadius=$.radius,K.shadowMapSize=$.mapSize,K.shadowCameraNear=$.camera.near,K.shadowCameraFar=$.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(X),B.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==S||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==E||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+E-R,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=S,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=E,A.numLightProbes=T,n.version=p_++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Mp(i){let t=new g_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function x_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mp(i),t.set(s,[a])):r>=o.length?(a=new Mp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`;function y_(i,t,e){let n=new Ir,s=new Gt,r=new Gt,o=new Re,a=new dc({depthPacking:Nd}),l=new pc,c={},h=e.maxTextureSize,u={[Wi]:zn,[zn]:Wi,[Ii]:Ii},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:v_,fragmentShader:__}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let p=this.type;this.render=function(R,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Yi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let X=p!==Ci&&this.type===Ci,et=p===Ci&&this.type!==Ci;for(let F=0,B=R.length;F<B;F++){let $=R[F],K=$.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let dt=K.getFrameExtents();if(s.multiply(dt),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,K.mapSize.y=r.y)),K.map===null||X===!0||et===!0){let q=this.type!==Ci?{minFilter:Wn,magFilter:Wn}:{};K.map!==null&&K.map.dispose(),K.map=new Ai(s.x,s.y,q),K.map.texture.name=$.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let L=K.getViewportCount();for(let q=0;q<L;q++){let ot=K.getViewport(q);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),U.viewport(o),K.updateMatrices($,q),n=K.getFrustum(),v(T,A,K.camera,$,this.type)}K.isPointLightShadow!==!0&&this.type===Ci&&S(K,A),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,P)};function S(R,T){let A=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ai(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(T,null,A,d,x,null)}function _(R,T,A,y){let M=null,P=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)M=P;else if(M=A.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=M.uuid,X=T.uuid,et=c[U];et===void 0&&(et={},c[U]=et);let F=et[X];F===void 0&&(F=M.clone(),et[X]=F,T.addEventListener("dispose",E)),M=F}if(M.visible=T.visible,M.wireframe=T.wireframe,y===Ci?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=A}return M}function v(R,T,A,y,M){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Ci)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let X=t.update(R),et=R.material;if(Array.isArray(et)){let F=X.groups;for(let B=0,$=F.length;B<$;B++){let K=F[B],dt=et[K.materialIndex];if(dt&&dt.visible){let L=_(R,dt,y,M);R.onBeforeShadow(i,R,T,A,X,L,K),i.renderBufferDirect(A,null,X,L,R,K),R.onAfterShadow(i,R,T,A,X,L,K)}}}else if(et.visible){let F=_(R,et,y,M);R.onBeforeShadow(i,R,T,A,X,F,null),i.renderBufferDirect(A,null,X,F,R,null),R.onAfterShadow(i,R,T,A,X,F,null)}}let U=R.children;for(let X=0,et=U.length;X<et;X++)v(U[X],T,A,y,M)}function E(R){R.target.removeEventListener("dispose",E);for(let A in c){let y=c[A],M=R.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var M_={[Tc]:Ac,[Rc]:Pc,[Cc]:Lc,[Bs]:Ic,[Ac]:Tc,[Pc]:Rc,[Lc]:Cc,[Ic]:Bs};function b_(i,t){function e(){let k=!1,Ot=new Re,zt=null,qt=new Re(0,0,0,0);return{setMask:function(Ht){zt!==Ht&&!k&&(i.colorMask(Ht,Ht,Ht,Ht),zt=Ht)},setLocked:function(Ht){k=Ht},setClear:function(Ht,Mt,Qt,fe,Ne){Ne===!0&&(Ht*=fe,Mt*=fe,Qt*=fe),Ot.set(Ht,Mt,Qt,fe),qt.equals(Ot)===!1&&(i.clearColor(Ht,Mt,Qt,fe),qt.copy(Ot))},reset:function(){k=!1,zt=null,qt.set(-1,0,0,0)}}}function n(){let k=!1,Ot=!1,zt=null,qt=null,Ht=null;return{setReversed:function(Mt){if(Ot!==Mt){let Qt=t.get("EXT_clip_control");Mt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),Ot=Mt;let fe=Ht;Ht=null,this.setClear(fe)}},getReversed:function(){return Ot},setTest:function(Mt){Mt?st(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Mt){zt!==Mt&&!k&&(i.depthMask(Mt),zt=Mt)},setFunc:function(Mt){if(Ot&&(Mt=M_[Mt]),qt!==Mt){switch(Mt){case Tc:i.depthFunc(i.NEVER);break;case Ac:i.depthFunc(i.ALWAYS);break;case Rc:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Ic:i.depthFunc(i.GEQUAL);break;case Pc:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qt=Mt}},setLocked:function(Mt){k=Mt},setClear:function(Mt){Ht!==Mt&&(Ot&&(Mt=1-Mt),i.clearDepth(Mt),Ht=Mt)},reset:function(){k=!1,zt=null,qt=null,Ht=null,Ot=!1}}}function s(){let k=!1,Ot=null,zt=null,qt=null,Ht=null,Mt=null,Qt=null,fe=null,Ne=null;return{setTest:function(Se){k||(Se?st(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Se){Ot!==Se&&!k&&(i.stencilMask(Se),Ot=Se)},setFunc:function(Se,nn,Rn){(zt!==Se||qt!==nn||Ht!==Rn)&&(i.stencilFunc(Se,nn,Rn),zt=Se,qt=nn,Ht=Rn)},setOp:function(Se,nn,Rn){(Mt!==Se||Qt!==nn||fe!==Rn)&&(i.stencilOp(Se,nn,Rn),Mt=Se,Qt=nn,fe=Rn)},setLocked:function(Se){k=Se},setClear:function(Se){Ne!==Se&&(i.clearStencil(Se),Ne=Se)},reset:function(){k=!1,Ot=null,zt=null,qt=null,Ht=null,Mt=null,Qt=null,fe=null,Ne=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,_=null,v=null,E=null,R=null,T=new ce(0,0,0),A=0,y=!1,M=null,P=null,U=null,X=null,et=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),B=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),B=$>=2);let dt=null,L={},q=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),Q=new Re().fromArray(q),J=new Re().fromArray(ot);function nt(k,Ot,zt,qt){let Ht=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(k,Mt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<zt;Qt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,Ht):i.texImage2D(Ot+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ht);return Mt}let z={};z[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Bs),ht(!1),pt(Jh),st(i.CULL_FACE),V(Yi);function st(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function xt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ft(k,Ot){return u[k]!==Ot?(i.bindFramebuffer(k,Ot),u[k]=Ot,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ot),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Y(k,Ot){let zt=d,qt=!1;if(k){zt=f.get(Ot),zt===void 0&&(zt=[],f.set(Ot,zt));let Ht=k.textures;if(zt.length!==Ht.length||zt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Qt=Ht.length;Mt<Qt;Mt++)zt[Mt]=i.COLOR_ATTACHMENT0+Mt;zt.length=Ht.length,qt=!0}}else zt[0]!==i.BACK&&(zt[0]=i.BACK,qt=!0);qt&&i.drawBuffers(zt)}function at(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let _t={[fs]:i.FUNC_ADD,[ad]:i.FUNC_SUBTRACT,[cd]:i.FUNC_REVERSE_SUBTRACT};_t[ld]=i.MIN,_t[hd]=i.MAX;let C={[ud]:i.ZERO,[fd]:i.ONE,[dd]:i.SRC_COLOR,[Ka]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[xd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[Ja]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[bd]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function V(k,Ot,zt,qt,Ht,Mt,Qt,fe,Ne,Se){if(k===Yi){x===!0&&(xt(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),k!==od){if(k!==m||Se!==y){if((p!==fs||v!==fs)&&(i.blendEquation(i.FUNC_ADD),p=fs,v=fs),Se)switch(k){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qh:i.blendFunc(i.ONE,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,_=null,E=null,R=null,T.set(0,0,0),A=0,m=k,y=Se}return}Ht=Ht||Ot,Mt=Mt||zt,Qt=Qt||qt,(Ot!==p||Ht!==v)&&(i.blendEquationSeparate(_t[Ot],_t[Ht]),p=Ot,v=Ht),(zt!==S||qt!==_||Mt!==E||Qt!==R)&&(i.blendFuncSeparate(C[zt],C[qt],C[Mt],C[Qt]),S=zt,_=qt,E=Mt,R=Qt),(fe.equals(T)===!1||Ne!==A)&&(i.blendColor(fe.r,fe.g,fe.b,Ne),T.copy(fe),A=Ne),m=k,y=!1}function Z(k,Ot){k.side===Ii?xt(i.CULL_FACE):st(i.CULL_FACE);let zt=k.side===zn;Ot&&(zt=!zt),ht(zt),k.blending===Us&&k.transparent===!1?V(Yi):V(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let qt=k.stencilWrite;a.setTest(qt),qt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),bt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function pt(k){k!==sd?(st(i.CULL_FACE),k!==P&&(k===Jh?i.cullFace(i.BACK):k===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),P=k}function Tt(k){k!==U&&(B&&i.lineWidth(k),U=k)}function bt(k,Ot,zt){k?(st(i.POLYGON_OFFSET_FILL),(X!==Ot||et!==zt)&&(i.polygonOffset(Ot,zt),X=Ot,et=zt)):xt(i.POLYGON_OFFSET_FILL)}function ut(k){k?st(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Lt(k){k===void 0&&(k=i.TEXTURE0+F-1),dt!==k&&(i.activeTexture(k),dt=k)}function ne(k,Ot,zt){zt===void 0&&(dt===null?zt=i.TEXTURE0+F-1:zt=dt);let qt=L[zt];qt===void 0&&(qt={type:void 0,texture:void 0},L[zt]=qt),(qt.type!==k||qt.texture!==Ot)&&(dt!==zt&&(i.activeTexture(zt),dt=zt),i.bindTexture(k,Ot||z[k]),qt.type=k,qt.texture=Ot)}function I(){let k=L[dt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function se(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(k){Q.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Q.copy(k))}function It(k){J.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function Ut(k,Ot){let zt=c.get(Ot);zt===void 0&&(zt=new WeakMap,c.set(Ot,zt));let qt=zt.get(k);qt===void 0&&(qt=i.getUniformBlockIndex(Ot,k.name),zt.set(k,qt))}function wt(k,Ot){let qt=c.get(Ot).get(k);l.get(Ot)!==qt&&(i.uniformBlockBinding(Ot,qt,k.__bindingPointIndex),l.set(Ot,qt))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},dt=null,L={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,_=null,v=null,E=null,R=null,T=new ce(0,0,0),A=0,y=!1,M=null,P=null,U=null,X=null,et=null,Q.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:xt,bindFramebuffer:Ft,drawBuffers:Y,useProgram:at,setBlending:V,setMaterial:Z,setFlipSided:ht,setCullFace:pt,setLineWidth:Tt,setPolygonOffset:bt,setScissorTest:ut,activeTexture:Lt,bindTexture:ne,unbindTexture:I,compressedTexImage2D:b,compressedTexImage3D:W,texImage2D:$t,texImage3D:Nt,updateUBOMapping:Ut,uniformBlockBinding:wt,texStorage2D:Vt,texStorage3D:se,texSubImage2D:ft,texSubImage3D:Dt,compressedTexSubImage2D:vt,compressedTexSubImage3D:ee,scissor:lt,viewport:It,reset:oe}}function S_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return d?new OffscreenCanvas(I,b):Ao("canvas")}function x(I,b,W){let ft=1,Dt=ne(I);if((Dt.width>W||Dt.height>W)&&(ft=W/Math.max(Dt.width,Dt.height)),ft<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let vt=Math.floor(ft*Dt.width),ee=Math.floor(ft*Dt.height);u===void 0&&(u=g(vt,ee));let Vt=b?g(vt,ee):u;return Vt.width=vt,Vt.height=ee,Vt.getContext("2d").drawImage(I,0,0,vt,ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Dt.width+"x"+Dt.height+") to ("+vt+"x"+ee+")."),Vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Dt.width+"x"+Dt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,b,W,ft,Dt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt=b;if(b===i.RED&&(W===i.FLOAT&&(vt=i.R32F),W===i.HALF_FLOAT&&(vt=i.R16F),W===i.UNSIGNED_BYTE&&(vt=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(vt=i.R8UI),W===i.UNSIGNED_SHORT&&(vt=i.R16UI),W===i.UNSIGNED_INT&&(vt=i.R32UI),W===i.BYTE&&(vt=i.R8I),W===i.SHORT&&(vt=i.R16I),W===i.INT&&(vt=i.R32I)),b===i.RG&&(W===i.FLOAT&&(vt=i.RG32F),W===i.HALF_FLOAT&&(vt=i.RG16F),W===i.UNSIGNED_BYTE&&(vt=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(vt=i.RG8UI),W===i.UNSIGNED_SHORT&&(vt=i.RG16UI),W===i.UNSIGNED_INT&&(vt=i.RG32UI),W===i.BYTE&&(vt=i.RG8I),W===i.SHORT&&(vt=i.RG16I),W===i.INT&&(vt=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),W===i.UNSIGNED_INT&&(vt=i.RGB32UI),W===i.BYTE&&(vt=i.RGB8I),W===i.SHORT&&(vt=i.RGB16I),W===i.INT&&(vt=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),W===i.UNSIGNED_INT&&(vt=i.RGBA32UI),W===i.BYTE&&(vt=i.RGBA8I),W===i.SHORT&&(vt=i.RGBA16I),W===i.INT&&(vt=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),b===i.RGBA){let ee=Dt?Eo:Ue.getTransfer(ft);W===i.FLOAT&&(vt=i.RGBA32F),W===i.HALF_FLOAT&&(vt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(vt=ee===He?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function v(I,b){let W;return I?b===null||b===vs||b===Or?W=i.DEPTH24_STENCIL8:b===fi?W=i.DEPTH32F_STENCIL8:b===Ur&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vs||b===Or?W=i.DEPTH_COMPONENT24:b===fi?W=i.DEPTH_COMPONENT32F:b===Ur&&(W=i.DEPTH_COMPONENT16),W}function E(I,b){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Wn&&I.minFilter!==Xn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function R(I){let b=I.target;b.removeEventListener("dispose",R),A(b),b.isVideoTexture&&h.delete(b)}function T(I){let b=I.target;b.removeEventListener("dispose",T),M(b)}function A(I){let b=n.get(I);if(b.__webglInit===void 0)return;let W=I.source,ft=f.get(W);if(ft){let Dt=ft[b.__cacheKey];Dt.usedTimes--,Dt.usedTimes===0&&y(I),Object.keys(ft).length===0&&f.delete(W)}n.remove(I)}function y(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let W=I.source,ft=f.get(W);delete ft[b.__cacheKey],o.memory.textures--}function M(I){let b=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(b.__webglFramebuffer[ft]))for(let Dt=0;Dt<b.__webglFramebuffer[ft].length;Dt++)i.deleteFramebuffer(b.__webglFramebuffer[ft][Dt]);else i.deleteFramebuffer(b.__webglFramebuffer[ft]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ft])}else{if(Array.isArray(b.__webglFramebuffer))for(let ft=0;ft<b.__webglFramebuffer.length;ft++)i.deleteFramebuffer(b.__webglFramebuffer[ft]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ft=0;ft<b.__webglColorRenderbuffer.length;ft++)b.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ft]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=I.textures;for(let ft=0,Dt=W.length;ft<Dt;ft++){let vt=n.get(W[ft]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(W[ft])}n.remove(I)}let P=0;function U(){P=0}function X(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function et(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function F(I,b){let W=n.get(I);if(I.isVideoTexture&&ut(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let ft=I.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(W,I,b);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function B(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){z(W,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function $(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){z(W,I,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function K(I,b){let W=n.get(I);if(I.version>0&&W.__version!==I.version){st(W,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let dt={[ja]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},L={[Wn]:i.NEAREST,[Dd]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[Bc]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},q={[Bd]:i.NEVER,[Gd]:i.ALWAYS,[Od]:i.LESS,[hu]:i.LEQUAL,[zd]:i.EQUAL,[Vd]:i.GEQUAL,[kd]:i.GREATER,[Hd]:i.NOTEQUAL};function ot(I,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Xn||b.magFilter===Bc||b.magFilter===jo||b.magFilter===ui||b.minFilter===Xn||b.minFilter===Bc||b.minFilter===jo||b.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,dt[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,dt[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,dt[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,L[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,L[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wn||b.minFilter!==jo&&b.minFilter!==ui||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Q(I,b){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",R));let ft=b.source,Dt=f.get(ft);Dt===void 0&&(Dt={},f.set(ft,Dt));let vt=et(b);if(vt!==I.__cacheKey){Dt[vt]===void 0&&(Dt[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Dt[vt].usedTimes++;let ee=Dt[I.__cacheKey];ee!==void 0&&(Dt[I.__cacheKey].usedTimes--,ee.usedTimes===0&&y(b)),I.__cacheKey=vt,I.__webglTexture=Dt[vt].texture}return W}function J(I,b,W){return Math.floor(Math.floor(I/W)/b)}function nt(I,b,W,ft){let vt=I.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,ft,b.data);else{vt.sort((Nt,lt)=>Nt.start-lt.start);let ee=0;for(let Nt=1;Nt<vt.length;Nt++){let lt=vt[ee],It=vt[Nt],Ut=lt.start+lt.count,wt=J(It.start,b.width,4),oe=J(lt.start,b.width,4);It.start<=Ut+1&&wt===oe&&J(It.start+It.count-1,b.width,4)===wt?lt.count=Math.max(lt.count,It.start+It.count-lt.start):(++ee,vt[ee]=It)}vt.length=ee+1;let Vt=i.getParameter(i.UNPACK_ROW_LENGTH),se=i.getParameter(i.UNPACK_SKIP_PIXELS),$t=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Nt=0,lt=vt.length;Nt<lt;Nt++){let It=vt[Nt],Ut=Math.floor(It.start/4),wt=Math.ceil(It.count/4),oe=Ut%b.width,k=Math.floor(Ut/b.width),Ot=wt,zt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,oe,k,Ot,zt,W,ft,b.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,se),i.pixelStorei(i.UNPACK_SKIP_ROWS,$t)}}function z(I,b,W){let ft=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ft=i.TEXTURE_3D);let Dt=Q(I,b),vt=b.source;e.bindTexture(ft,I.__webglTexture,i.TEXTURE0+W);let ee=n.get(vt);if(vt.version!==ee.__version||Dt===!0){e.activeTexture(i.TEXTURE0+W);let Vt=Ue.getPrimaries(Ue.workingColorSpace),se=b.colorSpace===Zi?null:Ue.getPrimaries(b.colorSpace),$t=b.colorSpace===Zi||Vt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Nt=x(b.image,!1,s.maxTextureSize);Nt=Lt(b,Nt);let lt=r.convert(b.format,b.colorSpace),It=r.convert(b.type),Ut=_(b.internalFormat,lt,It,b.colorSpace,b.isVideoTexture);ot(ft,b);let wt,oe=b.mipmaps,k=b.isVideoTexture!==!0,Ot=ee.__version===void 0||Dt===!0,zt=vt.dataReady,qt=E(b,Nt);if(b.isDepthTexture)Ut=v(b.format===zr,b.type),Ot&&(k?e.texStorage2D(i.TEXTURE_2D,1,Ut,Nt.width,Nt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,Nt.width,Nt.height,0,lt,It,null));else if(b.isDataTexture)if(oe.length>0){k&&Ot&&e.texStorage2D(i.TEXTURE_2D,qt,Ut,oe[0].width,oe[0].height);for(let Ht=0,Mt=oe.length;Ht<Mt;Ht++)wt=oe[Ht],k?zt&&e.texSubImage2D(i.TEXTURE_2D,Ht,0,0,wt.width,wt.height,lt,It,wt.data):e.texImage2D(i.TEXTURE_2D,Ht,Ut,wt.width,wt.height,0,lt,It,wt.data);b.generateMipmaps=!1}else k?(Ot&&e.texStorage2D(i.TEXTURE_2D,qt,Ut,Nt.width,Nt.height),zt&&nt(b,Nt,lt,It)):e.texImage2D(i.TEXTURE_2D,0,Ut,Nt.width,Nt.height,0,lt,It,Nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Ut,oe[0].width,oe[0].height,Nt.depth);for(let Ht=0,Mt=oe.length;Ht<Mt;Ht++)if(wt=oe[Ht],b.format!==ri)if(lt!==null)if(k){if(zt)if(b.layerUpdates.size>0){let Qt=xu(wt.width,wt.height,b.format,b.type);for(let fe of b.layerUpdates){let Ne=wt.data.subarray(fe*Qt/wt.data.BYTES_PER_ELEMENT,(fe+1)*Qt/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ht,0,0,fe,wt.width,wt.height,1,lt,Ne)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ht,0,0,0,wt.width,wt.height,Nt.depth,lt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ht,Ut,wt.width,wt.height,Nt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ht,0,0,0,wt.width,wt.height,Nt.depth,lt,It,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ht,Ut,wt.width,wt.height,Nt.depth,0,lt,It,wt.data)}else{k&&Ot&&e.texStorage2D(i.TEXTURE_2D,qt,Ut,oe[0].width,oe[0].height);for(let Ht=0,Mt=oe.length;Ht<Mt;Ht++)wt=oe[Ht],b.format!==ri?lt!==null?k?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ht,0,0,wt.width,wt.height,lt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ht,Ut,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?zt&&e.texSubImage2D(i.TEXTURE_2D,Ht,0,0,wt.width,wt.height,lt,It,wt.data):e.texImage2D(i.TEXTURE_2D,Ht,Ut,wt.width,wt.height,0,lt,It,wt.data)}else if(b.isDataArrayTexture)if(k){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Ut,Nt.width,Nt.height,Nt.depth),zt)if(b.layerUpdates.size>0){let Ht=xu(Nt.width,Nt.height,b.format,b.type);for(let Mt of b.layerUpdates){let Qt=Nt.data.subarray(Mt*Ht/Nt.data.BYTES_PER_ELEMENT,(Mt+1)*Ht/Nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,Nt.width,Nt.height,1,lt,It,Qt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Nt.width,Nt.height,Nt.depth,lt,It,Nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,Nt.width,Nt.height,Nt.depth,0,lt,It,Nt.data);else if(b.isData3DTexture)k?(Ot&&e.texStorage3D(i.TEXTURE_3D,qt,Ut,Nt.width,Nt.height,Nt.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Nt.width,Nt.height,Nt.depth,lt,It,Nt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,Nt.width,Nt.height,Nt.depth,0,lt,It,Nt.data);else if(b.isFramebufferTexture){if(Ot)if(k)e.texStorage2D(i.TEXTURE_2D,qt,Ut,Nt.width,Nt.height);else{let Ht=Nt.width,Mt=Nt.height;for(let Qt=0;Qt<qt;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,Ut,Ht,Mt,0,lt,It,null),Ht>>=1,Mt>>=1}}else if(oe.length>0){if(k&&Ot){let Ht=ne(oe[0]);e.texStorage2D(i.TEXTURE_2D,qt,Ut,Ht.width,Ht.height)}for(let Ht=0,Mt=oe.length;Ht<Mt;Ht++)wt=oe[Ht],k?zt&&e.texSubImage2D(i.TEXTURE_2D,Ht,0,0,lt,It,wt):e.texImage2D(i.TEXTURE_2D,Ht,Ut,lt,It,wt);b.generateMipmaps=!1}else if(k){if(Ot){let Ht=ne(Nt);e.texStorage2D(i.TEXTURE_2D,qt,Ut,Ht.width,Ht.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,It,Nt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,lt,It,Nt);m(b)&&p(ft),ee.__version=vt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function st(I,b,W){if(b.image.length!==6)return;let ft=Q(I,b),Dt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let vt=n.get(Dt);if(Dt.version!==vt.__version||ft===!0){e.activeTexture(i.TEXTURE0+W);let ee=Ue.getPrimaries(Ue.workingColorSpace),Vt=b.colorSpace===Zi?null:Ue.getPrimaries(b.colorSpace),se=b.colorSpace===Zi||ee===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let $t=b.isCompressedTexture||b.image[0].isCompressedTexture,Nt=b.image[0]&&b.image[0].isDataTexture,lt=[];for(let Mt=0;Mt<6;Mt++)!$t&&!Nt?lt[Mt]=x(b.image[Mt],!0,s.maxCubemapSize):lt[Mt]=Nt?b.image[Mt].image:b.image[Mt],lt[Mt]=Lt(b,lt[Mt]);let It=lt[0],Ut=r.convert(b.format,b.colorSpace),wt=r.convert(b.type),oe=_(b.internalFormat,Ut,wt,b.colorSpace),k=b.isVideoTexture!==!0,Ot=vt.__version===void 0||ft===!0,zt=Dt.dataReady,qt=E(b,It);ot(i.TEXTURE_CUBE_MAP,b);let Ht;if($t){k&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,oe,It.width,It.height);for(let Mt=0;Mt<6;Mt++){Ht=lt[Mt].mipmaps;for(let Qt=0;Qt<Ht.length;Qt++){let fe=Ht[Qt];b.format!==ri?Ut!==null?k?zt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,0,0,fe.width,fe.height,Ut,fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,oe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,0,0,fe.width,fe.height,Ut,wt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt,oe,fe.width,fe.height,0,Ut,wt,fe.data)}}}else{if(Ht=b.mipmaps,k&&Ot){Ht.length>0&&qt++;let Mt=ne(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,oe,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Nt){k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,lt[Mt].width,lt[Mt].height,Ut,wt,lt[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,oe,lt[Mt].width,lt[Mt].height,0,Ut,wt,lt[Mt].data);for(let Qt=0;Qt<Ht.length;Qt++){let Ne=Ht[Qt].image[Mt].image;k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,0,0,Ne.width,Ne.height,Ut,wt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,oe,Ne.width,Ne.height,0,Ut,wt,Ne.data)}}else{k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,Ut,wt,lt[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,oe,Ut,wt,lt[Mt]);for(let Qt=0;Qt<Ht.length;Qt++){let fe=Ht[Qt];k?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,0,0,Ut,wt,fe.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Qt+1,oe,Ut,wt,fe.image[Mt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),vt.__version=Dt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function xt(I,b,W,ft,Dt,vt){let ee=r.convert(W.format,W.colorSpace),Vt=r.convert(W.type),se=_(W.internalFormat,ee,Vt,W.colorSpace),$t=n.get(b),Nt=n.get(W);if(Nt.__renderTarget=b,!$t.__hasExternalTextures){let lt=Math.max(1,b.width>>vt),It=Math.max(1,b.height>>vt);Dt===i.TEXTURE_3D||Dt===i.TEXTURE_2D_ARRAY?e.texImage3D(Dt,vt,se,lt,It,b.depth,0,ee,Vt,null):e.texImage2D(Dt,vt,se,lt,It,0,ee,Vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,Dt,Nt.__webglTexture,0,Tt(b)):(Dt===i.TEXTURE_2D||Dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,Dt,Nt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(I,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let ft=b.depthTexture,Dt=ft&&ft.isDepthTexture?ft.type:null,vt=v(b.stencilBuffer,Dt),ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=Tt(b);bt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt,vt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,vt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,vt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,I)}else{let ft=b.textures;for(let Dt=0;Dt<ft.length;Dt++){let vt=ft[Dt],ee=r.convert(vt.format,vt.colorSpace),Vt=r.convert(vt.type),se=_(vt.internalFormat,ee,Vt,vt.colorSpace),$t=Tt(b);W&&bt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,se,b.width,b.height):bt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,se,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(b.depthTexture);ft.__renderTarget=b,(!ft.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),F(b.depthTexture,0);let Dt=ft.__webglTexture,vt=Tt(b);if(b.depthTexture.format===wr)bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Dt,0);else if(b.depthTexture.format===zr)bt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Dt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Dt,0);else throw new Error("Unknown depthTexture format")}function at(I){let b=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ft=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ft){let Dt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ft.removeEventListener("dispose",Dt)};ft.addEventListener("dispose",Dt),b.__depthDisposeCallback=Dt}b.__boundDepthTexture=ft}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let ft=I.texture.mipmaps;ft&&ft.length>0?Y(b.__webglFramebuffer[0],I):Y(b.__webglFramebuffer,I)}else if(W){b.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ft]),b.__webglDepthbuffer[ft]===void 0)b.__webglDepthbuffer[ft]=i.createRenderbuffer(),Ft(b.__webglDepthbuffer[ft],I,!1);else{let Dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,vt)}}else{let ft=I.texture.mipmaps;if(ft&&ft.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ft(b.__webglDepthbuffer,I,!1);else{let Dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,vt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(I,b,W){let ft=n.get(I);b!==void 0&&xt(ft.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&at(I)}function C(I){let b=I.texture,W=n.get(I),ft=n.get(b);I.addEventListener("dispose",T);let Dt=I.textures,vt=I.isWebGLCubeRenderTarget===!0,ee=Dt.length>1;if(ee||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=b.version,o.memory.textures++),vt){W.__webglFramebuffer=[];for(let Vt=0;Vt<6;Vt++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[Vt]=[];for(let se=0;se<b.mipmaps.length;se++)W.__webglFramebuffer[Vt][se]=i.createFramebuffer()}else W.__webglFramebuffer[Vt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Vt=0;Vt<b.mipmaps.length;Vt++)W.__webglFramebuffer[Vt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ee)for(let Vt=0,se=Dt.length;Vt<se;Vt++){let $t=n.get(Dt[Vt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&bt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Vt=0;Vt<Dt.length;Vt++){let se=Dt[Vt];W.__webglColorRenderbuffer[Vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Vt]);let $t=r.convert(se.format,se.colorSpace),Nt=r.convert(se.type),lt=_(se.internalFormat,$t,Nt,se.colorSpace,I.isXRRenderTarget===!0),It=Tt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,lt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,W.__webglColorRenderbuffer[Vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),ot(i.TEXTURE_CUBE_MAP,b);for(let Vt=0;Vt<6;Vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)xt(W.__webglFramebuffer[Vt][se],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,se);else xt(W.__webglFramebuffer[Vt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ee){for(let Vt=0,se=Dt.length;Vt<se;Vt++){let $t=Dt[Vt],Nt=n.get($t),lt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(lt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Nt.__webglTexture),ot(lt,$t),xt(W.__webglFramebuffer,I,$t,i.COLOR_ATTACHMENT0+Vt,lt,0),m($t)&&p(lt)}e.unbindTexture()}else{let Vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Vt,ft.__webglTexture),ot(Vt,b),b.mipmaps&&b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)xt(W.__webglFramebuffer[se],I,b,i.COLOR_ATTACHMENT0,Vt,se);else xt(W.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,Vt,0);m(b)&&p(Vt),e.unbindTexture()}I.depthBuffer&&at(I)}function V(I){let b=I.textures;for(let W=0,ft=b.length;W<ft;W++){let Dt=b[W];if(m(Dt)){let vt=S(I),ee=n.get(Dt).__webglTexture;e.bindTexture(vt,ee),p(vt),e.unbindTexture()}}}let Z=[],ht=[];function pt(I){if(I.samples>0){if(bt(I)===!1){let b=I.textures,W=I.width,ft=I.height,Dt=i.COLOR_BUFFER_BIT,vt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(I),Vt=b.length>1;if(Vt)for(let $t=0;$t<b.length;$t++)e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer);let se=I.texture.mipmaps;se&&se.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let $t=0;$t<b.length;$t++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Dt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Dt|=i.STENCIL_BUFFER_BIT)),Vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[$t]);let Nt=n.get(b[$t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,W,ft,0,0,W,ft,Dt,i.NEAREST),l===!0&&(Z.length=0,ht.length=0,Z.push(i.COLOR_ATTACHMENT0+$t),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Z.push(vt),ht.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Vt)for(let $t=0;$t<b.length;$t++){e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.RENDERBUFFER,ee.__webglColorRenderbuffer[$t]);let Nt=n.get(b[$t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$t,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Tt(I){return Math.min(s.maxSamples,I.samples)}function bt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Lt(I,b){let W=I.colorSpace,ft=I.format,Dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==qn&&W!==Zi&&(Ue.getTransfer(W)===He?(ft!==ri||Dt!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function ne(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=K,this.rebindTextures=_t,this.setupRenderTarget=C,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=bt}function E_(i,t){function e(n,s=Zi){let r,o=Ue.getTransfer(s);if(n===wi)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===iu)return i.BYTE;if(n===su)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Br)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===cu)return i.RGB;if(n===ri)return i.RGBA;if(n===wr)return i.DEPTH_COMPONENT;if(n===zr)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===lu)return i.RG;if(n===Gc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$c||n===Kc||n===Jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$c||n===Kc)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===dl||n===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===xl||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`,Iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:w_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Iu,p={},S=e.getContextAttributes(),_=null,v=null,E=[],R=[],T=new Gt,A=null,y=new bn;y.viewport=new Re;let M=new bn;M.viewport=new Re;let P=[y,M],U=new Ec,X=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let st=E[z];return st===void 0&&(st=new Cr,E[z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(z){let st=E[z];return st===void 0&&(st=new Cr,E[z]=st),st.getGripSpace()},this.getHand=function(z){let st=E[z];return st===void 0&&(st=new Cr,E[z]=st),st.getHandSpace()};function F(z){let st=R.indexOf(z.inputSource);if(st===-1)return;let xt=E[st];xt!==void 0&&(xt.update(z.inputSource,z.frame,c||o),xt.dispatchEvent({type:z.type,data:z.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let z=0;z<E.length;z++){let st=R[z];st!==null&&(R[z]=null,E[z].disconnect(st))}X=null,et=null,m.reset();for(let z in p)delete p[z];t.setRenderTarget(_),d=null,f=null,u=null,s=null,v=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Ft=null,Y=null;S.depth&&(Y=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=S.stencil?zr:wr,Ft=S.stencil?Or:vs);let at={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ai(f.textureWidth,f.textureHeight,{format:ri,type:wi,depthTexture:new Do(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ai(d.framebufferWidth,d.framebufferHeight,{format:ri,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(z){for(let st=0;st<z.removed.length;st++){let xt=z.removed[st],Ft=R.indexOf(xt);Ft>=0&&(R[Ft]=null,E[Ft].disconnect(xt))}for(let st=0;st<z.added.length;st++){let xt=z.added[st],Ft=R.indexOf(xt);if(Ft===-1){for(let at=0;at<E.length;at++)if(at>=R.length){R.push(xt),Ft=at;break}else if(R[at]===null){R[at]=xt,Ft=at;break}if(Ft===-1)break}let Y=E[Ft];Y&&Y.connect(xt)}}let K=new N,dt=new N;function L(z,st,xt){K.setFromMatrixPosition(st.matrixWorld),dt.setFromMatrixPosition(xt.matrixWorld);let Ft=K.distanceTo(dt),Y=st.projectionMatrix.elements,at=xt.projectionMatrix.elements,_t=Y[14]/(Y[10]-1),C=Y[14]/(Y[10]+1),V=(Y[9]+1)/Y[5],Z=(Y[9]-1)/Y[5],ht=(Y[8]-1)/Y[0],pt=(at[8]+1)/at[0],Tt=_t*ht,bt=_t*pt,ut=Ft/(-ht+pt),Lt=ut*-ht;if(st.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Lt),z.translateZ(ut),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Y[10]===-1)z.projectionMatrix.copy(st.projectionMatrix),z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let ne=_t+ut,I=C+ut,b=Tt-Lt,W=bt+(Ft-Lt),ft=V*C/I*ne,Dt=Z*C/I*ne;z.projectionMatrix.makePerspective(b,W,ft,Dt,ne,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function q(z,st){st===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(st.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let st=z.near,xt=z.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),U.near=M.near=y.near=st,U.far=M.far=y.far=xt,(X!==U.near||et!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),X=U.near,et=U.far),U.layers.mask=z.layers.mask|6,y.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;let Ft=z.parent,Y=U.cameras;q(U,Ft);for(let at=0;at<Y.length;at++)q(Y[at],Ft);Y.length===2?L(U,y,M):U.projectionMatrix.copy(y.projectionMatrix),ot(z,U,Ft)};function ot(z,st,xt){xt===null?z.matrix.copy(st.matrixWorld):(z.matrix.copy(xt.matrixWorld),z.matrix.invert(),z.matrix.multiply(st.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(st.projectionMatrix),z.projectionMatrixInverse.copy(st.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=To*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(z){return p[z]};let Q=null;function J(z,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ft=!1;xt.length!==U.cameras.length&&(U.cameras.length=0,Ft=!0);for(let C=0;C<xt.length;C++){let V=xt[C],Z=null;if(d!==null)Z=d.getViewport(V);else{let pt=u.getViewSubImage(f,V);Z=pt.viewport,C===0&&(t.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(v))}let ht=P[C];ht===void 0&&(ht=new bn,ht.layers.enable(C),ht.viewport=new Re,P[C]=ht),ht.matrix.fromArray(V.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(V.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Z.x,Z.y,Z.width,Z.height),C===0&&(U.matrix.copy(ht.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ft===!0&&U.cameras.push(ht)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let C=u.getDepthInformation(xt[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(Y&&Y.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let C=0;C<xt.length;C++){let V=xt[C].camera;if(V){let Z=p[V];Z||(Z=new Fo,p[V]=Z);let ht=u.getCameraImage(V);Z.sourceTexture=ht}}}}for(let xt=0;xt<E.length;xt++){let Ft=R[xt],Y=E[xt];Ft!==null&&Y!==void 0&&Y.update(Ft,st,c||o)}Q&&Q(z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let nt=new bp;nt.setAnimationLoop(J),this.setAnimationLoop=function(z){Q=z},this.dispose=function(){}}},er=new pn,A_=new ye;function R_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,du(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),_=S.envMap,v=S.envMapRotation;_&&(m.envMap.value=_,er.copy(v),er.x*=-1,er.y*=-1,er.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),m.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(er)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,_){let v=_.program;n.uniformBlockBinding(S,v)}function c(S,_){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(S,E);let R=t.render.frame;r[S.id]!==R&&(f(S),r[S.id]=R)}function h(S){let _=u();S.__bindingPointIndex=_;let v=i.createBuffer(),E=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let _=s[S.id],v=S.uniforms,E=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let R=0,T=v.length;R<T;R++){let A=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,M=A.length;y<M;y++){let P=A[y];if(d(P,R,y,E)===!0){let U=P.__offset,X=Array.isArray(P.value)?P.value:[P.value],et=0;for(let F=0;F<X.length;F++){let B=X[F],$=x(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,U+et,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,et),et+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,_,v,E){let R=S.value,T=_+"_"+v;if(E[T]===void 0)return typeof R=="number"||typeof R=="boolean"?E[T]=R:E[T]=R.clone(),!0;{let A=E[T];if(typeof R=="number"||typeof R=="boolean"){if(A!==R)return E[T]=R,!0}else if(A.equals(R)===!1)return A.copy(R),!0}return!1}function g(S){let _=S.uniforms,v=0,E=16;for(let T=0,A=_.length;T<A;T++){let y=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,P=y.length;M<P;M++){let U=y[M],X=Array.isArray(U.value)?U.value:[U.value];for(let et=0,F=X.length;et<F;et++){let B=X[et],$=x(B),K=v%E,dt=K%$.boundary,L=K+dt;v+=dt,L!==0&&E-L<$.storage&&(v+=E-L),U.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=$.storage}}}let R=v%E;return R>0&&(v+=E-R),S.__size=v,S.__cache={},this}function x(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){let _=S.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var El=class{constructor(t={}){let{canvas:e=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=on;let R=0,T=0,A=null,y=-1,M=null,P=new Re,U=new Re,X=null,et=new ce(0),F=0,B=e.width,$=e.height,K=1,dt=null,L=null,q=new Re(0,0,B,$),ot=new Re(0,0,B,$),Q=!1,J=new Ir,nt=!1,z=!1,st=new ye,xt=new N,Ft=new Re,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function _t(){return A===null?K:1}let C=n;function V(w,H){return e.getContext(w,H)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),C===null){let H="webgl2";if(C=V(H,w),C===null)throw V(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Z,ht,pt,Tt,bt,ut,Lt,ne,I,b,W,ft,Dt,vt,ee,Vt,se,$t,Nt,lt,It,Ut,wt,oe;function k(){Z=new Yx(C),Z.init(),Ut=new E_(C,Z),ht=new kx(C,Z,t,Ut),pt=new b_(C,Z),ht.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),Tt=new Kx(C),bt=new l_,ut=new S_(C,Z,pt,bt,ht,Ut,Tt),Lt=new Vx(v),ne=new qx(v),I=new ng(C),wt=new Ox(C,I),b=new Zx(C,I,Tt,wt),W=new jx(C,b,I,Tt),Nt=new Jx(C,ht,ut),Vt=new Hx(bt),ft=new c_(v,Lt,ne,Z,ht,wt,Vt),Dt=new R_(v,bt),vt=new u_,ee=new x_(Z),$t=new Bx(v,Lt,ne,pt,W,d,l),se=new y_(v,W,ht),oe=new C_(C,Tt,ht,pt),lt=new zx(C,Z,Tt),It=new $x(C,Z,Tt),Tt.programs=ft.programs,v.capabilities=ht,v.extensions=Z,v.properties=bt,v.renderLists=vt,v.shadowMap=se,v.state=pt,v.info=Tt}k();let Ot=new Pu(v,C);this.xr=Ot,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=Z.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Z.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(B,$,!1))},this.getSize=function(w){return w.set(B,$)},this.setSize=function(w,H,j=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,$=H,e.width=Math.floor(w*K),e.height=Math.floor(H*K),j===!0&&(e.style.width=w+"px",e.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(B*K,$*K).floor()},this.setDrawingBufferSize=function(w,H,j){B=w,$=H,K=j,e.width=Math.floor(w*j),e.height=Math.floor(H*j),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(q)},this.setViewport=function(w,H,j,G){w.isVector4?q.set(w.x,w.y,w.z,w.w):q.set(w,H,j,G),pt.viewport(P.copy(q).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(ot)},this.setScissor=function(w,H,j,G){w.isVector4?ot.set(w.x,w.y,w.z,w.w):ot.set(w,H,j,G),pt.scissor(U.copy(ot).multiplyScalar(K).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(w){pt.setScissorTest(Q=w)},this.setOpaqueSort=function(w){dt=w},this.setTransparentSort=function(w){L=w},this.getClearColor=function(w){return w.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,j=!0){let G=0;if(w){let D=!1;if(A!==null){let it=A.texture.format;D=it===Wc||it===Gc||it===Vc}if(D){let it=A.texture.type,At=it===wi||it===vs||it===Ur||it===Or||it===zc||it===kc,Rt=$t.getClearColor(),St=$t.getClearAlpha(),Xt=Rt.r,Wt=Rt.g,Kt=Rt.b;At?(g[0]=Xt,g[1]=Wt,g[2]=Kt,g[3]=St,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=Xt,x[1]=Wt,x[2]=Kt,x[3]=St,C.clearBufferiv(C.COLOR,0,x))}else G|=C.COLOR_BUFFER_BIT}H&&(G|=C.DEPTH_BUFFER_BIT),j&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),$t.dispose(),vt.dispose(),ee.dispose(),bt.dispose(),Lt.dispose(),ne.dispose(),W.dispose(),wt.dispose(),oe.dispose(),ft.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Rn),Ot.removeEventListener("sessionend",Bi),tt.stop()};function zt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=Tt.autoReset,H=se.enabled,j=se.autoUpdate,G=se.needsUpdate,D=se.type;k(),Tt.autoReset=w,se.enabled=H,se.autoUpdate=j,se.needsUpdate=G,se.type=D}function Ht(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Mt(w){let H=w.target;H.removeEventListener("dispose",Mt),Qt(H)}function Qt(w){fe(w),bt.remove(w)}function fe(w){let H=bt.get(w).programs;H!==void 0&&(H.forEach(function(j){ft.releaseProgram(j)}),w.isShaderMaterial&&ft.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,j,G,D,it){H===null&&(H=Y);let At=D.isMesh&&D.matrixWorld.determinant()<0,Rt=Zt(w,H,j,G,D);pt.setMaterial(G,At);let St=j.index,Xt=1;if(G.wireframe===!0){if(St=b.getWireframeAttribute(j),St===void 0)return;Xt=2}let Wt=j.drawRange,Kt=j.attributes.position,me=Wt.start*Xt,Le=(Wt.start+Wt.count)*Xt;it!==null&&(me=Math.max(me,it.start*Xt),Le=Math.min(Le,(it.start+it.count)*Xt)),St!==null?(me=Math.max(me,0),Le=Math.min(Le,St.count)):Kt!=null&&(me=Math.max(me,0),Le=Math.min(Le,Kt.count));let Xe=Le-me;if(Xe<0||Xe===1/0)return;wt.setup(D,G,Rt,j,St);let ke,Ge=lt;if(St!==null&&(ke=I.get(St),Ge=It,Ge.setIndex(ke)),D.isMesh)G.wireframe===!0?(pt.setLineWidth(G.wireframeLinewidth*_t()),Ge.setMode(C.LINES)):Ge.setMode(C.TRIANGLES);else if(D.isLine){let ge=G.linewidth;ge===void 0&&(ge=1),pt.setLineWidth(ge*_t()),D.isLineSegments?Ge.setMode(C.LINES):D.isLineLoop?Ge.setMode(C.LINE_LOOP):Ge.setMode(C.LINE_STRIP)}else D.isPoints?Ge.setMode(C.POINTS):D.isSprite&&Ge.setMode(C.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ge.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Ge.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let ge=D._multiDrawStarts,Je=D._multiDrawCounts,Oe=D._multiDrawCount,Kn=St?I.get(St).bytesPerElement:1,hr=bt.get(G).currentProgram.getUniforms();for(let Jn=0;Jn<Oe;Jn++)hr.setValue(C,"_gl_DrawID",Jn),Ge.render(ge[Jn]/Kn,Je[Jn])}else if(D.isInstancedMesh)Ge.renderInstances(me,Xe,D.count);else if(j.isInstancedBufferGeometry){let ge=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Je=Math.min(j.instanceCount,ge);Ge.renderInstances(me,Xe,Je)}else Ge.render(me,Xe)};function Ne(w,H,j){w.transparent===!0&&w.side===Ii&&w.forceSinglePass===!1?(w.side=zn,w.needsUpdate=!0,ct(w,H,j),w.side=Wi,w.needsUpdate=!0,ct(w,H,j),w.side=Ii):ct(w,H,j)}this.compile=function(w,H,j=null){j===null&&(j=w),p=ee.get(j),p.init(H),_.push(p),j.traverseVisible(function(D){D.isLight&&D.layers.test(H.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),w!==j&&w.traverseVisible(function(D){D.isLight&&D.layers.test(H.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();let G=new Set;return w.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let it=D.material;if(it)if(Array.isArray(it))for(let At=0;At<it.length;At++){let Rt=it[At];Ne(Rt,j,D),G.add(Rt)}else Ne(it,j,D),G.add(it)}),p=_.pop(),G},this.compileAsync=function(w,H,j=null){let G=this.compile(w,H,j);return new Promise(D=>{function it(){if(G.forEach(function(At){bt.get(At).currentProgram.isReady()&&G.delete(At)}),G.size===0){D(w);return}setTimeout(it,10)}Z.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Se=null;function nn(w){Se&&Se(w)}function Rn(){tt.stop()}function Bi(){tt.start()}let tt=new bp;tt.setAnimationLoop(nn),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(w){Se=w,Ot.setAnimationLoop(w),w===null?tt.stop():tt.start()},Ot.addEventListener("sessionstart",Rn),Ot.addEventListener("sessionend",Bi),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(H),H=Ot.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,H,A),p=ee.get(w,_.length),p.init(H),_.push(p),st.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),J.setFromProjectionMatrix(st,yi,H.reversedDepth),z=this.localClippingEnabled,nt=Vt.init(this.clippingPlanes,z),m=vt.get(w,S.length),m.init(),S.push(m),Ot.enabled===!0&&Ot.isPresenting===!0){let it=v.xr.getDepthSensingMesh();it!==null&&rt(it,H,-1/0,v.sortObjects)}rt(w,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(dt,L),at=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,at&&$t.addToRenderList(m,w),this.info.render.frame++,nt===!0&&Vt.beginShadows();let j=p.state.shadowsArray;se.render(j,w,H),nt===!0&&Vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,D=m.transmissive;if(p.setupLights(),H.isArrayCamera){let it=H.cameras;if(D.length>0)for(let At=0,Rt=it.length;At<Rt;At++){let St=it[At];Et(G,D,w,St)}at&&$t.render(w);for(let At=0,Rt=it.length;At<Rt;At++){let St=it[At];yt(m,w,St,St.viewport)}}else D.length>0&&Et(G,D,w,H),at&&$t.render(w),yt(m,w,H);A!==null&&T===0&&(ut.updateMultisampleRenderTarget(A),ut.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,H),wt.resetDefaultState(),y=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],nt===!0&&Vt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function rt(w,H,j,G){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){G&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(st);let At=W.update(w),Rt=w.material;Rt.visible&&m.push(w,At,Rt,j,Ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let At=W.update(w),Rt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ft.copy(At.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(st)),Array.isArray(Rt)){let St=At.groups;for(let Xt=0,Wt=St.length;Xt<Wt;Xt++){let Kt=St[Xt],me=Rt[Kt.materialIndex];me&&me.visible&&m.push(w,At,me,j,Ft.z,Kt)}}else Rt.visible&&m.push(w,At,Rt,j,Ft.z,null)}}let it=w.children;for(let At=0,Rt=it.length;At<Rt;At++)rt(it[At],H,j,G)}function yt(w,H,j,G){let D=w.opaque,it=w.transmissive,At=w.transparent;p.setupLightsView(j),nt===!0&&Vt.setGlobalState(v.clippingPlanes,j),G&&pt.viewport(P.copy(G)),D.length>0&&gt(D,H,j),it.length>0&&gt(it,H,j),At.length>0&&gt(At,H,j),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Et(w,H,j,G){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ai(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Br:wi,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));let it=p.state.transmissionRenderTarget[G.id],At=G.viewport||P;it.setSize(At.z*v.transmissionResolutionScale,At.w*v.transmissionResolutionScale);let Rt=v.getRenderTarget(),St=v.getActiveCubeFace(),Xt=v.getActiveMipmapLevel();v.setRenderTarget(it),v.getClearColor(et),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),at&&$t.render(j);let Wt=v.toneMapping;v.toneMapping=Ei;let Kt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),nt===!0&&Vt.setGlobalState(v.clippingPlanes,G),gt(w,j,G),ut.updateMultisampleRenderTarget(it),ut.updateRenderTargetMipmap(it),Z.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Le=0,Xe=H.length;Le<Xe;Le++){let ke=H[Le],Ge=ke.object,ge=ke.geometry,Je=ke.material,Oe=ke.group;if(Je.side===Ii&&Ge.layers.test(G.layers)){let Kn=Je.side;Je.side=zn,Je.needsUpdate=!0,mt(Ge,j,G,ge,Je,Oe),Je.side=Kn,Je.needsUpdate=!0,me=!0}}me===!0&&(ut.updateMultisampleRenderTarget(it),ut.updateRenderTargetMipmap(it))}v.setRenderTarget(Rt,St,Xt),v.setClearColor(et,F),Kt!==void 0&&(G.viewport=Kt),v.toneMapping=Wt}function gt(w,H,j){let G=H.isScene===!0?H.overrideMaterial:null;for(let D=0,it=w.length;D<it;D++){let At=w[D],Rt=At.object,St=At.geometry,Xt=At.group,Wt=At.material;Wt.allowOverride===!0&&G!==null&&(Wt=G),Rt.layers.test(j.layers)&&mt(Rt,H,j,St,Wt,Xt)}}function mt(w,H,j,G,D,it){w.onBeforeRender(v,H,j,G,D,it),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),D.onBeforeRender(v,H,j,G,w,it),D.transparent===!0&&D.side===Ii&&D.forceSinglePass===!1?(D.side=zn,D.needsUpdate=!0,v.renderBufferDirect(j,H,G,D,w,it),D.side=Wi,D.needsUpdate=!0,v.renderBufferDirect(j,H,G,D,w,it),D.side=Ii):v.renderBufferDirect(j,H,G,D,w,it),w.onAfterRender(v,H,j,G,D,it)}function ct(w,H,j){H.isScene!==!0&&(H=Y);let G=bt.get(w),D=p.state.lights,it=p.state.shadowsArray,At=D.state.version,Rt=ft.getParameters(w,D.state,it,H,j),St=ft.getProgramCacheKey(Rt),Xt=G.programs;G.environment=w.isMeshStandardMaterial?H.environment:null,G.fog=H.fog,G.envMap=(w.isMeshStandardMaterial?ne:Lt).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",Mt),Xt=new Map,G.programs=Xt);let Wt=Xt.get(St);if(Wt!==void 0){if(G.currentProgram===Wt&&G.lightsStateVersion===At)return kt(w,Rt),Wt}else Rt.uniforms=ft.getUniforms(w),w.onBeforeCompile(Rt,v),Wt=ft.acquireProgram(Rt,St),Xt.set(St,Wt),G.uniforms=Rt.uniforms;let Kt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Kt.clippingPlanes=Vt.uniform),kt(w,Rt),G.needsLights=Bt(w),G.lightsStateVersion=At,G.needsLights&&(Kt.ambientLightColor.value=D.state.ambient,Kt.lightProbe.value=D.state.probe,Kt.directionalLights.value=D.state.directional,Kt.directionalLightShadows.value=D.state.directionalShadow,Kt.spotLights.value=D.state.spot,Kt.spotLightShadows.value=D.state.spotShadow,Kt.rectAreaLights.value=D.state.rectArea,Kt.ltc_1.value=D.state.rectAreaLTC1,Kt.ltc_2.value=D.state.rectAreaLTC2,Kt.pointLights.value=D.state.point,Kt.pointLightShadows.value=D.state.pointShadow,Kt.hemisphereLights.value=D.state.hemi,Kt.directionalShadowMap.value=D.state.directionalShadowMap,Kt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Kt.spotShadowMap.value=D.state.spotShadowMap,Kt.spotLightMatrix.value=D.state.spotLightMatrix,Kt.spotLightMap.value=D.state.spotLightMap,Kt.pointShadowMap.value=D.state.pointShadowMap,Kt.pointShadowMatrix.value=D.state.pointShadowMatrix),G.currentProgram=Wt,G.uniformsList=null,Wt}function Pt(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Vr.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function kt(w,H){let j=bt.get(w);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Zt(w,H,j,G,D){H.isScene!==!0&&(H=Y),ut.resetTextureUnits();let it=H.fog,At=G.isMeshStandardMaterial?H.environment:null,Rt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qn,St=(G.isMeshStandardMaterial?ne:Lt).get(G.envMap||At),Xt=G.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Wt=!!j.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Kt=!!j.morphAttributes.position,me=!!j.morphAttributes.normal,Le=!!j.morphAttributes.color,Xe=Ei;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Xe=v.toneMapping);let ke=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ge=ke!==void 0?ke.length:0,ge=bt.get(G),Je=p.state.lights;if(nt===!0&&(z===!0||w!==M)){let Bn=w===M&&G.id===y;Vt.setState(G,w,Bn)}let Oe=!1;G.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==Je.state.version||ge.outputColorSpace!==Rt||D.isBatchedMesh&&ge.batching===!1||!D.isBatchedMesh&&ge.batching===!0||D.isBatchedMesh&&ge.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&ge.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&ge.instancing===!1||!D.isInstancedMesh&&ge.instancing===!0||D.isSkinnedMesh&&ge.skinning===!1||!D.isSkinnedMesh&&ge.skinning===!0||D.isInstancedMesh&&ge.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&ge.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&ge.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&ge.instancingMorph===!1&&D.morphTexture!==null||ge.envMap!==St||G.fog===!0&&ge.fog!==it||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==Vt.numPlanes||ge.numIntersection!==Vt.numIntersection)||ge.vertexAlphas!==Xt||ge.vertexTangents!==Wt||ge.morphTargets!==Kt||ge.morphNormals!==me||ge.morphColors!==Le||ge.toneMapping!==Xe||ge.morphTargetsCount!==Ge)&&(Oe=!0):(Oe=!0,ge.__version=G.version);let Kn=ge.currentProgram;Oe===!0&&(Kn=ct(G,H,D));let hr=!1,Jn=!1,ho=!1,je=Kn.getUniforms(),ai=ge.uniforms;if(pt.useProgram(Kn.program)&&(hr=!0,Jn=!0,ho=!0),G.id!==y&&(y=G.id,Jn=!0),hr||M!==w){pt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),je.setValue(C,"projectionMatrix",w.projectionMatrix),je.setValue(C,"viewMatrix",w.matrixWorldInverse);let Vn=je.map.cameraPosition;Vn!==void 0&&Vn.setValue(C,xt.setFromMatrixPosition(w.matrixWorld)),ht.logarithmicDepthBuffer&&je.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&je.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Jn=!0,ho=!0)}if(D.isSkinnedMesh){je.setOptional(C,D,"bindMatrix"),je.setOptional(C,D,"bindMatrixInverse");let Bn=D.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),je.setValue(C,"boneTexture",Bn.boneTexture,ut))}D.isBatchedMesh&&(je.setOptional(C,D,"batchingTexture"),je.setValue(C,"batchingTexture",D._matricesTexture,ut),je.setOptional(C,D,"batchingIdTexture"),je.setValue(C,"batchingIdTexture",D._indirectTexture,ut),je.setOptional(C,D,"batchingColorTexture"),D._colorsTexture!==null&&je.setValue(C,"batchingColorTexture",D._colorsTexture,ut));let ci=j.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&Nt.update(D,j,Kn),(Jn||ge.receiveShadow!==D.receiveShadow)&&(ge.receiveShadow=D.receiveShadow,je.setValue(C,"receiveShadow",D.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ai.envMap.value=St,ai.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&H.environment!==null&&(ai.envMapIntensity.value=H.environmentIntensity),Jn&&(je.setValue(C,"toneMappingExposure",v.toneMappingExposure),ge.needsLights&&ae(ai,ho),it&&G.fog===!0&&Dt.refreshFogUniforms(ai,it),Dt.refreshMaterialUniforms(ai,G,K,$,p.state.transmissionRenderTarget[w.id]),Vr.upload(C,Pt(ge),ai,ut)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Vr.upload(C,Pt(ge),ai,ut),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&je.setValue(C,"center",D.center),je.setValue(C,"modelViewMatrix",D.modelViewMatrix),je.setValue(C,"normalMatrix",D.normalMatrix),je.setValue(C,"modelMatrix",D.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Bn=G.uniformsGroups;for(let Vn=0,rh=Bn.length;Vn<rh;Vn++){let Cs=Bn[Vn];oe.update(Cs,Kn),oe.bind(Cs,Kn)}}return Kn}function ae(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Bt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,H,j){let G=bt.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),bt.get(w.texture).__webglTexture=H,bt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:j,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let j=bt.get(w);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let ie=C.createFramebuffer();this.setRenderTarget=function(w,H=0,j=0){A=w,R=H,T=j;let G=!0,D=null,it=!1,At=!1;if(w){let St=bt.get(w);if(St.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(St.__webglFramebuffer===void 0)ut.setupRenderTarget(w);else if(St.__hasExternalTextures)ut.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Kt=w.depthTexture;if(St.__boundDepthTexture!==Kt){if(Kt!==null&&bt.has(Kt)&&(w.width!==Kt.image.width||w.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(w)}}let Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(At=!0);let Wt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?D=Wt[H][j]:D=Wt[H],it=!0):w.samples>0&&ut.useMultisampledRTT(w)===!1?D=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?D=Wt[j]:D=Wt,P.copy(w.viewport),U.copy(w.scissor),X=w.scissorTest}else P.copy(q).multiplyScalar(K).floor(),U.copy(ot).multiplyScalar(K).floor(),X=Q;if(j!==0&&(D=ie),pt.bindFramebuffer(C.FRAMEBUFFER,D)&&G&&pt.drawBuffers(w,D),pt.viewport(P),pt.scissor(U),pt.setScissorTest(X),it){let St=bt.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+H,St.__webglTexture,j)}else if(At){let St=H;for(let Xt=0;Xt<w.textures.length;Xt++){let Wt=bt.get(w.textures[Xt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Xt,Wt.__webglTexture,j,St)}}else if(w!==null&&j!==0){let St=bt.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,St.__webglTexture,j)}y=-1},this.readRenderTargetPixels=function(w,H,j,G,D,it,At,Rt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),St){pt.bindFramebuffer(C.FRAMEBUFFER,St);try{let Xt=w.textures[Rt],Wt=Xt.format,Kt=Xt.type;if(!ht.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-G&&j>=0&&j<=w.height-D&&(w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt),C.readPixels(H,j,G,D,Ut.convert(Wt),Ut.convert(Kt),it))}finally{let Xt=A!==null?bt.get(A).__webglFramebuffer:null;pt.bindFramebuffer(C.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,H,j,G,D,it,At,Rt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At]),St)if(H>=0&&H<=w.width-G&&j>=0&&j<=w.height-D){pt.bindFramebuffer(C.FRAMEBUFFER,St);let Xt=w.textures[Rt],Wt=Xt.format,Kt=Xt.type;if(!ht.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,me),C.bufferData(C.PIXEL_PACK_BUFFER,it.byteLength,C.STREAM_READ),w.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Rt),C.readPixels(H,j,G,D,Ut.convert(Wt),Ut.convert(Kt),0);let Le=A!==null?bt.get(A).__webglFramebuffer:null;pt.bindFramebuffer(C.FRAMEBUFFER,Le);let Xe=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Xd(C,Xe,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,me),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,it),C.deleteBuffer(me),C.deleteSync(Xe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,j=0){let G=Math.pow(2,-j),D=Math.floor(w.image.width*G),it=Math.floor(w.image.height*G),At=H!==null?H.x:0,Rt=H!==null?H.y:0;ut.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,j,0,0,At,Rt,D,it),pt.unbindTexture()};let Yt=C.createFramebuffer(),le=C.createFramebuffer();this.copyTextureToTexture=function(w,H,j=null,G=null,D=0,it=null){it===null&&(D!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=D,D=0):it=0);let At,Rt,St,Xt,Wt,Kt,me,Le,Xe,ke=w.isCompressedTexture?w.mipmaps[it]:w.image;if(j!==null)At=j.max.x-j.min.x,Rt=j.max.y-j.min.y,St=j.isBox3?j.max.z-j.min.z:1,Xt=j.min.x,Wt=j.min.y,Kt=j.isBox3?j.min.z:0;else{let ci=Math.pow(2,-D);At=Math.floor(ke.width*ci),Rt=Math.floor(ke.height*ci),w.isDataArrayTexture?St=ke.depth:w.isData3DTexture?St=Math.floor(ke.depth*ci):St=1,Xt=0,Wt=0,Kt=0}G!==null?(me=G.x,Le=G.y,Xe=G.z):(me=0,Le=0,Xe=0);let Ge=Ut.convert(H.format),ge=Ut.convert(H.type),Je;H.isData3DTexture?(ut.setTexture3D(H,0),Je=C.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ut.setTexture2DArray(H,0),Je=C.TEXTURE_2D_ARRAY):(ut.setTexture2D(H,0),Je=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,H.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,H.unpackAlignment);let Oe=C.getParameter(C.UNPACK_ROW_LENGTH),Kn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),hr=C.getParameter(C.UNPACK_SKIP_PIXELS),Jn=C.getParameter(C.UNPACK_SKIP_ROWS),ho=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ke.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ke.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Xt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Kt);let je=w.isDataArrayTexture||w.isData3DTexture,ai=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let ci=bt.get(w),Bn=bt.get(H),Vn=bt.get(ci.__renderTarget),rh=bt.get(Bn.__renderTarget);pt.bindFramebuffer(C.READ_FRAMEBUFFER,Vn.__webglFramebuffer),pt.bindFramebuffer(C.DRAW_FRAMEBUFFER,rh.__webglFramebuffer);for(let Cs=0;Cs<St;Cs++)je&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,D,Kt+Cs),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.get(H).__webglTexture,it,Xe+Cs)),C.blitFramebuffer(Xt,Wt,At,Rt,me,Le,At,Rt,C.DEPTH_BUFFER_BIT,C.NEAREST);pt.bindFramebuffer(C.READ_FRAMEBUFFER,null),pt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(D!==0||w.isRenderTargetTexture||bt.has(w)){let ci=bt.get(w),Bn=bt.get(H);pt.bindFramebuffer(C.READ_FRAMEBUFFER,Yt),pt.bindFramebuffer(C.DRAW_FRAMEBUFFER,le);for(let Vn=0;Vn<St;Vn++)je?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ci.__webglTexture,D,Kt+Vn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ci.__webglTexture,D),ai?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Bn.__webglTexture,it,Xe+Vn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Bn.__webglTexture,it),D!==0?C.blitFramebuffer(Xt,Wt,At,Rt,me,Le,At,Rt,C.COLOR_BUFFER_BIT,C.NEAREST):ai?C.copyTexSubImage3D(Je,it,me,Le,Xe+Vn,Xt,Wt,At,Rt):C.copyTexSubImage2D(Je,it,me,Le,Xt,Wt,At,Rt);pt.bindFramebuffer(C.READ_FRAMEBUFFER,null),pt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ai?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Je,it,me,Le,Xe,At,Rt,St,Ge,ge,ke.data):H.isCompressedArrayTexture?C.compressedTexSubImage3D(Je,it,me,Le,Xe,At,Rt,St,Ge,ke.data):C.texSubImage3D(Je,it,me,Le,Xe,At,Rt,St,Ge,ge,ke):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,it,me,Le,At,Rt,Ge,ge,ke.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,it,me,Le,ke.width,ke.height,Ge,ke.data):C.texSubImage2D(C.TEXTURE_2D,it,me,Le,At,Rt,Ge,ge,ke);C.pixelStorei(C.UNPACK_ROW_LENGTH,Oe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Kn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,hr),C.pixelStorei(C.UNPACK_SKIP_ROWS,Jn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ho),it===0&&H.generateMipmaps&&C.generateMipmap(Je),pt.unbindTexture()},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&ut.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ut.setTextureCube(w,0):w.isData3DTexture?ut.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ut.setTexture2DArray(w,0):ut.setTexture2D(w,0),pt.unbindTexture()},this.resetState=function(){R=0,T=0,A=null,pt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};function Rp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Me,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ap(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Ap(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Ap(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ee(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var sa=new N;function di(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;sa.copy(t),sa[n]=0,sa.normalize();let c=.5*o/(o+a),h=1-sa.angleTo(i)/l;return Math.sign(sa[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Tl=class i extends hi{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new N,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[S+0]=di(x,c,"z","y",r,n),d[S+1]=1-di(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[S+0]=1-di(x,c,"z","y",r,n),d[S+1]=1-di(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[S+0]=1-di(x,c,"x","z",r,t),d[S+1]=di(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[S+0]=1-di(x,c,"x","z",r,t),d[S+1]=1-di(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[S+0]=1-di(x,c,"x","y",r,t),d[S+1]=1-di(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[S+0]=di(x,c,"x","y",r,t),d[S+1]=1-di(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var I_=Promise.resolve();async function P_(i,t){if(typeof i!="string")return new Response(i).body;let e=i.split("/").pop(),n=await(globalThis.__soon?.[e]??fetch(i)).then(o=>o.ok?o:fetch(i),()=>fetch(i));if(!n.ok)throw Error(`${i}: ${n.status}`);let s=+n.headers.get("content-length")||11e5,r=0;return n.body.pipeThrough(new TransformStream({transform(o,a){r+=o.length,t(Math.min(1,r/s)),a.enqueue(o)}}))}async function L_(i,t){let e=(await P_(i,t)).pipeThrough(new DecompressionStream("deflate-raw")).getReader(),n=[],s=0,r=async c=>{for(;s<c;){let{done:u,value:f}=await e.read();if(u)throw Error("surfers.bin: cut short");n.push(f),s+=f.length}let h=new Uint8Array(c);for(let u=0;u<c;){let f=n[0],d=Math.min(f.length,c-u);h.set(d<f.length?f.subarray(0,d):f,u),u+=d,d<f.length?n[0]=f.subarray(d):n.shift()}return s-=c,h.buffer},[o]=new Uint32Array(await r(4)),a=JSON.parse(new TextDecoder().decode(await r(o))),l=D_(a,r);return I_=l.catch(()=>{}),{folk:a,whole:l}}var Cp=async(i,t)=>{let{folk:e,whole:n}=await L_(i,t);return await n,e};async function D_(i,t){for(let e of i){if(!e)continue;let{n,i:s}=e,r=s/3,o=await t(n*19+r*6),a=0,l=T=>{let A=new Uint8Array(o,a,T*2),y=new Int16Array(T);a+=T*2;for(let M=0;M<T;M++){let P=A[M]|A[T+M]<<8;y[M]=P>>1^-(P&1)}return y},c=[l(n),l(n),l(n)],h=[l(n),l(n)],u=l(r),f=l(r),d=l(r),g=new Uint8Array(o,a,n*9);a+=n*9;let x=new ArrayBuffer(n*24),m=new Int16Array(x),p=new Uint32Array(x),S=new Uint8Array(x),_=new Uint16Array(s);for(let T=0;T<3;T++){let A=0;for(let y=0;y<n;y++)m[y*12+T]=A=A+c[T][y]<<16>>16}let v=0,E=0;for(let T=0;T<n;T++){v=v+h[0][T]<<16>>16,E=E+h[1][T]<<16>>16;let A=v/511,y=E/511,M=1-Math.abs(A)-Math.abs(y);if(M<0){let X=A;A=(1-Math.abs(y))*(A<0?-1:1),y=(1-Math.abs(X))*(y<0?-1:1)}let P=Math.hypot(A,y,M),U=X=>Math.round(X/P*511)&1023;p[T*6+2]=U(A)|U(y)<<10|U(M)<<20}for(let T=0,A=0;T<r;T++){let y=A-u[T],M=y-f[T],P=A-d[T];_[T*3]=y,_[T*3+1]=M,_[T*3+2]=P,A=Math.max(A,y+1,M+1,P+1)}[20,21,22,12,13,14,17,18,23].forEach((T,A)=>{let y=0;for(let M=0;M<n;M++)S[M*24+T]=y=y+g[A*n+M]&255});for(let T=0;T<n;T++)S[T*24+16]=255-S[T*24+17]-S[T*24+18];e.vertex=x,e.index=_}}var Zn=(i,t,e)=>i<t?t:i>e?e:i,$i=(i,t,e)=>i+(t-i)*e,Al=(i,t,e)=>{let n=Zn((e-i)/(t-i),0,1);return n*n*(3-2*n)};var sr=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],ra=(i,t,e=[0,0,0])=>{let n=i[1]*t[2]-i[2]*t[1],s=i[2]*t[0]-i[0]*t[2],r=i[0]*t[1]-i[1]*t[0];return e[0]=n,e[1]=s,e[2]=r,e},Ki=i=>Math.hypot(i[0],i[1],i[2]),xn=(i,t=i)=>{let e=Math.hypot(i[0],i[1],i[2])||1;return t[0]=i[0]/e,t[1]=i[1]/e,t[2]=i[2]/e,t},vn=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Ze=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Wr=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],fn=(i,t,e)=>[$i(i[0],t[0],e),$i(i[1],t[1],e),$i(i[2],t[2],e)];var ys=18,F_=[0,1,0],Ip=[0,-.45,-1],Pp=[0,0,1],Xr=(i,t,e)=>{let n=Math.cos(i),s=Math.sin(i),r=Math.cos(t),o=Math.sin(t),a=Math.cos(e),l=Math.sin(e),c=[a,l,0],h=[-l*n,a*n,s],u=[l*s,-a*s,n],f=d=>[d[0]*r+d[2]*o,d[1],-d[0]*o+d[2]*r];return[f(c),f(h),f(u)]},pi=(i,t)=>[i[0][0]*t[0]+i[1][0]*t[1]+i[2][0]*t[2],i[0][1]*t[0]+i[1][1]*t[1]+i[2][1]*t[2],i[0][2]*t[0]+i[1][2]*t[1]+i[2][2]*t[2]],oa=()=>[[0,0,0],[0,0,0],[0,0,0]],N_=oa(),U_=oa(),B_=oa(),O_=oa();function Du(i,t,e){for(let n=0;n<3;n++){let s=t[n];for(let r=0;r<3;r++)e[n][r]=i[0][r]*s[0]+i[1][r]*s[1]+i[2][r]*s[2]}return e}var z_=i=>[0,1,2].map(t=>[i[0][t],i[1][t],i[2][t]]),Fp=(i,t)=>{let e=xn(i.slice()),n=xn(Ze(t,Wr(e,sr(t,e))));return[ra(e,n),e,n]},Np=(i,t)=>{let e=ra(i,t),n=sr(i,t),s=1/(1+Math.max(n,-.99));return[[n+s*e[0]*e[0],s*e[0]*e[1]+e[2],s*e[0]*e[2]-e[1]],[s*e[0]*e[1]-e[2],n+s*e[1]*e[1],s*e[1]*e[2]+e[0]],[s*e[0]*e[2]+e[1],s*e[1]*e[2]-e[0],n+s*e[2]*e[2]]]},Up=i=>{if(i.L)return i.L;let t=xn(Ze(i.haL,i.elL)),e=i.L={arm:Ki(Ze(i.elL,i.shL)),fore:Ki(Ze(i.haL,i.elL)),hand:Ki(Ze(i.fiL,i.haL)),thigh:Ki(Ze(i.knL,i.hiL)),shin:Ki(Ze(i.anL,i.knL)),heel:i.anL[1],d:{L:t,R:[-t[0],t[1],t[2]]},rest:{}};for(let n of["L","R"])e.rest[n]=[[i["sh"+n],i["el"+n],Ip],[i["el"+n],i["ha"+n],Ip],[i["hi"+n],i["kn"+n],Pp],[i["kn"+n],i["an"+n],Pp]].map(([s,r,o])=>z_(Fp(Ze(r,s),o)));return e.toe={L:Math.atan2(i.toL[0]-i.anL[0],i.toL[2]-i.anL[2])},e.toe.R=-e.toe.L,e};function Nu(i,t,e,n,s){let r=Ze(t,i),o=Ki(r)||1,a=Zn(o,.05,(e+n)*.995),l=Wr(r,1/o),c=(e*e-n*n+a*a)/(2*a),h=Math.sqrt(Math.max(0,e*e-c*c)),u=xn(Ze(s,Wr(l,sr(s,l))));return[vn(vn(i,l,c),u,h),vn(i,l,a),u]}function Bp(i,t,e,n,s,r=null){let o=e.map((x,m)=>$i(x,n[m],.5)),a=Xr(...e),l=(x,m)=>r?Du(Np([0,1,0],xn([r[0]*m,1,r[1]*m])),x,oa()):x,c=l(Xr(...o),.5),h=l(Xr(...n),1),u=l(Xr(...s),1),f=vn(t,pi(a,Ze(i.spine,i.hips))),d=vn(f,pi(c,Ze(i.chest,i.spine))),g=x=>vn(d,pi(h,Ze(x,i.chest)));return{H:t,hip:a,mid:c,chest:h,head:u,waist:f,ribs:d,neck:g(i.head),C:g,P:x=>vn(t,pi(a,Ze(x,i.hips)))}}var Op=()=>.024;function zp(i,t,e){if(i.sit)return H_(i,t,e);let n=Up(e),{lean:s,crouch:r,air:o,cheer:a,fall:l,t:c,grab:h=0,tuck:u=0,low:f=0,wide:d=1,both:g=0,deck:x=Op}=i,m=i.goofy?-1:1,p=Math.abs(s),S=-s*m,_=Math.max(0,-S),v=Math.max(0,S),E=Math.sin(c*2.1)*.004,R=Zn(.34+f*.8+r*.42+p*.3+u*.34+h*.55-a*.22,.05,1),T=[[m*.034,.176+u*.012],[m*.042,-.186-u*.012]].map(([Q,J])=>[Q,x(Q,J)+n.heel,J]),A=[m*(.004+.07*R)+v*m*-.03+_*m*.022,n.heel+.024+$i(.292,.176,R)+E,-.012+u*.022+Math.sin(c*1.7)*.005],y=.16+R*.46+h*.42-a*.34,M=Bp(e,A,[y*.55-_*.1,-m*(1.08-v*.1),0],[y+v*.1-_*.06-a*.06,-m*(.74+S*.2-a*.16)+Math.sin(c*1.3)*.03,s*-.05-m*u*.05],[.02+y*.16+h*.15-a*.16,-m*(.3-u*.1)+s*.34+Math.sin(c*.7)*.06,s*-.12]),P=m>0?"L":"R",U=m>0?"R":"L",X={};for(let[Q,J]of[[0,P],[1,U]]){let nt=T[Q],z=-m*(Q?1.42:1),st=xn(Q?[-m*.92,.1,.3-v*.1]:[-m*.86,.1,.42+_*.1]);if(l>0){let _t=c*13+Q*2.6;nt=fn(nt,vn(A,[m*(Q?-.09:.09)+Math.sin(_t)*.05,-.235+Math.cos(_t)*.035,(Q?-.13:.13)+Math.cos(_t)*.05]),l)}let xt=M.P(e["hi"+J]),[Ft,Y,at]=Nu(xt,nt,n.thigh,n.shin,st);Object.assign(X,{["hi"+J]:xt,["kn"+J]:Ft,["an"+J]:Y,["pole"+J]:at,["foot"+J]:Xr(l*(.45+.2*Math.sin(c*11+Q)),z-n.toe[J],0)})}let et=Math.sin(c*2.6)*.05+Math.sin(c*4.1+1)*.03,F=Math.sin(c*2.2+2)*.05+Math.sin(c*5.1)*.025,B=n.arm+n.fore,$=(Q,J,nt,z,st=.93)=>vn(M.C(e["sh"+Q]),pi(M.chest,xn([(Q==="L"?1:-1)*J,nt,z])),B*st),K=(d-1)*.5,dt=$(P,.92,.04+et+K,.2,.92),L=$(U,.9,.16-F+K,-.02,.92),q=Al(.4,.92,p)*(1-o);if(q>0){let Q=s>0==M.C(e.shL)[0]>M.C(e.shR)[0]?"L":"R",J=M.C(e["sh"+Q]),nt=[Math.sign(s)*.36,.33,J[2]-.02],z=Ze(nt,J),st=vn(J,xn(z),Math.min(Ki(z),B*.97)),xt=$(Q==="L"?"R":"L",.8,.52,.05,.94);Q===P?(dt=fn(dt,st,q),L=fn(L,xt,q*.8)):(L=fn(L,st,q),dt=fn(dt,xt,q*.8))}u>0&&(dt=fn(dt,$(P,.62,-.1+et,.78,.9),u*.8),L=fn(L,$(U,.86,.34-F,-.32,.92),u*.8)),o>0&&(dt=fn(dt,$(P,.86,.46+et,.2,.94),o*.8),L=fn(L,$(U,.86,.4-F,0,.94),o*.8));let ot=[-m*.118,x(0,.01)+.01,.012];if(h>0&&(L=fn(L,ot,h),dt=fn(dt,$(P,.62,.78,0,.96),h)),a>0){let Q=Math.sin(c*13)*.1;dt=fn(dt,$(P,.6,.8+Q,.06,.95),a),L=fn(L,fn($(U,.86,.1,.2,.9),$(U,.6,.8-Q,.06,.95),g),a*.9)}if(l>0){let Q=c*15;dt=fn(dt,$(P,.75,.55+Math.sin(Q)*.4,Math.cos(Q)*.5,.95),l),L=fn(L,$(U,.75,.55+Math.cos(Q*1.1)*.4,Math.sin(Q*1.1)*.5,.95),l)}return Fu(X,M,e,n,P,dt,{lift:.22*(1-q),curl:Math.max(.16,a*.95)}),Fu(X,M,e,n,U,L,{lift:.22*(1-q)*(1-h),curl:Math.max(.16,g*a*.95,h*.95),aim:h,pole:h?[-m*.2,.1,-1]:null}),kp(t,e,n,M,X),X.top=vn(M.neck,pi(M.head,Ze([0,1,0],e.head))),X.nod=M.head[1],X}function Fu(i,t,e,n,s,r,{lift:o=.2,curl:a=.16,pole:l=null,aim:c=0,lay:h=null}={}){let u=s==="L"?1:-1,f=t.C(e["sh"+s]),d=Zn(sr(xn(Ze(r,f)),t.chest[1]),-.4,1),g=vn(f,pi(t.chest,[-u*.016,.03,0]),Al(-.1,1,d)),x=pi(t.chest,xn([u*.12,-.62+Al(.3,1,d)*.5,-.78])),[m,p,S]=Nu(g,r,n.arm,n.fore,l?xn(fn(x,l,c)):x);Object.assign(i,{["sh"+s]:g,["el"+s]:m,["ha"+s]:p,["bow"+s]:S,["lift"+s]:o,["curl"+s]:a,["aim"+s]:c,["lay"+s]:h})}var Lp=[[.115,.162],[-.115,.138],[.14,.245],[-.14,.221],[.18,-.235],[-.18,-.235]],k_=[0,0,0,0,0,0],Dp=.045;function H_({sit:i,t,shake:e=0,up:n=0,look:s=0,glad:r=0,deck:o=Op,soil:a=k_,plumb:l=null},c,h){let u=Up(h),f=i>1.5,d=Math.sin(t*1.7),g=Math.sin(t*24)*e,x=r*Math.abs(Math.sin(t*4.6)),m=r*Math.sin(t*4.6),p={},S=Bp(h,[0,(f?.07:o(0,-.1)+.062)+x*.014,-.1+d*.003],[f?-.2:-.06,0,g*.05],[.24+d*.03-n*.2-r*.3,g*.2+s*.25,n*.08+m*.07],[.14-n*.24-r*.26+d*.02,s*.8+g*.7,Math.sin(t*.8)*.05+g*.14+m*.1],l);for(let[_,v]of[["L",1],["R",-1]]){let E=v>0?0:1,R=Math.sin(t*2.4+v*1.5)*.03,T=S.P(h["hi"+_]),A=f?[Lp[E][0],Dp+u.heel-.01+Zn(a[E],-.16,.22),Lp[E][1]]:[v*.195,-.09,.045+R],[y,M,P]=Nu(T,A,u.thigh,u.shin,xn(f?[v*.3,1,.15]:[v*.55,.55,.85]));Object.assign(p,{["hi"+_]:T,["kn"+_]:y,["an"+_]:M,["pole"+_]:P,["foot"+_]:Xr(f?.02-Zn(Math.atan2(a[E+2]-a[E],.083),-.7,.7):.55+R*3,v*(f?.3:.2)-u.toe[_],0)});let U=S.C(h["sh"+_]),X=f?[v*.165,Dp+.016+Zn(a[E+4],-.12,.16),-.205]:[v*.07,o(0,.06)+.022,.055],et=vn(U,pi(S.chest,xn([v*(.42+r*.22),.8+Math.sin(t*15)*.16*(1-r),.42-r*.22+m*v*.16])),(u.arm+u.fore)*$i(.84,.95,r)),F=Math.max(v>0?n:0,r);Fu(p,S,h,u,_,fn(X,et,F),{lift:F>.5?.1:f?.9:.55,curl:F>.02?Math.max(.2,F*(1-r*.8)):f?0:.1,...f?{pole:[-v*.4,0,-.92],lay:[v,0,-.12],aim:1-F}:0})}return kp(c,h,u,S,p),p.top=vn(S.neck,pi(S.head,Ze([0,1,0],h.head))),p.nod=S.head[1],p}function kp(i,t,e,n,s){let r=(o,a,l,c)=>{let h=pi(a,l),u=o*12;for(let f=0;f<3;f++)i[u+f*4]=a[0][f],i[u+f*4+1]=a[1][f],i[u+f*4+2]=a[2][f],i[u+f*4+3]=c[f]-h[f]};r(0,n.hip,t.hips,n.H),r(1,n.mid,t.spine,n.waist),r(2,n.chest,t.chest,n.ribs),r(3,n.head,t.head,n.neck);for(let[o,a,l,c]of[["L",4,10,16],["R",7,13,17]]){let h=(P,U,X,et)=>Du(Fp(Ze(X,U),et),e.rest[o][P],P===0?N_:P===1?U_:O_),u=s["sh"+o],f=s["el"+o],d=s["ha"+o],g=h(0,u,f,s["bow"+o]),x=h(1,f,d,s["bow"+o]),m=xn(Ze(d,f)),p=s["lay"+o],S=xn(vn(m,F_,s["lift"+o])),_=p?xn(fn(S,p,s["aim"+o])):S,v=Du(Np(m,_),x,B_),E=v[2],R=Math.cos(s["curl"+o]*1.45),T=Math.sin(s["curl"+o]*1.45)*(o==="L"?1:-1),A=E,y=P=>vn(vn(Wr(P,R),ra(A,P),T*-1),A,sr(A,P)*(1-R)),M=vn(d,pi(v,Ze(t["fi"+o],t["ha"+o])));r(a,g,t["sh"+o],u),r(a+1,x,t["el"+o],f),r(a+2,v,t["ha"+o],d),r(c,v.map(y),t["fi"+o],M),r(l,h(2,s["hi"+o],s["kn"+o],s["pole"+o]),t["hi"+o],s["hi"+o]),r(l+1,h(3,s["kn"+o],s["an"+o],s["pole"+o]),t["kn"+o],s["kn"+o]),r(l+2,s["foot"+o],t["an"+o],s["an"+o])}}var wb=new Float64Array(ys*4),Tb=new Float64Array(ys*4),Ab=new Float32Array(ys*12),Rb=new Float64Array(ys);var V_={short:i=>Math.pow(Math.sin(Math.PI*Zn(i*.83+.135,0,1)),.72)*(1-Math.pow(i,11)),long:i=>Math.pow(Math.sin(Math.PI*Zn(i*.8+.13,0,1)),.46)*Math.pow(1-Math.pow(i,18),.5),fish:i=>Math.pow(Math.sin(Math.PI*Zn(i*.72+.22,0,1)),.7)*(1-Math.pow(i,9)),gun:i=>Math.pow(Math.sin(Math.PI*Zn(i*.92+.06,0,1)),.9)},Hp=(i,t)=>{let e=Vp[i][0],n=Zn(t/e+.5,0,1);return Rl(n)+.021},Vp={short:[1.32,.15],long:[1.62,.152],fish:[1.18,.172],gun:[1.58,.136]},Rl=i=>.085*Math.pow(Math.max(0,i-.42)/.58,2.4)+.03*Math.pow(Math.max(0,.4-i)/.4,2);function Gp(i){let[t,e]=Vp[i],n=56,s=14,r=[],o=[],a=[],l=[],c=[],h=V_[i],u=(m,p)=>{let S=e*Math.max(0,h(m)),_=Math.cos(p),v=Math.sin(p),E=v>=0,R=Math.sign(_)*Math.pow(Math.abs(_),.8),T=(m-.5)*t;i==="fish"&&m<.12&&(T-=Math.max(0,Math.abs(R)-.22)*.13*(1-m/.12));let A=Math.min(1,S/e*1.7)*(E?.026:.024)*Math.pow(Math.abs(v),E?.82:.55);return[R*S,Rl(m)+(E?A:-A)-.004,T]},f=s*2;for(let m=0;m<=n;m++)for(let p=0;p<=f;p++){let S=Zn(m/n,.003,.997),_=p/f*Math.PI*2,v=.004,E=.02;r.push(...u(S,_)),l.push(Math.min(1,Math.pow(Math.abs(Math.cos(_)),.8))),c.push(0);let R=Ze(u(Math.min(.999,S+v),_),u(Math.max(.001,S-v),_)),T=Ze(u(S,_+E),u(S,_-E)),A=ra(T,R);A=Ki(A)>1e-9?xn(A):[0,0,m?1:-1];let y=[Math.cos(_),Math.sin(_)*.4,0];if(sr(A,y)<0&&(A=Wr(A,-1)),o.push(...A),m<n&&p<f){let M=m*(f+1)+p,P=M+f+1;a.push(M,M+1,P,M+1,P+1,P)}}for(let[m,p,S,_]of[[0,-.41,.095,0],[.082,-.325,.074,.22],[-.082,-.325,.074,-.22]])for(let v of[1,-1]){let E=r.length/3,R=Rl(p+.5)-.018,T=6,A=6;for(let y=0;y<=A;y++)for(let M=0;M<=T;M++){let P=y/A,U=M/T,X=.062-.115*P*P,et=-.038-.075*Math.pow(P,1.5),F=p*t+$i(X,et,U),B=.0065*Math.sin(Math.PI*Math.pow(U,.6))*(1-P*.8);if(r.push(m*h(p+.5)*(i==="gun"?.8:1)+_*S*P+v*B,R-S*Math.sin(P*1.57),F),o.push(...xn([v,-.1,$i(.5,-.3,U)])),l.push(P),c.push(1),y<A&&M<T){let $=E+y*(T+1)+M,K=$+T+1;a.push($,$+1,K,$+1,K+1,K)}}}let d=22,g=6,x=r.length/3;for(let m=0;m<=d;m++)for(let p=0;p<=g;p++)if(r.push(m/d,p/g*Math.PI*2,0),o.push(0,1,0),l.push(m/d),c.push(2),m<d&&p<g){let S=x+m*(g+1)+p,_=S+g+1;a.push(S,S+1,_,S+1,_+1,_)}return{p:Float32Array.from(r),n:Float32Array.from(o),rim:l,part:c,i:Uint16Array.from(a),length:t,tail:[0,Rl(.05)+.016,-.455*t]}}var Wp=1.3,Uu=.9,Xp="short",W_=i=>{let t=new ce(i);return`vec3(${[t.r,t.g,t.b].map(e=>e.toFixed(4))})`},X_=Object.entries({SKIN:"#e6ae80",MANE:"#ffd494",WEAR:"#ff9a1a",TRIM:"#ffffff",LEGS:"#0e8fa0",INK:"#ffa51f",CREAM:"#fff6e6",EYES:"#2f9bc4"}).map(([i,t])=>`const vec3 ${i}=${W_(t)};`).join(""),q_=`
float line(float d,float w){float a=fwidth(d);return 1.-smoothstep(w-a,w+a,abs(d));}
float inside(float d){float a=fwidth(d);return 1.-smoothstep(-a,a,d);}
float dots(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
`,Y_=`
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
`,Z_=`
vec3 deck(vec3 b,vec3 n){float z=b.z/LONG+.5,e=abs(b.x)-.034-.05*smoothstep(.5,1.,z);vec3 a=mix(INK,CREAM,inside(e));a=mix(a,vec3(1.),line(e-.006,.004));
 float pad=inside(max(max(.052-z,z-.205),abs(b.x)-.060+.35*max(0.,.10-z)))*step(.2,n.y);return mix(a,vec3(.030,.032,.040)*(.75+.5*step(.5,fract((b.x+abs(b.z+LONG*.36)*.6)*62.))),pad);}
`;function qp(i,t,e,n,s,r=""){let o=new Ye;return o.onBeforeCompile=a=>{Object.assign(a.uniforms,{uOwn:t,uT:i.time},e.uniforms),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vB,vL;uniform float uT;${e.vary}${e.vertex}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=position;vL=normal;${r}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB,vL;uniform float uOwn;${e.vary}${X_}${q_}${n}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=${s};`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*(uOwn+f*.35);}`)},o.customProgramCacheKey=()=>s,o}var qr=Gp(Xp);function Yp(i,t){let e=qr.part.findIndex(o=>o>1),n=new Me,s=qr.i.findIndex(o=>o>=e);n.setAttribute("position",new Ee(qr.p.slice(0,e*3),3)),n.setAttribute("normal",new Ee(qr.n.slice(0,e*3),3)),n.setIndex(new Ee(qr.i.slice(0,s),1));let r=new de(n,qp(i,t,{uniforms:{},vary:"",vertex:""},Z_.replaceAll("LONG",qr.length.toFixed(3)),"deck(vB,normalize(vL))"));return r.scale.setScalar(Wp*Uu),r.castShadow=r.receiveShadow=!0,r}async function Zp(i,t,e){let n=(await Cp(Uint8Array.from(atob(e),F=>F.charCodeAt(0)),()=>{}))[1],s=n.n,r=new Int16Array(n.vertex),o=new Int32Array(n.vertex),a=new Uint8Array(n.vertex),l=n.J,c=new Float32Array(s*3),h=new Float32Array(s*3),u=new Uint8Array(s*4),f=new Uint8Array(s*4),d=new Uint8Array(s*4);for(let F=0;F<s;F++){for(let B=0;B<3;B++)c[F*3+B]=r[F*12+B]/32767*1.3,h[F*3+B]=(o[F*6+2]<<22-B*10>>22)/511;for(let B=0;B<4;B++)d[F*4+B]=a[F*24+20+B],B<3&&(u[F*4+B]=a[F*24+12+B],f[F*4+B]=a[F*24+16+B])}let g=new Me,x=(F,B,$,K)=>g.setAttribute(F,new Ee(B,$,K));x("position",c,3),x("normal",h,3),x("skinIndex",u,4),x("skinWeight",f,4,!0),x("aK",d,4,!0),g.setIndex(new Ee(n.index,1));let m=new Gt(1,.6),p=new N,S=[l.elL[0]-l.shL[0],l.elL[1]-l.shL[1]],_=Math.hypot(...S),v=F=>F.toFixed(4),E=Y_.replaceAll("HEAD_K",v(n.k)).replaceAll("HEAD_Y",v(l.head[1])).replaceAll("ARM",`vec4(${[l.shL[0],l.shL[1],S[0]/_,S[1]/_].map(v)})`),R=new Hs(g,qp(i,i.rider.own,{uniforms:{uMood:{value:m},uWind:{value:p}},vary:"varying vec4 vK;",vertex:"attribute vec4 aK;uniform vec3 uWind;"},E,"paint(int(vK.z+.5),vB,vK)*mix(.6,1.,vK.x)","vK=vec4(aK.xy,aK.z*255.,aK.w);if(abs(vK.z-1.)<.5){float s=max(0.,aK.y-.16)*1.19;s*=s;float f=uT*8.+position.x*34.+position.z*21.-aK.y*3.;transformed+=(uWind+vec3(sin(f),sin(f*1.3+1.)*.6,cos(f*.9))*.010)*s;}")),T=Array.from({length:ys},()=>{let F=new ds;return F.matrixAutoUpdate=F.matrixWorldAutoUpdate=!1,F}),A=new Float32Array(ys*12);R.bindMode="detached",R.bind(new Vs(T,T.map(()=>new ye)),new ye),R.scale.setScalar(Wp),R.castShadow=R.receiveShadow=!0,R.frustumCulled=!1,i.rider.body.add(R);let y=(F,B)=>Hp(Xp,B/Uu)*Uu,M=2,P=9,U=t.up,X=0,et=0;return i.rider.act=(F,B,$,K=0)=>{P=t.up&&!U?0:P+B,U=t.up,X+=((P<1.7?1:0)-X)*(1-Math.exp(-B*9)),et+=(xe($*1.35,-.9,.9)-et)*(1-Math.exp(-B*7)),m.y+=((X>.3?1:.6)-m.y)*(1-Math.exp(-B*10)),M-=B,M<-.14&&(M=1.7+Math.random()*3.2),m.x=M<0?Math.abs(M+.07)/.07:1,p.set(-et*.02-K*.025,.012+X*.01,-.055-.012*Math.sin(F*3.1)-K*.13),zp({goofy:!0,lean:et*(1-X*.6),crouch:.12+.1*Math.sin(F*2.4+.6)+K*.72,air:0,fall:0,cheer:K?0:X,both:1,wide:1-K*.45,tuck:K*.76,low:K*.29,grab:K*.46,deck:y,t:F},A,l);for(let dt=0;dt<ys;dt++){let L=dt*12;T[dt].matrixWorld.set(A[L],A[L+1],A[L+2],A[L+3],A[L+4],A[L+5],A[L+6],A[L+7],A[L+8],A[L+9],A[L+10],A[L+11],0,0,0,1)}},i.rider.act(0,.016,0),R}var Ct=(i,t,e)=>new N(i,t,e),xe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Jt=(i,t,e)=>i+(t-i)*e,pe=(i,t,e)=>{let n=xe((e-i)/(t-i));return n*n*(3-2*n)},tn=i=>new ce(i),Bu=11,_n=()=>(Bu=Bu*16807%2147483647,(Bu-1)/2147483646),Ve=(i,t)=>i+_n()*(t-i),$p=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ou=new Float64Array(65536).fill(-1),Cl=(i,t)=>{if(i<-128||i>127||t<-128||t>127)return $p(i,t);let e=(i+128)*256+t+128;return Ou[e]<0?Ou[e]=$p(i,t):Ou[e]},Pe=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return Jt(Jt(Cl(e,n),Cl(e+1,n),o),Jt(Cl(e,n+1),Cl(e+1,n+1),o),a)},rr=(i,t)=>Pe(i,t)*.55+Pe(i*2.1+5,t*2.1+9)*.3+Pe(i*4.3+1,t*4.3+3)*.15,aa=i=>Math.atan2(Math.sin(i),Math.cos(i)),rn=14,mi=1.15,Yr=i=>9.5+.55*Math.sin(2*i+.6)+.3*Math.sin(3*i+1),Il=Math.atan2(2.4,-9.3),Zr=(i,t)=>new hn(i.map(([e,n])=>Ct(e,0,n))).getPoints(t),Kp=Zr([[2.3,-6.3],[.9,-4.6],[-1.3,-2.6],[-1,-.2],[.7,1.7],[.1,4],[1,6.4],[1.4,9]],54),Hu=[Zr([[-6,-2.4],[-4.6,-.9],[-2.6,-.75],[-1.1,-.75],[.6,-.8],[2.2,-.4],[3.3,.5]],26),Zr([[2.2,-.4],[3.6,-1.7],[5.4,-2.5]],14),Zr([[3.3,.5],[3.1,2.6],[4.4,4.2],[5.2,5.2]],16),Zr([[-4.6,-.9],[-4.4,.6],[-3.4,2.4]],12)],$r=(i,t,e)=>{let n=1e9;for(let s=0;s<i.length-1;s++){let r=i[s],o=i[s+1],a=o.x-r.x,l=o.z-r.z,c=xe(((t-r.x)*a+(e-r.z)*l)/(a*a+l*l)),h=t-r.x-a*c,u=e-r.z-l*c,f=h*h+u*u;f<n&&(n=f)}return Math.sqrt(n)},Ji=(i,t,e,n,s)=>Math.exp(-((i-e)**2+(t-n)**2)/(2*s*s)),Jp=[[3.9,1.3,1.7,1.05],[4.5,-.9,1,1.05],[2.6,-2.5,1,1.1],[-3.4,3.2,1.2,1],[-5.6,1.7,2.1,1.05],[6.3,-4,2.3,1.15],[-2.9,-4.6,1.1,1.2]],$_=(i,t)=>Math.min($r(Kp,i,t),Math.hypot(i-2.3,t+6.3)-.55),jp=(i,t)=>{let e=[];return(n,s)=>{let r=Math.floor(n)+16,o=Math.floor(s)+16;if(r<0||r>31||o<0||o>31)return $r(i,n,s);let a=e[r*32+o];if(!a){a=e[r*32+o]=[];for(let c=0;c<i.length-1;c++)$r([i[c],i[c+1]],r-15.5,o-15.5)<t+.72&&a.push([i[c],i[c+1]])}let l=99;for(let c of a)l=Math.min(l,$r(c,n,s));return l}},K_=jp(Kp,1.1),zu=[...Hu,Zr([[4.7,4.55],[5.2,5.2],[5.25,6.3]],8)].map(i=>jp(i,.5));function be(i,t,e=Math.min(K_(i,t),Math.hypot(i-2.3,t+6.3)-.55)){let n=Math.hypot(i,t),s=Math.atan2(i,t),r=.95+(rr(i*.35+3,t*.35)-.5)*.75;r+=2.4*Ji(i,t,-6.2,-3.6,1.45)+3.2*Ji(i,t,2.4,-9.3,1.75)+1.7*Ji(i,t,-3.6,-11,1.8)+1.2*Ji(i,t,11,-4.4,1.6)+1.1*Ji(i,t,-11.6,1.2,1.4)+.9*Ji(i,t,7.6,-9.6,1.5);for(let[h,u,f,d]of Jp){let g=Math.hypot(i-h,t-u);g<f*1.5&&(r=Jt(d,r,pe(f*.75,f*1.5,g)))}let o=Ji(i,t,-6.2,-3.6,.62),a=Ji(i,t,2.4,-9.3,.95);r=Jt(r,3.2,o*.7),r=Jt(r,3.72,Math.min(1,a*1.25)),r=Jt(r,3.66,Math.min(1,Ji(i,t,1.32,-8.78,.62)*1.4)),Math.abs(aa(s-Il))>.2&&(r=Jt(mi-.1,r,pe(.5,1.25,Math.abs(n-Yr(s)))));let l=Math.hypot((i-1.5)/9,(t-13)/7.5)+(rr(i*.5+7,t*.5)-.5)*.2,c=1-pe(.6,.97,l);return r=Jt(r,.24,1-pe(.9,1.25,l)),r=Jt(r,-1.5,c),r=Jt(-.6,r,pe(.34,1.08,e)),r-pe(13.1,14,n)*.3*(1-c)}var Vu=(i,t)=>[Pe(Math.sin(i)*4+9,Math.cos(i)*4+t*5),Pe(Math.sin(i)*9+3,Math.cos(i)*9+t*9)],Qp=(i,t,e)=>rn*(1-Math.pow(i,1.55)*.94)*(1+((t-.8)*.2+(e-.5)*.08)*Math.min(1,i*5)),tm=(i,t,e)=>Jt(i,-10.5-2*e,Math.pow(t,.92));function em(i,t){let e=be(rn*Math.sin(i),rn*Math.cos(i)),n=0,s=1;for(let a=0;a<22;a++){let l=(n+s)/2;tm(e,l,Vu(i,l)[0])>t?n=l:s=l}let[r,o]=Vu(i,n);return n<1e-4?rn:Qp(n,r,o)}var Ti={th:-1.42,y:-2.12,a:5.15,b:2.5,p:2.7},ku=new Map,jt=(i,t,e,n=.04)=>{let s=i+" "+t+" "+e+" "+n;return ku.has(s)||ku.set(s,new Tl(i,t,e,1,Math.min(n,i/2.1,t/2.1,e/2.1))),ku.get(s)},_e=(i,t,e,n=14)=>new On(i,t,e,n),Fn=(i,t,e=12)=>new No(i,t,e),Ce=(i,t=2)=>new Wo(i,t),oi=(i,t=[0,0,0],e=[1,1,1])=>new ye().compose(Ct(...i),new Ln().setFromEuler(new pn(...t)),Ct(...e));function O(i,t,e=[0,0,0],n=[0,0,0],s=[1,1,1],r=.22){let o=!!i.index,a=o?i.toNonIndexed():i,l=x=>{let m=a.attributes[x];return new Ee(o?m.array:m.array.slice(),m.itemSize)};i=new Me,i.setAttribute("position",l("position")),i.setAttribute("normal",l("normal")),i.computeBoundingBox();let{min:c,max:h}=i.boundingBox,u=i.attributes.position,f=tn(t),d=new Float32Array(u.count*3),g=h.y-c.y||1;for(let x=0;x<u.count;x++){let m=1-r*(1-(u.getY(x)-c.y)/g);d[x*3]=f.r*m,d[x*3+1]=f.g*m,d[x*3+2]=f.b*m}return i.setAttribute("color",new Ee(d,3)),i.applyMatrix4(oi(e,n,s))}var Ae=i=>Rp(i,!1),J_=(i,t,e,n,s=0,r=1)=>i.clone().applyMatrix4(oi([t,e,n],[0,s,0],[r,r,r]));async function nm(i,t,e){let n=performance.now(),s=async(tt=10)=>{performance.now()-n>tt&&(await e(),n=performance.now())},r=[],o=[],a=[],l=[],c=[],h=(tt,rt,yt,Et="#ffc66b",gt=1,mt=_n()*9,ct=0)=>c.push([tt,rt,yt,tn(Et),gt,mt,ct]),u=new Ye({vertexColors:!0}),f=(tt,rt=u,yt=!0,Et=!0)=>{let gt=new de(tt,rt);return gt.castShadow=yt,gt.receiveShadow=Et,gt},d=new Sn({color:"#8fc4e8"});t.paneMat=d;let g=512,x=new Uint8Array(g*g*4),m=new Uint8Array(g*g*4),p=tn(),S=(tt,rt,yt=1)=>{p.copy(tt).convertLinearToSRGB(),x[rt]=xe(p.r*yt)*255,x[rt+1]=xe(p.g*yt)*255,x[rt+2]=xe(p.b*yt)*255,x[rt+3]=255},_=tn("#55a84a"),v=tn("#93cc56"),E=tn("#3a8f50"),R=tn("#f6dda4"),T=tn("#d9c78e"),A=tn("#bfa888"),y=tn("#e9c98f"),M=tn("#8d5b3a"),P=tn("#b4dd5f"),U=tn(),X=(tt,rt,yt)=>U.copy(_).lerp(v,pe(.3,.72,rr(tt*.55,rt*.55))).lerp(E,pe(.55,.8,rr(tt*.4+20,rt*.4))*.65).lerp(P,pe(1.6,3.6,yt)*.6);for(let tt=0;tt<g;tt++){await s();for(let rt=0;rt<g;rt++){let yt=-rn+2*rn*(rt+.5)/g,Et=-rn+2*rn*(tt+.5)/g,gt=tt*g+rt,mt=Math.hypot(yt,Et);if(mt>rn+.3)continue;let ct=be(yt,Et),Pt=Pe(yt*5,Et*5),kt=Math.atan2(yt,Et),Zt=.6;if(ct>.3)for(let ae of zu)Zt=Math.min(Zt,ae(yt,Et));m[gt*4]=xe((ct+1.5)/2.5)*255,m[gt*4+1]=Zt/.6*255,m[gt*4+2]=Math.abs(aa(kt-Il))>.2?xe(Math.abs(mt-Yr(kt)))*255:255,m[gt*4+3]=255,X(yt,Et,ct),Math.abs(yt+5.6)<1.5&&Math.abs(Et-1.7)<1.15&&U.lerp(M,.92),S(U,gt*4,.95+Pt*.1)}}let et=new ps(x,g,g);et.colorSpace=on,et.magFilter=Xn,et.minFilter=ui,et.generateMipmaps=!0,et.anisotropy=4,et.needsUpdate=!0;let F=new ps(m,g,g);F.magFilter=F.minFilter=Xn,F.needsUpdate=!0;let B=async(tt,rt,yt)=>{let Et=[],gt=[],mt=[];for(let Zt=0;Zt<=tt;Zt++){await s();for(let ae=0;ae<=rt;ae++){let Bt=rn*Zt/tt,ie=ae/rt*Math.PI*2,Yt=Bt*Math.sin(ie),le=Bt*Math.cos(ie);Et.push(Yt,yt(Yt,le),le),gt.push((Yt+rn)/2/rn,(le+rn)/2/rn)}}for(let Zt=0;Zt<tt;Zt++)for(let ae=0;ae<rt;ae++){let Bt=Zt*(rt+1)+ae,ie=Bt+rt+1;mt.push(Bt,ie,ie+1,Bt,ie+1,Bt+1)}let ct=new Me;ct.setAttribute("position",new he(Et,3)),ct.setAttribute("uv",new he(gt,2)),ct.setIndex(mt),ct.computeVertexNormals();let Pt=ct.attributes.normal.array,kt=(rt+1)*3;return Pt.copyWithin(Pt.length-kt,Pt.length-2*kt,Pt.length-kt),ct},$=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;t.NOISE=$;let K=new Ye({map:et}),dt=tt=>`vec3(${tt.r.toFixed(4)},${tt.g.toFixed(4)},${tt.b.toFixed(4)})`;K.onBeforeCompile=tt=>{tt.uniforms.uH={value:F},tt.vertexShader=tt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform sampler2D uH;`+$).replace("#include <map_fragment>",`#include <map_fragment>
    {vec2 q=vW.xz+vW.y*vec2(.9,-.7);vec3 F=texture2D(uH,vMapUv).rgb;float hh=F.r*2.5-1.5,near=smoothstep(.026,.01,fwidth(vW.x)+fwidth(vW.z));
    float a=vn(q*vec2(9.,3.2)+vn(q*2.)*3.),b=vn(q*vec2(3.,11.)+7.),e2=vn(q*13.+9.),e3=near>0.?vn(q*39.+3.):.5,eg=(vn(q*4.7)-.5)*.74+(e2-.5)*.25+(e3-.5)*.08;
    vec3 k=diffuseColor.rgb*(.88+.16*a+.1*b);k*=1.+near*.16*(vn(q*vec2(46.,15.)+vn(q*7.)*5.)-.5);
    float f=hh+eg*.17,w=max(.006,fwidth(f)*.75),S=1.-smoothstep(.45-w,.45+w,f);
    k*=1.+.2*(1.-smoothstep(.45,.56,f));k=mix(k,${dt(R)}*(.93+.1*a+near*.08*(e3-.5))*(1.-.3*smoothstep(.35,.45,f)),S);k=mix(k,${dt(T)},1.-smoothstep(-.5,.02,hh));
    float d=F.g*.6+eg*.11,wd=max(.005,fwidth(d)*.75),D=(1.-smoothstep(.23-wd,.23+wd,d))*(1.-S);k*=1.+.16*(1.-smoothstep(.23,.31,d))*(1.-S);k=mix(k,${dt(y)}*(.88+.16*b+near*.1*(e3-.5))*(1.-.26*smoothstep(.12,.23,d)),D);
    float g=F.b+eg*.15,wg=max(.006,fwidth(g)*.75),B=(1.-smoothstep(.43-wg,.43+wg,g))*.96;k=mix(k,${dt(A)}*(.84+.2*e2+near*.24*(e3-.5))*(1.-.2*smoothstep(.3,.43,g)),B);
    diffuseColor.rgb=k;}`)};let L=t.lite?74:104,q=t.lite?150:300,ot=await B(L,q,(tt,rt)=>be(tt,rt)),Q=ot.attributes.position.array;if(!t.lite)for(let tt=1,rt=L*(q+1);tt<q;tt+=2)for(let yt=0;yt<3;yt++)Q[(rt+tt)*3+yt]=(Q[(rt+tt-1)*3+yt]+Q[(rt+tt+1)*3+yt])/2;let J=f(ot,K);i.add(J),await s();{let yt=[],Et=[],gt=[],mt=tn(),ct=[],Pt=[],kt=["#4f9a3d","#94623f","#a8764e","#b99478","#9d8272","#b39a8b","#8f7c80","#84738a"].map(tn);for(let D=0;D<=150;D++){let it=D/150*Math.PI*2;ct.push(be(rn*Math.sin(it),rn*Math.cos(it)))}let Zt=ct.map((D,it)=>{let At=it%150/150*Math.PI*2,Rt=rn*.985*Math.sin(At),St=rn*.985*Math.cos(At),Xt=be(Rt,St),Wt=Pe(Rt*5,St*5);return X(Rt,St,Xt).lerp(R,1-pe(.34,.56,Xt+(Wt-.5)*.1)).lerp(T,1-pe(-.5,.02,Xt)).clone()}),ae=D=>mt.copy(Zt[D]);for(let D=0;D<=24;D++)for(let it=0;it<=150;it++){let At=D/24,Rt=it%150/150*Math.PI*2,[St,Xt]=Vu(Rt,At),Wt=D?Qp(At,St,Xt):rn,Kt=D?tm(ct[it],At,St):ct[it];yt.push(Wt*Math.sin(Rt),Kt,Wt*Math.cos(Rt));let me=xe((ct[it]-Kt)/11*9+(Xt-.5)*.9,0,6.99);mt.copy(kt[Math.floor(me)]).lerp(kt[Math.floor(me)+1],pe(.7,1,me%1)).multiplyScalar(1-At*.25),Et.push(mt.r,mt.g,mt.b)}for(let D=0;D<=24;D++)for(let it=0;it<=150;it++){let At=pe(.03,.5,ct[it]);ae(it),Pt.push(mt.r,mt.g,mt.b,(ct[it]-yt[(D*151+it)*3+1]+(1-At)*.5)/Math.max(At,.05))}for(let D=0;D<24;D++)for(let it=0;it<150;it++){let At=D*151+it,Rt=At+150+1;gt.push(At,Rt,Rt+1,At,Rt+1,At+1)}let Bt=new Me;Bt.setAttribute("position",new he(yt,3)),Bt.setAttribute("lip",new he(Pt,4)),Bt.setAttribute("color",new he(Et,3)),Bt.setIndex(gt),Bt.computeVertexNormals();let ie=new Ye({vertexColors:!0});ie.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 lip;varying vec4 vL;varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=lip;vP=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vL;varying vec3 vP;${$}
      vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
      vec4 blocks(vec3 p,out float crack){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;vec3 id=i;for(int z=-1;z<2;z++)for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec3 g=vec3(x,y,z),o=h33(i+g),r=g+o*.8+.1-f;float d=dot(r,r);if(d<a){b=a;a=d;id=i+g;}else if(d<b)b=d;}crack=sqrt(b)-sqrt(a);return vec4(h33(id+7.7),h33(id+3.1).x);}
      vec4 bk;float ck;`).replace("#include <color_fragment>",`#include <color_fragment>
      {float dn=vL.w,wv=(vn(vP.xz*.55)-.5)*1.1+(vn(vP.xz*2.3)-.5)*.25;bk=blocks(vP*vec3(1.05,1.5,1.05)+vec3(0.,wv,0.),ck);
      float d=dn+wv*.6+(bk.w-.5)*.35;vec3 k=mix(vec3(.30,.135,.065),vec3(.42,.215,.105),smoothstep(.5,1.5,d));k=mix(k,vec3(.52,.33,.19),smoothstep(1.7,2.1,d));k=mix(k,vec3(.40,.28,.22),smoothstep(3.,3.5,d));k=mix(k,vec3(.33,.27,.27),smoothstep(4.8,5.6,d));k=mix(k,vec3(.24,.21,.26),smoothstep(7.,8.6,d));
      k*=.84+.34*bk.x;k*=mix(.45,1.,smoothstep(.0,.16,ck));k*=.93+.14*vn(vP.xy*9.+vP.z*7.);diffuseColor.rgb=k;}
      {vec2 cv=vec2(dot(vP.xz,vec2(${Math.cos(Ti.th).toFixed(4)},${(-Math.sin(Ti.th)).toFixed(4)})),vP.y-(${Ti.y.toFixed(3)}))/vec2(${Ti.a.toFixed(3)},${Ti.b.toFixed(3)});if(dot(vP.xz,vec2(${Math.sin(Ti.th).toFixed(4)},${Math.cos(Ti.th).toFixed(4)}))>3.&&pow(abs(cv.x),${Ti.p.toFixed(2)})+pow(abs(cv.y),${Ti.p.toFixed(2)})<1.)discard;}
      {float a=atan(vP.x,vP.z)*14.,e=.13+.2*vn(vec2(a*1.1,3.))+.1*vn(vec2(a*3.7,8.)),w=clamp(fwidth(vL.w),.004,.05);
      diffuseColor.rgb*=mix(1.,.62,1.-smoothstep(e,e+.3,vL.w));diffuseColor.rgb=mix(diffuseColor.rgb,vL.rgb*(.96-.26*vL.w/e),1.-smoothstep(e-w,e+w,vL.w));}`).replace("#include <normal_fragment_maps>","{float rk=smoothstep(.25,.6,vL.w);vec3 tl=(bk.xyz-.5)*vec3(1.5,1.1,1.5)*rk;normal=normalize(normal+(viewMatrix*vec4(tl,0.)).xyz);}")};let Yt=f(Bt,ie,!1,!0);i.add(Yt);let le=[],w=[],H=[],j=0;for(let D=0;D<=150;D++){let it=D/150*Math.PI*2,At=(rn-.01)*Math.sin(it),Rt=(rn-.01)*Math.cos(it),St=Math.min(0,ct[D]);le.push(At,.02,Rt,At*1.001,St-.05,Rt*1.001),w.push(it,1,it,0),D<150&&(ct[D]<0||ct[D+1]<0)&&H.push(j,j+1,j+3,j,j+3,j+2),j+=2}let G=new Me;G.setAttribute("position",new he(le,3)),G.setAttribute("uv",new he(w,2)),G.setIndex(H),i.add(new de(G,new Be({transparent:!0,side:2,uniforms:{uT:t.time,uA:t.w1,uB:t.w2,uF:t.foam,uL:t.lum},vertexShader:"varying vec2 v;varying float y;void main(){v=uv;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying float y;uniform float uT,uL;uniform vec3 uA,uB,uF;${$}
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
    }`})))}await s();let nt=new qo({roughness:.22,metalness:0,transparent:!0});t.wet={value:.3};let z=Te.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? (getShadow\( directionalShadowMap[^;]*?\)) : 1\.0;/,"directLight.color *= mix( uWet, 1.0, receiveShadow ? $1 : 1.0 );");nt.onBeforeCompile=tt=>{Object.assign(tt.uniforms,{uT:t.time,uH:{value:F},uA:t.w1,uB:t.w2,uF:t.foam,uS:t.skyC,uP:t.surf,uD:t.surfD,uL:t.lum,uSf:t.self,uSea:t.sea,uIs:t.isle,uWet:t.wet});let rt=`uniform float uT,uL,uSf,uSea,uWet;uniform vec4 uIs;uniform sampler2D uH;uniform vec3 uA,uB,uF,uS;uniform vec2 uP,uD;varying vec3 vW;varying float vB;varying vec2 vU;${$}`;tt.vertexShader=tt.vertexShader.replace("#include <common>",`#include <common>
`+rt).replace("#include <begin_vertex>",`#include <begin_vertex>
    vU=uv;float hh=texture2D(uH,uv).r*2.5-1.5;float sea=smoothstep(-.5,-1.4,hh);vec2 q=position.xz-uP,nr=normalize(uP),tg=vec2(nr.y,-nr.x);float al=dot(q,tg)+.45*dot(uD,tg),sd=-dot(q,nr);
    float rad=length(position.xz);float edge=1.-smoothstep(13.4,14.,rad);
    vB=.95*uSea*(1.-.72*uIs.z)*exp(-pow((sd-.74)/.44,2.))*exp(-pow(al/1.75,2.))*edge;
    transformed.y+=sea*edge*(sin(position.x*1.1+uT*1.2)*.05+sin(position.z*1.7-uT*1.5+position.x*.6)*.05)+vB;vW=transformed;`),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
`+rt+"float foamK,glint;").replace("#include <lights_fragment_begin>",z).replace("#include <color_fragment>",`float dep=-(texture2D(uH,vU).r*2.5-1.5);vec2 q=vW.xz;if(dep<-.3||(dep<-.01&&length(q)>13.8))discard;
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
      normal=normalize((viewMatrix*vec4(normalize(vec3(-g.x*1.15,1.,-g.y*1.15)),0.)).xyz);}`).replace("#include <emissivemap_fragment>","{float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSf+uS*(fr*.75+.05)*(1.-foamK)+uF*glint*uL*.95;}")};let st=f(await B(t.lite?72:96,t.lite?150:220,()=>0),nt,!1,!0);st.renderOrder=1,i.add(st),await s();let xt=new Be({transparent:!0,side:2,depthWrite:!1,uniforms:{uT:t.time,uA:t.w1,uF:t.foam,uL:t.lum},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT,uL;uniform vec3 uA,uF;${$}void main(){float s=vn(vec2(v.x*13.,v.y*4.5-uT*2.3)),s2=vn(vec2(v.x*30.,v.y*9.-uT*3.6));float k=s*.6+s2*.4;float ed=smoothstep(0.,.16,v.x+(s2-.5)*.1)*smoothstep(1.,.84,v.x+(s2-.5)*.1);float a=ed*(1.-smoothstep(.35,1.,v.y+(s-.5)*.5));vec3 c=mix(mix(uA,uF,.38),uF,smoothstep(.32,.72,k+v.y*.3))*uL;gl_FragColor=vec4(c,a*(.72+.28*k));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Ft=(tt,rt,yt)=>{let Et=[],gt=[],mt=[];for(let kt=0;kt<=rt;kt++)for(let Zt=0;Zt<=tt;Zt++)Et.push(...yt(Zt/tt-.5,kt/rt)),gt.push(Zt/tt,kt/rt);for(let kt=0;kt<rt;kt++)for(let Zt=0;Zt<tt;Zt++){let ae=kt*(tt+1)+Zt,Bt=ae+tt+1;mt.push(ae,Bt,Bt+1,ae,Bt+1,ae+1)}let ct=new Me;ct.setAttribute("position",new he(Et,3)),ct.setAttribute("uv",new he(gt,2)),ct.setIndex(mt);let Pt=new de(ct,xt);Pt.renderOrder=2,i.add(Pt)};for(let[tt,rt,yt]of[[-.2,.24,9],[.36,.13,7],[.02,.07,5]])Ft(10,26,(Et,gt)=>{let mt=tt+Et*rt*(1+gt*.35),ct=rn-.12+.95*(1-Math.exp(-3.5*gt));return[ct*Math.sin(mt),.04-yt*Math.pow(gt,1.45),ct*Math.cos(mt)]});Ft(6,18,(tt,rt)=>{let yt=2.3+tt*.95,Et=-8.05+rt*1;return[yt,Math.max(.03,be(yt,Et)+.09),Et+.08]}),await s();let Y=[];for(let tt=0;tt<160;tt++){let rt=-tt/160*Math.PI*2,yt=Yr(rt);Y.push(Ct(yt*Math.sin(rt),mi,yt*Math.cos(rt)))}let at=new hn(Y,!0);at.arcLengthDivisions=1200;let _t=at.getLength();t.track=at,t.trackLen=_t;let C=tt=>Math.abs(aa(Math.atan2(tt.x,tt.z)-Il))<.215;for(let tt of[-.17,.17]){let rt=[];for(let yt=0;yt<300;yt++){let Et=yt/300,gt=at.getPointAt(Et),mt=at.getTangentAt(Et);rt.push(Ct(gt.x-mt.z*tt,mi+.05,gt.z+mt.x*tt))}i.add(f(O(new Si(new hn(rt,!0),460,.026,5,!0),"#8a8f9c",void 0,void 0,void 0,0)))}await s();let V=(tt,rt,yt=u,Et=!0)=>{let gt=new ei(tt,yt,rt.length);return rt.forEach((mt,ct)=>{gt.setMatrixAt(ct,mt.m||oi(mt.p,mt.r,mt.s)),mt.c&&gt.setColorAt(ct,mt.c)}),gt.castShadow=Et,gt.receiveShadow=!0,i.add(gt),gt};{let tt=[],rt=Math.round(_t/.3);for(let yt=0;yt<rt;yt++){let Et=at.getPointAt(yt/rt),gt=at.getTangentAt(yt/rt);tt.push({p:[Et.x,mi-.02,Et.z],r:[0,Math.atan2(gt.x,gt.z),0]})}V(O(new hi(.52,.06,.12),"#7d5236"),tt,u,!1)}await s();{let rt=new Yn;rt.moveTo(-1.22/2,-2.7),rt.lineTo(-1.22/2+.2,-2.7),rt.lineTo(-1.22/2+.2,-.85),rt.absarc(0,-.85,1.22/2-.2,Math.PI,0,!0),rt.lineTo(1.22/2-.2,-2.7),rt.lineTo(1.22/2,-2.7),rt.lineTo(1.22/2,0),rt.lineTo(-1.22/2,0);let yt=new ii(rt,{depth:.56,bevelEnabled:!1,curveSegments:10});yt.translate(0,0,-.28);let Et=Ae([O(yt,"#dcbf98",void 0,void 0,void 0,.3),O(jt(1.22+.02,.1,.74,.03),"#b98f68",[0,-.02,0]),O(jt(1.22+.02,.13,.06,.02),"#e6cda8",[0,.09,.34]),O(jt(1.22+.02,.13,.06,.02),"#e6cda8",[0,.09,-.34]),O(jt(.24,.16,.66,.03),"#c9a87f",[-1.22/2,-.92,0])]),gt=[],mt=Math.round(_t/1.22);for(let ct=0;ct<mt;ct++){let Pt=at.getPointAt(ct/mt),kt=at.getTangentAt(ct/mt);if(be(Pt.x,Pt.z)<.86&&(gt.push({p:[Pt.x,mi-.07,Pt.z],r:[0,Math.atan2(kt.x,kt.z)+Math.PI/2,0]}),gt.length%2))for(let Zt of[-.36,.36]){let ae=Pt.x-kt.z*Zt,Bt=Pt.z+kt.x*Zt;o.push(O(_e(.018,.025,.42,6),"#4a3b3a",[ae,mi+.22,Bt])),l.push(O(Ce(.065,1),"#fff0c4",[ae,mi+.46,Bt],void 0,void 0,0)),h(ae,mi+.46,Bt,"#ffb850",1.7)}}V(Et,gt)}for(let tt of[-1,1]){await s();let rt=Il+tt*.215,yt=Yr(rt),Et=yt*Math.sin(rt),gt=yt*Math.cos(rt),mt=new Yn;mt.moveTo(-.72,-.4),mt.lineTo(-.72,1.25),mt.absarc(0,1.05,.74,Math.PI*.92,Math.PI*.08,!0),mt.lineTo(.72,-.4);let ct=new Ws;ct.moveTo(-.42,-.4),ct.lineTo(-.42,.78),ct.absarc(0,.78,.42,Math.PI,0,!0),ct.lineTo(.42,-.4),mt.holes.push(ct);let Pt=rt+Math.PI/2,kt=Ae([O(new ii(mt,{depth:.34,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}),"#cdb594",[0,0,-.17]),O(jt(.9,1.25,.05,.01),"#241a22",[0,.55,-tt*.1],void 0,void 0,0)]);o.push(kt.applyMatrix4(oi([Et,mi-.05,gt],[0,Pt,0])))}await s();let Z=[],ht=(tt,rt,yt=.5)=>{let Et=Math.hypot(tt,rt),gt=Math.atan2(tt,rt);if(Et>13.3||Math.abs(Et-Yr(gt))<.8+yt*.3||be(tt,rt)<.62||$_(tt,rt)<1.05)return!0;for(let ct of Hu)if($r(ct,tt,rt)<.45)return!0;for(let[ct,Pt,kt]of Jp)if(Math.hypot(tt-ct,rt-Pt)<kt*1.08)return!0;if(Math.hypot(tt+6.2,rt+3.6)<1.7)return!0;for(let[ct,Pt,kt]of[[2.6,4,2.1],[-3.1,4.4,1.15],[7,-1.9,1.5],[5.4,3.9,2.5]])if(Math.hypot(tt-ct,rt-Pt)<kt)return!0;return Z.some(ct=>Math.hypot(ct[0]-tt,ct[1]-rt)<yt)},pt=[],Tt=[];for(let tt=0;tt<1500&&pt.length+Tt.length<185;tt++){tt%40===0&&await s();let rt=_n()*6.283,yt=Math.sqrt(_n())*13.3,Et=yt*Math.sin(rt),gt=yt*Math.cos(rt),mt=rr(Et*.35+40,gt*.35);if(mt<(yt>9?.4:.56)||ht(Et,gt,.62))continue;Z.push([Et,gt]);let ct=Ve(.72,1.25),Pt=be(Et,gt);(gt<-4||mt>.62||_n()<.25?Tt:pt).push({p:[Et,Pt-.06,gt],r:[0,_n()*6,0],s:[ct,ct*Ve(.9,1.2),ct],c:tn().setHSL(0,0,Ve(.82,1.12))})}let bt=(tt,rt,yt,Et)=>{let gt=Ce(tt,rt),mt=gt.attributes.position,ct=Ct(0,0,0);for(let Pt=0;Pt<mt.count;Pt++){ct.fromBufferAttribute(mt,Pt);let kt=Pe(ct.x/tt*2.3+Et,ct.y/tt*2.3+ct.z/tt*1.7+Et*2);ct.multiplyScalar(1+(kt-.5)*yt),mt.setXYZ(Pt,ct.x,ct.y,ct.z)}return gt},ut=new Ye({vertexColors:!0});ut.onBeforeCompile=tt=>{tt.uniforms.uT=t.time,tt.vertexShader=tt.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
{float p=instanceMatrix[3].x*.7+instanceMatrix[3].z*.5;transformed.x+=sin(uT*1.5+p)*.045*position.y*position.y;transformed.z+=cos(uT*1.2+p)*.025*position.y*position.y;}
#endif`)};let Lt=Ae([O(_e(.06,.1,.5,7),"#7a4f35",[0,.22,0]),O(bt(.44,2,.34,1),"#58a942",[0,.78,0],void 0,void 0,.5),O(bt(.32,2,.34,4),"#74bf49",[.24,.98,.1],void 0,void 0,.42),O(bt(.31,2,.34,8),"#4b9d40",[-.25,.9,-.09],void 0,void 0,.5),O(bt(.24,1,.3,3),"#8fd055",[0,1.2,.02],void 0,void 0,.32)]),ne=Ae([O(_e(.05,.08,.35,6),"#6b4630",[0,.15,0]),O(Fn(.42,.6,9),"#2c7d4d",[0,.52,0],void 0,void 0,.5),O(Fn(.34,.52,9),"#358c50",[0,.84,0],[0,.4,0],void 0,.45),O(Fn(.25,.46,9),"#43a057",[0,1.13,0],[0,.8,0],void 0,.4),O(Fn(.14,.32,9),"#5bb862",[0,1.4,0],void 0,void 0,.3)]),I=[[Lt,pt],[ne,Tt]].map(([tt,rt])=>({o:V(tt,rt,ut),l:rt,k:new Float32Array(rt.length).fill(1)}));t.duck=(tt,rt,yt,Et)=>{let gt=rt.x-tt.x,mt=rt.z-tt.z,ct=gt*gt+mt*mt;for(let Pt of I){let kt=!1;Pt.l.forEach((Zt,ae)=>{let Bt=Zt.p[0]-tt.x,ie=Zt.p[2]-tt.z,Yt=(Bt*gt+ie*mt)/ct,le=Math.abs(Bt*mt-ie*gt)/Math.sqrt(ct),w=Jt(1.6,3.7,xe(Yt)),H=1-.66*yt*pe(1.02,.93,Yt)*pe(-.05,.1,Yt)*pe(w+1.1,w-.3,le);if(Math.abs(H-Pt.k[ae])<.004)return;Pt.k[ae]+=(H-Pt.k[ae])*Math.min(1,Et*5);let j=Pt.k[ae];Pt.o.setMatrixAt(ae,oi(Zt.p,Zt.r,[Zt.s[0]*Jt(1,j,.7),Zt.s[1]*j,Zt.s[2]*Jt(1,j,.7)])),kt=!0}),kt&&(Pt.o.instanceMatrix.needsUpdate=!0)}};let b=[],W=[],ft=["#ffffff","#ffd84f","#ff8fb0","#b69cff","#ff7a4f"].map(tn);for(let tt=0;tt<5200&&b.length<(t.lite?900:1500);tt++){tt%60===0&&await s();let rt=_n()*6.283,yt=Math.sqrt(_n())*13.6,Et=yt*Math.sin(rt),gt=yt*Math.cos(rt),mt=be(Et,gt);if(mt<.6||Math.abs(yt-Yr(rt))<.55||Math.abs(Et+5.6)<1.6&&Math.abs(gt-1.7)<1.25||Hu.some(Pt=>$r(Pt,Et,gt)<.3))continue;let ct=Ve(.6,1.3);rr(Et*.9+60,gt*.9)>.56&&W.length<420?W.push({p:[Et,mt+.1,gt],s:[ct,ct,ct],c:ft[Math.floor(rr(Et*.5,gt*.5+80)*9.9)%5]}):b.push({p:[Et,mt-.02,gt],r:[0,_n()*6,0],s:[ct,ct,ct],c:tn().setHSL(.27+_n()*.05,.55,Ve(.38,.56))})}let Dt=tt=>zu[zu.length-1](tt.p[0],tt.p[2])>.3;for(let tt of[b,W])tt.splice(0,1e4,...tt.filter(rt=>Dt(rt)&&(tt===b||!Z.some(yt=>Math.hypot(yt[0]-rt.p[0],yt[1]-rt.p[2])<.5))));V(Ae([-1,0,1].map(tt=>O(Fn(.024,.2,3),"#ffffff",[tt*.045,.09,Math.abs(tt)*.02],[0,0,-tt*.35],void 0,.35))),b,ut,!1),V(Ae([O(_e(.03,.058,.035,6),"#ffffff",void 0,void 0,void 0,.12),O(Fn(.02,.03,5),"#ffe9a0",[0,.03,0],void 0,void 0,0),O(_e(.008,.008,.12,3),"#6bb04a",[0,-.06,0],void 0,void 0,0)]),W,u,!1),await s();let vt="#8a5a3b",ee=(tt,rt,yt,Et,gt,mt,ct,Pt,kt=1)=>{let Zt=[],ae=[],Bt=Et*.62,ie=Math.atan2(Bt,Et/2+.02),Yt=Math.hypot(Bt,Et/2)+.2,le=new Yn;le.moveTo(-Et/2,0),le.lineTo(Et/2,0),le.lineTo(0,Bt),Zt.push(O(jt(Et,mt,gt,.04),ct,[0,mt/2,0]),O(jt(Et+.1,.18,gt+.1,.04),"#b9a390",[0,.06,0]),O(new ii(le,{depth:gt-.02,bevelEnabled:!1}),ct,[0,mt-.02,-gt/2+.01],void 0,void 0,0));for(let it of[-1,1]){Zt.push(O(jt(Yt,.12,gt+.34,.05),Pt,[it*(Et/4+.055),mt+Bt/2+.02,0],[0,0,-it*ie],void 0,.1));for(let At of[-1,1])Zt.push(O(jt(.08,mt,.08,.02),vt,[it*Et/2,mt/2,At*gt/2]))}Zt.push(O(jt(.13,.13,gt+.4,.05),tn(Pt).multiplyScalar(.75).getStyle(),[0,mt+Bt+.07,0]),O(jt(Et+.02,.07,.05,.02),vt,[0,mt,gt/2+.02]),O(jt(.2,.62,.2,.03),"#c58a6b",[Et*.24,mt+Bt*.82,-gt*.22]),O(jt(.26,.08,.26,.03),"#8d6a5a",[Et*.24,mt+Bt*.82+.32,-gt*.22])),Zt.push(O(jt(.27,.5,.07,.03),"#6b3f2a",[0,.29,gt/2+.02]),O(Ce(.02,1),"#ffd977",[.08,.3,gt/2+.07]));let w=(it,At,Rt,St)=>{Zt.push(O(jt(.27,.3,.05,.02),"#fff6e4",[it,At,Rt],[0,St,0])),ae.push(O(jt(.2,.22,.06,.01),"#ffffff",[it+Math.sin(St)*.012,At,Rt+Math.cos(St)*.012],[0,St,0],void 0,0)),Zt.push(O(jt(.02,.23,.08,.005),"#fff6e4",[it,At,Rt],[0,St,0]),O(jt(.21,.02,.08,.005),"#fff6e4",[it,At,Rt],[0,St,0]),O(jt(.3,.07,.09,.02),"#d9694f",[it+Math.sin(St)*.03,At-.19,Rt+Math.cos(St)*.03],[0,St,0]))};w(-Et*.31,mt*.56,gt/2+.01,0),w(Et*.31,mt*.56,gt/2+.01,0);for(let it of[-1,1])w(it*(Et/2+.01),mt*.56,gt*.2,it*Math.PI/2),w(it*(Et/2+.01),mt*.56,-gt*.2,it*Math.PI/2);w(0,mt+Bt*.34,gt/2+.01,0);let H=be(tt,rt)-.02,j=oi([tt,H,rt],[0,yt,0],[kt,kt,kt]);for(let it of Zt)o.push(it.applyMatrix4(j));for(let it of ae)a.push(it.applyMatrix4(j));let G=(it,At,Rt)=>Ct(it,At,Rt).applyMatrix4(j),D=G(0,mt*.55,gt/2+.35);h(D.x,D.y,D.z,"#ffab4a",2.5*kt);for(let it of[-1,1])D=G(it*(Et/2+.3),mt*.55,0),h(D.x,D.y,D.z,"#ff9f40",2*kt);return G(Et*.24,mt+Bt*.82+.4,-gt*.22)},Vt=[];for(let tt of[[3.9,1.2,.25,1.45,1.35,.95,"#fff0d2","#e2633f",1.12],[4.7,-1.1,-.5,1,1,.8,"#ffe3bd","#3f86b8"],[2.55,-2.6,.55,1.05,1,.85,"#fbeedb","#c9543f"],[-3.4,3.2,.7,1.1,1,.8,"#ffe9c9","#5b9a5a"],[-2.9,-4.6,.2,1.1,1.05,.85,"#fff1dc","#d98a35"]])Vt.push(ee(...tt)),await s();await s();{for(let gt=0;gt<15;gt++){let mt=gt/14-.5;o.push(O(jt(.155,.06,.86,.02),gt%2?"#b57a4a":"#a56c40",[-1.05+mt*2.5,.98+.5*(1-4*mt*mt),-.75],[0,0,-4*mt*1/2.5*.98]))}for(let gt of[-.4,.4]){let mt=[],ct=[];for(let Pt=0;Pt<=12;Pt++){let kt=Pt/12-.5;mt.push(Ct(-1.05+kt*2.5,.98+.42+.5*(1-4*kt*kt),-.75+gt)),ct.push(Ct(-1.05+kt*2.5,.98-.06+.5*(1-4*kt*kt),-.75+gt)),Pt%2===0&&o.push(O(jt(.05,.44,.05,.01),"#8a5a3b",[mt[Pt].x,mt[Pt].y-.2,mt[Pt].z]))}for(let Pt of[mt,ct])o.push(O(new Si(new hn(Pt),20,.038,6),"#8a5a3b"))}}let se=(tt,rt,yt=be(tt,rt))=>{o.push(O(_e(.022,.035,.78,6),"#4b3a3f",[tt,yt+.37,rt]),O(Fn(.12,.1,4),"#4b3a3f",[tt,yt+.97,rt],[0,.78,0])),l.push(O(jt(.13,.16,.13,.03),"#fff0c4",[tt,yt+.84,rt],void 0,void 0,0)),h(tt,yt+.84,rt,"#ffb54d",1.9)};for(let[tt,rt]of[[-2.35,-1.25],[-2.35,-.22],[.28,-1.28],[.28,-.24],[1.7,.1],[1.72,2.35],[-4.1,-1.35],[3.3,-1.1],[4.6,-2.6],[-3.9,1.1],[7.15,2.5],[-5.3,-2]])se(tt,rt);await s();let $t=Ct(-6.2,be(-6.2,-3.6)-.12,-3.6),Nt=.42;{let tt=[O(_e(.5,.8,2.1,12),"#fff1d8",[0,1.05,0]),O(_e(.84,.9,.26,12),"#b89c86",[0,.1,0]),O(_e(.63,.65,.08,12),vt,[0,1.25,0]),O(_e(.54,.56,.1,12),vt,[0,2.08,0]),O(Fn(.68,.85,12),"#d5553d",[0,2.52,0],void 0,void 0,.3),O(Ce(.07,1),"#ffd35c",[0,2.98,0]),O(jt(.36,.62,.1,.04),"#7a4a30",[0,.42,.74],[-.14,0,0]),O(_e(.07,.07,.5,8),vt,[0,2.12,.62],[Math.PI/2,0,0])];for(let mt of[0,1]){let ct=1.02+mt*.62,Pt=.67-mt*.07;tt.push(O(jt(.25,.28,.06,.03),"#fff9ea",[0,ct,Pt])),a.push(O(jt(.18,.21,.07,.01),"#fff",[0,ct,Pt+.012],void 0,void 0,0).applyMatrix4(oi([$t.x,$t.y,$t.z],[0,Nt,0])))}for(let mt of tt)o.push(mt.applyMatrix4(oi([$t.x,$t.y,$t.z],[0,Nt,0])));h($t.x+.45,$t.y+1.2,$t.z+1.1,"#ffab4a",2.8);let rt=[O(Ce(.13,1),"#b5452f")];for(let mt=0;mt<4;mt++){let ct=[O(jt(.07,1.8,.06,.02),vt,[0,.95,0]),O(jt(.42,1.32,.025,.01),"#fffaf0",[.25,1.1,.01],void 0,void 0,.08)];for(let Pt=0;Pt<5;Pt++)ct.push(O(jt(.46,.028,.05,.01),"#a8754e",[.25,.5+Pt*.3,.015]));ct.push(O(jt(.028,1.34,.05,.01),"#a8754e",[.46,1.1,.015])),rt.push(Ae(ct).applyMatrix4(oi([0,0,0],[0,0,mt*Math.PI/2])))}let yt=f(Ae(rt)),Et=new ze;Et.position.copy($t).add(Ct(Math.sin(Nt)*.9,2.12,Math.cos(Nt)*.9)),Et.rotation.y=Nt,Et.add(yt),i.add(Et);let gt=t.mill={a:0,v:.75,at:Et.position};r.push((mt,ct)=>{gt.v=Jt(gt.v,.75,1-Math.exp(-ct*.9)),gt.a+=gt.v*ct,yt.rotation.z=-gt.a})}await s();{let rt=[];for(let ct=0;ct<5;ct++){await s();let Pt=.8+ct*.45;rt.push(O(jt(2.7,.16,.27,.07),"#7b4c30",[-5.6,1.06,Pt]));for(let kt=0;kt<9;kt++){let Zt=-6.8+kt*.3,ae=1.06+.1;ct%3===0?rt.push(O(Ce(.105,1),"#7ccf55",[Zt,ae+.06,Pt],void 0,[1,.8,1],.4),O(Ce(.06,1),"#c5ee8d",[Zt,ae+.11,Pt])):ct%3===1?rt.push(O(Ce(.11,1),"#ff8c2e",[Zt,ae+.06,Pt],void 0,[1.1,.8,1.1],.35),O(_e(.014,.02,.08,4),"#4e8a3a",[Zt,ae+.17,Pt])):rt.push(O(Fn(.06,.24,5),"#4faa3f",[Zt,ae+.14,Pt],void 0,void 0,.4),O(Ce(.045,1),"#f04438",[Zt+.05,ae+.1,Pt+.05]))}}t.beds=f(Ae(rt)),i.add(t.beds);let yt=ct=>{for(let Pt=0;Pt<ct.length-1;Pt++){let[kt,Zt]=[ct[Pt],ct[Pt+1]],ae=Math.max(1,Math.round(Math.hypot(Zt[0]-kt[0],Zt[1]-kt[1])/.5));for(let Bt=0;Bt<ae;Bt++){let ie=Jt(kt[0],Zt[0],Bt/ae),Yt=Jt(kt[1],Zt[1],Bt/ae),le=Jt(kt[0],Zt[0],(Bt+1)/ae),w=Jt(kt[1],Zt[1],(Bt+1)/ae),H=be(ie,Yt),j=be(le,w),G=Math.hypot(le-ie,w-Yt),D=-Math.atan2(w-Yt,le-ie);o.push(O(jt(.07,.42,.07,.02),"#c79a6b",[ie,H+.18,Yt]));for(let it of[.16,.3])o.push(O(jt(G,.045,.035,.01),"#d9b07f",[(ie+le)/2,(H+j)/2+it,(Yt+w)/2],[0,D,Math.atan2(j-H,G)]))}}};await s(),yt([[-7.3,.45],[-7.3,2.95],[-3.95,2.95]]);let Et=Ae([O(bt(.2,2,.3,2),"#fffaf0",[0,.27,0],void 0,[1,.85,1.25],.28),O(Ce(.095,1),"#ffeedd",[0,.36,.27],void 0,[.9,1,1.15]),O(bt(.08,1,.3,5),"#ffffff",[0,.45,.23]),O(Ce(.04,1),"#f3b7a6",[.1,.37,.24],void 0,[1.5,.6,.8]),O(Ce(.04,1),"#f3b7a6",[-.1,.37,.24],void 0,[1.5,.6,.8]),...[[-.09,.13],[.09,.13],[-.09,-.13],[.09,-.13]].map(([ct,Pt])=>O(_e(.025,.025,.16,5),"#4a3a3a",[ct,.08,Pt]))]),gt=[[3.05,-8.5,.1],[1.22,-9.45,.9],[-8.6,1.7,1],[-9,.6,2.6],[-8,-4.6,1.2],[6.95,3.75,4.9],[-2.3,1.2,1.6],[3.55,-9,-.5]].map(([ct,Pt,kt])=>({x:ct,z:Pt,r:kt})),mt=V(Et,gt.map(ct=>({p:[ct.x,be(ct.x,ct.z),ct.z],r:[0,ct.r,0]})));t.sheep=gt,t.herd=mt,r.push((ct,Pt)=>{gt.forEach((kt,Zt)=>{kt.hop=Math.max(0,(kt.hop||0)-Pt*1.7);let ae=Math.max(0,Math.sin(ct*2.2+Zt*1.9))**6*.12+Math.sin(Math.PI*kt.hop)*.75;mt.setMatrixAt(Zt,oi([kt.x,be(kt.x,kt.z,9)+ae,kt.z],[0,kt.r+Math.sin(ct*.4+Zt)*.4,0]))}),mt.instanceMatrix.needsUpdate=!0}),gt.forEach(ct=>{ct.h=be(ct.x,ct.z)})}await s();let lt=6.5,It=-4.5,Ut=be(lt,It),wt=1.75,oe=Ut+2.15,k=.32;{let tt=[];for(let Bt of[-.34,.34])for(let ie of[-1,1])tt.push(O(jt(.1,2.4,.1,.03),"#f4f0ff",[ie*.5,1.08,Bt],[0,0,ie*.44]));tt.push(O(_e(.1,.1,.9,10),"#ffcf4a",[0,2.15,0],[Math.PI/2,0,0]),O(jt(2.1,.16,1.2,.05),"#d9694f",[0,.05,0]));for(let Bt of tt)o.push(Bt.applyMatrix4(oi([lt,Ut,It],[0,k,0])));let rt=[];for(let Bt of[-.2,.2]){rt.push(O(new un(wt,.045,6,40),"#ff6d5a",[0,0,Bt],void 0,void 0,0),O(new un(wt*.55,.028,5,30),"#ffd257",[0,0,Bt],void 0,void 0,0));for(let ie=0;ie<10;ie++)rt.push(O(jt(.045,wt,.04,.01),ie%2?"#ffffff":"#ffe08a",[Math.cos(ie*.628)*wt/2,Math.sin(ie*.628)*wt/2,Bt],[0,0,ie*.628-Math.PI/2],void 0,0))}let yt=new ze;yt.position.set(lt,oe,It),yt.rotation.y=k;let Et=f(Ae(rt));yt.add(Et),i.add(yt),t.hold=yt,t.WR=wt;let gt=Ae([O(jt(.36,.2,.34,.07),"#ffffff",[0,-.27,0]),O(Fn(.27,.15,8),"#ffffff",[0,.02,0]),O(_e(.012,.012,.26,4),"#999",[.14,-.1,0]),O(_e(.012,.012,.26,4),"#999",[-.14,-.1,0])]),mt=["#ff5f57","#ffb52e","#3fc27a","#38a3e8","#a26bf0"].map(tn),ct=new ei(gt,u,10);for(let Bt=0;Bt<10;Bt++)ct.setColorAt(Bt,mt[Bt%5]);ct.castShadow=!0,yt.add(ct);let Pt=[];for(let Bt=0;Bt<40;Bt++){let ie=Bt/40*6.283;if(Pt.push([Math.cos(ie)*wt,Math.sin(ie)*wt,.27,mt[Bt%5],.62,Bt*.32,0]),Bt%4===0)for(let Yt of[.3,.55,.8])Pt.push([Math.cos(ie)*wt*Yt,Math.sin(ie)*wt*Yt,.27,tn("#ffe19a"),.42,Bt*.2+Yt*3,0])}t.wheelBulbs=Pt,t.wheel=Et;let kt=t.turn={a:0,v:.22,at:yt.position};r.push((Bt,ie)=>{kt.v=Jt(kt.v,.22,1-Math.exp(-ie*.8)),kt.a+=kt.v*ie,Et.rotation.z=kt.a;for(let Yt=0;Yt<10;Yt++){let le=kt.a+Yt*.628;ct.setMatrixAt(Yt,oi([Math.cos(le)*wt,Math.sin(le)*wt,0],[0,0,Math.sin(Bt*1.3+Yt)*.06]))}ct.instanceMatrix.needsUpdate=!0});let Zt=(Bt,ie,Yt,le,w,H)=>{let j=be(Bt,ie),G=14;for(let D=0;D<G;D++){let it=D/G*6.2832,At=D%2?w:H;o.push(O(new On(.03,Yt,le*.55,2,1,!0,it,6.2832/G),At,[Bt,j+le*.72,ie],void 0,void 0,.25),O(new On(Yt,Yt*.94,le*.45,2,1,!0,it,6.2832/G),At,[Bt,j+le*.22,ie],void 0,void 0,.25)),h(Bt+Math.sin(it)*Yt*1.03,j+le*.46,ie+Math.cos(it)*Yt*1.03,D%2?"#ffd977":"#ff8f6b",.62,D)}o.push(O(_e(.015,.015,.4,4),"#fff",[Bt,j+le*1.15,ie]),O(jt(.24,.13,.02,.005),"#ffcf3f",[Bt+.12,j+le*1.28,ie])),h(Bt,j+.5,ie+Yt+.35,"#ffb04a",2.8)};Zt(4.75,-4.6,.78,1.4,"#ff6157","#fff7ea"),Zt(7.7,-2.35,.6,1.1,"#3fa4e0","#fff7ea"),Zt(5.6,-2.95,.42,.85,"#ffc23d","#fff7ea");let ae=[[3.9,-3.5],[5.05,-2.05],[6.8,-1.75],[8.5,-2.9]].map(([Bt,ie])=>{let Yt=be(Bt,ie);return o.push(O(_e(.025,.035,1.5,6),"#8a5a3b",[Bt,Yt+.72,ie])),Ct(Bt,Yt+1.46,ie)});for(let Bt=0;Bt<ae.length-1;Bt++)for(let ie=1;ie<10;ie++){let Yt=ie/10,le=ae[Bt].clone().lerp(ae[Bt+1],Yt);le.y-=Math.sin(Yt*Math.PI)*.32,o.push(O(Fn(.055,.13,3),["#ff5f57","#ffc531","#3fb8e8","#6fce5a"][ie%4],[le.x,le.y-.05,le.z],[Math.PI,0,0],void 0,0)),h(le.x,le.y,le.z,["#ff7a66","#ffd65c","#66d4ff","#9bf07c"][ie%4],.6,ie*.7)}}await s();{let yt=be(9.7,8.7)-.05,Et=[];for(let Yt=0;Yt<9;Yt++){let le=Yt*.7;Et.push(O(bt(Ve(.2,.38),1,.5,Yt),"#a99688",[Math.sin(le)*.62,.06,Math.cos(le)*.62]))}for(let Yt=0;Yt<6;Yt++)Et.push(O(_e(.4-Yt*.034-.034,.4-Yt*.034,.42,16),Yt%2?"#e5503f":"#fffaf0",[0,.32+Yt*.42,0],void 0,void 0,0));Et.push(O(_e(.32,.3,.07,16),"#4b4350",[0,2.72,0]),O(Fn(.25,.28,14),"#d2452f",[0,3.2,0]));for(let Yt of Et)o.push(Yt.applyMatrix4(oi([9.7,yt,8.7])));a.push(O(_e(.15,.15,.32,12),"#fff",[9.7,yt+2.92,8.7],void 0,void 0,0)),h(9.7,yt+2.92,8.7,"#ffe9a8",3.4,0);let gt=new Be({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uN:t.night,uK:t.beam},vertexShader:"varying float v;varying vec3 n,e;void main(){v=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float v;varying vec3 n,e;uniform float uN,uK;void main(){float s=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(vec3(1.,.86,.55)*uN*uK*.34*v*v*s*s,1.);}"}),mt=new On(.05,.85,7.5,32,1,!0);mt.translate(0,-3.75,0),mt.rotateX(-Math.PI/2);let ct=new ze,Pt=new de(mt,gt),kt=Pt.clone();kt.rotation.y=Math.PI,ct.add(Pt,kt),ct.position.set(9.7,yt+2.92,8.7),Pt.renderOrder=kt.renderOrder=5,i.add(ct),r.push(Yt=>{ct.rotation.y=Yt*.6,ct.visible=t.night.value*t.beam.value>.02}),t.palmG=()=>{let Yt=[],le=[Ct(0,0,0),Ct(.06,.5,0),Ct(.2,1,0),Ct(.44,1.45,0)];Yt.push(O(new Si(new hn(le),10,.06,7),"#a77a50"));for(let w=0;w<8;w++){let H=w/8*6.283,j=Ce(.42,2);j.scale(1,.1,.24),j.translate(.38,0,0);let G=j.attributes.position;for(let D=0;D<G.count;D++){let it=G.getX(D);G.setY(D,G.getY(D)-it*it*.42)}j.computeVertexNormals(),Yt.push(O(j,w%2?"#4fae46":"#6cc451",[.44,1.47,0],[0,H,0],void 0,.3))}return Yt.push(O(Ce(.07,1),"#7a4c2c",[.5,1.38,.06]),O(Ce(.07,1),"#7a4c2c",[.38,1.37,-.05])),Ae(Yt)};let Zt=(Yt,le,w,H)=>o.push(J_(t.palmG(),Yt,be(Yt,le)-.05,le,H,w));Zt(8.75,6.75,1.1,.3),Zt(9.75,6.6,.85,2.4),Zt(-4.6,6.1,1,2.8),Zt(-5.3,6.6,.8,.6);let ae=7.95,Bt=7.75,ie=be(ae,Bt);o.push(O(_e(.02,.02,.9,5),"#fff",[ae,ie+.42,Bt],[0,0,.12]));for(let Yt=0;Yt<10;Yt++)o.push(O(new On(.02,.5,.22,1,1,!0,Yt*.6283,.6283),Yt%2?"#ff6b57":"#fff7ea",[ae-.05,ie+.86,Bt],[0,0,.12],void 0,.1));o.push(O(jt(.5,.03,.26,.01),"#4fc3d9",[ae+.15,ie+.03,Bt+.3],[0,.4,0])),["#ffcf3f","#ff7f6b","#53c7c0"].forEach((Yt,le)=>{let w=Ce(.36,2);w.scale(.28,1,.08),o.push(O(w,Yt,[8.75+le*.24,be(8.95,7.75)+.34,7.8-le*.05],[-.18,0,.08-le*.08],void 0,.1))})}await s(0),i.add(f(Ae(o))),await s(0),i.add(f(Ae(a),d,!1,!1),f(Ae(l),new Sn({vertexColors:!0}),!1,!1)),await s();let Ot=t.lite?90:140,zt=Array.from({length:Ot},()=>({t:9,l:1,p:Ct(0,0,0),v:Ct(0,0,0),s:0,a:1})),qt=0;t.smokeA={value:tn("#ffffff")},t.smokeB={value:tn("#cfe0f0")},t.sunDir={value:Ct(0,1,0)};let Ht=new En(2,2),Mt=new ms(new Float32Array(Ot*2),2);Ht.setAttribute("aP",Mt);let Qt=new ei(Ht,new Be({transparent:!0,depthWrite:!1,uniforms:{uA:t.smokeA,uB:t.smokeB,uS:t.sunDir},vertexShader:"attribute vec2 aP;varying vec2 p;varying float a,s;varying vec3 l;uniform vec3 uS;void main(){p=position.xy*1.18;a=aP.x;s=aP.y;l=mat3(viewMatrix)*uS;vec4 c=viewMatrix*vec4(instanceMatrix[3].xyz,1.);c.xy+=p*instanceMatrix[0].x;gl_Position=projectionMatrix*c;}",fragmentShader:`varying vec2 p;varying float a,s;varying vec3 l;uniform vec3 uA,uB;${$}
  void main(){vec2 w=vec2(vn(p*1.9+s*17.),vn(p*1.9+s*17.+31.))-.5,q=p+w*.62;float r2=dot(q,q);if(r2>1.)discard;vec3 m=normalize(vec3(q+w*.5,sqrt(1.-r2)+.15));gl_FragColor=vec4(mix(uB,uA,smoothstep(-.3,.8,dot(m,l))),a*smoothstep(1.,.35,r2));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`}),Ot);Qt.frustumCulled=!1,Qt.renderOrder=4,i.add(Qt);let fe=(tt,rt,yt,Et,gt=.85)=>{let mt=zt[qt=(qt+1)%Ot];mt.t=0,mt.l=Et,mt.p.copy(tt),mt.v.copy(rt),mt.s=yt,mt.a=gt,mt.q=Math.random()*9},Ne=new ye;r.push((tt,rt)=>{zt.forEach((yt,Et)=>{yt.t+=rt;let gt=yt.t/yt.l;gt<1&&(yt.p.addScaledVector(yt.v,rt),yt.v.multiplyScalar(1-rt*1.1));let mt=gt<1?yt.s*(.55+1.05*Math.sqrt(gt)):0;Mt.array[Et*2]=gt<1?yt.a*Math.min(1,gt*12)*Math.pow(1-gt,1.35):0,Mt.array[Et*2+1]=yt.q||0,Ne.makeScale(mt,mt*.9,mt).setPosition(yt.p),Qt.setMatrixAt(Et,Ne)}),Qt.instanceMatrix.needsUpdate=Mt.needsUpdate=!0});let Se=0;r.push((tt,rt)=>{if(Se+=rt,Se>.55){Se=0;let yt=Vt[Math.floor(Math.random()*Vt.length)];fe(yt,Ct(Ve(.06,.18),Ve(.34,.5),.04),Ve(.08,.15),Ve(1.8,2.8),.6)}}),await s();{let tt="#f6c44c",rt="#39364a",yt="#dd3f2c",Et="#15807a",gt=(Rt,St,Xt=.14)=>[O(_e(Xt,Xt,.07,14),rt,[Rt,Xt+.06,St],[0,0,Math.PI/2],void 0,0),O(_e(Xt*.55,Xt*.55,.085,10),"#f0563f",[Rt,Xt+.06,St],[0,0,Math.PI/2],void 0,0)],mt=[O(jt(.44,.13,1.32,.04),rt,[0,.24,0]),O(_e(.215,.215,.8,20),Et,[0,.5,.2],[Math.PI/2,0,0]),O(_e(.18,.2,.06,20),rt,[0,.5,.62],[Math.PI/2,0,0],void 0,0),...[-.12,.18,.48].map(Rt=>O(_e(.224,.224,.045,20),tt,[0,.5,Rt],[Math.PI/2,0,0],void 0,0)),O(_e(.075,.06,.28,12),rt,[0,.82,.42]),O(_e(.14,.085,.13,14),rt,[0,1,.42]),O(_e(.147,.147,.035,14),yt,[0,1.07,.42]),O(Ce(.105,2),tt,[0,.72,.06]),O(jt(.5,.52,.44,.05),yt,[0,.58,-.42]),O(jt(.62,.08,.6,.04),"#b92f26",[0,.88,-.42]),O(jt(.64,.03,.62,.01),tt,[0,.835,-.42],void 0,void 0,0),O(jt(.52,.05,.46,.02),tt,[0,.36,-.42]),O(jt(.46,.16,.1,.03),yt,[0,.22,.68]),O(Fn(.26,.24,4),tt,[0,.2,.74],[Math.PI/2,Math.PI/4,0],[1,1,.5]),O(_e(.08,.08,.1,12),tt,[0,.74,.6],[Math.PI/2,0,0])];for(let Rt of[-.21,.21])for(let St of[.42,.06,-.38])mt.push(...gt(Rt,St,St<0?.17:.14));let ct=[O(_e(.062,.062,.02,12),"#fff",[0,.74,.655],[Math.PI/2,0,0],void 0,0),...[-1,1].map(Rt=>O(jt(.02,.2,.24,.005),"#fff",[Rt*.25,.66,-.42],void 0,void 0,0)),O(jt(.3,.16,.02,.005),"#fff",[0,.7,-.198],void 0,void 0,0)],Pt=t.cars=[],kt=(Rt,St,Xt)=>{let Wt=new ze;return Wt.add(f(Rt)),Xt&&Wt.add(f(Ae(Xt),d,!1,!1)),i.add(Wt),Pt.push({o:Wt,off:St}),Wt},Zt=kt(Ae(mt),0,ct),ae=[-1,1].map(Rt=>{let St=f(O(jt(.03,.045,.86,.01),"#e8e4da",void 0,void 0,void 0,0));return St.position.x=Rt*.265,Zt.add(St),St}),Bt=(Rt,St)=>{let Xt=[O(jt(.44,.1,.86,.03),rt,[0,.24,0]),O(jt(.5,.3,.84,.05),Rt,[0,.42,0]),O(jt(.53,.05,.88,.02),"#fff3d6",[0,.56,0]),O(jt(.06,.05,.3,.01),rt,[0,.23,.56])];for(let Wt of[-.21,.21])for(let Kt of[-.26,.26])Xt.push(...gt(Wt,Kt,.12));return Ae(Xt.concat(St))},ie=(Rt,St,Xt)=>Array.from({length:Xt},(Wt,Kt)=>O(Ce(St,1),Array.isArray(Rt)?Rt[Kt%Rt.length]:Rt,[(Kt*37%10/10-.45)*.36,.6+Kt%3*St*.55,(Kt*53%17/17-.47)*.7]));kt(Bt(Et,ie(["#e8382f","#ff5a3c","#f0483a"],.1,16)),1.24),kt(Bt("#f2ab2f",[O(bt(.3,2,.3,6),"#ffd766",[0,.62,0],void 0,[.78,.72,1.28],.3)]),2.24),kt(Bt("#3f86cf",ie(["#ff8c2e","#ffa544"],.13,9)),3.24);let Yt=new $o("#ffe6bd",0,8,.46,1,1.35);Yt.position.set(0,.8,.6),Yt.target.position.set(0,-.1,5),Zt.add(Yt,Yt.target),t.head=Yt;let le=new On(.05,.75,3.6,16,1,!0);le.translate(0,-1.8,0),le.rotateX(-Math.PI/2);let w=new de(le,new Be({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uN:t.night},vertexShader:"varying float v;varying vec3 n,e;void main(){v=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-m.xyz;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float v;varying vec3 n,e;uniform float uN;void main(){float s=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(vec3(1.,.84,.5)*uN*.5*v*v*s*s*s,1.);}"}));w.position.set(0,.74,.66),w.rotation.x=.1,w.renderOrder=5,Zt.add(w);let H=0,j=.1,G=Ct(0,0,0),D=Ct(0,0,0);t.trainPos=Ct(0,mi,0);let it=_t*.93;t.trainMid=Ct(0,mi,9.5);let At=t.train={v:1.45,to(Rt){let St=0,Xt=9;for(let Wt=0;Wt<160;Wt++){at.getPointAt(Wt/160,G);let Kt=Math.abs(aa(Math.atan2(G.x,G.z)-Rt));Kt<Xt&&(Xt=Kt,St=Wt)}it=St/160*_t},where(Rt){let St=9,Xt=Ct(0,0,0);for(let Wt=0;Wt<160;Wt++){at.getPointAt(Wt/160,G);let Kt=Math.abs(aa(Math.atan2(G.x,G.z)-Rt));Kt<St&&(St=Kt,Xt.copy(G))}return Xt}};r.push((Rt,St)=>{At.v=Jt(At.v,1.45,1-Math.exp(-St*.7)),it+=St*At.v;for(let Wt of Pt){let Kt=((it-Wt.off)%_t+_t)%_t;at.getPointAt((Kt+.3)%_t/_t,D),at.getPointAt((Kt-.3+_t)%_t/_t,G),Wt.o.position.addVectors(G,D).multiplyScalar(.5),Wt.o.position.y=mi+.02+Math.sin(Rt*9+Wt.off*3)*.006,D.y=G.y=Wt.o.position.y,D.sub(G).add(Wt.o.position),Wt.o.lookAt(D)}t.trainPos.copy(Pt[0].o.position),at.getPointAt(((it-1.35)%_t+_t)%_t/_t,t.trainMid);let Xt=it/.15;if(ae.forEach((Wt,Kt)=>{Wt.position.y=.2+Math.sin(Xt+Kt*1.57)*.055,Wt.position.z=.02+Math.cos(Xt+Kt*1.57)*.055}),H+=St,(H>j||At.puff>0&&H>.035)&&!C(t.trainPos)){At.puff>0&&At.puff--,H=0,j=Ve(.07,.17);let Wt=_n()<.3;G.set(0,1.14,.42).applyMatrix4(Pt[0].o.matrixWorld),fe(G,Ct(Ve(-.2,.2),Ve(.8,1.35),Ve(-.2,.2)),Wt?Ve(.2,.27):Ve(.09,.17),Wt?Ve(1.1,1.6):Ve(.7,1.15),Wt?.75:.9)}})}await s();{let tt=new ze,rt=new ze;tt.add(rt),i.add(tt),t.surfPos=Ct(0,0,0),t.rider={body:rt,own:{value:0},act:null},rt.add(Yp(t,t.rider.own));let yt=.235,Et=1.24,gt=.24,mt=12,ct=(G,D)=>{let it=gt+yt*Math.cos(G),At=mt+Et*Math.sin(G);return D.set(At*Math.sin(it),0,At*Math.cos(it))},Pt=Ct(0,0,0),kt=Ct(0,0,0),Zt=Ct(0,0,0),ae=46,Bt=new Float32Array(ae*6),ie=new Float32Array(ae*4),Yt=[];for(let G=0;G<ae;G++)ie.set([0,G/(ae-1),1,G/(ae-1)],G*4),G<ae-1&&Yt.push(G*2,G*2+1,G*2+3,G*2,G*2+3,G*2+2);let le=new Me;le.setAttribute("position",new Ee(Bt,3)),le.setAttribute("uv",new Ee(ie,2)),le.setIndex(Yt);let w=new de(le,new Be({transparent:!0,depthWrite:!1,side:2,uniforms:{uT:t.time,uF:t.foam,uL:t.lum,uSea:t.sea},vertexShader:"varying vec2 v;varying vec3 w;void main(){v=uv;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 w;uniform float uT,uL,uSea;uniform vec3 uF;${$}void main(){float n=vn(w.xz*7.)*.6+vn(w.xz*15.)*.4;float e=abs(v.x-.5)*2.;float k=smoothstep(.35,.95,e)*(1.-smoothstep(.93,1.,e))+(1.-v.y)*.55;float a=smoothstep(.42,.62,n+k*.55-v.y*.42)*(1.-v.y);gl_FragColor=vec4(uF*uL,a*.95*uSea);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));w.frustumCulled=!1,w.renderOrder=3,i.add(w),t.swell=(G,D)=>{let it=t.surf.value,At=t.surfD.value,Rt=Math.hypot(it.x,it.y)||1,St=it.x/Rt,Xt=it.y/Rt,Wt=G-it.x,Kt=D-it.y,me=Wt*Xt-Kt*St+.45*(At.x*Xt-At.y*St),Le=-(Wt*St+Kt*Xt);return .95*t.sea.value*(1-.72*t.isle.value.z)*Math.exp(-(((Le-.74)/.44)**2))*Math.exp(-((me/1.75)**2))};let H=t.loop={f:4.2,start:3.9,a:gt,r:mt,path:ct},j=0;r.push((G,D)=>{let At=Math.hypot(yt*mt*Math.sin(H.f),Et*Math.cos(H.f));H.f+=D*1.75/Math.max(.9,At);let Rt=H.f;ct(Rt,Pt),ct(Rt+.02,kt),ct(Rt+.3,Zt);let St=kt.clone().sub(Pt).normalize(),Xt=Zt.clone().sub(Pt).normalize(),Wt=St.x*Xt.z-St.z*Xt.x;t.surf.value.set(Pt.x,Pt.z),t.surfD.value.set(St.x,St.z);let Kt=.16+Math.sin(G*2.4)*.035;tt.position.set(Pt.x,Kt,Pt.z),tt.lookAt(Pt.x+St.x,Kt+.06+Math.sin(G*2.4+1)*.05,Pt.z+St.z),rt.rotation.z=xe(-Wt*.9,-.42,.42),t.rider.own.value=.06+t.night.value*.4,t.sea.value>.02&&t.rider.act?.(G,D,Wt),t.surfPos.copy(tt.position),tt.scale.setScalar(Math.max(.001,t.sea.value));for(let me=0;me<ae;me++){let Le=me/(ae-1),Xe=Rt-(.12+Le*3.4)/Math.max(.9,At);ct(Xe,kt),ct(Xe+.01,Zt),Zt.sub(kt).normalize();let ke=.1+Le*.52;Bt[me*6]=kt.x-Zt.z*ke,Bt[me*6+1]=.13-Le*.02,Bt[me*6+2]=kt.z+Zt.x*ke,Bt[me*6+3]=kt.x+Zt.z*ke,Bt[me*6+4]=.13-Le*.02,Bt[me*6+5]=kt.z-Zt.x*ke}le.attributes.position.needsUpdate=!0,j+=D,j>.07&&t.sea.value>.5&&(j=0,kt.copy(Pt).addScaledVector(St,-.55),kt.y=.16,fe(kt,Ct(-St.x*.3+Ve(-.35,.35),Ve(.6,1.1),-St.z*.3+Ve(-.35,.35)),Ve(.05,.1),.6))})}await s();for(let tt=0;tt<46;tt++){let rt=_n()*6.283,yt=Math.sqrt(_n())*11,Et=yt*Math.sin(rt),gt=yt*Math.cos(rt);be(Et,gt)>.5&&h(Et,be(Et,gt)+Ve(.3,.9),gt,"#d8ff7a",.5,_n()*20,1)}t.px={value:900};let nn=(tt,rt,yt=t.night)=>{let Et=new Me,gt=(ct,Pt)=>new he(tt.flatMap(Pt),ct);Et.setAttribute("position",gt(3,ct=>[ct[0],ct[1],ct[2]])),Et.setAttribute("aC",gt(3,ct=>{let Pt=ct[3].clone().convertLinearToSRGB();return[Pt.r,Pt.g,Pt.b]})),Et.setAttribute("aS",gt(3,ct=>[ct[4],ct[5],ct[6]]));let mt=new qi(Et,new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:{uT:t.time,uN:yt,uX:t.px},vertexShader:"attribute vec3 aC,aS;varying vec3 c;uniform float uT,uN,uX;void main(){vec3 p=position;p+=aS.z*vec3(sin(uT*.7+aS.y)*.5,sin(uT*1.1+aS.y*2.)*.25,cos(uT*.6+aS.y)*.5);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(aS.x*uX/-m.z,190.);float tw=mix(.86+.14*sin(uT*2.6+aS.y),pow(max(0.,sin(uT*1.4+aS.y)),2.),aS.z);c=aC*uN*tw;}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.4);gl_FragColor=vec4(c*(g*.62+smoothstep(.2,.02,d)*.8),1.);}"}));mt.frustumCulled=!1,mt.renderOrder=6,rt.add(mt)};nn(c,i),nn(t.wheelBulbs,t.wheel),await s();{let rt=new Me,yt=new Float32Array(960*3),Et=new Float32Array(960*3),gt=new Float32Array(960*3),mt=new Float32Array(960).fill(-99);rt.setAttribute("position",new Ee(yt,3)),rt.setAttribute("aV",new Ee(Et,3)),rt.setAttribute("aC",new Ee(gt,3)),rt.setAttribute("aB",new Ee(mt,1));let ct=new qi(rt,new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:{uT:t.time,uN:t.night,uX:t.px},vertexShader:"attribute vec3 aV,aC;attribute float aB;varying vec3 c;uniform float uT,uN,uX;void main(){float a=uT-aB;float l=clamp(a/2.1,0.,1.);vec3 p=position+aV*(1.-exp(-2.3*a))/2.3;p.y-=.5*a*a;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float f=(1.-l)*step(0.,a)*step(a,2.1);gl_PointSize=f>0.?(.15+.2*f)*uX/-m.z:0.;c=(aC*1.15+.25*smoothstep(.35,.1,l))*uN*f*smoothstep(.0,.16,a)*(.72+.28*sin(a*30.+aV.x*9.));}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(pow(max(0.,1.-d),1.6)*.95),1.);}"}));ct.frustumCulled=!1,ct.renderOrder=7,i.add(ct);let Pt=0,kt=.4,Zt=["#ff5a4d","#ffd24a","#5fe08a","#5cc4ff","#ff7ad1","#c79bff"].map(Bt=>new ce().setStyle(Bt,qn)),ae=t.burst=(Bt,ie,Yt,le)=>{let w=Yt?Yt[0]:Zt[Math.floor(_n()*6)],H=Yt?Yt[1]:Zt[Math.floor(_n()*6)],j=le||Ve(4.2,7),G=!Yt&&_n()<.3;for(let D=0;D<96;D++){let it=(Pt*96+D)%960,At=_n()*2-1,Rt=_n()*6.283,St=Math.sqrt(1-At*At),Xt=j*(G?1:Ve(.82,1.05));yt.set(ie,it*3),Et.set(G?[Math.cos(Rt)*Xt,Math.sin(Rt)*Xt*.9,Math.sin(Rt)*Xt*.4]:[St*Math.cos(Rt)*Xt,At*Xt,St*Math.sin(Rt)*Xt],it*3);let Wt=D%3?w:H;gt.set([Wt.r,Wt.g,Wt.b],it*3),mt[it]=Bt}Pt=(Pt+1)%10;for(let D of["position","aV","aC","aB"])rt.attributes[D].needsUpdate=!0};t.wild=1,r.push((Bt,ie)=>{t.night.value<.75||(kt-=ie*t.wild,!(kt>0)&&(kt=Ve(.3,.85),ae(Bt,[Ve(-3,8.5),Ve(5.6,8.4),Ve(-11,-6)])))})}let Rn=new Fr("#ffae55",0,9,1.3),Bi=new Fr("#ffa060",0,9,1.3);return Rn.position.set(2.2,2.7,.4),Bi.position.set(6,3.1,-2.6),i.add(Rn,Bi),t.lamps=[Rn,Bi],{terrain:J,inTun:C,emit:fe,pts:nn,tick:(tt,rt,yt)=>{for(let Et of r)Et(tt,rt,yt)}}}var Wu=Math.PI*2,Xu=["#6bd6ff","#ff75a8","#ff9e45","#73ff9e","#c78fff","#ffed6b"],Gu=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},ji=(i,t,e,n,s,r=0)=>{i.beginPath(),i.ellipse(t,e,n,s,r,0,Wu),i.fill()},Ms=(i,t)=>i.fill(new Path2D(t)),Pl=(i,t,e)=>{i.lineWidth=t,i.stroke(new Path2D(e))},j_=(i,t)=>{t(),i.save(),i.translate(512,0),i.scale(-1,1),t(),i.restore()},Q_=[i=>{ji(i,256,286,70,84),j_(i,()=>{Ms(i,"M236 222L170 92L262 196Z"),Ms(i,"M200 250C150 150 80 118 14 146C46 176 52 214 44 262C80 236 106 246 116 290C138 262 166 272 176 318C186 296 204 296 214 306Z")}),Ms(i,"M230 355L244 398L256 368L268 398L282 355Z")},i=>{for(let[t,e,n]of[[256,196,104],[160,246,78],[356,240,86],[96,300,56],[420,298,58],[196,292,80],[312,296,82]])ji(i,t,e,n,n);i.fillRect(96,292,324,62);for(let[t,e,n]of[[150,392,1],[262,420,1.25],[372,390,.95]])Ms(i,`M${t} ${e-34*n}C${t+10*n} ${e-10*n} ${t+20*n} ${e} ${t+20*n} ${e+12*n}A${20*n} ${20*n} 0 1 1 ${t-20*n} ${e+12*n}C${t-20*n} ${e} ${t-10*n} ${e-10*n} ${t} ${e-34*n}Z`)},i=>{Ms(i,"M108 302C40 292 14 210 52 128C62 172 82 180 98 176C86 206 104 232 134 240C170 248 190 270 186 300Z"),ji(i,214,318,118,70,-.12),ji(i,292,276,66,78,.5),Ms(i,"M262 256C262 192 296 168 336 172L352 182L482 234C494 246 488 262 470 262L392 266L448 300C444 314 428 318 410 314L330 296C300 300 266 290 262 256Z"),Ms(i,"M276 204L262 74L330 176Z"),Ms(i,"M322 180L348 66L382 196Z"),Pl(i,36,"M262 340L330 388L382 390"),Pl(i,30,"M230 340L262 404L300 420"),Pl(i,36,"M146 346L106 392L138 420"),Pl(i,30,"M184 362L170 410")}],ty=[{eyes:[[-32,28,54,1],[32,28,54,-1]],mouth:"grin",my:69,mw:51},{eyes:[[-56,-3,59,-1],[56,-3,59,1]],mouth:"oh",my:72,mw:30},{eyes:[[72,-8,51,-1]],mouth:"wolf"}];function ey(i,t,e,n,s,r){if(i.save(),i.translate(256+t,256+e),i.scale(n/96*s,n/96),i.translate(-48,-48),r){i.strokeStyle="#ffeaa6",i.lineWidth=12,i.beginPath(),i.moveTo(26,26),i.lineTo(68,48),i.lineTo(26,70),i.stroke(),i.restore();return}i.shadowColor="rgba(255,190,90,.9)",i.shadowBlur=16,i.beginPath(),i.moveTo(8,10),i.quadraticCurveTo(50,30,96,33),i.lineTo(96,96),i.lineTo(0,96),i.lineTo(0,10),i.closePath(),i.clip();let o=i.createRadialGradient(44,56,4,48,50,40);o.addColorStop(0,"#fffef2"),o.addColorStop(.6,"#ffeaa6"),o.addColorStop(1,"#ffbe55"),i.fillStyle=o,ji(i,48,50,33,38),i.shadowBlur=0,i.fillStyle="#170d33",ji(i,48,62,13,16),i.fillStyle="#fff",ji(i,43,56,5,5),i.restore()}function ny(i,t,e){let n=ty[t];for(let[s,r,o,a]of n.eyes)ey(i,s,r,o,a,e);if(i.fillStyle="#170d33",n.mouth==="wolf"){if(ji(i,474,250,17,15),!e){i.fillStyle="#fff8e2";for(let s of[0,1,2]){let r=463-s*38,o=266+s*2;i.beginPath(),i.moveTo(r-11,o),i.lineTo(r+11,o),i.lineTo(r-6,o+27),i.fill()}}return}if(n.mouth==="oh"||e){ji(i,256,256+n.my,n.mw*.5,n.mw*.6);return}i.save(),i.translate(256-n.mw/2,256+n.my-n.mw*.28),i.scale(n.mw/128,n.mw/128),i.beginPath(),i.moveTo(14,18),i.quadraticCurveTo(64,44,114,18),i.quadraticCurveTo(96,66,64,66),i.quadraticCurveTo(32,66,14,18),i.fill(),i.fillStyle="#fff8dd";for(let s of[-1,1])i.beginPath(),i.moveTo(64+s*36,28),i.lineTo(64+s*18,33),i.lineTo(64+s*26,49),i.fill();i.restore()}function iy(i){let t=Gu(768,640),e=t.getContext("2d"),n=r=>o=>{let a=o.createLinearGradient(0,70,0,440);return r.forEach(([l,c])=>a.addColorStop(l,c)),a},s=(r,o,a=0)=>{let l=Gu(512,512),c=l.getContext("2d");return c.drawImage(r,0,a),c.globalCompositeOperation="source-in",c.fillStyle=o(c),c.fillRect(0,0,512,512),a&&(c.globalCompositeOperation="destination-in",c.drawImage(r,0,0)),l};return Q_.forEach((r,o)=>{let a=Gu(512,512),l=a.getContext("2d");l.fillStyle=l.strokeStyle="#fff",l.lineCap=l.lineJoin="round",l.translate(256,256),l.scale(.88,.88),l.translate(-256,-256),r(l);let c=s(a,n([[0,"#d6d2ff"],[.45,"#9384f2"],[1,"#5b45c6"]])),h=s(a,n([[0,"#4a3694"],[.55,"#27175c"],[1,"#160b3a"]]),13);for(let u of[0,1])e.save(),e.translate(o*256,u*256),e.beginPath(),e.rect(0,0,256,256),e.clip(),e.scale(.5,.5),e.shadowColor="#7d5cff",e.shadowBlur=17,e.drawImage(c,0,0),e.shadowBlur=8,e.drawImage(c,0,0),e.shadowBlur=0,e.drawImage(h,0,0),e.lineCap=e.lineJoin="round",e.translate(256,256),e.scale(.88,.88),e.translate(-256,-256),ny(e,o,u),e.restore()}),i.forEach((r,o)=>{e.save(),e.translate(o*128+64,576),e.strokeStyle=Xu[o],e.shadowColor=Xu[o],e.shadowBlur=9,e.fillStyle="#0e0a2b",e.lineWidth=5,e.beginPath(),e.arc(0,0,50,0,Wu),e.fill(),e.stroke(),e.lineWidth=9,e.lineCap=e.lineJoin="round",e.beginPath(),r==="O"?e.arc(0,0,25,0,Wu):r.forEach(([a,l],c)=>e[c?"lineTo":"moveTo"](a*27,-l*27)),e.shadowBlur=12,e.stroke(),e.shadowBlur=0,e.strokeStyle="#ffffff",e.globalAlpha=.5,e.lineWidth=4,e.stroke(),e.restore()}),t}function im(i,t){let e=new Gs(iy(t));e.colorSpace=on,e.anisotropy=4;let n=(c,h,u,f)=>{let d=e.clone();d.repeat.set(c,h);let g=new de(new En(u,f,6,1),new Sn({map:d,transparent:!0,depthWrite:!1,toneMapped:!1}));return g.renderOrder=7,g.visible=!1,g.frustumCulled=!1,i.add(g),g},s=[0,1].map(()=>({body:n(1/3,.4,1,1),tag:n(1/6,.2,.36,.36),n:0,t:-9,die:9,at:Ct(0,0,0)})),r=Ct(0,0,0),o=Ct(0,0,0),a=0,l=(c,h)=>{let u=h%3,f=c.die<9?1:0;c.n=h,c.body.material.map.offset.set(u/3,f?.2:.6),c.tag.material.map.offset.set(h/6,0)};return{send(c){a^=1;let h=s[a];h.t=0,h.die=9,l(h,c)},hit(){let c=s[a];c.die>=9&&(c.die=0,l(c,c.n))},get at(){return s[a].at},get up(){return s[a].t>=0&&s[a].die>=9},color:c=>Xu[c],tick(c,h,u,f,d,g){r.setFromMatrixColumn(u.matrixWorld,0),o.setFromMatrixColumn(u.matrixWorld,1),s.forEach((x,m)=>{if(x.t<0)return;x.t+=h,x.die<9&&(x.die+=h);let p=x.n%3,S=xe(x.t/1.5),_=1-(1-S)**3,v=x.die<9?xe(x.die/.5):0,E=g*xe(x.t/.5)*(1-v),R=Math.sin(c*(p?2.1:7.5)+m*2);if(x.at.copy(f).addScaledVector(r,Jt(-1.5,0,_)*d+Math.sin(c*.9+m)*.1).addScaledVector(o,Jt(1.3,0,_)*d+Math.sin(c*1.5+m*3)*.1+(p?0:R*.03)+v*.5),x.body.visible=x.tag.visible=E>.01,!x.body.visible){x.die<9&&v>=1&&(x.t=-9);return}let T=d*(1+(x.die<9?Math.sin(Math.min(1,x.die*6)*Math.PI)*.28-v*.3:0));x.body.position.copy(x.at),x.body.quaternion.copy(u.quaternion),x.body.rotateZ(p===2?Math.sin(c*3.2)*.07:Math.sin(c*1.3+m)*.05+v*.9),x.body.scale.set(T*(p?1+R*.025:1-.11*(R*.5+.5)),T*(p?1-R*.03:1),1),x.body.material.opacity=E;let A=pe(.9,1.3,x.t)*(x.die<9?0:1);x.tag.visible=A>.01,x.tag.position.copy(x.at).addScaledVector(o,-.5*d).addScaledVector(r,Math.sin(c*1.7+m)*.04),x.tag.quaternion.copy(u.quaternion),x.tag.scale.setScalar(d*(A+.18*Math.sin(A*Math.PI))),x.tag.material.opacity=E})}}}var Qi=Math.PI*2,ca="#ffcf5e",or=i=>new ce().setStyle(i,qn),Kr=[[[-.95,0],[.95,0]],[[0,.95],[0,-.95]],[[-.74,.78],[0,-.8],[.74,.78]],[[-.74,-.78],[0,.8],[.74,-.78]],"O",[[.38,.98],[-.44,.06],[.42,-.02],[-.36,-.98]]],la=(i,t)=>{let e=new Yn;for(let n=0;n<10;n++){let s=n/10*Qi,r=n%2?i*.46:i;e[n?"lineTo":"moveTo"](Math.sin(s)*r,Math.cos(s)*r)}return new ii(e,{depth:t,bevelEnabled:!1})},sy=(i,t)=>{let e=new Yn;return e.absarc(0,0,i,.7,Qi-.7,!1),e.absarc(i*.52,0,i*.72,Qi-1.13,1.13,!0),new ii(e,{depth:t,bevelEnabled:!1,curveSegments:10})};function sm(i,t,e){let n=Ct(2.4,be(2.4,-9.3),-9.3),s=new Ye({vertexColors:!0}),r=new Sn({color:"#ffe7a0"}),o={value:0};s.onBeforeCompile=ut=>{ut.uniforms.uOwn=o,ut.fragmentShader=ut.fragmentShader.replace("#include <common>",`#include <common>
uniform float uOwn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*uOwn;`)};let a=(ut,Lt,ne)=>{let I=new de(ut,Lt);return I.castShadow=Lt===s,I.receiveShadow=Lt===s,ne.add(I),I},l=new ze;l.position.copy(n),l.rotation.y=.22,i.add(l);let c="#7a4630",h=[O(jt(1.02,.2,.62,.07),c,[0,.3,0]),O(jt(1.1,.06,.68,.02),ca,[0,.41,0],void 0,void 0,0),O(jt(.72,.16,.5,.06),"#8f5638",[0,.5,0])],u=[];for(let ut of[-.5,.5])for(let Lt of[-.33,.33]){let ne=Math.sign(Lt);h.push(O(new un(.225,.045,8,26),ca,[ut,.25,Lt],void 0,void 0,.1),O(_e(.2,.2,.035,22),"#5f3426",[ut,.25,Lt],[Math.PI/2,0,0],void 0,0));for(let I=0;I<5;I++)h.push(O(jt(.03,.2,.05,.01),ca,[ut+Math.sin(I/5*Qi)*.11,.25+Math.cos(I/5*Qi)*.11,Lt+ne*.012],[0,0,-I/5*Qi],void 0,0));u.push(O(la(.085,.02),"#fff",[ut,.25,Lt+(ne>0?.045:-.065)]))}for(let ut of[-1,1])for(let Lt of[-.25,.25])h.push(O(new un(.13,.038,8,20,4.4),ca,[ut*.52,.62,Lt],[0,0,ut>0?-.9:1.2+Math.PI*.5],void 0,.1));for(let ut of[-.3,0,.3])u.push(O(la(ut?.055:.08,.02),"#fff",[ut,.3,.315]));a(Ae(h),s,l),a(Ae(u),r,l);let f=new ze;f.position.set(0,.56,0),l.add(f);let d=[[0,0],[.2,.01],[.31,.1],[.335,.26],[.3,.52],[.25,.8],[.24,.98],[.29,1.18],[.37,1.32],[.38,1.36],[.32,1.36],[.24,1.2],[.2,.96],[0,.9]].map(([ut,Lt])=>new Gt(ut,Lt)),g=ut=>{for(let Lt=1;Lt<9;Lt++)if(ut<=d[Lt].y)return Jt(d[Lt-1].x,d[Lt].x,(ut-d[Lt-1].y)/(d[Lt].y-d[Lt-1].y));return .37},x=[O(new qs(d,30),"#6a45c9",void 0,void 0,void 0,.3)],m=[];for(let[ut,Lt]of[[.1,.034],[.44,.028],[.86,.028],[1.345,.044]])x.push(O(new un(g(ut)+.008,Lt,8,34),ca,[0,ut,0],[Math.PI/2,0,0],void 0,0));for(let ut=0;ut<6;ut++){let Lt=ut/6*Qi,ne=(I,b,W=0)=>m.push(O(I,"#fff",[Math.sin(Lt)*(g(b)+.002),b,Math.cos(Lt)*(g(b)+.002)],[W,Lt,0],void 0,0));ne(ut%2?la(.072,.02):sy(.105,.02),.27),ne(la(ut%2?.095:.05,.02),.64),ne(la(.05,.02),1.08,-.2)}a(Ae(x),s,f),a(Ae(m),r,f);let p=n.x+1.02,S=n.z+.42,_=be(p,S);{let ut=[O(_e(.035,.05,1.35,8),"#6b4030",[0,.67,0]),O(new un(.17,.032,6,14,Math.PI),"#6b4030",[-.17,1.34,0],void 0,void 0,0),O(jt(.2,.05,.2,.02),"#c98a3c",[-.34,1.3,0]),O(jt(.18,.04,.18,.02),"#c98a3c",[-.34,1,0])],Lt=new ze;Lt.position.set(p,_-.04,S),Lt.rotation.y=-.3,a(Ae(ut),s,Lt),a(O(jt(.15,.24,.15,.03),"#ffd98a",[-.34,1.15,0]),new Sn({color:"#ffcf7a"}),Lt),i.add(Lt)}let v=Ct(p-.5,_+1.7,S+.75),E={uT:t.time,a:{value:[0,1,2].map(()=>new Re(9,9,9,9))},uO:{value:0},uH:{value:new N(9,9,0)},uA:{value:0},uB:{value:0}},R=new de(new En(5,5),new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:E,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float uT,uO,uA,uB;uniform vec4 a[3];uniform vec3 uH;${t.NOISE}
float seg(vec2 q,vec4 s){vec2 d=s.zw-s.xy,e=q-s.xy;return length(e-d*clamp(dot(e,d)/max(dot(d,d),1e-5),0.,1.));}
void main(){if(uA<.003)discard;vec2 q=p+(vec2(vn(p*5.+uT*.9),vn(p*5.+9.-uT*.8))-.5)*.035;q*=1.-uB*.22;float d=9.;
if(uO>0.){float g=atan(q.x,q.y);g=g<0.?g+6.28318:g;d=g<uO*6.28318?abs(length(q)-.86):min(length(q-vec2(0.,.86)),length(q-uH.xy));}else for(int i=0;i<3;i++)d=min(d,seg(q,a[i]));
float edge=smoothstep(2.5,1.7,length(p)),core=smoothstep(.062,.02,d),halo=exp(-d*8.5)*.62+exp(-d*2.7)*.17;float sp=length(q-uH.xy);
vec3 c=vec3(1.,.96,.78)*core+vec3(1.,.73,.32)*halo+uH.z*(vec3(1.,.95,.8)*exp(-sp*11.)*1.5+vec3(1.,.7,.3)*exp(-sp*3.2)*.5);gl_FragColor=vec4(c*uA*edge*(1.+uB*1.2),1.);}`}));R.renderOrder=8,R.frustumCulled=!1,i.add(R);let T=64,A=new Me;A.setAttribute("position",new Ee(new Float32Array(T*3),3)),A.setAttribute("aI",new Ee(Float32Array.from({length:T},(ut,Lt)=>Lt/T),1));let y={uT:t.time,uU:{value:-1},uX:null,p0:{value:Ct(0,0,0)},p1:{value:Ct(0,0,0)},p2:{value:Ct(0,0,0)}};y.uX=t.px;let M=new qi(A,new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:y,vertexShader:"attribute float aI;uniform float uT,uU,uX;uniform vec3 p0,p1,p2;varying vec3 c;void main(){float u=uU-aI*.42;float on=step(0.,u)*step(uU,1.42);u=min(u,1.);vec3 p=mix(mix(p0,p1,u),mix(p1,p2,u),u);p+=vec3(sin(aI*91.),sin(aI*57.),sin(aI*33.))*.16*aI;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float f=(1.-aI)*on*(u<1.?1.:0.);gl_PointSize=f>0.?(.1+.62*f*f)*uX/-m.z:0.;c=mix(vec3(.72,.42,1.),vec3(1.,.86,.52),f)*f*(.75+.25*sin(uT*40.+aI*50.));}",fragmentShader:"varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*(pow(max(0.,1.-d),2.)+smoothstep(.25,.0,d)*.6),1.);}"}));M.frustumCulled=!1,M.renderOrder=9,i.add(M);let P=9,U=new Me,X=new Float32Array(P*3),et=new Float32Array(P).fill(-99);U.setAttribute("position",new Ee(X,3)),U.setAttribute("aB",new Ee(et,1));let F=new qi(U,new Be({transparent:!0,depthWrite:!1,blending:2,uniforms:{uT:t.time,uN:t.night,uX:t.px},vertexShader:"attribute float aB;uniform float uT,uN,uX;varying vec2 c;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float a=uT-aB;float on=smoothstep(0.,.5,a)*smoothstep(60.,54.,a)*smoothstep(.85,1.,uN);c=vec2(on*(.8+.2*sin(a*2.3)),a);gl_PointSize=on>0.?(1.05+.5*exp(-a*3.))*uX/-m.z:0.;}",fragmentShader:"varying vec2 c;void main(){vec2 q=(gl_PointCoord-.5)*2.;float d=length(q);float s=.018/(abs(q.x)+.018)*max(0.,1.-abs(q.y)*1.4)*0.+exp(-abs(q.x)*22.)*pow(max(0.,1.-abs(q.y)),2.)+exp(-abs(q.y)*22.)*pow(max(0.,1.-abs(q.x)),2.);gl_FragColor=vec4(vec3(1.,.93,.74)*c.x*(s*.8+exp(-d*7.)*1.1)*smoothstep(1.,.7,d),1.);}"}));F.frustumCulled=!1,F.renderOrder=8,i.add(F);let B=im(i,Kr),$=Ct(0,0,0),K=new ce,dt=Ct(0,0,0),L=Ct(0,0,0),q=Ct(0,0,0),ot=Ct(0,0,0),Q=Ct(0,0,0),J=2,nt=-.6,z=!1,st=!1,xt=0,Ft=0,Y=!1,at=[[or("#ffd76a"),or("#c79bff")],[or("#fff0b8"),or("#ff8ad8")],[or("#ffd76a"),or("#7fd4ff")]];function _t(ut,Lt){let ne=E.a.value;E.uO.value=0;for(let W of ne)W.set(9,9,9,9);if(ut==="O"){E.uO.value=Math.max(.001,Lt),E.uH.value.set(Math.sin(Lt*Qi)*.86,Math.cos(Lt*Qi)*.86,E.uH.value.z);return}let I=ut.slice(1).map((W,ft)=>Math.hypot(W[0]-ut[ft][0],W[1]-ut[ft][1])),b=I.reduce((W,ft)=>W+ft,0)*Lt;for(let W=0;W<I.length&&b>0;W++){let ft=Math.min(1,b/I[W]),[Dt,vt]=ut[W],ee=Jt(Dt,ut[W+1][0],ft),Vt=Jt(vt,ut[W+1][1],ft);ne[W].set(Dt,vt,ee,Vt),E.uH.value.x=ee,E.uH.value.y=Vt,b-=I[W]}}let C=1.15,V=1.8,Z=2.3,ht=4.6,pt=-1;function Tt(ut,Lt,ne,I){o.value=t.night.value*.62;let b=I>.55&&t.night.value>.85;(b||nt>0)&&(nt+=Lt),!b&&nt>ht&&(nt=-.4),nt>ht&&(nt=0,J=(J+1)%Kr.length,z=st=!1),nt<=0&&(z=st=!1,pt!==J&&b&&(pt=J,B.send(J),nt=-1.5)),nt>Z+.75&&pt!==(J+1)%Kr.length&&b&&(pt=(J+1)%Kr.length,B.send(pt)),L.setFromMatrixColumn(ne.matrixWorld,0),q.setFromMatrixColumn(ne.matrixWorld,1);let W=[[-.35,.1],[.55,-.1],[0,.15],[-.5,-.05],[.3,.1],[.05,0]][J];dt.copy(n).addScaledVector(L,(Y?1.35:1.5)+W[0]*.5).addScaledVector(q,(Y?4.1:4.5)+W[1]),R.quaternion.copy(ne.quaternion),$.copy(n).addScaledVector(L,Y?-2.1:-1.75).addScaledVector(q,Y?4.45:4.75),B.tick(ut,Lt,ne,$,Y?2.7:2.35,I*pe(.8,.95,t.night.value));let ft=xe(nt/C),Dt=ft*ft*(3-2*ft);nt>0&&_t(Kr[J],Dt);let vt=xe((nt-C-.2)/(V-C-.2)),ee=vt*vt;E.uA.value=I*(nt>0&&nt<V?pe(0,.12,nt)*(1-ee*.35)*(1+.16*Math.sin(ut*7)*(ft>=1)):0),E.uB.value=0,R.position.copy(dt).lerp(ot,ee),R.scale.setScalar((Y?1:1.05)*Jt(1,.2,ee)),E.uH.value.z=ft<1?1:Math.max(0,1-(nt-C)*3),ot.set(0,1.34,0).applyMatrix4(f.matrixWorld),Q.copy(nt>C?B.at:dt).sub(n).normalize();let Vt=xe(Q.dot(L)*.9,-.4,.4),se=pe(C,V,nt)*(nt<V);xt=Math.max(0,xt-Lt*2.6);let $t=xt*xt;if(f.rotation.z=Jt(f.rotation.z,-Vt,1-Math.exp(-Lt*5)),f.scale.set(1+se*.1-$t*.06,1-se*.16+$t*.14*Math.cos(xt*14),1+se*.1-$t*.06),l.position.y=n.y-$t*.05,nt>V&&!z&&nt<Z){z=!0,xt=1,y.p0.value.copy(ot),y.p2.value.copy(B.at),y.p1.value.copy(ot).lerp(B.at,.5).addScaledVector(L,.9).addScaledVector(q,.7);for(let Nt=0;Nt<9;Nt++)e.emit(ot,Ct((Math.random()-.5)*1.3,.5+Math.random()*.9,(Math.random()-.5)*1.3),.14+Math.random()*.14,1.1)}if(y.uU.value=nt>V&&nt<V+1?(nt-V)/(Z-V):-1,nt>Z&&!st){st=!0,dt.copy(B.at),B.hit(),K.setStyle(B.color(J),qn),t.burst(ut,[dt.x,dt.y,dt.z],[K.clone(),or("#fff0b8")],5.2),t.burst(ut,[dt.x,dt.y,dt.z],at[J%3],2.6);let Nt=Ft++%P,lt=Ft*2.4;X.set([dt.x+Math.cos(lt)*2.6,dt.y+.9+Math.sin(lt*1.7)*1.1,dt.z-1.5],Nt*3),et[Nt]=ut,U.attributes.position.needsUpdate=U.attributes.aB.needsUpdate=!0}}return{at:n,lamp:v,tick:Tt,fire:()=>!B.up||nt<-.6||nt>=C?!1:(nt=C+.15,_t(Kr[J],1),!0),foes:B,size(ut){Y=ut},get clock(){return nt},set clock(ut){nt=ut},set n(ut){J=ut}}}var Ss=Math.PI*2,ve=Math.sin,ts=Math.cos,Dl=[0,0,0,0,0,0],ry=Ct(1,0,0),oy=Ct(0,1,0),ay=Ct(0,0,1),rm=new Ln;function om(i,t){let e=i.n,n=(_,v,E)=>new _(t.buffer,t.byteOffset+v,e*E),s=n(Int16Array,i.pos,3),r=n(Int8Array,i.nor,3),o=n(Int16Array,i.uv,2),a=n(Uint8Array,i.wi,4),l=n(Uint8Array,i.ww,4),c=new Uint16Array(t.buffer,t.byteOffset+i.idx,i.t*3),h=new Float32Array(e*3),u=new Float32Array(e*3),f=new Float32Array(e*2),d=new Uint16Array(e*4),g=new Float32Array(e*4),x=new Uint16Array(i.t*3);for(let _=0;_<3;_++){let v=0;for(let E=0;E<e;E++)v=v+s[_*e+E]&65535,h[E*3+_]=i.lo[_]+v*i.sc,u[E*3+_]=r[_*e+E]/127}for(let _=0;_<2;_++){let v=0;for(let E=0;E<e;E++)v=v+o[_*e+E]&65535,f[E*2+_]=v/16383}for(let _=0;_<e;_++){let v=0;for(let E=0;E<4;E++)d[_*4+E]=a[E*e+_],v+=g[_*4+E]=l[E*e+_];for(let E=0;E<4;E++)g[_*4+E]/=v}let m=0;for(let _=0;_<x.length;_++){let v=c[_];m=m+(v>>>1^-(v&1))&65535,x[_]=m}let p=new Me,S=(_,v,E)=>p.setAttribute(_,new Ee(v,E));return S("position",h,3),S("normal",u,3),S("uv",f,2),S("skinIndex",d,4),S("skinWeight",g,4),p.setIndex(new Ee(x,1)),p}var Fl=class{constructor(t,e,n,s){this.k=s/t.h,this.root=new ze,this.body=new ze,this.root.add(this.body),this.body.scale.setScalar(this.k),this.names=t.bones,this.B={},this.rest={},this.cur={};let r=[];t.bones.forEach((o,a)=>{let l=new ds,c=t.joint[a],h=t.par[a],u=h>=0?t.joint[h]:[0,0,0];l.position.set(c[0]-u[0],c[1]-u[1],c[2]-u[2]),this.rest[o]=l.position.clone(),this.B[o]=l,r.push(l),h>=0&&r[h].add(l)}),this.mesh=new Hs(e,n),this.body.add(this.mesh),r.forEach((o,a)=>t.par[a]<0&&this.mesh.add(o)),this.mesh.updateMatrixWorld(!0),this.mesh.bind(new Vs(r)),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.J=t.joint}pose(t,e=0,n=0){let s=n&&e?1-Math.exp(-n*e):1;for(let r of this.names){let o=t[r]||Dl,a=this.cur[r]||(this.cur[r]=[0,0,0,0,0,0]);for(let h=0;h<6;h++)a[h]+=((o[h]||0)-a[h])*s;let l=this.B[r],c=this.rest[r];l.quaternion.setFromAxisAngle(ry,a[0]).multiply(rm.setFromAxisAngle(oy,a[1])).multiply(rm.setFromAxisAngle(ay,a[2])),l.position.set(c.x+a[3],c.y+a[4],c.z+a[5])}}},Jr=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n={};for(let s of new Set([...Object.keys(i),...Object.keys(t)])){let r=i[s]||Dl,o=t[s]||Dl;n[s]=[0,1,2,3,4,5].map(a=>Jt(r[a]||0,o[a]||0,e))}return n},am=(i,t)=>{t=(t%1+1)%1;let e=i.length,n=0;for(;n<e-1&&i[n+1][0]<=t;)n++;let s=i[n],r=i[(n+1)%e],o=i[(n-1+e)%e],a=i[(n+2)%e],l=(r[0]-s[0]+1)%1||1,c=(t-s[0]+1)%1/l;return[1,2,3].map(h=>.5*(2*s[h]+(r[h]-o[h])*c+(2*o[h]-5*s[h]+4*r[h]-a[h])*c*c+(3*s[h]-o[h]-3*r[h]+a[h])*c*c*c))},cm=[[0,-.92,.35,-.25],[.13,-.3,.55,.05],[.3,.62,.3,.55],[.42,.95,.85,.9],[.56,.55,1.85,.7],[.7,-.45,2,.3],[.86,-1.18,1.05,-.2]],cy=(i,t)=>{let e=am(cm,i),n=am(cm,i+.5),s=ve(i*Ss),r=ts(i*Ss),o=ts((i-.13)*2*Ss),a=.3*t;return{Hips:[a*.35,s*.16*t,-r*.07*t,0,-.018*t-o*.042*t,0],Spine:[a*.4,-s*.1*t,r*.04*t],Spine1:[a*.3,-s*.12*t,0],Spine2:[a*.15,-s*.14*t,r*.03*t],Neck:[-a*.5,s*.1*t,0],Head:[-a*.75+o*.05*t,s*.11*t,r*.035*t],LeftUpLeg:[e[0]*t-a*.35,0,.05],LeftLeg:[e[1]*t,0,0],LeftFoot:[e[2]*t,0,0],RightUpLeg:[n[0]*t-a*.35,0,-.05],RightLeg:[n[1]*t,0,0],RightFoot:[n[2]*t,0,0],LeftShoulder:[0,0,-.1],RightShoulder:[0,0,.1],LeftArm:[r*.95*t+.1,0,-1.22+.12*t],RightArm:[-r*.95*t+.1,0,1.22-.12*t],LeftForeArm:[0,-(.35+1.75*t*(.75-.25*r)),0],RightForeArm:[0,.35+1.75*t*(.75+.25*r),0]}},jr=i=>{let t=ve(i*2.1),e=ve(i*.9);return{Hips:[0,e*.05,e*.025,e*.012,-.006+t*.004,0],Spine:[.02+t*.012,0,-e*.02],Spine1:[t*.018,0,0],Spine2:[t*.018,0,0],Neck:[0,e*.06,0],Head:[-.02+ve(i*1.3)*.03,ve(i*.53)*.22+ve(i*.31)*.12,e*.03],LeftArm:[.05+t*.02,0,-1.26+t*.015],RightArm:[.05+t*.02,0,1.26-t*.015],LeftForeArm:[0,-.35,0],RightForeArm:[0,.35,0],LeftUpLeg:[0,0,.05],RightUpLeg:[0,0,-.05]}},lm={Hips:[.35,0,0],Spine:[.35,0,0],Spine1:[.25,0,0],Head:[.1,0,0],LeftUpLeg:[-1.75,0,.12],LeftLeg:[2,0,0],RightUpLeg:[-1.75,0,-.12],RightLeg:[2,0,0],LeftArm:[-1.1,0,-1],RightArm:[-1.1,0,1],LeftForeArm:[0,-1.6,0],RightForeArm:[0,1.6,0]},Ll=i=>({...jr(i),Hips:[-.05,0,0],Spine:[-.08,0,0],Spine2:[-.12,0,0],Head:[-.2,0,.08],LeftArm:[0,0,1.05+ve(i*9)*.12],RightArm:[0,0,-1.05-ve(i*9)*.12],LeftForeArm:[0,0,.35],RightForeArm:[0,0,-.35]}),qu=(i,t=.235)=>{let e=ve(i*2.1);return{...jr(i),Hips:[-.1,0,0,0,-t,0],Spine:[.1+e*.012,0,0],Spine1:[.08+e*.015,0,0],LeftUpLeg:[-1.42,0,.26],LeftLeg:[.22,0,0],LeftFoot:[.12,0,0],RightUpLeg:[-1.42,0,-.26],RightLeg:[.22,0,0],RightFoot:[.12,0,0],LeftArm:[-.35,0,-1],RightArm:[-.35,0,1],LeftForeArm:[0,-.45,0],RightForeArm:[0,.45,0]}},ly=i=>{let t=ve(i*1.35)*.5+.5;return{Hips:[.1,0,0],Spine:[.2+t*.025,0,0],Spine1:[.2,0,0],Spine2:[.16-t*.04,0,0],Neck:[-.05,0,.1],Head:[-.12+t*.03,0,.16],LeftUpLeg:[-1.6,0,.1],LeftLeg:[1.7,0,0],RightUpLeg:[-1.25,0,-.1],RightLeg:[1.5,0,0],LeftArm:[-1.35,0,-.75],LeftForeArm:[0,-1.55,0],RightArm:[-1.05,0,.55],RightForeArm:[0,1.5,0]}},hy=(i,t)=>({...jr(i),Hips:[.2+t*.16,0,0,0,-.03,t*.05],Spine:[.12+t*.1,0,0],Spine1:[.08,0,0],Head:[-.22-t*.1,0,0],LeftArm:[-1.45,-.25,-.32],RightArm:[-1.45,.25,.32],LeftForeArm:[0,-.25-(1-t)*.7,0],RightForeArm:[0,.25+(1-t)*.7,0],LeftUpLeg:[-.35-t*.1,0,.08],LeftLeg:[.35,0,0],RightUpLeg:[.38-t*.1,0,-.08],RightLeg:[.25,0,0]}),uy=i=>({...jr(i),LeftArm:[-.25,0,-.5+ve(i*2.2)*.1],RightArm:[-.25,0,.5-ve(i*2.2+.6)*.1],LeftForeArm:[0,-.8,0],RightForeArm:[0,.8,0],LeftUpLeg:[-.3+ve(i*4)*.25,0,.1],RightUpLeg:[-.3-ve(i*4)*.25,0,-.1]}),hm=(i,t,e=1)=>e<=0?i:Jr(i,{...i,RightArm:[0,0,-.62],RightForeArm:[0,0,-.75+ve(t*8.5)*.42],Head:[-.08,.08,-.1],Spine2:[0,0,.07]},e),bs=[[0,.54,-.145],[.02,.505,-.275],[.09,.525,-.39],[.19,.615,-.465],[.28,.75,-.48],[.34,.88,-.45],[.38,1,-.44],[.45,1.09,-.49],[.55,1.1,-.56]],um=[.052,.054,.056,.058,.058,.056,.054,.048,.03],Yu=class{constructor(t,e){this.rig=t,this.n=bs.map(()=>({p:Ct(0,0,0),v:Ct(0,0,0)}));let n=this.R=21,s=this.S=7,r=new Float32Array((n*(s+1)+1)*3),o=new Float32Array(r.length),a=[],l=x=>{let m=new ce(x);return[m.r,m.g,m.b]},c=l("#dd6526"),h=l("#a53f16"),u=l("#43211a");for(let x=0;x<n;x++){let m=x/(n-1),p=pe(.35,.62,ve(m*34+.6)),S=pe(.74,.8,m),_=[0,1,2].map(v=>Jt(Jt(c[v],h[v],p),u[v],S));for(let v=0;v<=s;v++)o.set(_,(x*(s+1)+v)*3);if(x)for(let v=0;v<s;v++){let E=(x-1)*(s+1)+v,R=x*(s+1)+v;a.push(E,E+1,R+1,E,R+1,R)}}let f=n*(s+1),d=(n-1)*(s+1);o.set(u,f*3);for(let x=0;x<s;x++)a.push(d+x,d+x+1,f);let g=this.g=new Me;g.setAttribute("position",new Ee(r,3)),g.setAttribute("normal",new Ee(new Float32Array(r.length),3)),g.setAttribute("color",new Ee(o,3)),g.setIndex(a),this.mesh=new de(g,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.t=0,this.on=!1,this.lp=Ct(0,0,0),this.q=Ct(0,0,0)}step(t,e=1,n=0){let s=this.rig.B.Hips.matrixWorld,r=this.rig.k,o=this.rig.J[0],a=this.q,l=this.rig.root.position;if(this.t+=t,this.on){let E=l.x-this.lp.x,R=l.y-this.lp.y,T=l.z-this.lp.z;for(let A of this.n)A.p.x+=E*.985,A.p.y+=R*.72,A.p.z+=T*.985}this.lp.copy(l);let c=Math.min(t,.034)/2;for(let E=0;E<2;E++)for(let R=0;R<this.n.length;R++){let T=this.n[R],A=R/8,y=ve(this.t*3.2-A*2.6)*.13*A*e,M=bs[R],P=n*A,U=Jt(M[0],.3+.22*A,P),X=Jt(M[1],.5-.06*A,P),et=Jt(M[2],-.2+.5*A*A,P);if(a.set(U-o[0]+y,X-o[1]+ve(this.t*2.3-A*3)*.02*A,et-o[2]).applyMatrix4(s),!R||!this.on){T.p.copy(a),T.v.set(0,0,0);continue}let F=Jt(900,210,A),B=Jt(46,17,A);T.v.x+=((a.x-T.p.x)*F-T.v.x*B)*c,T.v.y+=((a.y-T.p.y)*F-T.v.y*B)*c,T.v.z+=((a.z-T.p.z)*F-T.v.z*B)*c,T.p.addScaledVector(T.v,c)}this.on=!0;for(let E=1;E<this.n.length;E++){let R=Math.hypot(bs[E][0]-bs[E-1][0],bs[E][1]-bs[E-1][1],bs[E][2]-bs[E-1][2])*r,T=a.copy(this.n[E].p).sub(this.n[E-1].p),A=T.length()||1;this.n[E].p.copy(this.n[E-1].p).addScaledVector(T,xe(R/A,.8,1.15))}let h=this.g.attributes.position.array,u=this.g.attributes.normal.array,f=this.S,d=this.R,g=(E,R)=>{let T=E*8,A=Math.min(7,T|0),y=T-A,M=B=>this.n[xe(B,0,8)].p,P=M(A-1),U=M(A),X=M(A+1),et=M(A+2),F=(B,$,K,dt)=>.5*(2*$+(K-B)*y+(2*B-5*$+4*K-dt)*y*y+(3*$-B-3*K+dt)*y*y*y);return R.set(F(P.x,U.x,X.x,et.x),F(P.y,U.y,X.y,et.y),F(P.z,U.z,X.z,et.z))},x=E=>{let R=E*8,T=Math.min(7,R|0);return Jt(um[T],um[T+1],R-T)*r},m=Ct(0,0,0),p=Ct(0,0,0),S=Ct(0,0,0),_=Ct(1,0,0).transformDirection(s),v=Ct(0,0,0);for(let E=0;E<d;E++){let R=E/(d-1);g(R,m),E===d-1?p.copy(m).sub(S):g(Math.min(1,R+.04),p).sub(m),p.normalize(),_.addScaledVector(p,-_.dot(p)).normalize(),v.crossVectors(p,_);let T=x(R);for(let A=0;A<=f;A++){let y=A/f*Ss,M=ts(y),P=ve(y),U=(E*(f+1)+A)*3;u[U]=_.x*M+v.x*P,u[U+1]=_.y*M+v.y*P,u[U+2]=_.z*M+v.z*P,h[U]=m.x+u[U]*T,h[U+1]=m.y+u[U+1]*T,h[U+2]=m.z+u[U+2]*T}if(E===d-1){let A=d*(f+1)*3;h[A]=m.x+p.x*T*.9,h[A+1]=m.y+p.y*T*.9,h[A+2]=m.z+p.z*T*.9,u[A]=p.x,u[A+1]=p.y,u[A+2]=p.z}S.copy(m)}this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=!0}};function fy(){let i=[],t=["#c48640","#a5672b","#d69c50"];for(let e=0;e<6;e++){let n=.125+e*.0145,s=.125+(e+1)*.0145;i.push(O(_e(s+.012,n+.012,.054,20),t[e%3],[0,-.17+e*.058,0],void 0,[1,1,.74],.35))}i.push(O(new un(.212,.024,7,26),"#e8bd7c",[0,.175,0],[Math.PI/2,0,0],[1,.74,1],.1),O(_e(.19,.19,.02,20),"#4a2c12",[0,.13,0],void 0,[1,1,.74],0));for(let e of[-1,1])i.push(O(jt(.045,.34,.03,.01),"#8a5230",[e*.13,.03,.17],[.1,0,0],void 0,.1),O(jt(.045,.03,.26,.01),"#8a5230",[e*.135,.2,.27],void 0,void 0,0));return Ae(i)}function fm(i,t,e,n,{burrow:s,bay:r,tree:o,book:a}){let l=Uint8Array.from(atob(n.bin),lt=>lt.charCodeAt(0)),c=lt=>{let It=new Cn,Ut=new Image;return Ut.onload=()=>{It.image=Ut,It.needsUpdate=!0},Ut.src=lt,It.colorSpace=on,It.anisotropy=4,It.generateMipmaps=!0,It.minFilter=ui,[It,Ut]},h={value:0},u=(lt,It)=>{let Ut=new Ye(lt);return Ut.onBeforeCompile=wt=>{It?.(wt),wt.uniforms.uOwn=h,wt.fragmentShader=wt.fragmentShader.replace("#include <common>",`#include <common>
uniform float uOwn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float f=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*(uOwn+f*.35);}`)},Ut},f={value:0},d=lt=>{lt.uniforms.uShut=f,lt.fragmentShader=lt.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uShut;vec3 lid(vec3 c,vec2 uv,vec2 o,vec2 up,vec2 r,vec3 fur){vec2 d=uv-o,q=vec2(dot(d,vec2(-up.y,up.x))/r.x,dot(d,up)/r.y);float in1=smoothstep(1.16,1.04,length(q)),edge=mix(1.25,-.62,uShut)+.5*q.x*q.x*uShut,on=max(smoothstep(edge-.06,edge+.06,q.y),smoothstep(.8,1.,uShut));
      vec3 k=mix(c,fur*(.9+.16*q.y),on*in1);return mix(k,vec3(.045,.018,.012),smoothstep(.17,.09,abs(q.y-edge))*smoothstep(1.02,.9,abs(q.x))*step(.02,uShut)*in1);}`).replace("#include <map_fragment>",`#include <map_fragment>
      if(uShut>.01){vec3 fur=vec3(.90,.145,.006);diffuseColor.rgb=lid(diffuseColor.rgb,vMapUv,EYE1,fur);diffuseColor.rgb=lid(diffuseColor.rgb,vMapUv,EYE2,fur);}`.replace("EYE1","vec2(.1953,.8073),vec2(.96,.28),vec2(.052,.0475)").replace("EYE2","vec2(.3685,.6250),vec2(.87,.49),vec2(.052,.0475)"))},[g,x]=c(n.pic.meow),[m,p]=c(n.pic.lamb),S=u({map:g},d),_=n.pic.page.map(c),v=u({map:m}),E=u({vertexColors:!0}),R=om(n.meow,l),T=om(n.lamb,l),A=1.02,y=new Fl(n.meow,R,S,A),M=new Yu(y,E);i.add(y.root,M.mesh);let P=new de(fy(),new Ye({vertexColors:!0}));P.castShadow=!0,P.position.set(0,0,-.19),y.B.Spine2.add(P);let U=new hn([[-3.9,-.95],[-4.6,-1.75],[-5.9,-1.95],[-7.3,-1.85],[-8.3,-1.05],[-7.9,-.15],[-6.5,.12],[-4.9,-.05]].map(([lt,It])=>Ct(lt,0,It)),!0);U.arcLengthDivisions=300;let X=U.getLength(),et=[1.35,2.15,2.85,3.75].map((lt,It)=>{let Ut=new Fl(n.lamb,T,v,.46+It%2*.05);return i.add(Ut.root),{r:Ut,gap:lt,side:[-.16,.2,-.05,.14][It],ph:It*.37,hop:0}}),F=Ct(0,0,0),B=Ct(0,0,0),$=0,K=(lt,It,Ut,wt)=>{let oe=(It/X%1+1)%1;U.getPointAt(oe,F),U.getTangentAt(oe,B),F.x+=B.z*Ut,F.z-=B.x*Ut,F.y=be(F.x,F.z)+wt;let k=be(F.x+B.x*.3,F.z+B.z*.3),Ot=be(F.x-B.x*.3,F.z-B.z*.3);lt.position.copy(F),lt.rotation.set(0,Math.atan2(B.x,B.z),0),lt.rotateX(-Math.atan2(k-Ot,.6)*.75)},dt=new Ye({vertexColors:!0}),L=new de(Ae(Array.from({length:8},(lt,It)=>O(new un(.27,.088,10,6,Ss/8+.01),It%2?"#fff7ea":"#f0483a",[0,0,0],[Math.PI/2,0,It*Ss/8],void 0,.1))),dt);L.castShadow=!0,i.add(L),L.visible=!1;let q=1.34,ot=-8.72,Q=.3,J=(()=>{let lt=[],It=[],Ut=[],wt=["#c9473f","#f3e3cb","#3f6fb0","#e9b04c","#6fae9c","#8d56a8"].map(Mt=>new ce(Mt)),oe=7,k=5,Ot=.185,zt=5;for(let Mt=0;Mt<oe;Mt++)for(let Qt=0;Qt<k;Qt++){let fe=wt[(Mt*2+Qt*3+Mt*Qt%2)%6],Ne=lt.length/3;for(let Se=0;Se<=zt;Se++)for(let nn=0;nn<=zt;nn++){let Rn=(Mt+Se/zt-oe/2)*Ot,Bi=(Qt+nn/zt-k/2)*Ot,tt=q+Rn*ts(Q)+Bi*ve(Q),rt=ot-Rn*ve(Q)+Bi*ts(Q),yt=Math.pow(ve(Math.PI*Se/zt)*ve(Math.PI*nn/zt),.5),Et=Mt===0&&Se===0||Mt===oe-1&&Se===zt||Qt===0&&nn===0||Qt===k-1&&nn===zt;lt.push(tt,be(tt,rt)+(Et?.005:.03+.05*yt),rt);let gt=.55+.45*yt;if(It.push(fe.r*gt,fe.g*gt,fe.b*gt),Se<zt&&nn<zt){let mt=Ne+Se*(zt+1)+nn;Ut.push(mt,mt+1,mt+zt+2,mt,mt+zt+2,mt+zt+1)}}}let qt=new Me;qt.setAttribute("position",new he(lt,3)),qt.setAttribute("color",new he(It,3)),qt.setIndex(Ut),qt.computeVertexNormals();let Ht=new de(qt,u({vertexColors:!0}));return Ht.receiveShadow=!0,i.add(Ht),Ht})(),nt="",z=0,st=9,xt=2,Ft=0,Y=9,at=0,_t=0,C=Ct(0,0,0),V=new pn,Z={x:0,y:0,on:0},ht=(lt,It,Ut,wt)=>{y.root.position.set(lt,It+ve(Math.PI*Math.max(0,z))*.55,Ut),y.root.rotation.set(0,wt,0,"YXZ")},pt=lt=>z>0?Jr(lt,ve(Math.PI*z)>.5?Ll(Tt):lm,Math.min(1,ve(Math.PI*z)*2)):lt,Tt=0,bt=(lt,It)=>{let Ut=lt.Head||Dl;return{...lt,Head:[Ut[0]-_t*.32*It,Ut[1]+at*.6*It,Ut[2]]}},ut={dash(lt,It){$+=2.35*It;let wt=ve(Math.PI*Math.max(0,z))*.75;return K(y.root,$,0,wt),y.pose(Jr(cy($/1.42,1),lm,ve(Math.PI*Math.max(0,z))),It,26),1.2},surf(lt,It){let Ut=xe(r.k),wt=r.at.x,oe=r.at.z+Jt(.46,.1,Ut),k=t.swell(wt,oe),Ot=(ve(lt*1.9)*.03+k*.95)*(1-Ut);ht(wt,Jt(-.35,r.high+.02,Ut)+Ot,oe,.24+ve(lt*.5)*.25);{let Ht=(t.swell(wt+.22,oe)-t.swell(wt-.22,oe))/.44,Mt=(t.swell(wt,oe+.22)-t.swell(wt,oe-.22))/(2*.22);Lt+=(xe(Mt*.55,-.5,.5)*(1-Ut)-Lt)*Math.min(1,It*10),ne+=(xe(-Ht*.55,-.5,.5)*(1-Ut)-ne)*Math.min(1,It*10),y.root.rotation.x=Lt,y.root.rotation.z=ne}let zt=r.up?pe(.5,.95,Ut):0;return zt>.9&&(y.root.position.y+=Math.abs(ve(lt*6.5))*.16*pe(4.2,2.6,Dt)),y.pose(pt(bt(Jr(Jr(uy(lt),hm(jr(lt),lt),zt),Ll(lt),zt*pe(4.2,2.8,Dt)),1-zt*.5)),It,12),1},cannon(lt,It){return y.root.position.set(q+.52,be(q,ot)+.25,ot+.02),y.root.rotation.set(-.12,.42,1.36,"YXZ"),y.pose(ly(lt),It,8),Ft=Y<1.4?.35:1,.15},trains(lt,It){let Ut=t.cars[1].o;C.set(0,.7,-.1).applyMatrix4(Ut.matrixWorld),V.setFromRotationMatrix(Ut.matrixWorld,"YXZ");let wt=e.inTun(C);ht(C.x,C.y-(wt?.12:0),C.z,V.y+.95);let oe=pe(.1,.5,ve(lt*.7));return y.pose(pt(wt?{...qu(lt),Spine:[.7,0,0],Spine1:[.5,0,0],Head:[.2,0,0]}:bt(hm(qu(lt),lt,oe),.8)),It,10),.8},digger(lt,It){let Ut=lt%9,wt=pe(4.2,4.5,Ut)*(1-pe(6.6,7.1,Ut));s.at(s.PIT+1.02,s.ledge+.02+Math.abs(ve(lt*7))*.05*wt,9.45,C),ht(C.x,C.y-ve(Math.PI*Math.max(0,z))*.45,C.z,s.TH-1.05+wt*.55);let oe={...jr(lt),Hips:[.42,0,0,0,-.1,0],Spine:[.22,0,0],Head:[-.42+ve(lt*2)*.03,0,.05],LeftUpLeg:[-.85,0,.16],LeftLeg:[.95,0,0],RightUpLeg:[-.6,0,-.16],RightLeg:[.95,0,0],LeftArm:[-.75,0,-.95],RightArm:[-.75,0,.95],LeftForeArm:[0,-.7,0],RightForeArm:[0,.7,0]};return y.pose(pt(Jr(oe,Ll(lt),wt)),It,14),1+wt},books(lt,It){let Ut=qu(lt),wt=a.word;I+=((wt?wt[0]:0)-I)*Math.min(1,It*6),b+=((wt?wt[2]:-.3)-b)*Math.min(1,It*6);let oe=I*.5;return ht(3.92,be(3.92,3.62)+.02,3.62,-.98),y.pose(pt(bt({...Ut,Head:[.12+b*.3,-.18+oe,.06],Neck:[.1,0,0],LeftArm:[-.95,0,-.75],LeftForeArm:[0,-.35,0]},.35)),It,9),.7},stories(lt,It){let Ut=o.feet,wt=be(Ut.x,Ut.z);if(o.count===10&&o.full>0)return ht(Ut.x,wt+Math.abs(ve(lt*7))*.2,Ut.z,o.AZ+.15+ve(lt*3.5)*.3),y.pose(Ll(lt),It,14),1.6;let k=Math.max(0,o.quiet)%1.9,Ot=o.quiet>0?ve(Math.PI*xe((k-.9)/.5)):0;return k<W&&o.quiet>0&&(ft=!1),k>1.15&&!ft&&(ft=!0,o.drop(void 0,!1)),W=k,ht(Ut.x,wt,Ut.z,o.AZ+1.02),y.pose(pt(hy(lt,Ot)),It,16),.9}};ut.top=ut.about=ut.trains;let Lt=0,ne=0,I=0,b=0,W=0,ft=!1,Dt=9,vt={cannon:0},ee=()=>{for(let lt=0;lt<9;lt++){let It=lt/9*Ss;C.copy(y.root.position),C.y+=.3+lt%3*.22,e.emit(C,Ct(ts(It)*.7,.25+lt%3*.2,ve(It)*.7),.16+lt%3*.05,.55+lt%4*.08,.95)}};function Vt(lt,It,Ut){Tt=lt,h.value=.1+t.night.value*.42,z=Math.max(0,z-It*1.7),st+=It,Y+=It,Dt=r.up?Dt+It:0;let wt=ut[Ut]?Ut:"dash",oe=ut[wt]!==ut[nt];oe&&nt&&ee(),Ft=0,at+=((Z.on?Z.x:0)-at)*Math.min(1,It*5),_t+=((Z.on?Z.y:0)-_t)*Math.min(1,It*5),nt=wt,P.visible=nt==="dash",L.visible=nt==="surf",oe&&(M.on=!1,z=0);let k=ut[nt](lt,oe?0:It);oe&&(st=0,y.root.updateMatrixWorld(!0),ee());let Ot=st<.5?1+2.7*(st/.5-1)**3+1.7*(st/.5-1)**2:1;y.root.scale.setScalar(Math.max(.01,Ot)),M.mesh.visible=st>.12,y.root.updateMatrixWorld(!0),M.step(It,k,nt==="cannon"?1:0),L.visible&&(L.position.set(0,.4,0).applyMatrix4(y.root.matrixWorld),L.rotation.copy(y.root.rotation),L.rotation.x+=ve(lt*1.9+1)*.06,L.scale.setScalar(Math.max(.01,Ot))),xt-=It,xt<-.16&&(xt=1.6+Math.random()*3.4);let zt=Ft||(xt<0?1-Math.abs(xt+.08)/.08:0);f.value+=(zt-f.value)*Math.min(1,It*(Ft?7:40));for(let qt of et){qt.hop=Math.max(0,qt.hop-It*2),nt!=="dash"&&(qt.run=(qt.run||0)+2.1*It);let Ht=$+(qt.run||0)+qt.gap+ve(lt*.7+qt.ph*9)*.16,Mt=(Ht/.62+qt.ph)*Ss,Qt=Math.max(0,ve(Mt));K(qt.r.root,Ht,qt.side,Qt*.12+ve(Math.PI*qt.hop)*.8);let fe=ve(Mt),Ne=ve(Mt+2.3);qt.r.pose({Body:[-.16*ts(Mt),0,0],Neck:[.12*ts(Mt+.6),ve(lt*1.3+qt.ph*7)*.3,0],Head:[-.1+.1*ts(Mt),0,0],EarL:[0,0,.3+.35*ve(Mt+1)],EarR:[0,0,-.3-.35*ve(Mt+1)],Tail:[.4*ve(Mt*2),0,0],LegFL:[fe*.95,0,0],LegFR:[ve(Mt+.5)*.95,0,0],LegBL:[Ne*.95,0,0],LegBR:[ve(Mt+2.8)*.95,0,0]},It,40)}if(nt==="dash"&&et[0].run){$+=et[0].run;for(let qt of et)qt.run=0}}function se(){Y=0,nt!=="cannon"&&(z=1,nt==="dash"&&et.forEach(lt=>{lt.hop=1}))}a.pages(_.map(lt=>lt[0]));let $t=T.clone();$t.deleteAttribute("skinIndex"),$t.deleteAttribute("skinWeight");let Nt=new ei($t,v,t.sheep.length);return Nt.castShadow=Nt.receiveShadow=!0,Nt.frustumCulled=!1,Nt.instanceMatrix=t.herd.instanceMatrix,i.add(Nt),t.herd.visible=!1,{cat:y,tick:Vt,shut:f,poke:se,look:Z,ready:Promise.all([x,p,..._.map(lt=>lt[1])].map(lt=>lt.decode().catch(()=>0))),get act(){return nt}}}var ha=Math.PI*2,{th:Es,y:Ul,a:Bl,b:Ku,p:dm}=Ti,Zu=8.1,Ol=[[-3.75,-.72,9.9,1.35],[1.75,-.66,9.7,1.3],[4.2,-2.42,9.75,1.2],[-1.85,-2.4,9.8,1.35],[.95,-3.82,9.4,1.1]],zl=[-2.35,.3,10.6],$n=[{y:-1.62,l:-4.35,r:-.5},{y:-1.62,l:1.15,r:4.5},{y:-3.05,l:-4.7,r:.72},{y:-3.05,l:1.5,r:4.75}],Nl=-4.34,Qr=1.11,dy=[1.75,.98,.4],py=[.3,.47,.66],my=[1.2,1.04,.58];function $u(i,t=1){let e=i.attributes.position,n=i.attributes.normal,s=i.attributes.color;for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),l=e.getZ(r),c=n.getX(r),h=n.getY(r),u=n.getZ(r),f=[0,0,0],d=(.62+.34*h+.2*u)*(.72+.4*pe(-4.6,.2,a));for(let g=0;g<3;g++)f[g]=py[g]*d;for(let[g,x,m,p]of Ol){let S=g-o,_=x-a,v=m-l,E=S*S+_*_+v*v,R=Math.sqrt(E)||1,T=p*xe(.3+.7*(S*c+_*h+v*u)/R)/(.55+E*1.05);for(let A=0;A<3;A++)f[A]+=dy[A]*T}{let g=Math.exp(-((o-zl[0]-(zl[1]-a)*.34)**2)*1.1)*xe(.35+.65*h)*pe(-4.6,-.4,a)*.95;for(let x=0;x<3;x++)f[x]+=my[x]*g}s.setXYZ(r,s.getX(r)*f[0]*t,s.getY(r)*f[1]*t,s.getZ(r)*f[2]*t)}return i}var ua=(i,t=1)=>{let e=Math.cos(i),n=Math.sin(i),s=t*(1+(Pe(e*2.4+5,n*2.4+8)-.5)*.13+(Pe(e*7+1,n*7+2)-.5)*.05);return[Math.sign(e)*Math.abs(e)**(2/dm)*Bl*s,Ul+Math.sign(n)*Math.abs(n)**(2/dm)*Ku*s]},fa=(i,t)=>{let e=em(Es+Math.atan2(i,12),t);return Math.sqrt(Math.max(1,e*e-i*i))};async function pm(i,t,e,n){let s=new ze;s.rotation.y=Es,i.add(s);let r=new Sn({vertexColors:!0}),o=(L,q=r)=>{let ot=new de(L,q);return s.add(ot),ot},a=96,l=15,c=[],h=[],u=[];for(let L=0;L<=l;L++){let q=L/l,ot=1-(1-Math.min(1,q/.62))**2.4,Q=q<.62?1.05-.2*q/.62:.85*(1-(q-.62)/.38);for(let J=0;J<=a;J++){let nt=J/a*ha,[z,st]=ua(nt),xt=z*Q,Ft=Ul+(st-Ul)*Q,Y=fa(xt,Ft)-.1;c.push(xt,Ft,Jt(Y,Zu+(Pe(xt*1.3+3,Ft*1.3)-.5)*.5,ot))}}for(let L=0;L<l;L++)for(let q=0;q<a;q++){let ot=L*(a+1)+q,Q=ot+a+1;h.push(ot,Q,Q+1,ot,Q+1,ot+1)}let f=new Me;f.setAttribute("position",new he(c,3)),f.setIndex(h),f.computeVertexNormals(),f.setAttribute("color",new he(new Float32Array(c.length).fill(1),3)),$u(f),o(f,new Be({side:2,vertexColors:!0,uniforms:{uT:t.time},vertexShader:"varying vec3 q,c;void main(){q=position;c=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 q,c;uniform float uT;${t.NOISE}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
void main(){float y=q.y,x=q.x,far=1.-smoothstep(${(Zu+.3).toFixed(2)},${(Zu+1.5).toFixed(2)},q.z);
vec3 deep=mix(vec3(.006,.03,.075),vec3(.02,.105,.17),smoothstep(-4.8,-.2,y+fb(vec2(x*.4,y*.5))*1.4));deep+=vec3(.045,.12,.115)*exp(-pow((x+1.2)*.3,2.)-pow((y+1.3)*.55,2.))*(.6+.8*fb(vec2(x*.9,y*1.1+3.)));
float h1=-2.7+1.5*fb(vec2(x*.55+3.,1.)),h2=-3.75+1.5*fb(vec2(x*.8+9.,4.)),l=fb(vec2(x*3.,y*3.));
deep=mix(deep,vec3(.012,.066,.1)+l*.022,smoothstep(.06,-.06,y-h1+l*.3));deep=mix(deep,vec3(.007,.038,.066)+l*.018,smoothstep(.05,-.05,y-h2+l*.35));
float s1=vn(q.xy*vec2(2.1,2.6)+q.z),s2=vn(vec2(x*4.3+q.z*3.,y*4.9)),st=smoothstep(.6,.7,vn(vec2(x*2.3+q.z*1.7,y*2.9+4.)));
vec3 soil=mix(vec3(.16,.075,.04),vec3(.34,.17,.085),s1*.6+s2*.5);soil=mix(soil,vec3(.24,.25,.33)*(.7+.6*s2),st*.75);
vec3 k=mix(soil*c*1.5,deep*(.8+c*.7)+c*c*vec3(.035,.03,.016),far);gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),await e();let d=[],g=[],x=[],m=[];for(let L=0;L<90;L++){let q=L/90*ha,[ot,Q]=ua(q);x.push(Ct(ot,Q,fa(ot,Q)-.02)),m.push(.2+(Pe(L*.8,3)-.5)*.16)}{let L=new hn(x,!0),q=200,ot=9,Q=[],J=[],nt=Ct(0,0,0),z=Ct(0,0,0),st=Ct(0,0,0),xt=Ct(0,0,0);for(let Y=0;Y<=q;Y++){L.getPointAt(Y/q,nt),L.getTangentAt(Y/q,st),z.set(nt.x/Bl/Bl,(nt.y-Ul)/Ku/Ku,0).normalize(),z.addScaledVector(st,-z.dot(st)).normalize(),xt.crossVectors(st,z);let at=m[Math.floor(Y/q*90)%90];for(let _t=0;_t<=ot;_t++){let C=_t/ot*ha,V=Y%q,Z=at*(.8+Pe(V*.45+_t*.9,_t*1.7)*.5);Q.push(nt.x+(z.x*Math.cos(C)+xt.x*Math.sin(C))*Z,nt.y+(z.y*Math.cos(C)+xt.y*Math.sin(C))*Z,nt.z+(z.z*Math.cos(C)+xt.z*Math.sin(C))*Z)}}for(let Y=0;Y<q;Y++)for(let at=0;at<ot;at++){let _t=Y*(ot+1)+at,C=_t+ot+1;J.push(_t,C,C+1,_t,C+1,_t+1)}let Ft=new Me;Ft.setAttribute("position",new he(Q,3)),Ft.setIndex(J),Ft.computeVertexNormals(),g.push(O(Ft,"#7a4a2e",void 0,void 0,void 0,.15))}let p=["#8d93ab","#777d98","#a3a6b8"],S=(L,q)=>{let ot=Ce(L,1),Q=ot.attributes.position;for(let J=0;J<Q.count;J++){let nt=.82+Pe(Q.getX(J)/L*1.7+q,Q.getY(J)/L*1.7+Q.getZ(J)/L+q)*.42;Q.setXYZ(J,Q.getX(J)*nt,Q.getY(J)*nt*.82,Q.getZ(J)*nt)}return ot.computeVertexNormals(),ot};for(let L=0;L<64;L++){let q=Pe(L*.37,1),ot=L/64*ha+(Pe(L*1.9,4)-.5)*.16;if(q<.42)continue;let[Q,J]=ua(ot,1+(Pe(L*2.3,5)-.5)*.09),nt=.07+Pe(L*3.1,9)**2*.3;g.push(O(S(nt,L),["#9a7257","#a39a94","#7f5c44","#b5a294"][L%4],[Q,J,fa(Q,J)+.04],[L,L*2,0],void 0,.15))}for(let L=0;L<40;L++){let q=-Math.PI/2+(L/39-.5)*2.5,ot=Pe(L*1.7,12),[Q,J]=ua(q,.985),nt=Math.abs(Q-.1)<3.3;for(let z=0;z<(nt?1:2);z++)d.push(O(S(.27+ot*.13,L+z*50),z?"#6b3f27":["#7a4a2e","#5e3722"][L%2],[Q*(1-z*.05),J+(nt?-.08:.02)+z*.1,fa(Q,J)-.3-z*.5],[L,L*1.3,0],[1.2,.7,1.1],.25))}let _=(L,q,ot,Q,J,nt,z=.2)=>{let Ft=new hn([Ct(0,0,0),Ct(z*.3,-Q*.3,.04),Ct(-z*.25,-Q*.62,.02),Ct(z*.5,-Q,0)]),Y=new Si(Ft,12,J,5),at=Y.attributes.position,_t=Ct(0,0,0);for(let C=0;C<=12;C++){Ft.getPointAt(C/12,_t);let V=1-.82*C/12;for(let Z=0;Z<=5;Z++){let ht=C*6+Z;at.setXYZ(ht,_t.x+(at.getX(ht)-_t.x)*V,_t.y+(at.getY(ht)-_t.y)*V,_t.z+(at.getZ(ht)-_t.z)*V)}}return O(Y,nt,[L,q,ot],void 0,void 0,.3)};for(let L=0;L<15;L++){let q=-4.6+L*.66+Pe(L,2)*.3,ot=.5+Pe(L,7)*.9,Q=ua(Math.PI/2+-q/Bl*1.1)[1];(L%2?g:d).push(_(q,Q+.02,fa(q,Q)+.05-(L%2?0:.5+Pe(L,4)*2),ot,.035,L%3?"#a8653a":"#7f4a2b",(Pe(L,3)-.5)*.5))}let v=(()=>{let L=new Me;return L.setAttribute("position",new he([-.045,.02,0,.045,.02,0,.085,-.07,.05,-.085,-.07,.05,.06,-.16,.075,-.06,-.16,.075,0,-.235,.07],3)),L.setIndex([0,3,1,1,3,2,3,5,2,2,5,4,5,6,4]),L.computeVertexNormals(),L})(),E=L=>{let q=[];for(let ot=0;ot<4;ot++)q.push(O(Fn(.022,L*(.7+.3*(ot%2)),4),ot%2?"#9ccf4a":"#5f9e35",[(ot-1.5)*.05,L*.35,0],[0,0,(1.5-ot)*.32],void 0,.5));return Ae(q)},R=(L,q,ot,Q,J,nt)=>{let z=q-L,st=(L+q)/2;d.push(O(jt(z,.4,J,.12),"#6b3d25",[st,ot-.24,Q],void 0,void 0,.35),O(jt(z+.05,.1,J+.06,.05),"#7fb63c",[st,ot-.03,Q],void 0,void 0,.3),O(jt(z-.1,.03,J-.1,.01),"#a6d552",[st,ot+.02,Q],void 0,void 0,0));for(let xt=0;xt<2;xt++)for(let Ft=0;Ft<z/.125;Ft++){let Y=Pe(Ft*1.7,nt+xt*9),at=Pe(Ft*2.3,nt+4+xt),_t=L+.06+Ft*.125+(Y-.5)*.1;at<.2||d.push(O(v,xt?Y>.5?"#9ed04c":"#7fb63c":"#4f8a30",[_t,ot-.02-xt*.01,Q+J/2+.01+xt*.03],[(Y-.5)*.4,(at-.5)*1.2,(Y-.5)*1.1],[.62+Y*.5,(xt?.4:.75)+at*.75,1],.4))}for(let xt=0;xt<z/.34;xt++){let Ft=L+.2+xt*.34,Y=Pe(xt*3.1,nt);d.push(O(S(.07+Y*.1,xt+nt),p[xt%3],[Ft,ot-.27-xt%2*.07,Q+J/2-.01],[xt,xt,0],[1.15,1,.6],.1)),xt%2&&d.push(_(Ft+.1,ot-.42,Q+J/2-.1-Y*.5,.2+Y*.34,.022,"#8a5230",(Y-.5)*.3)),Y>.56&&d.push(E(.24+Y*.1).translate(Ft,ot+.03,Q+J*(.32-Y*.5))),Y<.36&&d.push(O(Ce(.045,1),"#fff6da",[Ft,ot+.12,Q+J*.36],void 0,[1,.6,1],0),O(Ce(.022,1),"#ffcb3f",[Ft,ot+.15,Q+J*.36],void 0,void 0,0))}};$n.forEach((L,q)=>R(L.l,L.r,L.y,9.25,1.4,q*7+3)),R(-3.35,3.45,Nl,8.62,1.2,41),d.push(O(jt(.82,.2,1.3,.06),"#53301e",[Qr,$n[2].y-.42,9.25],void 0,void 0,.2)),await e();let T=(L,q,ot,Q)=>{let J=ot-q+.22;for(let nt of[-.13,.13])d.push(O(jt(.045,J,.045,.015),"#e0b56b",[L+nt,q+J/2,Q],void 0,void 0,.15));for(let nt=0;nt<J/.16-.5;nt++)d.push(O(jt(.26,.035,.035,.01),"#c9934a",[L,q+.1+nt*.16,Q+.01],void 0,void 0,0))};T(-3,$n[2].y,$n[0].y,10.02),T(3.35,$n[3].y,$n[1].y,10.02),T(-.62,Nl,$n[2].y,9.32),T(-2.35,$n[0].y,.62,9.9);{let q=Nl,ot=8.3;for(let Q=0;Q<9;Q++){let J=Math.PI*(1-Q/8),nt=.52;d.push(O(S(.17,Q+60),p[Q%3],[2.2+Math.cos(J)*nt,q+.62+Math.sin(J)*nt*.95,ot+.05],[Q,0,0],[1,1.15,.8],.1))}for(let Q of[-1,1])for(let J=0;J<3;J++)d.push(O(S(.17,J*3+Q+80),p[(J+1)%3],[2.2+Q*.52,q+.1+J*.22,ot+.05],[J,Q,0],[1,1,.8],.1));for(let Q=0;Q<5;Q++)d.push(O(jt(.17,1.02-Math.abs(Q-2)*.06,.06,.02),Q%2?"#b9763a":"#a5652e",[2.2-.34+Q*.17,q+.5-Math.abs(Q-2)*.03,ot+.02],void 0,void 0,.2));for(let Q of[.24,.78])d.push(O(jt(.84,.06,.03,.01),"#5b6478",[2.2,q+Q,ot+.06],void 0,void 0,0));d.push(O(new un(.065,.016,6,14),"#cfd6e6",[2.2+.22,q+.5,ot+.09],void 0,void 0,0))}let A=(L,q,ot,Q,J,nt)=>{let z=[[0,-1.42],[.022,-1.1],[.05,-.86],[.12,-.68],[.29,-.5],[.43,-.27],[.475,-.04],[.42,.16],[.28,.3],[.13,.36],[0,.37]].map(([at,_t])=>new Gt(at,_t)),st=O(new qs(new hn(z.map(at=>Ct(at.x,at.y,0))).getPoints(26).map(at=>new Gt(Math.max(0,at.x),at.y)),26),J,void 0,void 0,void 0,0),xt=st.attributes.color,Ft=st.attributes.position,Y=new ce(nt);for(let at=0;at<Ft.count;at++){let _t=pe(-.35,.05,Ft.getY(at)+Math.sin(Math.atan2(Ft.getX(at),Ft.getZ(at))*5)*.04);xt.setXYZ(at,Jt(Y.r,xt.getX(at),_t),Jt(Y.g,xt.getY(at),_t),Jt(Y.b,xt.getZ(at),_t))}st.scale(Q,Q,Q).translate(L,q,ot);for(let at=0;at<xt.count;at++){let _t=.5+.5*Math.max(0,st.attributes.normal.getZ(at))+.22*st.attributes.normal.getX(at),C=1+.1*Math.sin(Ft.getY(at)*22);xt.setXYZ(at,xt.getX(at)*2.1*_t*C,xt.getY(at)*1.75*_t*C,xt.getZ(at)*1.35*_t*C)}d.push(st);for(let at=0;at<6;at++){let _t=at/6*ha,C=Ce(.22,1);C.scale(1.25,.16,.6),C.translate(.3,0,0),d.push(O(C,at%2?"#7fc046":"#5a9f3a",[L,q+.5*Q,ot+.12],[0,_t,-.42],[Q*1.25,Q,Q*1.25],.3))}};A(-.75,-.3,10.2,.84,"#a03f97","#d98fbe"),A(.85,-.12,10.9,.98,"#f2dba0","#ffeec2"),A(3.1,-.3,10.3,.8,"#a03f97","#d98fbe"),A(-4.15,-.35,10.6,.56,"#f2dba0","#ffeec2");for(let[L,q,ot]of Ol)d.push(O(jt(.022,.44,.022,.01),"#4a3426",[L,q+.36,ot],void 0,void 0,0),O(Fn(.12,.08,6),"#5b4632",[L,q+.14,ot],void 0,void 0,0),O(jt(.17,.03,.17,.01),"#5b4632",[L,q-.13,ot],void 0,void 0,0));o($u(Ae(d)));{let L=o(Ae(g),new Ye({vertexColors:!0}));L.receiveShadow=!0}await e();let y=[];for(let[L,q,ot]of Ol)y.push(O(jt(.13,.2,.13,.03),"#ffd37a",[L,q,ot],void 0,void 0,0));o(Ae(y),new Sn({vertexColors:!0,toneMapped:!1}));let M=[[-1.35,$n[0].y+.42],[4,$n[1].y+.42],[-3.95,$n[2].y+.42]].map(([L,q])=>{let ot=o($u(Ae([O(_e(.2,.2,.045,22),"#ffc83d",void 0,[Math.PI/2,0,0],void 0,0),O(new un(.2,.03,7,24),"#ffe08a",void 0,void 0,void 0,0),O(jt(.13,.13,.07,.02),"#fff1c0",void 0,[0,0,.785],void 0,0)]).translate(L,q,9.5),1.5).translate(-L,-q,-9.5));return ot.position.set(L,q,9.5),ot}),P=Ae([O(Ce(.27,2),"#75708a",[0,.33,0],void 0,[.95,1.12,.9],.25),O(Ce(.2,2),"#a9a3b8",[0,.28,.1],void 0,[.85,1,.85],.2),O(Ce(.19,2),"#75708a",[0,.62,.04],void 0,[1,.95,1.05],.1),O(Ce(.085,1),"#a9a3b8",[0,.57,.2],void 0,[1.1,.8,1.2],0),O(Ce(.05,1),"#ff9db0",[0,.6,.3],void 0,void 0,0),...[-1,1].flatMap(L=>[O(Ce(.03,1),"#241c2c",[L*.075,.66,.2],void 0,void 0,0),O(Ce(.068,1),"#ffa9b8",[L*.27,.33,.12],void 0,[1,.8,1.1],.1),O(Ce(.085,1),"#ffa9b8",[L*.12,.045,.08],void 0,[1,.6,1.5],.1)]),O(Ce(.205,2),"#ffd12e",[0,.7,.02],void 0,[1.02,.72,1.02],.25),O(_e(.25,.25,.03,18),"#f0b41c",[0,.68,.05],void 0,[1,1,1.1],0),O(_e(.055,.065,.05,10),"#fff7d0",[0,.77,.2],[1.35,0,0],void 0,0),O(S(.24,7),"#9b8f86",[0,.42,-.29],void 0,[1,1.25,.9],.3),O(_e(.05,.07,.07,8),"#7c7068",[0,.69,-.24],[-.4,0,0],void 0,0)]),U=new Ye({vertexColors:!0}),X=[0,1,2].map(()=>{let L=new de(P,r);return s.add(L),L});{let L=P.attributes.color,q=P.attributes.normal;for(let ot=0;ot<L.count;ot++){let Q=.72+.34*q.getY(ot)+.3*q.getZ(ot);L.setXYZ(ot,L.getX(ot)*Q*1.02,L.getY(ot)*Q,L.getZ(ot)*Q*.96)}}U.dispose();let et=new Be({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uT:t.time},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uT;${t.NOISE}void main(){float e=smoothstep(0.,.35,v.x)*smoothstep(1.,.65,v.x),n=.6+.5*vn(vec2(v.x*5.+uT*.12,v.y*1.5));gl_FragColor=vec4(vec3(1.,.88,.52)*e*n*v.y*v.y*.42,1.);}`});for(let[L,q,ot,Q]of[[zl[0],1.15,4.4,9.9],[zl[0]+.5,.5,3.6,10.2],[2,.7,3.4,10.4]]){let J=new En(q,ot);J.translate(0,-ot/2,0);let nt=J.attributes.position;for(let st=0;st<nt.count;st++)nt.setX(st,nt.getX(st)*(1-nt.getY(st)/ot*.5)-nt.getY(st)*.34);let z=o(J,et);z.position.set(L,.28,Q),z.renderOrder=6}let F=Ol.map(([L,q,ot])=>[L,q,ot+.1,new ce("#ffb44a"),2.6,L,0]);for(let L=0;L<26;L++)F.push([-4.4+Pe(L,1)*8.8,-4.1+Pe(L,2)*3.8,9+Pe(L,3)*1.6,new ce(L%3?"#9fe8d8":"#ffe08a"),.16+Pe(L,4)*.16,L*2.7,.55]);n(F,s,{value:1});let B=(L,q,ot,Q,J,nt=0,z=1)=>{L.position.set(q,ot+J,9.35),L.rotation.set(0,Q,nt,"YXZ"),L.scale.set(z,z,z)},$=0;function K(L,q){if(s.visible=Math.cos(Math.atan2(q.x,q.z)-Es)>-.5,!s.visible)return 0;let ot=(z,st,xt,Ft,Y,at)=>{let _t=(Ft-xt)*2,C=((L*Y+at)%_t+_t)%_t,V=C<_t/2,Z=V?xt+C:Ft-(C-_t/2),ht=Math.abs(Math.sin(L*Y*9+at))*.045;B(z,Z,st+.02,V?1.25:-1.25,ht,Math.sin(L*Y*9+at)*.07)};ot(X[1],$n[1].y,1.6,4.1,.5,1),ot(X[2],Nl,-2.9,-1.1,.42,3),X[2].position.z=8.75;let Q=L%9,J=-2.4,nt=$n[2].y+.02;if($=0,Q<4){let z=Q/4;B(X[0],Jt(J,Qr,z),nt,1.25,Math.abs(Math.sin(L*8))*.05,Math.sin(L*8)*.08)}else if(Q<4.35){let z=(Q-4)/.35;B(X[0],Qr,nt-.36*z*z,Jt(1.25,.2,z),0),$=z}else if(Q<7.6){let z=Q-4.35,st=Math.exp(-z*.5);B(X[0],Qr+Math.sin(L*17)*.025*st,nt-.36+Math.abs(Math.sin(L*6))*.04,.2+Math.sin(L*5)*.3,0,Math.sin(L*17)*.09*st),$=1}else{let z=pe(7.6,9,Q),st=Math.sin(Math.PI*xe(z*1.6))*.5;B(X[0],Jt(Qr,J,pe(.2,1,z)),nt-.36*(1-xe(z*3))+st,Jt(.2,-1.25,xe(z*3)),0,0)}return Q}return{hold:s,tick:K,at:(L,q,ot,Q)=>Q.set(L*Math.cos(Es)+ot*Math.sin(Es),q,-L*Math.sin(Es)+ot*Math.cos(Es)),TH:Es,PIT:Qr,ledge:$n[3].y,get fell(){return $}}}var to=Math.PI*2,mm=i=>{let e=i-1;return i<=0?0:i>=1?1:1+(1.9+1)*e*e*e+1.9*e*e};function gm(i,t,e){let{a:n,r:s}=t.loop,r=Ct(s*Math.sin(n),0,s*Math.cos(n)),o=1.36,a=.84,l=new Ye({vertexColors:!0}),c=new ze;c.position.copy(r),c.rotation.y=n,i.add(c);let h=[],u=Ce(1,5),f=u.attributes.position,d=(F,B)=>{let $=(F/o)**2+(B/a)**2;return .5*Math.sqrt(Math.max(0,1-$))*(.86+.28*Pe(F*2.1+4,B*2.1+7))};for(let F=0;F<f.count;F++){let B=f.getX(F)*o,$=f.getZ(F)*a,K=f.getY(F);f.setXYZ(F,B,K>0?d(B,$):K*.5,$)}u.computeVertexNormals();{let F=O(u,"#f8dc9c",void 0,void 0,void 0,0),B=F.attributes.color,$=F.attributes.position,K=new ce("#c99a5c"),dt=new ce("#fbe3ab"),L=new ce;for(let q=0;q<B.count;q++)L.copy(K).lerp(dt,pe(.03,.2,$.getY(q)+(Pe($.getX(q)*6,$.getZ(q)*6)-.5)*.06)),B.setXYZ(q,L.r,L.g,L.b);h.push(F)}h.push(t.palmG().scale(.92,.92,.92).rotateY(2.5).translate(-.72,d(-.72,-.08)-.05,-.08));{let $=d(.74,-.12);h.push(O(_e(.018,.018,.86,6),"#fff",[.74,$+.4,-.12],[0,0,.1]));for(let K=0;K<10;K++)h.push(O(new On(.02,.42,.2,1,1,!0,K*to/10,to/10),K%2?"#ff9a2e":"#fff7ea",[.74-.04,$+.84,-.12],[0,0,.1],void 0,.1))}["#fff7ea","#ff8a2c"].forEach((F,B)=>{let $=Ce(.36,2);$.scale(.27,1,.07),h.push(O($,F,[1.02+B*.16,d(1.02,.1)+.27,.12-B*.07],[-.12,0,-.1-B*.08],void 0,.1))}),h.push(O(Ce(.1,2),"#ff6b57",[-.3,d(-.3,.5)+.08,.5],void 0,void 0,.15));let g=new de(Ae(h),l);g.castShadow=g.receiveShadow=!0,c.add(g);let x=120,m=[],p=[],S=[],_=Ct(0,0,0),v=Ct(0,0,0);for(let F=0;F<=x;F++){let B=F/x*to+t.loop.start;t.loop.path(B,_),t.loop.path(B+.01,v),v.sub(_).normalize();for(let $ of[-1,1])m.push(_.x-v.z*.15*$,.15,_.z+v.x*.15*$),p.push(F/x,$*.5+.5);if(F<x){let $=F*2;S.push($,$+1,$+3,$,$+3,$+2)}}let E=new Me;E.setAttribute("position",new he(m,3)),E.setAttribute("uv",new he(p,2)),E.setIndex(S);let R={value:0},T={value:1},A=new de(E,new Be({transparent:!0,depthWrite:!1,side:2,uniforms:{uP:R,uA:T,uT:t.time,uL:t.lum},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float uP,uA,uT,uL;${t.NOISE}void main(){if(v.x>uP)discard;float e=1.-abs(v.y-.5)*2.,n=vn(vec2(v.x*150.-uT*1.5,v.y*3.)),head=smoothstep(uP-.05,uP,v.x);float a=smoothstep(.0,.55,e+(n-.5)*.35);gl_FragColor=vec4(mix(vec3(1.,.72,.2),vec3(1.,.96,.8),smoothstep(.45,.95,e+head*.4))*mix(.55,1.,uL),a*uA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));A.frustumCulled=!1,A.renderOrder=3,i.add(A);let y=0,M=0,P=0,U=!1,X=Ct(0,0,0);function et(F,B){let $=t.loop,K=($.f-$.start)/to,dt=Math.floor(K),L=K-dt,q=(dt%3+3)%3,ot=q===0||q===2&&L>.9||t.sea.value<.5?0:1;if(U=ot>0,M+=((ot-y)*(ot?46:30)-M*(ot?7.5:10))*B,y+=M*B,c.position.y=Jt(-1.02,.02,y),c.visible=y>.02,g.scale.set(Jt(.8,1,y),Jt(.7,1,y),Jt(.8,1,y)),R.value=q===0?L:1,T.value=(q===0?1:q===1?xe(1-L*9):0)*t.sea.value,A.visible=T.value>.01,t.isle.value.set(r.x,r.z,xe(y),0),ot!==P){P=ot;for(let Q=0;Q<26;Q++){let J=Q/26*to,nt=Math.cos(J)*o*.95,z=Math.sin(J)*a*.95;X.set(r.x+nt*Math.cos(n)+z*Math.sin(n),.1,r.z-nt*Math.sin(n)+z*Math.cos(n)),e.emit(X,Ct(Math.cos(J)*.7,1.1+Math.random()*.9,Math.sin(J)*.7),.07+Math.random()*.1,.7+Math.random()*.4,1)}}}return{at:r,tick:et,get k(){return y},get up(){return U},high:d(0,.12)}}function xm(i,t){let e={value:0},n=J=>{let nt=new Ye(J);return nt.onBeforeCompile=z=>{z.uniforms.uOwn=e,z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
uniform float uOwn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.9,.72)*uOwn;`)},nt},s=n({vertexColors:!0}),r=J=>.6*(1-J)*(1-J)*J+1.5*(1-J)*J*J+.84*J*J*J,o=J=>.72*(1-J)*(1-J)*J+.6*(1-J)*J*J+.08*J*J*J,a=J=>{let nt=new Yn;return nt.moveTo(0,0),nt.bezierCurveTo(.2,.24,.5,.2,.84,.08),nt.lineTo(.84,.02),nt.lineTo(0,-.04),O(new ii(nt,{depth:1.05,bevelEnabled:!1,curveSegments:14}),"#fff8ea",[0,.06,-.525],void 0,[J,1,1],.14)},l=a(1);l.rotateY(Math.PI);let c=new de(Ae([a(1),l,O(jt(1.84,.06,1.2,.02),"#d2452f",[0,.03,0])]),s);c.castShadow=c.receiveShadow=!0;let h=(J,nt,z,st,xt,Ft)=>{let Y=[],at=[],_t=[];for(let Z=0;Z<=12;Z++){let ht=Z/12,pt=Jt(J,nt,ht);for(let Tt of[0,1])Y.push(xt*r(pt),o(pt)+.068,Jt(st,z,Tt)),at.push(Ft||xt<0?1-ht:ht,Tt);if(Z<12){let Tt=Z*2;_t.push(Tt,Tt+2,Tt+3,Tt,Tt+3,Tt+1)}}let V=new Me;return V.setAttribute("position",new he(Y,3)),V.setAttribute("uv",new he(at,2)),V.setIndex(_t),V.computeVertexNormals(),V},u=5,f=()=>(u=u*16807%2147483647)/2147483647,d=(J,nt,z,st)=>{let xt=[],Ft=[],Y=[],at=z,_t=[];for(let V of J){let Z=.13,ht=.8+f()*.12;for(;Z<ht;){let pt=.07+f()*.13,Tt=Math.min(.93,Z+pt),bt=xt.length/3;for(let Lt of[Z,(Z+Tt)/2,Tt])for(let ne of[-.027,.027])xt.push(nt*r(Lt),o(Lt)+.071,V+ne),Ft.push(at);let ut=nt>0;for(let Lt of[0,2])ut?Y.push(bt+Lt,bt+Lt+1,bt+Lt+3,bt+Lt,bt+Lt+3,bt+Lt+2):Y.push(bt+Lt,bt+Lt+3,bt+Lt+1,bt+Lt,bt+Lt+2,bt+Lt+3);_t.push([nt*r((Z+Tt)/2),o((Z+Tt)/2),V]),Z=Tt+.035,at++}}let C=new Me;return C.setAttribute("position",new he(xt,3)),C.setAttribute("aW",new he(Ft,1)),C.setIndex(Y),{g:C,n:at-z,at:_t}},g={value:-1},x=new Be({side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uW:g,uL:t.lum},vertexShader:"attribute float aW;uniform float uW;varying float k,r;void main(){k=1.-smoothstep(.0,.9,abs(aW-uW));r=step(aW,uW)*step(0.,uW);gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,.012*k,0.),1.);}",fragmentShader:`varying float k,r;uniform float uL;void main(){vec3 c=mix(vec3(.36,.27,.22),vec3(.17,.10,.075),r)*mix(.75,1.,uL);gl_FragColor=vec4(mix(c,vec3(1.,.47,.03),k),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),m=[-.4,-.26,-.12,.02,.16,.3,.42];u=5;let p=d(m,1,0);u=5;let S=d(m,1,0),_=d([.2,.32,.43],-1,900),v=new ce("#e9d8b8"),E=[0,1].map(()=>n({color:v,side:2})),R=new ze,T=new ze;{let J=new Yn;J.moveTo(0,0),J.bezierCurveTo(.2,.24,.5,.2,.84,.08),J.lineTo(.84,.072),J.bezierCurveTo(.5,.192,.2,.232,0,-.008);let nt=new de(O(new ii(J,{depth:1.02,bevelEnabled:!1,curveSegments:14}),"#fffdf4",[0,.003,-.51],void 0,void 0,0),s);nt.castShadow=!0,T.add(nt),T.position.y=.064}let A=[-.44,.1],y=[.12,.95],M=new de(h(y[0],y[1],A[0],A[1],-1),E[0]),P=new de(h(y[0],y[1],A[0],A[1],1,!0),E[1]),U=new de(S.g,x),X=new de(p.g,x),et=new de(_.g,x);{let J=_.g.clone(),nt=J.attributes.position;for(let st=0;st<nt.count;st++)nt.setX(st,-nt.getX(st));let z=new de(J,x);z.position.y=-.066,P.position.y=-.064,T.add(z),z.name="rear",P.add(z),z.position.y=-.002}U.position.y=-.062,T.add(U,P);let F=Ct(2.62,0,3.3),B=be(F.x,F.z)+.13;R.position.set(F.x,B,F.z),R.rotation.set(.24,.12,0),R.add(c,M,X,et,T),i.add(R),t.book=R;let $=[],K=0,dt=0,L=1.05,q=p.n/2.7,ot=()=>{[K,K+1].forEach((J,nt)=>{let z=E[nt];$.length&&(z.map=$[J%$.length],z.color.set("#ffffff"),z.needsUpdate=!0)})};function Q(J,nt){dt+=nt,dt>q+.7+L&&(dt=0,K++,ot()),e.value=t.night.value*.3+.03;let z=dt<q?Math.floor(dt*2.7):-1;g.value+=(z<0?-9-g.value:z-g.value)*Math.min(1,nt*(z<0?30:16));let st=xe((dt-q-.7)/L),xt=Math.PI*st*st*(3-2*st),Ft=Math.cos(xt);T.rotation.z=xt,T.scale.y=Math.abs(Ft)<.02?.02:Ft,U.visible=xt<1.5,P.visible=xt>1.6,T.visible=st>0}return{tick:Q,at:F,pages(J){$=J,ot()},turn(){dt<q+.7&&(dt=q+.7)},get word(){return dt<q?p.at[Math.min(p.n-1,Math.floor(dt*2.7))]:null}}}function vm(i,t,e){let o=be(5.45,2.5)-.04,a=Ct(Math.cos(.3),0,-Math.sin(.3)),l=Ct(Math.sin(.3),0,Math.cos(.3)),c=new Ye({vertexColors:!0});c.onBeforeCompile=Y=>{Y.uniforms.uN=t.night,Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
uniform float uN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*uN*.34;`)};let h=(Y,at,_t=.26)=>{let C=Ce(Y,3),V=C.attributes.position,Z=Ct(0,0,0);for(let ht=0;ht<V.count;ht++)Z.fromBufferAttribute(V,ht),Z.multiplyScalar(1+(Pe(Z.x/Y*2.4+at,Z.y/Y*2.4+Z.z/Y*1.8+at*2)-.5)*_t),V.setXYZ(ht,Z.x,Z.y,Z.z);return C},u=[[0,2.02,0,.86],[.66,2.1,.12,.56],[-.66,2.04,.1,.58],[.22,2.6,-.05,.56],[-.32,2.5,.05,.52],[.05,1.74,.42,.5]],f=["#4ea63f","#68ba47","#58ae43","#86cb52","#76c24b","#5bb145"],d=new hn([Ct(0,0,0),Ct(.05,.55,0),Ct(-.03,1.1,0),Ct(0,1.6,0)]),g=new Si(d,8,.15,9),x=g.attributes.position;for(let Y=0;Y<x.count;Y++){let at=1.35-.5*xe(x.getY(Y)/1.3)+.5*Math.max(0,.2-x.getY(Y))*3;x.setX(Y,x.getX(Y)*at),x.setZ(Y,x.getZ(Y)*at)}g.computeVertexNormals();let m=new ze;m.position.set(5.45,o,2.5),m.rotation.y=.3,i.add(m);let p=(Y,at)=>{let _t=new de(Y,c);return _t.castShadow=_t.receiveShadow=!0,at.add(_t),_t};p(Ae([O(g,"#7f5236",void 0,void 0,void 0,.3),O(_e(.05,.07,.6,7),"#7f5236",[.26,1.35,.04],[0,0,-.75]),O(_e(.05,.07,.55,7),"#7f5236",[-.26,1.32,.02],[0,0,.75])]),m);let S=()=>{let Y=[],at=new ce("#3f8f3a"),_t=new ce("#9ad95c"),C=new ce,V=Ct(0,0,0),Z=Ct(0,1,0),ht=new Ln,pt=new pn,Tt=t.lite?190:300;for(let bt=0;bt<Tt;bt++){let ut=1-2*(bt+.5)/Tt,Lt=bt*2.39996,ne=Math.sqrt(1-ut*ut);if(V.set(Math.cos(Lt)*ne,ut,Math.sin(Lt)*ne),ut<-.72)continue;let I=Ct(0,2.12,.04),b=0;for(let[ft,Dt,vt,ee]of u){let Vt=Ct(ft,Dt,vt).sub(I),se=Vt.dot(V),$t=se*se-Vt.lengthSq()+ee*ee;$t>0&&(b=Math.max(b,se+Math.sqrt($t)))}I.addScaledVector(V,b-.05);let W=Ce(.1+Pe(bt*1.7,3)*.075,1);W.scale(1.1,.72,1),pt.setFromQuaternion(ht.setFromUnitVectors(Z,V)),Y.push(O(W,"#"+C.copy(at).lerp(_t,xe(.12+.62*(ut*.5+.5)+(Pe(bt*2.3,8)-.5)*.5)).getHexString(),[I.x,I.y-1.35,I.z],[pt.x,pt.y,pt.z],void 0,.3))}return Y},_=new ze;_.position.y=1.35,m.add(_),p(Ae(u.map(([Y,at,_t,C],V)=>O(h(C,V*3+2),f[V],[Y,at-1.35,_t],void 0,void 0,.5)).concat(S())),_);let v=Ae([O(h(.118,9,.1),"#e5342b",void 0,void 0,[1.05,.95,1.05],.3),O(_e(.008,.012,.08,5),"#5a3a22",[0,.12,0],[0,0,.2],void 0,0),O(Ce(.05,1),"#6fbf45",[.05,.14,0],[0,0,.5],[1,.25,.6],0)]),E=new ei(v,c,10);E.castShadow=!0,E.frustumCulled=!1,i.add(E);let R=[[-.42,2.5],[.06,2.68],[.5,2.46],[-.92,2.08],[-.3,2.08],[.28,2.12],[.92,2.14],[-.56,1.66],[.02,1.6],[.55,1.72]],T=R.map(([Y,at])=>{let _t=0;for(let[C,V,Z,ht]of u){let pt=(Y-C)**2+(at-V)**2;pt<ht*ht&&(_t=Math.max(_t,Z+Math.sqrt(ht*ht-pt)))}return Ct(5.45,o+at,2.5).addScaledVector(a,Y).addScaledVector(l,_t+.01)}),A=Ct(5.45,0,2.5).addScaledVector(a,.28).addScaledVector(l,1.5);A.y=be(A.x,A.z);{let Y=["#c48640","#a5672b","#d69c50"],at=[];for(let C=0;C<6;C++){let V=.27+C*.024;at.push(O(_e(V+.034,V+.012,.068,24),Y[C%3],[0,.05+C*.062,0],void 0,void 0,.35))}at.push(O(new un(.425,.036,8,30),"#e8bd7c",[0,.4,0],[Math.PI/2,0,0],void 0,.1),O(_e(.39,.39,.02,24),"#4a2c12",[0,.3,0],void 0,void 0,0),O(new un(.42,.028,7,26,Math.PI),"#b57a3a",[0,.4,0],[0,.6,0],void 0,.2));let _t=new de(Ae(at),c);_t.castShadow=_t.receiveShadow=!0,_t.position.copy(A),_t.position.y-=.02,i.add(_t)}let y=Array.from({length:10},(Y,at)=>{let _t=at<6?0:1,C=(_t?(at-6)/4:at/6)*to+_t*.5,V=_t?.15:.25;return Ct(A.x+Math.cos(C)*V,A.y+.38+_t*.15,A.z+Math.sin(C)*V)}),M=document.createElement("canvas");M.width=640,M.height=256;let P=new Gs(M);P.colorSpace=on;let U=()=>{let Y=M.getContext("2d");Y.clearRect(0,0,640,256),Y.font="800 104px Onest, system-ui, sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.lineJoin="round";for(let at=0;at<10;at++){let _t=64+at%5*128,C=64+(at>4)*128;Y.lineWidth=20,Y.strokeStyle="#3a1608",Y.strokeText(at+1,_t,C+4),Y.fillStyle="#ffd34d",Y.fillText(at+1,_t,C+4)}P.needsUpdate=!0};U(),document.fonts?.load("800 104px Onest").then(U).catch(()=>0);let X=Array.from({length:10},(Y,at)=>{let _t=new En(.62,.62),C=_t.attributes.uv;for(let Z=0;Z<4;Z++)C.setXY(Z,(at%5+C.getX(Z))/5,(1-(at>4)+C.getY(Z))/2);let V=new de(_t,new Sn({map:P,transparent:!0,depthTest:!1,toneMapped:!1}));return V.renderOrder=12,V.visible=!1,i.add(V),{m:V,t:9,at:Ct(0,0,0)}}),et=T.map(()=>({s:"tree",t:9,slot:0})),F=new ye,B=new Ln,$=new pn,K=Ct(1,1,1),dt=Ct(0,0,0),L=Ct(0,0,0),q=0,ot=0,Q=0,J=0,nt=0,z=[8,4,1,6,3,9,5,0,7,2];function st(Y,at=!0){if(Y===void 0&&(Y=z.find(V=>et[V].s==="tree")),Y===void 0||et[Y].s!=="tree")return!1;let _t=et[Y];_t.s="fall",_t.t=0,_t.slot=q++;let C=X[_t.slot];return C.t=0,C.at.copy(T[Y]).addScaledVector(l,.5),J=Math.max(J,at?.7:1),at&&(Q=-1.2),!0}function xt(Y,at,_t,C){J=Math.max(0,J-at*1.7),_.rotation.set(Math.sin(Y*23)*.035*J,0,Math.sin(Y*19)*.06*J+Math.sin(Y*1.1)*.008),C&&(Q+=at),q===10&&ot===10&&(nt+=at,nt>3.6&&(nt=0,q=ot=0,Q=-.8,et.forEach((V,Z)=>{V.s="grow",V.t=-Z*.09}))),et.forEach((V,Z)=>{V.t+=at;let ht=1,pt=T[Z];if($.set(0,Z,0),V.s==="tree")dt.copy(pt),dt.x+=Math.sin(Y*19+Z)*.03*J,dt.y+=Math.sin(Y*23+Z*2)*.02*J;else if(V.s==="fall"){let Tt=xe(V.t/.72),bt=y[V.slot];L.lerpVectors(pt,bt,Tt),dt.set(L.x,Jt(pt.y,bt.y,Tt*Tt)+Math.sin(Math.PI*Tt)*.28,L.z),$.set(Tt*5,Z,Tt*3),V.t<.1&&(ht=1+Math.sin(V.t*31)*.25),Tt>=1&&(V.s="in",V.t=0,ot++)}else if(V.s==="in"){let Tt=Math.exp(-V.t*5)*Math.abs(Math.sin(V.t*13))*.16;dt.copy(y[V.slot]),dt.y+=Tt,q===10&&ot===10&&(dt.y+=Math.abs(Math.sin(nt*7-V.slot*.5))*.14*Math.exp(-nt*.9))}else{let Tt=xe(V.t/.5);V.t<0?(dt.copy(y[Z]),ht=xe(1+(V.t+Z*.09)*-8)):(dt.copy(pt),ht=mm(Tt),Tt>=1&&(V.s="tree"))}K.setScalar(Math.max(.001,ht)),E.setMatrixAt(Z,F.compose(dt,B.setFromEuler($),K))}),E.instanceMatrix.needsUpdate=!0;for(let V of X){V.t+=at;let Z=V.t<1.15;V.m.visible=Z,Z&&(V.m.position.copy(V.at),V.m.position.y+=.15+V.t*.5,V.m.quaternion.copy(_t.quaternion),V.m.scale.setScalar(mm(xe(V.t/.22))*(1-pe(.85,1.15,V.t))))}}function Ft(Y,at,_t,C,V){let Z,ht=1e9;return T.forEach((pt,Tt)=>{if(et[Tt].s!=="tree")return;L.copy(pt).project(V);let bt=Math.hypot((L.x*.5+.5)*_t-Y,(.5-L.y*.5)*C-at);bt<ht&&(ht=bt,Z=Tt)}),[Z,ht]}return{tick:xt,drop:st,near:Ft,home:T,basket:A,feet:Ct(5.45,0,2.5).addScaledVector(a,-.62).addScaledVector(l,.34),AZ:.3,get count(){return q},get said(){return Math.min(...X.map(Y=>Y.t))},get full(){return nt},get quiet(){return Q},set quiet(Y){Q=Y},get shake(){return J}}}var eo=Math.tan(30*Math.PI/360),_m=i=>{let t=document.querySelector(".pill-nav");return t?Math.min(.3,Math.max(0,(t.getBoundingClientRect().bottom+6)/i)):0},ym=(i,t,e)=>Math.max(15.6/(eo*i/t),13.1/(eo*(1-e))),Mm=(i,t)=>[i?.5:.57,.5+t/2];function bm(i,t,e,n){let s=Math.max(n,e?.15:.06);return[i*(e?.5:.578),t*(.49+s*.48),Math.min(i*(e?.423:.337),t*(1-s)*.409)]}var hf=(i,t=document)=>t.querySelector(i),ql=document.documentElement,ma=hf("#isle"),Ui=hf("canvas",ma),rf=new URLSearchParams(location.search),kl=rf.has("lab"),an=i=>new ce().setStyle(i,qn),re=i=>new ce(i),ro=Math.PI*2,As={morning:{top:an("#0d4fa8"),mid:an("#2f90de"),bot:an("#bfe9f7"),sun:re("#fff0cc"),hs:re("#d4edff"),hg:re("#93a07a"),w1:re("#45d6cc"),w2:re("#0f78c0"),foam:re("#ffffff"),skyC:re("#a9defa"),cloud:re("#ffffff"),cloudE:re("#c6dbee"),pane:re("#79b7e0"),n:{sunI:3.3,hi:1.6,night:0,ex:1.02,lum:1,az:-.75,el:.92,ce:.42,self:.04}},noon:{top:an("#0a5bb8"),mid:an("#25a0e8"),bot:an("#bff2f6"),sun:re("#fff8e4"),hs:re("#d9f1ff"),hg:re("#9aa67f"),w1:re("#4fe3d4"),w2:re("#0a7fd0"),foam:re("#ffffff"),skyC:re("#a4e2ff"),cloud:re("#ffffff"),cloudE:re("#c8dff2"),pane:re("#79b7e0"),n:{sunI:3.55,hi:1.7,night:0,ex:1.03,lum:1,az:.1,el:1.02,ce:.44,self:.05}},sunrise:{top:an("#3b3f9c"),mid:an("#e58aa0"),bot:an("#ffd9a8"),sun:re("#ffc58a"),hs:re("#f3c6dc"),hg:re("#9a8a86"),w1:re("#8fdccf"),w2:re("#4b78c4"),foam:re("#fff4e6"),skyC:re("#ffb79c"),cloud:re("#fffaf2"),cloudE:re("#d8c3cf"),pane:re("#ffd98a"),n:{sunI:4.6,hi:1.5,night:.16,ex:1.03,lum:.92,az:1.5,el:.42,ce:.34,self:.26}},sunset:{top:an("#3f3590"),mid:an("#f0815c"),bot:an("#ffd592"),sun:re("#ffb467"),hs:re("#ffc4ad"),hg:re("#a8707a"),w1:re("#7fd6c4"),w2:re("#3f6fc0"),foam:re("#fff0dc"),skyC:re("#ff9f78"),cloud:re("#fff4e6"),cloudE:re("#d3b3bd"),pane:re("#ffcf70"),n:{sunI:5.2,hi:1.45,night:.3,ex:1.04,lum:.88,az:-2.3,el:.4,ce:.34,self:.34}},dusk:{top:an("#141a55"),mid:an("#4b3f9a"),bot:an("#c77fa6"),sun:re("#c9a8ff"),hs:re("#a59af0"),hg:re("#5c4b78"),w1:re("#5fb0cc"),w2:re("#28509c"),foam:re("#e0dcff"),skyC:re("#9a7fd6"),cloud:re("#c4bbe0"),cloudE:re("#8379ab"),pane:re("#ffc964"),n:{sunI:1.7,hi:1.15,night:.8,ex:1.1,lum:.66,az:-2.6,el:.5,ce:.24,self:.16}},spell:{top:an("#060a2c"),mid:an("#1b2368"),bot:an("#4a4a9e"),sun:re("#9db6ff"),hs:re("#5f86e8"),hg:re("#2a3f78"),w1:re("#3f93c4"),w2:re("#14357c"),foam:re("#cfe0ff"),skyC:re("#4660c8"),cloud:re("#8d95c2"),cloudE:re("#4d5588"),pane:re("#ffc964"),n:{sunI:1.2,hi:.8,night:1,ex:1.1,lum:.52,az:2.45,el:.8,ce:.2,self:.1}},night:{top:an("#060a2c"),mid:an("#1b2368"),bot:an("#4a4a9e"),sun:re("#c2ceff"),hs:re("#8791e6"),hg:re("#4a4480"),w1:re("#3f93c4"),w2:re("#14357c"),foam:re("#cfe0ff"),skyC:re("#5a70d0"),cloud:re("#8d95c2"),cloudE:re("#4d5588"),pane:re("#ffc964"),n:{sunI:1.15,hi:.92,night:1,ex:1.12,lum:.55,az:2.45,el:.8,ce:.2,self:.1}}},Fm=()=>{let i={};for(let t in As.morning)i[t]=t==="n"?{...As.morning.n}:As.morning[t].clone();return i},Un=Fm();function Nm(i,t,e,n){let s=Math.abs(t.n.az-e.n.az)>1.6,r=n<.5?t.n.az:e.n.az;for(let o in t)if(o==="n")for(let a in t.n)i.n[a]=Jt(t.n[a],e.n[a],n);else i[o].copy(t[o]).lerp(e[o],n);s&&(i.n.az=r,i.n.sunI*=Math.min(1,Math.abs(2*n-1)*1.6))}var oo={top:{day:"morning",air:.12,cam:[1.14,1.04,.16,0,-1.4,0],free:1},isle:{day:"noon",air:.16,cam:[.62,1.1,.7,1.5,0,1],free:.5},dash:{day:"morning",air:.2,cam:[.235,1.03,-.34,-5.8,1.6,.48],free:.08},surf:{day:"noon",air:.2,cam:[.31,1.2,.2,2.95,.75,11],free:.2,follow:.3},cannon:{day:"spell",air:.2,cam:[.33,1.37,.35,2.7,5.9,-9],free:.2,gal:1,moon:[.86,.7,.87,.6]},trains:{day:"sunrise",air:.2,cam:[.2,1.24,-.34,0,0,0],free:0,ride:1},digger:{day:"noon",air:.2,cam:[.36,1.45,-1.32,-9.9,-1.7,1.5],free:.15},books:{day:"dusk",air:.2,cam:[.27,1.08,.117,3.1,1.3,2.6],free:.2},about:{day:"night",air:.1,cam:[1,1.06,1.117,0,-1.4,0],free:1,gal:.35}},yn=window.meora,Ma=yn.stops,xy=Ma.indexOf("games"),lr=i=>of||(i===xy?oo[Yl]?Yl:"isle":Ma[i]),Yl=yn.place,of=null,uf=!1,ba=()=>{uf=!0,ql.classList.remove("live"),dispatchEvent(new Event("isle:flat"))},We;try{We=new El({canvas:Ui,antialias:!0,powerPreference:"high-performance"})}catch(i){throw ba(),i}We.shadowMap.enabled=!0;We.shadowMap.type=wc;We.shadowMap.autoUpdate=!1;We.toneMapping=Fc;We.autoClear=!1;Ui.addEventListener("webglcontextlost",ba);Ui.addEventListener("webglcontextrestored",()=>{uf=!1,ql.classList.remove("flat"),ql.classList.add("live"),requestAnimationFrame(eh)});var ih=matchMedia("(pointer: coarse)").matches&&Math.min(screen.width,screen.height)<600,vy=ih?1e6:32e5,ff=[{k:1,sh:ih?3:2},{k:.8,sh:4},{k:.64,sh:6},{k:.5,sh:12}],Ts=0,Hl=1,dn=new ks,Ke=new bn(30,1,1.5,260);dn.add(Ke);var gi=new Nr("#fff",3),Vl=new Dr("#fff","#8a6",1.5);gi.castShadow=!0;gi.shadow.mapSize.setScalar(ih?1536:2048);Object.assign(gi.shadow.camera,{left:-15.5,right:15.5,top:15.5,bottom:-15.5,near:8,far:75});gi.shadow.bias=-5e-4;gi.shadow.normalBias=.035;gi.shadow.radius=3;dn.add(gi,gi.target,Vl);dn.fog=new Lo("#fff",1,100);var ue={lite:ih,time:{value:0},night:{value:0},self:{value:0},lum:{value:1},w1:{value:Un.w1},w2:{value:Un.w2},foam:{value:Un.foam},sea:{value:1},isle:{value:new Re},skyC:{value:Un.skyC},surf:{value:new Gt},surfD:{value:new Gt(1,0)},beam:{value:0}},An=1,en=1,cr=!1,xa=0,df=50,cn=0,Ni=0,va=0,_a=0,io=9,so=0,Gl=0,Um=0,Sa=()=>({z:1,ph:1,th:0,t:Ct(0,0,0),air:0,gal:0,follow:0,moon:new Re,L:Fm(),on:Object.fromEntries(Object.keys(oo).map(i=>[i,0]))}),Ju=Sa(),Sm=Sa(),no=Sa(),kn={...Sa(),L:Un},De={from:Sa(),u:1,dur:1,hold:null,id:"top"},Li=kn.on,Fe={th:0,ph:1,z:1,t:Ct(0,0,0)},_y=Ct(2.2,2.7,.4),is,Hn,Zl,ao,Rs,co;function af(){An=ma.clientWidth,en=ma.clientHeight,cr=getComputedStyle(ma).getPropertyValue("--tall").trim()==="1",Ke.aspect=An/en,xa=_m(en),df=ym(An,en,xa),Hl=Math.max(.75,Math.min(devicePixelRatio||1,2,Math.sqrt(vy/(An*en)))*ff[Ts].k),We.setPixelRatio(Hl),We.setSize(An,en,!1),ue.px&&(ue.px.value=en*Hl/(2*eo)),Nn&&(Nn.uAsp.value=An/en),is&&is.size(cr),yn.measure()}var Em=i=>i*i*i*(i*(i*6-15)+10),yy=i=>{let t=1-(1-i)**1.7;return t*t*(3-2*t)},ju=.5,pf=(i,t)=>i+Math.round((t-i)/ro)*ro,Di=Ct(0,0,0);function wm(i,t){let e=oo[t],n=e.cam,s=e.moon;i.z=n[0],i.ph=n[1],i.th=n[2],i.t.set(n[3],n[4],n[5]),i.air=e.air,i.gal=e.gal||0,i.follow=e.follow||0,Nm(i.L,As[e.day],As[e.day],0);for(let r in i.on)i.on[r]=r===t?1:0;s?i.moon.set(s[cr?2:0],s[cr?3:1],cr?.042:.047,1):i.moon.w=0,e.ride&&ue.trainMid&&(Di.copy(ue.trainMid),ju=pf(Math.atan2(Di.x,Di.z),ju),i.th=ju+n[2],i.t.set(Di.x*.94+n[3],Di.y+.55+n[4],Di.z*.94+n[5]))}function cf(i,t,e,n){let s=pf(e.th,t.th),r=t.t.distanceTo(e.t),o=Math.sin(Math.PI*n)*Math.min(1,.2+r*.14+Math.abs(s-t.th));i.z=Math.exp(Jt(Math.log(t.z),Math.log(e.z),n))*(1+o*Math.min(.95,.05*r+.3*Math.abs(s-t.th))),i.ph=Jt(t.ph,e.ph,n)-o*.12,i.th=Jt(t.th,s,n),i.t.lerpVectors(t.t,e.t,n),i.air=Jt(t.air,e.air,n)*(1-o*.35),i.gal=Jt(t.gal,e.gal,n),i.follow=Jt(t.follow,e.follow,n);for(let c in i.on)i.on[c]=Jt(t.on[c],e.on[c],n);let a=t.moon.w*(1-n)>e.moon.w*n?t:e,l=a===t?1-n:n;i.moon.copy(a.moon),i.moon.x+=((a===t?t.th:s)-i.th)*.3,i.moon.w*=pe(.7,1,l),Nm(i.L,t.L,e.L,n)}function lf(i,t){cf(i,t,t,0)}function ga(i){let t=Math.min(Math.floor(i),Ma.length-2),e=Em(i-t);if(wm(Ju,lr(t)),e>0?(wm(Sm,lr(t+1)),cf(no,Ju,Sm,e)):lf(no,Ju),De.u<1?cf(kn,De.from,no,yy(De.u)):lf(kn,no),Fe.z=kn.z,Fe.ph=xe(kn.ph+_a,.4,1.62),Fe.th=kn.th+Ni,Fe.t.copy(kn.t),Gl=kn.air,Um=kn.gal,kn.follow>0&&ue.surfPos&&(Fe.t.x+=(ue.surfPos.x-2.9)*.3*kn.follow,Fe.t.z+=(ue.surfPos.z-11.6)*.1*kn.follow),so<1){let a=Em(so);Fe.z*=Jt(1.16,1,a),Fe.th+=Jt(-.7,0,a),Fe.ph-=Jt(.14,0,a)}if($e){let a=pe(0,.46,$e);Fe.z=Math.exp(Jt(Math.log(Fe.z),Math.log(1.31),a)),Fe.t.lerp(Ry,a),Fe.ph=Jt(Fe.ph,1.04,a),Gl=Jt(Gl,.09,a)}let n=df*Fe.z,s=Math.sin(Fe.ph);Ke.position.set(Fe.t.x+n*s*Math.sin(Fe.th),Fe.t.y+n*Math.cos(Fe.ph),Fe.t.z+n*s*Math.cos(Fe.th)),Ke.lookAt(Fe.t);let[r,o]=Mm(cr,xa);dn.fog.color.copy(Un.skyC),dn.fog.near=n-6,dn.fog.far=n+84,Ke.setViewOffset(An,en,(.5-r+Mf*sh)*An,(.5-o)*en,An,en),Ke.updateMatrixWorld()}var Bm=()=>De.u<.4?De.id:lr(Math.round(cn)),Tm=i=>(Di.copy(i).project(Ke),Math.abs(Di.x)>1.2||Math.abs(Di.y)>1.2||Di.z>1);function Om(){if(Tm(ue.trainMid)){for(let i of My)if(Tm(ue.train.where(i))){ue.train.to(i);return}}}var My=[-.95,1.5,.5];function mf(i){De.id=Bm(),lf(De.from,kn),De.from.th=Fe.th,De.from.ph=Fe.ph,De.from.t.copy(Fe.t),De.from.follow=0,Ni=va=_a=0,i!==void 0&&(De.hold=i,cn=i),De.u=0,lr(Math.round(cn))==="trains"&&Om(),ga(cn);let t=Math.abs(pf(no.th,De.from.th)-De.from.th);De.dur=xe(1.05+.42*t+.03*De.from.t.distanceTo(no.t),1.15,2.6)}var Nn,ya,gf=new zs,Am=Ct(0,0,0),Qu=Ct(0,0,0);function by(){Nn={uOcean:{value:Ct(0,0,0)},uT:ue.time,uN:ue.night,a:{value:Un.top},b:{value:Un.mid},c:{value:Un.bot},uAsp:{value:An/en},uAir:{value:0},uI:{value:new Re(.5,.5,.5,.3)},uS:{value:new Re},uTh:{value:new Gt},uSet:{value:0},uGal:{value:0},uM:{value:new Re(.8,.8,.05,0)}},ya=new ks,ya.add(new de(new En(2,2),new Be({depthTest:!1,depthWrite:!1,uniforms:Nn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v;uniform float uT,uN,uAsp,uAir,uSet,uGal;uniform vec3 a,b,c,uOcean;uniform vec4 uS,uI,uM;uniform vec2 uTh;${ue.NOISE}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return s;}
void main(){vec3 ob=vec3(10.,10.,13.)/255.;vec2 p=vec2(v.x*uAsp,v.y),o=vec2(uI.x*uAsp,uI.y);float y=v.y;
vec2 q=p-o,ab=uI.zw,g0=q/ab,g1=g0/ab;float k0=length(g0),e=k0<1.?0.:k0*(k0-1.)/length(g1);   // как далеко точка от кромки острова, в высотах кадра
float up=smoothstep(-.9,.25,q.y/ab.y),m=(.5*exp(-e/(uAir*.3))+.5*exp(-e/(uAir*1.35)))*mix(.34,1.,up);   // яркая кромка и широкий слабый воздух
vec3 s=mix(a,b,smoothstep(.16,.6,m));s=mix(s,c,smoothstep(.62,1.02,m)*.9);
vec3 k=mix(ob,s,smoothstep(.02,.62,m));
vec2 mp=vec2(uM.x*uAsp,uM.y);float md=length(p-mp),disc=uM.w*smoothstep(uM.z,uM.z*.955,md);
if(uGal>.01){vec2 g=p+vec2(uTh.x*.3,-uTh.y*.25);float f=fb(g*2.3+4.),f2=fb(g*3.9+f*1.7+11.),r=dot(g-vec2(.62*uAsp+.1,.62),vec2(.83,-.56)),bd=exp(-r*r*9.);float w=bd*smoothstep(.34,.78,f)*(.35+1.1*f2);
k+=uGal*(mix(vec3(.20,.13,.62),vec3(.93,.30,.78),smoothstep(.42,.74,f2))*w*.8+vec3(.09,.07,.30)*exp(-r*r*2.2)*f);}
if(uOcean.z>0.){
  float gap=max(0.,distance(p,uOcean.xy)/uOcean.z-1.);
  k+=vec3(.013,.18,.46)*exp(-gap*5.)+vec3(.20,.55,.63)*exp(-gap*23.);
}
float dark=(1.-smoothstep(.1,.62,max(k.r,max(k.g,k.b))))*(1.-disc);
if(dark>.01){vec2 g=p*24.+vec2(uTh.x*7.,-uTh.y*6.);vec2 i=floor(g),f=fract(g)-.5;float h=h21(i);vec2 e=vec2(h21(i*1.37+17.3),h21(i.yx*1.91+41.7))-.5;float hb=h21(i.yx*2.13+5.1);
float st=smoothstep(.03+.07*hb*hb*hb,0.,length(f-e*.85))*step(.66,h);k+=dark*st*(.5+.4*sin(uT*(.6+h*2.)+h*40.))*vec3(.85,.9,1.05);
vec2 g2=p*58.+vec2(uTh.x*11.,-uTh.y*10.);vec2 i2=floor(g2);float h2=h21(i2*1.17+3.3);vec2 e2=vec2(h21(i2*1.7+7.7),h21(i2.yx*1.3+2.9))-.5;k+=dark*step(.9,h2)*smoothstep(.13,0.,length(fract(g2)-.5-e2*.7))*.34;}
if(uM.w>.01){float cr=fb((p-mp)/uM.z*1.5+3.);k+=uM.w*vec3(.62,.6,1.)*(.2*exp(-max(0.,md-uM.z)*9.)+.09*exp(-max(0.,md-uM.z)*2.6));k=mix(k,mix(vec3(.74,.66,.46),vec3(1.,.95,.76),smoothstep(.34,.62,cr))*(1.-.22*smoothstep(.4,1.,md/uM.z)),disc);}
vec2 sp=vec2(uS.x*uAsp,uS.y);float sd=length(p-sp),day=1.-smoothstep(.35,.75,uN);
k+=uS.z*m*day*(mix(vec3(1.,.95,.75),vec3(1.,.62,.28),uSet)*(.42*exp(-sd*3.6)+.26*exp(-sd*12.)));
gl_FragColor=vec4(k+(h21(gl_FragCoord.xy)-.5)/200.,1.);}`})))}var ns=null,$l=0,Tn=Ct(0,0,0),Kl=new Ko,Jl=new Gt,Sy=new ti(Ct(0,1,0),0),Rm=new ti,jl=(i,t)=>{Tn.copy(i),Tn.y+=t;let e=en/(2*eo*Tn.distanceTo(Ke.position));return Tn.project(Ke),[(Tn.x*.5+.5)*An,(.5-Tn.y*.5)*en,e]},Cm={surf:()=>[ao.at,.8,1.5],trains:()=>[ue.trainMid,.4,1.25],cannon:()=>[is.at,0,1.6],dash:()=>[Ey,1.6,1.8]},Ey=Ct(-6.2,2,-3.6);function xf(i,t){let e=Ma[Math.round(cn)],n=lr(Math.round(cn)),s=(r,o,a,l)=>{let[c,h,u]=jl(r,o);return Math.hypot(c-i,h-t)<Math.max(l,u*a)};if(Hn&&s(Hn.cat.root.position,.5,.62,26))return["cat"];if(e==="games"){for(let r of yn.games)if(r!==n&&Cm[r]&&s(...Cm[r](),24))return["game",r]}if(e==="books"||e==="top"){let[r,o]=Rs.near(i,t,An,en,Ke),a=jl(Rs.basket,2)[2];if(r!==void 0&&o<Math.max(e==="top"?16:26,a*.3))return["apple",r];if(s(Rs.basket,.3,.6,20))return["apple"]}return e==="books"&&s(co.at,1.2,.85,30)?["book"]:s(ue.trainMid,.4,1.25,22)?["train"]:n==="cannon"&&t<en*.72?["sky"]:n==="surf"&&(Jl.set(i/An*2-1,1-t/en*2),Kl.setFromCamera(Jl,Ke),Kl.ray.intersectPlane(Sy,Tn)&&be(Tn.x,Tn.z)<-.1&&Tn.length()<13.6)?["water",Tn.clone()]:null}function wy(i,t){let[e,n]=xf(i,t)||[];if(e){if(io=0,e==="cat"){Hn.poke();let s=Hn.cat.root.position;for(let r=0;r<7;r++)Fi.emit(Tn.set(s.x,s.y+.1,s.z),Ct(Math.cos(r*.9)*.9,.5,Math.sin(r*.9)*.9),.09,.5,.9)}else if(e==="game")yn.pick(n);else if(e==="apple")Rs.drop(n);else if(e==="book")co.turn();else if(e==="train")ue.train.v=4.2,ue.train.puff=9,Hn?.poke();else if(e==="water")for(let s=0;s<14;s++)Fi.emit(n,Ct((Math.random()-.5)*1.4,1.2+Math.random()*1.3,(Math.random()-.5)*1.4),.06+Math.random()*.09,.8,1);else if(e==="sky"){if(is.fire())return;Jl.set(i/An*2-1,1-t/en*2),Kl.setFromCamera(Jl,Ke),Ke.getWorldDirection(Tn),Rm.setFromNormalAndCoplanarPoint(Tn,is.at),Kl.ray.intersectPlane(Rm,Tn)&&ue.burst(wn,[Tn.x,Tn.y,Tn.z],null,4.4)}}}var vf=i=>{let t=Ui.getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]};Ui.addEventListener("pointerdown",i=>{if(!(!i.isPrimary||i.button)&&(ns=[i.clientX,i.clientY],$l=0,va=0,i.pointerType==="mouse"))try{Ui.setPointerCapture(i.pointerId)}catch{}});Ui.addEventListener("pointermove",i=>{if(!i.isPrimary)return;if(!ns){i.pointerType==="mouse"&&(Ui.style.cursor=xf(...vf(i))?"pointer":"");return}let t=i.clientX-ns[0],e=i.clientY-ns[1];if(ns=[i.clientX,i.clientY],$l+=Math.abs(t)+Math.abs(e),$l<6||yn.browsing)return;io=0;let n=3.4/Math.min(An,900);Ni-=t*n,va=-t*n*60,i.pointerType==="mouse"&&(_a=xe(_a-e*n*.45,-.35,.25))});Ui.addEventListener("pointerup",i=>{ns&&$l<6&&!yn.preview&&wy(...vf(i)),ns=null});Ui.addEventListener("pointercancel",()=>{ns=null});addEventListener("pointermove",i=>{if(i.pointerType!=="mouse"||!Hn)return;let[t,e]=vf(i),[n,s]=jl(Hn.cat.root.position,.7);Hn.look.on=1,Hn.look.x=xe((t-n)/420,-1,1),Hn.look.y=xe((e-s)/420,-1,1)},{passive:!0});document.addEventListener("pointerleave",()=>{Hn&&(Hn.look.on=0)});var _f=!1;addEventListener("isle:go",i=>{_f&&mf(i.detail)});addEventListener("isle:pick",()=>{!_f||yn.toOcean||(Yl=yn.place,$e===1?De.u=1:mf())});for(let i of["wheel","touchstart","keydown"])addEventListener(i,()=>{De.hold=null},{passive:!0});var tf=0,wn=rf.has("t")?+rf.get("t"):6,ef=0,nf=700,Wl=!1,da=0,Ty=0,Xl=0,Ql=!1,Fi,ws=[],th={ms:0,frames:0},sf=Ct(0,0,0),Im={};function Ay(){let i=t=>Li[t]>.04&&!(Im[t]>.04);if(i("trains")&&De.u>=1&&Om(),i("surf")){let t=Math.floor((ue.loop.f-ue.loop.start)/ro);ue.loop.f-=(t%3+3)%3*ro}Object.assign(Im,Li)}function pa(i){let t=Un.n;ue.night.value=t.night,ue.self.value=t.self,ue.lum.value=t.lum,We.toneMappingExposure=t.ex,gi.color.copy(Un.sun),gi.intensity=t.sunI,Vl.color.copy(Un.hs),Vl.groundColor.copy(Un.hg),Vl.intensity=t.hi;let e=Math.cos(t.el);gi.position.set(Math.sin(t.az)*e*40,Math.sin(t.el)*40,Math.cos(t.az)*e*40),ue.paneMat.color.copy(Un.pane),ue.smokeA.value.copy(Un.cloud),ue.smokeB.value.copy(Un.cloudE),ue.sunDir.value.copy(gi.position).normalize(),ue.lamps[0].intensity=t.night*16,ue.lamps[1].intensity=t.night*(17+Math.sin(wn*3)),ue.head.intensity=t.night*13,ue.wet.value=Jt(.3,.72,t.night),ue.wild=Li.about>.4?.5:0,ue.beam.value=pe(.45,.85,Fe.z),ue.sea.value=1-pe(.3,.75,Li.trains);let n=pe(.55,.95,Li.cannon);ue.lamps[0].position.copy(Li.cannon>.5?is.lamp:_y);{let o=Li.cannon>.5;ue.lamps[0].color.set(o?"#ffc890":"#ffae55"),ue.lamps[0].distance=o?3.2:9,ue.lamps[1].distance=o?4.6:9,o&&n>0&&(ue.lamps[0].intensity=t.night*6)}Ay(),yf?.(wn,i),Fi.tick(wn,i,Fe),ue.duck(Ke.position,ue.trainMid,pe(.2,.9,Li.trains),i),Zl.tick(wn,Ke.position),ao.tick(wn,i),(Li.books>.02||Xl<4)&&co.tick(wn,i),Rs.tick(wn,i,Ke,!1),Hn?.tick(wn,i,Bm()),dn.updateMatrixWorld(),is.tick(wn,i,Ke,n);{let o=2*eo,a=Ke.position.distanceTo(Am.set(0,.8,0));sf.copy(Am).project(Ke);let l=sf.x*.5+.5,c=sf.y*.5+.5;Qu.set(-14*Math.sin(Fe.th),1.4,-14*Math.cos(Fe.th)).project(Ke);let h=Qu.z<1?Qu.y*.5+.5:c+.1;Nn.uI.value.set(l,c,14.2/(o*a),Math.max(.06,h-c))}let s=t.az-Fe.th;Nn.uS.value.set(.55+.5*Math.sin(s)*.72,.9,pe(.35,-.25,Math.cos(s)),0),Nn.uTh.value.set(Fe.th-Ni,Fe.ph),Nn.uSet.value=xe(t.night*4.5),Nn.uAir.value=Gl,Nn.uGal.value=Um*pe(.6,1,t.night),Nn.uM.value.copy(kn.moon),Nn.uM.value.w*=pe(.75,1,t.night),We.shadowMap.needsUpdate=Ty++%ff[Ts].sh===0,We.clear();let r=We.toneMapping;We.toneMapping=Ei,We.render(ya,gf),We.toneMapping=r,We.render(dn,Ke),Xl++,th.frames=Xl}function zm(i){if(Wl||document.hidden)return;if(nf>0){nf-=Math.min(i,250);return}if(ws.push(Math.min(i,250)),ef+=ws[ws.length-1],ws.length<45&&(ef<1200||ws.length<5))return;let t=th.ms=ws.sort((s,r)=>s-r)[ws.length>>1],e=ff.length-1,n=s=>{Ts=s,nf=500,Ql=!0};if(ws.length=ef=0,da&&t>da*.92)return Ts<e?n(e):(Wl=!0,n(0));t>20&&Ts<e?(da=da||t,n(Ts+1)):Ts===e?(Wl=!0,t>70&&ba()):da=0}function eh(i){if(uf)return;requestAnimationFrame(eh);let t=tf?i-tf:16;tf=i;let e=Math.min(.05,t/1e3);io+=e,so<1&&(so=Math.min(1,so+e/2.6)),Ql&&(Ql=!1,af());let n=yn.where(),s=cn;De.hold!==null&&Math.abs(n-De.hold)<.02&&(De.hold=null);let r=De.hold??n;cn=Jt(cn,r,1-Math.exp(-e*6.5)),Math.abs(cn-r)<4e-4&&(cn=r),De.u<1&&(De.u=Math.min(1,De.u+e/De.dur)),wn+=e,ue.time.value=wn;let o=oo[lr(Math.round(cn))].free;ns||(Ni+=va*e,va*=Math.exp(-e*3.2),_a*=Math.exp(-e*.8),Math.abs(cn-s)>.0015?(Ni-=Math.round(Ni/ro)*ro,Ni*=Math.exp(-e*3.4)):io>1.5&&(Ni+=e*.075*(o===1?1:o*Math.cos(wn*.35))*pe(1.5,4,io))),Cy(e),ga(cn),km(e),zm(t)}var Ry=Ct(0,-1.4,0),lo,yf,$e=0,sh=0,Mf=1,es,nh={Scene:ks,OrthographicCamera:$s,Vector3:N,Group:ze,Mesh:de,PlaneGeometry:En,SphereGeometry:Xo,ShaderMaterial:Be,MeshLambertMaterial:Ye,BoxGeometry:hi,CylinderGeometry:On,Matrix4:ye,HemisphereLight:Dr,DirectionalLight:Nr,Color:ce,BufferGeometry:Me,Float32BufferAttribute:he,Object3D:sn,InstancedMesh:ei,CatmullRomCurve3:hn},Pm=new Set;function Lm(i){if(Pm.has(i))return;Pm.add(i);let t=document.createElement("script");t.src=Hm.replace(/isle\.js.*$/,i+".js"),t.onload=()=>{i==="ocean"?lo=window.makeOcean(nh,ue,As.morning):yf=window.makeTractor(nh,dn,be,ue.beds)},t.onerror=()=>{i==="ocean"&&ba()},document.head.append(t)}function Cy(i){let t=yn.peek,e=yn.preview==="ocean";if((yn.farm||t?.place==="dash")&&Lm("tractor"),(e||t)&&Lm("ocean"),!(!lo&&!e&&!t&&!$e)){if((!$e||$e===1)&&(Mf=t?.side??(e?yn.heading:-yn.heading),t&&$e===1&&(Yl=t.place,De.u=1)),t){let n=Math.min(.035,i*(1.07+.91*pe(.23,.52,$e)));$e+=xe(t.amount-$e,-n,n),es=null}else{let n=+e;if($e!==n){es?.end!==n&&(es={start:$e,end:n,t:0,moving:$e>0&&$e<1});let s=es.t=Math.min(1,es.t+i/(.14+.73*Math.abs(n-es.start)));$e=s===1?n:Jt(es.start,n,es.moving?s*(1.17-.17*s):s*s*(3-2*s))}}!lo&&$e>.24&&($e=.24,es=null),sh=$e*(.87+.13*$e)}}function km(i){if(yn.preview&&yn.preview!=="ocean"&&yn.covered)return;let t=Nn.uOcean.value;if($e){let[e,n,s]=bm(An,en,cr,xa),r=Mf*(1-sh+.19*(1-pe(.15,.55,$e)));t.set((e+An*r)/en,1-n/en,s/en)}else t.z=0;$e<1?pa(i):(Nn.uI.value.set(-4,0,.1,.1),Nn.uM.value.w=0,Nn.uGal.value=0,We.clear(),We.render(ya,gf)),$e&&lo&&(We.toneMappingExposure=As.morning.n.ex,We.clearDepth(),lo(We,An,en,t,i))}var ar=()=>new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=i,t.port2.postMessage(0)}),Hm=document.currentScript?.src||"",Vm=()=>We.compileAsync?.(dn,Ke),Dm=(i,t)=>new Promise(e=>{let n=document.createElement("script");n.src=Hm.replace(/isle\.js.*$/,i),n.onerror=()=>e(),n.onload=()=>t().then(Vm).then(e,s=>{console.error(s),e()}),document.head.append(n)}),Iy=()=>Promise.all([Dm("hero.js",async()=>{let i=fm(dn,ue,Fi,window.__hero,{burrow:Zl,bay:ao,tree:Rs,book:co});delete window.__hero,await i.ready,await Vm(),Hn=i}),Dm("surfer.js",async()=>{await Zp(ue,ao,window.__surfer),delete window.__surfer})]);(async()=>{try{Fi=await nm(dn,ue,ar),await ar(),is=sm(dn,ue,Fi),await ar(),Zl=await pm(dn,ue,ar,Fi.pts),await ar(),ao=gm(dn,ue,Fi),co=xm(dn,ue),Rs=vm(dn,ue,Fi),await ar(),by(),af(),cn=yn.where(),De.id=lr(Math.round(cn)),ga(cn),ue.time.value=wn,We.compileAsync&&(await We.compileAsync(dn,Ke),await We.compileAsync(ya,gf));let i=hf(".still img",ma);(cn>.05||kl||i?.complete&&i.naturalWidth)&&(so=1,io=1.2),pa(0),await ar(),pa(.016),ql.classList.add("live"),dispatchEvent(new Event("isle:live")),_f=!0,addEventListener("resize",()=>{Ql=!0}),kl||requestAnimationFrame(eh),window.__frames=()=>Xl,window.__quality=()=>({level:Ts,dpr:+Hl.toFixed(2),ms:+th.ms.toFixed(1),sure:Wl}),kl&&(window.__isle={preview(t,e){t==="harvest"?(yf||=window.makeTractor(nh,dn,be,ue.beds),of="dash",this.step(e)):(lo||=window.makeOcean(nh,ue,As.morning),$e=sh=1,km(e))},stat:th,get base(){return df},get lid(){return xa},watch:zm,under:xf,seen:jl,depart:mf,fly:De,on:Li,view:kn,world:Fi,book:co,burrow:Zl,get P(){return cn},quality:window.__quality,get tree(){return Rs},get bay(){return ao},U:ue,cam:Fe,cannon:is,get hero(){return Hn},SPOTS:oo,way:Ma,size:af,renderer:We,scene:dn,camera:Ke,run:()=>requestAnimationFrame(eh),step(t){wn+=t,ue.time.value=wn,De.u<1&&(De.u=Math.min(1,De.u+t/De.dur)),ga(cn),pa(t)},at(t,e={}){of=t,(e.cam||e.day||e.air)&&Object.assign(oo[t],e),Ni=e.spin||0;for(let n=0;n<(e.n||1);n++)wn+=.05,ue.time.value=wn,ga(cn),pa(.05)}}),await Iy()}catch(i){throw ba(),kl&&(window.__isleError=String(i.stack||i)),i}})();})();
