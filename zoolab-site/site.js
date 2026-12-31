(()=>{var hv=Object.defineProperty;var fv=(r,t,e)=>t in r?hv(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var jt=(r,t,e)=>fv(r,typeof t!="symbol"?t+"":t,e);var dv=0,vm=1,pv=2;var R0=1,yd=2,yr=3,is=0,Ln=1,Tn=2,ts=0,Fo=1,ym=2,Mm=3,bm=4,mv=5,Rs=100,gv=101,_v=102,xv=103,vv=104,yv=200,Mv=201,bv=202,Sv=203,Yh=204,$h=205,wv=206,Tv=207,Ev=208,Av=209,Cv=210,Rv=211,Pv=212,Iv=213,Lv=214,Zh=0,Jh=1,Kh=2,rs=3,jh=4,Qh=5,tf=6,ef=7,P0=0,Dv=1,Uv=2,es=0,Nv=1,Ov=2,Fv=3,zv=4,Bv=5,kv=6,Md=7;var I0=300,Vo=301,Ho=302,nf=303,rf=304,jc=306,Va=1e3,Is=1001,sf=1002,pi=1003,Vv=1004;var $l=1005;var wi=1006,fh=1007;var Vi=1008;var Tr=1009,L0=1010,D0=1011,Ha=1012,bd=1013,Ls=1014,Ti=1015,Rr=1016,Sd=1017,wd=1018,Go=1020,U0=35902,N0=1021,O0=1022,di=1023,F0=1024,z0=1025,zo=1026,Wo=1027,Td=1028,Ed=1029,B0=1030,Ad=1031;var Cd=1033,Sc=33776,wc=33777,Tc=33778,Ec=33779,of=35840,af=35841,lf=35842,cf=35843,uf=36196,hf=37492,ff=37496,df=37808,pf=37809,mf=37810,gf=37811,_f=37812,xf=37813,vf=37814,yf=37815,Mf=37816,bf=37817,Sf=37818,wf=37819,Tf=37820,Ef=37821,Ac=36492,Af=36494,Cf=36495,k0=36283,Rf=36284,Pf=36285,If=36286;var Cc=2300,Lf=2301,dh=2302,Sm=2400,wm=2401,Tm=2402;var Hv=3200,Rd=3201;var V0=0,Gv=1,jr="",In="srgb",jo="srgb-linear",Qc="linear",Be="srgb";var go=7680,H0=7681;var tu=514;var Rc=519,Wv=512,Xv=513,qv=514,G0=515,Yv=516,$v=517,Zv=518,Jv=519,Df=35044;var Em="300 es",br=2e3,Pc=2001,ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ph=Math.PI/180,Uf=180/Math.PI;function Sr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[r&255]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Mn(r,t,e){return Math.max(t,Math.min(e,r))}function Kv(r,t){return(r%t+t)%t}function mh(r,t,e){return(1-e)*r+e*t}function ir(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ke(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ot=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],v=i[4],x=i[7],E=i[2],w=i[5],S=i[8];return s[0]=o*_+a*y+l*E,s[3]=o*p+a*v+l*w,s[6]=o*m+a*x+l*S,s[1]=c*_+u*y+d*E,s[4]=c*p+u*v+d*w,s[7]=c*m+u*x+d*S,s[2]=f*_+h*y+g*E,s[5]=f*p+h*v+g*w,s[8]=f*m+h*x+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,g=e*d+n*f+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=h*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gh.makeScale(t,e)),this}rotate(t){return this.premultiply(gh.makeRotation(-t)),this}translate(t,e){return this.premultiply(gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gh=new me;function W0(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ic(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function jv(){let r=Ic("canvas");return r.style.display="block",r}var Am={};function Oa(r){r in Am||(Am[r]=!0,console.warn(r))}function Qv(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ty(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ey(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ie={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Be&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Be&&(r.r=Bo(r.r),r.g=Bo(r.g),r.b=Bo(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jr?Qc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function wr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Bo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Cm=[.64,.33,.3,.6,.15,.06],Rm=[.2126,.7152,.0722],Pm=[.3127,.329],Im=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ie.define({[jo]:{primaries:Cm,whitePoint:Pm,transfer:Qc,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:Rm,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:Cm,whitePoint:Pm,transfer:Be,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:Rm,outputColorSpaceConfig:{drawingBufferColorSpace:In}}});var _o,Nf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_o===void 0&&(_o=Ic("canvas")),_o.width=t.width,_o.height=t.height;let n=_o.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_o}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ic("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=wr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wr(e[n]/255)*255):e[n]=wr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ny=0,Lc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(_h(i[o].image)):s.push(_h(i[o]))}else s=_h(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function _h(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Nf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var iy=0,Qn=class r extends ss{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Is,i=Is,s=wi,o=Vi,a=di,l=Tr,c=r.DEFAULT_ANISOTROPY,u=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=Sr(),this.name="",this.source=new Lc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==I0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Va:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case sf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Va:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case sf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=I0;Qn.DEFAULT_ANISOTROPY=1;var en=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(h+1)/2,E=(m+1)/2,w=(u+f)/4,S=(d+_)/4,C=(g+p)/4;return v>x&&v>E?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=S/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=C/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=S/s,i=C/s),this.set(n,i,s,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Of=class extends ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Qn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Lc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Of{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dc=class extends Qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ff=class extends Qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=s[o+0],h=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=h,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==f||c!==h||u!==g){let p=1-a,m=l*f+c*h+u*g+d*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let E=Math.sqrt(v),w=Math.atan2(E,m*y);p=Math.sin(p*w)/E,a=Math.sin(a*w)/E}let x=a*y;if(l=l*p+f*x,c=c*p+h*x,u=u*p+g*x,d=d*p+_*x,p===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],f=s[o+1],h=s[o+2],g=s[o+3];return t[e]=a*g+u*d+l*h-c*f,t[e+1]=l*g+u*f+c*d-a*h,t[e+2]=c*g+u*h+a*f-l*d,t[e+3]=u*g-a*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),f=l(n/2),h=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"YZX":this._x=f*u*d+c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d-f*h*g;break;case"XZY":this._x=f*u*d-c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Mn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Mn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new D,Dm=new ei,mi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zl.copy(n.boundingBox)),Zl.applyMatrix4(t.matrixWorld),this.union(Zl)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Aa),Jl.subVectors(this.max,Aa),xo.subVectors(t.a,Aa),vo.subVectors(t.b,Aa),yo.subVectors(t.c,Aa),qr.subVectors(vo,xo),Yr.subVectors(yo,vo),bs.subVectors(xo,yo);let e=[0,-qr.z,qr.y,0,-Yr.z,Yr.y,0,-bs.z,bs.y,qr.z,0,-qr.x,Yr.z,0,-Yr.x,bs.z,0,-bs.x,-qr.y,qr.x,0,-Yr.y,Yr.x,0,-bs.y,bs.x,0];return!vh(e,xo,vo,yo,Jl)||(e=[1,0,0,0,1,0,0,0,1],!vh(e,xo,vo,yo,Jl))?!1:(Kl.crossVectors(qr,Yr),e=[Kl.x,Kl.y,Kl.z],vh(e,xo,vo,yo,Jl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},mr=[new D,new D,new D,new D,new D,new D,new D,new D],zi=new D,Zl=new mi,xo=new D,vo=new D,yo=new D,qr=new D,Yr=new D,bs=new D,Aa=new D,Jl=new D,Kl=new D,Ss=new D;function vh(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ss.fromArray(r,s);let a=i.x*Math.abs(Ss.x)+i.y*Math.abs(Ss.y)+i.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),u=n.dot(Ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ry=new mi,Ca=new D,yh=new D,ni=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ry.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ca,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(yh)),this.expandByPoint(Ca.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gr=new D,Mh=new D,jl=new D,$r=new D,bh=new D,Ql=new D,Sh=new D,Uc=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gr.copy(this.origin).addScaledVector(this.direction,e),gr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Mh.copy(t).add(e).multiplyScalar(.5),jl.copy(e).sub(t).normalize(),$r.copy(this.origin).sub(Mh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(jl),a=$r.dot(this.direction),l=-$r.dot(jl),c=$r.lengthSq(),u=Math.abs(1-o*o),d,f,h,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){let _=1/u;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Mh).addScaledVector(jl,f),h}intersectSphere(t,e){gr.subVectors(t.center,this.origin);let n=gr.dot(this.direction),i=gr.dot(gr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gr)!==null}intersectTriangle(t,e,n,i,s){bh.subVectors(e,t),Ql.subVectors(n,t),Sh.crossVectors(bh,Ql);let o=this.direction.dot(Sh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$r.subVectors(this.origin,t);let l=a*this.direction.dot(Ql.crossVectors($r,Ql));if(l<0)return null;let c=a*this.direction.dot(bh.cross($r));if(c<0||l+c>o)return null;let u=-a*$r.dot(Sh);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class r{constructor(t,e,n,i,s,o,a,l,c,u,d,f,h,g,_,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,d,f,h,g,_,p)}set(t,e,n,i,s,o,a,l,c,u,d,f,h,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Mo.setFromMatrixColumn(t,0).length(),s=1/Mo.setFromMatrixColumn(t,1).length(),o=1/Mo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=o*u,h=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+h*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,h=l*d,g=c*u,_=c*d;e[0]=f+_*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,h=l*d,g=c*u,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,h=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=g*c-h,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=h*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,h=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-f*d,e[8]=g*d+h,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*d+g,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,h=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+_,e[5]=o*u,e[9]=h*d-g,e[2]=g*d-h,e[6]=a*u,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sy,t,oy)}lookAt(t,e,n){let i=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Zr.crossVectors(n,hi),Zr.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Zr.crossVectors(n,hi)),Zr.normalize(),tc.crossVectors(hi,Zr),i[0]=Zr.x,i[4]=tc.x,i[8]=hi.x,i[1]=Zr.y,i[5]=tc.y,i[9]=hi.y,i[2]=Zr.z,i[6]=tc.z,i[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],v=n[7],x=n[11],E=n[15],w=i[0],S=i[4],C=i[8],b=i[12],M=i[1],I=i[5],U=i[9],V=i[13],G=i[2],j=i[6],W=i[10],Q=i[14],J=i[3],at=i[7],L=i[11],dt=i[15];return s[0]=o*w+a*M+l*G+c*J,s[4]=o*S+a*I+l*j+c*at,s[8]=o*C+a*U+l*W+c*L,s[12]=o*b+a*V+l*Q+c*dt,s[1]=u*w+d*M+f*G+h*J,s[5]=u*S+d*I+f*j+h*at,s[9]=u*C+d*U+f*W+h*L,s[13]=u*b+d*V+f*Q+h*dt,s[2]=g*w+_*M+p*G+m*J,s[6]=g*S+_*I+p*j+m*at,s[10]=g*C+_*U+p*W+m*L,s[14]=g*b+_*V+p*Q+m*dt,s[3]=y*w+v*M+x*G+E*J,s[7]=y*S+v*I+x*j+E*at,s[11]=y*C+v*U+x*W+E*L,s[15]=y*b+v*V+x*Q+E*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+s*l*d-i*c*d-s*a*f+n*c*f+i*a*h-n*l*h)+_*(+e*l*h-e*c*f+s*o*f-i*o*h+i*c*u-s*l*u)+p*(+e*c*d-e*a*h-s*o*d+n*o*h+s*a*u-n*c*u)+m*(-i*a*u-e*l*d+e*a*f+i*o*d-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=d*p*c-_*f*c+_*l*h-a*p*h-d*l*m+a*f*m,v=g*f*c-u*p*c-g*l*h+o*p*h+u*l*m-o*f*m,x=u*_*c-g*d*c+g*a*h-o*_*h-u*a*m+o*d*m,E=g*d*l-u*_*l-g*a*f+o*_*f+u*a*p-o*d*p,w=e*y+n*v+i*x+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=y*S,t[1]=(_*f*s-d*p*s-_*i*h+n*p*h+d*i*m-n*f*m)*S,t[2]=(a*p*s-_*l*s+_*i*c-n*p*c-a*i*m+n*l*m)*S,t[3]=(d*l*s-a*f*s-d*i*c+n*f*c+a*i*h-n*l*h)*S,t[4]=v*S,t[5]=(u*p*s-g*f*s+g*i*h-e*p*h-u*i*m+e*f*m)*S,t[6]=(g*l*s-o*p*s-g*i*c+e*p*c+o*i*m-e*l*m)*S,t[7]=(o*f*s-u*l*s+u*i*c-e*f*c-o*i*h+e*l*h)*S,t[8]=x*S,t[9]=(g*d*s-u*_*s-g*n*h+e*_*h+u*n*m-e*d*m)*S,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*m+e*a*m)*S,t[11]=(u*a*s-o*d*s-u*n*c+e*d*c+o*n*h-e*a*h)*S,t[12]=E*S,t[13]=(u*_*i-g*d*i+g*n*f-e*_*f-u*n*p+e*d*p)*S,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*p-e*a*p)*S,t[15]=(o*d*i-u*a*i+u*n*l-e*d*l-o*n*f+e*a*f)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,g=s*d,_=o*u,p=o*d,m=a*d,y=l*c,v=l*u,x=l*d,E=n.x,w=n.y,S=n.z;return i[0]=(1-(_+m))*E,i[1]=(h+x)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(h-x)*w,i[5]=(1-(f+m))*w,i[6]=(p+y)*w,i[7]=0,i[8]=(g+v)*S,i[9]=(p-y)*S,i[10]=(1-(f+_))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Mo.set(i[0],i[1],i[2]).length(),o=Mo.set(i[4],i[5],i[6]).length(),a=Mo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Bi.copy(this);let c=1/s,u=1/o,d=1/a;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=d,Bi.elements[9]*=d,Bi.elements[10]*=d,e.setFromRotationMatrix(Bi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=br){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),h,g;if(a===br)h=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Pc)h=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=br){let l=this.elements,c=1/(e-t),u=1/(n-i),d=1/(o-s),f=(e+t)*c,h=(n+i)*u,g,_;if(a===br)g=(o+s)*d,_=-2*d;else if(a===Pc)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mo=new D,Bi=new De,sy=new D(0,0,0),oy=new D(1,1,1),Zr=new D,tc=new D,hi=new D,Um=new De,Nm=new ei,rr=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(Mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Um.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Um,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rr.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ay=0,Om=new D,bo=new ei,_r=new De,ec=new D,Ra=new D,ly=new D,cy=new ei,Fm=new D(1,0,0),zm=new D(0,1,0),Bm=new D(0,0,1),km={type:"added"},uy={type:"removed"},So={type:"childadded",child:null},wh={type:"childremoved",child:null},nn=class r extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new rr,n=new ei,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new me}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.multiply(bo),this}rotateOnWorldAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.premultiply(bo),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(zm,t)}rotateZ(t){return this.rotateOnAxis(Bm,t)}translateOnAxis(t,e){return Om.copy(t).applyQuaternion(this.quaternion),this.position.add(Om.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(zm,t)}translateZ(t){return this.translateOnAxis(Bm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ec.copy(t):ec.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(Ra,ec,this.up):_r.lookAt(ec,Ra,this.up),this.quaternion.setFromRotationMatrix(_r),i&&(_r.extractRotation(i.matrixWorld),bo.setFromRotationMatrix(_r),this.quaternion.premultiply(bo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(km),So.child=t,this.dispatchEvent(So),So.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uy),wh.child=t,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_r.multiply(t.parent.matrixWorld)),t.applyMatrix4(_r),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(km),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,ly),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,cy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};nn.DEFAULT_UP=new D(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ki=new D,xr=new D,Th=new D,vr=new D,wo=new D,To=new D,Vm=new D,Eh=new D,Ah=new D,Ch=new D,Rh=new en,Ph=new en,Ih=new en,Qr=class r{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ki.subVectors(t,e),i.cross(ki);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ki.subVectors(i,e),xr.subVectors(n,e),Th.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(xr),l=ki.dot(Th),c=xr.dot(xr),u=xr.dot(Th),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-h-g,g,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vr)===null?!1:vr.x>=0&&vr.y>=0&&vr.x+vr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,vr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vr.x),l.addScaledVector(o,vr.y),l.addScaledVector(a,vr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Rh.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Rh,s.x),o.addScaledVector(Ph,s.y),o.addScaledVector(Ih,s.z),o}static isFrontFacing(t,e,n,i){return ki.subVectors(n,e),xr.subVectors(t,e),ki.cross(xr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),ki.cross(xr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;wo.subVectors(i,n),To.subVectors(s,n),Eh.subVectors(t,n);let l=wo.dot(Eh),c=To.dot(Eh);if(l<=0&&c<=0)return e.copy(n);Ah.subVectors(t,i);let u=wo.dot(Ah),d=To.dot(Ah);if(u>=0&&d<=u)return e.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(wo,o);Ch.subVectors(t,s);let h=wo.dot(Ch),g=To.dot(Ch);if(g>=0&&h<=g)return e.copy(s);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(To,a);let p=u*g-h*d;if(p<=0&&d-u>=0&&h-g>=0)return Vm.subVectors(s,i),a=(d-u)/(d-u+(h-g)),e.copy(i).addScaledVector(Vm,a);let m=1/(p+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(wo,o).addScaledVector(To,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jr={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Lh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Ie.workingColorSpace){if(t=Kv(t,1),e=Mn(e,0,1),n=Mn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Lh(o,s,t+1/3),this.g=Lh(o,s,t),this.b=Lh(o,s,t-1/3)}return Ie.toWorkingColorSpace(this,i),this}setStyle(t,e=In){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=X0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}copyLinearToSRGB(t){return this.r=Bo(t.r),this.g=Bo(t.g),this.b=Bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return Ie.fromWorkingColorSpace(Pn.copy(this),t),Math.round(Mn(Pn.r*255,0,255))*65536+Math.round(Mn(Pn.g*255,0,255))*256+Math.round(Mn(Pn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.fromWorkingColorSpace(Pn.copy(this),e);let n=Pn.r,i=Pn.g,s=Pn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=In){Ie.fromWorkingColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,i=Pn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Jr),this.setHSL(Jr.h+t,Jr.s+e,Jr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jr),t.getHSL(nc);let n=mh(Jr.h,nc.h,e),i=mh(Jr.s,nc.s,e),s=mh(Jr.l,nc.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Gt;Gt.NAMES=X0;var hy=0,Er=class extends ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Sr(),this.name="",this.blending=Fo,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yh,this.blendDst=$h,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fo&&(n.blending=this.blending),this.side!==is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yh&&(n.blendSrc=this.blendSrc),this.blendDst!==$h&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==go&&(n.stencilFail=this.stencilFail),this.stencilZFail!==go&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==go&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gi=class extends Er{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.combine=P0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new D,ic=new ot,Oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Df,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ic.fromBufferAttribute(this,e),ic.applyMatrix3(t),this.setXY(e,ic.x,ic.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ir(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ir(e,this.array)),e}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ir(e,this.array)),e}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ir(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ir(e,this.array)),e}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array),s=ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Df&&(t.usage=this.usage),t}};var Nc=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oc=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Me=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},fy=0,Si=new De,Dh=new nn,Eo=new D,fi=new mi,Pa=new mi,yn=new D,Ge=class r extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W0(t)?Oc:Nc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new me().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Pa.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(fi.min,Pa.min),fi.expandByPoint(yn),yn.addVectors(fi.max,Pa.max),fi.expandByPoint(yn)):(fi.expandByPoint(Pa.min),fi.expandByPoint(Pa.max))}fi.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)yn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(yn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yn.fromBufferAttribute(a,c),l&&(Eo.fromBufferAttribute(t,c),yn.add(Eo)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new D,l[C]=new D;let c=new D,u=new D,d=new D,f=new ot,h=new ot,g=new ot,_=new D,p=new D;function m(C,b,M){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),u.sub(c),d.sub(c),h.sub(f),g.sub(f);let I=1/(h.x*g.y-g.x*h.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(I),p.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(I),a[C].add(_),a[b].add(_),a[M].add(_),l[C].add(p),l[b].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){let M=y[C],I=M.start,U=M.count;for(let V=I,G=I+U;V<G;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new D,x=new D,E=new D,w=new D;function S(C){E.fromBufferAttribute(i,C),w.copy(E);let b=a[C];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(w,b);let I=x.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,b=y.length;C<b;++C){let M=y[C],I=M.start,U=M.count;for(let V=I,G=I+U;V<G;V+=3)S(t.getX(V+0)),S(t.getX(V+1)),S(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,d=new D;if(t)for(let f=0,h=t.count;f<h;f+=3){let g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[h++]}return new Oe(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=t(f,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hm=new De,ws=new Uc,rc=new ni,Gm=new D,sc=new D,oc=new D,ac=new D,Uh=new D,lc=new D,Wm=new D,cc=new D,pe=class extends nn{constructor(t=new Ge,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){lc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Uh.fromBufferAttribute(d,t),o?lc.addScaledVector(Uh,u):lc.addScaledVector(Uh.sub(e),u))}e.add(lc)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),ws.copy(t.ray).recast(t.near),!(rc.containsPoint(ws.origin)===!1&&(ws.intersectSphere(rc,Gm)===null||ws.origin.distanceToSquared(Gm)>(t.far-t.near)**2))&&(Hm.copy(s).invert(),ws.copy(t.ray).applyMatrix4(Hm),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,h.start),v=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=y,E=v;x<E;x+=3){let w=a.getX(x),S=a.getX(x+1),C=a.getX(x+2);i=uc(this,m,t,n,c,u,d,w,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);i=uc(this,o,t,n,c,u,d,y,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,h.start),v=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let x=y,E=v;x<E;x+=3){let w=x,S=x+1,C=x+2;i=uc(this,m,t,n,c,u,d,w,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let p=g,m=_;p<m;p+=3){let y=p,v=p+1,x=p+2;i=uc(this,o,t,n,c,u,d,y,v,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function dy(r,t,e,n,i,s,o,a){let l;if(t.side===Ln?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===is,a),l===null)return null;cc.copy(a),cc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(cc);return c<e.near||c>e.far?null:{distance:c,point:cc.clone(),object:r}}function uc(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,sc),r.getVertexPosition(l,oc),r.getVertexPosition(c,ac);let u=dy(r,t,e,n,sc,oc,ac,Wm);if(u){let d=new D;Qr.getBarycoord(Wm,sc,oc,ac,d),i&&(u.uv=Qr.getInterpolatedAttribute(i,a,l,c,d,new ot)),s&&(u.uv1=Qr.getInterpolatedAttribute(s,a,l,c,d,new ot)),o&&(u.normal=Qr.getInterpolatedAttribute(o,a,l,c,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Qr.getNormal(sc,oc,ac,f.normal),u.face=f,u.barycoord=d}return u}var Ds=class r extends Ge{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(d,2));function g(_,p,m,y,v,x,E,w,S,C,b){let M=x/S,I=E/C,U=x/2,V=E/2,G=w/2,j=S+1,W=C+1,Q=0,J=0,at=new D;for(let L=0;L<W;L++){let dt=L*I-V;for(let Vt=0;Vt<j;Vt++){let ne=Vt*M-U;at[_]=ne*y,at[p]=dt*v,at[m]=G,c.push(at.x,at.y,at.z),at[_]=0,at[p]=0,at[m]=w>0?1:-1,u.push(at.x,at.y,at.z),d.push(Vt/S),d.push(1-L/C),Q+=1}}for(let L=0;L<C;L++)for(let dt=0;dt<S;dt++){let Vt=f+dt+j*L,ne=f+dt+j*(L+1),et=f+(dt+1)+j*(L+1),st=f+(dt+1)+j*L;l.push(Vt,ne,st),l.push(ne,et,st),J+=6}a.addGroup(h,J,b),h+=J,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xo(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Vn(r){let t={};for(let e=0;e<r.length;e++){let n=Xo(r[e]);for(let i in n)t[i]=n[i]}return t}function py(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function q0(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var my={clone:Xo,merge:Vn},gy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_y=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Er{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gy,this.fragmentShader=_y,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xo(t.uniforms),this.uniformsGroups=py(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fc=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=br}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kr=new D,Xm=new ot,qm=new ot,cn=class extends Fc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Uf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uf*2*Math.atan(Math.tan(ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kr.x,Kr.y).multiplyScalar(-t/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kr.x,Kr.y).multiplyScalar(-t/Kr.z)}getViewSize(t,e){return this.getViewBounds(t,Xm,qm),e.subVectors(qm,Xm)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ph*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ao=-90,Co=1,zf=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new cn(Ao,Co,t,e);i.layers=this.layers,this.add(i);let s=new cn(Ao,Co,t,e);s.layers=this.layers,this.add(s);let o=new cn(Ao,Co,t,e);o.layers=this.layers,this.add(o);let a=new cn(Ao,Co,t,e);a.layers=this.layers,this.add(a);let l=new cn(Ao,Co,t,e);l.layers=this.layers,this.add(l);let c=new cn(Ao,Co,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===br)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zc=class extends Qn{constructor(t,e,n,i,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Vo,super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bf=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new zc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ds(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:Xo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:ts});s.uniforms.tEquirect.value=e;let o=new pe(i,s),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=wi),new zf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Nh=new D,xy=new D,vy=new me,Mr=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Nh.subVectors(n,e).cross(xy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Nh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vy.getNormalMatrix(t),i=this.coplanarPoint(Nh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new ni,hc=new D,Wa=class{constructor(t=new Mr,e=new Mr,n=new Mr,i=new Mr,s=new Mr,o=new Mr){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=br){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],d=i[6],f=i[7],h=i[8],g=i[9],_=i[10],p=i[11],m=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,p-h,x-m).normalize(),n[1].setComponents(l+s,f+c,p+h,x+m).normalize(),n[2].setComponents(l+o,f+u,p+g,x+y).normalize(),n[3].setComponents(l-o,f-u,p-g,x-y).normalize(),n[4].setComponents(l-a,f-d,p-_,x-v).normalize(),e===br)n[5].setComponents(l+a,f+d,p+_,x+v).normalize();else if(e===Pc)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(hc.x=i.normal.x>0?t.max.x:t.min.x,hc.y=i.normal.y>0?t.max.y:t.min.y,hc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Y0(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function yy(r){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],_=d[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let _=d[h];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var rn=class r extends Ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,f=e/l,h=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let v=0;v<c;v++){let x=v*d-s;g.push(x,-y,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let v=y+c*m,x=y+c*(m+1),E=y+1+c*(m+1),w=y+1+c*m;h.push(v,x,w),h.push(x,E,w)}this.setIndex(h),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},My=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,by=`#ifdef USE_ALPHAHASH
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
#endif`,Sy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ty=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ay=`#ifdef USE_AOMAP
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
#endif`,Cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ry=`#ifdef USE_BATCHING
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
#endif`,Py=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ly=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uy=`#ifdef USE_IRIDESCENCE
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
#endif`,Ny=`#ifdef USE_BUMPMAP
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
#endif`,Oy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wy=`#define PI 3.141592653589793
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
} // validated`,Xy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qy=`vec3 transformedNormal = objectNormal;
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
#endif`,Yy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ky="gl_FragColor = linearToOutputTexel( gl_FragColor );",jy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qy=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,r1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f1=`uniform bool receiveShadow;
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
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x1=`PhysicalMaterial material;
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
#endif`,v1=`struct PhysicalMaterial {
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
}`,y1=`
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,I1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,G1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sM=`float getShadowMask() {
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
}`,oM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MM=`uniform sampler2D t2D;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`#include <common>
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
}`,AM=`#if DEPTH_PACKING == 3200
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,CM=`#define DISTANCE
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
}`,RM=`#define DISTANCE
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`uniform float scale;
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
}`,DM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,NM=`uniform vec3 diffuse;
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
}`,OM=`#define LAMBERT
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
}`,FM=`#define LAMBERT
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
}`,zM=`#define MATCAP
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
}`,BM=`#define MATCAP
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
}`,kM=`#define NORMAL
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
}`,VM=`#define NORMAL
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
}`,HM=`#define PHONG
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
}`,GM=`#define PHONG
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
}`,WM=`#define STANDARD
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
}`,XM=`#define STANDARD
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
}`,qM=`#define TOON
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
}`,YM=`#define TOON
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
}`,$M=`uniform float size;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,JM=`#include <common>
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
}`,KM=`uniform vec3 color;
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
}`,jM=`uniform float rotation;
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
}`,QM=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:My,alphahash_pars_fragment:by,alphamap_fragment:Sy,alphamap_pars_fragment:wy,alphatest_fragment:Ty,alphatest_pars_fragment:Ey,aomap_fragment:Ay,aomap_pars_fragment:Cy,batching_pars_vertex:Ry,batching_vertex:Py,begin_vertex:Iy,beginnormal_vertex:Ly,bsdfs:Dy,iridescence_fragment:Uy,bumpmap_pars_fragment:Ny,clipping_planes_fragment:Oy,clipping_planes_pars_fragment:Fy,clipping_planes_pars_vertex:zy,clipping_planes_vertex:By,color_fragment:ky,color_pars_fragment:Vy,color_pars_vertex:Hy,color_vertex:Gy,common:Wy,cube_uv_reflection_fragment:Xy,defaultnormal_vertex:qy,displacementmap_pars_vertex:Yy,displacementmap_vertex:$y,emissivemap_fragment:Zy,emissivemap_pars_fragment:Jy,colorspace_fragment:Ky,colorspace_pars_fragment:jy,envmap_fragment:Qy,envmap_common_pars_fragment:t1,envmap_pars_fragment:e1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:r1,fog_pars_vertex:s1,fog_fragment:o1,fog_pars_fragment:a1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:h1,lights_pars_begin:f1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:_1,lights_physical_fragment:x1,lights_physical_pars_fragment:v1,lights_fragment_begin:y1,lights_fragment_maps:M1,lights_fragment_end:b1,logdepthbuf_fragment:S1,logdepthbuf_pars_fragment:w1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:E1,map_fragment:A1,map_pars_fragment:C1,map_particle_fragment:R1,map_particle_pars_fragment:P1,metalnessmap_fragment:I1,metalnessmap_pars_fragment:L1,morphinstance_vertex:D1,morphcolor_vertex:U1,morphnormal_vertex:N1,morphtarget_pars_vertex:O1,morphtarget_vertex:F1,normal_fragment_begin:z1,normal_fragment_maps:B1,normal_pars_fragment:k1,normal_pars_vertex:V1,normal_vertex:H1,normalmap_pars_fragment:G1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:q1,iridescence_pars_fragment:Y1,opaque_fragment:$1,packing:Z1,premultiplied_alpha_fragment:J1,project_vertex:K1,dithering_fragment:j1,dithering_pars_fragment:Q1,roughnessmap_fragment:tM,roughnessmap_pars_fragment:eM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:rM,shadowmask_pars_fragment:sM,skinbase_vertex:oM,skinning_pars_vertex:aM,skinning_vertex:lM,skinnormal_vertex:cM,specularmap_fragment:uM,specularmap_pars_fragment:hM,tonemapping_fragment:fM,tonemapping_pars_fragment:dM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:_M,uv_vertex:xM,worldpos_vertex:vM,background_vert:yM,background_frag:MM,backgroundCube_vert:bM,backgroundCube_frag:SM,cube_vert:wM,cube_frag:TM,depth_vert:EM,depth_frag:AM,distanceRGBA_vert:CM,distanceRGBA_frag:RM,equirect_vert:PM,equirect_frag:IM,linedashed_vert:LM,linedashed_frag:DM,meshbasic_vert:UM,meshbasic_frag:NM,meshlambert_vert:OM,meshlambert_frag:FM,meshmatcap_vert:zM,meshmatcap_frag:BM,meshnormal_vert:kM,meshnormal_frag:VM,meshphong_vert:HM,meshphong_frag:GM,meshphysical_vert:WM,meshphysical_frag:XM,meshtoon_vert:qM,meshtoon_frag:YM,points_vert:$M,points_frag:ZM,shadow_vert:JM,shadow_frag:KM,sprite_vert:jM,sprite_frag:QM},Nt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},nr={basic:{uniforms:Vn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Vn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Vn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Vn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Vn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Vn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Vn([Nt.points,Nt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Vn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Vn([Nt.common,Nt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Vn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Vn([Nt.sprite,Nt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Vn([Nt.common,Nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Vn([Nt.lights,Nt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};nr.physical={uniforms:Vn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var fc={r:0,b:0,g:0},Es=new rr,tb=new De;function eb(r,t,e,n,i,s,o){let a=new Gt(0),l=s===!0?0:1,c,u,d=null,f=0,h=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1,x=g(y);x===null?m(a,l):x&&x.isColor&&(m(x,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===jc)?(u===void 0&&(u=new pe(new Ds(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Xo(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Es.copy(v.backgroundRotation),Es.x*=-1,Es.y*=-1,Es.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tb.makeRotationFromEuler(Es)),u.material.toneMapped=Ie.getTransfer(x.colorSpace)!==Be,(d!==x||f!==x.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,d=x,f=x.version,h=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new pe(new rn(2,2),new mn({name:"BackgroundMaterial",uniforms:Xo(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,h=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(fc,q0(r)),n.buffers.color.setClear(fc.r,fc.g,fc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p}}function nb(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(M,I,U,V,G){let j=!1,W=d(V,U,I);s!==W&&(s=W,c(s.object)),j=h(M,V,U,G),j&&g(M,V,U,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,x(M,I,U,V),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function u(M){return r.deleteVertexArray(M)}function d(M,I,U){let V=U.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let j=G[I.id];j===void 0&&(j={},G[I.id]=j);let W=j[V];return W===void 0&&(W=f(l()),j[V]=W),W}function f(M){let I=[],U=[],V=[];for(let G=0;G<e;G++)I[G]=0,U[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:V,object:M,attributes:{},index:null}}function h(M,I,U,V){let G=s.attributes,j=I.attributes,W=0,Q=U.getAttributes();for(let J in Q)if(Q[J].location>=0){let L=G[J],dt=j[J];if(dt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),L===void 0||L.attribute!==dt||dt&&L.data!==dt.data)return!0;W++}return s.attributesNum!==W||s.index!==V}function g(M,I,U,V){let G={},j=I.attributes,W=0,Q=U.getAttributes();for(let J in Q)if(Q[J].location>=0){let L=j[J];L===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(L=M.instanceColor));let dt={};dt.attribute=L,L&&L.data&&(dt.data=L.data),G[J]=dt,W++}s.attributes=G,s.attributesNum=W,s.index=V}function _(){let M=s.newAttributes;for(let I=0,U=M.length;I<U;I++)M[I]=0}function p(M){m(M,0)}function m(M,I){let U=s.newAttributes,V=s.enabledAttributes,G=s.attributeDivisors;U[M]=1,V[M]===0&&(r.enableVertexAttribArray(M),V[M]=1),G[M]!==I&&(r.vertexAttribDivisor(M,I),G[M]=I)}function y(){let M=s.newAttributes,I=s.enabledAttributes;for(let U=0,V=I.length;U<V;U++)I[U]!==M[U]&&(r.disableVertexAttribArray(U),I[U]=0)}function v(M,I,U,V,G,j,W){W===!0?r.vertexAttribIPointer(M,I,U,G,j):r.vertexAttribPointer(M,I,U,V,G,j)}function x(M,I,U,V){_();let G=V.attributes,j=U.getAttributes(),W=I.defaultAttributeValues;for(let Q in j){let J=j[Q];if(J.location>=0){let at=G[Q];if(at===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){let L=at.normalized,dt=at.itemSize,Vt=t.get(at);if(Vt===void 0)continue;let ne=Vt.buffer,et=Vt.type,st=Vt.bytesPerElement,wt=et===r.INT||et===r.UNSIGNED_INT||at.gpuType===bd;if(at.isInterleavedBufferAttribute){let ct=at.data,bt=ct.stride,Ot=at.offset;if(ct.isInstancedInterleavedBuffer){for(let K=0;K<J.locationSize;K++)m(J.location+K,ct.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let K=0;K<J.locationSize;K++)p(J.location+K);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let K=0;K<J.locationSize;K++)v(J.location+K,dt/J.locationSize,et,L,bt*st,(Ot+dt/J.locationSize*K)*st,wt)}else{if(at.isInstancedBufferAttribute){for(let ct=0;ct<J.locationSize;ct++)m(J.location+ct,at.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ct=0;ct<J.locationSize;ct++)p(J.location+ct);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let ct=0;ct<J.locationSize;ct++)v(J.location+ct,dt/J.locationSize,et,L,dt*st,dt/J.locationSize*ct*st,wt)}}else if(W!==void 0){let L=W[Q];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(J.location,L);break;case 3:r.vertexAttrib3fv(J.location,L);break;case 4:r.vertexAttrib4fv(J.location,L);break;default:r.vertexAttrib1fv(J.location,L)}}}}y()}function E(){C();for(let M in n){let I=n[M];for(let U in I){let V=I[U];for(let G in V)u(V[G].object),delete V[G];delete I[U]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let U in I){let V=I[U];for(let G in V)u(V[G].object),delete V[G];delete I[U]}delete n[M.id]}function S(M){for(let I in n){let U=n[I];if(U[M.id]===void 0)continue;let V=U[M.id];for(let G in V)u(V[G].object),delete V[G];delete U[M.id]}}function C(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function ib(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(r.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];e.update(h,n,1)}function l(c,u,d,f){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rb(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==di&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let C=S===Rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Tr&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ti&&!C)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function sb(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Mr,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=r.get(d);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{let y=s?0:n,v=y*4,x=m.clippingState||null;l.value=x,x=u(g,f,v,h);for(let E=0;E!==v;++E)x[E]=e[E];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,h,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=h+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=h;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function ob(r){let t=new WeakMap;function e(o,a){return a===nf?o.mapping=Vo:a===rf&&(o.mapping=Ho),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===nf||a===rf)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bf(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var qo=class extends Fc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},No=4,Ym=[.125,.215,.35,.446,.526,.582],Ps=20,Oh=new qo,$m=new Gt,Fh=null,zh=0,Bh=0,kh=!1,Cs=(1+Math.sqrt(5))/2,Ro=1/Cs,Zm=[new D(-Cs,Ro,0),new D(Cs,Ro,0),new D(-Ro,0,Cs),new D(Ro,0,Cs),new D(0,Cs,-Ro),new D(0,Cs,Ro),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Fh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fh,zh,Bh),this._renderer.xr.enabled=kh,t.scissorTest=!1,dc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vo||t.mapping===Ho?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Rr,format:di,colorSpace:jo,depthBuffer:!1},i=Jm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jm(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ab(s)),this._blurMaterial=lb(s,t,e)}return i}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,Oh)}_sceneToCubeUV(t,e,n,i){let a=new cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor($m),u.toneMapping=es,u.autoClear=!1;let h=new gi({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),g=new pe(new Ds,h),_=!1,p=t.background;p?p.isColor&&(h.color.copy(p),t.background=null,_=!0):(h.color.copy($m),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;dc(i,y*v,m>2?v:0,v,v),u.setRenderTarget(i),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Vo||t.mapping===Ho;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;dc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Oh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zm[(i-s-1)%Zm.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new pe(this._lodPlanes[i],c),f=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Ps-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):Ps;p>Ps&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ps}`);let m=[],y=0;for(let S=0;S<Ps;++S){let C=S/_,b=Math.exp(-C*C/2);m.push(b),S===0?y+=b:S<p&&(y+=2*b)}for(let S=0;S<m.length;S++)m[S]=m[S]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[i],E=3*x*(i>v-No?i-v+No:0),w=4*(this._cubeSize-x);dc(e,E,w,3*x,2*x),l.setRenderTarget(e),l.render(d,Oh)}};function ab(r){let t=[],e=[],n=[],i=r,s=r-No+1+Ym.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-No?l=Ym[o-r+No-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*h),v=new Float32Array(p*g*h),x=new Float32Array(m*g*h);for(let w=0;w<h;w++){let S=w%3*2/3-1,C=w>2?0:-1,b=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];y.set(b,_*g*w),v.set(f,p*g*w);let M=[w,w,w,w,w,w];x.set(M,m*g*w)}let E=new Ge;E.setAttribute("position",new Oe(y,_)),E.setAttribute("uv",new Oe(v,p)),E.setAttribute("faceIndex",new Oe(x,m)),t.push(E),i>No&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jm(r,t,e){let n=new ti(r,t,e);return n.texture.mapping=jc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dc(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function lb(r,t,e){let n=new Float32Array(Ps),i=new D(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pd(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Km(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pd(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function jm(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Pd(){return`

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
	`}function cb(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===nf||l===rf,u=l===Vo||l===Ho;if(c||u){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yo(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&i(h)?(e===null&&(e=new Yo(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ub(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Oa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function hb(r,t,e,n){let i={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete i[f.id];let h=s.get(f);h&&(t.remove(h),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)t.update(f[g],r.ARRAY_BUFFER);let h=d.morphAttributes;for(let g in h){let _=h[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],r.ARRAY_BUFFER)}}function c(d){let f=[],h=d.index,g=d.attributes.position,_=0;if(h!==null){let y=h.array;_=h.version;for(let v=0,x=y.length;v<x;v+=3){let E=y[v+0],w=y[v+1],S=y[v+2];f.push(E,w,w,S,S,E)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let E=v+0,w=v+1,S=v+2;f.push(E,w,w,S,S,E)}}else return;let p=new(W0(f)?Oc:Nc)(f,1);p.version=_;let m=s.get(d);m&&t.remove(m),s.set(d,p)}function u(d){let f=s.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function fb(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){r.drawElements(n,h,s,f*o),e.update(h,n,1)}function c(f,h,g){g!==0&&(r.drawElementsInstanced(n,h,s,f*o,g),e.update(h,n,g))}function u(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=h[m];e.update(p,n,1)}function d(f,h,g,_){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,h[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,h,0,s,f,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=h[y]*_[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function db(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function pb(r,t,e){let n=new WeakMap,i=new en;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let b=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;h===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*E*4*d),S=new Dc(w,x,E,d);S.type=Ti,S.needsUpdate=!0;let C=v*4;for(let M=0;M<d;M++){let I=p[M],U=m[M],V=y[M],G=x*E*4*M;for(let j=0;j<I.count;j++){let W=j*C;h===!0&&(i.fromBufferAttribute(I,j),w[G+W+0]=i.x,w[G+W+1]=i.y,w[G+W+2]=i.z,w[G+W+3]=0),g===!0&&(i.fromBufferAttribute(U,j),w[G+W+4]=i.x,w[G+W+5]=i.y,w[G+W+6]=i.z,w[G+W+7]=0),_===!0&&(i.fromBufferAttribute(V,j),w[G+W+8]=i.x,w[G+W+9]=i.y,w[G+W+10]=i.z,w[G+W+11]=V.itemSize===4?i.w:1)}}f={count:d,texture:S,size:new ot(x,E)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function mb(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var $o=class extends Qn{constructor(t,e,n,i,s,o,a,l,c,u=zo){if(u!==zo&&u!==Wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===zo&&(n=Ls),n===void 0&&u===Wo&&(n=Go),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pi,this.minFilter=l!==void 0?l:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$0=new Qn,Qm=new $o(1,1),Z0=new Dc,J0=new Ff,K0=new zc,t0=[],e0=[],n0=new Float32Array(16),i0=new Float32Array(9),r0=new Float32Array(4);function Qo(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=t0[i];if(s===void 0&&(s=new Float32Array(i),t0[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function gn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function _n(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function eu(r,t){let e=e0[t];e===void 0&&(e=new Int32Array(t),e0[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function gb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function _b(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2fv(this.addr,t),_n(e,t)}}function xb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;r.uniform3fv(this.addr,t),_n(e,t)}}function vb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4fv(this.addr,t),_n(e,t)}}function yb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;r0.set(n),r.uniformMatrix2fv(this.addr,!1,r0),_n(e,n)}}function Mb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;i0.set(n),r.uniformMatrix3fv(this.addr,!1,i0),_n(e,n)}}function bb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;n0.set(n),r.uniformMatrix4fv(this.addr,!1,n0),_n(e,n)}}function Sb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function wb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2iv(this.addr,t),_n(e,t)}}function Tb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3iv(this.addr,t),_n(e,t)}}function Eb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4iv(this.addr,t),_n(e,t)}}function Ab(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Cb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2uiv(this.addr,t),_n(e,t)}}function Rb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3uiv(this.addr,t),_n(e,t)}}function Pb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4uiv(this.addr,t),_n(e,t)}}function Ib(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Qm.compareFunction=G0,s=Qm):s=$0,e.setTexture2D(t||s,i)}function Lb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||J0,i)}function Db(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||K0,i)}function Ub(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Z0,i)}function Nb(r){switch(r){case 5126:return gb;case 35664:return _b;case 35665:return xb;case 35666:return vb;case 35674:return yb;case 35675:return Mb;case 35676:return bb;case 5124:case 35670:return Sb;case 35667:case 35671:return wb;case 35668:case 35672:return Tb;case 35669:case 35673:return Eb;case 5125:return Ab;case 36294:return Cb;case 36295:return Rb;case 36296:return Pb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Ub}}function Ob(r,t){r.uniform1fv(this.addr,t)}function Fb(r,t){let e=Qo(t,this.size,2);r.uniform2fv(this.addr,e)}function zb(r,t){let e=Qo(t,this.size,3);r.uniform3fv(this.addr,e)}function Bb(r,t){let e=Qo(t,this.size,4);r.uniform4fv(this.addr,e)}function kb(r,t){let e=Qo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Vb(r,t){let e=Qo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Hb(r,t){let e=Qo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Gb(r,t){r.uniform1iv(this.addr,t)}function Wb(r,t){r.uniform2iv(this.addr,t)}function Xb(r,t){r.uniform3iv(this.addr,t)}function qb(r,t){r.uniform4iv(this.addr,t)}function Yb(r,t){r.uniform1uiv(this.addr,t)}function $b(r,t){r.uniform2uiv(this.addr,t)}function Zb(r,t){r.uniform3uiv(this.addr,t)}function Jb(r,t){r.uniform4uiv(this.addr,t)}function Kb(r,t,e){let n=this.cache,i=t.length,s=eu(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||$0,s[o])}function jb(r,t,e){let n=this.cache,i=t.length,s=eu(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||J0,s[o])}function Qb(r,t,e){let n=this.cache,i=t.length,s=eu(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||K0,s[o])}function tS(r,t,e){let n=this.cache,i=t.length,s=eu(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Z0,s[o])}function eS(r){switch(r){case 5126:return Ob;case 35664:return Fb;case 35665:return zb;case 35666:return Bb;case 35674:return kb;case 35675:return Vb;case 35676:return Hb;case 5124:case 35670:return Gb;case 35667:case 35671:return Wb;case 35668:case 35672:return Xb;case 35669:case 35673:return qb;case 5125:return Yb;case 36294:return $b;case 36295:return Zb;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Qb;case 36289:case 36303:case 36311:case 36292:return tS}}var kf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nb(e.type)}},Vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eS(e.type)}},Hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function s0(r,t){r.seq.push(t),r.map[t.id]=t}function nS(r,t,e){let n=r.name,i=n.length;for(Vh.lastIndex=0;;){let s=Vh.exec(n),o=Vh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){s0(e,c===void 0?new kf(a,r,t):new Vf(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Hf(a),s0(e,d)),e=d}}}var ko=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);nS(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function o0(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var iS=37297,rS=0;function sS(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var a0=new me;function oS(r){Ie._getMatrix(a0,Ie.workingColorSpace,r);let t=`mat3( ${a0.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(r)){case Qc:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function l0(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+sS(r.getShaderSource(t),o)}else return i}function aS(r,t){let e=oS(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lS(r,t){let e;switch(t){case Nv:e="Linear";break;case Ov:e="Reinhard";break;case Fv:e="Cineon";break;case zv:e="ACESFilmic";break;case kv:e="AgX";break;case Md:e="Neutral";break;case Bv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pc=new D;function cS(){Ie.getLuminanceCoefficients(pc);let r=pc.x.toFixed(4),t=pc.y.toFixed(4),e=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function hS(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fS(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Fa(r){return r!==""}function c0(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function u0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(r){return r.replace(dS,mS)}var pS=new Map;function mS(r,t){let e=_e[t];if(e===void 0){let n=pS.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Gf(e)}var gS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(r){return r.replace(gS,_S)}function _S(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function f0(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function xS(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===R0?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===yd?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===yr&&(t="SHADOWMAP_TYPE_VSM"),t}function vS(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Vo:case Ho:t="ENVMAP_TYPE_CUBE";break;case jc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yS(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Ho&&(t="ENVMAP_MODE_REFRACTION"),t}function MS(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case P0:t="ENVMAP_BLENDING_MULTIPLY";break;case Dv:t="ENVMAP_BLENDING_MIX";break;case Uv:t="ENVMAP_BLENDING_ADD";break}return t}function bS(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function SS(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=xS(e),c=vS(e),u=yS(e),d=MS(e),f=bS(e),h=uS(e),g=hS(s),_=i.createProgram(),p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(p=[f0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[f0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?_e.tonemapping_pars_fragment:"",e.toneMapping!==es?lS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,aS("linearToOutputTexel",e.outputColorSpace),cS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),o=Gf(o),o=c0(o,e),o=u0(o,e),a=Gf(a),a=c0(a,e),a=u0(a,e),o=h0(o),a=h0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Em?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+p+o,x=y+m+a,E=o0(i,i.VERTEX_SHADER,v),w=o0(i,i.FRAGMENT_SHADER,x);i.attachShader(_,E),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(I){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(_).trim(),V=i.getShaderInfoLog(E).trim(),G=i.getShaderInfoLog(w).trim(),j=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,E,w);else{let Q=l0(i,E,"vertex"),J=l0(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+Q+`
`+J)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(V===""||G==="")&&(W=!1);W&&(I.diagnostics={runnable:j,programLog:U,vertexShader:{log:V,prefix:p},fragmentShader:{log:G,prefix:m}})}i.deleteShader(E),i.deleteShader(w),C=new ko(i,_),b=fS(i,_)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,iS)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rS++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var wS=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xf(t),e.set(t,n)),n}},Xf=class{constructor(t){this.id=wS++,this.code=t,this.usedTimes=0}};function TS(r,t,e,n,i,s,o){let a=new Ga,l=new Wf,c=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,I,U,V){let G=U.fog,j=V.geometry,W=b.isMeshStandardMaterial?U.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),J=Q&&Q.mapping===jc?Q.image.height:null,at=g[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let L=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dt=L!==void 0?L.length:0,Vt=0;j.morphAttributes.position!==void 0&&(Vt=1),j.morphAttributes.normal!==void 0&&(Vt=2),j.morphAttributes.color!==void 0&&(Vt=3);let ne,et,st,wt;if(at){let Lt=nr[at];ne=Lt.vertexShader,et=Lt.fragmentShader}else ne=b.vertexShader,et=b.fragmentShader,l.update(b),st=l.getVertexShaderID(b),wt=l.getFragmentShaderID(b);let ct=r.getRenderTarget(),bt=r.state.buffers.depth.getReversed(),Ot=V.isInstancedMesh===!0,K=V.isBatchedMesh===!0,ut=!!b.map,B=!!b.matcap,k=!!Q,P=!!b.aoMap,gt=!!b.lightMap,it=!!b.bumpMap,F=!!b.normalMap,ht=!!b.displacementMap,Ut=!!b.emissiveMap,_t=!!b.metalnessMap,R=!!b.roughnessMap,T=b.anisotropy>0,q=b.clearcoat>0,X=b.dispersion>0,Y=b.iridescence>0,nt=b.sheen>0,St=b.transmission>0,vt=T&&!!b.anisotropyMap,Tt=q&&!!b.clearcoatMap,Xt=q&&!!b.clearcoatNormalMap,pt=q&&!!b.clearcoatRoughnessMap,yt=Y&&!!b.iridescenceMap,Jt=Y&&!!b.iridescenceThicknessMap,Zt=nt&&!!b.sheenColorMap,Rt=nt&&!!b.sheenRoughnessMap,se=!!b.specularMap,te=!!b.specularColorMap,xe=!!b.specularIntensityMap,N=St&&!!b.transmissionMap,At=St&&!!b.thicknessMap,tt=!!b.gradientMap,rt=!!b.alphaMap,Et=b.alphaTest>0,Pt=!!b.alphaHash,ee=!!b.extensions,ge=es;b.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ge=r.toneMapping);let Xe={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:ne,fragmentShader:et,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:wt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:K,batchingColor:K&&V._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&V.instanceColor!==null,instancingMorph:Ot&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:jo,alphaToCoverage:!!b.alphaToCoverage,map:ut,matcap:B,envMap:k,envMapMode:k&&Q.mapping,envMapCubeUVHeight:J,aoMap:P,lightMap:gt,bumpMap:it,normalMap:F,displacementMap:f&&ht,emissiveMap:Ut,normalMapObjectSpace:F&&b.normalMapType===Gv,normalMapTangentSpace:F&&b.normalMapType===V0,metalnessMap:_t,roughnessMap:R,anisotropy:T,anisotropyMap:vt,clearcoat:q,clearcoatMap:Tt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:pt,dispersion:X,iridescence:Y,iridescenceMap:yt,iridescenceThicknessMap:Jt,sheen:nt,sheenColorMap:Zt,sheenRoughnessMap:Rt,specularMap:se,specularColorMap:te,specularIntensityMap:xe,transmission:St,transmissionMap:N,thicknessMap:At,gradientMap:tt,opaque:b.transparent===!1&&b.blending===Fo&&b.alphaToCoverage===!1,alphaMap:rt,alphaTest:Et,alphaHash:Pt,combine:b.combine,mapUv:ut&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:gt&&_(b.lightMap.channel),bumpMapUv:it&&_(b.bumpMap.channel),normalMapUv:F&&_(b.normalMap.channel),displacementMapUv:ht&&_(b.displacementMap.channel),emissiveMapUv:Ut&&_(b.emissiveMap.channel),metalnessMapUv:_t&&_(b.metalnessMap.channel),roughnessMapUv:R&&_(b.roughnessMap.channel),anisotropyMapUv:vt&&_(b.anisotropyMap.channel),clearcoatMapUv:Tt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&_(b.sheenRoughnessMap.channel),specularMapUv:se&&_(b.specularMap.channel),specularColorMapUv:te&&_(b.specularColorMap.channel),specularIntensityMapUv:xe&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:At&&_(b.thicknessMap.channel),alphaMapUv:rt&&_(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(F||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!j.attributes.uv&&(ut||rt),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:bt,skinning:V.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Vt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:ge,decodeVideoTexture:ut&&b.map.isVideoTexture===!0&&Ie.getTransfer(b.map.colorSpace)===Be,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(b.emissiveMap.colorSpace)===Be,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tn,flipSided:b.side===Ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ee&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&b.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],I;if(M){let U=nr[M];I=my.clone(U.uniforms)}else I=b.uniforms;return I}function E(b,M){let I;for(let U=0,V=u.length;U<V;U++){let G=u[U];if(G.cacheKey===M){I=G,++I.usedTimes;break}}return I===void 0&&(I=new SS(r,M,b,s),u.push(I)),I}function w(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function S(b){l.remove(b)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:u,dispose:C}}function ES(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function AS(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function d0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function p0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,f,h,g,_,p){let m=r[t];return m===void 0?(m={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},r[t]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=h,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),t++,m}function a(d,f,h,g,_,p){let m=o(d,f,h,g,_,p);h.transmission>0?n.push(m):h.transparent===!0?i.push(m):e.push(m)}function l(d,f,h,g,_,p){let m=o(d,f,h,g,_,p);h.transmission>0?n.unshift(m):h.transparent===!0?i.unshift(m):e.unshift(m)}function c(d,f){e.length>1&&e.sort(d||AS),n.length>1&&n.sort(f||d0),i.length>1&&i.sort(f||d0)}function u(){for(let d=t,f=r.length;d<f;d++){let h=r[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function CS(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new p0,r.set(n,[o])):i>=s.length?(o=new p0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function RS(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Gt};break;case"SpotLight":e={position:new D,direction:new D,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function PS(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var IS=0;function LS(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function DS(r){let t=new RS,e=PS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,s=new De,o=new De;function a(c){let u=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,g=0,_=0,p=0,m=0,y=0,v=0,x=0,E=0,w=0,S=0;c.sort(LS);for(let b=0,M=c.length;b<M;b++){let I=c[b],U=I.color,V=I.intensity,G=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*V,d+=U.g*V,f+=U.b*V;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],V);S++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,J=e.get(I);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,n.directionalShadow[h]=J,n.directionalShadowMap[h]=j,n.directionalShadowMatrix[h]=I.shadow.matrix,y++}n.directional[h]=W,h++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(U).multiplyScalar(V),W.distance=G,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;let Q=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,Q.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=Q.matrix,I.castShadow){let J=e.get(I);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=j,x++}_++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(U).multiplyScalar(V),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=W,p++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let Q=I.shadow,J=e.get(I);J.shadowIntensity=Q.intensity,J.shadowBias=Q.bias,J.shadowNormalBias=Q.normalBias,J.shadowRadius=Q.radius,J.shadowMapSize=Q.mapSize,J.shadowCameraNear=Q.camera.near,J.shadowCameraFar=Q.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(V),W.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[m]=W,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==h||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==S)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,C.directionalLength=h,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=S,n.version=IS++)}function l(c,u){let d=0,f=0,h=0,g=0,_=0,p=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let v=c[m];if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(v.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function m0(r){let t=new DS(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function US(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new m0(r),t.set(i,[a])):s>=o.length?(a=new m0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xa=class extends Er{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qf=class extends Er{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},NS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OS=`uniform sampler2D shadow_pass;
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
}`;function FS(r,t,e){let n=new Wa,i=new ot,s=new ot,o=new en,a=new Xa({depthPacking:Rd}),l=new qf,c={},u=e.maxTextureSize,d={[is]:Ln,[Ln]:is,[Tn]:Tn},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:NS,fragmentShader:OS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=R0;let m=this.type;this.render=function(w,S,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let b=r.getRenderTarget(),M=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),U=r.state;U.setBlending(ts),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=m!==yr&&this.type===yr,G=m===yr&&this.type!==yr;for(let j=0,W=w.length;j<W;j++){let Q=w[j],J=Q.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);let at=J.getFrameExtents();if(i.multiply(at),s.copy(J.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/at.x),i.x=s.x*at.x,J.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/at.y),i.y=s.y*at.y,J.mapSize.y=s.y)),J.map===null||V===!0||G===!0){let dt=this.type!==yr?{minFilter:pi,magFilter:pi}:{};J.map!==null&&J.map.dispose(),J.map=new ti(i.x,i.y,dt),J.map.texture.name=Q.name+".shadowMap",J.camera.updateProjectionMatrix()}r.setRenderTarget(J.map),r.clear();let L=J.getViewportCount();for(let dt=0;dt<L;dt++){let Vt=J.getViewport(dt);o.set(s.x*Vt.x,s.y*Vt.y,s.x*Vt.z,s.y*Vt.w),U.viewport(o),J.updateMatrices(Q,dt),n=J.getFrustum(),x(S,C,J.camera,Q,this.type)}J.isPointLightShadow!==!0&&this.type===yr&&y(J,C),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(b,M,I)};function y(w,S){let C=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ti(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(S,null,C,f,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(S,null,C,h,_,null)}function v(w,S,C,b){let M=null,I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let U=M.uuid,V=S.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let j=G[V];j===void 0&&(j=M.clone(),G[V]=j,S.addEventListener("dispose",E)),M=j}if(M.visible=S.visible,M.wireframe=S.wireframe,b===yr?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=r.properties.get(M);U.light=C}return M}function x(w,S,C,b,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===yr)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let V=t.update(w),G=w.material;if(Array.isArray(G)){let j=V.groups;for(let W=0,Q=j.length;W<Q;W++){let J=j[W],at=G[J.materialIndex];if(at&&at.visible){let L=v(w,at,b,M);w.onBeforeShadow(r,w,S,C,V,L,J),r.renderBufferDirect(C,null,V,L,w,J),w.onAfterShadow(r,w,S,C,V,L,J)}}}else if(G.visible){let j=v(w,G,b,M);w.onBeforeShadow(r,w,S,C,V,j,null),r.renderBufferDirect(C,null,V,j,w,null),w.onAfterShadow(r,w,S,C,V,j,null)}}let U=w.children;for(let V=0,G=U.length;V<G;V++)x(U[V],S,C,b,M)}function E(w){w.target.removeEventListener("dispose",E);for(let C in c){let b=c[C],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var zS={[Zh]:Jh,[Kh]:tf,[jh]:ef,[rs]:Qh,[Jh]:Zh,[tf]:Kh,[ef]:jh,[Qh]:rs};function BS(r,t){function e(){let N=!1,At=new en,tt=null,rt=new en(0,0,0,0);return{setMask:function(Et){tt!==Et&&!N&&(r.colorMask(Et,Et,Et,Et),tt=Et)},setLocked:function(Et){N=Et},setClear:function(Et,Pt,ee,ge,Xe){Xe===!0&&(Et*=ge,Pt*=ge,ee*=ge),At.set(Et,Pt,ee,ge),rt.equals(At)===!1&&(r.clearColor(Et,Pt,ee,ge),rt.copy(At))},reset:function(){N=!1,tt=null,rt.set(-1,0,0,0)}}}function n(){let N=!1,At=!1,tt=null,rt=null,Et=null;return{setReversed:function(Pt){if(At!==Pt){let ee=t.get("EXT_clip_control");At?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let ge=Et;Et=null,this.setClear(ge)}At=Pt},getReversed:function(){return At},setTest:function(Pt){Pt?ct(r.DEPTH_TEST):bt(r.DEPTH_TEST)},setMask:function(Pt){tt!==Pt&&!N&&(r.depthMask(Pt),tt=Pt)},setFunc:function(Pt){if(At&&(Pt=zS[Pt]),rt!==Pt){switch(Pt){case Zh:r.depthFunc(r.NEVER);break;case Jh:r.depthFunc(r.ALWAYS);break;case Kh:r.depthFunc(r.LESS);break;case rs:r.depthFunc(r.LEQUAL);break;case jh:r.depthFunc(r.EQUAL);break;case Qh:r.depthFunc(r.GEQUAL);break;case tf:r.depthFunc(r.GREATER);break;case ef:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}rt=Pt}},setLocked:function(Pt){N=Pt},setClear:function(Pt){Et!==Pt&&(At&&(Pt=1-Pt),r.clearDepth(Pt),Et=Pt)},reset:function(){N=!1,tt=null,rt=null,Et=null,At=!1}}}function i(){let N=!1,At=null,tt=null,rt=null,Et=null,Pt=null,ee=null,ge=null,Xe=null;return{setTest:function(Lt){N||(Lt?ct(r.STENCIL_TEST):bt(r.STENCIL_TEST))},setMask:function(Lt){At!==Lt&&!N&&(r.stencilMask(Lt),At=Lt)},setFunc:function(Lt,zt,fe){(tt!==Lt||rt!==zt||Et!==fe)&&(r.stencilFunc(Lt,zt,fe),tt=Lt,rt=zt,Et=fe)},setOp:function(Lt,zt,fe){(Pt!==Lt||ee!==zt||ge!==fe)&&(r.stencilOp(Lt,zt,fe),Pt=Lt,ee=zt,ge=fe)},setLocked:function(Lt){N=Lt},setClear:function(Lt){Xe!==Lt&&(r.clearStencil(Lt),Xe=Lt)},reset:function(){N=!1,At=null,tt=null,rt=null,Et=null,Pt=null,ee=null,ge=null,Xe=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,h=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,E=null,w=null,S=new Gt(0,0,0),C=0,b=!1,M=null,I=null,U=null,V=null,G=null,j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=Q>=1):J.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=Q>=2);let at=null,L={},dt=r.getParameter(r.SCISSOR_BOX),Vt=r.getParameter(r.VIEWPORT),ne=new en().fromArray(dt),et=new en().fromArray(Vt);function st(N,At,tt,rt){let Et=new Uint8Array(4),Pt=r.createTexture();r.bindTexture(N,Pt),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ee=0;ee<tt;ee++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(At,0,r.RGBA,1,1,rt,0,r.RGBA,r.UNSIGNED_BYTE,Et):r.texImage2D(At+ee,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Et);return Pt}let wt={};wt[r.TEXTURE_2D]=st(r.TEXTURE_2D,r.TEXTURE_2D,1),wt[r.TEXTURE_CUBE_MAP]=st(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[r.TEXTURE_2D_ARRAY]=st(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),wt[r.TEXTURE_3D]=st(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(rs),it(!1),F(vm),ct(r.CULL_FACE),P(ts);function ct(N){u[N]!==!0&&(r.enable(N),u[N]=!0)}function bt(N){u[N]!==!1&&(r.disable(N),u[N]=!1)}function Ot(N,At){return d[N]!==At?(r.bindFramebuffer(N,At),d[N]=At,N===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=At),N===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=At),!0):!1}function K(N,At){let tt=h,rt=!1;if(N){tt=f.get(At),tt===void 0&&(tt=[],f.set(At,tt));let Et=N.textures;if(tt.length!==Et.length||tt[0]!==r.COLOR_ATTACHMENT0){for(let Pt=0,ee=Et.length;Pt<ee;Pt++)tt[Pt]=r.COLOR_ATTACHMENT0+Pt;tt.length=Et.length,rt=!0}}else tt[0]!==r.BACK&&(tt[0]=r.BACK,rt=!0);rt&&r.drawBuffers(tt)}function ut(N){return g!==N?(r.useProgram(N),g=N,!0):!1}let B={[Rs]:r.FUNC_ADD,[gv]:r.FUNC_SUBTRACT,[_v]:r.FUNC_REVERSE_SUBTRACT};B[xv]=r.MIN,B[vv]=r.MAX;let k={[yv]:r.ZERO,[Mv]:r.ONE,[bv]:r.SRC_COLOR,[Yh]:r.SRC_ALPHA,[Cv]:r.SRC_ALPHA_SATURATE,[Ev]:r.DST_COLOR,[wv]:r.DST_ALPHA,[Sv]:r.ONE_MINUS_SRC_COLOR,[$h]:r.ONE_MINUS_SRC_ALPHA,[Av]:r.ONE_MINUS_DST_COLOR,[Tv]:r.ONE_MINUS_DST_ALPHA,[Rv]:r.CONSTANT_COLOR,[Pv]:r.ONE_MINUS_CONSTANT_COLOR,[Iv]:r.CONSTANT_ALPHA,[Lv]:r.ONE_MINUS_CONSTANT_ALPHA};function P(N,At,tt,rt,Et,Pt,ee,ge,Xe,Lt){if(N===ts){_===!0&&(bt(r.BLEND),_=!1);return}if(_===!1&&(ct(r.BLEND),_=!0),N!==mv){if(N!==p||Lt!==b){if((m!==Rs||x!==Rs)&&(r.blendEquation(r.FUNC_ADD),m=Rs,x=Rs),Lt)switch(N){case Fo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ym:r.blendFunc(r.ONE,r.ONE);break;case Mm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bm:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ym:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Mm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bm:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,v=null,E=null,w=null,S.set(0,0,0),C=0,p=N,b=Lt}return}Et=Et||At,Pt=Pt||tt,ee=ee||rt,(At!==m||Et!==x)&&(r.blendEquationSeparate(B[At],B[Et]),m=At,x=Et),(tt!==y||rt!==v||Pt!==E||ee!==w)&&(r.blendFuncSeparate(k[tt],k[rt],k[Pt],k[ee]),y=tt,v=rt,E=Pt,w=ee),(ge.equals(S)===!1||Xe!==C)&&(r.blendColor(ge.r,ge.g,ge.b,Xe),S.copy(ge),C=Xe),p=N,b=!1}function gt(N,At){N.side===Tn?bt(r.CULL_FACE):ct(r.CULL_FACE);let tt=N.side===Ln;At&&(tt=!tt),it(tt),N.blending===Fo&&N.transparent===!1?P(ts):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let rt=N.stencilWrite;a.setTest(rt),rt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function it(N){M!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),M=N)}function F(N){N!==dv?(ct(r.CULL_FACE),N!==I&&(N===vm?r.cullFace(r.BACK):N===pv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):bt(r.CULL_FACE),I=N}function ht(N){N!==U&&(W&&r.lineWidth(N),U=N)}function Ut(N,At,tt){N?(ct(r.POLYGON_OFFSET_FILL),(V!==At||G!==tt)&&(r.polygonOffset(At,tt),V=At,G=tt)):bt(r.POLYGON_OFFSET_FILL)}function _t(N){N?ct(r.SCISSOR_TEST):bt(r.SCISSOR_TEST)}function R(N){N===void 0&&(N=r.TEXTURE0+j-1),at!==N&&(r.activeTexture(N),at=N)}function T(N,At,tt){tt===void 0&&(at===null?tt=r.TEXTURE0+j-1:tt=at);let rt=L[tt];rt===void 0&&(rt={type:void 0,texture:void 0},L[tt]=rt),(rt.type!==N||rt.texture!==At)&&(at!==tt&&(r.activeTexture(tt),at=tt),r.bindTexture(N,At||wt[N]),rt.type=N,rt.texture=At)}function q(){let N=L[at];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function X(){try{r.compressedTexImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{r.compressedTexImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{r.texSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{r.texSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function vt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(){try{r.texStorage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{r.texStorage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{r.texImage2D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(){try{r.texImage3D.apply(r,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Zt(N){ne.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function Rt(N){et.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),et.copy(N))}function se(N,At){let tt=c.get(At);tt===void 0&&(tt=new WeakMap,c.set(At,tt));let rt=tt.get(N);rt===void 0&&(rt=r.getUniformBlockIndex(At,N.name),tt.set(N,rt))}function te(N,At){let rt=c.get(At).get(N);l.get(At)!==rt&&(r.uniformBlockBinding(At,rt,N.__bindingPointIndex),l.set(At,rt))}function xe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},at=null,L={},d={},f=new WeakMap,h=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,E=null,w=null,S=new Gt(0,0,0),C=0,b=!1,M=null,I=null,U=null,V=null,G=null,ne.set(0,0,r.canvas.width,r.canvas.height),et.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:bt,bindFramebuffer:Ot,drawBuffers:K,useProgram:ut,setBlending:P,setMaterial:gt,setFlipSided:it,setCullFace:F,setLineWidth:ht,setPolygonOffset:Ut,setScissorTest:_t,activeTexture:R,bindTexture:T,unbindTexture:q,compressedTexImage2D:X,compressedTexImage3D:Y,texImage2D:yt,texImage3D:Jt,updateUBOMapping:se,uniformBlockBinding:te,texStorage2D:Xt,texStorage3D:pt,texSubImage2D:nt,texSubImage3D:St,compressedTexSubImage2D:vt,compressedTexSubImage3D:Tt,scissor:Zt,viewport:Rt,reset:xe}}function g0(r,t,e,n){let i=kS(n);switch(e){case N0:return r*t;case F0:return r*t;case z0:return r*t*2;case Td:return r*t/i.components*i.byteLength;case Ed:return r*t/i.components*i.byteLength;case B0:return r*t*2/i.components*i.byteLength;case Ad:return r*t*2/i.components*i.byteLength;case O0:return r*t*3/i.components*i.byteLength;case di:return r*t*4/i.components*i.byteLength;case Cd:return r*t*4/i.components*i.byteLength;case Sc:case wc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Tc:case Ec:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case af:case cf:return Math.max(r,16)*Math.max(t,8)/4;case of:case lf:return Math.max(r,8)*Math.max(t,8)/2;case uf:case hf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ff:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case df:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case pf:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case mf:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case gf:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case _f:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case xf:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case vf:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case yf:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Mf:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case bf:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Sf:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case wf:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Tf:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ef:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Af:case Cf:return Math.ceil(r/4)*Math.ceil(t/4)*16;case k0:case Rf:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Pf:case If:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kS(r){switch(r){case Tr:case L0:return{byteLength:1,components:1};case Ha:case D0:case Rr:return{byteLength:2,components:1};case Sd:case wd:return{byteLength:2,components:4};case Ls:case bd:case Ti:return{byteLength:4,components:1};case U0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function VS(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return h?new OffscreenCanvas(R,T):Ic("canvas")}function _(R,T,q){let X=1,Y=_t(R);if((Y.width>q||Y.height>q)&&(X=q/Math.max(Y.width,Y.height)),X<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let nt=Math.floor(X*Y.width),St=Math.floor(X*Y.height);d===void 0&&(d=g(nt,St));let vt=T?g(nt,St):d;return vt.width=nt,vt.height=St,vt.getContext("2d").drawImage(R,0,0,nt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+nt+"x"+St+")."),vt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(R,T,q,X,Y=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let nt=T;if(T===r.RED&&(q===r.FLOAT&&(nt=r.R32F),q===r.HALF_FLOAT&&(nt=r.R16F),q===r.UNSIGNED_BYTE&&(nt=r.R8)),T===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.R8UI),q===r.UNSIGNED_SHORT&&(nt=r.R16UI),q===r.UNSIGNED_INT&&(nt=r.R32UI),q===r.BYTE&&(nt=r.R8I),q===r.SHORT&&(nt=r.R16I),q===r.INT&&(nt=r.R32I)),T===r.RG&&(q===r.FLOAT&&(nt=r.RG32F),q===r.HALF_FLOAT&&(nt=r.RG16F),q===r.UNSIGNED_BYTE&&(nt=r.RG8)),T===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RG8UI),q===r.UNSIGNED_SHORT&&(nt=r.RG16UI),q===r.UNSIGNED_INT&&(nt=r.RG32UI),q===r.BYTE&&(nt=r.RG8I),q===r.SHORT&&(nt=r.RG16I),q===r.INT&&(nt=r.RG32I)),T===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGB8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGB16UI),q===r.UNSIGNED_INT&&(nt=r.RGB32UI),q===r.BYTE&&(nt=r.RGB8I),q===r.SHORT&&(nt=r.RGB16I),q===r.INT&&(nt=r.RGB32I)),T===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(nt=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(nt=r.RGBA16UI),q===r.UNSIGNED_INT&&(nt=r.RGBA32UI),q===r.BYTE&&(nt=r.RGBA8I),q===r.SHORT&&(nt=r.RGBA16I),q===r.INT&&(nt=r.RGBA32I)),T===r.RGB&&q===r.UNSIGNED_INT_5_9_9_9_REV&&(nt=r.RGB9_E5),T===r.RGBA){let St=Y?Qc:Ie.getTransfer(X);q===r.FLOAT&&(nt=r.RGBA32F),q===r.HALF_FLOAT&&(nt=r.RGBA16F),q===r.UNSIGNED_BYTE&&(nt=St===Be?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(nt=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(nt=r.RGB5_A1)}return(nt===r.R16F||nt===r.R32F||nt===r.RG16F||nt===r.RG32F||nt===r.RGBA16F||nt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(R,T){let q;return R?T===null||T===Ls||T===Go?q=r.DEPTH24_STENCIL8:T===Ti?q=r.DEPTH32F_STENCIL8:T===Ha&&(q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ls||T===Go?q=r.DEPTH_COMPONENT24:T===Ti?q=r.DEPTH_COMPONENT32F:T===Ha&&(q=r.DEPTH_COMPONENT16),q}function E(R,T){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==pi&&R.minFilter!==wi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function w(R){let T=R.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&u.delete(T)}function S(R){let T=R.target;T.removeEventListener("dispose",S),M(T)}function C(R){let T=n.get(R);if(T.__webglInit===void 0)return;let q=R.source,X=f.get(q);if(X){let Y=X[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(R),Object.keys(X).length===0&&f.delete(q)}n.remove(R)}function b(R){let T=n.get(R);r.deleteTexture(T.__webglTexture);let q=R.source,X=f.get(q);delete X[T.__cacheKey],o.memory.textures--}function M(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(T.__webglFramebuffer[X]))for(let Y=0;Y<T.__webglFramebuffer[X].length;Y++)r.deleteFramebuffer(T.__webglFramebuffer[X][Y]);else r.deleteFramebuffer(T.__webglFramebuffer[X]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[X])}else{if(Array.isArray(T.__webglFramebuffer))for(let X=0;X<T.__webglFramebuffer.length;X++)r.deleteFramebuffer(T.__webglFramebuffer[X]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let X=0;X<T.__webglColorRenderbuffer.length;X++)T.__webglColorRenderbuffer[X]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[X]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=R.textures;for(let X=0,Y=q.length;X<Y;X++){let nt=n.get(q[X]);nt.__webglTexture&&(r.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(q[X])}n.remove(R)}let I=0;function U(){I=0}function V(){let R=I;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),I+=1,R}function G(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function j(R,T){let q=n.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let X=R.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(q,R,T);return}}e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+T)}function W(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){et(q,R,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+T)}function Q(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){et(q,R,T);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+T)}function J(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){st(q,R,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+T)}let at={[Va]:r.REPEAT,[Is]:r.CLAMP_TO_EDGE,[sf]:r.MIRRORED_REPEAT},L={[pi]:r.NEAREST,[Vv]:r.NEAREST_MIPMAP_NEAREST,[$l]:r.NEAREST_MIPMAP_LINEAR,[wi]:r.LINEAR,[fh]:r.LINEAR_MIPMAP_NEAREST,[Vi]:r.LINEAR_MIPMAP_LINEAR},dt={[Wv]:r.NEVER,[Jv]:r.ALWAYS,[Xv]:r.LESS,[G0]:r.LEQUAL,[qv]:r.EQUAL,[Zv]:r.GEQUAL,[Yv]:r.GREATER,[$v]:r.NOTEQUAL};function Vt(R,T){if(T.type===Ti&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===wi||T.magFilter===fh||T.magFilter===$l||T.magFilter===Vi||T.minFilter===wi||T.minFilter===fh||T.minFilter===$l||T.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,at[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,at[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,at[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,L[T.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pi||T.minFilter!==$l&&T.minFilter!==Vi||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ne(R,T){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));let X=T.source,Y=f.get(X);Y===void 0&&(Y={},f.set(X,Y));let nt=G(T);if(nt!==R.__cacheKey){Y[nt]===void 0&&(Y[nt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),Y[nt].usedTimes++;let St=Y[R.__cacheKey];St!==void 0&&(Y[R.__cacheKey].usedTimes--,St.usedTimes===0&&b(T)),R.__cacheKey=nt,R.__webglTexture=Y[nt].texture}return q}function et(R,T,q){let X=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(X=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(X=r.TEXTURE_3D);let Y=ne(R,T),nt=T.source;e.bindTexture(X,R.__webglTexture,r.TEXTURE0+q);let St=n.get(nt);if(nt.version!==St.__version||Y===!0){e.activeTexture(r.TEXTURE0+q);let vt=Ie.getPrimaries(Ie.workingColorSpace),Tt=T.colorSpace===jr?null:Ie.getPrimaries(T.colorSpace),Xt=T.colorSpace===jr||vt===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let pt=_(T.image,!1,i.maxTextureSize);pt=Ut(T,pt);let yt=s.convert(T.format,T.colorSpace),Jt=s.convert(T.type),Zt=v(T.internalFormat,yt,Jt,T.colorSpace,T.isVideoTexture);Vt(X,T);let Rt,se=T.mipmaps,te=T.isVideoTexture!==!0,xe=St.__version===void 0||Y===!0,N=nt.dataReady,At=E(T,pt);if(T.isDepthTexture)Zt=x(T.format===Wo,T.type),xe&&(te?e.texStorage2D(r.TEXTURE_2D,1,Zt,pt.width,pt.height):e.texImage2D(r.TEXTURE_2D,0,Zt,pt.width,pt.height,0,yt,Jt,null));else if(T.isDataTexture)if(se.length>0){te&&xe&&e.texStorage2D(r.TEXTURE_2D,At,Zt,se[0].width,se[0].height);for(let tt=0,rt=se.length;tt<rt;tt++)Rt=se[tt],te?N&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Rt.width,Rt.height,yt,Jt,Rt.data):e.texImage2D(r.TEXTURE_2D,tt,Zt,Rt.width,Rt.height,0,yt,Jt,Rt.data);T.generateMipmaps=!1}else te?(xe&&e.texStorage2D(r.TEXTURE_2D,At,Zt,pt.width,pt.height),N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,pt.width,pt.height,yt,Jt,pt.data)):e.texImage2D(r.TEXTURE_2D,0,Zt,pt.width,pt.height,0,yt,Jt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){te&&xe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,At,Zt,se[0].width,se[0].height,pt.depth);for(let tt=0,rt=se.length;tt<rt;tt++)if(Rt=se[tt],T.format!==di)if(yt!==null)if(te){if(N)if(T.layerUpdates.size>0){let Et=g0(Rt.width,Rt.height,T.format,T.type);for(let Pt of T.layerUpdates){let ee=Rt.data.subarray(Pt*Et/Rt.data.BYTES_PER_ELEMENT,(Pt+1)*Et/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,Pt,Rt.width,Rt.height,1,yt,ee)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Rt.width,Rt.height,pt.depth,yt,Rt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,tt,Zt,Rt.width,Rt.height,pt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?N&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,tt,0,0,0,Rt.width,Rt.height,pt.depth,yt,Jt,Rt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,tt,Zt,Rt.width,Rt.height,pt.depth,0,yt,Jt,Rt.data)}else{te&&xe&&e.texStorage2D(r.TEXTURE_2D,At,Zt,se[0].width,se[0].height);for(let tt=0,rt=se.length;tt<rt;tt++)Rt=se[tt],T.format!==di?yt!==null?te?N&&e.compressedTexSubImage2D(r.TEXTURE_2D,tt,0,0,Rt.width,Rt.height,yt,Rt.data):e.compressedTexImage2D(r.TEXTURE_2D,tt,Zt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?N&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,Rt.width,Rt.height,yt,Jt,Rt.data):e.texImage2D(r.TEXTURE_2D,tt,Zt,Rt.width,Rt.height,0,yt,Jt,Rt.data)}else if(T.isDataArrayTexture)if(te){if(xe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,At,Zt,pt.width,pt.height,pt.depth),N)if(T.layerUpdates.size>0){let tt=g0(pt.width,pt.height,T.format,T.type);for(let rt of T.layerUpdates){let Et=pt.data.subarray(rt*tt/pt.data.BYTES_PER_ELEMENT,(rt+1)*tt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,rt,pt.width,pt.height,1,yt,Jt,Et)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,yt,Jt,pt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Zt,pt.width,pt.height,pt.depth,0,yt,Jt,pt.data);else if(T.isData3DTexture)te?(xe&&e.texStorage3D(r.TEXTURE_3D,At,Zt,pt.width,pt.height,pt.depth),N&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,yt,Jt,pt.data)):e.texImage3D(r.TEXTURE_3D,0,Zt,pt.width,pt.height,pt.depth,0,yt,Jt,pt.data);else if(T.isFramebufferTexture){if(xe)if(te)e.texStorage2D(r.TEXTURE_2D,At,Zt,pt.width,pt.height);else{let tt=pt.width,rt=pt.height;for(let Et=0;Et<At;Et++)e.texImage2D(r.TEXTURE_2D,Et,Zt,tt,rt,0,yt,Jt,null),tt>>=1,rt>>=1}}else if(se.length>0){if(te&&xe){let tt=_t(se[0]);e.texStorage2D(r.TEXTURE_2D,At,Zt,tt.width,tt.height)}for(let tt=0,rt=se.length;tt<rt;tt++)Rt=se[tt],te?N&&e.texSubImage2D(r.TEXTURE_2D,tt,0,0,yt,Jt,Rt):e.texImage2D(r.TEXTURE_2D,tt,Zt,yt,Jt,Rt);T.generateMipmaps=!1}else if(te){if(xe){let tt=_t(pt);e.texStorage2D(r.TEXTURE_2D,At,Zt,tt.width,tt.height)}N&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,Jt,pt)}else e.texImage2D(r.TEXTURE_2D,0,Zt,yt,Jt,pt);p(T)&&m(X),St.__version=nt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function st(R,T,q){if(T.image.length!==6)return;let X=ne(R,T),Y=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+q);let nt=n.get(Y);if(Y.version!==nt.__version||X===!0){e.activeTexture(r.TEXTURE0+q);let St=Ie.getPrimaries(Ie.workingColorSpace),vt=T.colorSpace===jr?null:Ie.getPrimaries(T.colorSpace),Tt=T.colorSpace===jr||St===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Xt=T.isCompressedTexture||T.image[0].isCompressedTexture,pt=T.image[0]&&T.image[0].isDataTexture,yt=[];for(let rt=0;rt<6;rt++)!Xt&&!pt?yt[rt]=_(T.image[rt],!0,i.maxCubemapSize):yt[rt]=pt?T.image[rt].image:T.image[rt],yt[rt]=Ut(T,yt[rt]);let Jt=yt[0],Zt=s.convert(T.format,T.colorSpace),Rt=s.convert(T.type),se=v(T.internalFormat,Zt,Rt,T.colorSpace),te=T.isVideoTexture!==!0,xe=nt.__version===void 0||X===!0,N=Y.dataReady,At=E(T,Jt);Vt(r.TEXTURE_CUBE_MAP,T);let tt;if(Xt){te&&xe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,At,se,Jt.width,Jt.height);for(let rt=0;rt<6;rt++){tt=yt[rt].mipmaps;for(let Et=0;Et<tt.length;Et++){let Pt=tt[Et];T.format!==di?Zt!==null?te?N&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,0,0,Pt.width,Pt.height,Zt,Pt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,se,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,0,0,Pt.width,Pt.height,Zt,Rt,Pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et,se,Pt.width,Pt.height,0,Zt,Rt,Pt.data)}}}else{if(tt=T.mipmaps,te&&xe){tt.length>0&&At++;let rt=_t(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,At,se,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(pt){te?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,yt[rt].width,yt[rt].height,Zt,Rt,yt[rt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,se,yt[rt].width,yt[rt].height,0,Zt,Rt,yt[rt].data);for(let Et=0;Et<tt.length;Et++){let ee=tt[Et].image[rt].image;te?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,0,0,ee.width,ee.height,Zt,Rt,ee.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,se,ee.width,ee.height,0,Zt,Rt,ee.data)}}else{te?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Zt,Rt,yt[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,se,Zt,Rt,yt[rt]);for(let Et=0;Et<tt.length;Et++){let Pt=tt[Et];te?N&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,0,0,Zt,Rt,Pt.image[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Et+1,se,Zt,Rt,Pt.image[rt])}}}p(T)&&m(r.TEXTURE_CUBE_MAP),nt.__version=Y.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function wt(R,T,q,X,Y,nt){let St=s.convert(q.format,q.colorSpace),vt=s.convert(q.type),Tt=v(q.internalFormat,St,vt,q.colorSpace),Xt=n.get(T),pt=n.get(q);if(pt.__renderTarget=T,!Xt.__hasExternalTextures){let yt=Math.max(1,T.width>>nt),Jt=Math.max(1,T.height>>nt);Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?e.texImage3D(Y,nt,Tt,yt,Jt,T.depth,0,St,vt,null):e.texImage2D(Y,nt,Tt,yt,Jt,0,St,vt,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,X,Y,pt.__webglTexture,0,it(T)):(Y===r.TEXTURE_2D||Y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,X,Y,pt.__webglTexture,nt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(R,T,q){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let X=T.depthTexture,Y=X&&X.isDepthTexture?X.type:null,nt=x(T.stencilBuffer,Y),St=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=it(T);F(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,vt,nt,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,vt,nt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,nt,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,R)}else{let X=T.textures;for(let Y=0;Y<X.length;Y++){let nt=X[Y],St=s.convert(nt.format,nt.colorSpace),vt=s.convert(nt.type),Tt=v(nt.internalFormat,St,vt,nt.colorSpace),Xt=it(T);q&&F(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Xt,Tt,T.width,T.height):F(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Xt,Tt,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Tt,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(T.depthTexture);X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);let Y=X.__webglTexture,nt=it(T);if(T.depthTexture.format===zo)F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0);else if(T.depthTexture.format===Wo)F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0,nt):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Ot(R){let T=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let X=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),X){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,X.removeEventListener("dispose",Y)};X.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=X}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");bt(T.__webglFramebuffer,R)}else if(q){T.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[X]),T.__webglDepthbuffer[X]===void 0)T.__webglDepthbuffer[X]=r.createRenderbuffer(),ct(T.__webglDepthbuffer[X],R,!1);else{let Y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer[X];r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ct(T.__webglDepthbuffer,R,!1);else{let X=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,X,r.RENDERBUFFER,Y)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function K(R,T,q){let X=n.get(R);T!==void 0&&wt(X.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&Ot(R)}function ut(R){let T=R.texture,q=n.get(R),X=n.get(T);R.addEventListener("dispose",S);let Y=R.textures,nt=R.isWebGLCubeRenderTarget===!0,St=Y.length>1;if(St||(X.__webglTexture===void 0&&(X.__webglTexture=r.createTexture()),X.__version=T.version,o.memory.textures++),nt){q.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[vt]=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)q.__webglFramebuffer[vt][Tt]=r.createFramebuffer()}else q.__webglFramebuffer[vt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)q.__webglFramebuffer[vt]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(St)for(let vt=0,Tt=Y.length;vt<Tt;vt++){let Xt=n.get(Y[vt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&F(R)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let vt=0;vt<Y.length;vt++){let Tt=Y[vt];q.__webglColorRenderbuffer[vt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[vt]);let Xt=s.convert(Tt.format,Tt.colorSpace),pt=s.convert(Tt.type),yt=v(Tt.internalFormat,Xt,pt,Tt.colorSpace,R.isXRRenderTarget===!0),Jt=it(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Jt,yt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,q.__webglColorRenderbuffer[vt])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(nt){e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture),Vt(r.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)wt(q.__webglFramebuffer[vt][Tt],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Tt);else wt(q.__webglFramebuffer[vt],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(T)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let vt=0,Tt=Y.length;vt<Tt;vt++){let Xt=Y[vt],pt=n.get(Xt);e.bindTexture(r.TEXTURE_2D,pt.__webglTexture),Vt(r.TEXTURE_2D,Xt),wt(q.__webglFramebuffer,R,Xt,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,0),p(Xt)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let vt=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(vt,X.__webglTexture),Vt(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)wt(q.__webglFramebuffer[Tt],R,T,r.COLOR_ATTACHMENT0,vt,Tt);else wt(q.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,vt,0);p(T)&&m(vt),e.unbindTexture()}R.depthBuffer&&Ot(R)}function B(R){let T=R.textures;for(let q=0,X=T.length;q<X;q++){let Y=T[q];if(p(Y)){let nt=y(R),St=n.get(Y).__webglTexture;e.bindTexture(nt,St),m(nt),e.unbindTexture()}}}let k=[],P=[];function gt(R){if(R.samples>0){if(F(R)===!1){let T=R.textures,q=R.width,X=R.height,Y=r.COLOR_BUFFER_BIT,nt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(R),vt=T.length>1;if(vt)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Y|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Y|=r.STENCIL_BUFFER_BIT)),vt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[Tt]);let Xt=n.get(T[Tt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Xt,0)}r.blitFramebuffer(0,0,q,X,0,0,q,X,Y,r.NEAREST),l===!0&&(k.length=0,P.length=0,k.push(r.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(k.push(nt),P.push(nt),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,P)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,k))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),vt)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.RENDERBUFFER,St.__webglColorRenderbuffer[Tt]);let Xt=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Tt,r.TEXTURE_2D,Xt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function it(R){return Math.min(i.maxSamples,R.samples)}function F(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ht(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Ut(R,T){let q=R.colorSpace,X=R.format,Y=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==jo&&q!==jr&&(Ie.getTransfer(q)===Be?(X!==di||Y!==Tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function _t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=J,this.rebindTextures=K,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=F}function HS(r,t){function e(n,i=jr){let s,o=Ie.getTransfer(i);if(n===Tr)return r.UNSIGNED_BYTE;if(n===Sd)return r.UNSIGNED_SHORT_4_4_4_4;if(n===wd)return r.UNSIGNED_SHORT_5_5_5_1;if(n===U0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===L0)return r.BYTE;if(n===D0)return r.SHORT;if(n===Ha)return r.UNSIGNED_SHORT;if(n===bd)return r.INT;if(n===Ls)return r.UNSIGNED_INT;if(n===Ti)return r.FLOAT;if(n===Rr)return r.HALF_FLOAT;if(n===N0)return r.ALPHA;if(n===O0)return r.RGB;if(n===di)return r.RGBA;if(n===F0)return r.LUMINANCE;if(n===z0)return r.LUMINANCE_ALPHA;if(n===zo)return r.DEPTH_COMPONENT;if(n===Wo)return r.DEPTH_STENCIL;if(n===Td)return r.RED;if(n===Ed)return r.RED_INTEGER;if(n===B0)return r.RG;if(n===Ad)return r.RG_INTEGER;if(n===Cd)return r.RGBA_INTEGER;if(n===Sc||n===wc||n===Tc||n===Ec)if(o===Be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Sc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Sc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ec)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===of||n===af||n===lf||n===cf)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===of)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===af)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uf||n===hf||n===ff)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===uf||n===hf)return o===Be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ff)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===df||n===pf||n===mf||n===gf||n===_f||n===xf||n===vf||n===yf||n===Mf||n===bf||n===Sf||n===wf||n===Tf||n===Ef)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===df)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_f)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tf)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ef)return o===Be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Af||n===Cf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ac)return o===Be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Af)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===k0||n===Rf||n===Pf||n===If)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ac)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Rf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===If)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Go?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Yf=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},GS={type:"move"},za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(GS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},WS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XS=`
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

}`,$f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Qn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:WS,fragmentShader:XS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends ss{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,g=null,_=new $f,p=e.getContextAttributes(),m=null,y=null,v=[],x=[],E=new ot,w=null,S=new cn;S.viewport=new en;let C=new cn;C.viewport=new en;let b=[S,C],M=new Yf,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let st=v[et];return st===void 0&&(st=new za,v[et]=st),st.getTargetRaySpace()},this.getControllerGrip=function(et){let st=v[et];return st===void 0&&(st=new za,v[et]=st),st.getGripSpace()},this.getHand=function(et){let st=v[et];return st===void 0&&(st=new za,v[et]=st),st.getHandSpace()};function V(et){let st=x.indexOf(et.inputSource);if(st===-1)return;let wt=v[st];wt!==void 0&&(wt.update(et.inputSource,et.frame,c||o),wt.dispatchEvent({type:et.type,data:et.inputSource}))}function G(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",j);for(let et=0;et<v.length;et++){let st=x[et];st!==null&&(x[et]=null,v[et].disconnect(st))}I=null,U=null,_.reset(),t.setRenderTarget(m),h=null,f=null,d=null,i=null,y=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",G),i.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){let st={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new ti(h.framebufferWidth,h.framebufferHeight,{format:di,type:Tr,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,wt=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?Wo:zo,wt=p.stencil?Go:Ls);let bt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(bt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ti(f.textureWidth,f.textureHeight,{format:di,type:Tr,depthTexture:new $o(f.textureWidth,f.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(et){for(let st=0;st<et.removed.length;st++){let wt=et.removed[st],ct=x.indexOf(wt);ct>=0&&(x[ct]=null,v[ct].disconnect(wt))}for(let st=0;st<et.added.length;st++){let wt=et.added[st],ct=x.indexOf(wt);if(ct===-1){for(let Ot=0;Ot<v.length;Ot++)if(Ot>=x.length){x.push(wt),ct=Ot;break}else if(x[Ot]===null){x[Ot]=wt,ct=Ot;break}if(ct===-1)break}let bt=v[ct];bt&&bt.connect(wt)}}let W=new D,Q=new D;function J(et,st,wt){W.setFromMatrixPosition(st.matrixWorld),Q.setFromMatrixPosition(wt.matrixWorld);let ct=W.distanceTo(Q),bt=st.projectionMatrix.elements,Ot=wt.projectionMatrix.elements,K=bt[14]/(bt[10]-1),ut=bt[14]/(bt[10]+1),B=(bt[9]+1)/bt[5],k=(bt[9]-1)/bt[5],P=(bt[8]-1)/bt[0],gt=(Ot[8]+1)/Ot[0],it=K*P,F=K*gt,ht=ct/(-P+gt),Ut=ht*-P;if(st.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ut),et.translateZ(ht),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),bt[10]===-1)et.projectionMatrix.copy(st.projectionMatrix),et.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let _t=K+ht,R=ut+ht,T=it-Ut,q=F+(ct-Ut),X=B*ut/R*_t,Y=k*ut/R*_t;et.projectionMatrix.makePerspective(T,q,X,Y,_t,R),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function at(et,st){st===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(st.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let st=et.near,wt=et.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),M.near=C.near=S.near=st,M.far=C.far=S.far=wt,(I!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,U=M.far),S.layers.mask=et.layers.mask|2,C.layers.mask=et.layers.mask|4,M.layers.mask=S.layers.mask|C.layers.mask;let ct=et.parent,bt=M.cameras;at(M,ct);for(let Ot=0;Ot<bt.length;Ot++)at(bt[Ot],ct);bt.length===2?J(M,S,C):M.projectionMatrix.copy(S.projectionMatrix),L(et,M,ct)};function L(et,st,wt){wt===null?et.matrix.copy(st.matrixWorld):(et.matrix.copy(wt.matrixWorld),et.matrix.invert(),et.matrix.multiply(st.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(st.projectionMatrix),et.projectionMatrixInverse.copy(st.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Uf*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=et)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let dt=null;function Vt(et,st){if(u=st.getViewerPose(c||o),g=st,u!==null){let wt=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let ct=!1;wt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Ot=0;Ot<wt.length;Ot++){let K=wt[Ot],ut=null;if(h!==null)ut=h.getViewport(K);else{let k=d.getViewSubImage(f,K);ut=k.viewport,Ot===0&&(t.setRenderTargetTextures(y,k.colorTexture,f.ignoreDepthValues?void 0:k.depthStencilTexture),t.setRenderTarget(y))}let B=b[Ot];B===void 0&&(B=new cn,B.layers.enable(Ot),B.viewport=new en,b[Ot]=B),B.matrix.fromArray(K.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(K.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(ut.x,ut.y,ut.width,ut.height),Ot===0&&(M.matrix.copy(B.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(B)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Ot=d.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&_.init(t,Ot,i.renderState)}}for(let wt=0;wt<v.length;wt++){let ct=x[wt],bt=v[wt];ct!==null&&bt!==void 0&&bt.update(ct,st,c||o)}dt&&dt(et,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let ne=new Y0;ne.setAnimationLoop(Vt),this.setAnimationLoop=function(et){dt=et},this.dispose=function(){}}},As=new rr,qS=new De;function YS(r,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,q0(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&h(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,x=y.envMapRotation;v&&(p.envMap.value=v,As.copy(x),As.x*=-1,As.y*=-1,As.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),p.envMapRotation.value.setFromMatrix4(qS.makeRotationFromEuler(As)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $S(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=i[y.id];x===void 0&&(g(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",p));let E=v.program;n.updateUBOMapping(y,E);let w=t.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function u(y){let v=d();y.__bindingPointIndex=v;let x=r.createBuffer(),E=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,E,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=i[y.id],x=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,S=x.length;w<S;w++){let C=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,M=C.length;b<M;b++){let I=C[b];if(h(I,w,b,E)===!0){let U=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],G=0;for(let j=0;j<V.length;j++){let W=V[j],Q=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,U+G,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,v,x,E){let w=y.value,S=v+"_"+x;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let C=E[S];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[S]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){let v=y.uniforms,x=0,E=16;for(let S=0,C=v.length;S<C;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,I=b.length;M<I;M++){let U=b[M],V=Array.isArray(U.value)?U.value:[U.value];for(let G=0,j=V.length;G<j;G++){let W=V[G],Q=_(W),J=x%E,at=J%Q.boundary,L=J+at;x+=at,L!==0&&E-L<Q.storage&&(x+=E-L),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=Q.storage}}}let w=x%E;return w>0&&(x+=E-w),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Bc=class{constructor(t={}){let{canvas:e=jv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=es,this.toneMappingExposure=1;let x=this,E=!1,w=0,S=0,C=null,b=-1,M=null,I=new en,U=new en,V=null,G=new Gt(0),j=0,W=e.width,Q=e.height,J=1,at=null,L=null,dt=new en(0,0,W,Q),Vt=new en(0,0,W,Q),ne=!1,et=new Wa,st=!1,wt=!1,ct=new De,bt=new De,Ot=new D,K=new en,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function k(){return C===null?J:1}let P=n;function gt(A,O){return e.getContext(A,O)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),P===null){let O="webgl2";if(P=gt(O,A),P===null)throw gt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let it,F,ht,Ut,_t,R,T,q,X,Y,nt,St,vt,Tt,Xt,pt,yt,Jt,Zt,Rt,se,te,xe,N;function At(){it=new ub(P),it.init(),te=new HS(P,it),F=new rb(P,it,t,te),ht=new BS(P,it),F.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),Ut=new db(P),_t=new ES,R=new VS(P,it,ht,_t,F,te,Ut),T=new ob(x),q=new cb(x),X=new yy(P),xe=new nb(P,X),Y=new hb(P,X,Ut,xe),nt=new mb(P,Y,X,Ut),Zt=new pb(P,F,R),pt=new sb(_t),St=new TS(x,T,q,it,F,xe,pt),vt=new YS(x,_t),Tt=new CS,Xt=new US(it),Jt=new eb(x,T,q,ht,nt,h,l),yt=new FS(x,nt,F),N=new $S(P,Ut,F,ht),Rt=new ib(P,it,Ut),se=new fb(P,it,Ut),Ut.programs=St.programs,x.capabilities=F,x.extensions=it,x.properties=_t,x.renderLists=Tt,x.shadowMap=yt,x.state=ht,x.info=Ut}At();let tt=new Zf(x,P);this.xr=tt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=it.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=it.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(W,Q,!1))},this.getSize=function(A){return A.set(W,Q)},this.setSize=function(A,O,Z=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,Q=O,e.width=Math.floor(A*J),e.height=Math.floor(O*J),Z===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(W*J,Q*J).floor()},this.setDrawingBufferSize=function(A,O,Z){W=A,Q=O,J=Z,e.width=Math.floor(A*Z),e.height=Math.floor(O*Z),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(dt)},this.setViewport=function(A,O,Z,$){A.isVector4?dt.set(A.x,A.y,A.z,A.w):dt.set(A,O,Z,$),ht.viewport(I.copy(dt).multiplyScalar(J).round())},this.getScissor=function(A){return A.copy(Vt)},this.setScissor=function(A,O,Z,$){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,O,Z,$),ht.scissor(U.copy(Vt).multiplyScalar(J).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(A){ht.setScissorTest(ne=A)},this.setOpaqueSort=function(A){at=A},this.setTransparentSort=function(A){L=A},this.getClearColor=function(A){return A.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(A=!0,O=!0,Z=!0){let $=0;if(A){let H=!1;if(C!==null){let mt=C.texture.format;H=mt===Cd||mt===Ad||mt===Ed}if(H){let mt=C.texture.type,xt=mt===Tr||mt===Ls||mt===Ha||mt===Go||mt===Sd||mt===wd,Ct=Jt.getClearColor(),Ft=Jt.getClearAlpha(),Qt=Ct.r,le=Ct.g,kt=Ct.b;xt?(g[0]=Qt,g[1]=le,g[2]=kt,g[3]=Ft,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Qt,_[1]=le,_[2]=kt,_[3]=Ft,P.clearBufferiv(P.COLOR,0,_))}else $|=P.COLOR_BUFFER_BIT}O&&($|=P.DEPTH_BUFFER_BIT),Z&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Tt.dispose(),Xt.dispose(),_t.dispose(),T.dispose(),q.dispose(),nt.dispose(),xe.dispose(),N.dispose(),St.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Dt),tt.removeEventListener("sessionend",oe),qt.stop()};function rt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Ut.autoReset,O=yt.enabled,Z=yt.autoUpdate,$=yt.needsUpdate,H=yt.type;At(),Ut.autoReset=A,yt.enabled=O,yt.autoUpdate=Z,yt.needsUpdate=$,yt.type=H}function Pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let O=A.target;O.removeEventListener("dispose",ee),ge(O)}function ge(A){Xe(A),_t.remove(A)}function Xe(A){let O=_t.get(A).programs;O!==void 0&&(O.forEach(function(Z){St.releaseProgram(Z)}),A.isShaderMaterial&&St.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Z,$,H,mt){O===null&&(O=ut);let xt=H.isMesh&&H.matrixWorld.determinant()<0,Ct=ae(A,O,Z,$,H);ht.setMaterial($,xt);let Ft=Z.index,Qt=1;if($.wireframe===!0){if(Ft=Y.getWireframeAttribute(Z),Ft===void 0)return;Qt=2}let le=Z.drawRange,kt=Z.attributes.position,ue=le.start*Qt,re=(le.start+le.count)*Qt;mt!==null&&(ue=Math.max(ue,mt.start*Qt),re=Math.min(re,(mt.start+mt.count)*Qt)),Ft!==null?(ue=Math.max(ue,0),re=Math.min(re,Ft.count)):kt!=null&&(ue=Math.max(ue,0),re=Math.min(re,kt.count));let ye=re-ue;if(ye<0||ye===1/0)return;xe.setup(H,$,Ct,Z,Ft);let He,Ee=Rt;if(Ft!==null&&(He=X.get(Ft),Ee=se,Ee.setIndex(He)),H.isMesh)$.wireframe===!0?(ht.setLineWidth($.wireframeLinewidth*k()),Ee.setMode(P.LINES)):Ee.setMode(P.TRIANGLES);else if(H.isLine){let Yt=$.linewidth;Yt===void 0&&(Yt=1),ht.setLineWidth(Yt*k()),H.isLineSegments?Ee.setMode(P.LINES):H.isLineLoop?Ee.setMode(P.LINE_LOOP):Ee.setMode(P.LINE_STRIP)}else H.isPoints?Ee.setMode(P.POINTS):H.isSprite&&Ee.setMode(P.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ee.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Ee.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Yt=H._multiDrawStarts,Bn=H._multiDrawCounts,Pe=H._multiDrawCount,Fi=Ft?X.get(Ft).bytesPerElement:1,mo=_t.get($).currentProgram.getUniforms();for(let ui=0;ui<Pe;ui++)mo.setValue(P,"_gl_DrawID",ui),Ee.render(Yt[ui]/Fi,Bn[ui])}else if(H.isInstancedMesh)Ee.renderInstances(ue,ye,H.count);else if(Z.isInstancedBufferGeometry){let Yt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Bn=Math.min(Z.instanceCount,Yt);Ee.renderInstances(ue,ye,Bn)}else Ee.render(ue,ye)};function Lt(A,O,Z){A.transparent===!0&&A.side===Tn&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,It(A,O,Z),A.side=is,A.needsUpdate=!0,It(A,O,Z),A.side=Tn):It(A,O,Z)}this.compile=function(A,O,Z=null){Z===null&&(Z=A),m=Xt.get(Z),m.init(O),v.push(m),Z.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),A!==Z&&A.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();let $=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let mt=H.material;if(mt)if(Array.isArray(mt))for(let xt=0;xt<mt.length;xt++){let Ct=mt[xt];Lt(Ct,Z,H),$.add(Ct)}else Lt(mt,Z,H),$.add(mt)}),v.pop(),m=null,$},this.compileAsync=function(A,O,Z=null){let $=this.compile(A,O,Z);return new Promise(H=>{function mt(){if($.forEach(function(xt){_t.get(xt).currentProgram.isReady()&&$.delete(xt)}),$.size===0){H(A);return}setTimeout(mt,10)}it.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let zt=null;function fe(A){zt&&zt(A)}function Dt(){qt.stop()}function oe(){qt.start()}let qt=new Y0;qt.setAnimationLoop(fe),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(A){zt=A,tt.setAnimationLoop(A),A===null?qt.stop():qt.start()},tt.addEventListener("sessionstart",Dt),tt.addEventListener("sessionend",oe),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(O),O=tt.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,O,C),m=Xt.get(A,v.length),m.init(O),v.push(m),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),et.setFromProjectionMatrix(bt),wt=this.localClippingEnabled,st=pt.init(this.clippingPlanes,wt),p=Tt.get(A,y.length),p.init(),y.push(p),tt.enabled===!0&&tt.isPresenting===!0){let mt=x.xr.getDepthSensingMesh();mt!==null&&ie(mt,O,-1/0,x.sortObjects)}ie(A,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(at,L),B=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,B&&Jt.addToRenderList(p,A),this.info.render.frame++,st===!0&&pt.beginShadows();let Z=m.state.shadowsArray;yt.render(Z,A,O),st===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,H=p.transmissive;if(m.setupLights(),O.isArrayCamera){let mt=O.cameras;if(H.length>0)for(let xt=0,Ct=mt.length;xt<Ct;xt++){let Ft=mt[xt];z($,H,A,Ft)}B&&Jt.render(A);for(let xt=0,Ct=mt.length;xt<Ct;xt++){let Ft=mt[xt];$e(p,A,Ft,Ft.viewport)}}else H.length>0&&z($,H,A,O),B&&Jt.render(A),$e(p,A,O);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,O),xe.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],st===!0&&pt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function ie(A,O,Z,$){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||et.intersectsSprite(A)){$&&K.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);let xt=nt.update(A),Ct=A.material;Ct.visible&&p.push(A,xt,Ct,Z,K.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||et.intersectsObject(A))){let xt=nt.update(A),Ct=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),K.copy(A.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),K.copy(xt.boundingSphere.center)),K.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(Ct)){let Ft=xt.groups;for(let Qt=0,le=Ft.length;Qt<le;Qt++){let kt=Ft[Qt],ue=Ct[kt.materialIndex];ue&&ue.visible&&p.push(A,xt,ue,Z,K.z,kt)}}else Ct.visible&&p.push(A,xt,Ct,Z,K.z,null)}}let mt=A.children;for(let xt=0,Ct=mt.length;xt<Ct;xt++)ie(mt[xt],O,Z,$)}function $e(A,O,Z,$){let H=A.opaque,mt=A.transmissive,xt=A.transparent;m.setupLightsView(Z),st===!0&&pt.setGlobalState(x.clippingPlanes,Z),$&&ht.viewport(I.copy($)),H.length>0&&ft(H,O,Z),mt.length>0&&ft(mt,O,Z),xt.length>0&&ft(xt,O,Z),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function z(A,O,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new ti(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Rr:Tr,minFilter:Vi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));let mt=m.state.transmissionRenderTarget[$.id],xt=$.viewport||I;mt.setSize(xt.z,xt.w);let Ct=x.getRenderTarget();x.setRenderTarget(mt),x.getClearColor(G),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),B&&Jt.render(Z);let Ft=x.toneMapping;x.toneMapping=es;let Qt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),st===!0&&pt.setGlobalState(x.clippingPlanes,$),ft(A,Z,$),R.updateMultisampleRenderTarget(mt),R.updateRenderTargetMipmap(mt),it.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let kt=0,ue=O.length;kt<ue;kt++){let re=O[kt],ye=re.object,He=re.geometry,Ee=re.material,Yt=re.group;if(Ee.side===Tn&&ye.layers.test($.layers)){let Bn=Ee.side;Ee.side=Ln,Ee.needsUpdate=!0,Bt(ye,Z,$,He,Ee,Yt),Ee.side=Bn,Ee.needsUpdate=!0,le=!0}}le===!0&&(R.updateMultisampleRenderTarget(mt),R.updateRenderTargetMipmap(mt))}x.setRenderTarget(Ct),x.setClearColor(G,j),Qt!==void 0&&($.viewport=Qt),x.toneMapping=Ft}function ft(A,O,Z){let $=O.isScene===!0?O.overrideMaterial:null;for(let H=0,mt=A.length;H<mt;H++){let xt=A[H],Ct=xt.object,Ft=xt.geometry,Qt=$===null?xt.material:$,le=xt.group;Ct.layers.test(Z.layers)&&Bt(Ct,O,Z,Ft,Qt,le)}}function Bt(A,O,Z,$,H,mt){A.onBeforeRender(x,O,Z,$,H,mt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(x,O,Z,$,A,mt),H.transparent===!0&&H.side===Tn&&H.forceSinglePass===!1?(H.side=Ln,H.needsUpdate=!0,x.renderBufferDirect(Z,O,$,H,A,mt),H.side=is,H.needsUpdate=!0,x.renderBufferDirect(Z,O,$,H,A,mt),H.side=Tn):x.renderBufferDirect(Z,O,$,H,A,mt),A.onAfterRender(x,O,Z,$,H,mt)}function It(A,O,Z){O.isScene!==!0&&(O=ut);let $=_t.get(A),H=m.state.lights,mt=m.state.shadowsArray,xt=H.state.version,Ct=St.getParameters(A,H.state,mt,O,Z),Ft=St.getProgramCacheKey(Ct),Qt=$.programs;$.environment=A.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(A.isMeshStandardMaterial?q:T).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Qt===void 0&&(A.addEventListener("dispose",ee),Qt=new Map,$.programs=Qt);let le=Qt.get(Ft);if(le!==void 0){if($.currentProgram===le&&$.lightsStateVersion===xt)return Kt(A,Ct),le}else Ct.uniforms=St.getUniforms(A),A.onBeforeCompile(Ct,x),le=St.acquireProgram(Ct,Ft),Qt.set(Ft,le),$.uniforms=Ct.uniforms;let kt=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=pt.uniform),Kt(A,Ct),$.needsLights=ve(A),$.lightsStateVersion=xt,$.needsLights&&(kt.ambientLightColor.value=H.state.ambient,kt.lightProbe.value=H.state.probe,kt.directionalLights.value=H.state.directional,kt.directionalLightShadows.value=H.state.directionalShadow,kt.spotLights.value=H.state.spot,kt.spotLightShadows.value=H.state.spotShadow,kt.rectAreaLights.value=H.state.rectArea,kt.ltc_1.value=H.state.rectAreaLTC1,kt.ltc_2.value=H.state.rectAreaLTC2,kt.pointLights.value=H.state.point,kt.pointLightShadows.value=H.state.pointShadow,kt.hemisphereLights.value=H.state.hemi,kt.directionalShadowMap.value=H.state.directionalShadowMap,kt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,kt.spotShadowMap.value=H.state.spotShadowMap,kt.spotLightMatrix.value=H.state.spotLightMatrix,kt.spotLightMap.value=H.state.spotLightMap,kt.pointShadowMap.value=H.state.pointShadowMap,kt.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=le,$.uniformsList=null,le}function Ht(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=ko.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Kt(A,O){let Z=_t.get(A);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function ae(A,O,Z,$,H){O.isScene!==!0&&(O=ut),R.resetTextureUnits();let mt=O.fog,xt=$.isMeshStandardMaterial?O.environment:null,Ct=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:jo,Ft=($.isMeshStandardMaterial?q:T).get($.envMap||xt),Qt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,le=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),kt=!!Z.morphAttributes.position,ue=!!Z.morphAttributes.normal,re=!!Z.morphAttributes.color,ye=es;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ye=x.toneMapping);let He=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ee=He!==void 0?He.length:0,Yt=_t.get($),Bn=m.state.lights;if(st===!0&&(wt===!0||A!==M)){let bi=A===M&&$.id===b;pt.setState($,A,bi)}let Pe=!1;$.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Bn.state.version||Yt.outputColorSpace!==Ct||H.isBatchedMesh&&Yt.batching===!1||!H.isBatchedMesh&&Yt.batching===!0||H.isBatchedMesh&&Yt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Yt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Yt.instancing===!1||!H.isInstancedMesh&&Yt.instancing===!0||H.isSkinnedMesh&&Yt.skinning===!1||!H.isSkinnedMesh&&Yt.skinning===!0||H.isInstancedMesh&&Yt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Yt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Yt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Yt.instancingMorph===!1&&H.morphTexture!==null||Yt.envMap!==Ft||$.fog===!0&&Yt.fog!==mt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==pt.numPlanes||Yt.numIntersection!==pt.numIntersection)||Yt.vertexAlphas!==Qt||Yt.vertexTangents!==le||Yt.morphTargets!==kt||Yt.morphNormals!==ue||Yt.morphColors!==re||Yt.toneMapping!==ye||Yt.morphTargetsCount!==Ee)&&(Pe=!0):(Pe=!0,Yt.__version=$.version);let Fi=Yt.currentProgram;Pe===!0&&(Fi=It($,O,H));let mo=!1,ui=!1,Ta=!1,qe=Fi.getUniforms(),er=Yt.uniforms;if(ht.useProgram(Fi.program)&&(mo=!0,ui=!0,Ta=!0),$.id!==b&&(b=$.id,ui=!0),mo||M!==A){ht.buffers.depth.getReversed()?(ct.copy(A.projectionMatrix),ty(ct),ey(ct),qe.setValue(P,"projectionMatrix",ct)):qe.setValue(P,"projectionMatrix",A.projectionMatrix),qe.setValue(P,"viewMatrix",A.matrixWorldInverse);let Wr=qe.map.cameraPosition;Wr!==void 0&&Wr.setValue(P,Ot.setFromMatrixPosition(A.matrixWorld)),F.logarithmicDepthBuffer&&qe.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&qe.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,ui=!0,Ta=!0)}if(H.isSkinnedMesh){qe.setOptional(P,H,"bindMatrix"),qe.setOptional(P,H,"bindMatrixInverse");let bi=H.skeleton;bi&&(bi.boneTexture===null&&bi.computeBoneTexture(),qe.setValue(P,"boneTexture",bi.boneTexture,R))}H.isBatchedMesh&&(qe.setOptional(P,H,"batchingTexture"),qe.setValue(P,"batchingTexture",H._matricesTexture,R),qe.setOptional(P,H,"batchingIdTexture"),qe.setValue(P,"batchingIdTexture",H._indirectTexture,R),qe.setOptional(P,H,"batchingColorTexture"),H._colorsTexture!==null&&qe.setValue(P,"batchingColorTexture",H._colorsTexture,R));let Ea=Z.morphAttributes;if((Ea.position!==void 0||Ea.normal!==void 0||Ea.color!==void 0)&&Zt.update(H,Z,Fi),(ui||Yt.receiveShadow!==H.receiveShadow)&&(Yt.receiveShadow=H.receiveShadow,qe.setValue(P,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(er.envMap.value=Ft,er.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(er.envMapIntensity.value=O.environmentIntensity),ui&&(qe.setValue(P,"toneMappingExposure",x.toneMappingExposure),Yt.needsLights&&he(er,Ta),mt&&$.fog===!0&&vt.refreshFogUniforms(er,mt),vt.refreshMaterialUniforms(er,$,J,Q,m.state.transmissionRenderTarget[A.id]),ko.upload(P,Ht(Yt),er,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ko.upload(P,Ht(Yt),er,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&qe.setValue(P,"center",H.center),qe.setValue(P,"modelViewMatrix",H.modelViewMatrix),qe.setValue(P,"normalMatrix",H.normalMatrix),qe.setValue(P,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let bi=$.uniformsGroups;for(let Wr=0,Xr=bi.length;Wr<Xr;Wr++){let xm=bi[Wr];N.update(xm,Fi),N.bind(xm,Fi)}}return Fi}function he(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function ve(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,O,Z){_t.get(A.texture).__webglTexture=O,_t.get(A.depthTexture).__webglTexture=Z;let $=_t.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){let Z=_t.get(A);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Z=0){C=A,w=O,S=Z;let $=!0,H=null,mt=!1,xt=!1;if(A){let Ft=_t.get(A);if(Ft.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(Ft.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Ft.__hasExternalTextures)R.rebindTextures(A,_t.get(A.texture).__webglTexture,_t.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let kt=A.depthTexture;if(Ft.__boundDepthTexture!==kt){if(kt!==null&&_t.has(kt)&&(A.width!==kt.image.width||A.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Qt=A.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(xt=!0);let le=_t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(le[O])?H=le[O][Z]:H=le[O],mt=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?H=_t.get(A).__webglMultisampledFramebuffer:Array.isArray(le)?H=le[Z]:H=le,I.copy(A.viewport),U.copy(A.scissor),V=A.scissorTest}else I.copy(dt).multiplyScalar(J).floor(),U.copy(Vt).multiplyScalar(J).floor(),V=ne;if(ht.bindFramebuffer(P.FRAMEBUFFER,H)&&$&&ht.drawBuffers(A,H),ht.viewport(I),ht.scissor(U),ht.setScissorTest(V),mt){let Ft=_t.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ft.__webglTexture,Z)}else if(xt){let Ft=_t.get(A.texture),Qt=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.__webglTexture,Z||0,Qt)}b=-1},this.readRenderTargetPixels=function(A,O,Z,$,H,mt,xt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){ht.bindFramebuffer(P.FRAMEBUFFER,Ct);try{let Ft=A.texture,Qt=Ft.format,le=Ft.type;if(!F.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-$&&Z>=0&&Z<=A.height-H&&P.readPixels(O,Z,$,H,te.convert(Qt),te.convert(le),mt)}finally{let Ft=C!==null?_t.get(C).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(A,O,Z,$,H,mt,xt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=_t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){let Ft=A.texture,Qt=Ft.format,le=Ft.type;if(!F.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-$&&Z>=0&&Z<=A.height-H){ht.bindFramebuffer(P.FRAMEBUFFER,Ct);let kt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,kt),P.bufferData(P.PIXEL_PACK_BUFFER,mt.byteLength,P.STREAM_READ),P.readPixels(O,Z,$,H,te.convert(Qt),te.convert(le),0);let ue=C!==null?_t.get(C).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,ue);let re=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Qv(P,re,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,kt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,mt),P.deleteBuffer(kt),P.deleteSync(re),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,Z=0){A.isTexture!==!0&&(Oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);let $=Math.pow(2,-Z),H=Math.floor(A.image.width*$),mt=Math.floor(A.image.height*$),xt=O!==null?O.x:0,Ct=O!==null?O.y:0;R.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,xt,Ct,H,mt),ht.unbindTexture()},this.copyTextureToTexture=function(A,O,Z=null,$=null,H=0){A.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],O=arguments[2],H=arguments[3]||0,Z=null);let mt,xt,Ct,Ft,Qt,le,kt,ue,re,ye=A.isCompressedTexture?A.mipmaps[H]:A.image;Z!==null?(mt=Z.max.x-Z.min.x,xt=Z.max.y-Z.min.y,Ct=Z.isBox3?Z.max.z-Z.min.z:1,Ft=Z.min.x,Qt=Z.min.y,le=Z.isBox3?Z.min.z:0):(mt=ye.width,xt=ye.height,Ct=ye.depth||1,Ft=0,Qt=0,le=0),$!==null?(kt=$.x,ue=$.y,re=$.z):(kt=0,ue=0,re=0);let He=te.convert(O.format),Ee=te.convert(O.type),Yt;O.isData3DTexture?(R.setTexture3D(O,0),Yt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Yt=P.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Yt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let Bn=P.getParameter(P.UNPACK_ROW_LENGTH),Pe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Fi=P.getParameter(P.UNPACK_SKIP_PIXELS),mo=P.getParameter(P.UNPACK_SKIP_ROWS),ui=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ye.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ye.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ft),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,le);let Ta=A.isDataArrayTexture||A.isData3DTexture,qe=O.isDataArrayTexture||O.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let er=_t.get(A),Ea=_t.get(O),bi=_t.get(er.__renderTarget),Wr=_t.get(Ea.__renderTarget);ht.bindFramebuffer(P.READ_FRAMEBUFFER,bi.__webglFramebuffer),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let Xr=0;Xr<Ct;Xr++)Ta&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(A).__webglTexture,H,le+Xr),A.isDepthTexture?(qe&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_t.get(O).__webglTexture,H,re+Xr),P.blitFramebuffer(Ft,Qt,mt,xt,kt,ue,mt,xt,P.DEPTH_BUFFER_BIT,P.NEAREST)):qe?P.copyTexSubImage3D(Yt,H,kt,ue,re+Xr,Ft,Qt,mt,xt):P.copyTexSubImage2D(Yt,H,kt,ue,re+Xr,Ft,Qt,mt,xt);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else qe?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Yt,H,kt,ue,re,mt,xt,Ct,He,Ee,ye.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Yt,H,kt,ue,re,mt,xt,Ct,He,ye.data):P.texSubImage3D(Yt,H,kt,ue,re,mt,xt,Ct,He,Ee,ye):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,H,kt,ue,mt,xt,He,Ee,ye.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,H,kt,ue,ye.width,ye.height,He,ye.data):P.texSubImage2D(P.TEXTURE_2D,H,kt,ue,mt,xt,He,Ee,ye);P.pixelStorei(P.UNPACK_ROW_LENGTH,Bn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fi),P.pixelStorei(P.UNPACK_SKIP_ROWS,mo),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ui),H===0&&O.generateMipmaps&&P.generateMipmap(Yt),ht.unbindTexture()},this.copyTextureToTexture3D=function(A,O,Z=null,$=null,H=0){return A.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,$=arguments[1]||null,A=arguments[2],O=arguments[3],H=arguments[4]||0),Oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,Z,$,H)},this.initRenderTarget=function(A){_t.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){w=0,S=0,C=null,ht.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var kc=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hn=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rr,this.environmentIntensity=1,this.environmentRotation=new rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Df,this.updateRanges=[],this.version=0,this.uuid=Sr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kn=new D,qa=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ir(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ke(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ke(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ir(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ir(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ir(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ir(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array),s=ke(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ya=class extends Er{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Po,Ia=new D,Io=new D,Lo=new D,Do=new ot,La=new ot,j0=new De,mc=new D,Da=new D,gc=new D,_0=new ot,Hh=new ot,x0=new ot,Hc=class extends nn{constructor(t=new Ya){if(super(),this.isSprite=!0,this.type="Sprite",Po===void 0){Po=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vc(e,5);Po.setIndex([0,1,2,0,2,3]),Po.setAttribute("position",new qa(n,3,0,!1)),Po.setAttribute("uv",new qa(n,2,3,!1))}this.geometry=Po,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Io.setFromMatrixScale(this.matrixWorld),j0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Lo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Io.multiplyScalar(-Lo.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;_c(mc.set(-.5,-.5,0),Lo,o,Io,i,s),_c(Da.set(.5,-.5,0),Lo,o,Io,i,s),_c(gc.set(.5,.5,0),Lo,o,Io,i,s),_0.set(0,0),Hh.set(1,0),x0.set(1,1);let a=t.ray.intersectTriangle(mc,Da,gc,!1,Ia);if(a===null&&(_c(Da.set(-.5,.5,0),Lo,o,Io,i,s),Hh.set(0,1),a=t.ray.intersectTriangle(mc,gc,Da,!1,Ia),a===null))return;let l=t.ray.origin.distanceTo(Ia);l<t.near||l>t.far||e.push({distance:l,point:Ia.clone(),uv:Qr.getInterpolation(Ia,mc,Da,gc,_0,Hh,x0,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function _c(r,t,e,n,i,s){Do.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(La.x=s*Do.x-i*Do.y,La.y=i*Do.x+s*Do.y):La.copy(Do),r.copy(t),r.x+=La.x,r.y+=La.y,r.applyMatrix4(j0)}var os=class extends Qn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=pi,u=pi,d,f){super(null,o,a,l,c,u,i,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $a=class extends Oe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Uo=new De,v0=new De,xc=[],y0=new mi,ZS=new De,Ua=new pe,Na=new ni,Ar=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $a(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ZS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),y0.copy(t.boundingBox).applyMatrix4(Uo),this.boundingBox.union(y0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Uo),Na.copy(t.boundingSphere).applyMatrix4(Uo),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),t.ray.intersectsSphere(Na)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Uo),v0.multiplyMatrices(n,Uo),Ua.matrixWorld=v0,Ua.raycast(t,xc);for(let o=0,a=xc.length;o<a;o++){let l=xc[o];l.instanceId=s,l.object=this,e.push(l)}xc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(i*this.count),i,this.count,Td,Ti));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var as=class extends Qn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],f=n[i+1]-u,h=(o-u)/f;return(i+h)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ot:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new D,i=[],s=[],o=[],a=new D,l=new De;for(let h=0;h<=t;h++){let g=h/t;i[h]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Mn(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(i[h],s[h])}if(e===!0){let h=Math.acos(Mn(s[0].dot(s[t]),-1,1));h/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],h*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Za=class extends Ei{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jf=class extends Za{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Id(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,i(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var vc=new D,Gh=new Id,Wh=new Id,Xh=new Id,Kf=class extends Ei{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(vc.subVectors(i[0],i[1]).add(i[0]),c=vc);let d=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(vc.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=vc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Gh.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,_,p),Wh.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,_,p),Xh.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Wh.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Xh.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Gh.calc(l),Wh.calc(l),Xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function M0(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function JS(r,t){let e=1-r;return e*e*t}function KS(r,t){return 2*(1-r)*r*t}function jS(r,t){return r*r*t}function Ba(r,t,e,n){return JS(r,t)+KS(r,e)+jS(r,n)}function QS(r,t){let e=1-r;return e*e*e*t}function tw(r,t){let e=1-r;return 3*e*e*r*t}function ew(r,t){return 3*(1-r)*r*r*t}function nw(r,t){return r*r*r*t}function ka(r,t,e,n,i){return QS(r,t)+tw(r,e)+ew(r,n)+nw(r,i)}var Gc=class extends Ei{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ka(t,i.x,s.x,o.x,a.x),ka(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jf=class extends Ei{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ka(t,i.x,s.x,o.x,a.x),ka(t,i.y,s.y,o.y,a.y),ka(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wc=class extends Ei{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qf=class extends Ei{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends Ei{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ba(t,i.x,s.x,o.x),Ba(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},td=class extends Ei{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Ba(t,i.x,s.x,o.x),Ba(t,i.y,s.y,o.y),Ba(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(M0(a,l.x,c.x,u.x,d.x),M0(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},ed=Object.freeze({__proto__:null,ArcCurve:Jf,CatmullRomCurve3:Kf,CubicBezierCurve:Gc,CubicBezierCurve3:jf,EllipseCurve:Za,LineCurve:Wc,LineCurve3:Qf,QuadraticBezierCurve:Xc,QuadraticBezierCurve3:td,SplineCurve:qc}),nd=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ed[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ed[i.type]().fromJSON(i))}return this}},Yc=class extends nd{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wc(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Xc(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Gc(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new Za(t,e,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zo=class r extends Ge{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Mn(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,d=new D,f=new ot,h=new D,g=new D,_=new D,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,h.x=m*1,h.y=-p,h.z=m*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,h.x=m*1,h.y=-p,h.z=m*0,g.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(g)}for(let y=0;y<=e;y++){let v=n+y*u*i,x=Math.sin(v),E=Math.cos(v);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*x,d.y=t[w].y,d.z=t[w].x*E,o.push(d.x,d.y,d.z),f.x=y/e,f.y=w/(t.length-1),a.push(f.x,f.y);let S=l[3*w+0]*x,C=l[3*w+1],b=l[3*w+0]*E;c.push(S,C,b)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let x=v+y*t.length,E=x,w=x+t.length,S=x+t.length+1,C=x+1;s.push(E,w,C),s.push(S,C,w)}this.setIndex(s),this.setAttribute("position",new Me(o,3)),this.setAttribute("uv",new Me(a,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var $c=class r extends Ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new D,u=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let h=n+d/e*i;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(a,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Us=class r extends Ge{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],d=[],f=[],h=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(h,2));function y(){let x=new D,E=new D,w=0,S=(e-t)/n;for(let C=0;C<=s;C++){let b=[],M=C/s,I=M*(e-t)+t;for(let U=0;U<=i;U++){let V=U/i,G=V*l+a,j=Math.sin(G),W=Math.cos(G);E.x=I*j,E.y=-M*n+p,E.z=I*W,d.push(E.x,E.y,E.z),x.set(j,S,W).normalize(),f.push(x.x,x.y,x.z),h.push(V,1-M),b.push(g++)}_.push(b)}for(let C=0;C<i;C++)for(let b=0;b<s;b++){let M=_[b][C],I=_[b+1][C],U=_[b+1][C+1],V=_[b][C+1];(t>0||b!==0)&&(u.push(M,I,V),w+=3),(e>0||b!==s-1)&&(u.push(I,U,V),w+=3)}c.addGroup(m,w,0),m+=w}function v(x){let E=g,w=new ot,S=new D,C=0,b=x===!0?t:e,M=x===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,p*M,0),f.push(0,M,0),h.push(.5,.5),g++;let I=g;for(let U=0;U<=i;U++){let G=U/i*l+a,j=Math.cos(G),W=Math.sin(G);S.x=b*W,S.y=p*M,S.z=b*j,d.push(S.x,S.y,S.z),f.push(0,M,0),w.x=j*.5+.5,w.y=W*.5*M+.5,h.push(w.x,w.y),g++}for(let U=0;U<i;U++){let V=E+U,G=I+U;x===!0?u.push(G,G+1,V):u.push(G+1,G,V),C+=3}c.addGroup(m,C,x===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var id=class r extends Ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Me(s,3)),this.setAttribute("normal",new Me(s.slice(),3)),this.setAttribute("uv",new Me(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new D,x=new D,E=new D;for(let w=0;w<e.length;w+=3)h(e[w+0],v),h(e[w+1],x),h(e[w+2],E),l(v,x,E,y)}function l(y,v,x,E){let w=E+1,S=[];for(let C=0;C<=w;C++){S[C]=[];let b=y.clone().lerp(x,C/w),M=v.clone().lerp(x,C/w),I=w-C;for(let U=0;U<=I;U++)U===0&&C===w?S[C][U]=b:S[C][U]=b.clone().lerp(M,U/I)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(S[C][M+1]),f(S[C+1][M]),f(S[C][M])):(f(S[C][M+1]),f(S[C+1][M+1]),f(S[C+1][M]))}}function c(y){let v=new D;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(y),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function u(){let y=new D;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let x=p(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;o.push(x,1-E)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],x=o[y+2],E=o[y+4],w=Math.max(v,x,E),S=Math.min(v,x,E);w>.9&&S<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function h(y,v){let x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let y=new D,v=new D,x=new D,E=new D,w=new ot,S=new ot,C=new ot;for(let b=0,M=0;b<s.length;b+=9,M+=6){y.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),w.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(y).add(v).add(x).divideScalar(3);let I=p(E);_(w,M+0,y,I),_(S,M+2,v,I),_(C,M+4,x,I)}}function _(y,v,x,E){E<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=E/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Ns=class extends Yc{constructor(t){super(t),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Yc().fromJSON(i))}return this}},iw={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Q0(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,d,f,h;if(n&&(s=lw(r,t,s,e)),r.length>80*e){a=c=r[0],l=u=r[1];for(let g=e;g<i;g+=e)d=r[g],f=r[g+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>u&&(u=f);h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return Ja(s,o,e,a,l,h,0),o}};function Q0(r,t,e,n,i){let s,o;if(i===vw(r,t,e,n)>0)for(s=t;s<e;s+=n)o=b0(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=b0(s,r[s],r[s+1],o);return o&&nu(o,o.next)&&(ja(o),o=o.next),o}function Os(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(nu(e,e.next)||Ke(e.prev,e,e.next)===0)){if(ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ja(r,t,e,n,i,s,o){if(!r)return;!o&&s&&dw(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?sw(r,n,i,s):rw(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),ja(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=ow(Os(r),t,e),Ja(r,t,e,n,i,s,2)):o===2&&aw(r,t,e,n,i,s):Ja(Os(r),t,e,n,i,s,1);break}}}function rw(r){let t=r.prev,e=r,n=r.next;if(Ke(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,h=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=h&&Oo(i,a,s,l,o,c,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function sw(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Ke(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,d=s.y,f=o.y,h=a<l?a<c?a:c:l<c?l:c,g=u<d?u<f?u:f:d<f?d:f,_=a>l?a>c?a:c:l>c?l:c,p=u>d?u>f?u:f:d>f?d:f,m=rd(h,g,t,e,n),y=rd(_,p,t,e,n),v=r.prevZ,x=r.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=h&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Oo(a,u,l,d,c,f,v.x,v.y)&&Ke(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=h&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Oo(a,u,l,d,c,f,x.x,x.y)&&Ke(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=h&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Oo(a,u,l,d,c,f,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=h&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Oo(a,u,l,d,c,f,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ow(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!nu(i,s)&&tg(i,n,n.next,s)&&Ka(i,s)&&Ka(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),ja(n),ja(n.next),n=r=s),n=n.next}while(n!==r);return Os(n)}function aw(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gw(o,a)){let l=eg(o,a);o=Os(o,o.next),l=Os(l,l.next),Ja(o,t,e,n,i,s,0),Ja(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function lw(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Q0(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(mw(c));for(i.sort(cw),s=0;s<i.length;s++)e=uw(i[s],e);return e}function cw(r,t){return r.x-t.x}function uw(r,t){let e=hw(r,t);if(!e)return t;let n=eg(e,r);return Os(n,n.next),Os(e,e.next)}function hw(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,d;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Oo(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(s-e.x),Ka(e,r)&&(d<u||d===u&&(e.x>i.x||e.x===i.x&&fw(i,e)))&&(i=e,u=d)),e=e.next;while(e!==a);return i}function fw(r,t){return Ke(r.prev,r,t.prev)<0&&Ke(t.next,r,r.next)<0}function dw(r,t,e,n){let i=r;do i.z===0&&(i.z=rd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,pw(i)}function pw(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function rd(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function mw(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Oo(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function gw(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!_w(r,t)&&(Ka(r,t)&&Ka(t,r)&&xw(r,t)&&(Ke(r.prev,r,t.prev)||Ke(r,t.prev,t))||nu(r,t)&&Ke(r.prev,r,r.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function nu(r,t){return r.x===t.x&&r.y===t.y}function tg(r,t,e,n){let i=Mc(Ke(r,t,e)),s=Mc(Ke(r,t,n)),o=Mc(Ke(e,n,r)),a=Mc(Ke(e,n,t));return!!(i!==s&&o!==a||i===0&&yc(r,e,t)||s===0&&yc(r,n,t)||o===0&&yc(e,r,n)||a===0&&yc(e,t,n))}function yc(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Mc(r){return r>0?1:r<0?-1:0}function _w(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&tg(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Ka(r,t){return Ke(r.prev,r,r.next)<0?Ke(r,t,r.next)>=0&&Ke(r,r.prev,t)>=0:Ke(r,t,r.prev)<0||Ke(r,r.next,t)<0}function xw(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function eg(r,t){let e=new sd(r.i,r.x,r.y),n=new sd(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function b0(r,t,e,n){let i=new sd(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ja(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function sd(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vw(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var ns=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];S0(t),w0(n,t);let o=t.length;e.forEach(S0);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,w0(n,e[l]);let a=iw.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function S0(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function w0(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Qa=class r extends Ge{constructor(t=new Ns([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Me(i,3)),this.setAttribute("uv",new Me(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:yw,v,x=!1,E,w,S,C;m&&(v=m.getSpacedPoints(u),x=!0,f=!1,E=m.computeFrenetFrames(u,!1),w=new D,S=new D,C=new D),f||(p=0,h=0,g=0,_=0);let b=a.extractPoints(c),M=b.shape,I=b.holes;if(!ns.isClockWise(M)){M=M.reverse();for(let B=0,k=I.length;B<k;B++){let P=I[B];ns.isClockWise(P)&&(I[B]=P.reverse())}}let V=ns.triangulateShape(M,I),G=M;for(let B=0,k=I.length;B<k;B++){let P=I[B];M=M.concat(P)}function j(B,k,P){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(k,P)}let W=M.length,Q=V.length;function J(B,k,P){let gt,it,F,ht=B.x-k.x,Ut=B.y-k.y,_t=P.x-B.x,R=P.y-B.y,T=ht*ht+Ut*Ut,q=ht*R-Ut*_t;if(Math.abs(q)>Number.EPSILON){let X=Math.sqrt(T),Y=Math.sqrt(_t*_t+R*R),nt=k.x-Ut/X,St=k.y+ht/X,vt=P.x-R/Y,Tt=P.y+_t/Y,Xt=((vt-nt)*R-(Tt-St)*_t)/(ht*R-Ut*_t);gt=nt+ht*Xt-B.x,it=St+Ut*Xt-B.y;let pt=gt*gt+it*it;if(pt<=2)return new ot(gt,it);F=Math.sqrt(pt/2)}else{let X=!1;ht>Number.EPSILON?_t>Number.EPSILON&&(X=!0):ht<-Number.EPSILON?_t<-Number.EPSILON&&(X=!0):Math.sign(Ut)===Math.sign(R)&&(X=!0),X?(gt=-Ut,it=ht,F=Math.sqrt(T)):(gt=ht,it=Ut,F=Math.sqrt(T/2))}return new ot(gt/F,it/F)}let at=[];for(let B=0,k=G.length,P=k-1,gt=B+1;B<k;B++,P++,gt++)P===k&&(P=0),gt===k&&(gt=0),at[B]=J(G[B],G[P],G[gt]);let L=[],dt,Vt=at.concat();for(let B=0,k=I.length;B<k;B++){let P=I[B];dt=[];for(let gt=0,it=P.length,F=it-1,ht=gt+1;gt<it;gt++,F++,ht++)F===it&&(F=0),ht===it&&(ht=0),dt[gt]=J(P[gt],P[F],P[ht]);L.push(dt),Vt=Vt.concat(dt)}for(let B=0;B<p;B++){let k=B/p,P=h*Math.cos(k*Math.PI/2),gt=g*Math.sin(k*Math.PI/2)+_;for(let it=0,F=G.length;it<F;it++){let ht=j(G[it],at[it],gt);ct(ht.x,ht.y,-P)}for(let it=0,F=I.length;it<F;it++){let ht=I[it];dt=L[it];for(let Ut=0,_t=ht.length;Ut<_t;Ut++){let R=j(ht[Ut],dt[Ut],gt);ct(R.x,R.y,-P)}}}let ne=g+_;for(let B=0;B<W;B++){let k=f?j(M[B],Vt[B],ne):M[B];x?(S.copy(E.normals[0]).multiplyScalar(k.x),w.copy(E.binormals[0]).multiplyScalar(k.y),C.copy(v[0]).add(S).add(w),ct(C.x,C.y,C.z)):ct(k.x,k.y,0)}for(let B=1;B<=u;B++)for(let k=0;k<W;k++){let P=f?j(M[k],Vt[k],ne):M[k];x?(S.copy(E.normals[B]).multiplyScalar(P.x),w.copy(E.binormals[B]).multiplyScalar(P.y),C.copy(v[B]).add(S).add(w),ct(C.x,C.y,C.z)):ct(P.x,P.y,d/u*B)}for(let B=p-1;B>=0;B--){let k=B/p,P=h*Math.cos(k*Math.PI/2),gt=g*Math.sin(k*Math.PI/2)+_;for(let it=0,F=G.length;it<F;it++){let ht=j(G[it],at[it],gt);ct(ht.x,ht.y,d+P)}for(let it=0,F=I.length;it<F;it++){let ht=I[it];dt=L[it];for(let Ut=0,_t=ht.length;Ut<_t;Ut++){let R=j(ht[Ut],dt[Ut],gt);x?ct(R.x,R.y+v[u-1].y,v[u-1].x+P):ct(R.x,R.y,d+P)}}}et(),st();function et(){let B=i.length/3;if(f){let k=0,P=W*k;for(let gt=0;gt<Q;gt++){let it=V[gt];bt(it[2]+P,it[1]+P,it[0]+P)}k=u+p*2,P=W*k;for(let gt=0;gt<Q;gt++){let it=V[gt];bt(it[0]+P,it[1]+P,it[2]+P)}}else{for(let k=0;k<Q;k++){let P=V[k];bt(P[2],P[1],P[0])}for(let k=0;k<Q;k++){let P=V[k];bt(P[0]+W*u,P[1]+W*u,P[2]+W*u)}}n.addGroup(B,i.length/3-B,0)}function st(){let B=i.length/3,k=0;wt(G,k),k+=G.length;for(let P=0,gt=I.length;P<gt;P++){let it=I[P];wt(it,k),k+=it.length}n.addGroup(B,i.length/3-B,1)}function wt(B,k){let P=B.length;for(;--P>=0;){let gt=P,it=P-1;it<0&&(it=B.length-1);for(let F=0,ht=u+p*2;F<ht;F++){let Ut=W*F,_t=W*(F+1),R=k+gt+Ut,T=k+it+Ut,q=k+it+_t,X=k+gt+_t;Ot(R,T,q,X)}}}function ct(B,k,P){l.push(B),l.push(k),l.push(P)}function bt(B,k,P){K(B),K(k),K(P);let gt=i.length/3,it=y.generateTopUV(n,i,gt-3,gt-2,gt-1);ut(it[0]),ut(it[1]),ut(it[2])}function Ot(B,k,P,gt){K(B),K(k),K(gt),K(k),K(P),K(gt);let it=i.length/3,F=y.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);ut(F[0]),ut(F[1]),ut(F[3]),ut(F[1]),ut(F[2]),ut(F[3])}function K(B){i.push(l[B*3+0]),i.push(l[B*3+1]),i.push(l[B*3+2])}function ut(B){s.push(B.x),s.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mw(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ed[i.type]().fromJSON(i)),new r(n,t.options)}},yw={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new ot(s,o),new ot(a,l),new ot(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[i*3],h=t[i*3+1],g=t[i*3+2],_=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-d),new ot(f,1-g),new ot(_,1-m)]:[new ot(a,1-l),new ot(u,1-d),new ot(h,1-g),new ot(p,1-m)]}};function Mw(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zc=class r extends id{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Jc=class r extends Ge{constructor(t=new Ns([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Me(i,3)),this.setAttribute("normal",new Me(s,3)),this.setAttribute("uv",new Me(o,2));function c(u){let d=i.length/3,f=u.extractPoints(e),h=f.shape,g=f.holes;ns.isClockWise(h)===!1&&(h=h.reverse());for(let p=0,m=g.length;p<m;p++){let y=g[p];ns.isClockWise(y)===!0&&(g[p]=y.reverse())}let _=ns.triangulateShape(h,g);for(let p=0,m=g.length;p<m;p++){let y=g[p];h=h.concat(y)}for(let p=0,m=h.length;p<m;p++){let y=h[p];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){let y=_[p],v=y[0]+d,x=y[1]+d,E=y[2]+d;n.push(v,x,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return bw(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function bw(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var ls=class r extends Ge{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new D,f=new D,h=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],v=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let w=E/e;d.x=-t*Math.cos(i+w*s)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+w*s)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(w+x,1-v),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let v=u[m][y+1],x=u[m][y],E=u[m+1][y],w=u[m+1][y+1];(m!==0||o>0)&&h.push(v,x,w),(m!==n-1||l<Math.PI)&&h.push(x,E,w)}this.setIndex(h),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fs=class r extends Ge{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new D,d=new D,f=new D;for(let h=0;h<=n;h++)for(let g=0;g<=i;g++){let _=g/i*s,p=h/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=i;g++){let _=(i+1)*h+g-1,p=(i+1)*(h-1)+g-1,m=(i+1)*(h-1)+g,y=(i+1)*h+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Cr=class extends Er{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Gt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var tl=class extends Er{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=V0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hi=class extends tl{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function bc(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Sw(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Jo=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},od=class extends Jo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sm,endingEnd:Sm}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case wm:s=t,a=2*e-n;break;case Tm:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wm:o=t,l=2*n-e;break;case Tm:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(n-e)/(i-e),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-h)*p+(1.5+h)*_+.5*g,x=h*p-h*_;for(let E=0;E!==a;++E)s[E]=m*o[u+E]+y*o[c+E]+v*o[l+E]+x*o[d+E];return s}},ad=class extends Jo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},ld=class extends Jo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Gi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bc(e,this.TimeBufferType),this.values=bc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bc(t.times,Array),values:bc(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ld(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ad(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new od(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cc:e=this.InterpolantFactoryMethodDiscrete;break;case Lf:e=this.InterpolantFactoryMethodLinear;break;case dh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cc;case this.InterpolantFactoryMethodLinear:return Lf;case this.InterpolantFactoryMethodSmooth:return dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Sw(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dh,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,f=d-n,h=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[f+g]||_!==e[h+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[d+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Gi.prototype.TimeBufferType=Float32Array;Gi.prototype.ValueBufferType=Float32Array;Gi.prototype.DefaultInterpolation=Lf;var zs=class extends Gi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Cc;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var cd=class extends Gi{};cd.prototype.ValueTypeName="color";var ud=class extends Gi{};ud.prototype.ValueTypeName="number";var hd=class extends Jo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)ei.slerpFlat(s,0,o,c-a,o,c,l);return s}},Kc=class extends Gi{InterpolantFactoryMethodLinear(t){return new hd(this.times,this.values,this.getValueSize(),t)}};Kc.prototype.ValueTypeName="quaternion";Kc.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Gi{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Cc;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends Gi{};fd.prototype.ValueTypeName="vector";var dd=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],g=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},ww=new dd,pd=class{constructor(t){this.manager=t!==void 0?t:ww,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};pd.DEFAULT_MATERIAL_NAME="__DEFAULT";var md=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var qh=new De,T0=new D,E0=new D,gd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;T0.setFromMatrixPosition(t.matrixWorld),e.position.copy(T0),E0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(E0),e.updateMatrixWorld(),qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _d=class extends gd{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends md{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new _d}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ld="\\[\\]\\.:\\/",Tw=new RegExp("["+Ld+"]","g"),Dd="[^"+Ld+"]",Ew="[^"+Ld.replace("\\.","")+"]",Aw=/((?:WC+[\/:])*)/.source.replace("WC",Dd),Cw=/(WCOD+)?/.source.replace("WCOD",Ew),Rw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),Pw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),Iw=new RegExp("^"+Aw+Cw+Rw+Pw+"$"),Lw=["material","materials","bones","map"],xd=class{constructor(t,e,n){let i=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tw,"")}static parseTrackName(t){let e=Iw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Lw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=xd;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DA=new Float32Array(1);var A0=new De,Ko=class{constructor(t,e,n=0,i=1/0){this.ray=new Uc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return A0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(A0),this}intersectObject(t,e=!0,n=[]){return vd(t,this,n,e),n.sort(C0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)vd(t[i],this,n,e);return n.sort(C0),n}};function C0(r,t){return r.distance-t.distance}function vd(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)vd(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Pr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function cg(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ea={duration:.5,overwrite:!1,delay:0},jd,Dn,Je,Ci=1e8,We=1/Ci,Vd=Math.PI*2,Dw=Vd/4,Uw=0,ug=Math.sqrt,Nw=Math.cos,Ow=Math.sin,xn=function(t){return typeof t=="string"},sn=function(t){return typeof t=="function"},Lr=function(t){return typeof t=="number"},fu=function(t){return typeof t>"u"},ar=function(t){return typeof t=="object"},si=function(t){return t!==!1},Qd=function(){return typeof window<"u"},iu=function(t){return sn(t)||xn(t)},hg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Un=Array.isArray,Hd=/(?:-?\.?\d|\.)+/gi,tp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ws=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ud=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ep=/[+-]=-?[.\d]+/,fg=/[^,'"\[\]\s]+/gi,Fw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,je,sr,Gd,np,xi={},au={},dg,pg=function(t){return(au=Gs(t,xi))&&Nn},du=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ol=function(t,e){return!e&&console.warn(t)},mg=function(t,e){return t&&(xi[t]=e)&&au&&(au[t]=e)||xi},al=function(){return 0},zw={suppressEvents:!0,isStart:!0,kill:!1},ru={suppressEvents:!0,kill:!1},Bw={suppressEvents:!0},ip={},us=[],Wd={},gg,ii={},Nd={},ng=30,su=[],rp="",sp=function(t){var e=t[0],n,i;if(ar(e)||sn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=su.length;i--&&!su[i].targetTest(e););n=su[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new lp(t[i],n)))||t.splice(i,1);return t},hs=function(t){return t._gsap||sp(Ri(t))[0]._gsap},op=function(t,e,n){return(n=t[e])&&sn(n)?t[e]():fu(n)&&t.getAttribute&&t.getAttribute(e)||n},Gn=function(t,e){return(t=t.split(",")).forEach(e)||t},on=function(t){return Math.round(t*1e5)/1e5||0},bn=function(t){return Math.round(t*1e7)/1e7||0},Xs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},kw=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},lu=function(){var t=us.length,e=us.slice(0),n,i;for(Wd={},us.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},_g=function(t,e,n,i){us.length&&!Dn&&lu(),t.render(e,n,i||Dn&&e<0&&(t._initted||t._startAt)),us.length&&!Dn&&lu()},xg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(fg).length<2?e:xn(t)?t.trim():t},vg=function(t){return t},Pi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Vw=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Gs=function(t,e){for(var n in e)t[n]=e[n];return t},ig=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ar(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},cu=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},il=function(t){var e=t.parent||je,n=t.keyframes?Vw(Un(t.keyframes)):Pi;if(si(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Hw=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},yg=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},pu=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},fs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ks=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Gw=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Xd=function(t,e,n,i){return t._startAt&&(Dn?t._startAt.revert(ru):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Ww=function r(t){return!t||t._ts&&r(t.parent)},rg=function(t){return t._repeat?na(t._tTime,t=t.duration()+t._rDelay)*t:0},na=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},uu=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},mu=function(t){return t._end=bn(t._start+(t._tDur/Math.abs(t._ts||t._rts||We)||0))},gu=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=bn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),mu(t),n._dirty||ks(n,t)),t},Mg=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=uu(t.rawTime(),e),(!e._dur||ul(0,e.totalDuration(),n)-e._tTime>We)&&e.render(n,!0)),ks(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-We}},or=function(t,e,n,i){return e.parent&&fs(e),e._start=bn((Lr(n)?n:n||t!==je?Ai(t,n,e):t._time)+e._delay),e._end=bn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),yg(t,e,"_first","_last",t._sort?"_start":0),qd(e)||(t._recent=e),i||Mg(t,e),t._ts<0&&gu(t,t._tTime),t},bg=function(t,e){return(xi.ScrollTrigger||du("scrollTrigger",e))&&xi.ScrollTrigger.create(e,t)},Sg=function(t,e,n,i,s){if(hp(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Dn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&gg!==ri.frame)return us.push(t),t._lazy=[s,i],1},Xw=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},qd=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},qw=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Xw(t)&&!(!t._initted&&qd(t))||(t._ts<0||t._dp._ts<0)&&!qd(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=ul(0,t._tDur,e),u=na(l,a),t._yoyo&&u&1&&(o=1-o),u!==na(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Dn||i||t._zTime===We||!e&&t._zTime){if(!t._initted&&Sg(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?We:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Xd(t,e,n,!0),t._onUpdate&&!n&&_i(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&_i(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&fs(t,1),!n&&!Dn&&(_i(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Yw=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},ia=function(t,e,n,i){var s=t._repeat,o=bn(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:bn(o*(s+1)+t._rDelay*s):o,a>0&&!i&&gu(t,t._tTime=t._tDur*a),t.parent&&mu(t),n||ks(t.parent,t),t},sg=function(t){return t instanceof En?ks(t):ia(t,t._dur)},$w={_start:0,endTime:al,totalDuration:al},Ai=function r(t,e,n){var i=t.labels,s=t._recent||$w,o=t.duration()>=Ci?s.endTime(!1):t._dur,a,l,c;return xn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Un(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},rl=function(t,e,n){var i=Lr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=si(l.vars.inherit)&&l.parent;o.immediateRender=si(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new un(e[0],o,e[s+1])},ds=function(t,e){return t||t===0?e(t):e},ul=function(t,e,n){return n<t?t:n>e?e:n},An=function(t,e){return!xn(t)||!(e=Fw.exec(t))?"":e[1]},Zw=function(t,e,n){return ds(n,function(i){return ul(t,e,i)})},Yd=[].slice,wg=function(t,e){return t&&ar(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ar(t[0]))&&!t.nodeType&&t!==sr},Jw=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return xn(i)&&!e||wg(i,1)?(s=n).push.apply(s,Ri(i)):n.push(i)})||n},Ri=function(t,e,n){return Je&&!e&&Je.selector?Je.selector(t):xn(t)&&!n&&(Gd||!ra())?Yd.call((e||np).querySelectorAll(t),0):Un(t)?Jw(t,n):wg(t)?Yd.call(t,0):t?[t]:[]},$d=function(t){return t=Ri(t)[0]||ol("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ri(e,n.querySelectorAll?n:n===t?ol("Invalid scope")||np.createElement("div"):t)}},Tg=function(t){return t.sort(function(){return .5-Math.random()})},Eg=function(t){if(sn(t))return t;var e=ar(t)?t:{each:t},n=Vs(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,d=i;return xn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(f,h,g){var _=(g||e).length,p=o[_],m,y,v,x,E,w,S,C,b;if(!p){if(b=e.grid==="auto"?0:(e.grid||[1,Ci])[1],!b){for(S=-Ci;S<(S=g[b++].getBoundingClientRect().left)&&b<_;);b<_&&b--}for(p=o[_]=[],m=l?Math.min(b,_)*u-.5:i%b,y=b===Ci?0:l?_*d/b-.5:i/b|0,S=0,C=Ci,w=0;w<_;w++)v=w%b-m,x=y-(w/b|0),p[w]=E=c?Math.abs(c==="y"?x:v):ug(v*v+x*x),E>S&&(S=E),E<C&&(C=E);i==="random"&&Tg(p),p.max=S-C,p.min=C,p.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(b>_?_-1:c?c==="y"?_/b:b:Math.max(b,_/b))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=An(e.amount||e.each)||0,n=n&&_<0?Ng(n):n}return _=(p[f]-p.min)/p.max||0,bn(p.b+(n?n(_):_)*p.v)+p.u}},Zd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=bn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Lr(n)?0:An(n))}},Ag=function(t,e){var n=Un(t),i,s;return!n&&ar(t)&&(i=n=t.radius||Ci,t.values?(t=Ri(t.values),(s=!Lr(t[0]))&&(i*=i)):t=Zd(t.increment)),ds(e,n?sn(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ci,u=0,d=t.length,f,h;d--;)s?(f=t[d].x-a,h=t[d].y-l,f=f*f+h*h):f=Math.abs(t[d]-a),f<c&&(c=f,u=d);return u=!i||c<=i?t[u]:o,s||u===o||Lr(o)?u:u+An(o)}:Zd(t))},Cg=function(t,e,n,i){return ds(Un(t)?!e:n===!0?!!(n=0):!i,function(){return Un(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Kw=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},jw=function(t,e){return function(n){return t(parseFloat(n))+(e||An(n))}},Qw=function(t,e,n){return Pg(t,e,0,1,n)},Rg=function(t,e,n){return ds(n,function(i){return t[~~e(i)]})},tT=function r(t,e,n){var i=e-t;return Un(t)?Rg(t,r(0,t.length),e):ds(n,function(s){return(i+(s-t)%i)%i+t})},eT=function r(t,e,n){var i=e-t,s=i*2;return Un(t)?Rg(t,r(0,t.length-1),e):ds(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},sa=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?fg:Hd),n+=t.substr(e,i-e)+Cg(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},Pg=function(t,e,n,i,s){var o=e-t,a=i-n;return ds(s,function(l){return n+((l-t)/o*a||0)})},nT=function r(t,e,n,i){var s=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!s){var o=xn(t),a={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Un(t)&&!Un(e)){for(u=[],d=t.length,f=d-2,c=1;c<d;c++)u.push(r(t[c-1],t[c]));d--,s=function(g){g*=d;var _=Math.min(f,~~g);return u[_](g-_)},n=e}else i||(t=Gs(Un(t)?[]:{},t));if(!u){for(l in e)cp.call(a,t,l,"get",e[l]);s=function(g){return pp(g,a)||(o?t.p:t)}}}return ds(n,s)},og=function(t,e,n){var i=t.labels,s=Ci,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},_i=function(t,e,n){var i=t.vars,s=i[e],o=Je,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&us.length&&lu(),a&&(Je=a),u=l?s.apply(c,l):s.call(c),Je=o,u},el=function(t){return fs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Dn),t.progress()<1&&_i(t,"onInterrupt"),t},ta,Ig=[],Lg=function(t){if(t)if(t=!t.name&&t.default||t,Qd()||t.headless){var e=t.name,n=sn(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:al,render:pp,add:cp,kill:xT,modifier:_T,rawVars:0},o={targetTest:0,get:0,getSetter:_u,aliases:{},register:0};if(ra(),t!==i){if(ii[e])return;Pi(i,Pi(cu(t,s),o)),Gs(i.prototype,Gs(s,cu(t,o))),ii[i.prop=e]=i,t.targetTest&&(su.push(i),ip[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}mg(e,i),t.register&&t.register(Nn,i,Wn)}else Ig.push(t)},Ve=255,nl={aqua:[0,Ve,Ve],lime:[0,Ve,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ve],navy:[0,0,128],white:[Ve,Ve,Ve],olive:[128,128,0],yellow:[Ve,Ve,0],orange:[Ve,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ve,0,0],pink:[Ve,192,203],cyan:[0,Ve,Ve],transparent:[Ve,Ve,Ve,0]},Od=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Ve+.5|0},Dg=function(t,e,n){var i=t?Lr(t)?[t>>16,t>>8&Ve,t&Ve]:0:nl.black,s,o,a,l,c,u,d,f,h,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),nl[t])i=nl[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Ve,i&Ve,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Ve,t&Ve]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Hd),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Od(l+1/3,s,o),i[1]=Od(l,s,o),i[2]=Od(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(tp),n&&i.length<4&&(i[3]=1),i}else i=t.match(Hd)||nl.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/Ve,o=i[1]/Ve,a=i[2]/Ve,d=Math.max(s,o,a),f=Math.min(s,o,a),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(o-a)/h+(o<a?6:0):d===o?(a-s)/h+2:(s-o)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Ug=function(t){var e=[],n=[],i=-1;return t.split(Ir).forEach(function(s){var o=s.match(Ws)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},ag=function(t,e,n){var i="",s=(t+i).match(Ir),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return t;if(s=s.map(function(f){return(f=Dg(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Ug(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Ir,"1").split(Ws),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(Ir),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},Ir=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in nl)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),iT=/hsl[a]?\(/,ap=function(t){var e=t.join(" "),n;if(Ir.lastIndex=0,Ir.test(e))return n=iT.test(e),t[1]=ag(t[1],n),t[0]=ag(t[0],n,Ug(t[1])),!0},ll,ri=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,f,h,g=function _(p){var m=r()-i,y=p===!0,v,x,E,w;if((m>t||m<0)&&(n+=m-e),i+=m,E=i-n,v=E-o,(v>0||y)&&(w=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,o+=v+(v>=s?4:s-v),x=1),y||(l=c(_)),x)for(h=0;h<a.length;h++)a[h](E,f,w,p)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){dg&&(!Gd&&Qd()&&(sr=Gd=window,np=sr.document||{},xi.gsap=Nn,(sr.gsapVersions||(sr.gsapVersions=[])).push(Nn.version),pg(au||sr.GreenSockGlobals||!sr.gsap&&sr||{}),Ig.forEach(Lg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,o-d.time*1e3+1|0)},ll=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ll=0,c=al},lagSmoothing:function(p,m){t=p||1/0,e=Math.min(m||33,t)},fps:function(p){s=1e3/(p||240),o=d.time*1e3+s},add:function(p,m,y){var v=m?function(x,E,w,S){p(x,E,w,S),d.remove(v)}:p;return d.remove(p),a[y?"unshift":"push"](v),ra(),v},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&h>=m&&h--},_listeners:a},d})(),ra=function(){return!ll&&ri.wake()},Ae={},rT=/^[\d.\-M][\d.\-,\s]/,sT=/["']/g,oT=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(sT,"").trim():+c,i=l.substr(a+1).trim();return e},aT=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},lT=function(t){var e=(t+"").split("("),n=Ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[oT(e[1])]:aT(t).split(",").map(xg)):Ae._CE&&rT.test(t)?Ae._CE("",t):n},Ng=function(t){return function(e){return 1-t(1-e)}},Og=function r(t,e){for(var n=t._first,i;n;)n instanceof En?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},Vs=function(t,e){return t&&(sn(t)?t:Ae[t]||lT(t))||e},qs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Gn(t,function(a){Ae[a]=xi[a]=s,Ae[o=a.toLowerCase()]=n;for(var l in s)Ae[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ae[a+"."+l]=s[l]}),s},Fg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Fd=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Vd*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Ow((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Fg(a);return s=Vd/s,l.config=function(c,u){return r(t,c,u)},l},zd=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Fg(n);return i.config=function(s){return r(t,s)},i};Gn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;qs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Ae.Linear.easeNone=Ae.none=Ae.Linear.easeIn;qs("Elastic",Fd("in"),Fd("out"),Fd());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};qs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);qs("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});qs("Circ",function(r){return-(ug(1-r*r)-1)});qs("Sine",function(r){return r===1?1:-Nw(r*Dw)+1});qs("Back",zd("in"),zd("out"),zd());Ae.SteppedEase=Ae.steps=xi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-We;return function(a){return((i*ul(0,o,a)|0)+s)*n}}};ea.ease=Ae["quad.out"];Gn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return rp+=r+","+r+"Params,"});var lp=function(t,e){this.id=Uw++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:op,this.set=e?e.getSetter:_u},cl=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,ia(this,+e.duration,1,1),this.data=e.data,Je&&(this._ctx=Je,Je.data.push(this)),ll||ri.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,ia(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ra(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(gu(this,n),!s._dp||s.parent||Mg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&or(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===We||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),_g(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+rg(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+rg(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?na(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-We?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?uu(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-We?0:this._rts,this.totalTime(ul(-Math.abs(this._delay),this._tDur,s),i!==!1),mu(this),Gw(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(ra(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==We&&(this._tTime-=We)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&or(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?uu(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Bw);var i=Dn;return Dn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Dn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,sg(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,sg(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ai(this,n),si(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,si(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-We:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-We,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-We)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=sn(n)?n:vg,a=function(){var c=i.then;i.then=null,sn(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){el(this)},r})();Pi(cl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-We,_prom:0,_ps:!1,_rts:1});var En=(function(r){cg(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=si(n.sortChildren),je&&or(n.parent||je,Pr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&bg(Pr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return rl(0,arguments,this),this},e.from=function(i,s,o){return rl(1,arguments,this),this},e.fromTo=function(i,s,o,a){return rl(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,il(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new un(i,s,Ai(this,o),1),this},e.call=function(i,s,o){return or(this,un.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new un(i,o,Ai(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,il(o).immediateRender=si(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,il(a).immediateRender=si(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:bn(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,g,_,p,m,y,v,x,E,w,S;if(this!==je&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,x=this._start,v=this._ts,m=!v,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(f=bn(u%p),u===l?(_=this._repeat,f=c):(_=~~(u/p),_&&_===u/p&&(f=c,_--),f>c&&(f=c)),E=na(this._tTime,p),!a&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),w&&_&1&&(f=c-f,S=1),_!==E&&!this._lock){var C=w&&E&1,b=C===(w&&_&1);if(_<E&&(C=!C),a=C?0:u%c?c:u,this._lock=1,this.render(a||(S?0:bn(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&_i(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Og(this,S)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Yw(this,bn(a),bn(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&f&&!s&&!_&&(_i(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(h=this._first;h;){if(g=h._next,(h._act||f>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,o),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=-We);break}}h=g}else{h=this._last;for(var M=i<0?i:f;h;){if(g=h._prev,(h._act||M<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(M-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(M-h._start)*h._ts,s,o||Dn&&(h._initted||h._startAt)),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=M?-We:We);break}}h=g}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-We)._zTime=f>=a?1:-1,this._ts))return this._start=x,mu(this),this.render(i,s,o);this._onUpdate&&!s&&_i(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&fs(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(_i(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Lr(s)||(s=Ai(this,s,i)),!(i instanceof cl)){if(Un(i))return i.forEach(function(a){return o.add(a,s)}),this;if(xn(i))return this.addLabel(i,s);if(sn(i))i=un.delayedCall(0,i);else return this}return this!==i?or(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ci);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof un?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return xn(i)?this.removeLabel(i):sn(i)?this.killTweensOf(i):(pu(this,i),i===this._recent&&(this._recent=this._last),ks(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=bn(ri.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Ai(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=un.delayedCall(0,s||al,o);return a.data="isPause",this._hasPause=1,or(this,a,Ai(this,i))},e.removePause=function(i){var s=this._first;for(i=Ai(this,i);s;)s._start===i&&s.data==="isPause"&&fs(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)cs!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Ri(i),l=this._first,c=Lr(s),u;l;)l instanceof un?kw(l._targets,a)&&(c?(!cs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Ai(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,g=un.to(o,Pi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||We,onStart:function(){if(o.pause(),!h){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&ia(g,p,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,d||[])}},s));return f?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,Pi({startAt:{time:Ai(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),og(this,Ai(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),og(this,Ai(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+We)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return ks(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ks(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ci,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,or(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ia(o,o===je&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(je._ts&&(_g(je,uu(i,je)),gg=ri.frame),ri.frame>=ng){ng+=oi.autoSleep||120;var s=je._first;if((!s||!s._ts)&&oi.autoSleep&&ri._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ri.sleep()}}},t})(cl);Pi(En.prototype,{_lock:0,_hasPause:0,_forcing:0});var cT=function(t,e,n,i,s,o,a){var l=new Wn(this._pt,t,e,0,1,dp,null,s),c=0,u=0,d,f,h,g,_,p,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=sa(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),f=n.match(Ud)||[];d=Ud.exec(i);)g=d[0],_=i.substring(c,d.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),g!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?Xs(p,g)-p:parseFloat(g)-p,m:h&&h<4?Math.round:0},c=Ud.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(ep.test(i)||m)&&(l.e=0),this._pt=l,l},cp=function(t,e,n,i,s,o,a,l,c,u){sn(i)&&(i=i(s||0,t,o));var d=t[e],f=n!=="get"?n:sn(d)?c?t[e.indexOf("set")||!sn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,h=sn(d)?c?pT:kg:fp,g;if(xn(i)&&(~i.indexOf("random(")&&(i=sa(i)),i.charAt(1)==="="&&(g=Xs(f,i)+(An(f)||0),(g||g===0)&&(i=g))),!u||f!==i||Jd)return!isNaN(f*i)&&i!==""?(g=new Wn(this._pt,t,e,+f||0,i-(f||0),typeof d=="boolean"?gT:Vg,0,h),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!d&&!(e in t)&&du(e,i),cT.call(this,t,e,f,i,h,l||oi.stringFilter,c))},uT=function(t,e,n,i,s){if(sn(t)&&(t=sl(t,s,e,n,i)),!ar(t)||t.style&&t.nodeType||Un(t)||hg(t))return xn(t)?sl(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=sl(t[a],s,e,n,i);return o},up=function(t,e,n,i,s,o){var a,l,c,u;if(ii[t]&&(a=new ii[t]).init(s,a.rawVars?e[t]:uT(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Wn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==ta))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},cs,Jd,hp=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,g=t._dur,_=t._startAt,p=t._targets,m=t.parent,y=m&&m.data==="nested"?m.vars.targets:p,v=t._overwrite==="auto"&&!jd,x=t.timeline,E,w,S,C,b,M,I,U,V,G,j,W,Q;if(x&&(!f||!s)&&(s="none"),t._ease=Vs(s,ea.ease),t._yEase=d?Ng(Vs(d===!0?s:d,ea.ease)):0,d&&t._yoyo&&!t._repeat&&(d=t._yEase,t._yEase=t._ease,t._ease=d),t._from=!x&&!!i.runBackwards,!x||f&&!i.stagger){if(U=p[0]?hs(p[0]).harness:0,W=U&&i[U.prop],E=cu(i,ip),_&&(_._zTime<0&&_.progress(1),e<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&g?ru:zw),_._lazy=0),o){if(fs(t._startAt=un.set(p,Pi({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&si(l),startAt:null,delay:0,onUpdate:c&&function(){return _i(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Dn||!a&&!h)&&t._startAt.revert(ru),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&g&&!_){if(e&&(a=!1),S=Pi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&si(l),immediateRender:a,stagger:0,parent:m},E),W&&(S[U.prop]=W),fs(t._startAt=un.set(p,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Dn?t._startAt.revert(ru):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,We,We);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&si(l)||l&&!g,w=0;w<p.length;w++){if(b=p[w],I=b._gsap||sp(p)[w]._gsap,t._ptLookup[w]=G={},Wd[I.id]&&us.length&&lu(),j=y===p?w:y.indexOf(b),U&&(V=new U).init(b,W||E,t,j,y)!==!1&&(t._pt=C=new Wn(t._pt,b,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function(J){G[J]=C}),V.priority&&(M=1)),!U||W)for(S in E)ii[S]&&(V=up(S,E,t,j,b,y))?V.priority&&(M=1):G[S]=C=cp.call(t,b,S,"get",E[S],j,y,0,i.stringFilter);t._op&&t._op[w]&&t.kill(b,t._op[w]),v&&t._pt&&(cs=t,je.killTweensOf(b,G,t.globalTime(e)),Q=!t.parent,cs=0),t._pt&&l&&(Wd[I.id]=1)}M&&mp(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Q,f&&e<=0&&x.render(Ci,!0,!0)},hT=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,f,h;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,h=t._targets.length;h--;){if(u=f[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Jd=1,t.vars[e]="+=0",hp(t,a),Jd=0,l?ol(e+" not eligible for reset"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=on(n)+An(d.e)),d.b&&(d.b=u.s+An(d.b))},fT=function(t,e){var n=t[0]?hs(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Gs({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},dT=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Un(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},sl=function(t,e,n,i,s){return sn(t)?t.call(e,n,i,s):xn(t)&&~t.indexOf("random(")?sa(t):t},zg=rp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Bg={};Gn(zg+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Bg[r]=1});var un=(function(r){cg(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:il(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,y=i.parent||je,v=(Un(n)||hg(n)?Lr(n[0]):"length"in i)?[n]:Ri(n),x,E,w,S,C,b,M,I;if(a._targets=v.length?sp(v):ol("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,g||f||iu(c)||iu(u)){if(i=a.vars,x=a.timeline=new En({data:"nested",defaults:_||{},targets:y&&y.data==="nested"?y.vars.targets:v}),x.kill(),x.parent=x._dp=Pr(a),x._start=0,f||iu(c)||iu(u)){if(S=v.length,M=f&&Eg(f),ar(f))for(C in f)~zg.indexOf(C)&&(I||(I={}),I[C]=f[C]);for(E=0;E<S;E++)w=cu(i,Bg),w.stagger=0,m&&(w.yoyoEase=m),I&&Gs(w,I),b=v[E],w.duration=+sl(c,Pr(a),E,b,v),w.delay=(+sl(u,Pr(a),E,b,v)||0)-a._delay,!f&&S===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),x.to(b,w,M?M(E,b,v):0),x._ease=Ae.none;x.duration()?c=u=0:a.timeline=0}else if(g){il(Pi(x.vars.defaults,{ease:"none"})),x._ease=Vs(g.ease||i.ease||"none");var U=0,V,G,j;if(Un(g))g.forEach(function(W){return x.to(v,W,">")}),x.duration();else{w={};for(C in g)C==="ease"||C==="easeEach"||dT(C,g[C],w,g.easeEach);for(C in w)for(V=w[C].sort(function(W,Q){return W.t-Q.t}),U=0,E=0;E<V.length;E++)G=V[E],j={ease:G.e,duration:(G.t-(E?V[E-1].t:0))/100*c},j[C]=G.v,x.to(v,j,U),U+=j.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return h===!0&&!jd&&(cs=Pr(a),je.killTweensOf(v),cs=0),or(y,Pr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!g&&a._start===bn(y._time)&&si(d)&&Ww(Pr(a))&&y.data!=="nested")&&(a._tTime=-We,a.render(Math.max(0,-u)||0)),p&&bg(Pr(a),p),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-We&&!u?l:i<We?0:i,f,h,g,_,p,m,y,v,x;if(!c)qw(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(f=d,v=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(f=bn(d%_),d===l?(g=this._repeat,f=c):(g=~~(d/_),g&&g===bn(d/_)&&(f=c,g--),f>c&&(f=c)),m=this._yoyo&&g&1,m&&(x=this._yEase,f=c-f),p=na(this._tTime,_),f===a&&!o&&this._initted&&g===p)return this._tTime=d,this;g!==p&&(v&&this._yEase&&Og(v,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==_&&this._initted&&(this._lock=o=1,this.render(bn(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(Sg(this,u?i:f,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(x||this._ease)(f/c),this._from&&(this.ratio=y=1-y),f&&!a&&!s&&!g&&(_i(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;v&&v.render(i<0?i:v._dur*v._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Xd(this,i,s,o),_i(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&_i(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Xd(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&fs(this,1),!s&&!(u&&!a)&&(d||a||m)&&(_i(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){ll||ri.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||hp(this,c),u=this._ease(c/this._dur),hT(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(gu(this,0),this.parent||yg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?el(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,cs&&cs.vars.overwrite!==!0)._first||el(this),this.parent&&o!==this.timeline.totalDuration()&&ia(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ri(i):a,c=this._ptLookup,u=this._pt,d,f,h,g,_,p,m;if((!s||s==="all")&&Hw(a,l))return s==="all"&&(this._pt=0),el(this);for(d=this._op=this._op||[],s!=="all"&&(xn(s)&&(_={},Gn(s,function(y){return _[y]=1}),s=_),s=fT(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],s==="all"?(d[m]=s,g=f,h={}):(h=d[m]=d[m]||{},g=s);for(_ in g)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&pu(this,p,"_pt"),delete f[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&el(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return rl(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return rl(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return je.killTweensOf(i,s,o)},t})(cl);Pi(un.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Gn("staggerTo,staggerFrom,staggerFromTo",function(r){un[r]=function(){var t=new En,e=Yd.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var fp=function(t,e,n){return t[e]=n},kg=function(t,e,n){return t[e](n)},pT=function(t,e,n,i){return t[e](i.fp,n)},mT=function(t,e,n){return t.setAttribute(e,n)},_u=function(t,e){return sn(t[e])?kg:fu(t[e])&&t.setAttribute?mT:fp},Vg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},gT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},dp=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},pp=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},_T=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},xT=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?pu(this,e,"_pt"):e.dep||(n=1),e=i;return!n},vT=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},mp=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Wn=(function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Vg,this.d=l||this,this.set=c||fp,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=vT,this.m=n,this.mt=s,this.tween=i},r})();Gn(rp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return ip[r]=1});xi.TweenMax=xi.TweenLite=un;xi.TimelineLite=xi.TimelineMax=En;je=new En({sortChildren:!1,defaults:ea,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=ap;var Hs=[],ou={},yT=[],lg=0,MT=0,Bd=function(t){return(ou[t]||yT).map(function(e){return e()})},Kd=function(){var t=Date.now(),e=[];t-lg>2&&(Bd("matchMediaInit"),Hs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=sr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Bd("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),lg=t,Bd("matchMedia"))},Hg=(function(){function r(e,n){this.selector=n&&$d(n),this.data=[],this._r=[],this.isReverted=!1,this.id=MT++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){sn(n)&&(s=i,i=n,n=sn);var o=this,a=function(){var c=Je,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=$d(s)),Je=o,d=i.apply(o,arguments),sn(d)&&o._r.push(d),Je=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===sn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Je;Je=null,n(this),Je=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof un&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof En?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof un)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Hs.length;o--;)Hs[o].id===this.id&&Hs.splice(o,1)},t.revert=function(n){this.kill(n||{})},r})(),bT=(function(){function r(e){this.contexts=[],this.scope=e,Je&&Je.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){ar(n)||(n={matches:n});var o=new Hg(0,s||this.scope),a=o.conditions={},l,c,u;Je&&!o.selector&&(o.selector=Je.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=sr.matchMedia(n[c]),l&&(Hs.indexOf(o)<0&&Hs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Kd):l.addEventListener("change",Kd)));return u&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),hu={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Lg(i)})},timeline:function(t){return new En(t)},getTweensOf:function(t,e){return je.getTweensOf(t,e)},getProperty:function(t,e,n,i){xn(t)&&(t=Ri(t)[0]);var s=hs(t||{}).get,o=n?vg:xg;return n==="native"&&(n=""),t&&(e?o((ii[e]&&ii[e].get||s)(t,e,n,i)):function(a,l,c){return o((ii[a]&&ii[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Ri(t),t.length>1){var i=t.map(function(u){return Nn.quickSetter(u,e,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}t=t[0]||{};var o=ii[e],a=hs(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;ta._pt=0,d.init(t,n?u+n:u,ta,0,[t]),d.render(1,d),ta._pt&&pp(1,ta)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=Nn.to(t,Gs((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return je.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Vs(t.ease,ea.ease)),ig(ea,t||{})},config:function(t){return ig(oi,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ii[a]&&!xi[a]&&ol(e+" effect requires "+a+" plugin.")}),Nd[e]=function(a,l,c){return n(Ri(a),Pi(l||{},s),c)},o&&(En.prototype[e]=function(a,l,c){return this.add(Nd[e](a,ar(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Ae[t]=Vs(e)},parseEase:function(t,e){return arguments.length?Vs(t,e):Ae},getById:function(t){return je.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new En(t),i,s;for(n.smoothChildTiming=si(t.smoothChildTiming),je.remove(n),n._dp=0,n._time=n._tTime=je._time,i=je._first;i;)s=i._next,(e||!(!i._dur&&i instanceof un&&i.vars.onComplete===i._targets[0]))&&or(n,i,i._start-i._delay),i=s;return or(je,n,0),n},context:function(t,e){return t?new Hg(t,e):Je},matchMedia:function(t){return new bT(t)},matchMediaRefresh:function(){return Hs.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Kd()},addEventListener:function(t,e){var n=ou[t]||(ou[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=ou[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:tT,wrapYoyo:eT,distribute:Eg,random:Cg,snap:Ag,normalize:Qw,getUnit:An,clamp:Zw,splitColor:Dg,toArray:Ri,selector:$d,mapRange:Pg,pipe:Kw,unitize:jw,interpolate:nT,shuffle:Tg},install:pg,effects:Nd,ticker:ri,updateRoot:En.updateRoot,plugins:ii,globalTimeline:je,core:{PropTween:Wn,globals:mg,Tween:un,Timeline:En,Animation:cl,getCache:hs,_removeLinkedListItem:pu,reverting:function(){return Dn},context:function(t){return t&&Je&&(Je.data.push(t),t._ctx=Je),Je},suppressOverwrites:function(t){return jd=t}}};Gn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return hu[r]=un[r]});ri.add(En.updateRoot);ta=hu.to({},{duration:0});var ST=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},wT=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=ST(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},kd=function(t,e){return{name:t,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(xn(s)&&(l={},Gn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}wT(a,s)}}}},Nn=hu.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Dn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},kd("roundProps",Zd),kd("modifiers"),kd("snap",Ag))||hu;un.version=En.version=Nn.version="3.12.5";dg=1;Qd()&&ra();var TT=Ae.Power0,ET=Ae.Power1,AT=Ae.Power2,CT=Ae.Power3,RT=Ae.Power4,PT=Ae.Linear,IT=Ae.Quad,LT=Ae.Cubic,DT=Ae.Quart,UT=Ae.Quint,NT=Ae.Strong,OT=Ae.Elastic,FT=Ae.Back,zT=Ae.SteppedEase,BT=Ae.Bounce,kT=Ae.Sine,VT=Ae.Expo,HT=Ae.Circ;var Gg,ps,aa,bp,Js,GT,Wg,Sp,WT=function(){return typeof window<"u"},Ur={},Zs=180/Math.PI,la=Math.PI/180,oa=Math.atan2,Xg=1e8,wp=/([A-Z])/g,XT=/(left|right|width|margin|padding|x)/i,qT=/[\s,\(]\S/,lr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},xp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},YT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},$T=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ZT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},jg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Qg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},JT=function(t,e,n){return t.style[e]=n},KT=function(t,e,n){return t.style.setProperty(e,n)},jT=function(t,e,n){return t._gsap[e]=n},QT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},tE=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},eE=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Qe="transform",ai=Qe+"Origin",nE=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Ur&&s){if(this.tfm=this.tfm||{},t!=="transform")t=lr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Dr(i,a)}):this.tfm[t]=o.x?o[t]:Dr(i,t),t===ai&&(this.tfm.zOrigin=o.zOrigin);else return lr.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Qe)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ai,e,"")),t=Qe}(s||e)&&this.props.push(t,e,s[t])},t_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},iE=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(wp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Sp(),(!s||!s.isStart)&&!n[Qe]&&(t_(n),i.zOrigin&&n[ai]&&(n[ai]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},e_=function(t,e){var n={target:t,props:[],revert:iE,save:nE};return t._gsap||Nn.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},n_,vp=function(t,e){var n=ps.createElementNS?ps.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ps.createElement(t);return n&&n.style?n:ps.createElement(t)},cr=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(wp,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,ca(e)||e,1)||""},qg="O,Moz,ms,Ms,Webkit".split(","),ca=function(t,e,n){var i=e||Js,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(qg[o]+t in s););return o<0?null:(o===3?"ms":o>=0?qg[o]:"")+t},yp=function(){WT()&&window.document&&(Gg=window,ps=Gg.document,aa=ps.documentElement,Js=vp("div")||{style:{}},GT=vp("div"),Qe=ca(Qe),ai=Qe+"Origin",Js.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",n_=!!ca("perspective"),Sp=Nn.core.reverting,bp=1)},gp=function r(t){var e=vp("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(aa.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),aa.removeChild(e),this.style.cssText=s,o},Yg=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},i_=function(t){var e;try{e=t.getBBox()}catch{e=gp.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===gp||(e=gp.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Yg(t,["x","cx","x1"])||0,y:+Yg(t,["y","cy","y1"])||0,width:0,height:0}:e},r_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&i_(t))},Ks=function(t,e){if(e){var n=t.style,i;e in Ur&&e!==ai&&(e=Qe),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(wp,"-$1").toLowerCase())):n.removeAttribute(e)}},ms=function(t,e,n,i,s,o){var a=new Wn(t._pt,e,n,0,1,o?Qg:jg);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},$g={deg:1,rad:1,turn:1},rE={grid:1,flex:1},gs=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Js.style,l=XT.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",g,_,p,m;if(i===o||!s||$g[i]||$g[o])return s;if(o!=="px"&&!f&&(s=r(t,e,n,"px")),m=t.getCTM&&r_(t),(h||o==="%")&&(Ur[e]||~e.indexOf("adius")))return g=m?t.getBBox()[l?"width":"height"]:t[u],on(h?s/g*d:s/100*g);if(a[l?"width":"height"]=d+(f?o:i),_=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===ps||!_.appendChild)&&(_=ps.body),p=_._gsap,p&&h&&p.width&&l&&p.time===ri.time&&!p.uncache)return on(s/p.width*d);if(h&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=d+i,g=t[u],y?t.style[e]=y:Ks(t,e)}else(h||o==="%")&&!rE[cr(_,"display")]&&(a.position=cr(t,"position")),_===t&&(a.position="static"),_.appendChild(Js),g=Js[u],_.removeChild(Js),a.position="absolute";return l&&h&&(p=hs(_),p.time=ri.time,p.width=_[u]),on(f?g*s/d:g&&s?d/g*s:0)},Dr=function(t,e,n,i){var s;return bp||yp(),e in lr&&e!=="transform"&&(e=lr[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ur[e]&&e!=="transform"?(s=dl(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:vu(cr(t,ai))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=xu[e]&&xu[e](t,e,n)||cr(t,e)||op(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?gs(t,e,s,n)+n:s},sE=function(t,e,n,i){if(!n||n==="none"){var s=ca(e,t,1),o=s&&cr(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=cr(t,"borderTopColor"))}var a=new Wn(this._pt,t.style,e,0,1,dp),l=0,c=0,u,d,f,h,g,_,p,m,y,v,x,E;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(_=t.style[e],t.style[e]=i,i=cr(t,e)||i,_?t.style[e]=_:Ks(t,e)),u=[n,i],ap(u),n=u[0],i=u[1],f=n.match(Ws)||[],E=i.match(Ws)||[],E.length){for(;d=Ws.exec(i);)p=d[0],y=i.substring(l,d.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),p!==(_=f[c++]||"")&&(h=parseFloat(_)||0,x=_.substr((h+"").length),p.charAt(1)==="="&&(p=Xs(h,p)+x),m=parseFloat(p),v=p.substr((m+"").length),l=Ws.lastIndex-v.length,v||(v=v||oi.units[e]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(h=gs(t,e,_,v)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:h,c:m-h,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Qg:jg;return ep.test(i)&&(a.e=0),this._pt=a,a},Zg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},oE=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Zg[n]||n,e[1]=Zg[i]||i,e.join(" ")},aE=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Ur[a]&&(l=1,a=a==="transformOrigin"?ai:Qe),Ks(n,a);l&&(Ks(n,Qe),o&&(o.svg&&n.removeAttribute("transform"),dl(n,1),o.uncache=1,t_(i)))}},xu={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Wn(t._pt,e,n,0,0,aE);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},fl=[1,0,0,1,0,0],s_={},o_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Jg=function(t){var e=cr(t,Qe);return o_(e)?fl:e.substr(7).match(tp).map(on)},Tp=function(t,e){var n=t._gsap||hs(t),i=t.style,s=Jg(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?fl:s):(s===fl&&!t.offsetParent&&t!==aa&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,aa.appendChild(t)),s=Jg(t),l?i.display=l:Ks(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):aa.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Mp=function(t,e,n,i,s,o){var a=t._gsap,l=s||Tp(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,h=l[0],g=l[1],_=l[2],p=l[3],m=l[4],y=l[5],v=e.split(" "),x=parseFloat(v[0])||0,E=parseFloat(v[1])||0,w,S,C,b;n?l!==fl&&(S=h*p-g*_)&&(C=x*(p/S)+E*(-_/S)+(_*y-p*m)/S,b=x*(-g/S)+E*(h/S)-(h*y-g*m)/S,x=C,E=b):(w=i_(t),x=w.x+(~v[0].indexOf("%")?x/100*w.width:x),E=w.y+(~(v[1]||v[0]).indexOf("%")?E/100*w.height:E)),i||i!==!1&&a.smooth?(m=x-c,y=E-u,a.xOffset=d+(m*h+y*_)-m,a.yOffset=f+(m*g+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=E,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ai]="0px 0px",o&&(ms(o,a,"xOrigin",c,x),ms(o,a,"yOrigin",u,E),ms(o,a,"xOffset",d,a.xOffset),ms(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+E)},dl=function(t,e){var n=t._gsap||new lp(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=cr(t,ai)||"0",u,d,f,h,g,_,p,m,y,v,x,E,w,S,C,b,M,I,U,V,G,j,W,Q,J,at,L,dt,Vt,ne,et,st;return u=d=f=_=p=m=y=v=x=0,h=g=1,n.svg=!!(t.getCTM&&r_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Qe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Qe]!=="none"?l[Qe]:"")),i.scale=i.rotate=i.translate="none"),S=Tp(t,n.svg),n.svg&&(n.uncache?(J=t.getBBox(),c=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",Q=""):Q=!e&&t.getAttribute("data-svg-origin"),Mp(t,Q||c,!!Q||n.originIsAbsolute,n.smooth!==!1,S)),E=n.xOrigin||0,w=n.yOrigin||0,S!==fl&&(I=S[0],U=S[1],V=S[2],G=S[3],u=j=S[4],d=W=S[5],S.length===6?(h=Math.sqrt(I*I+U*U),g=Math.sqrt(G*G+V*V),_=I||U?oa(U,I)*Zs:0,y=V||G?oa(V,G)*Zs+_:0,y&&(g*=Math.abs(Math.cos(y*la))),n.svg&&(u-=E-(E*I+w*V),d-=w-(E*U+w*G))):(st=S[6],ne=S[7],L=S[8],dt=S[9],Vt=S[10],et=S[11],u=S[12],d=S[13],f=S[14],C=oa(st,Vt),p=C*Zs,C&&(b=Math.cos(-C),M=Math.sin(-C),Q=j*b+L*M,J=W*b+dt*M,at=st*b+Vt*M,L=j*-M+L*b,dt=W*-M+dt*b,Vt=st*-M+Vt*b,et=ne*-M+et*b,j=Q,W=J,st=at),C=oa(-V,Vt),m=C*Zs,C&&(b=Math.cos(-C),M=Math.sin(-C),Q=I*b-L*M,J=U*b-dt*M,at=V*b-Vt*M,et=G*M+et*b,I=Q,U=J,V=at),C=oa(U,I),_=C*Zs,C&&(b=Math.cos(C),M=Math.sin(C),Q=I*b+U*M,J=j*b+W*M,U=U*b-I*M,W=W*b-j*M,I=Q,j=J),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),h=on(Math.sqrt(I*I+U*U+V*V)),g=on(Math.sqrt(W*W+st*st)),C=oa(j,W),y=Math.abs(C)>2e-4?C*Zs:0,x=et?1/(et<0?-et:et):0),n.svg&&(Q=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!o_(cr(t,Qe)),Q&&t.setAttribute("transform",Q))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(h*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=on(h),n.scaleY=on(g),n.rotation=on(_)+a,n.rotationX=on(p)+a,n.rotationY=on(m)+a,n.skewX=y+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ai]=vu(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?cE:n_?a_:lE,n.uncache=0,n},vu=function(t){return(t=t.split(" "))[0]+" "+t[1]},_p=function(t,e,n){var i=An(e);return on(parseFloat(e)+parseFloat(gs(t,"x",n+"px",i)))+i},lE=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,a_(t,e)},Ys="0deg",hl="0px",$s=") ",a_=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,y=n.target,v=n.zOrigin,x="",E=m==="auto"&&t&&t!==1||m===!0;if(v&&(d!==Ys||u!==Ys)){var w=parseFloat(u)*la,S=Math.sin(w),C=Math.cos(w),b;w=parseFloat(d)*la,b=Math.cos(w),o=_p(y,o,S*b*-v),a=_p(y,a,-Math.sin(w)*-v),l=_p(y,l,C*b*-v+v)}p!==hl&&(x+="perspective("+p+$s),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(E||o!==hl||a!==hl||l!==hl)&&(x+=l!==hl||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+$s),c!==Ys&&(x+="rotate("+c+$s),u!==Ys&&(x+="rotateY("+u+$s),d!==Ys&&(x+="rotateX("+d+$s),(f!==Ys||h!==Ys)&&(x+="skew("+f+", "+h+$s),(g!==1||_!==1)&&(x+="scale("+g+", "+_+$s),y.style[Qe]=x||"translate(0, 0)"},cE=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,y=n.forceCSS,v=parseFloat(o),x=parseFloat(a),E,w,S,C,b;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=la,c*=la,E=Math.cos(l)*d,w=Math.sin(l)*d,S=Math.sin(l-c)*-f,C=Math.cos(l-c)*f,c&&(u*=la,b=Math.tan(c-u),b=Math.sqrt(1+b*b),S*=b,C*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),E*=b,w*=b)),E=on(E),w=on(w),S=on(S),C=on(C)):(E=d,C=f,w=S=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=gs(h,"x",o,"px"),x=gs(h,"y",a,"px")),(g||_||p||m)&&(v=on(v+g-(g*E+_*S)+p),x=on(x+_-(g*w+_*C)+m)),(i||s)&&(b=h.getBBox(),v=on(v+i/100*b.width),x=on(x+s/100*b.height)),b="matrix("+E+","+w+","+S+","+C+","+v+","+x+")",h.setAttribute("transform",b),y&&(h.style[Qe]=b)},uE=function(t,e,n,i,s){var o=360,a=xn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Zs:1),c=l-i,u=i+c+"deg",d,f;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Xg)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Xg)%o-~~(c/o)*o)),t._pt=f=new Wn(t._pt,e,n,i,c,YT),f.e=u,f.u="deg",t._props.push(n),f},Kg=function(t,e){for(var n in e)t[n]=e[n];return t},hE=function(t,e,n){var i=Kg({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,f,h,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Qe]=e,a=dl(n,1),Ks(n,Qe),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Qe],o[Qe]=e,a=dl(n,1),o[Qe]=c);for(l in Ur)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=An(c),g=An(u),d=h!==g?gs(n,l,c,g):parseFloat(c),f=parseFloat(u),t._pt=new Wn(t._pt,a,l,d,f-d,xp),t._pt.u=g||0,t._props.push(l));Kg(a,i)};Gn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});xu[t>1?"border"+r:r]=function(a,l,c,u,d){var f,h;if(arguments.length<4)return f=o.map(function(g){return Dr(a,g,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},o.forEach(function(g,_){return h[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,h,d)}});var Ep={name:"css",register:yp,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,f,h,g,_,p,m,y,v,x,E,w,S,C;bp||yp(),this.styles=this.styles||e_(t),C=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(u=e[_],!(ii[_]&&up(_,e,n,i,t,s)))){if(h=typeof u,g=xu[_],h==="function"&&(u=u.call(n,i,t,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=sa(u)),g)g(this,t,_,u,n)&&(S=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),u+="",Ir.lastIndex=0,Ir.test(c)||(p=An(c),m=An(u)),m?p!==m&&(c=gs(t,_,c,m)+m):p&&(u+=p),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),C.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],xn(c)&&~c.indexOf("random(")&&(c=sa(c)),An(c+"")||c==="auto"||(c+=oi.units[_]||An(Dr(t,_))||""),(c+"").charAt(1)==="="&&(c=Dr(t,_))):c=Dr(t,_),f=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),d=parseFloat(u),_ in lr&&(_==="autoAlpha"&&(f===1&&Dr(t,"visibility")==="hidden"&&d&&(f=0),C.push("visibility",0,a.visibility),ms(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=lr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),v=_ in Ur,v){if(this.styles.save(_),x||(E=t._gsap,E.renderTransform&&!e.parseTransform||dl(t,e.parseTransform),w=e.smoothOrigin!==!1&&E.smooth,x=this._pt=new Wn(this._pt,a,Qe,0,1,E.renderTransform,E,0,-1),x.dep=1),_==="scale")this._pt=new Wn(this._pt,E,"scaleY",E.scaleY,(y?Xs(E.scaleY,y+d):d)-E.scaleY||0,xp),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){C.push(ai,0,a[ai]),u=oE(u),E.svg?Mp(t,u,0,w,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&ms(this,E,"zOrigin",E.zOrigin,m),ms(this,a,_,vu(c),vu(u)));continue}else if(_==="svgOrigin"){Mp(t,u,1,w,0,this);continue}else if(_ in s_){uE(this,E,_,f,y?Xs(f,y+u):u);continue}else if(_==="smoothOrigin"){ms(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){hE(this,u,t);continue}}else _ in a||(_=ca(_)||_);if(v||(d||d===0)&&(f||f===0)&&!qT.test(u)&&_ in a)p=(c+"").substr((f+"").length),d||(d=0),m=An(u)||(_ in oi.units?oi.units[_]:p),p!==m&&(f=gs(t,_,c,m)),this._pt=new Wn(this._pt,v?E:a,_,f,(y?Xs(f,y+d):d)-f,!v&&(m==="px"||_==="zIndex")&&e.autoRound!==!1?ZT:xp),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=$T);else if(_ in a)sE.call(this,t,_,c,y?y+u:u);else if(_ in t)this.add(t,_,c||t[_],y?y+u:u,i,s);else if(_!=="parseTransform"){du(_,u);continue}v||(_ in a?C.push(_,0,a[_]):C.push(_,1,c||t[_])),o.push(_)}}S&&mp(this)},render:function(t,e){if(e.tween._time||!Sp())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Dr,aliases:lr,getSetter:function(t,e,n){var i=lr[e];return i&&i.indexOf(",")<0&&(e=i),e in Ur&&e!==ai&&(t._gsap.x||Dr(t,"x"))?n&&Wg===n?e==="scale"?QT:jT:(Wg=n||{})&&(e==="scale"?tE:eE):t.style&&!fu(t.style[e])?JT:~e.indexOf("-")?KT:_u(t,e)},core:{_removeProperty:Ks,_getMatrix:Tp}};Nn.utils.checkPrefix=ca;Nn.core.getStyleSaver=e_;(function(r,t,e,n){var i=Gn(r+","+t+","+e,function(s){Ur[s]=1});Gn(t,function(s){oi.units[s]="deg",s_[s]=1}),lr[i[13]]=r+","+t,Gn(n,function(s){var o=s.split(":");lr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Gn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){oi.units[r]="px"});Nn.registerPlugin(Ep);var Ne=Nn.registerPlugin(Ep)||Nn,VA=Ne.core.Tween;function l_(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function fE(r,t,e){return t&&l_(r.prototype,t),e&&l_(r,e),r}var Cn,bu,dE,vi,_s,xs,ha,u_,js,ml,h_,Nr,qi,f_,d_=function(){return Cn||typeof window<"u"&&(Cn=window.gsap)&&Cn.registerPlugin&&Cn},p_=1,ua=[],Se=[],Yi=[],gl=Date.now,Ap=function(t,e){return e},pE=function(){var t=ml.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,Se),i.push.apply(i,Yi),Se=n,Yi=i,Ap=function(o,a){return e[o](a)}},Fr=function(t,e){return~Yi.indexOf(t)&&Yi[Yi.indexOf(t)+1][e]},_l=function(t){return!!~h_.indexOf(t)},qn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Xn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},yu="scrollLeft",Mu="scrollTop",Cp=function(){return Nr&&Nr.isPressed||Se.cache++},Su=function(t,e){var n=function i(s){if(s||s===0){p_&&(vi.history.scrollRestoration="manual");var o=Nr&&Nr.isPressed;s=i.v=Math.round(s)||(Nr&&Nr.iOS?1:0),t(s),i.cacheID=Se.cache,o&&Ap("ss",s)}else(e||Se.cache!==i.cacheID||Ap("ref"))&&(i.cacheID=Se.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},On={s:yu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Su(function(r){return arguments.length?vi.scrollTo(r,fn.sc()):vi.pageXOffset||_s[yu]||xs[yu]||ha[yu]||0})},fn={s:Mu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:On,sc:Su(function(r){return arguments.length?vi.scrollTo(On.sc(),r):vi.pageYOffset||_s[Mu]||xs[Mu]||ha[Mu]||0})},Yn=function(t,e){return(e&&e._ctx&&e._ctx.selector||Cn.utils.toArray)(t)[0]||(typeof t=="string"&&Cn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Or=function(t,e){var n=e.s,i=e.sc;_l(t)&&(t=_s.scrollingElement||xs);var s=Se.indexOf(t),o=i===fn.sc?1:2;!~s&&(s=Se.push(t)-1),Se[s+o]||qn(t,"scroll",Cp);var a=Se[s+o],l=a||(Se[s+o]=Su(Fr(t,n),!0)||(_l(t)?i:Su(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=Cn.getProperty(t,"scrollBehavior")==="smooth"),l},wu=function(t,e,n){var i=t,s=t,o=gl(),a=o,l=e||50,c=Math.max(500,l*3),u=function(g,_){var p=gl();_||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},f=function(g){var _=a,p=s,m=gl();return(g||g===0)&&g!==i&&u(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-_)*1e3};return{update:u,reset:d,getVelocity:f}},pl=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},c_=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},m_=function(){ml=Cn.core.globals().ScrollTrigger,ml&&ml.core&&pE()},g_=function(t){return Cn=t||d_(),!bu&&Cn&&typeof document<"u"&&document.body&&(vi=window,_s=document,xs=_s.documentElement,ha=_s.body,h_=[vi,_s,xs,ha],dE=Cn.utils.clamp,f_=Cn.core.context||function(){},js="onpointerenter"in ha?"pointer":"mouse",u_=an.isTouch=vi.matchMedia&&vi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in vi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,qi=an.eventTypes=("ontouchstart"in xs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in xs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return p_=0},500),m_(),bu=1),bu};On.op=fn;Se.cache=0;var an=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){bu||g_(Cn)||console.warn("Please gsap.registerPlugin(Observer)"),ml||m_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,y=n.onDrag,v=n.onPress,x=n.onRelease,E=n.onRight,w=n.onLeft,S=n.onUp,C=n.onDown,b=n.onChangeX,M=n.onChangeY,I=n.onChange,U=n.onToggleX,V=n.onToggleY,G=n.onHover,j=n.onHoverEnd,W=n.onMove,Q=n.ignoreCheck,J=n.isNormalizer,at=n.onGestureStart,L=n.onGestureEnd,dt=n.onWheel,Vt=n.onEnable,ne=n.onDisable,et=n.onClick,st=n.scrollSpeed,wt=n.capture,ct=n.allowClicks,bt=n.lockAxis,Ot=n.onLockAxis;this.target=a=Yn(a)||xs,this.vars=n,h&&(h=Cn.utils.toArray(h)),i=i||1e-9,s=s||0,g=g||1,st=st||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(vi.getComputedStyle(ha).lineHeight)||22);var K,ut,B,k,P,gt,it,F=this,ht=0,Ut=0,_t=n.passive||!u,R=Or(a,On),T=Or(a,fn),q=R(),X=T(),Y=~o.indexOf("touch")&&!~o.indexOf("pointer")&&qi[0]==="pointerdown",nt=_l(a),St=a.ownerDocument||_s,vt=[0,0,0],Tt=[0,0,0],Xt=0,pt=function(){return Xt=gl()},yt=function(zt,fe){return(F.event=zt)&&h&&~h.indexOf(zt.target)||fe&&Y&&zt.pointerType!=="touch"||Q&&Q(zt,fe)},Jt=function(){F._vx.reset(),F._vy.reset(),ut.pause(),d&&d(F)},Zt=function(){var zt=F.deltaX=c_(vt),fe=F.deltaY=c_(Tt),Dt=Math.abs(zt)>=i,oe=Math.abs(fe)>=i;I&&(Dt||oe)&&I(F,zt,fe,vt,Tt),Dt&&(E&&F.deltaX>0&&E(F),w&&F.deltaX<0&&w(F),b&&b(F),U&&F.deltaX<0!=ht<0&&U(F),ht=F.deltaX,vt[0]=vt[1]=vt[2]=0),oe&&(C&&F.deltaY>0&&C(F),S&&F.deltaY<0&&S(F),M&&M(F),V&&F.deltaY<0!=Ut<0&&V(F),Ut=F.deltaY,Tt[0]=Tt[1]=Tt[2]=0),(k||B)&&(W&&W(F),B&&(y(F),B=!1),k=!1),gt&&!(gt=!1)&&Ot&&Ot(F),P&&(dt(F),P=!1),K=0},Rt=function(zt,fe,Dt){vt[Dt]+=zt,Tt[Dt]+=fe,F._vx.update(zt),F._vy.update(fe),c?K||(K=requestAnimationFrame(Zt)):Zt()},se=function(zt,fe){bt&&!it&&(F.axis=it=Math.abs(zt)>Math.abs(fe)?"x":"y",gt=!0),it!=="y"&&(vt[2]+=zt,F._vx.update(zt,!0)),it!=="x"&&(Tt[2]+=fe,F._vy.update(fe,!0)),c?K||(K=requestAnimationFrame(Zt)):Zt()},te=function(zt){if(!yt(zt,1)){zt=pl(zt,u);var fe=zt.clientX,Dt=zt.clientY,oe=fe-F.x,qt=Dt-F.y,ie=F.isDragging;F.x=fe,F.y=Dt,(ie||Math.abs(F.startX-fe)>=s||Math.abs(F.startY-Dt)>=s)&&(y&&(B=!0),ie||(F.isDragging=!0),se(oe,qt),ie||p&&p(F))}},xe=F.onPress=function(Lt){yt(Lt,1)||Lt&&Lt.button||(F.axis=it=null,ut.pause(),F.isPressed=!0,Lt=pl(Lt),ht=Ut=0,F.startX=F.x=Lt.clientX,F.startY=F.y=Lt.clientY,F._vx.reset(),F._vy.reset(),qn(J?a:St,qi[1],te,_t,!0),F.deltaX=F.deltaY=0,v&&v(F))},N=F.onRelease=function(Lt){if(!yt(Lt,1)){Xn(J?a:St,qi[1],te,!0);var zt=!isNaN(F.y-F.startY),fe=F.isDragging,Dt=fe&&(Math.abs(F.x-F.startX)>3||Math.abs(F.y-F.startY)>3),oe=pl(Lt);!Dt&&zt&&(F._vx.reset(),F._vy.reset(),u&&ct&&Cn.delayedCall(.08,function(){if(gl()-Xt>300&&!Lt.defaultPrevented){if(Lt.target.click)Lt.target.click();else if(St.createEvent){var qt=St.createEvent("MouseEvents");qt.initMouseEvent("click",!0,!0,vi,1,oe.screenX,oe.screenY,oe.clientX,oe.clientY,!1,!1,!1,!1,0,null),Lt.target.dispatchEvent(qt)}}})),F.isDragging=F.isGesturing=F.isPressed=!1,d&&fe&&!J&&ut.restart(!0),m&&fe&&m(F),x&&x(F,Dt)}},At=function(zt){return zt.touches&&zt.touches.length>1&&(F.isGesturing=!0)&&at(zt,F.isDragging)},tt=function(){return(F.isGesturing=!1)||L(F)},rt=function(zt){if(!yt(zt)){var fe=R(),Dt=T();Rt((fe-q)*st,(Dt-X)*st,1),q=fe,X=Dt,d&&ut.restart(!0)}},Et=function(zt){if(!yt(zt)){zt=pl(zt,u),dt&&(P=!0);var fe=(zt.deltaMode===1?l:zt.deltaMode===2?vi.innerHeight:1)*g;Rt(zt.deltaX*fe,zt.deltaY*fe,0),d&&!J&&ut.restart(!0)}},Pt=function(zt){if(!yt(zt)){var fe=zt.clientX,Dt=zt.clientY,oe=fe-F.x,qt=Dt-F.y;F.x=fe,F.y=Dt,k=!0,d&&ut.restart(!0),(oe||qt)&&se(oe,qt)}},ee=function(zt){F.event=zt,G(F)},ge=function(zt){F.event=zt,j(F)},Xe=function(zt){return yt(zt)||pl(zt,u)&&et(F)};ut=F._dc=Cn.delayedCall(f||.25,Jt).pause(),F.deltaX=F.deltaY=0,F._vx=wu(0,50,!0),F._vy=wu(0,50,!0),F.scrollX=R,F.scrollY=T,F.isDragging=F.isGesturing=F.isPressed=!1,f_(this),F.enable=function(Lt){return F.isEnabled||(qn(nt?St:a,"scroll",Cp),o.indexOf("scroll")>=0&&qn(nt?St:a,"scroll",rt,_t,wt),o.indexOf("wheel")>=0&&qn(a,"wheel",Et,_t,wt),(o.indexOf("touch")>=0&&u_||o.indexOf("pointer")>=0)&&(qn(a,qi[0],xe,_t,wt),qn(St,qi[2],N),qn(St,qi[3],N),ct&&qn(a,"click",pt,!0,!0),et&&qn(a,"click",Xe),at&&qn(St,"gesturestart",At),L&&qn(St,"gestureend",tt),G&&qn(a,js+"enter",ee),j&&qn(a,js+"leave",ge),W&&qn(a,js+"move",Pt)),F.isEnabled=!0,Lt&&Lt.type&&xe(Lt),Vt&&Vt(F)),F},F.disable=function(){F.isEnabled&&(ua.filter(function(Lt){return Lt!==F&&_l(Lt.target)}).length||Xn(nt?St:a,"scroll",Cp),F.isPressed&&(F._vx.reset(),F._vy.reset(),Xn(J?a:St,qi[1],te,!0)),Xn(nt?St:a,"scroll",rt,wt),Xn(a,"wheel",Et,wt),Xn(a,qi[0],xe,wt),Xn(St,qi[2],N),Xn(St,qi[3],N),Xn(a,"click",pt,!0),Xn(a,"click",Xe),Xn(St,"gesturestart",At),Xn(St,"gestureend",tt),Xn(a,js+"enter",ee),Xn(a,js+"leave",ge),Xn(a,js+"move",Pt),F.isEnabled=F.isPressed=F.isDragging=!1,ne&&ne(F))},F.kill=F.revert=function(){F.disable();var Lt=ua.indexOf(F);Lt>=0&&ua.splice(Lt,1),Nr===F&&(Nr=0)},ua.push(F),J&&_l(a)&&(Nr=F),F.enable(_)},fE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();an.version="3.12.5";an.create=function(r){return new an(r)};an.register=g_;an.getAll=function(){return ua.slice()};an.getById=function(r){return ua.filter(function(t){return t.vars.id===r})[0]};d_()&&Cn.registerPlugin(an);var Wt,pa,Ce,tn,$i,Ye,U_,ku,Pl,wl,vl,Tu,Fn,Wu,Op,Zn,__,x_,ma,N_,Rp,O_,$n,Fp,F_,z_,vs,zp,Gp,ga,Wp,Vu,Bp,Pp,Eu=1,zn=Date.now,Ip=zn(),Di=0,yl=0,v_=function(t,e,n){var i=Mi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},y_=function(t,e){return e&&(!Mi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},mE=function r(){return yl&&requestAnimationFrame(r)},M_=function(){return Wu=1},b_=function(){return Wu=0},ur=function(t){return t},Ml=function(t){return Math.round(t*1e5)/1e5||0},B_=function(){return typeof window<"u"},k_=function(){return Wt||B_()&&(Wt=window.gsap)&&Wt.registerPlugin&&Wt},ro=function(t){return!!~U_.indexOf(t)},V_=function(t){return(t==="Height"?Wp:Ce["inner"+t])||$i["client"+t]||Ye["client"+t]},H_=function(t){return Fr(t,"getBoundingClientRect")||(ro(t)?function(){return Bu.width=Ce.innerWidth,Bu.height=Wp,Bu}:function(){return zr(t)})},gE=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Fr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?V_(s):t["client"+s])||0}},_E=function(t,e){return!e||~Yi.indexOf(t)?H_(t):function(){return Bu}},hr=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Fr(t,n))?o()-H_(t)()[s]:ro(t)?($i[n]||Ye[n])-V_(i):t[n]-t["offset"+i])},Au=function(t,e){for(var n=0;n<ma.length;n+=3)(!e||~e.indexOf(ma[n+1]))&&t(ma[n],ma[n+1],ma[n+2])},Mi=function(t){return typeof t=="string"},Kn=function(t){return typeof t=="function"},bl=function(t){return typeof t=="number"},Qs=function(t){return typeof t=="object"},xl=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Lp=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},fa=Math.abs,G_="left",W_="top",Xp="right",qp="bottom",eo="width",no="height",Tl="Right",El="Left",Al="Top",Cl="Bottom",dn="padding",Ii="margin",xa="Width",Yp="Height",vn="px",Li=function(t){return Ce.getComputedStyle(t)},xE=function(t){var e=Li(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},S_=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},zr=function(t,e){var n=e&&Li(t)[Op]!=="matrix(1, 0, 0, 1, 0, 0)"&&Wt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},Hu=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},X_=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},vE=function(t){return function(e){return Wt.utils.snap(X_(t),e)}},$p=function(t){var e=Wt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},yE=function(t){return function(e,n){return $p(X_(t))(e,n.direction)}},Cu=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},wn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},Sn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Ru=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},w_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Pu={toggleActions:"play",anticipatePin:0},Gu={top:0,left:0,center:.5,bottom:1,right:1},Nu=function(t,e){if(Mi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Gu?Gu[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Iu=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,g=tn.createElement("div"),_=ro(n)||Fr(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,m=_?Ye:n,y=t.indexOf("start")!==-1,v=y?c:u,x="border-color:"+v+";font-size:"+d+";color:"+v+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(x+=(i===fn?Xp:qp)+":"+(o+parseFloat(f))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=x,g.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],Ou(g,0,i,y),g},Ou=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+xa]=1,s["border"+a+xa]=0,s[n.p]=e+"px",Wt.set(t,s)},we=[],kp={},Il,T_=function(){return zn()-Di>34&&(Il||(Il=requestAnimationFrame(Br)))},da=function(){(!$n||!$n.isPressed||$n.startX>Ye.clientWidth)&&(Se.cache++,$n?Il||(Il=requestAnimationFrame(Br)):Br(),Di||oo("scrollStart"),Di=zn())},Dp=function(){z_=Ce.innerWidth,F_=Ce.innerHeight},Sl=function(){Se.cache++,!Fn&&!O_&&!tn.fullscreenElement&&!tn.webkitFullscreenElement&&(!Fp||z_!==Ce.innerWidth||Math.abs(Ce.innerHeight-F_)>Ce.innerHeight*.25)&&ku.restart(!0)},so={},ME=[],q_=function r(){return Sn(be,"scrollEnd",r)||to(!0)},oo=function(t){return so[t]&&so[t].map(function(e){return e()})||ME},yi=[],Y_=function(t){for(var e=0;e<yi.length;e+=5)(!t||yi[e+4]&&yi[e+4].query===t)&&(yi[e].style.cssText=yi[e+1],yi[e].getBBox&&yi[e].setAttribute("transform",yi[e+2]||""),yi[e+3].uncache=1)},Zp=function(t,e){var n;for(Zn=0;Zn<we.length;Zn++)n=we[Zn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Vu=!0,e&&Y_(e),e||oo("revert")},$_=function(t,e){Se.cache++,(e||!Jn)&&Se.forEach(function(n){return Kn(n)&&n.cacheID++&&(n.rec=0)}),Mi(t)&&(Ce.history.scrollRestoration=Gp=t)},Jn,io=0,E_,bE=function(){if(E_!==io){var t=E_=io;requestAnimationFrame(function(){return t===io&&to(!0)})}},Z_=function(){Ye.appendChild(ga),Wp=!$n&&ga.offsetHeight||Ce.innerHeight,Ye.removeChild(ga)},A_=function(t){return Pl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},to=function(t,e){if(Di&&!t&&!Vu){wn(be,"scrollEnd",q_);return}Z_(),Jn=be.isRefreshing=!0,Se.forEach(function(i){return Kn(i)&&++i.cacheID&&(i.rec=i())});var n=oo("refreshInit");N_&&be.sort(),e||Zp(),Se.forEach(function(i){Kn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),we.slice(0).forEach(function(i){return i.refresh()}),Vu=!1,we.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Bp=1,A_(!0),we.forEach(function(i){var s=hr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),A_(!1),Bp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Se.forEach(function(i){Kn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),$_(Gp,1),ku.pause(),io++,Jn=2,Br(2),we.forEach(function(i){return Kn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Jn=be.isRefreshing=!1,oo("refresh")},Vp=0,Fu=1,Rl,Br=function(t){if(t===2||!Jn&&!Vu){be.isUpdating=!0,Rl&&Rl.update(0);var e=we.length,n=zn(),i=n-Ip>=50,s=e&&we[0].scroll();if(Fu=Vp>s?-1:1,Jn||(Vp=s),i&&(Di&&!Wu&&n-Di>200&&(Di=0,oo("scrollEnd")),vl=Ip,Ip=n),Fu<0){for(Zn=e;Zn-- >0;)we[Zn]&&we[Zn].update(0,i);Fu=1}else for(Zn=0;Zn<e;Zn++)we[Zn]&&we[Zn].update(0,i);be.isUpdating=!1}Il=0},Hp=[G_,W_,qp,Xp,Ii+Cl,Ii+Tl,Ii+Al,Ii+El,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],zu=Hp.concat([eo,no,"boxSizing","max"+xa,"max"+Yp,"position",Ii,dn,dn+Al,dn+Tl,dn+Cl,dn+El]),SE=function(t,e,n){_a(n);var i=t._gsap;if(i.spacerIsNative)_a(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Up=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Hp.length,o=e.style,a=t.style,l;s--;)l=Hp[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[qp]=a[Xp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[eo]=Hu(t,On)+vn,o[no]=Hu(t,fn)+vn,o[dn]=a[Ii]=a[W_]=a[G_]="0",_a(i),a[eo]=a["max"+xa]=n[eo],a[no]=a["max"+Yp]=n[no],a[dn]=n[dn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},wE=/([A-Z])/g,_a=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Wt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(wE,"-$1").toLowerCase())}},Lu=function(t){for(var e=zu.length,n=t.style,i=[],s=0;s<e;s++)i.push(zu[s],n[zu[s]]);return i.t=t,i},TE=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Bu={left:0,top:0},C_=function(t,e,n,i,s,o,a,l,c,u,d,f,h,g){Kn(t)&&(t=t(l)),Mi(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Nu("0"+t.substr(3),n):0));var _=h?h.time():0,p,m,y;if(h&&h.seek(0),isNaN(t)||(t=+t),bl(t))h&&(t=Wt.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,t)),a&&Ou(a,n,i,!0);else{Kn(e)&&(e=e(l));var v=(t||"0").split(" "),x,E,w,S;y=Yn(e,l)||Ye,x=zr(y)||{},(!x||!x.left&&!x.top)&&Li(y).display==="none"&&(S=y.style.display,y.style.display="block",x=zr(y),S?y.style.display=S:y.style.removeProperty("display")),E=Nu(v[0],x[i.d]),w=Nu(v[1]||"0",n),t=x[i.p]-c[i.p]-u+E+s-w,a&&Ou(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var C=t+n,b=o._isStart;p="scroll"+i.d2,Ou(o,C,i,b&&C>20||!b&&(d?Math.max(Ye[p],$i[p]):o.parentNode[p])<=C+1),d&&(c=zr(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+vn))}return h&&y&&(p=zr(y),h.seek(f),m=zr(y),h._caScrollDist=p[i.p]-m[i.p],t=t/h._caScrollDist*f),h&&h.seek(_),h?t:Math.round(t)},EE=/(webkit|moz|length|cssText|inset)/i,R_=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Ye){t._stOrig=s.cssText,a=Li(t);for(o in a)!+o&&!EE.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Wt.core.getCache(t).uncache=1,e.appendChild(t)}},J_=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},Du=function(t,e,n){var i={};i[e.p]="+="+n,Wt.set(t,i)},P_=function(t,e){var n=Or(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,d){var f=o.tween,h=l.onComplete,g={};c=c||n();var _=J_(n,c,function(){f.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){Se.cache++,o.tween&&Br()},l.onComplete=function(){o.tween=0,h&&h.call(f)},f=o.tween=Wt.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},wn(t,"wheel",n.wheelHandler),be.isTouch&&wn(t,"touchmove",n.wheelHandler),s},be=(function(){function r(e,n){pa||r.register(Wt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),zp(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!yl){this.update=this.refresh=this.kill=ur;return}n=S_(Mi(n)||bl(n)||n.nodeType?{trigger:n}:n,Pu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,v=s.once,x=s.snap,E=s.pinReparent,w=s.pinSpacer,S=s.containerAnimation,C=s.fastScrollEnd,b=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?On:fn,I=!d&&d!==0,U=Yn(n.scroller||Ce),V=Wt.core.getCache(U),G=ro(U),j=("pinType"in n?n.pinType:Fr(U,"pinType")||G&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],Q=I&&n.toggleActions.split(" "),J="markers"in n?n.markers:Pu.markers,at=G?0:parseFloat(Li(U)["border"+M.p2+xa])||0,L=this,dt=n.onRefreshInit&&function(){return n.onRefreshInit(L)},Vt=gE(U,G,M),ne=_E(U,G),et=0,st=0,wt=0,ct=Or(U,M),bt,Ot,K,ut,B,k,P,gt,it,F,ht,Ut,_t,R,T,q,X,Y,nt,St,vt,Tt,Xt,pt,yt,Jt,Zt,Rt,se,te,xe,N,At,tt,rt,Et,Pt,ee,ge;if(L._startClamp=L._endClamp=!1,L._dir=M,p*=45,L.scroller=U,L.scroll=S?S.time.bind(S):ct,ut=ct(),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(N_=1,n.refreshPriority===-9999&&(Rl=L)),V.tweenScroll=V.tweenScroll||{top:P_(U,fn),left:P_(U,On)},L.tweenTo=bt=V.tweenScroll[M.p],L.scrubDuration=function(Dt){At=bl(Dt)&&Dt,At?N?N.duration(Dt):N=Wt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:At,paused:!0,onComplete:function(){return m&&m(L)}}):(N&&N.progress(1).kill(),N=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(d),te=0,l||(l=i.vars.id)),x&&((!Qs(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Ye.style&&Wt.set(G?[Ye,$i]:U,{scrollBehavior:"auto"}),Se.forEach(function(Dt){return Kn(Dt)&&Dt.target===(G?tn.scrollingElement||$i:U)&&(Dt.smooth=!1)}),K=Kn(x.snapTo)?x.snapTo:x.snapTo==="labels"?vE(i):x.snapTo==="labelsDirectional"?yE(i):x.directional!==!1?function(Dt,oe){return $p(x.snapTo)(Dt,zn()-st<500?0:oe.direction)}:Wt.utils.snap(x.snapTo),tt=x.duration||{min:.1,max:2},tt=Qs(tt)?wl(tt.min,tt.max):wl(tt,tt),rt=Wt.delayedCall(x.delay||At/2||.1,function(){var Dt=ct(),oe=zn()-st<500,qt=bt.tween;if((oe||Math.abs(L.getVelocity())<10)&&!qt&&!Wu&&et!==Dt){var ie=(Dt-k)/R,$e=i&&!I?i.totalProgress():ie,z=oe?0:($e-xe)/(zn()-vl)*1e3||0,ft=Wt.utils.clamp(-ie,1-ie,fa(z/2)*z/.185),Bt=ie+(x.inertia===!1?0:ft),It,Ht,Kt=x,ae=Kt.onStart,he=Kt.onInterrupt,ve=Kt.onComplete;if(It=K(Bt,L),bl(It)||(It=Bt),Ht=Math.round(k+It*R),Dt<=P&&Dt>=k&&Ht!==Dt){if(qt&&!qt._initted&&qt.data<=fa(Ht-Dt))return;x.inertia===!1&&(ft=It-ie),bt(Ht,{duration:tt(fa(Math.max(fa(Bt-$e),fa(It-$e))*.185/z/.05||0)),ease:x.ease||"power3",data:fa(Ht-Dt),onInterrupt:function(){return rt.restart(!0)&&he&&he(L)},onComplete:function(){L.update(),et=ct(),i&&(N?N.resetTo("totalProgress",It,i._tTime/i._tDur):i.progress(It)),te=xe=i&&!I?i.totalProgress():L.progress,y&&y(L),ve&&ve(L)}},Dt,ft*R,Ht-Dt-ft*R),ae&&ae(L,bt.tween)}}else L.isActive&&et!==Dt&&rt.restart(!0)}).pause()),l&&(kp[l]=L),f=L.trigger=Yn(f||h!==!0&&h),ge=f&&f._gsap&&f._gsap.stRevert,ge&&(ge=ge(L)),h=h===!0?f:Yn(h),Mi(a)&&(a={targets:f,className:a}),h&&(g===!1||g===Ii||(g=!g&&h.parentNode&&h.parentNode.style&&Li(h.parentNode).display==="flex"?!1:dn),L.pin=h,Ot=Wt.core.getCache(h),Ot.spacer?T=Ot.pinState:(w&&(w=Yn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Ot.spacerIsNative=!!w,w&&(Ot.spacerState=Lu(w))),Ot.spacer=Y=w||tn.createElement("div"),Y.classList.add("pin-spacer"),l&&Y.classList.add("pin-spacer-"+l),Ot.pinState=T=Lu(h)),n.force3D!==!1&&Wt.set(h,{force3D:!0}),L.spacer=Y=Ot.spacer,se=Li(h),pt=se[g+M.os2],St=Wt.getProperty(h),vt=Wt.quickSetter(h,M.a,vn),Up(h,Y,se),X=Lu(h)),J){Ut=Qs(J)?S_(J,w_):w_,F=Iu("scroller-start",l,U,M,Ut,0),ht=Iu("scroller-end",l,U,M,Ut,0,F),nt=F["offset"+M.op.d2];var Xe=Yn(Fr(U,"content")||U);gt=this.markerStart=Iu("start",l,Xe,M,Ut,nt,0,S),it=this.markerEnd=Iu("end",l,Xe,M,Ut,nt,0,S),S&&(ee=Wt.quickSetter([gt,it],M.a,vn)),!j&&!(Yi.length&&Fr(U,"fixedMarkers")===!0)&&(xE(G?Ye:U),Wt.set([F,ht],{force3D:!0}),Jt=Wt.quickSetter(F,M.a,vn),Rt=Wt.quickSetter(ht,M.a,vn))}if(S){var Lt=S.vars.onUpdate,zt=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){L.update(0,0,1),Lt&&Lt.apply(S,zt||[])})}if(L.previous=function(){return we[we.indexOf(L)-1]},L.next=function(){return we[we.indexOf(L)+1]},L.revert=function(Dt,oe){if(!oe)return L.kill(!0);var qt=Dt!==!1||!L.enabled,ie=Fn;qt!==L.isReverted&&(qt&&(Et=Math.max(ct(),L.scroll.rec||0),wt=L.progress,Pt=i&&i.progress()),gt&&[gt,it,F,ht].forEach(function($e){return $e.style.display=qt?"none":"block"}),qt&&(Fn=L,L.update(qt)),h&&(!E||!L.isActive)&&(qt?SE(h,Y,T):Up(h,Y,Li(h),yt)),qt||L.update(qt),Fn=ie,L.isReverted=qt)},L.refresh=function(Dt,oe,qt,ie){if(!((Fn||!L.enabled)&&!oe)){if(h&&Dt&&Di){wn(r,"scrollEnd",q_);return}!Jn&&dt&&dt(L),Fn=L,bt.tween&&!qt&&(bt.tween.kill(),bt.tween=0),N&&N.pause(),_&&i&&i.revert({kill:!1}).invalidate(),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var $e=Vt(),z=ne(),ft=S?S.duration():hr(U,M),Bt=R<=.01,It=0,Ht=ie||0,Kt=Qs(qt)?qt.end:n.end,ae=n.endTrigger||f,he=Qs(qt)?qt.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),ve=L.pinnedContainer=n.pinnedContainer&&Yn(n.pinnedContainer,L),A=f&&Math.max(0,we.indexOf(L))||0,O=A,Z,$,H,mt,xt,Ct,Ft,Qt,le,kt,ue,re,ye;for(J&&Qs(qt)&&(re=Wt.getProperty(F,M.p),ye=Wt.getProperty(ht,M.p));O--;)Ct=we[O],Ct.end||Ct.refresh(0,1)||(Fn=L),Ft=Ct.pin,Ft&&(Ft===f||Ft===h||Ft===ve)&&!Ct.isReverted&&(kt||(kt=[]),kt.unshift(Ct),Ct.revert(!0,!0)),Ct!==we[O]&&(A--,O--);for(Kn(he)&&(he=he(L)),he=v_(he,"start",L),k=C_(he,f,$e,M,ct(),gt,F,L,z,at,j,ft,S,L._startClamp&&"_startClamp")||(h?-.001:0),Kn(Kt)&&(Kt=Kt(L)),Mi(Kt)&&!Kt.indexOf("+=")&&(~Kt.indexOf(" ")?Kt=(Mi(he)?he.split(" ")[0]:"")+Kt:(It=Nu(Kt.substr(2),$e),Kt=Mi(he)?he:(S?Wt.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,k):k)+It,ae=f)),Kt=v_(Kt,"end",L),P=Math.max(k,C_(Kt||(ae?"100% 0":ft),ae,$e,M,ct()+It,it,ht,L,z,at,j,ft,S,L._endClamp&&"_endClamp"))||-.001,It=0,O=A;O--;)Ct=we[O],Ft=Ct.pin,Ft&&Ct.start-Ct._pinPush<=k&&!S&&Ct.end>0&&(Z=Ct.end-(L._startClamp?Math.max(0,Ct.start):Ct.start),(Ft===f&&Ct.start-Ct._pinPush<k||Ft===ve)&&isNaN(he)&&(It+=Z*(1-Ct.progress)),Ft===h&&(Ht+=Z));if(k+=It,P+=It,L._startClamp&&(L._startClamp+=It),L._endClamp&&!Jn&&(L._endClamp=P||-.001,P=Math.min(P,hr(U,M))),R=P-k||(k-=.01)&&.001,Bt&&(wt=Wt.utils.clamp(0,1,Wt.utils.normalize(k,P,Et))),L._pinPush=Ht,gt&&It&&(Z={},Z[M.a]="+="+It,ve&&(Z[M.p]="-="+ct()),Wt.set([gt,it],Z)),h&&!(Bp&&L.end>=hr(U,M)))Z=Li(h),mt=M===fn,H=ct(),Tt=parseFloat(St(M.a))+Ht,!ft&&P>1&&(ue=(G?tn.scrollingElement||$i:U).style,ue={style:ue,value:ue["overflow"+M.a.toUpperCase()]},G&&Li(Ye)["overflow"+M.a.toUpperCase()]!=="scroll"&&(ue.style["overflow"+M.a.toUpperCase()]="scroll")),Up(h,Y,Z),X=Lu(h),$=zr(h,!0),Qt=j&&Or(U,mt?On:fn)(),g?(yt=[g+M.os2,R+Ht+vn],yt.t=Y,O=g===dn?Hu(h,M)+R+Ht:0,O&&(yt.push(M.d,O+vn),Y.style.flexBasis!=="auto"&&(Y.style.flexBasis=O+vn)),_a(yt),ve&&we.forEach(function(He){He.pin===ve&&He.vars.pinSpacing!==!1&&(He._subPinOffset=!0)}),j&&ct(Et)):(O=Hu(h,M),O&&Y.style.flexBasis!=="auto"&&(Y.style.flexBasis=O+vn)),j&&(xt={top:$.top+(mt?H-k:Qt)+vn,left:$.left+(mt?Qt:H-k)+vn,boxSizing:"border-box",position:"fixed"},xt[eo]=xt["max"+xa]=Math.ceil($.width)+vn,xt[no]=xt["max"+Yp]=Math.ceil($.height)+vn,xt[Ii]=xt[Ii+Al]=xt[Ii+Tl]=xt[Ii+Cl]=xt[Ii+El]="0",xt[dn]=Z[dn],xt[dn+Al]=Z[dn+Al],xt[dn+Tl]=Z[dn+Tl],xt[dn+Cl]=Z[dn+Cl],xt[dn+El]=Z[dn+El],q=TE(T,xt,E),Jn&&ct(0)),i?(le=i._initted,Rp(1),i.render(i.duration(),!0,!0),Xt=St(M.a)-Tt+R+Ht,Zt=Math.abs(R-Xt)>1,j&&Zt&&q.splice(q.length-2,2),i.render(0,!0,!0),le||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Rp(0)):Xt=R,ue&&(ue.value?ue.style["overflow"+M.a.toUpperCase()]=ue.value:ue.style.removeProperty("overflow-"+M.a));else if(f&&ct()&&!S)for($=f.parentNode;$&&$!==Ye;)$._pinOffset&&(k-=$._pinOffset,P-=$._pinOffset),$=$.parentNode;kt&&kt.forEach(function(He){return He.revert(!1,!0)}),L.start=k,L.end=P,ut=B=Jn?Et:ct(),!S&&!Jn&&(ut<Et&&ct(Et),L.scroll.rec=0),L.revert(!1,!0),st=zn(),rt&&(et=-1,rt.restart(!0)),Fn=0,i&&I&&(i._initted||Pt)&&i.progress()!==Pt&&i.progress(Pt||0,!0).render(i.time(),!0,!0),(Bt||wt!==L.progress||S||_)&&(i&&!I&&i.totalProgress(S&&k<-.001&&!wt?Wt.utils.normalize(k,P,0):wt,!0),L.progress=Bt||(ut-k)/R===wt?0:wt),h&&g&&(Y._pinOffset=Math.round(L.progress*Xt)),N&&N.invalidate(),isNaN(re)||(re-=Wt.getProperty(F,M.p),ye-=Wt.getProperty(ht,M.p),Du(F,M,re),Du(gt,M,re-(ie||0)),Du(ht,M,ye),Du(it,M,ye-(ie||0))),Bt&&!Jn&&L.update(),u&&!Jn&&!_t&&(_t=!0,u(L),_t=!1)}},L.getVelocity=function(){return(ct()-B)/(zn()-vl)*1e3||0},L.endAnimation=function(){xl(L.callbackAnimation),i&&(N?N.progress(1):i.paused()?I||xl(i,L.direction<0,1):xl(i,i.reversed()))},L.labelToScroll=function(Dt){return i&&i.labels&&(k||L.refresh()||k)+i.labels[Dt]/i.duration()*R||0},L.getTrailing=function(Dt){var oe=we.indexOf(L),qt=L.direction>0?we.slice(0,oe).reverse():we.slice(oe+1);return(Mi(Dt)?qt.filter(function(ie){return ie.vars.preventOverlaps===Dt}):qt).filter(function(ie){return L.direction>0?ie.end<=k:ie.start>=P})},L.update=function(Dt,oe,qt){if(!(S&&!qt&&!Dt)){var ie=Jn===!0?Et:L.scroll(),$e=Dt?0:(ie-k)/R,z=$e<0?0:$e>1?1:$e||0,ft=L.progress,Bt,It,Ht,Kt,ae,he,ve,A;if(oe&&(B=ut,ut=S?ct():ie,x&&(xe=te,te=i&&!I?i.totalProgress():z)),p&&h&&!Fn&&!Eu&&Di&&(!z&&k<ie+(ie-B)/(zn()-vl)*p?z=1e-4:z===1&&P>ie+(ie-B)/(zn()-vl)*p&&(z=.9999)),z!==ft&&L.enabled){if(Bt=L.isActive=!!z&&z<1,It=!!ft&&ft<1,he=Bt!==It,ae=he||!!z!=!!ft,L.direction=z>ft?1:-1,L.progress=z,ae&&!Fn&&(Ht=z&&!ft?0:z===1?1:ft===1?2:3,I&&(Kt=!he&&Q[Ht+1]!=="none"&&Q[Ht+1]||Q[Ht],A=i&&(Kt==="complete"||Kt==="reset"||Kt in i))),b&&(he||A)&&(A||d||!i)&&(Kn(b)?b(L):L.getTrailing(b).forEach(function(H){return H.endAnimation()})),I||(N&&!Fn&&!Eu?(N._dp._time-N._start!==N._time&&N.render(N._dp._time-N._start),N.resetTo?N.resetTo("totalProgress",z,i._tTime/i._tDur):(N.vars.totalProgress=z,N.invalidate().restart())):i&&i.totalProgress(z,!!(Fn&&(st||Dt)))),h){if(Dt&&g&&(Y.style[g+M.os2]=pt),!j)vt(Ml(Tt+Xt*z));else if(ae){if(ve=!Dt&&z>ft&&P+1>ie&&ie+1>=hr(U,M),E)if(!Dt&&(Bt||ve)){var O=zr(h,!0),Z=ie-k;R_(h,Ye,O.top+(M===fn?Z:0)+vn,O.left+(M===fn?0:Z)+vn)}else R_(h,Y);_a(Bt||ve?q:X),Zt&&z<1&&Bt||vt(Tt+(z===1&&!ve?Xt:0))}}x&&!bt.tween&&!Fn&&!Eu&&rt.restart(!0),a&&(he||v&&z&&(z<1||!Pp))&&Pl(a.targets).forEach(function(H){return H.classList[Bt||v?"add":"remove"](a.className)}),o&&!I&&!Dt&&o(L),ae&&!Fn?(I&&(A&&(Kt==="complete"?i.pause().totalProgress(1):Kt==="reset"?i.restart(!0).pause():Kt==="restart"?i.restart(!0):i[Kt]()),o&&o(L)),(he||!Pp)&&(c&&he&&Lp(L,c),W[Ht]&&Lp(L,W[Ht]),v&&(z===1?L.kill(!1,1):W[Ht]=0),he||(Ht=z===1?1:3,W[Ht]&&Lp(L,W[Ht]))),C&&!Bt&&Math.abs(L.getVelocity())>(bl(C)?C:2500)&&(xl(L.callbackAnimation),N?N.progress(1):xl(i,Kt==="reverse"?1:!z,1))):I&&o&&!Fn&&o(L)}if(Rt){var $=S?ie/S.duration()*(S._caScrollDist||0):ie;Jt($+(F._isFlipped?1:0)),Rt($)}ee&&ee(-ie/S.duration()*(S._caScrollDist||0))}},L.enable=function(Dt,oe){L.enabled||(L.enabled=!0,wn(U,"resize",Sl),G||wn(U,"scroll",da),dt&&wn(r,"refreshInit",dt),Dt!==!1&&(L.progress=wt=0,ut=B=et=ct()),oe!==!1&&L.refresh())},L.getTween=function(Dt){return Dt&&bt?bt.tween:N},L.setPositions=function(Dt,oe,qt,ie){if(S){var $e=S.scrollTrigger,z=S.duration(),ft=$e.end-$e.start;Dt=$e.start+ft*Dt/z,oe=$e.start+ft*oe/z}L.refresh(!1,!1,{start:y_(Dt,qt&&!!L._startClamp),end:y_(oe,qt&&!!L._endClamp)},ie),L.update()},L.adjustPinSpacing=function(Dt){if(yt&&Dt){var oe=yt.indexOf(M.d)+1;yt[oe]=parseFloat(yt[oe])+Dt+vn,yt[1]=parseFloat(yt[1])+Dt+vn,_a(yt)}},L.disable=function(Dt,oe){if(L.enabled&&(Dt!==!1&&L.revert(!0,!0),L.enabled=L.isActive=!1,oe||N&&N.pause(),Et=0,Ot&&(Ot.uncache=1),dt&&Sn(r,"refreshInit",dt),rt&&(rt.pause(),bt.tween&&bt.tween.kill()&&(bt.tween=0)),!G)){for(var qt=we.length;qt--;)if(we[qt].scroller===U&&we[qt]!==L)return;Sn(U,"resize",Sl),G||Sn(U,"scroll",da)}},L.kill=function(Dt,oe){L.disable(Dt,oe),N&&!oe&&N.kill(),l&&delete kp[l];var qt=we.indexOf(L);qt>=0&&we.splice(qt,1),qt===Zn&&Fu>0&&Zn--,qt=0,we.forEach(function(ie){return ie.scroller===L.scroller&&(qt=1)}),qt||Jn||(L.scroll.rec=0),i&&(i.scrollTrigger=null,Dt&&i.revert({kill:!1}),oe||i.kill()),gt&&[gt,it,F,ht].forEach(function(ie){return ie.parentNode&&ie.parentNode.removeChild(ie)}),Rl===L&&(Rl=0),h&&(Ot&&(Ot.uncache=1),qt=0,we.forEach(function(ie){return ie.pin===h&&qt++}),qt||(Ot.spacer=0)),n.onKill&&n.onKill(L)},we.push(L),L.enable(!1,!1),ge&&ge(L),i&&i.add&&!R){var fe=L.update;L.update=function(){L.update=fe,k||P||L.refresh()},Wt.delayedCall(.01,L.update),R=.01,k=P=0}else L.refresh();h&&bE()},r.register=function(n){return pa||(Wt=n||k_(),B_()&&window.document&&r.enable(),pa=yl),pa},r.defaults=function(n){if(n)for(var i in n)Pu[i]=n[i];return Pu},r.disable=function(n,i){yl=0,we.forEach(function(o){return o[i?"kill":"disable"](n)}),Sn(Ce,"wheel",da),Sn(tn,"scroll",da),clearInterval(Tu),Sn(tn,"touchcancel",ur),Sn(Ye,"touchstart",ur),Cu(Sn,tn,"pointerdown,touchstart,mousedown",M_),Cu(Sn,tn,"pointerup,touchend,mouseup",b_),ku.kill(),Au(Sn);for(var s=0;s<Se.length;s+=3)Ru(Sn,Se[s],Se[s+1]),Ru(Sn,Se[s],Se[s+2])},r.enable=function(){if(Ce=window,tn=document,$i=tn.documentElement,Ye=tn.body,Wt&&(Pl=Wt.utils.toArray,wl=Wt.utils.clamp,zp=Wt.core.context||ur,Rp=Wt.core.suppressOverwrites||ur,Gp=Ce.history.scrollRestoration||"auto",Vp=Ce.pageYOffset,Wt.core.globals("ScrollTrigger",r),Ye)){yl=1,ga=document.createElement("div"),ga.style.height="100vh",ga.style.position="absolute",Z_(),mE(),an.register(Wt),r.isTouch=an.isTouch,vs=an.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Fp=an.isTouch===1,wn(Ce,"wheel",da),U_=[Ce,tn,$i,Ye],Wt.matchMedia?(r.matchMedia=function(l){var c=Wt.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},Wt.addEventListener("matchMediaInit",function(){return Zp()}),Wt.addEventListener("matchMediaRevert",function(){return Y_()}),Wt.addEventListener("matchMedia",function(){to(0,1),oo("matchMedia")}),Wt.matchMedia("(orientation: portrait)",function(){return Dp(),Dp})):console.warn("Requires GSAP 3.11.0 or later"),Dp(),wn(tn,"scroll",da);var n=Ye.style,i=n.borderTopStyle,s=Wt.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=zr(Ye),fn.m=Math.round(o.top+fn.sc())||0,On.m=Math.round(o.left+On.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),Tu=setInterval(T_,250),Wt.delayedCall(.5,function(){return Eu=0}),wn(tn,"touchcancel",ur),wn(Ye,"touchstart",ur),Cu(wn,tn,"pointerdown,touchstart,mousedown",M_),Cu(wn,tn,"pointerup,touchend,mouseup",b_),Op=Wt.utils.checkPrefix("transform"),zu.push(Op),pa=zn(),ku=Wt.delayedCall(.2,to).pause(),ma=[tn,"visibilitychange",function(){var l=Ce.innerWidth,c=Ce.innerHeight;tn.hidden?(__=l,x_=c):(__!==l||x_!==c)&&Sl()},tn,"DOMContentLoaded",to,Ce,"load",to,Ce,"resize",Sl],Au(wn),we.forEach(function(l){return l.enable(0,1)}),a=0;a<Se.length;a+=3)Ru(Sn,Se[a],Se[a+1]),Ru(Sn,Se[a],Se[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Pp=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Tu)||(Tu=i)&&setInterval(T_,i),"ignoreMobileResize"in n&&(Fp=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Au(Sn)||Au(wn,n.autoRefreshEvents||"none"),O_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Yn(n),o=Se.indexOf(s),a=ro(s);~o&&Se.splice(o,a?6:2),i&&(a?Yi.unshift(Ce,i,Ye,i,$i,i):Yi.unshift(s,i))},r.clearMatchMedia=function(n){we.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Mi(n)?Yn(n):n).getBoundingClientRect(),a=o[s?eo:no]*i||0;return s?o.right-a>0&&o.left+a<Ce.innerWidth:o.bottom-a>0&&o.top+a<Ce.innerHeight},r.positionInViewport=function(n,i,s){Mi(n)&&(n=Yn(n));var o=n.getBoundingClientRect(),a=o[s?eo:no],l=i==null?a/2:i in Gu?Gu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/Ce.innerWidth:(o.top+l)/Ce.innerHeight},r.killAll=function(n){if(we.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=so.killAll||[];so={},i.forEach(function(s){return s()})}},r})();be.version="3.12.5";be.saveStyles=function(r){return r?Pl(r).forEach(function(t){if(t&&t.style){var e=yi.indexOf(t);e>=0&&yi.splice(e,5),yi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Wt.core.getCache(t),zp())}}):yi};be.revert=function(r,t){return Zp(!r,t)};be.create=function(r,t){return new be(r,t)};be.refresh=function(r){return r?Sl():(pa||be.register())&&to(!0)};be.update=function(r){return++Se.cache&&Br(r===!0?2:0)};be.clearScrollMemory=$_;be.maxScroll=function(r,t){return hr(r,t?On:fn)};be.getScrollFunc=function(r,t){return Or(Yn(r),t?On:fn)};be.getById=function(r){return kp[r]};be.getAll=function(){return we.filter(function(r){return r.vars.id!=="ScrollSmoother"})};be.isScrolling=function(){return!!Di};be.snapDirectional=$p;be.addEventListener=function(r,t){var e=so[r]||(so[r]=[]);~e.indexOf(t)||e.push(t)};be.removeEventListener=function(r,t){var e=so[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};be.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var d=[],f=[],h=Wt.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(g){d.length||h.restart(!0),d.push(g.trigger),f.push(g),s<=d.length&&h.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Kn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Kn(s)&&(s=s(),wn(be,"refresh",function(){return s=t.batchMax()})),Pl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(be.create(c))}),e};var I_=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Np=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(an.isTouch?" pinch-zoom":""):"none",t===$i&&r(Ye,e)},Uu={auto:1,scroll:1},AE=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Wt.core.getCache(s),a=zn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ye&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Uu[(l=Li(s)).overflowY]||Uu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!ro(s)&&(Uu[(l=Li(s)).overflowY]||Uu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},K_=function(t,e,n,i){return an.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&AE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&wn(tn,an.eventTypes[0],D_,!1,!0)},onDisable:function(){return Sn(tn,an.eventTypes[0],D_,!0)}})},CE=/(input|label|select|textarea)/i,L_,D_=function(t){var e=CE.test(t.target.tagName);(e||L_)&&(t._gsapAllow=!0,L_=e)},RE=function(t){Qs(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Yn(t.target)||$i,u=Wt.core.globals().ScrollSmoother,d=u&&u.get(),f=vs&&(t.content&&Yn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),h=Or(c,fn),g=Or(c,On),_=1,p=(an.isTouch&&Ce.visualViewport?Ce.visualViewport.scale*Ce.visualViewport.width:Ce.outerWidth)/Ce.innerWidth,m=0,y=Kn(i)?function(){return i(a)}:function(){return i||2.8},v,x,E=K_(c,t.type,!0,s),w=function(){return x=!1},S=ur,C=ur,b=function(){l=hr(c,fn),C=wl(vs?1:0,l),n&&(S=wl(0,hr(c,On))),v=io},M=function(){f._gsap.y=Ml(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},I=function(){if(x){requestAnimationFrame(w);var J=Ml(a.deltaY/2),at=C(h.v-J);if(f&&at!==h.v+h.offset){h.offset=at-h.v;var L=Ml((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",f._gsap.y=L+"px",h.cacheID=Se.cache,Br()}return!0}h.offset&&M(),x=!0},U,V,G,j,W=function(){b(),U.isActive()&&U.vars.scrollY>l&&(h()>l?U.progress(1)&&h(l):U.resetTo("scrollY",l))};return f&&Wt.set(f,{y:"+=0"}),t.ignoreCheck=function(Q){return vs&&Q.type==="touchmove"&&I(Q)||_>1.05&&Q.type!=="touchstart"||a.isGesturing||Q.touches&&Q.touches.length>1},t.onPress=function(){x=!1;var Q=_;_=Ml((Ce.visualViewport&&Ce.visualViewport.scale||1)/p),U.pause(),Q!==_&&Np(c,_>1.01?!0:n?!1:"x"),V=g(),G=h(),b(),v=io},t.onRelease=t.onGestureStart=function(Q,J){if(h.offset&&M(),!J)j.restart(!0);else{Se.cache++;var at=y(),L,dt;n&&(L=g(),dt=L+at*.05*-Q.velocityX/.227,at*=I_(g,L,dt,hr(c,On)),U.vars.scrollX=S(dt)),L=h(),dt=L+at*.05*-Q.velocityY/.227,at*=I_(h,L,dt,hr(c,fn)),U.vars.scrollY=C(dt),U.invalidate().duration(at).play(.01),(vs&&U.vars.scrollY>=l||L>=l-1)&&Wt.to({},{onUpdate:W,duration:at})}o&&o(Q)},t.onWheel=function(){U._ts&&U.pause(),zn()-m>1e3&&(v=0,m=zn())},t.onChange=function(Q,J,at,L,dt){if(io!==v&&b(),J&&n&&g(S(L[2]===J?V+(Q.startX-Q.x):g()+J-L[1])),at){h.offset&&M();var Vt=dt[2]===at,ne=Vt?G+Q.startY-Q.y:h()+at-dt[1],et=C(ne);Vt&&ne!==et&&(G+=et-ne),h(et)}(at||J)&&Br()},t.onEnable=function(){Np(c,n?!1:"x"),be.addEventListener("refresh",W),wn(Ce,"resize",W),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),E.enable()},t.onDisable=function(){Np(c,!0),Sn(Ce,"resize",W),be.removeEventListener("refresh",W),E.kill()},t.lockAxis=t.lockAxis!==!1,a=new an(t),a.iOS=vs,vs&&!h()&&h(1),vs&&Wt.ticker.add(ur),j=a._dc,U=Wt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:J_(h,h(),function(){return U.pause()})},onUpdate:Br,onComplete:j.vars.onComplete}),a};be.sort=function(r){return we.sort(r||function(t,e){return(t.vars.refreshPriority||0)*-1e6+t.start-(e.start+(e.vars.refreshPriority||0)*-1e6)})};be.observe=function(r){return new an(r)};be.normalizeScroll=function(r){if(typeof r>"u")return $n;if(r===!0&&$n)return $n.enable();if(r===!1){$n&&$n.kill(),$n=r;return}var t=r instanceof an?r:RE(r);return $n&&$n.target===t.target&&$n.kill(),ro(t.target)&&($n=t),t};be.core={_getVelocityProp:wu,_inputObserver:K_,_scrollers:Se,_proxies:Yi,bridge:{ss:function(){Di||oo("scrollStart"),Di=zn()},ref:function(){return Fn}}};k_()&&Wt.registerPlugin(be);var PE="1.1.20";function Q_(r,t,e){return Math.max(r,Math.min(t,e))}function IE(r,t,e){return(1-e)*r+e*t}function LE(r,t,e,n){return IE(r,t,1-Math.exp(-e*n))}function DE(r,t){return(r%t+t)%t}var UE=class{constructor(){jt(this,"isRunning",!1);jt(this,"value",0);jt(this,"from",0);jt(this,"to",0);jt(this,"currentTime",0);jt(this,"lerp");jt(this,"duration");jt(this,"easing");jt(this,"onUpdate")}advance(r){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=r;let e=Q_(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=LE(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(r,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function NE(r,t){let e;return function(...n){let i=this;clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(i,n)},t)}}var OE=class{constructor(r,t,{autoResize:e=!0,debounce:n=250}={}){jt(this,"width",0);jt(this,"height",0);jt(this,"scrollHeight",0);jt(this,"scrollWidth",0);jt(this,"debouncedResize");jt(this,"wrapperResizeObserver");jt(this,"contentResizeObserver");jt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});jt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});jt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=t,e&&(this.debouncedResize=NE(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},tx=class{constructor(){jt(this,"events",{})}emit(r,...t){let e=this.events[r]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(r,t){return this.events[r]?.push(t)||(this.events[r]=[t]),()=>{this.events[r]=this.events[r]?.filter(e=>t!==e)}}off(r,t){this.events[r]=this.events[r]?.filter(e=>t!==e)}destroy(){this.events={}}},j_=100/6,ys={passive:!1},FE=class{constructor(r,t={wheelMultiplier:1,touchMultiplier:1}){jt(this,"touchStart",{x:0,y:0});jt(this,"lastDelta",{x:0,y:0});jt(this,"window",{width:0,height:0});jt(this,"emitter",new tx);jt(this,"onTouchStart",r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});jt(this,"onTouchMove",r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});jt(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});jt(this,"onWheel",r=>{let{deltaX:t,deltaY:e,deltaMode:n}=r,i=n===1?j_:n===2?this.window.width:1,s=n===1?j_:n===2?this.window.height:1;t*=i,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:r})});jt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=t,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ys),this.element.addEventListener("touchstart",this.onTouchStart,ys),this.element.addEventListener("touchmove",this.onTouchMove,ys),this.element.addEventListener("touchend",this.onTouchEnd,ys)}on(r,t){return this.emitter.on(r,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,ys),this.element.removeEventListener("touchstart",this.onTouchStart,ys),this.element.removeEventListener("touchmove",this.onTouchMove,ys),this.element.removeEventListener("touchend",this.onTouchEnd,ys)}},ex=class{constructor({wrapper:r=window,content:t=document.documentElement,eventsTarget:e=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=w=>Math.min(1,1.001-Math.pow(2,-10*w)),lerp:c=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f="vertical",touchMultiplier:h=1,wheelMultiplier:g=1,autoResize:_=!0,prevent:p,virtualScroll:m,overscroll:y=!0,autoRaf:v=!1,anchors:x=!1,__experimental__naiveDimensions:E=!1}={}){jt(this,"_isScrolling",!1);jt(this,"_isStopped",!1);jt(this,"_isLocked",!1);jt(this,"_preventNextNativeScrollEvent",!1);jt(this,"_resetVelocityTimeout",null);jt(this,"__rafID",null);jt(this,"isTouching");jt(this,"time",0);jt(this,"userData",{});jt(this,"lastVelocity",0);jt(this,"velocity",0);jt(this,"direction",0);jt(this,"options");jt(this,"targetScroll");jt(this,"animatedScroll");jt(this,"animate",new UE);jt(this,"emitter",new tx);jt(this,"dimensions");jt(this,"virtualScroll");jt(this,"onScrollEnd",r=>{r instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&r.stopPropagation()});jt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});jt(this,"onClick",r=>{let e=r.composedPath().find(n=>n instanceof HTMLAnchorElement&&n.getAttribute("href")?.startsWith("#"));if(e){let n=e.getAttribute("href");if(n){let i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0;this.scrollTo(n,i)}}});jt(this,"onPointerDown",r=>{r.button===1&&this.reset()});jt(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;let{deltaX:t,deltaY:e,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:e,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";let o=t===0&&e===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let l=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&t===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let u=this.options.prevent;if(c.find(p=>p instanceof HTMLElement&&(typeof u=="function"&&u?.(p)||p.hasAttribute?.("data-lenis-prevent")||i&&p.hasAttribute?.("data-lenis-prevent-touch")||s&&p.hasAttribute?.("data-lenis-prevent-wheel"))))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let f=e;this.options.gestureOrientation==="both"?f=Math.abs(e)>Math.abs(t)?e:t:this.options.gestureOrientation==="horizontal"&&(f=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&e>0||this.animatedScroll===this.limit&&e<0))&&(n.lenisStopPropagation=!0),n.preventDefault();let h=i&&this.options.syncTouch,_=i&&n.type==="touchend"&&Math.abs(f)>5;_&&(f=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+f,{programmatic:!1,...h?{lerp:_?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});jt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});jt(this,"raf",r=>{let t=r-(this.time||r);this.time=r,this.animate.advance(t*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=PE,(!r||r===document.documentElement)&&(r=window),this.options={wrapper:r,content:t,eventsTarget:e,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:h,wheelMultiplier:g,autoResize:_,prevent:p,virtualScroll:m,overscroll:y,autoRaf:v,anchors:x,__experimental__naiveDimensions:E},this.dimensions=new OE(r,t,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.addEventListener("click",this.onClick,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new FE(e,{touchMultiplier:h,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.removeEventListener("click",this.onClick,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,t){return this.emitter.on(r,t)}off(r,t){return this.emitter.off(r,t)}setScroll(r){this.isHorizontal?this.options.wrapper.scrollTo({left:r,behavior:"instant"}):this.options.wrapper.scrollTo({top:r,behavior:"instant"})}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(r,{offset:t=0,immediate:e=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:u=!0,userData:d}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let f;if(typeof r=="string"?f=document.querySelector(r):r instanceof HTMLElement&&r?.nodeType&&(f=r),f){if(this.options.wrapper!==window){let g=this.rootElement.getBoundingClientRect();t-=this.isHorizontal?g.left:g.top}let h=f.getBoundingClientRect();r=(this.isHorizontal?h.left:h.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=t,r=Math.round(r),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):r=Q_(0,r,this.limit),r===this.targetScroll){a?.(this),l?.(this);return}if(this.userData=d??{},e){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=r),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a?.(this)},onUpdate:(f,h)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=f-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=f,this.setScroll(this.scroll),u&&(this.targetScroll=f),h||this.emit(),h&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let r=this.options.wrapper;return this.isHorizontal?r.scrollX??r.scrollLeft:r.scrollY??r.scrollTop}get scroll(){return this.options.infinite?DE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var Mt=(r,t=document)=>t.querySelector(r),Fe=(r,t=document)=>[...t.querySelectorAll(r)],Re=matchMedia("(prefers-reduced-motion: reduce)"),li=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n)),Te=(r,t,e)=>Math.min(e,Math.max(t,r)),Ui=(r=6,t=1)=>({x:0,v:0,passo(e,n){for(let i=Math.ceil(n/.008),s=n/i;i-- >0;)this.v+=(r*r*(e-this.x)-2*t*r*this.v)*s,this.x+=this.v*s;return this.x}}),Ue={x:0,y:0,quando:-1e9},$t={R:null,env:null,leve:!1};addEventListener("pointermove",r=>{Ue.quando=performance.now(),Ue.px=r.clientX,Ue.py=r.clientY,Ue.tx=r.clientX/innerWidth*2-1,Ue.ty=1-r.clientY/innerHeight*2},{passive:!0});function Dl(r,t,e){let n=Math.max(0,r.top),i=Math.min(e,r.bottom);return i-n<2||r.width<2?!1:($t.pintou=!0,$t.R.setViewport(r.left,e-r.bottom,r.width,r.height),$t.R.setScissor(Math.max(0,r.left),e-i,Math.min(t,r.right)-Math.max(0,r.left),i-n),!0)}var Xu=(r,t,e)=>{let n=Math.sign(t)===Math.sign(r.x)?Math.max(.06,1-(Math.abs(r.x)/e)**2):1;r.x+=t*n,r.v=0};function ao(r,t=[0,0,0],e=1.7){let n=new Wi(14937599,e);n.position.set(t[0]+4.5,t[1]+3.2,t[2]-5),n.target.position.set(...t);let i=new Wi(16773340,e*.22);i.position.set(t[0]+5,t[1]+.5,t[2]+5),i.target.position.set(...t),r.add(n,n.target,i,i.target)}var Jp;async function Zi(r,t,{refletida:e=!1,direta:n=!0}={}){let i=$t.R,s=[];e&&(Jp??(Jp=new ti(1,1,{type:Rr})),r.traverse(a=>{a.material?.transmission>0&&(s.push([a,a.material]),a.material=null)}),i.setRenderTarget(Jp),i.compile(r,t),i.setRenderTarget(null),s.forEach(([a,l])=>{a.material=l})),n&&i.compile(r,t);let o=performance.now()+15e3;await new Promise(a=>{let l=()=>performance.now()>o||i.info.programs.every(c=>c.isReady())?a():setTimeout(l,16);l()})}function Ul(r,t,e,n=2.5,i=1024){let s=new Wi(16774370,n);return s.position.set(t[0]-3.2,t[1]+6,t[2]+5.4),s.target.position.set(...t),s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=5,s.shadow.normalBias=.025,s.shadow.bias=-4e-4,Object.assign(s.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:.5,far:24}),r.add(s,s.target),s}function Nl(r,{arrastar:t,soltar:e,clicar:n,passar:i}){let s=!1,o,a=0,l=0,c=0,u=0,d=0,f=0,h=0,g=0;r.addEventListener("pointerdown",p=>{if(s)return h=g=0,_(p,!1);p.button||(s=!0,o=p.pointerId,a=c=p.clientX,l=u=p.clientY,d=h=g=0,f=p.timeStamp,r.setPointerCapture(p.pointerId))}),r.addEventListener("pointermove",p=>{if(!(s&&p.pointerId!==o))if(s){let m=p.clientX-a,y=p.clientY-l,v=Math.max(8,p.timeStamp-f);a=p.clientX,l=p.clientY,d=Math.max(d,Math.hypot(p.clientX-c,p.clientY-u)),d>6&&(h=Te(h*.4+.6*(m*7/v),-6,6),g=Te(g*.4+.6*(y*7/v),-6,6),t(m*.007,y*.007),r.classList.add("girando")),f=p.timeStamp}else p.pointerType==="mouse"&&p.timeStamp-f>60&&(f=p.timeStamp,r.classList.toggle("clicavel",!!i?.(p)))});let _=(p,m)=>{s&&(s=!1,r.classList.remove("girando"),p.timeStamp-f>90&&(h=g=0),e?.(h,g),m&&d<=6&&n?.(p))};r.addEventListener("pointerup",p=>p.pointerId===o&&_(p,!0)),r.addEventListener("pointercancel",p=>p.pointerId===o&&_(p,!1)),r.addEventListener("pointerleave",()=>i?.(null))}var nx=new Ko;function Kp(r,t,e,n){let i=t.getBoundingClientRect();nx.setFromCamera(new ot((r.clientX-i.left)/i.width*2-1,1-(r.clientY-i.top)/i.height*2),e);for(let s of nx.intersectObject(n,!0))for(let o=s.object;o;o=o.parent)if(o.userData.id)return o.userData.id;return null}var Ll=class{constructor(t,e){Object.assign(this,{giroM:Ui(3.4,.9),fov:28,alt:.14,az:0,sombra:276027,chao:0,forca:.3,...e}),this.secao=Mt("#"+t),this.el=Mt(".palco",this.secao),this.t=0,Nl(this.el,{arrastar:n=>{this.solto=!1,Xu(this.giroM,n,this.limite??1.3)},soltar:n=>{this.solto=!0,this.giroM.v=n},clicar:n=>{let i=this.alvo(n);i&&this.clicar?.(i)},passar:n=>this.perto=n&&this.clicar?this.alvo(n):null}),this.solto=!0}alvo(t){return this.pronto?(this.cam.clearViewOffset(),this.cam.updateMatrixWorld(),Kp(t,this.el,this.cam,this.raiz)):null}iniciar(){let t=this.cena=new Hn;if(t.environment=$t.env,t.environmentIntensity=.72,this.cam=new cn(this.fov,1,.1,80),Ul(t,this.centro,this.L*.62,2.3,$t.leve?512:1024),ao(t,this.centro),this.chao!==null){let e=new pe(new rn(60,60),new Cr({color:this.sombra,opacity:this.forca}));e.rotation.x=-Math.PI/2,e.position.y=this.chao,e.receiveShadow=!0,t.add(e)}this.raiz=new de,t.add(this.raiz),this.montar(this.raiz,this),this.pronto=!0,Zi(t,this.cam).then(()=>{this.pode=!0})}guardar(){this.guardado=!0,this.cena.traverse(t=>{t.geometry?.dispose(),t.isLight&&t.shadow?.map&&(t.shadow.map.dispose(),t.shadow.map=null)})}desenhar(t,e,n){let i=this.secao.getBoundingClientRect();if(!this.pronto)if(i.top<n*1.4&&i.bottom>0&&(!this.precisa||this.precisa()))this.iniciar();else return;if(i.top>n*3||i.bottom<-n*2){this.guardado||this.guardar();return}if(!this.pode||!Dl(i,e,n))return;this.guardado=!1;let s=this.el.getBoundingClientRect(),o=s.width/s.height;this.t+=t,this.solto&&this.giroM.passo(0,t);let a=Te((s.top+s.height/2-n/2)/n,-1,1);this.raiz.rotation.y=this.giroM.x+(Re.matches?0:a*(this.rolagem??.35)),this.animar?.(t,this);let l=Math.tan(this.fov*Math.PI/360),c=Math.max(this.A/2/l,this.L/2/(l*o)),u=Re.matches?0:1,d=this.az+Ue.x*.07*u,f=Math.max(.01,this.alt+Ue.y*.035*u),h=this.centro;this.cam.position.set(h[0]+Math.sin(d)*Math.cos(f)*c,h[1]+Math.sin(f)*c,h[2]+Math.cos(d)*Math.cos(f)*c),this.cam.lookAt(...h),this.cam.aspect=o,this.cam.setViewOffset(s.width,s.height,i.left-s.left,i.top-s.top,i.width,i.height),$t.R.render(this.cena,this.cam)}};var Yu=`
float hz(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rz(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbz(vec3 p){ return .5*rz(p)+.27*rz(p*2.1+7.)+.15*rz(p*4.3+3.)+.08*rz(p*8.7); }
`;function ix(){let r=new Hn,t=(e,n,i,s,o,a,l=[1,1,1])=>{let c=new pe(new rn(e,n),new gi({color:new Gt(...l).multiplyScalar(a),side:Tn}));c.position.set(i,s,o),c.lookAt(0,0,0),r.add(c)};return r.add(new pe(new ls(20,32,24),new mn({side:Ln,vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; void main(){ float a=p.y; vec3 q=mix(vec3(.62,.58,.53),vec3(.5,.5,.51),smoothstep(-.15,.15,a)); q=mix(q,vec3(.72,.72,.74),smoothstep(.2,1.,a)); gl_FragColor=vec4(q,1.); }"}))),t(3.4,8,-7,2.4,4.2,6.2,[1,.975,.94]),t(.9,9,7.4,1.2,2.4,8.5,[.95,.98,1]),t(1.3,9,5.2,1.5,-6.2,7),t(1.3,9,-6,1.5,-5.8,5),t(7,4,0,9,1.5,4.2),t(1.7,9,-4.1,1,6.6,.03),t(2.2,9,6.3,.5,5,.05),t(5,5,1.6,.5,9.5,.3),r}var jp={};function Qp(r,t,e,n){if(jp[r])return jp[r];let i=new Float32Array(t*t);e(i,t);let s=new Uint8Array(t*t*4),o=(l,c)=>i[(c+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let c=0;c<t;c++){let u=(o(c-1,l)-o(c+1,l))*n,d=(o(c,l-1)-o(c,l+1))*n,f=Math.hypot(u,d,1),h=(l*t+c)*4;s[h]=u/f*127+128,s[h+1]=d/f*127+128,s[h+2]=1/f*127+128,s[h+3]=255}let a=new os(s,t,t);return a.wrapS=a.wrapT=Va,a.magFilter=wi,a.minFilter=Vi,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,jp[r]=a}var tm=r=>()=>(r=r*16807%2147483647)/2147483647,qu=(r,t,e)=>{let n=new Float32Array(r.length);for(let[i,s]of[[1,0],[0,1]]){for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=0;for(let c=-e;c<=e;c++)l+=r[(o+c*s+t)%t*t+(a+c*i+t)%t];n[o*t+a]=l/(2*e+1)}r.set(n)}},zE=()=>Qp("plastico",256,(r,t)=>{let e=tm(7);for(let n=0;n<r.length;n++)r[n]=e();qu(r,t,2),qu(r,t,2)},1.6),BE=()=>Qp("papel",256,(r,t)=>{let e=tm(19),n=new Float32Array(r.length);for(let i=0;i<r.length;i++)r[i]=e(),n[i]=e();qu(r,t,1),qu(n,t,5);for(let i=0;i<r.length;i++)r[i]=r[i]*.5+n[i]*3},.9),rx=()=>Qp("tecido",128,(r,t)=>{let e=tm(5);for(let n=0;n<t;n++)for(let i=0;i<t;i++)r[n*t+i]=Math.sin((i+n)*Math.PI/4)*.25+Math.sin((i-n)*Math.PI/4)*.25+e()*.2},1.2),kE=(r,t,e=t)=>{let n=r.clone();return n.repeat.set(t,e),n.needsUpdate=!0,n},ze=(r,t={})=>new Hi({color:r,roughness:.5,...t}),lo=(r,t={})=>ze(r,{roughness:.4,clearcoat:.12,clearcoatRoughness:.3,normalMap:zE(),normalScale:new ot(.1,.1),...t}),Ol=(r={})=>new Hi({roughness:.62,normalMap:kE(BE(),3,6),normalScale:new ot(.16,.16),clearcoat:.12,clearcoatRoughness:.45,...r}),va=(r,t,e)=>(r.onBeforeCompile=e,r.customProgramCacheKey=()=>t,r),ya=(r={},t=.02,e=.42)=>va(ze(16055290,{transparent:!0,roughness:.03,depthWrite:!1,envMapIntensity:1.15,...r}),"fino"+t+e,n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); vec3 esp=totalSpecular; float br=max(esp.r,max(esp.g,esp.b)); float bd=smoothstep(.55,1.,fr); vec3 vd=mix(vec3(.93,.97,.96),vec3(.36,.43,.43),bd); diffuseColor.a=clamp(${t.toFixed(3)}+bd*${e.toFixed(3)}+br*1.1,0.,1.); outgoingLight=mix(vd,esp/max(br,.001)*min(br,1.6),clamp(br*1.5,0.,1.));
#include <opaque_fragment>`)}),em=()=>$t.leve?ya({},.03,.5):va(ze(16777215,{transmission:1,thickness:.1,ior:1.47,roughness:.015,specularIntensity:1,envMapIntensity:1.1,attenuationColor:new Gt(14479337),attenuationDistance:1.6}),"vidro",r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); outgoingLight=mix(outgoingLight,vec3(.2,.27,.26)+totalSpecular,smoothstep(.6,1.,fr)*.62);
#include <opaque_fragment>`)});function sx(){let r={alt:{value:new D(1,1,1)},incl:{value:new ot},ca:{value:new Gt},cb:{value:new Gt},cc:{value:new Gt},raio:{value:.4},luzT:{value:1},espuma:{value:1}},t=ze(16777215,{roughness:.1,specularIntensity:.7,envMapIntensity:.55});return va(t,"liquido",e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float parte; uniform vec3 alt; uniform vec2 incl; uniform float raio; varying vec3 vq; varying float topo;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal; if(parte>1.5) objectNormal=normalize(vec3(-incl.x,1.,-incl.y)+vec3(position.x,0.,position.z)/raio*-.9*smoothstep(raio*.8,raio,length(position.xz)));").replace("#include <begin_vertex>","vec3 transformed=position; float nv=alt.z+dot(position.xz,incl); if(parte>1.5){ float b=length(position.xz)/raio; transformed.y=nv+.032*pow(b,9.); } else if(parte>.5) transformed.y=mix(raio,nv+.032,position.y); vq=transformed; topo=nv; "),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 alt,ca,cb,cc; uniform float raio,luzT,espuma; varying vec3 vq; varying float topo;`+Yu+`
      float bolhas(vec3 p,float e){ vec3 i=floor(p*e),f=fract(p*e); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z),o=vec3(hz(i+g),hz(i+g+17.),hz(i+g+41.))*.8+.1; d=min(d,length(g+o-f)/(.35+.5*hz(i+g+5.))); } return d; }`).replace("#include <color_fragment>",`
      float n1=(fbz(vq*vec3(7.,3.,7.))-.5)*.05, n2=(fbz(vq*vec3(16.,11.,16.)+9.)-.5)*.03; float y=vq.y;
      float a1=smoothstep(-.012,.02,y-alt.x-n1*step(.001,alt.y-alt.x)), a2=smoothstep(-.018,.018,y-alt.y-n2);
      vec3 corL=mix(mix(ca,cb,a1),cc,a2); float veu=(fbz(vq*vec3(3.,1.2,3.))-.5); corL*=1.+veu*.22;
      float faixaB=a1*(1.-a2); corL*=1.-faixaB*.2*(1.-fbz(vq*34.)); 
      float fio=exp(-pow((topo+.018-y)/.024,2.)), bl=bolhas(vq,24.); vec3 esp2=mix(corL,vec3(.97,.94,.88),.55); corL=mix(corL,mix(esp2*.8,esp2*1.12,smoothstep(.62,.95,bl)),fio*espuma*.75);
      diffuseColor.rgb=corL;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { vec3 N=normalize(normal),V=normalize(vViewPosition); float corda=abs(dot(N,V)); vec3 passa=pow(max(corL,vec3(.002)),vec3(mix(.75,1.55,corda))); float beira=smoothstep(0.,.55,corda); float claro=smoothstep(.02,.5,dot(corL,vec3(.33))); 
        diffuseColor.rgb*=mix(.72,.4,claro)*mix(.5,1.,beira); float lente=mix(1.,.6+.62*exp(-pow((N.x-.3)/.26,2.))+.3*exp(-pow((N.x+.5)/.16,2.)),claro); passa=mix(passa,passa*passa*1.25,claro*smoothstep(.45,1.,abs(N.x))*.8); totalEmissiveRadiance+=passa*lente*luzT*(.16+.62*claro)*mix(.42,1.,beira)*(1.-.35*exp(-pow((N.x-.12)/.42,2.))*(1.-claro)); }`)}),Object.assign(t,{u:r})}function Fl(r,{escala:t=5,relevo:e=.5,borda:n=16759208,fb:i=.9,dentro:s=.25,...o}={}){return va(ze(r,{roughness:.42,clearcoat:.25,clearcoatRoughness:.35,envMapIntensity:.5,...o}),"org"+t+"_"+e+"_"+i+"_"+s+!!o.transparent,a=>{a.uniforms.corB={value:new Gt(n)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vo; varying float vs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vs=0.;
#ifdef USE_INSTANCING
 vs=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453)*40.; transformed*=1.+.16*sin(position.x*7.+vs)*sin(position.z*6.+vs*1.7); transformed.y+=.05*sin(position.x*8.+vs*2.);
#endif
 vo=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 corB; varying vec3 vo; varying float vs;`+Yu).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float man=.5; { vec3 p=vo*${t.toFixed(2)}+vs; float ap=clamp(1.2-length(fwidth(p))*9.,0.,1.); float a=(.62*rz(p)+.32*rz(p*2.3+7.)+.17*rz(p*5.1+3.)*ap)*ap; man=a/max(ap,.3); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); float hx=dFdx(a),hy=dFdy(a); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2); normal=normalize(abs(dt)*normal-gr*${(e*.28).toFixed(3)}); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float f=1.-abs(dot(normal,normalize(vViewPosition))); totalEmissiveRadiance+=corB*pow(f,3.)*${i.toFixed(2)}+diffuseColor.rgb*${s.toFixed(2)}*(1.-f); diffuseColor.rgb*=.72+.56*man; ${o.transparent?"diffuseColor.a=clamp(diffuseColor.a*(.35+1.7*pow(f,1.5))+.25*man*diffuseColor.a,0.,1.);":""} }`)})}var zl=r=>Uint8Array.from(atob(r),t=>t.charCodeAt(0)).buffer,nm={},im=null,ox=()=>im??(im=new Promise((r,t)=>{if(window.ZOO_MALHAS)return r();let e=document.createElement("script");e.src="celulas.js",e.onload=()=>r(),e.onerror=()=>{im=null,e.remove(),t(new Error("celulas.js n\xE3o carregou"))},document.head.append(e)}));function ax(r){if(nm[r])return nm[r];let t=window.ZOO_MALHAS[r],e=new Ge;return e.setAttribute("position",new Oe(Float32Array.from(new Int16Array(zl(t.p)),n=>n/32767*t.esc),3)),e.setAttribute("normal",new Oe(new Int8Array(zl(t.n)),3,!0)),e.setAttribute("color",new Oe(Float32Array.from(new Uint8Array(zl(t.c)),n=>(n/255)**2.2),3)),e.setAttribute("ao",new Oe(new Uint8Array(zl(t.a)),1,!0)),e.setIndex(new Oe(new Uint16Array(zl(t.i)),1)),e.computeBoundingSphere(),t.p=t.n=t.c=t.a=t.i=null,nm[r]=e}var lx={ponto:"Centr\xEDfuga",titulo:"Girar separa o sangue",texto:"Na centr\xEDfuga, as c\xE9lulas pesadas descem e a parte l\xEDquida sobe. Role a p\xE1gina para girar.",rotulos:[["Plasma","a parte l\xEDquida"],["C\xE9lulas de defesa","e plaquetas"],["Hem\xE1cias","levam oxig\xEAnio"]]},$u={cor:"#0b6e75",claro:"#ffe2a3",escuro:"#07474c",fundo:"#fdf8f1"},jn=[{id:"bioquimica",nome:"Bioqu\xEDmica",titulo:["Os \xF3rg\xE3os","d\xE3o sinais"],amostra:"Soro",cor:"#d6263c",claro:"#ff9d8f",escuro:"#8f1128",fundo:"#fff1ec",liquido:[[.26,.03,.46],[8195360,16181976,16042333]],curto:"Como rins, f\xEDgado e metabolismo est\xE3o trabalhando.",dica:"Rins, f\xEDgado e glicose",texto:"Mede subst\xE2ncias no soro para mostrar como os \xF3rg\xE3os est\xE3o trabalhando, com destaque para rins e f\xEDgado.",itens:["Fun\xE7\xE3o renal","Fun\xE7\xE3o hep\xE1tica","Glicose e prote\xEDnas"]},{id:"hematologia",nome:"Hematologia",titulo:["Cada c\xE9lula","conta"],amostra:"Sangue total",cor:"#7b3fa0",claro:"#cfa6ea",escuro:"#4a2168",fundo:"#f8f0fb",liquido:[[.4,0,.36],[10687018,10687018,10687018]],curto:"As c\xE9lulas do sangue, contadas e observadas.",dica:"C\xE9lulas do sangue",texto:"Conta e observa as c\xE9lulas do sangue. \xC9 por aqui que aparecem sinais de anemia, inflama\xE7\xE3o e queda de plaquetas.",itens:["Hemograma","Contagem de plaquetas","Hemoparasitas"]},{id:"hemostasia",nome:"Hemostasia",titulo:["Coagular na","hora certa"],amostra:"Plasma",cor:"#1f86c7",claro:"#9fd6f5",escuro:"#0d4f7d",fundo:"#eef7fc",liquido:[[.34,.02,.4],[10687018,16181976,15908677]],curto:"Se o sangue coagula no tempo certo.",dica:"Coagula\xE7\xE3o",texto:"Avalia se o sangue coagula no tempo certo. Ajuda a planejar cirurgias e a investigar sangramentos.",itens:["TP","TTPa","Pr\xE9-cir\xFArgico"]},{id:"sorologia",nome:"Sorologia",titulo:["O rastro da","infec\xE7\xE3o"],amostra:"Soro",cor:"#f0ac1c",claro:"#ffe08f",escuro:"#9c5c00",fundo:"#fff8e6",textoEtiqueta:"#2b1a00",liquido:[[.24,.07,.44],[8195360,16116946,16042333]],curto:"Sinais de contato com agentes infecciosos.",dica:"Anticorpos e ant\xEDgenos",texto:"Procura anticorpos e ant\xEDgenos que indicam contato com agentes infecciosos.",itens:["Leishmaniose","Erliquiose"]},{id:"hormonios",nome:"Horm\xF4nios",completo:"Horm\xF4nios e imunologia",titulo:["O ritmo","do corpo"],amostra:"Soro",cor:"#1f8f5a",claro:"#a4e0bf",escuro:"#0b5432",fundo:"#eff9f2",liquido:[[.3,.02,.42],[15781754,15781754,15781754]],curto:"Tireoide, adrenais, reprodu\xE7\xE3o e defesa do corpo.",dica:"Tireoide e cortisol",texto:"Dosa horm\xF4nios e marcadores imunol\xF3gicos para investigar tireoide, adrenais e reprodu\xE7\xE3o.",itens:["Tireoide","Cortisol","Reprodutivos"]},{id:"molecular",nome:"Molecular",completo:"Biologia molecular",titulo:["O DNA entrega","a infec\xE7\xE3o"],amostra:"Sangue total",cor:"#0b8a92",claro:"#9be0df",escuro:"#07525a",fundo:"#edf8f7",tampa:"#f4f2ea",liquido:[[.36,0,.34],[9311536,9311536,9311536]],curto:"O material gen\xE9tico do agente, direto na amostra.",dica:"DNA do agente",texto:"Busca o material gen\xE9tico do agente na amostra. Pode encontrar a infec\xE7\xE3o mesmo quando h\xE1 poucos parasitas.",itens:["PCR leishmaniose","PCR hemoparasitas"]},{id:"citologia",nome:"Citologia",titulo:["A resposta","na l\xE2mina"],amostra:"C\xE9lulas em l\xE2mina",cor:"#ee7326",claro:"#ffc397",escuro:"#9c3f08",fundo:"#fff3ea",lamina:!0,liquido:[[.4,0,.36],[10687018,10687018,10687018]],curto:"C\xE9lulas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, vistas de perto.",dica:"C\xE9lulas na l\xE2mina",texto:"Analisa c\xE9lulas colhidas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, j\xE1 espalhadas em uma l\xE2mina.",itens:["N\xF3dulos e massas","L\xEDquidos cavit\xE1rios","Pele e ouvido"],campo:"leishmaniose",etapa:{ponto:"L\xE2mina no microsc\xF3pio",titulo:"A l\xE2mina vai ao microsc\xF3pio",texto:"A luz atravessa o vidro e a lente aumenta as c\xE9lulas. Role a p\xE1gina para aproximar.",rotulos:[["Lente","aumenta a imagem"],["L\xE2mina","leva as c\xE9lulas"],["Luz","ilumina por baixo"]]}}],Bl={saudavel:{cel:"neutrofilo",nome:"Sangue sem altera\xE7\xF5es",texto:"As hem\xE1cias t\xEAm o centro mais claro e tamanho parecido. Em destaque est\xE1 um neutr\xF3filo, c\xE9lula de defesa com o n\xFAcleo dividido em l\xF3bulos."},erliquiose:{cel:"monocito",nome:"Erliquiose",texto:"A bact\xE9ria Ehrlichia vive dentro das c\xE9lulas de defesa e forma um aglomerado chamado m\xF3rula: \xE9 a bolinha escura no canto do mon\xF3cito."},leishmaniose:{cel:"macrofago",nome:"Leishmaniose",texto:"O macr\xF3fago aparece cheio de amastigotas, a forma arredondada da Leishmania. Costumam ser vistas em amostras de linfonodo ou de medula \xF3ssea."}},Ma=[{nome:"",funcao:"",cor:"#15191c"},{nome:"",funcao:"",cor:"#ffc83d",corTexto:"#15191c"},{nome:"",funcao:"",cor:"#f3e7d3",corTexto:"#15191c"}],cx="5567991416405",Ji=r=>r.completo??r.nome;var fx=document.documentElement,co=r=>jn.find(t=>t.id===r),uo=()=>fx.classList.contains("com3d"),dx=r=>`https://wa.me/${cx}?text=${encodeURIComponent(r)}`,ux=()=>{try{return co(new URLSearchParams(location.search).get("area"))?.id}catch{return null}},pn={area:ux()??"hematologia",marca:!ux(),campo:"saudavel",pedido:{quem:"vet",animal:"cao",area:""}},kr={trocar:null,irPara:null,irSecao:null},px=(r,t)=>Fe(r).forEach(e=>e.setAttribute("aria-pressed",e.value===t));function VE(){let r=(i,s,o="")=>`<button type="button" value="${i.id}" style="--c:${i.tampa??i.cor}" ${o}>${s}</button>`;Mt("#escala").innerHTML=jn.map(i=>r(i,"<i></i>",`aria-label="${Ji(i)}"`)).join(""),Mt("#menu-areas").innerHTML=jn.map(i=>r(i,`<i></i>${Ji(i)}`)).join("")+`<nav aria-label="Se\xE7\xF5es">${Mt("header>nav").innerHTML}</nav>`,Mt("#menu-areas nav").addEventListener("click",()=>Ku()),Mt("#nomes-fila").innerHTML=jn.map(i=>r(i,i.nome,`data-tubo="${i.id}"`)).join("");let t=(i,s)=>`<img src="exames/${i.id}.webp" srcset="exames/${i.id}-p.webp 560w, exames/${i.id}.webp 960w" sizes="${s}" width="960" height="720" alt="" loading="lazy" decoding="async">`,e=i=>`--c:${i.cor};--e:${i.escuro};--f:${i.fundo};--l:${i.claro}`;Mt("#pedido-areas").insertAdjacentHTML("beforeend",jn.map(i=>`<label style="${e(i)}"><input type="radio" name="area" value="${i.id}"><span>${t(i,"48px")}<b>${i.nome}</b><small>${i.dica}</small></span></label>`).join("")+'<label><input type="radio" name="area" value="" checked><span><i aria-hidden="true">?</i><b>N\xE3o sei</b><small>O laborat\xF3rio orienta</small></span></label>'),Mt("#lista-exames").innerHTML=jn.map(i=>`<li class="cartao" data-area="${i.id}" style="${e(i)}"><div class="foto">${t(i,"(max-width:860px) 43vw, 21vw")}</div><div class="corpo"><h3><button type="button" value="${i.id}" aria-expanded="false" aria-controls="detalhe">${Ji(i)}</button></h3><p>${i.curto}</p><p class="exemplos">${i.itens.join(" \xB7 ")}</p><span class="ver" aria-hidden="true"><span>Ver exames</span><svg width="12" height="8" viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div></li>`).join("")+'<li id="detalhe" role="region" aria-label="Exames da \xE1rea" inert><div><div class="dentro"></div></div></li>';let n=Ma.some(i=>!i.nome);Mt("#equipe-aviso").hidden=!n,Mt("#equipe-lista").innerHTML=Ma.map(i=>`<li>${i.nome||"Nome a confirmar"}, ${i.funcao||"fun\xE7\xE3o a confirmar"}</li>`).join("")}function rm(r){let t=Fe("#titulo .l > span");t[0].textContent=r.titulo[0],t[1].firstChild.textContent=r.titulo[1],Mt("#area-atual").textContent=Ji(r),Mt("#ir-area").firstChild.textContent=`Conhecer ${r.nome.toLowerCase()}`,Fe(".area-texto").forEach(n=>{n.textContent=r.texto}),Fe(".area-nome").forEach(n=>{n.textContent=Ji(r).replace(" e "," e\xA0")}),Mt("#ficha").innerHTML=`<div><dt>Amostra</dt><dd>${r.amostra}</dd></div><div><dt>Exemplos</dt>${r.itens.map(n=>`<dd>${n}</dd>`).join("")}</div>`,Mt("#pedir-topo").lastElementChild.textContent=r.nome;let e=r.etapa??lx;Mt("#separa h2").firstChild.textContent=e.titulo,Mt("#separa p").textContent=e.texto,Mt('#pontos [data-cap="1"]').setAttribute("aria-label",r.nome),Mt('#pontos [data-cap="4"]').setAttribute("aria-label",e.ponto),Fe(".camada").forEach((n,i)=>{n.firstElementChild.textContent=e.rotulos[i][0],n.lastChild.textContent=" "+e.rotulos[i][1]})}var hx=null,Zu=[];function HE(r){if(Re.matches||!uo())return rm(r);let t=Fe("#titulo .l > span"),e=Fe(".area-nome, .area-texto, #ficha");hx?.kill(),Zu.forEach(n=>n.cancel()),Zu=[...e].map(n=>n.animate({opacity:0},{duration:180,fill:"forwards"})),hx=Ne.timeline().to(t,{yPercent:-112,duration:.26,ease:"power3.in",stagger:.04}).add(()=>{rm(r),Zu.forEach(n=>n.cancel()),Zu=[...e].map(n=>n.animate([{opacity:0,offset:0}],{duration:350,easing:"ease-out"}))}).set(t,{yPercent:112}).to(t,{yPercent:0,duration:.65,ease:"power4.out",stagger:.07})}function Ki(r,t){let e=r!==pn.area||pn.marca;pn.marca=!1,mx(r,e),lm(r);try{history.replaceState(null,"",`?area=${r}${location.hash}`)}catch{}t!==void 0&&kr.irPara?.(t)}function mx(r,t){let e=co(r),n=pn.marca?$u:e,i=co(pn.area);pn.area=r,px("#escala button, #menu-areas button, #nomes-fila button",r),Mt("#escala").style.setProperty("--i",jn.indexOf(e));for(let[s,o]of[["--cor",n.cor],["--corescura",n.escuro],["--tinte",n.fundo],["--clara",n.claro]])fx.style.setProperty(s,o);Ku(),t&&(e.campo!==i.campo&&sm(e.campo??"saudavel"),kr.trocar?.(e),HE(e))}function sm(r){pn.campo=r,px("#lista-campos button",r),Mt("#campo-nome").textContent=Bl[r].nome,Mt("#campo-texto").textContent=Bl[r].texto}function Ju(){let r=pn.pedido,t=co(r.area),e={vet:"Sou m\xE9dico(a) veterin\xE1rio(a)",tutor:"Sou tutor(a)"}[r.quem],n={cao:"um c\xE3o",gato:"um gato",cavalo:"um cavalo",boi:"um bovino",outro:"outro animal"}[r.animal],i=`Ol\xE1, ZooLab! ${e} e preciso de exame para ${n}. ${t?`\xC1rea: ${Ji(t).toLowerCase()}. `:"Ainda n\xE3o sei qual exame pedir. "}Pode me orientar sobre preparo, coleta e valores?`;Mt("#previa").textContent=i,Mt("#area-resumo").innerHTML=t?`<b>${Ji(t)}:</b> ${t.itens.map((s,o)=>o&&/^.[a-zà-ú]/.test(s)?s[0].toLowerCase()+s.slice(1):s).join(", ")}. <button type="button" class="ligacao" value="${t.id}">Ver exames</button>`:"Tudo bem n\xE3o saber. O laborat\xF3rio indica o exame pelo WhatsApp.",Mt("#pedido-zap").href=dx(i),Mt("#contato").dataset.animal=r.animal}var kl=()=>Mt("#menu-areas"),Vl=()=>Mt("#abre-menu");function Ku(r){kl().hidden||(kl().hidden=!0,Vl().setAttribute("aria-expanded","false"),r&&Vl().focus())}function GE(){Vl().addEventListener("click",()=>{let r=kl().hidden;kl().hidden=!r,Vl().setAttribute("aria-expanded",String(r)),r&&Mt("[aria-pressed=true]",kl())?.focus()}),addEventListener("keydown",r=>{r.key==="Escape"&&Ku(!0)}),document.addEventListener("click",r=>{r.target.closest(".troca")||Ku()})}async function WE(r){let t=r.currentTarget;try{await navigator.clipboard.writeText(Mt("#endereco").innerText.replace(/\s*\n\s*/g,", ")),t.textContent="Endere\xE7o copiado"}catch{t.textContent="Selecione o texto acima"}setTimeout(()=>{t.textContent="Copiar endere\xE7o"},2500)}function gx(){VE(),rm(co(pn.area)),mx(pn.area),GE();for(let[e,n]of new FormData(Mt("#form-pedido")))pn.pedido[e]=n;pn.marca?Ju():lm(pn.area),sm(co(pn.area).campo??"saudavel");let r=(e,n)=>Mt(e).addEventListener("click",i=>{let s=i.target.closest("button");s&&n(s.value)});r("#escala",e=>Ki(e)),r("#nomes-fila",e=>Ki(e)),r("#menu-areas",e=>{Ki(e),Vl().focus()}),qE(),r("#area-resumo",am),r("#lista-campos",sm),Mt("#pedir-topo").addEventListener("click",()=>Ki(pn.area));let t=Mt("#form-pedido");Fe(".retratos a").forEach(e=>e.addEventListener("click",()=>{let n=Mt(`[name=animal][value=${e.dataset.animal}]`);n.checked=!0,pn.pedido.animal=n.value,Ju()})),t.addEventListener("change",e=>{let{name:n,value:i}=e.target;if(n==="area")if(i)Ki(i);else try{history.replaceState(null,"",location.pathname+location.hash)}catch{}pn.pedido[n]=i,Ju()}),t.addEventListener("submit",e=>e.preventDefault()),Mt("#copiar").addEventListener("click",WE)}var Ms=null;function _x(){let r=Mt("#detalhe"),t=Fe(".cartao"),e=t.find(i=>i.dataset.area===Ms);if(!e)return;let n=t.filter(i=>Math.abs(i.offsetTop-e.offsetTop)<8).at(-1);n.nextElementSibling!==r&&n.after(r),r.style.setProperty("--x",`${e.offsetLeft+e.offsetWidth/2-r.offsetLeft}px`)}function om(r){let t=Mt("#detalhe"),e=co(r),n=Ms;if(Ms=r,Fe(".cartao").forEach(s=>{let o=s.dataset.area===r;s.classList.toggle("aberto",o),Mt("button",s).setAttribute("aria-expanded",o),Mt(".ver span",s).textContent=o?"Fechar":"Ver exames"}),t.inert=!r,!r){t.classList.remove("aberto");return}let i=t.previousElementSibling;t.style.cssText=`--c:${e.cor};--e:${e.escuro};--f:${e.fundo};--l:${e.claro}`,Mt(".dentro",t).innerHTML=`<div><h3>${Ji(e)}</h3><p>${e.texto}</p><p class="amostra">Amostra: <b>${e.amostra}</b></p></div><div><h4>Exemplos de exames</h4><ul>${e.itens.map(s=>`<li>${s}</li>`).join("")}</ul></div><div class="acoes"><a class="botao" href="#contato" data-ir="pedir">Pedir exame</a><a class="botao claro" href="${dx(`Ol\xE1! Gostaria de saber sobre os exames de ${Ji(e).toLowerCase()} do ZooLab.`)}" target="_blank" rel="noopener">Perguntar<span class="so-leitor"> sobre ${Ji(e)}</span></a>${uo()?'<button type="button" class="ligacao" data-ir="amostra">Ver a amostra em 3D</button>':""}</div>`,_x(),(!n||i!==t.previousElementSibling)&&(t.classList.remove("aberto"),t.offsetHeight),t.classList.add("aberto")}function XE(r){if(Ms===r)return om(null);Ki(r),om(r)}function am(r){Ki(r),Ms!==r&&om(r),kr.irSecao?.(Mt(`.cartao[data-area=${r}]`)),Mt(`.cartao[data-area=${r}] button`).focus({preventScroll:!0})}function qE(){Mt("#lista-exames").addEventListener("click",r=>{let t=r.target.closest(".cartao"),e=r.target.closest("[data-ir]")?.dataset.ir;t?XE(t.dataset.area):e==="amostra"?Ki(Ms,3):e==="pedir"&&(r.preventDefault(),Ki(Ms),lm(Ms),kr.irSecao?.(Mt("#contato .texto")),Mt("#pedido-areas input:checked").focus({preventScroll:!0}))}),addEventListener("resize",_x)}function lm(r){pn.pedido.area=r,Mt(`#pedido-areas [value="${r}"]`).checked=!0,Ju()}var ju=9.75,YE=860,fr=()=>innerWidth<=YE,um=[[null,.32],[.9,1.6],[2.3,3.05],[3.55,4.35],[4.77,6.13],[6.78,7.95],[8.5,null]],Vr=[0,1.4,2.78,3.97,6.03,7.4,9.45],lt={pos:0},$E=r=>({tx:r?0:.5,ty:0,ts:r?.6:.95,rx:.1,ry:0,rz:r?1.07:.21,jato:.3,marca:1,vaga:0,fila:0,k:0,sep:0,giro:0,rotor:0,iris:0,zc:0,bicho:0,frente:-1}),ZE=r=>({tx:r?.1:.4,ty:r?-.1:-.09,ts:r?innerHeight<720?.54:.62:1.08,rx:.16,ry:-.42,rz:r?-.26:-.3,marca:0}),cm=.72,xx=()=>lt.pos+(lt.pos<cm?Vr[1]:-Vr[1]);function vx(r,t){let e=(i,s,o,a="power2.inOut")=>r.to(lt,{...o,duration:s,ease:a},i),n=innerHeight<700;Object.assign(lt,$E(t)),e(0,Vr[1],{frente:0},"none"),e(Vr[1],.9,{frente:1},"power1.in"),e(.4,.8,ZE(t)),e(.36,cm-.36,{jato:0},"none"),e(cm,.5,{jato:1},"none"),e(1.7,.45,{jato:0}),e(1.8,.42,{vaga:1},"none"),e(2.18,.56,{fila:1},"none"),r.set(lt,{tx:t?0:.03,ty:t?-.03:-.08,ts:t?.55:1,rx:.06,ry:-.2,rz:0},2.75),e(3.02,.3,{fila:0},"none"),e(3.32,.26,{vaga:0},"none"),e(4.35,.6,{tx:t?innerWidth<480?-.11:0:.26,ty:t?n?-.2:-.12:-.05,ts:t?n?.47:.55:1,rx:.1,rz:fr()?0:.04,k:1}),e(fr()?4.62:4.3,fr()?.55:.75,{rotor:1},"power3.out"),e(4.7,1.3,{giro:Re.matches?0:Math.PI*3.5},"power2.inOut"),e(4.85,1.15,{sep:1},"power1.inOut"),e(6.15,.95,{ts:t?1.5:2.2,ty:t?.2:.3,tx:t?0:.2},"power2.in"),e(6.3,.85,{iris:1},"power2.inOut"),e(6.3,2.4,{zc:1},"none"),r.set(lt,{ts:.001,k:0,sep:0,rz:0,rotor:0},8.1),e(8.15,.55,{bicho:1},"none")}var Hl=new D;function Ni(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Hl.copy(t),Hl[n]=0,Hl.normalize();let c=.5*o/(o+a),u=1-Hl.angleTo(r)/l;return Math.sign(Hl[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Qu=class extends Ds{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new D,l=new D,c=new D(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,h=u.length/6,g=new D,_=.5/i;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/h)){case 0:g.set(1,0,0),f[m+0]=Ni(g,l,"z","y",s,n),f[m+1]=1-Ni(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),f[m+0]=1-Ni(g,l,"z","y",s,n),f[m+1]=1-Ni(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),f[m+0]=1-Ni(g,l,"x","z",s,t),f[m+1]=Ni(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[m+0]=1-Ni(g,l,"x","z",s,t),f[m+1]=1-Ni(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[m+0]=1-Ni(g,l,"x","y",s,t),f[m+1]=1-Ni(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),f[m+0]=Ni(g,l,"x","y",s,t),f[m+1]=1-Ni(g,l,"y","x",s,e);break}}};function Mx(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Ge,c=0;for(let u=0;u<r.length;++u){let d=r[u],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.morphAttributes[h])}if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,d=[];for(let f=0;f<r.length;++f){let h=r[f].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+u);u+=r[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=yx(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][f]);let g=yx(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function yx(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new Oe(o,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let f=0,h=u.count;f<h;f++)for(let g=0;g<e;g++){let _=u.getComponent(f,g);a.setComponent(f+d,g,_)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var JE="#14185c";var KE="M23 161H82.500L28 248.800H72C78.5 248.8 80.8 245.5 81.8 238H83L82.5 252.500H15L68.8 164.700H34C28 164.7 25.5 167 24.4 173.500H22.800ZM162.4 205.4C163.2 231.3 147.1 252.9 126.6 253.5C106.1 254.1 88.8 233.6 88.0 207.6C87.2 181.7 103.3 160.1 123.8 159.5C144.3 158.9 161.6 179.4 162.4 205.4ZM155.4 200.8C159.5 225.2 149.4 247.3 132.8 250.2C116.1 253.0 99.2 235.6 95.0 211.2C90.9 186.8 101.0 164.7 117.6 161.8C134.3 159.0 151.2 176.4 155.4 200.8ZM243.8 205.4C244.6 231.3 228.5 252.9 208.0 253.5C187.5 254.1 170.2 233.6 169.4 207.6C168.6 181.7 184.7 160.1 205.2 159.5C225.7 158.9 243.0 179.4 243.8 205.4ZM236.8 200.8C240.9 225.2 230.8 247.3 214.2 250.2C197.5 253.0 180.6 235.6 176.4 211.2C172.3 186.8 182.4 164.7 199.0 161.8C215.7 159.0 232.6 176.4 236.8 200.8ZM258 219.900H276V223.700H258ZM305.5 191H321.500V192.600C318 193 317 194 317 197.500V244C317 248 318.5 249.3 323 249.300H333C341 249.3 344.5 246.5 346 238.500H347.300L346 252.500H304.500V251C308 250.6 309.3 249.6 309.3 246V197.500C309.3 194 308.5 193 305.5 192.600ZM380 189.500L402.5 245C404.5 249.6 405.5 250.7 408.5 251V252.500H389V251C394 250.6 394.8 249.3 393 245L386.3 228H366.600L360.5 244C358.8 249 359.6 250.6 364 251V252.500H351.500V251C354.5 250.6 356 249 358 244L378.8 189.500ZM376.5 201.500L367.6 225.400H385.300ZM412 191H430C443 191 450 196.5 450 205C450 212.5 445.5 217 438 218.800C449 220 457 226 457 235C457 246 448 252.5 432 252.500H412V251C415.6 250.6 416.7 249.6 416.7 246V197.500C416.7 194 415.6 193 412 192.600ZM424.4 194.500V217.800H429C437.5 217.8 442.3 213.6 442.3 206C442.3 198.5 437.5 194 429 194C427 194 425 194.2 424.4 194.500ZM424.4 221V246C424.4 248.6 425 249.6 431 249.600C442 249.6 448.6 244.5 448.6 235.500C448.6 226.5 442 221 431 221Z";var jE=(r,t,e,n,[i,s,o],a)=>{let l=n/o;r.save(),r.translate(t,e),r.scale(l,l),r.translate(-i,-s);for(let[c,u]of a)r.fillStyle=c,r.fill(new Path2D(u),"evenodd");r.restore()},Gl=(r,t,e,n,i=JE)=>jE(r,t,e,n,[15,159,442],[[i,KE]]);var eh="#15191c";var QE="#ffc83d",hm={},Le=(r,t)=>hm[r]??(hm[r]=t());function ce(r,t,e=0,n=0,i=0,s){let o=new pe(r,t);return o.position.set(e,n,i),o.castShadow=o.receiveShadow=!0,s?.add(o),o}var ji=(r,t,e,n=40)=>new Us(r,t,e,n),Oi=(r,t,e,n=.05)=>new Qu(r,t,e,4,n),Qi=(r,t=72)=>new Zo(r.map(e=>new ot(...e)),t),wx=r=>()=>(r=r*16807%2147483647)/2147483647,fo=(r,t,e,n=1)=>{let i=document.createElement("canvas");i.width=r*n,i.height=t*n;let s=i.getContext("2d");s.scale(n,n),e(s,r,t);let o=new as(i);return o.colorSpace=In,o.anisotropy=8,o},tr=(r,t)=>`${r} ${t}px "Instrument Sans Variable", sans-serif`,Hr=()=>Le("escovado",()=>ze(12172994,{metalness:1,roughness:.3})),Tx=()=>Le("escuro",()=>ze(3422268,{metalness:.85,roughness:.36,clearcoat:.2,clearcoatRoughness:.4})),Ex=()=>Le("borracha",()=>ze(8751756,{roughness:.8})),pr={r:.46,h:3.5},dr=pr.r*.895,Ax=(r,t,e,n,i)=>{for(let s=0;t<n;s++){let o=3+s*7%5*2.4;s%2===0&&r.fillRect(t,e,o,i),t+=o}},fm={};function nh(r,t,e="#ffffff"){return fm[r]??(fm[r]=fo(720,1600,(n,i,s)=>{n.translate(i,0),n.rotate(Math.PI/2),n.beginPath(),n.roundRect(3,3,s-6,i-6,30),n.clip(),n.fillStyle="#fbf8f1",n.fillRect(0,0,s,i),n.fillStyle=t,n.fillRect(0,0,s,420),n.fillStyle=e;let o=300;n.font=tr(700,o);let a=n.measureText(r).width;a>s-130&&(o=Math.floor(o*(s-130)/a),n.font=tr(700,o)),n.fillText(r,60,218+o*.34),Gl(n,60,470,372),n.fillStyle=eh,n.font=tr(700,37),n.fillText("Laborat\xF3rio veterin\xE1rio",60,614),n.fillText("Tr\xEAs Lagoas, MS",60,658),n.font=tr(700,36),n.strokeStyle="rgba(21,25,28,.7)",n.lineWidth=3.5,["Paciente","Esp\xE9cie","Coleta"].forEach((l,c)=>{let u=508+c*66;n.fillText(l,520,u),n.beginPath(),n.moveTo(680,u+6),n.lineTo(1010,u+6),n.stroke()}),Ax(n,1080,468,1525,150),n.strokeStyle="rgba(21,25,28,.18)",n.lineWidth=2,n.strokeRect(28,446,s-56,i-474)},$t.leve?.6:1))}function tA(){let r=Ol({alphaTest:.5}),t={mapB:{value:null},troca:{value:0}};return va(r,"rotulo",e=>{Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mapB; uniform float troca;`).replace("#include <map_fragment>","vec4 ea=texture2D(map,vMapUv), eb=texture2D(mapB,vMapUv); diffuseColor*=mix(ea,eb,smoothstep(0.,.12,troca*1.12-(1.-vMapUv.y)));")}),Object.assign(r,{u:t,estampa(e){this.map=t.mapB.value=e,t.troca.value=0},proxima(e){t.troca.value>.5&&(this.map=t.mapB.value),t.mapB.value=e,t.troca.value=0}})}function Cx(r,t){let e=[[1.02,-.37],[1.16,-.37],[1.19,-.362],[1.2,-.345],[1.2,-.275],[1.19,-.258],[1.165,-.25],[1.13,-.245],[1.122,-.23,1],[1.12,-.2,1],[1.116,0,1],[1.112,.2,1],[1.108,.31,1],[1.108,.335,.6],[1.112,.35],[1.14,.356],[1.148,.368],[1.146,.455],[1.13,.49],[1.1,.51],[1.06,.516],[.68,.516],[.63,.512],[.595,.495],[.58,.465],[.57,.3],[.565,.16]],n=48,i=n*($t.leve?5:8),s=[],o=[];for(let[l,c,u=0]of e)for(let d=0;d<i;d++){let f=d/i*Math.PI*2,h=.5+.5*Math.cos(f*n),g=r*(l+u*.045*Math.min(1,h*1.7));s.push(Math.cos(f)*g,t+c,Math.sin(f)*g)}for(let l=0;l<e.length-1;l++)for(let c=0;c<i;c++){let u=l*i+c,d=l*i+(c+1)%i;o.push(u,u+i,d,d,u+i,d+i)}let a=new Ge;return a.setAttribute("position",new Me(s,3)),a.setAttribute("uv",new Me(s.flatMap((l,c)=>c%3===0?[l*3+s[c+1],s[c+1]*2]:[]),2)),a.setIndex(o),a.computeVertexNormals(),a}var Rx=(r,t)=>Qi([[0,t-.5],[r*.7,t-.5],[r*.86,t-.47],[r*.885,t-.42],[r*.885,t+.1],[r*.56,t+.12],[r*.55,t+.36],[r*.5,t+.385],[r*.42,t+.36],[r*.3,t+.27],[0,t+.24]],48);function eA(){let r=$t.leve?40:64,t=[],e=[],n=[],i=[],s=(l,c,u,d,f)=>{for(let h=0;h<=r;h++){let g=h/r*Math.PI*2;t.push(Math.cos(g)*l,c,Math.sin(g)*l),e.push(Math.cos(g)*u,d,Math.sin(g)*u),n.push(f)}},o=(l,c)=>{for(let u=l;u<c;u++)for(let d=0;d<r;d++){let f=u*(r+1)+d,h=f+r+1;i.push(f,h,f+1,f+1,h,h+1)}};for(let l=0;l<=14;l++){let c=l/14*Math.PI/2;s(Math.sin(c)*dr,dr-Math.cos(c)*dr,Math.sin(c),-Math.cos(c),0)}for(let l=0;l<=24;l++)s(dr,l/24,1,0,1);for(let l=0;l<=18;l++)s(dr*(1-(l/18)**1.8),0,0,1,2);o(0,14),o(15,39),o(40,58);let a=new Ge;return a.setAttribute("position",new Me(t,3)),a.setAttribute("normal",new Me(e,3)),a.setAttribute("parte",new Me(n,1)),a.setIndex(i),a.boundingSphere=new ni(new D(0,pr.h/2,0),pr.h),a}var Px=(r,t,e=14)=>[...Array.from({length:e+1},(n,i)=>{let s=i/e*Math.PI/2;return[Math.sin(s)*r,r-Math.cos(s)*r]}),[r,t*.35],[r,t*.7],[r,t-.02],[r*.985,t],[r*.93,t],[r*.915,t-.02],[r*.915,t-.6]],bx=new ei,th=new D;function ih({refrata:r=!1}={}){let t=new de,{r:e,h:n}=pr,i=new de;i.position.y=-n*.56,t.add(i);let s=r&&!$t.leve,o=ce(Le("vidro",()=>Qi(Px(e,n),96)),Le("mv"+s,()=>s?em():ya({},.035,.5)),0,0,0,i);o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=3;let a=sx(),l=ce(Le("liquido",eA),a,0,e-dr,0,i);a.u.raio.value=dr,l.receiveShadow=!1;let c=lo(16777215),u=ce(Le("tampa",()=>Cx(e,n)),c,0,0,0,i);ce(Le("rolha",()=>Rx(e,n)),Ex(),0,0,0,i);let d=tA(),f=ce(Le("rotulo",()=>new Us(e*1.014,e*1.014,2,64,1,!0,-.95,1.9)),d,0,n*.545,0,i);f.castShadow=!1;let h=a.u.incl.value,g=new ot,_=new ot,p=!1;return Object.assign(t,{eixo:i,tampa:c,papel:d,etiquetaMalha:f,tampaMalha:u,liquido:a,nivel(m,y,v,x,E,w){let S=e-dr;a.u.alt.value.set(m-S,m+y-S,m+y+v-S),a.u.ca.value.copy(x),a.u.cb.value.copy(E),a.u.cc.value.copy(w)},assentar(m){l.getWorldQuaternion(bx).invert(),th.set(0,1,0).applyQuaternion(bx);let y=Math.max(.3,Math.abs(th.y));if(_.set(-th.x/y,-th.z/y),!p||!m){h.copy(_),g.set(0,0),p=!0;return}for(let v of["x","y"])g[v]+=(-95*(h[v]-_[v])-7.5*g[v])*m,h[v]+=g[v]*m,h[v]=Math.min(3.2,Math.max(-3.2,h[v]))}})}var nA=()=>Le("esfregaco",()=>fo(420,900,(r,t,e)=>{let n=wx(23),i=r.createLinearGradient(0,e*.94,0,e*.08);i.addColorStop(0,"rgba(146,62,128,.78)"),i.addColorStop(.45,"rgba(176,86,150,.55)"),i.addColorStop(.85,"rgba(196,120,172,.22)"),i.addColorStop(1,"rgba(200,130,180,0)"),r.beginPath(),r.moveTo(74,e-60),r.bezierCurveTo(40,e*.6,60,e*.28,120,130),r.bezierCurveTo(180,40,260,60,306,140),r.bezierCurveTo(364,e*.3,380,e*.62,344,e-56),r.bezierCurveTo(260,e-30,150,e-34,74,e-60),r.fillStyle=i,r.fill(),r.save(),r.clip();for(let s=0;s<2600;s++){let o=e*(.06+.9*n()**.8),a=.1+n()*.35;r.fillStyle=n()<.12?`rgba(72,28,110,${a+.2})`:`rgba(150,50,100,${a*.6})`,r.beginPath(),r.arc(n()*t,o,.8+n()*2.1,0,7),r.fill()}r.restore()}));function rh(r,{refrata:t=!1}={}){let e=new de,n=t&&!$t.leve,i=ce(Le("laminaG",()=>Oi(.42,1.36,.024,.008)),Le("ml"+n,()=>n?em():ya({},.12,.4)),0,.69,0,e);i.castShadow=!1,i.renderOrder=3,ce(Le("fosco",()=>Oi(.4215,.33,.0252,.008)),Le("foscoM",()=>Ol({color:15627046})),0,1.206,0,e);let s=new pe(new rn(.39,.165),Ol({map:fo(512,216,a=>{a.fillStyle="#fbf8f1",a.beginPath(),a.roundRect(4,4,504,208,18),a.fill(),a.fillStyle=eh,a.font=tr(700,88),a.textBaseline="middle",a.fillText(r,30,72,452),Ax(a,32,132,480,52)}),alphaTest:.5}));s.position.set(0,1.2,.0131),e.add(s);let o=new pe(new rn(.38,.92),ze(16777215,{map:nA(),transparent:!0,roughness:.55,depthWrite:!1}));return o.position.set(0,.52,.0135),o.renderOrder=4,e.add(o),e}function Ix(r=8){let t=new de,e=new de;t.add(e);let n=ce(Qi([[0,.34],[.2,.34],[.3,.31],[.34,.24],[.4,.2],[.75,.16],[.82,.12],[1.62,-.18],[1.74,-.2],[1.8,-.24],[1.82,-.32],[1.82,-.62],[1.78,-.7],[1.66,-.74],[0,-.74]].reverse(),128),Tx(),0,0,0,e);ce(new Fs(1.79,.022,14,128).rotateX(Math.PI/2),Hr(),0,-.25,0,e),ce(ji(.15,.17,.2,6),Hr(),0,.42,0,e),ce(new Fs(.25,.02,12,48).rotateX(Math.PI/2),Hr(),0,.335,0,e);let i=.27,{r:s,h:o}=pr,a=new nn,l=new D,c=(d,f)=>ji(dr,dr,(f-d)*o,28).translate(0,(d+f)/2*o,0),u=[[new Fs(s*1.3,s*.16,12,40).rotateX(Math.PI/2).translate(0,o*.62,0),Hr()],[Le("vidro",()=>Qi(Px(s,o),96)),ya({},.05,.4)],[c(.3,.6),ze(5900824,{roughness:.2})],[c(.6,.625),ze(15786699,{roughness:.5})],[c(.625,.86),ze(14721070,{roughness:.12,emissive:9064960,emissiveIntensity:.35})],[Le("tampa",()=>Cx(s,o)),lo(13115438)],[Le("rolha",()=>Rx(s,o)),Ex()]];for(let[d,f]of u){let h=new Ar(d,f,r);h.castShadow=h.receiveShadow=!f.transparent,f.transparent&&(h.renderOrder=3);for(let g=0;g<r;g++){let _=g/r*Math.PI*2;l.set(-Math.cos(_)*.52,1,-Math.sin(_)*.52).normalize(),a.quaternion.setFromUnitVectors(a.up,l),a.position.set(Math.cos(_)*1.5,-.62,Math.sin(_)*1.5),a.scale.setScalar(i),a.updateMatrix(),h.setMatrixAt(g,a.matrix)}e.add(h)}return n.castShadow=!1,Object.assign(t,{gira:e})}function Lx(){let r=new de,t=ze(15985887,{roughness:.34,clearcoat:.45,clearcoatRoughness:.25}),e=Tx(),n=Hr(),i=lo(15627046),s=new Ns;s.moveTo(-.55,-1.7),s.lineTo(-1.25,-1.7),s.bezierCurveTo(-1.62,-1.2,-1.7,.2,-1.35,1.15),s.bezierCurveTo(-1.2,1.55,-.8,1.8,-.3,1.85),s.lineTo(.35,1.85),s.quadraticCurveTo(.5,1.85,.5,1.7),s.lineTo(.5,1.5),s.quadraticCurveTo(.5,1.36,.35,1.36),s.lineTo(-.35,1.36),s.bezierCurveTo(-.8,1.3,-1,1,-1.1,.4),s.bezierCurveTo(-1.2,-.3,-1.12,-1.1,-.55,-1.45),s.closePath(),ce(new Qa(s,{depth:.4,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:5,curveSegments:28}).translate(0,0,-.2).rotateY(-Math.PI/2),t,0,0,0,r),ce(Oi(1.6,.3,2.2,.12),t,0,-1.8,-.25,r),ce(Oi(1.62,.07,2.22,.03),e,0,-1.97,-.25,r),ce(Qi([[0,-1.66],[.4,-1.66],[.4,-1.52],[.33,-1.4],[.27,-1.38],[.25,-1.4],[0,-1.4]],48),e,0,0,0,r);let o=ze(16774095,{roughness:.3,emissive:16767370,emissiveIntensity:0}),a=new gi({color:16765527,transparent:!0,opacity:0,depthWrite:!1,side:Tn,toneMapped:!1});ce(ji(.245,.245,.03),o,0,-1.385,0,r).castShadow=!1;let l=ce(new Us(.17,.24,.8,40,1,!0),a,0,-.97,0,r);l.castShadow=l.receiveShadow=!1,l.renderOrder=2,ce(Qi([[0,-.6],[.2,-.6],[.26,-.5],[.26,-.3],[.32,-.26],[.32,-.12],[0,-.12]],48),e,0,0,0,r),ce(Oi(1.9,.11,1.5,.04),e,0,-.087,-.05,r),ce(Oi(.46,.34,.5,.05),e,0,-.3,-.95,r);for(let f of[-.72,.42]){let h=ce(Oi(.07,.022,.62,.01),n,f,.012,-.24,r);h.rotation.y=f<0?.22:-.22,ce(ji(.055,.055,.07,24),n,f,0,-.52,r)}for(let f of[-1,1])ce(ji(.25,.25,.16,48).rotateZ(Math.PI/2),e,f*.36,-.98,-1.28,r),ce(ji(.14,.14,.12,36).rotateZ(Math.PI/2),n,f*.49,-.98,-1.28,r);ce(Qi([[0,1.86],[.34,1.86],[.37,1.92],[.37,2.02],[.3,2.12],[0,2.14]],48),t,0,0,0,r);for(let f of[-1,1]){let h=new de;h.position.set(f*.17,1.98,0),h.rotation.x=.8,r.add(h),ce(ji(.12,.13,.5),t,0,.25,0,h),ce(ji(.145,.135,.24),e,0,.6,0,h),ce(ji(.09,.09,.012),ze(1912630,{roughness:.05,clearcoat:1}),0,.722,0,h)}let c=new de,u=new de,d=.42;return c.rotation.x=d,c.add(u),r.add(c),ce(Qi([[0,-.14],[.24,-.14],[.36,-.04],[.38,.06],[.34,.16],[0,.2]],56),n,0,0,0,u),[[i,0],[lo(16762941),.16],[lo(749173),.3]].forEach(([f,h],g)=>{let _=new de,p=new de;_.rotation.y=g/3*Math.PI*2,p.rotation.x=-d,_.add(p),u.add(_),ce(Qi([[0,-.99+h],[.055,-.99+h],[.07,-.97+h],[.13,-.74+h],[.165,-.68+h],[.165,-.2],[.19,-.18],[.19,-.08],[0,-.08]],40),n,0,0,0,p),ce(ji(.169,.169,.07),f,0,-.52+h*.5,0,p)}),Object.assign(r,{ajustar(f,h,g){u.rotation.y=(f-1)*(Math.PI*2)/3,c.position.y=1.34-h*.27,o.emissiveIntensity=g*2.2,a.opacity=g*.42}})}var Dx=()=>ce(Le("pote",()=>Qi([[0,0],[.66,0],[.69,.015],[.7,.05],[.7,.4],[.69,.435],[.66,.45],[.54,.45],[.515,.435],[.51,.4],[.51,.08],[0,.08]],72)),Le("matPote",()=>ze(14277852,{metalness:.9,roughness:.34}))),Ux=10227746,Nx=15579986,ba=(r=26,t=40)=>{let e=[],i=s=>{let o=(s/.3)**2;return .15*Math.sqrt(Math.max(0,1-o))*(.2+2*o-1.12*o*o)};for(let s=0;s<=r;s++){let o=.3*Math.sin(s/r*Math.PI/2);e.push(new ot(o,-i(o)))}for(let s=r-1;s>=0;s--){let o=.3*Math.sin(s/r*Math.PI/2);e.push(new ot(o,i(o)))}return new Zo(e,t)},Wl=()=>Fl(9833498,{escala:7,relevo:.2,borda:16745576,fb:.7,dentro:.3,roughness:.38,clearcoat:0}),Ox=()=>{let r=new Zc(.1,6),t=r.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),s=t.getZ(e),o=1+.24*Math.sin(n*34+1)*Math.cos(i*29)+.13*Math.sin(s*52+n*20)+.07*Math.sin(i*80);t.setXYZ(e,n*o*1.25,i*o*.95,s*o*.55)}return r.computeVertexNormals(),r},Fx=()=>Fl(11897542,{escala:26,relevo:.4,borda:16769776,fb:.5,dentro:.22});function iA(r,t,e,n,i=.05){let s=new ls(r,$t.leve?56:96,$t.leve?40:68),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)/r,c=o.getY(a)/r,u=o.getZ(a)/r,d=1+i*(Math.sin(l*3.1+c*2.3+1)+.6*Math.sin(c*5.7-u*4.1+2)+.35*Math.sin(l*11+u*9.3)*Math.cos(c*10.1))+i*.22*Math.sin(l*23)*Math.sin(c*21+1)*Math.sin(u*22);o.setXYZ(a,l*r*d*t,c*r*d*e,u*r*d*n)}return s.computeVertexNormals(),s}var rA=()=>Le("cromatina",()=>Fl(4857204,{escala:10,relevo:.5,borda:13081599,fb:.42,dentro:.3,roughness:.5})),sA=(r,t)=>Fl(r,{escala:6,relevo:.26,borda:t,fb:.75,dentro:.18,transparent:!0,opacity:.62,roughness:.3});function ho(r,t,e,n){let i=new Ar(t,e,n.length),s=new nn;return i.frustumCulled=!1,n.forEach(([o,a,l,c,u=0,d=1],f)=>{s.position.set(o,a,l),s.rotation.set(0,0,u),s.scale.set(c*d,c,c),s.updateMatrix(),i.setMatrixAt(f,s.matrix)}),r.add(i),i}function zx(r){let t=new de,e=wx(r.length*97),n=(a,l,c,u,d,f=0)=>{let h=ce(ax(a),rA(),l,c,u,t);return h.scale.setScalar(d),h.rotation.z=f,h},i=(a,l,c,u,d,f,h)=>{let g=ce(iA(a,l,c,u,h),sA(d,f),0,0,0,t);return g.castShadow=!1,g.renderOrder=6,g},s=(a,l,c,u,d=1)=>Array.from({length:a},()=>{let f=e()*6.283,h=e()*2-1,g=Math.cbrt(.25+e()*.75)*l,_=Math.sqrt(1-h*h);return[Math.cos(f)*_*g,h*g,Math.sin(f)*_*g*d,c+e()*(u-c)]}),o=()=>Le("grao",()=>new ls(1,12,9));if(r==="neutrofilo")i(.54,1.02,.98,.96,15182276,16769262,.026),n("nucleoN",0,0,0,.98),ho(t,o(),Le("gran",()=>ze(12614306,{roughness:.4})),s($t.leve?110:220,.47,.006,.013));else if(r==="monocito"){i(.74,1.05,.95,.9,11118294,15131903,.04),n("nucleoM",-.08,.06,0,1),ho(t,o(),Le("vac",()=>ze(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(34,.62,.014,.036,.85));let a=new de;a.position.set(.33,-.27,.4),t.add(a);let l=[],c=30;for(let u=0;u<c;u++){let d=1-u/(c-1)*2,f=Math.sqrt(1-d*d),h=u*2.399,g=.092+e()*.018;l.push([Math.cos(h)*f*g,d*g,Math.sin(h)*f*g,.026+e()*.012])}ho(a,o(),Le("morula",()=>ze(2757720,{roughness:.42,clearcoat:.3})),l),t.alvo=a}else{i(.88,1.12,.94,.78,12035546,15524607,.075),n("rim",-.42,.24,.02,3.3,.7),ho(t,o(),Le("vac",()=>ze(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(40,.72,.02,.06,.7));let a=[];for(let l=0;l<26;l++){let c=l*2.399,u=.1+.105*Math.sqrt(l);a.push([.2+Math.cos(c)*u,-.12+Math.sin(c)*u*.85,.44-u*.42+e()*.05,.055+e()*.012,c*1.7])}ho(t,o(),Le("amast",()=>ze(14467306,{roughness:.35,clearcoat:.3})),a.map(l=>[...l,1.45])),ho(t,o(),Le("amastN",()=>ze(4528752)),a.map(([l,c,u,d,f])=>[l-Math.cos(f)*d*.45,c-Math.sin(f)*d*.45,u+d*.72,d*.46,f])),ho(t,o(),Le("amastK",()=>ze(2427717)),a.map(([l,c,u,d,f])=>[l+Math.cos(f)*d*.6,c+Math.sin(f)*d*.6,u+d*.72,d*.15,f+1.4,2.4]))}return t}function Bx(){let r=new de,t=ce(Qi([[1.2,-.12],[1.36,-.12],[1.4,-.09],[1.4,.06],[1.375,.115],[1.33,.135],[1.29,.125],[1.265,.09],[1.258,.03],[1.258,-.02]],128),lo(749173,{roughness:.28,clearcoat:.5}),0,0,0,r);t.rotation.x=Math.PI/2;let e=fo(1024,1024,c=>{c.fillStyle="#fbf8f1",c.fillRect(0,0,1024,1024),c.translate(512,512);let u=(d,f)=>{c.beginPath(),c.arc(0,0,470,d/12*6.2832-1.5708,f/12*6.2832-1.5708),c.arc(0,0,432,f/12*6.2832-1.5708,d/12*6.2832-1.5708,!0),c.fill()};c.fillStyle=QE,u(8,11),u(1,5),c.fillStyle=eh;for(let d=0;d<60;d++){c.save(),c.rotate(d/60*6.2832);let f=d%5===0;c.fillRect(f?-5:-1.8,-424,f?10:3.6,f?34:18),c.restore()}c.textAlign="center",c.textBaseline="middle",c.font=tr(700,84);for(let d=1;d<=12;d++){let f=d/12*6.2832;c.fillText(d,Math.sin(f)*336,6-Math.cos(f)*336)}Gl(c,-84,118,168)}),n=ce(new $c(1.262,96),Ol({map:e}),0,0,0,r);n.castShadow=!1;let i=(c,u,d,f)=>{let h=new de;return ce(Oi(u,c,.016,.007),ze(f,{roughness:.35}),0,c/2-.12,d,h),r.add(h),h},s=i(.74,.07,.05,1382684),o=i(1.08,.045,.075,1382684),a=i(1.14,.014,.098,14034492);ce(ji(.05,.05,.11),Hr(),0,0,.055,r).rotation.x=Math.PI/2;let l=ce(new ls(3.4,64,24,0,Math.PI*2,0,.379),ya({},0,.25),0,0,-3.045,r);return l.rotation.x=Math.PI/2,l.castShadow=l.receiveShadow=!1,l.renderOrder=4,Object.assign(r,{ponteiros:{hora:s,minuto:o,seg:a}})}function kx(){let r=new de,t=2.7,e=1.75,n=.16,i=(y,v,x)=>{let E=new Ns,w=y/2,S=v/2;return E.moveTo(-w+x,-S),E.lineTo(w-x,-S),E.absarc(w-x,-S+x,x,-Math.PI/2,0),E.lineTo(w,S-x),E.absarc(w-x,S-x,x,0,Math.PI/2),E.lineTo(-w+x,S),E.absarc(-w+x,S-x,x,Math.PI/2,Math.PI),E.lineTo(-w,-S+x),E.absarc(-w+x,-S+x,x,Math.PI,Math.PI*1.5),E},s=(y,v)=>(x,E,w)=>{let S=E/t;x.fillStyle=y,x.fillRect(0,0,E,w),x.strokeStyle=x.fillStyle=v,x.lineWidth=.022*S,x.beginPath(),x.roundRect(.085*S,.085*S,E-.17*S,w-.17*S,.1*S),x.stroke(),x.textAlign="center",x.font=tr(600,.128*S),x.fillText("Rua Capit\xE3o Bernardo Ant\xF4nio Leite",E/2,.36*S),x.font=tr(700,1.12*S),x.fillText("436",E/2,1.33*S),x.font=tr(500,.105*S),x.fillText("Jardim Primaveril",E/2,1.555*S)},o=1620,a=1050,l=new Hi({map:fo(o,a,s("#07525a","#f4eee1")),bumpMap:fo(o,a,s("#000","#fff")),bumpScale:.9,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5}),c=new Qa(i(t,e,n),{depth:.03,bevelThickness:.018,bevelSize:.018,bevelSegments:5,curveSegments:20});ce(c,ze(479834,{roughness:.3,clearcoat:1,clearcoatRoughness:.08}),0,0,-.052,r);let u=new Jc(i(t-.01,e-.01,n),20),d=new rn(t-.01,e-.01,72,46),f=d.attributes.position,h=d.attributes.normal,g=new D;u.dispose();for(let y=0;y<f.count;y++){let v=f.getX(y),x=f.getY(y),E=Math.abs(v)-(t/2-.005-n),w=Math.abs(x)-(e/2-.005-n);if(E>0&&w>0){let b=Math.max(E,w)/Math.hypot(E,w);v=Math.sign(v)*(Math.abs(v)-E+E*b),x=Math.sign(x)*(Math.abs(x)-w+w*b)}let S=2*v/t,C=2*x/e;f.setXYZ(y,v,x,5e-4+.028*(1-S*S)*(1-C*C)),g.set(.2*S*S*S+.05*S,.24*C*C*C+.05*C,1).normalize(),h.setXYZ(y,g.x,g.y,g.z)}for(let y=0;y<f.count;y++)d.attributes.uv.setXY(y,f.getX(y)/(t-.01)+.5,f.getY(y)/(e-.01)+.5);ce(d,l,0,0,0,r);let _=new Zo([[.05,0],[.05,.008],[.041,.021],[.023,.029],[0,.031]].map(y=>new ot(...y)),40).rotateX(Math.PI/2),p=Oi(.066,.011,.012,.002),m=ze(1315086,{roughness:.7});return[[-1,1,.5],[1,1,-.7],[-1,-1,1.2],[1,-1,.1]].forEach(([y,v,x])=>{let E=new de;E.position.set(y*(t/2-.19),v*(e/2-.19),.004),E.rotation.z=x,r.add(E),ce(_,Hr(),0,0,0,E),ce(p,m,0,0,.0262,E)}),r}function Sx(r,t,e,n,i){r.fillStyle=i;for(let[s,o,a,l]of[[0,.32,.62,.5],[-.72,-.2,.24,.32],[-.27,-.62,.25,.35],[.27,-.62,.25,.35],[.72,-.2,.24,.32]])r.beginPath(),r.ellipse(t+s*n,e+o*n,a*n,l*n,s*.4,0,7),r.fill()}function Vx({nome:r,funcao:t,cor:e,corTexto:n="#ffffff"}){let i=c=>new Hi({roughness:.38,clearcoat:.7,clearcoatRoughness:.12,map:fo(640,880,(u,d,f)=>{if(u.textAlign="center",u.fillStyle=c?e:"#fbf8f1",u.fillRect(0,0,d,f),c){Sx(u,d/2,f/2,170,n),Gl(u,130,f-190,d-260,n);return}u.fillStyle=e,u.fillRect(0,0,d,235),Gl(u,85,90,d-170,n),u.fillStyle=e,u.beginPath(),u.arc(d/2,425,135,0,7),u.fill(),Sx(u,d/2,432,78,n),u.fillStyle=eh;let h=r?r.split(" "):["Nome","a confirmar"],g=Math.ceil(h.length/2),_=r?[h.slice(0,g).join(" "),h.slice(g).join(" ")]:h;u.font=tr(700,72),u.fillText(_[0],d/2,655),u.fillText(_[1],d/2,727),u.font=tr(500,42),u.fillText(t||"Fun\xE7\xE3o a confirmar",d/2,800)})}),s=new de,o=new de;s.add(o),ce(Le("cartao",()=>Oi(1.2,1.64,.034,.015)),Le("pvc",()=>ze(16052714,{roughness:.3,clearcoat:.6})),0,-.98,0,o);for(let c of[1,-1]){let u=new pe(Le("facec",()=>new rn(1.14,1.568)),i(c<0));u.position.set(0,-.98,c*.0182),u.rotation.y=c<0?Math.PI:0,u.receiveShadow=!0,o.add(u)}ce(Le("presilha",()=>Mx([Oi(.17,.2,.05,.015),new Us(.035,.035,.075,20).rotateX(Math.PI/2).translate(0,-.03,0).toNonIndexed()].map(c=>c.index?c.toNonIndexed():c))),Hr(),0,-.1,0,o),ce(Le("argola",()=>new Fs(.075,.014,14,40)),Hr(),0,.06,0,s);let a=rx().clone();a.repeat.set(4,220),a.needsUpdate=!0;let l=ze(e,{roughness:.75,normalMap:a,normalScale:new ot(.5,.5),sheen:.3});for(let c of[1,-1]){let u=ce(Oi(.12,7,.014,.005),l,c*.24,3.55,-.01*c,s);u.rotation.z=-c*.066}return Object.assign(s,{placa:o})}var oh=new rn(2,2),dm=new qo(-1,1,1,-1,0,1),ah="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }",Hx="vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }",Xl=r=>{let t=parseInt(r.slice(1),16);return new D((t>>16)/255,(t>>8&255)/255,(t&255)/255)};function Gx(r){let t={tam:{value:new ot(1,1)},foco:{value:new ot},forca:{value:1},chao:{value:1},fundo:{value:Xl(r.fundo)},c1:{value:Xl(r.cor)},c3:{value:Xl(r.claro)}},e=new pe(oh,new mn({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:ah,fragmentShader:`uniform vec2 tam,foco; uniform float forca,chao; uniform vec3 fundo,c1,c3; varying vec2 u; ${Hx}
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), f=p-foco*vec2(e,1.); vec3 creme=mix(vec3(.992,.973,.945),fundo,.25), q=creme;
      q*=1.-.055*smoothstep(.1,1.3,p.y)-.04*smoothstep(.2,1.5,abs(p.x)/max(e,.6));
      q=mix(q,c3,(.24*exp(-dot(f,f)*1.1)+.05*exp(-dot(f,f)*.3))*forca); q=mix(q,vec3(1.,.995,.985),.42*exp(-dot(f-vec2(-.1,.16),f-vec2(-.1,.16))*2.6)*forca);
      float y=p.y+.62; q*=1.-.06*chao*exp(-y*y/.03); q=mix(q,creme*1.012,.55*chao*smoothstep(.0,-.42,y)); q=mix(q,mix(q,c1,.1),chao*forca*exp(-pow((p.y+.86)/.16,2.)-pow(f.x/.7,2.)));
      float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(lin(min(q,1.))+g*.006,1.);
      #include <colorspace_fragment>
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e.raycast=()=>{},Object.assign(e,{u:t})}function Wx(){let r={tam:{value:new ot(1,1)},c:{value:new ot},r:{value:0},w:{value:0}},t=new Hn,e=(n,i)=>{let s=new pe(oh,new mn({uniforms:r,vertexShader:ah,depthTest:!1,depthWrite:!1,transparent:!0,colorWrite:n,stencilWrite:!n,stencilRef:1,stencilFunc:Rc,stencilZPass:H0,fragmentShader:"uniform vec2 tam,c; uniform float r,w; varying vec2 u; void main(){ vec2 p=u*tam-c; float d=length(p); "+i+" }"}));s.renderOrder=n?0:1,t.add(s)};return e(!0,"float a=smoothstep(r+w,r+w-1.5,d), s=.34*exp(-pow((d-r-w*1.1)/(w*1.1),2.)); float k=clamp((d-r)/max(w,.001),0.,1.), an=atan(p.y,p.x); float usin=.5+.5*sin(an*220.); vec3 q=mix(vec3(.03,.034,.038),vec3(.2,.215,.225),sin(k*3.1416)); float br=pow(max(cos(an-2.3),0.),6.)+.6*pow(max(cos(an+.7),0.),10.)+.3*pow(max(cos(an-.6),0.),14.); q+=vec3(.95,.97,1.)*br*(exp(-pow((k-.78)/.07,2.))+.55*exp(-pow((k-.34)/.12,2.))*(.7+.3*usin)); q*=1.-.75*exp(-pow((k-.56)/.035,2.)); gl_FragColor=vec4(mix(vec3(.05,.03,.04),q,a),max(a,s*smoothstep(r+w*3.2,r+w,d)));"),e(!1,"if(d>r) discard; gl_FragColor=vec4(1.);"),{u:r,desenhar:()=>{$t.R.clearStencil(),$t.R.render(t,dm),$t.R.clearDepth()}}}function Xx(){let r={tam:{value:new ot(1,1)},foco:{value:new ot(.4,0)},f:{value:0}},t=new pe(oh,new mn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:ah,fragmentShader:`uniform vec2 tam,foco; uniform float f; varying vec2 u; ${Hx}${Yu}
    float disco(vec2 p,float e,float s){ vec2 i=floor(p*e),q=fract(p*e)-.5; float h=hz(vec3(i,s)); vec2 o=vec2(hz(vec3(i,s+3.)),hz(vec3(i,s+7.)))-.5; float R=.12+.2*h; return smoothstep(R,R*.72,length(q-o*.5))*step(.62,h)*(.35+.65*h); }
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), g=p-foco*vec2(e,1.); vec2 w=mat2(.92,.39,-.39,.92)*p;
      float n=fbz(vec3(w.x*.55-f*1.1,w.y*2.1,f*.5)), n2=fbz(vec3(w.x*1.1-f*1.9,w.y*3.6+4.,2.)); float luz=exp(-dot(g,g)*.55);
      vec3 v=mix(vec3(.13,.012,.024),vec3(.43,.035,.06),luz*.9+.35*(n-.4)); v+=vec3(.42,.07,.06)*pow(max(n2-.42,0.)*2.2,2.)*(.35+luz); v+=vec3(.5,.13,.1)*(disco(w+vec2(-f*.6,0.),1.5,1.)+.6*disco(w*1.7+vec2(-f*.9,3.),1.7,5.))*.16; v*=1.-.45*smoothstep(.6,2.,length(p/vec2(max(e,.8),1.)));
      gl_FragColor=vec4(lin(clamp(v,0.,1.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));return t.frustumCulled=!1,t.renderOrder=-10,t.raycast=()=>{},Object.assign(t,{u:r})}function qx(){let r=new $o(1,1),t=new ti(1,1,{type:Rr,samples:2,depthTexture:r,generateMipmaps:!0,minFilter:Vi}),e=30,n={cor:{value:t.texture},prof:{value:r},px:{value:new ot},np:{value:new ot},foco:{value:12},raio:{value:14}},i=new Hn;return i.add(new pe(oh,new mn({uniforms:n,vertexShader:ah,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:tu,fragmentShader:`uniform sampler2D cor,prof; uniform vec2 px,np; uniform float foco,raio; varying vec2 u;
    float circ(vec2 q,out float z){ float d=texture2D(prof,q).x; if(d>.99999){ z=1e3; return 0.; } z=np.x*np.y/(np.y-d*(np.y-np.x)); return clamp((abs(z-foco)-.7)/z*3.4,0.,1.)*raio; }
    void main(){ float z0; float c0=circ(u,z0); vec3 s=texture2D(cor,u).rgb; float w=1., nivel=log2(max(1.,raio*.26));
      for(int i=1;i<${e};i++){ float a=float(i)*2.39996, r=sqrt(float(i)/${e}.)*raio; vec2 q=u+vec2(cos(a),sin(a))*r*px; float z; float k=circ(q,z); if(z>z0) k=min(k,c0*2.); float p=smoothstep(r-1.5,r+1.5,k); if(k<.01&&c0<.01) p=0.; vec3 m=textureLod(cor,q,nivel).rgb; p*=1.+.8*max(max(m.r,m.g),m.b); s+=m*p; w+=p; }
      gl_FragColor=vec4(s/w,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}))),{u:n,desenhar(s,o,a,l,c){let u=$t.R,d=Math.min(u.getPixelRatio(),1),f=Math.round(a*d),h=Math.round(l*d);(t.width!==f||t.height!==h)&&t.setSize(f,h),n.px.value.set(1/f,1/h),n.np.value.set(o.near,o.far),n.raio.value=11*d*c*Math.min(1,l/820+.2),u.setRenderTarget(t),u.clear(),u.render(s,o),u.setRenderTarget(null),u.render(i,dm)},aquecer:(s,o)=>Promise.all([Zi(s,o,{refletida:!0,direta:!1}),Zi(i,dm)]),soltar(){t.width>1&&(t.dispose(),t.setSize(1,1))}}}function Yx(r,t,e){let n=new ti(256,256,{samples:4}),i=new Hn,s=new cn(30,1,.1,10),o=[];i.environment=$t.env,s.position.z=1.75;let a=new Wi(16777215,2.4),l=new Wi(16763320,3),c=new pe(t,e);return a.position.set(-1,2,2),l.position.set(2,1,-2),i.add(a,l,c),[[1.1,.2,.3],[.7,0,-.6],[1.35,.3,0]].forEach((u,d)=>{c.rotation.set(...u),$t.R.setRenderTarget(n),$t.R.setClearColor(0,0),$t.R.clear(),$t.R.render(i,s);let f=new Uint8Array(256*256*4);$t.R.readRenderTargetPixels(n,0,0,256,256,f),$t.R.setRenderTarget(null);let h=document.createElement("canvas");h.width=h.height=256;let g=new ImageData(new Uint8ClampedArray(f),256,256);for(let y=0;y<g.data.length;y+=4){let v=g.data[y+3]/255||1;for(let x=0;x<3;x++)g.data[y+x]=255*Math.pow(Math.min(1,g.data[y+x]/255/v),1/2.2)}h.getContext("2d").putImageData(g,0,0);let _=h;for(let y of[96,40,20,40,80,160]){let v=document.createElement("canvas");v.width=v.height=y;let x=v.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(_,0,0,y,y),_=v}let p=new as(_);p.colorSpace=In;let m=new Hc(new Ya({map:p,depthTest:!1,depthWrite:!1,toneMapped:!1}));m.renderOrder=20+d,m.raycast=()=>{},r.add(m),o.push(m)}),n.dispose(),o}var oA=new Gt,aA=new Gt,lA=new Gt;function cA(r,t){let e=new de;if(r.lamina){let a=rh("Citologia",t);return a.scale.setScalar(2.7),a.position.y=-1.92,e.add(a),e}let n=ih(t),i=pr.h,[s,o]=r.liquido;return n.papel.estampa(nh(r.nome,r.cor,r.textoEtiqueta)),n.tampa.color.set(r.tampa??r.cor),n.nivel(s[0]*i,s[1]*i,s[2]*i,oA.set(o[0]),aA.set(o[1]),lA.set(o[2])),e.add(n),e.tubo=n,e}function $x(r,t,e){let n=jn.map(f=>{let h=new de,g=cA(f,{refrata:!0}),_=Dx().clone();return _.position.y=-2.1,h.add(g,_),h.userData.id="f-"+f.id,r.add(h),{g:h,am:g,sombra:t(.7),sobe:0}}),i=Fe("[data-tubo]"),s=new D,o=Mt("#fila h2"),a=f=>f.m&&f.h>=520,l=0,c=0,u=(f,h)=>{if(!a(h))return{x:-.78+f*.26,y:h.m?-.24:-.2,s:h.m?.5:Math.min(.66,.26*h.hw/1.5)};let g=2.65,_=2.3,p=36,m=28,y=h.h/(2*h.hh),v=c+12,x=h.h-12-v-2*p-m,E=Math.min(.56,.44*h.hw/1.4,x/(2*(g+_)*y)),w=x-2*(g+_)*E*y,S=f<4,C=v+w*.4+(S?0:(g+_)*E*y+p+m+w*.35);return{x:S?-.76+f*.46:-.53+(f-4)*.46,y:1-(C/y+g*E)/h.hh,s:E}},d=(f,h,g)=>{let _=a(g),p=f<4;return _&&p&&h>3?{lado:f<2?-1:1,perto:f<2?1:2,ordem:f===1||f===2?0:1}:_?{lado:0,ordem:p?Math.max(h,3-h)-Math.abs(f-h):5+(h>3?2-Math.abs(f-h):f-4)}:{lado:0,ordem:Math.max(h,6-h)-Math.abs(f-h)}};return function(h,g,_){let p=lt.vaga>.002||lt.fila>.002,m=jn.findIndex(v=>v.id===e.area),y=null;return p&&l++%12===0&&(c=o.offsetTop+o.offsetHeight),n.forEach((v,x)=>{if(v.g.visible=v.sombra.visible=p,i[x].style.visibility="",!p){v.g.position.y=-99;return}let E=u(x,h),w=E.y*h.hh,S=x===m?Te(lt.vaga*4-3,0,1):1,C=E.x*h.hw,b=w,M=1,I=0;if(x!==m&&Re.matches){if(lt.fila<.5){v.g.visible=v.sombra.visible=!1,v.g.position.y=-99,i[x].style.visibility="hidden";return}}else if(x!==m){let U=d(x,m,h);I=U.lado,M=1-(1-Te(lt.fila*1.8-U.ordem*.11,0,1))**3,I?C+=I*(1-M)*(h.hw*(1-I*u(U.perto,h).x)+E.s):b-=(1-M)*(w+h.hh+2.9*E.s)}v.sobe=li(v.sobe,x===m?1:g==="f-"+jn[x].id||i[x].matches(":hover, :focus-visible")?.55:0,9,h.dt),v.g.position.set(C,b,0),v.g.scale.setScalar(E.s),v.am.visible=x!==m,v.am.position.y=v.sobe*.5,v.am.rotation.y=-.2-E.x*.35+h.mx*.22+v.sobe*.2+I*(1-M)*1.6,v.g.children[1].scale.setScalar(Math.max(.001,S)),v.sombra.position.set(C,b-2.12*E.s,-.4),v.sombra.scale.set(2.5*E.s,.6*E.s,1),v.sombra.material.opacity=.7*S,x===m&&(y={x:C,y:w+v.sobe*.5*E.s,s:E.s,ry:v.am.rotation.y}),s.set(C,b-2.3*E.s,0).project(_),i[x].style.transform=`translate(${(s.x+1)/2*h.w}px,${(1-s.y)/2*h.h}px) translateX(-50%)`}),y}}function Zx(r,t,e){r.environment=$t.env,r.environmentIntensity=.42,r.fog=new kc(2819081,12,24),Ul(r,[.6,0,0],4.4,1.9,$t.leve?512:1024),ao(r,[.6,0,0],4.2);let n=Xx(),i=$t.leve?null:qx(),s=new de,o=new de;r.add(n,s),s.add(o);let a=(_,p,m,y,v)=>{let x=new Ar(_,p,m);return x.frustumCulled=!1,x.userData.id=v,x.boundingSphere=new ni(new D,99),s.add(x),{o:x,n:m,c:Array.from({length:m},()=>({x:(e()-.5)*15,y:(e()-.5)*9,z:e()*17,a:e()*6.3,b:e()*6.3,v:.4+e()*.6,s:y*(.84+e()*.34)}))}},l=a($t.leve?ba(12,28):ba(20,56),Wl(),$t.leve?60:104,1.55,"hemacia"),c=a(Ox(),Fx(),$t.leve?26:46,1.35,"plaqueta"),u=_=>_.traverse(p=>{p.material&&(p.material.stencilWrite=!0,p.material.stencilRef=1,p.material.stencilFunc=tu)});i||u(r);let d={},f=new nn,h={soco:0,muitas:1};function g(_,p){let m=!_.m||_.h<520,y=(m?.42:0)*_.hw,v=m?0:.02*_.hh;h.soco=Math.max(0,h.soco-_.dt*.9);let x=(m?2.05:1.55)+Math.sin(h.soco*Math.PI)*.22;h.muitas=li(h.muitas,t.campo==="erliquiose"?.25:1,3,_.dt);for(let[E,w]of[[l,1],[c,h.muitas]])E.c.forEach((S,C)=>{let b=(S.z+lt.zc*13+_.t*.045)%17-11,M=S.x-y,I=S.y-v,U=Math.hypot(M,I)||1,V=x+Math.max(0,b)*.12,{x:G,y:j}=S;U<V&&(G=y+M/U*(V+U*.25),j=v+I/U*(V+U*.25)),f.position.set(G,j,b),f.rotation.set(1.5+Math.sin(S.a)*.75+lt.zc*S.v*.8,Math.sin(S.b)*.6,S.b+lt.zc*S.v),f.scale.setScalar(S.s*Te((b+11)/2,0,1)*p*Te(w*E.n-C,0,1)),f.updateMatrix(),E.o.setMatrixAt(C,f.matrix)}),E.o.instanceMatrix.needsUpdate=!0;o.position.set(y,v,0),o.scale.setScalar((m?1.75:1.15)*p*(1+Math.sin(h.soco*Math.PI)*.03));for(let E in d){let w=d[E],S=E===t.campo;w.scale.setScalar(li(w.scale.x,S?1:.001,S?4:11,_.dt)),w.visible=w.scale.x>.02,w.rotation.set(-_.my*.16,_.mx*.22+(lt.zc-.5)*.7,0)}}return{campo:s,montar:[...Object.entries(Bl).map(([_,p])=>()=>{let m=zx(p.cel);m.userData.id="celula",m.scale.setScalar(_===t.campo?1:.001),i||u(m),o.add(m),d[_]=m})],socar(){h.soco=1},menos(){l.o.count=Math.floor(l.n*.6),c.o.count=Math.floor(c.n*.6),i&&(i.fraco=!0)},desenhar(_,p,m){let y=n.material.uniforms;y.tam.value.set(_.w,_.h),y.foco.value.set(_.m&&_.h>520?0:.4,0),y.f.value=lt.zc*1.6,g(_,1),i?i.desenhar(r,m,_.w,_.h,i.fraco?0:1):$t.R.render(r,m)},descansar(){i?.soltar()},aquecer:_=>i?i.aquecer(r,_):Zi(r,_)}}var lh=12,ch=pr.h,Gr=r=>r*r*(3-2*r),ln=(r,t,e)=>r+(t-r)*e,uA=r=>()=>(r=r*16807%2147483647)/2147483647,hA={hemacia:"Hem\xE1cia",plaqueta:"Plaqueta",saudavel:"Neutr\xF3filo",erliquiose:"Mon\xF3cito",leishmaniose:"Macr\xF3fago"};function fA(){let r=document.createElement("canvas");r.width=r.height=128;let t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(44,32,22,.6)"),e.addColorStop(.35,"rgba(44,32,22,.3)"),e.addColorStop(.7,"rgba(44,32,22,.08)"),e.addColorStop(1,"rgba(44,32,22,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new as(r)}function Jx({aoArea:r,estado:t}){let e=Mt("#fixo"),n=Mt("#pega"),i=Mt("#dica"),s=Fe(".camada",e),o=uA(11),a=new cn(26,1,.1,60),l=jn.find(z=>z.id===t.area),c=Wx(),u=new Hn,d=Gx(t.marca?$u:l);u.add(d),u.environment=$t.env,u.environmentIntensity=.82,Ul(u,[.4,0,0],5.6,2.2,$t.leve?1024:1536),ao(u);let f=fA(),h=new rn(1,1),g=(z=.8)=>{let ft=new pe(h,new gi({map:f,transparent:!0,depthWrite:!1,opacity:z,toneMapped:!1}));return ft.raycast=()=>{},u.add(ft),ft},_=new de,p=ih({refrata:!0}),m=rh("Citologia",{refrata:!0}),y=new de;m.scale.setScalar(2.7),m.position.y=-1.92,y.add(m);let v=Lx();v.visible=!1,v.traverse(z=>{z.isMesh&&(z.raycast=function(ft,Bt){v.visible&&pe.prototype.raycast.call(this,ft,Bt)})}),_.add(p,y,v),_.userData.id="tubo",u.add(_);let x=Mt("header"),E=$x(u,g,t),w=g(),S=Ix();S.visible=!1,S.traverse(z=>{z.raycast=()=>{}}),u.add(S);let C=$t.leve?20:34,b=$t.leve?ba(12,28):ba(20,56),M=new Ar(b,Wl(),C);M.frustumCulled=!1,M.castShadow=!1,M.raycast=()=>{},u.add(M);let I=Array.from({length:C},(z,ft)=>{let Bt=ft*2.399+o()*.5,It=1+Math.sqrt(o())*1.7,Ht=-2.4+o()*3.6;return{x:Math.cos(Bt)*It*(Math.cos(Bt)<0?.62:.95),y:Math.sin(Bt)*It*1.05,z:Ht,s:.3+o()**2*.55,a:o()*6.3,b:o()*6.3,v:.4+o()}}),U=Yx(u,b,Wl()),V=new Hn,G=Zx(V,t,o),j={a:0,b:0,c:0,ca:new Gt,cb:new Gt,cc:new Gt,lam:0,entra:Re.matches?1:0},W=null,Q=z=>nh(z.nome,z.cor,z.textoEtiqueta),J=z=>({a:z.liquido[0][0],b:z.liquido[0][1],c:z.liquido[0][2],lam:z.lamina?1:0}),at=(z,ft)=>[[p.tampa.color,z.tampa??z.cor],[j.ca,z.liquido[1][0]],[j.cb,z.liquido[1][1]],[j.cc,z.liquido[1][2]]].forEach(([Bt,It])=>{let Ht=new Gt(It);Ne.killTweensOf(Bt),ft?Ne.to(Bt,{r:Ht.r,g:Ht.g,b:Ht.b,duration:ft,ease:"power2.inOut"}):Bt.copy(Ht)});Object.assign(j,J(l)),at(l,0),p.papel.estampa(Q(l));function L(z){let ft=Re.matches?0:1.1,Bt=d.u,It=p.papel.u.troca;for(let[Ht,Kt]of[[Bt.fundo,z.fundo],[Bt.c1,z.cor],[Bt.c3,z.claro]]){let ae=Xl(Kt);Ne.to(Ht.value,{x:ae.x,y:ae.y,z:ae.z,duration:ft,ease:"power2.inOut",overwrite:!0})}if(Ne.killTweensOf(j,"a,b,c,lam"),Ne.killTweensOf(It),lt.vaga>.6||!ft){Object.assign(j,J(z)),at(z,0),p.papel.estampa(Q(z));return}at(z,ft*.8),W=Ne.to(j,{...J(z),duration:ft,ease:"power2.inOut"}),p.papel.proxima(Q(z)),Ne.to(It,{value:1,duration:ft*.9,ease:"power2.inOut",onComplete:()=>p.papel.estampa(Q(z))})}let dt=Ui(2.6,.86),Vt=Ui(3.2,.86),ne=Ui(4.2,1),et=Ui(4.2,1),st={solto:!0,perto:null},wt=()=>lt.iris>.5,ct=z=>(a.updateMatrixWorld(),Kp(z,e,a,wt()?G.campo:u));Nl(n,{arrastar:(z,ft)=>{st.solto=!1,Xu(dt,z,1.9),Xu(Vt,ft,.55)},soltar:(z,ft)=>{st.solto=!0,dt.v=z,Vt.v=ft*.6},passar:z=>st.perto=z&&ct(z),clicar:z=>{let ft=ct(z);st.perto=ft,ft&&(ft==="tubo"?dt.v+=1.6:ft==="celula"?G.socar():ft.startsWith("f-")?r(ft.slice(2)):ft.startsWith("par-")&&par[ft.slice(4)].v.chamar())}});let bt=new D,Ot=new nn,K={v:new Gt,b:new Gt,s:new Gt},ut=new Gt(Ux),B=new Gt(6162196),k=new Gt(15852493),P=new Gt(Nx),gt=new ei().setFromRotationMatrix(new De().makeBasis(new D(0,0,-1),new D(-1,0,0),new D(0,1,0))),it=.44,F=new ei,ht=new ei,Ut=new D,_t=(z,ft,Bt)=>Gr(Te((z-ft)/(Bt-ft),0,1)),R=0,T=[[.17,.42,.1],[.62,.02,.2],[.33,-1.42,.2]];function q(z,ft){let Bt=lt.rotor*ft,It=z.m&&z.h>700?1.04:.88;if(v.scale.setScalar(It),v.visible=Bt>.01&&lt.k>.01,lt.k<.001){y.scale.setScalar(1);return}v.position.set(0,-.28-(1-lt.rotor)*5.5+(ft-1)*6.5,0),v.rotation.set(.24,-.62+(dt.x+ne.x*.3)*.8,0),v.updateMatrix(),v.ajustar(Re.matches?1:_t(lt.sep,.3,.62),_t(lt.sep,.6,.88),_t(lt.sep,.42,.7));let Ht=Gr(lt.k),Kt=_t(lt.sep,.02,.32),ae=-.28+(ft-1)*6.5;Ut.set(-.516*it,.004+(1-Kt)*.5,(1-Kt)*(z.m?1.35:1.75)).multiplyScalar(It).applyQuaternion(v.quaternion),Ut.y+=ae,F.copy(y.quaternion),ht.copy(v.quaternion).multiply(gt),y.quaternion.copy(F.slerp(ht,Ht)),y.position.lerp(Ut,Ht),y.scale.setScalar(ln(1,it*It,Ht))}let X=[0,0,0],Y=-ch*.56,nt=0;function St(z){W&&lt.vaga>.6&&(W.progress(1),W=null);let ft=E(z,st.perto,a),Bt=Re.matches?+(lt.vaga>.5):Gr(lt.vaga),It=Re.matches?1-Bt:1-Gr(Te(lt.vaga/.6,0,1)),Ht=j.entra,Kt=1-Bt,ae=lt.tx*z.hw,he=lt.ty*z.hh+(1-Ht)*1.1;st.solto&&(dt.passo(0,z.dt),Vt.passo(0,z.dt)),ne.passo(z.mx,z.dt),et.passo(z.my,z.dt);let ve=lt.ts,A=ae,O=he,Z=z.h<=520;if((z.m||Z)&&lt.pos<2.5&&Rt[4]){let re=Z?z.topo+2:Rt[3]+6,ye=Z?z.h-32:Rt[4]-10;ve=Math.min(ve,(ye-re)/(.72*z.h)),O=(1-(re+ye)/z.h)*z.hh+(1-Ht)*1.1}if(z.m&&!Z&&lt.pos>3&&lt.pos<4.9){if(yt++%12===0){let Yt=pt(vt)+vt.offsetHeight+12,Bn=pt(Tt)-14;Xt[0]=yt===1?Yt:ln(Xt[0],Yt,.6),Xt[1]=yt===1?Bn:ln(Xt[1],Bn,.6)}let re=Te((lt.pos-3.3)*4,0,1)*(1-Te((lt.pos-4.4)*2.5,0,1)),ye=Math.min(ve,(Xt[1]-Xt[0])/(.76*z.h)),He=.38*ye*z.h,Ee=(1-O/z.hh)*z.h/2;ve=ln(ve,ye,re),O=ln(O,(1-Te(Ee,Xt[0]+He,Xt[1]-He)/z.h*2)*z.hh,re)}if(lt.marca>.001){let[re,ye,He,Ee]=Et(z).lugar,Yt=Math.abs(Math.sin(lt.rz)),Bn=Math.abs(Math.cos(lt.rz)),Pe=z.h/(2*z.hh);ve=ln(ve,Math.min(lt.ts,(Ee-ye)/Pe/(xe.h*Bn+xe.l*Yt),(He-re)/Pe/(xe.h*Yt+xe.l*Bn)),lt.marca),A=ln(A,((re+He)/z.w-1)*z.hw,lt.marca),O=ln(O,(1-(ye+Ee)/z.h)*z.hh+(1-Ht)*1.1,lt.marca)}_.position.set(ft?ln(A,ft.x,Bt):A,ft?ln(O,ft.y,Bt):O,.8*Math.sin(Math.PI*Bt)),_.scale.setScalar(ft?ln(ve,ft.s,Bt):ve),_.visible=lt.ts>.01,_.rotation.set((lt.rx+Vt.x-et.x*.13)*It,0,(lt.rz-(z.m?0:ne.x*.07)-(1-Ht)*.22)*It);let $=R=Gr(j.lam),H=lt.ry+lt.giro*.09+dt.x+ne.x*.3-(1-Ht)*.9;p.rotation.y=ft?ln(H,ft.ry,Bt):H,y.rotation.set(0,p.rotation.y,0),p.position.y=$*6.5,y.position.set(0,($-1)*6.5,0),q(z,$),p.visible=$<.98,y.visible=$>.02;let mt=Gr(lt.sep),xt=ln(j.a,.74-.4*mt,lt.k)*ch,Ct=ln(j.b,.03*mt,lt.k)*ch,Ft=ln(j.c,.02+.35*mt,lt.k)*ch;K.v.copy(j.ca).lerp(K.b.copy(ut).lerp(B,mt),lt.k),K.s.copy(j.cc).lerp(K.b.copy(ut).lerp(P,mt),lt.k),K.b.copy(j.cb).lerp(k,lt.k),p.nivel(xt,Ct,Ft,K.v,K.b,K.s),X[0]=Y+xt+Ct+Ft*.5,X[1]=Y+xt+Ct*.5,X[2]=Y+xt*.55;let Qt=1-Te((lt.k-.2)*2,0,1);p.etiquetaMalha.visible=Qt>.01,p.papel.transparent=Qt<.99,p.papel.opacity=Qt,p.papel.alphaTest=.5*Qt,_.updateMatrixWorld(!0),p.assentar(Re.matches?0:z.dt);let le=Math.abs(Math.sin(lt.rz));w.position.set(_.position.x+lt.rz*ln(-1.1,2.2,lt.marca),_.position.y-2.35*ve,-1.4);let kt=ln(lt.ts,ve,lt.marca);if(w.scale.set((2.6+le*2)*kt,.5*kt,1),w.material.opacity=.75*Kt*Ht*(1-lt.marca*Math.min(1,le*1.2))*ln(1-lt.rotor,Te(1-lt.rotor*2,0,1),$),v.visible&&lt.rotor>.5){let re=_.scale.x;w.position.set(_.position.x+.12*re,_.position.y-2.05*v.scale.x*re-.28*re,-1.4),w.scale.set(3.9*re*v.scale.x,1.25*re*v.scale.x,1),w.material.opacity=.8*Te(lt.rotor*2-1,0,1)*$}let ue=lt.rotor*(1-$);if(S.visible=ue>.01,S.visible){let re=z.m?1.15:2.05;S.scale.setScalar(re),S.position.set((z.m?lt.tx*(1+3.4/lh):.34)*z.hw,-z.hh*(z.m?.86:.98)-(1-ue)*3.2,-3.4),S.rotation.x=.5,S.gira.rotation.y=lt.giro}}let vt=Mt("#amostra .area-texto"),Tt=Mt("#ficha"),Xt=[0,0],pt=z=>{let ft=0;for(;z&&z!==e;z=z.offsetParent)ft+=z.offsetTop;return ft},yt=0,Jt=Mt("#titulo"),Zt=Mt(".baixo"),Rt=[0,0,0,0,0],se=0;function te(){if(lt.pos>2.5||se++%12)return;let z=Jt;[z.offsetLeft,z.offsetTop,z.offsetLeft+z.offsetWidth,z.offsetTop+z.offsetHeight,Zt.offsetTop].forEach((ft,Bt)=>{Rt[Bt]=se<2?ft:ln(Rt[Bt],ft,.5)})}let xe={h:4.05,l:1.2},N=["#logo","#laboratorio .frase","#laboratorio .descricao"].map(z=>Mt(z)),At=Mt("#lugar-tubo"),tt={tela:"",lugar:null,textos:[]};document.fonts?.ready.then(()=>{tt.tela=""});let rt=z=>{let ft=0;for(let It=z;It&&It!==e;It=It.offsetParent)ft+=It.offsetLeft;let Bt=pt(z);return[ft,Bt,ft+z.offsetWidth,Bt+z.offsetHeight]};function Et(z){let ft=z.w+"x"+z.h;return tt.tela!==ft&&Object.assign(tt,{tela:ft,lugar:rt(At),textos:N.map(rt)}),tt}function Pt(z,ft,Bt){let It=z.h/2/(z.hh*(1-ft.z/lh)),Ht=z.w/2+ft.x*It,Kt=z.h/2-ft.y*It,ae=Bt*It,he=Te((Kt-ae-z.topo)/36,0,1),ve=([A,O,Z,$],H)=>{let mt=Math.max(A-Ht,Ht-Z,O-Kt,Kt-$)-ae;he*=1-H*(1-Te(mt/30,0,1))};if(lt.marca>.01)for(let A of Et(z).textos)ve(A,lt.marca);return lt.marca<.99&&ve(Rt,1-lt.marca),he}function ee(z){let ft=lt.jato*j.entra,Bt=xx();M.visible=ft>.01,te(),M.visible&&(I.forEach((It,Ht)=>{let Kt=(.8+.2*ft)*(z.m?.72:1),ae=(It.z+2.4)/3.6;Ot.position.set(_.position.x+It.x*Kt*1.25-z.mx*(.05+ae*.16),lt.ty*z.hh+It.y*Kt+Bt*(.4+ae)-z.my*(.03+ae*.1),It.z),Ot.rotation.set(It.a+Bt*It.v,It.b+Bt*.5*It.v,0),Ot.scale.setScalar(It.s*Pt(z,Ot.position,It.s)*Math.min(1,ft*1.6)*(z.m?Te((Ot.position.y/z.hh+.42)*8,0,1):1)),Ot.updateMatrix(),M.setMatrixAt(Ht,Ot.matrix)}),M.instanceMatrix.needsUpdate=!0),[[-1,-.98,1.6,.5],[1.12,z.m?.52:.78,1.7,.9],[.5,1.2,1.1,-.5]].forEach(([It,Ht,Kt,ae],he)=>{let ve=U[he];ve.position.set((It+Math.sign(It)*Math.max(lt.marca,lt.frente)*.6)*z.hw*.78-z.mx*.22,(Ht+(he===2?Math.abs(lt.frente):lt.frente)*2.6*(.7+he*.25))*z.hh*.78-z.my*.14,2.6),ve.scale.setScalar(Kt*(z.m?.6:1)),ve.material.rotation=ae+(lt.pos-Vr[1])*.3,ve.visible=lt.frente<.98})}let ge={tela:"",h:[0,0,0],linha:0},Xe=[0,0,0],Lt=[0,0,0],zt=[0,0,0];function fe(z){if(!(lt.k>.5&&lt.iris<.4)){s.forEach(A=>{A.style.opacity=0});return}let Bt=z.w+"x"+z.h+t.area,It=R>.5;ge.tela!==Bt&&(ge.tela=Bt,ge.h=s.map(A=>A.offsetHeight),ge.linha=parseFloat(getComputedStyle(s[0]).getPropertyValue("--linha"))||70),s.forEach((A,O)=>{It?v.localToWorld(bt.set(...T[O])):_.localToWorld(bt.set(pr.r+.02,X[O],0)),bt.project(a),Xe[O]=(bt.x+1)/2*z.w,Lt[O]=(1-bt.y)/2*z.h});let[Ht,Kt,ae]=ge.h,he=z.h<=520?17:z.m?18:24;zt[1]=Lt[1],zt[0]=Math.min(Lt[0],zt[1]-(Ht+Kt)/2-he),zt[2]=Math.max(Lt[2],zt[1]+(Kt+ae)/2+he);let ve=Math.max(0,zt[2]+ae/2-(z.h-14));s.forEach((A,O)=>{let Z=zt[O]-ve,$=Z-Lt[O];A.style.transform=`translate(${Math.round(Xe[O])}px,${Math.round(Z)}px) translateY(-50%)`,A.style.setProperty("--dy",$.toFixed(1)+"px"),A.style.setProperty("--comp",Math.hypot(ge.linha,$).toFixed(1)+"px"),A.style.setProperty("--incl",Math.atan2($,ge.linha).toFixed(3)+"rad"),A.style.opacity=Te((lt.sep-.55-O*.1)*5,0,1)*Te((6.32-lt.pos)*6,0,1)})}function Dt(z){let{u:ft}=c,Bt=lt.pos>8,It=Gr(Te(lt.iris*1.5,0,1)),Ht=z.w*(z.m?.5:.6),Kt=z.h*.5,ae=z.w*(z.m?.5:.68),he=z.h*(z.m?.4:.42);Bt||(R>.5?v.localToWorld(bt.set(0,.02,0)):_.localToWorld(bt.set(0,X[1],0)),bt.project(a),ae=(bt.x+1)/2*z.w,he=(bt.y+1)/2*z.h);let ve=ln(ae,Ht,It),A=ln(he,Kt,It),O=Math.hypot(Math.max(Ht,z.w-Ht),Math.max(Kt,z.h-Kt))+50;ft.tam.value.set(z.w,z.h),ft.c.value.set(ve,A),ft.r.value=lt.iris*O,ft.w.value=Math.min(z.m?20:34,lt.iris*220),c.desenhar(),a.zoom=Bt?1:ln(.42,1,Gr(lt.iris)),a.updateProjectionMatrix(),G.desenhar(z,st.perto,a),a.zoom!==1&&(a.zoom=1,a.updateProjectionMatrix())}function oe(z,ft){let Bt=wt()&&lt.iris>.95&&hA[st.perto==="celula"?t.campo:st.perto];i.classList.toggle("visivel",!!Bt),Bt&&(i.textContent=Bt,i.style.transform=`translate(${Math.round(Te((Ue.px??0)-ft.left+18,8,z.w-130))}px,${Math.round((Ue.py??0)-ft.top-42)}px)`)}let qt=0;function ie(z,ft,Bt){let It=e.getBoundingClientRect();if(!Dl(It,ft,Bt)||lt.bicho>.99){qt++===30&&G.descansar();return}qt=0;let Ht=Re.matches?0:1,Kt=lh*Math.tan(13*Math.PI/180),ae={w:It.width,h:It.height,hh:Kt,hw:Kt*It.width/It.height,m:fr(),topo:x.offsetHeight,dt:z,mov:Ht,mx:Ue.x*Ht,my:Ue.y*Ht,t:nt+=z*Ht};if(a.aspect=It.width/It.height,a.position.set(ae.mx*.3,ae.my*.16,lh),a.lookAt(0,0,0),a.updateProjectionMatrix(),a.updateMatrixWorld(),lt.iris<.999){let he=d.u;he.tam.value.set(ae.w,ae.h),he.foco.value.set(lt.tx*(1-Gr(lt.vaga)),ae.m?.05:.02),he.forca.value=1-lt.fila*.35,St(ae),ee(ae),$t.R.clearDepth(),$t.R.render(u,a)}fe(ae),lt.iris>.001&&Dt(ae),oe(ae,It)}let $e=[...jn.map(z=>()=>$t.R.initTexture(Q(z))),...G.montar,()=>{Zi(u,a,{refletida:!$t.leve}),G.aquecer(a)}];return{desenhar:ie,trocar:L,entrar:()=>Ne.to(j,{entra:1,duration:2.1,ease:"expo.out"}),construir:()=>($e.shift()?.(),$e.length),preparar:()=>Zi(u,a,{refletida:!$t.leve}),menos(){M.count=Math.floor(C*.55),G.menos()}}}var dA=[15,20,7,10];function Kx(){let r=Fe(".retratos a img").map((t,e)=>({el:t,d:dA[e],x:Ui(2.4,1),y:Ui(2.4,1)}));return t=>{if(!(Re.matches||lt.bicho<.02))for(let e of r)e.x.passo(-Ue.x*e.d,t),e.y.passo(Ue.y*e.d*.4,t),e.el.style.transform=`translate3d(${e.x.x.toFixed(2)}px,${e.y.x.toFixed(2)}px,0)`}}var pA=new Intl.DateTimeFormat("en-US",{timeZone:"America/Campo_Grande",weekday:"short",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),jx,Qx=-1;function pm(){let r=Math.floor(Date.now()/1e3);if(r===Qx)return jx;Qx=r;let t=Object.fromEntries(pA.formatToParts(new Date).map(e=>[e.type,e.value]));return jx={d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(t.weekday),h:+t.hour,m:+t.minute,s:+t.second}}function mA(r,t,e){return t&&r<8?"Voltamos hoje \xE0s 8h.":t&&r<13?"Voltamos hoje \xE0s 13h.":e>=5?"Voltamos na segunda-feira \xE0s 8h.":e===0?"Voltamos amanh\xE3, segunda-feira, \xE0s 8h.":"Voltamos amanh\xE3 \xE0s 8h."}function mm(){let{d:r,h:t,m:e}=pm(),n=t+e/60,i=r>0&&r<6,s=i&&(n>=8&&n<11||n>=13&&n<17),o=Mt("#situacao");Mt("#hora").textContent=`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`,o.textContent=s?"Hor\xE1rio de atendimento":"Fora do hor\xE1rio",o.dataset.aberto=s,Mt("#proxima").textContent=s?`Atendimento at\xE9 as ${n<11?11:17}h.`:mA(n,i,r)}var gA=()=>new Ll("equipe",{L:4.7,A:3.5,centro:[0,-.15,0],chao:null,rolagem:.12,alt:.02,sombra:139042,montar(r,t){t.itens=Ma.map((n,i)=>{let s=Vx(n),o=new de;return s.position.y=-7+[0,-.42,.1][i%3],o.position.set((i-(Ma.length-1)/2)*1.52,7.9,[0,.22,.05][i%3]),s.userData.id="c"+i,o.add(s),r.add(o),{eixo:o,c:s,a:0,v:0,b:0,bv:0,gira:0,alvo:0,k:1-i*.09}});let e=new pe(new rn(40,40),new Cr({color:139042,opacity:.32}));e.position.z=-.7,e.receiveShadow=!0,t.cena.add(e),t.mx=0,t.yy=null},animar(r,t){let e=t.el.getBoundingClientRect().top,n=Re.matches?0:1,i=t.yy===null?0:Te(e-t.yy,-60,60),s=Te(Ue.x-t.mx,-.08,.08);t.yy=e,t.mx=Ue.x,t.itens.forEach((o,a)=>{o.v+=(-26*o.k*o.a-1.7*o.v)*r+n*s*.9,o.a+=o.v*r,o.bv+=(-30*o.k*o.b-2*o.bv)*r+n*i*.004,o.b+=o.bv*r,o.gira=li(o.gira,o.alvo,4.5,r),o.eixo.rotation.z=Te(o.a,-.5,.5)*.12,o.c.rotation.z=Te(o.a,-.5,.5),o.c.placa.rotation.x=Te(o.b,-.5,.5),o.c.placa.rotation.y=o.gira+n*Ue.x*.14+(t.perto==="c"+a?.18:0)})},clicar(r){let t=this.itens[+r.slice(1)];t.alvo+=Math.PI,t.v+=.5}}),_A=()=>new Ll("horario",{L:5.2,A:4.9,centro:[0,0,0],alt:.03,az:-.2,chao:null,rolagem:.8,montar(r,t){t.r=Bx(),t.placa=kx(),r.add(t.r,t.placa);let e=new pe(new rn(40,40),new Cr({color:3806464,opacity:.2}));e.position.z=-.16,e.receiveShadow=!0,t.cena.add(e)},animar(r,t){let e=t.el.clientWidth>t.el.clientHeight*1.5;t.L=e?5.95:2.95,t.A=e?3.05:4.9,t.rolagem=e?.35:.8,t.limite=e?.55:.9,t.r.position.set(e?-1.45:0,e?0:.94,0),t.placa.position.set(e?1.45:0,e?0:-1.44,0);let{h:n,m:i,s}=pm(),{hora:o,minuto:a,seg:l}=t.r.ponteiros,c=Math.PI*2;o.rotation.z=-((n%12+i/60)/12)*c,a.rotation.z=-((i+s/60)/60)*c,l.rotation.z=-(s/60)*c}}),tv=()=>[gA(),_A()];var Sa={gato:{nome:"Gato",camadas:["ossos","musculos","orgaos"],fato:"13 pares de costelas, clav\xEDculas pequenas e uma coluna muito flex\xEDvel."},cao:{nome:"C\xE3o",camadas:["ossos","orgaos"],fato:"13 pares de costelas e peito profundo. O cr\xE2nio varia bastante de uma ra\xE7a para outra.",nota:"Por causa da licen\xE7a dos modelos, faltam ossos da perna (t\xEDbia e f\xEDbula), do antebra\xE7o (r\xE1dio), do pesco\xE7o (atlas) e da ponta das patas da frente. Tamb\xE9m faltam os m\xFAsculos e o enc\xE9falo.",ossos:"Faltam alguns ossos",nomes:{radio:"Ulna"},sobre:{cervicais:["S\xE3o sete na maioria dos mam\xEDferos. Aqui aparecem seis: falta a primeira, o atlas, que sustenta a cabe\xE7a."],radio:["Forma o antebra\xE7o junto com o r\xE1dio, que ainda n\xE3o aparece neste modelo."]}},cavalo:{nome:"Cavalo",camadas:["ossos","orgaos"],fato:"18 pares de costelas, um s\xF3 dedo em cada pata e um intestino grosso muito volumoso.",nota:"Ainda faltam os m\xFAsculos, a traqueia, o es\xF4fago e a tireoide. Entram assim que houver um modelo realista com licen\xE7a de uso."},boi:{nome:"Boi",camadas:["ossos","orgaos"],fato:"13 pares de costelas, dois dedos principais em cada pata e est\xF4mago com quatro c\xE2maras.",nota:"Ainda faltam os m\xFAsculos, o enc\xE9falo, a traqueia, o es\xF4fago e a tireoide. Entram assim que houver um modelo realista com licen\xE7a de uso."}};var wa={ossos:[[/^skull/,"cranio","Cr\xE2nio"],[/^mandible/,"mandibula","Mand\xEDbula"],[/^hyoid/,"hioide","Hioide"],[/^(atlas|axis|vertebra-c|vertebrae-cervical)/,"cervicais","V\xE9rtebras do pesco\xE7o"],[/^vertebrae-thoracic/,"toracicas","V\xE9rtebras tor\xE1cicas"],[/^(vertebra-l|vertebrae-lumbar)/,"lombares","V\xE9rtebras lombares"],[/^sacrum/,"sacro","Sacro"],[/^vertebrae-caudal/,"cauda","V\xE9rtebras da cauda"],[/^ribs/,"costelas","Costelas"],[/^(sternum|manubrium)/,"esterno","Esterno"],[/^clavicle/,"clavicula","Clav\xEDcula"],[/^scapula/,"escapula","Esc\xE1pula"],[/^humerus/,"umero","\xDAmero"],[/^(radius|ulna)/,"radio","R\xE1dio e ulna"],[/^(carpus|metacarpus|phalanges-thoracic)/,"mao","Ossos da pata da frente"],[/^os-coxae/,"pelve","Pelve"],[/^femur/,"femur","F\xEAmur"],[/^patella/,"patela","Patela"],[/^(tibia|fibula)/,"tibia","T\xEDbia e f\xEDbula"],[/^(tarsus|metatarsus|phalanges-pelvic)/,"pe","Ossos da pata de tr\xE1s"]],orgaos:[[/^brain/,"cerebro","Enc\xE9falo",13215384],[/^heart/,"coracao","Cora\xE7\xE3o",9383977],[/^(great-vessels|aorta|pulmonary-trunk|pulmonary-veins)/,"vasos","Grandes vasos",10105904],[/^venae-cavae/,"vasos","Grandes vasos",4935792],[/^lungs/,"pulmoes","Pulm\xF5es",12882056],[/^trachea/,"traqueia","Traqueia",13877416],[/^esophagus/,"esofago","Es\xF4fago",10512990],[/^stomach/,"estomago","Est\xF4mago",12158068],[/^rumen/,"rumen","R\xFAmen",11109224],[/^reticulum/,"reticulo","Ret\xEDculo",11370345],[/^omasum/,"omaso","Omaso",10252381],[/^abomasum/,"abomaso","Abomaso",12159091],[/^liver/,"figado","F\xEDgado",7219744],[/^pancreas/,"pancreas","P\xE2ncreas",13082751],[/^spleen/,"baco","Ba\xE7o",5843002],[/^small-intestine/,"delgado","Intestino delgado",12618362],[/^(large-intestine|large-colon|small-colon|cecum)/,"grosso","Intestino grosso",11040612],[/^kidneys/,"rins","Rins",8205352],[/^urinary-bladder/,"bexiga","Bexiga",13216655],[/^thyroid/,"tireoide","Tireoide",10109752]],musculos:[[/^temporalis/,"temporal","Temporal"],[/^masseter/,"masseter","Masseter"],[/^digastricus/,"digastrico","Dig\xE1strico"],[/^(rectus-capitis|obliquus-capitis)/,"nuca","M\xFAsculos da nuca"],[/^mylohyoideus/,"milo","Milo-hi\xF3ideo"],[/^sternohyoideus/,"esternohioideo","Esterno-hi\xF3ideo"],[/^sternocephalicus/,"esternocefalico","Esternocef\xE1lico"],[/^brachiocephalicus/,"braquiocefalico","Braquiocef\xE1lico"],[/^omotransversarius/,"omotransverso","Omotransverso"],[/^trapezius/,"trapezio","Trap\xE9zio"],[/^rhomboideus/,"romboide","Romboide"],[/^latissimus/,"grandedorsal","Grande dorsal"],[/^epaxial/,"eretores","Eretores da coluna"],[/^serratus/,"serratil","Serr\xE1til ventral"],[/^pectorales/,"peitorais","Peitorais"],[/^obliquus-(in|ex)ternus-ab/,"obliquos","Obl\xEDquos do abdome"],[/^rectus-abdominis/,"reto","Reto do abdome"],[/^diaphragm/,"diafragma","Diafragma"],[/^sacrocaudales/,"caudais","M\xFAsculos da cauda"],[/^supraspinatus/,"supraespinhal","Supraespinhal"],[/^infraspinatus/,"infraespinhal","Infraespinhal"],[/^teres/,"redondo","Redondo maior"],[/^deltoideus/,"deltoide","Deltoide"],[/^(brachialis|biceps-brachii)/,"biceps","B\xEDceps braquial e braquial"],[/^(triceps|anconeus)/,"triceps","Tr\xEDceps braquial"],[/^(pronator|flexor-carpi|flexor-digitorum-superficialis-thoracic)/,"flexoresfrente","Flexores do antebra\xE7o"],[/^(extensor-carpi|extensor-digitorum-(communis|lateralis)|brachioradialis)/,"extensoresfrente","Extensores do antebra\xE7o"],[/^gluteus/,"gluteos","Gl\xFAteos"],[/^tensor/,"tensor","Tensor da f\xE1scia lata"],[/^sartorius/,"sartorio","Sart\xF3rio"],[/^quadriceps/,"quadriceps","Quadr\xEDceps femoral"],[/^biceps-femoris/,"bicepsfemoral","B\xEDceps femoral"],[/^(semi|caudofemoralis)/,"posteriores","Posteriores da coxa"],[/^(adductor|gracilis)/,"adutores","Adutores e gr\xE1cil"],[/^(gastrocnemius|soleus|flexor-digitorum-superficialis-pelvic)/,"panturrilha","Panturrilha"],[/^(tibialis|extensor-digitorum-longus|fibularis)/,"perna","Extensores da perna"]]},gm={ossos:["cranio","cervicais","costelas","escapula","pelve","femur"],musculos:["masseter","trapezio","triceps","grandedorsal","gluteos","quadriceps"],orgaos:["coracao","pulmoes","figado","estomago","rumen","abomaso","baco","rins","delgado","tireoide"]},ev={rins:["Filtram o sangue e controlam a \xE1gua do corpo. A bioqu\xEDmica acompanha a fun\xE7\xE3o renal com dosagens como ureia e creatinina.","bioquimica"],figado:["Processa nutrientes, rem\xE9dios e toxinas. Enzimas como ALT e fosfatase alcalina ajudam a perceber les\xF5es hep\xE1ticas.","bioquimica"],tireoide:["Regula o ritmo do metabolismo. As dosagens hormonais ajudam a investigar cansa\xE7o, ganho de peso e queda de pelo.","hormonios"],femur:["Dentro dos ossos fica a medula, que fabrica as c\xE9lulas do sangue. Leishmaniose e erliquiose podem afetar essa produ\xE7\xE3o, e o hemograma costuma dar o primeiro sinal.","hematologia"],coracao:["Bombeia o sangue para todo o corpo. Altera\xE7\xF5es no pot\xE1ssio, medidas no sangue, podem afetar o ritmo dos batimentos.","bioquimica"],pulmoes:["Levam oxig\xEAnio ao sangue e retiram o g\xE1s carb\xF4nico. O hemograma ajuda a investigar infec\xE7\xF5es respirat\xF3rias.","hematologia"],vasos:["Levam e trazem o sangue de todo o corpo. \xC9 do sangue que sai a amostra da maioria dos exames.","hematologia"],baco:["Filtra o sangue e participa da defesa do corpo. Pode aumentar em doen\xE7as como erliquiose e leishmaniose.","sorologia"],pancreas:["Produz insulina e enzimas digestivas. A glicose no sangue ajuda a acompanhar o seu funcionamento.","bioquimica"],delgado:["Absorve a maior parte dos nutrientes. A perda de prote\xEDnas pelo intestino pode aparecer na bioqu\xEDmica.","bioquimica"],grosso:["Absorve \xE1gua e abriga a fermenta\xE7\xE3o dos alimentos. No cavalo, ocupa grande parte do abdome."],estomago:["Come\xE7a a digest\xE3o das prote\xEDnas e libera o alimento aos poucos para o intestino."],rumen:["A maior das quatro c\xE2maras. Micr\xF3bios fermentam o capim antes de o alimento seguir adiante."],reticulo:["Trabalha junto com o r\xFAmen e ret\xE9m objetos pesados engolidos com o pasto."],omaso:["Tem dobras em forma de folhas que absorvem \xE1gua."],abomaso:["\xC9 o est\xF4mago que produz \xE1cido, parecido com o do c\xE3o e do gato."],bexiga:["Guarda a urina antes da elimina\xE7\xE3o."],cerebro:["Comanda os movimentos, os sentidos e o funcionamento dos \xF3rg\xE3os."],traqueia:["Leva o ar at\xE9 os pulm\xF5es."],esofago:["Leva o alimento da boca ao est\xF4mago."],quadriceps:["Estende o joelho. Uma les\xE3o muscular pode elevar a enzima CK, dosada na bioqu\xEDmica.","bioquimica"],gluteos:["Estendem o quadril e d\xE3o impulso ao andar."],triceps:["Estende o cotovelo e sustenta o peso na pata da frente."],trapezio:["Une o pesco\xE7o e o dorso \xE0 esc\xE1pula."],grandedorsal:["Puxa a pata da frente para tr\xE1s durante o passo."],masseter:["Fecha a boca e d\xE1 for\xE7a \xE0 mordida."],diafragma:["Separa o t\xF3rax do abdome e comanda a respira\xE7\xE3o."],cranio:["Protege o enc\xE9falo e abriga os olhos, as cavidades nasais e os dentes de cima."],cervicais:["S\xE3o sete na maioria dos mam\xEDferos, do pesco\xE7o curto do gato ao longo do cavalo."],costelas:["Protegem cora\xE7\xE3o e pulm\xF5es e abrem espa\xE7o a cada respira\xE7\xE3o."],escapula:["Prende a pata da frente ao tronco por m\xFAsculos, sem articula\xE7\xE3o \xF3ssea direta."],pelve:["Liga as patas de tr\xE1s \xE0 coluna e transmite o impulso do passo."]};var uh=3.6,ql={},xA=r=>ql[r]??(ql[r]=new Promise((t,e)=>{if(window.ZOO_ANAT?.[r])return t(window.ZOO_ANAT[r]);let n=document.createElement("script");n.src=`anatomia/${r}.js`,n.onload=()=>t(window.ZOO_ANAT[r]),n.onerror=()=>{delete ql[r],n.remove(),e(new Error(r+" n\xE3o carregou"))},document.head.append(n)})),nv=(r,t,e,n)=>{let i=r/127,s=t/127,o=1-Math.abs(i)-Math.abs(s);if(o<0){let l=i;i=(1-Math.abs(s))*(l<0?-1:1),s=(1-Math.abs(l))*(s<0?-1:1)}let a=Math.hypot(i,s,o)||1;e[n]=i/a*127,e[n+1]=s/a*127,e[n+2]=o/a*127};async function vA(r){let t=await xA(r),e=await fetch("data:application/octet-stream;base64,"+t.d),n=new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());t.d=null;let{nv:i,ni:s,planos:o}=t,a=new Uint16Array(i*3),l=new Int8Array(i*3),c=n.slice(i*8,i*9),u=n.slice(i*9,i*10),d=v=>v>>>1^-(v&1),f=[0,0,0],h=0,g=0;for(let v=0;v<i;v++){for(let x=0;x<3;x++)f[x]=f[x]+d(n[v+i*x*2]|n[v+i*(x*2+1)]<<8)&65535,a[v*3+x]=f[x];h=h+n[v+i*6]<<24>>24,g=g+n[v+i*7]<<24>>24,nv(h,g,l,v*3)}let _=new Ge;if(_.setAttribute("position",new Oe(a,3,!0)),_.setAttribute("normal",new Oe(l,3,!0)),_.setAttribute("ao",new Oe(c,1,!0)),_.setAttribute("peca",new Oe(u,1)),o===13){let v=new Int8Array(i*4),x=0,E=0;for(let w=0;w<i;w++)x=x+n[w+i*10]<<24>>24,E=E+n[w+i*11]<<24>>24,nv(x,E,v,w*4),v[w*4+3]=n[w+i*12]>>1;_.setAttribute("fibra",new Oe(v,4,!0))}let p=new Uint32Array(s),m=i*o,y=0;for(let v=0;v<s;v++){let x=y-d(n[m+v]|n[m+v+s]<<8|n[m+v+s*2]<<16);p[v]=x,x>=y&&(y=x+1)}return _.setIndex(new Oe(p,1)),_.boundingSphere=new ni(new D(.5,.5,.5),.87),delete window.ZOO_ANAT[r],delete ql[r],{g:_,m:t}}var yA=`float azar(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ruido(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(azar(i),azar(i+vec3(1,0,0)),f.x),mix(azar(i+vec3(0,1,0)),azar(i+vec3(1,1,0)),f.x),f.y),mix(mix(azar(i+vec3(0,0,1)),azar(i+vec3(1,0,1)),f.x),mix(azar(i+vec3(0,1,1)),azar(i+vec3(1,1,1)),f.x),f.y),f.z);}`,MA=`attribute float ao;attribute float peca;uniform vec3 uEsc,uMin;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
attribute vec4 fibra;varying vec4 vF;
#endif
void main(){vAo=ao;vId=int(peca+.5);vP=position*uEsc+uMin;
#ifdef FIBRA
vF=fibra;
#endif`,bA=`uniform sampler2D uTab,uMeio;uniform float uVer,uSel,uCorte,uSome,uPulmao;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
varying vec4 vF;
#endif
${yA}
float grao(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
vec4 ficha(){return texelFetch(uTab,ivec2(vId,0),0);}
void recorte(){float g=grao();if((vP.z/${uh.toFixed(1)}+.5)*.86+.14*g>uVer*1.01)discard;if(vP.x<uCorte)discard;
if(uSel>-.5&&abs(ficha().a*255.-uSel)>.5&&g<uSome)discard;}`,SA={ossos:`float m=ruido(vP*9.)*.6+ruido(vP*34.)*.4;vec3 osso=mix(vec3(.80,.71,.55),vec3(.93,.88,.77),smoothstep(.25,.75,m));diffuseColor.rgb=osso*mix(vec3(.50,.37,.24),vec3(1.),smoothstep(.12,.95,vAo));
float poro=ruido(vP*120.);diffuseColor.rgb*=.95+.05*poro;roughnessFactor=mix(.72,.5,m);`,orgaos:`float px=length(fwidth(vP)),fi=1.-smoothstep(.005,.016,px),m=ruido(vP*7.),v=ruido(vP*26.+3.),n=ruido(vP*64.);vec4 fc=ficha();vec3 c=fc.rgb*fc.rgb;altura=(v*.5+n*.12*fi)*.55;c*=mix(.74,1.18,m)*mix(.88,1.09,v)*mix(1.,mix(.92,1.06,n),fi);
if(uPulmao>-.5&&abs(fc.a*255.-uPulmao)<.5){vec3 g=vP*26.+ruido(vP*40.)*.35,ig=floor(g);float d1=9.,d2=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 o=vec3(x,y,z),q=o+vec3(azar(ig+o),azar(ig+o+7.),azar(ig+o+13.))-fract(g);float d=dot(q,q);if(d<d1){d2=d1;d1=d;}else d2=min(d2,d);}float borda=1.-smoothstep(.0,.14,sqrt(d2)-sqrt(d1));c*=mix(.9,1.08,azar(ig+floor(d1*3.)));c=mix(c,c*vec3(.70,.55,.58),borda*.42*(.35+.65*fi));c=mix(c,vec3(.42,.17,.17),smoothstep(.5,.85,ruido(vP*3.3+5.))*.3);}
float veia=1.-smoothstep(.0,.03,abs(ruido(vP*11.+7.)-.5));c=mix(c,c*vec3(.66,.36,.40),veia*.26);diffuseColor.rgb=c*mix(vec3(.36,.2,.19),vec3(1.),smoothstep(.1,1.,vAo));roughnessFactor=mix(.36,.54,v);`,musculos:`vec3 f=vF.xyz;float comp=length(f),tendao=smoothstep(.2,.9,vF.w);vec3 carne=mix(vec3(.25,.030,.027),vec3(.40,.082,.062),ruido(vP*5.));if(comp>.3){f/=comp;vec3 r=vP-texelFetch(uMeio,ivec2(vId,0),0).xyz,a=normalize(cross(f,abs(f.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.))),b=cross(f,a);vec3 q=vec3(dot(r,a),dot(r,b),dot(r,f)*.06);float px=length(fwidth(vP));
float grosso=ruido(q*30.+vec3(vId)),fino=ruido(q*92.+vec3(vId)*3.),kg=1.-smoothstep(.012,.035,px),kf=1.-smoothstep(.0035,.010,px);float h=mix(.5,grosso,kg)*.6+mix(.5,fino,kf)*.4;altura=h*(1.-.7*tendao)*.55;carne*=mix(.66,1.28,h);carne=mix(carne,vec3(.60,.33,.27),smoothstep(.60,.85,mix(.5,fino,kf))*.30);}
vec3 perola=mix(vec3(.74,.66,.54),vec3(.86,.80,.70),ruido(vP*18.));float fascia=smoothstep(.55,.8,ruido(vP*3.1+9.))*.16;diffuseColor.rgb=mix(carne,perola,max(tendao*.88,fascia))*mix(vec3(.30,.14,.12),vec3(1.),smoothstep(.1,.95,vAo));roughnessFactor=mix(.5,.4,tendao);`};function wA(r,t){let e={ossos:[tl,{roughness:.62}],orgaos:[Hi,{roughness:.46,clearcoat:.45,clearcoatRoughness:.3}],musculos:[Hi,{roughness:.5,clearcoat:.22,clearcoatRoughness:.42}]}[r],n=(o,a)=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("void main() {",MA),o.fragmentShader=o.fragmentShader.replace("void main() {",`${bA}
void main() {
recorte();
${a?"":"float altura=0.;"}`)},i=new e[0]({side:Tn,...e[1]}),s=new Xa({depthPacking:Rd,side:Tn});return r==="musculos"&&(i.defines={...i.defines,FIBRA:""}),i.onBeforeCompile=o=>{n(o),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{${SA[r]}}`).replace("#include <normal_fragment_maps>",r!=="ossos"?`#include <normal_fragment_maps>
{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(dFdx(altura)*r1+dFdy(altura)*r2)*.012;normal=normalize(abs(det)*normal-gr);}`:"#include <normal_fragment_maps>").replace("#include <opaque_fragment>",`if(uSel>-.5&&abs(ficha().a*255.-uSel)<.5){float b=1.-abs(dot(normalize(normal),normalize(vViewPosition)));outgoingLight+=vec3(1.,.58,.05)*pow(b,3.)*.5;}
#include <opaque_fragment>`)},s.onBeforeCompile=o=>n(o,!0),i.customProgramCacheKey=()=>"anat-"+r,s.customProgramCacheKey=()=>"anat-s",{m:i,d:s}}var iv=(r,t,e,n)=>new mn({transparent:!0,depthWrite:!1,uniforms:{...t,cor:{value:new Gt(r)},forca:{value:0}},vertexShader:"attribute float peca;uniform vec3 uEsc,uMin;varying vec3 vN,vV,vP;flat varying int vId;void main(){vId=int(peca+.5);vP=position*uEsc+uMin;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 cor;uniform float forca,uVer,uSel;uniform sampler2D uTab;varying vec3 vN,vV,vP;flat varying int vId;void main(){if(uSel>-.5&&abs(texelFetch(uTab,ivec2(vId,0),0).a*255.-uSel)<.5)discard;float b=1.-abs(dot(normalize(vN),normalize(vV)));float a=(${e.toFixed(3)}+${n.toFixed(2)}*pow(b,2.6))*forca*smoothstep(0.,.12,uVer*1.12-(vP.z/${uh.toFixed(1)}+.5));gl_FragColor=vec4(mix(cor,cor*.62,pow(b,3.)),a);
#include <colorspace_fragment>
}`});function TA(r,t){let e=[],n=new Uint8Array(1024),i=new Float32Array(256*4),s=new Gt;t.forEach(([l,c,u,...d],f)=>{let[,h,g,_]=wa[r]?.find(([m])=>m.test(l))??[0,l,l],p=e.findIndex(m=>m.id===h);p<0&&(p=e.length,e.push({id:h,nome:g,partes:[],caixa:new mi})),e[p].partes.push(f),e[p].caixa.union(new mi(new D(...d.slice(0,3)),new D(...d.slice(3)))),s.set(_??16777215),i.set(d.slice(0,3).map((m,y)=>(m+d[y+3])/2),f*4),n.set([s.getHex()>>16,s.getHex()>>8&255,s.getHex()&255,p],f*4)});let o=new os(n,256,1);o.needsUpdate=!0;let a=new os(i,256,1,di,Ti);return a.needsUpdate=!0,{grupos:e,t:o,t2:a,meios:i}}function rv({aoArea:r}){let t=Mt("#anatomia"),e=Mt(".palco",t),n=Mt("#anat-rotulo"),i=Mt("#anat-aviso"),s={esp:"gato",on:new Set(["ossos","musculos","orgaos"]),sel:null},o={},a=new Hn,l=new cn(24,1,.1,60),c=new de;a.add(c);let u,d=!1,f=!0,h=!1,g={x:0,v:0},_=Ui(5,1),p=Ui(7,1),m=new D,y=new D,v={solto:!0,y:0,z:1,vy:null};p.x=1;function x(){d=!0,a.environment=$t.env,a.environmentIntensity=.62,u=new Wi(16773855,2.9),u.position.set(-3.4,6.4,5.2),a.add(u,u.target),ao(a,[0,0,0],2.1),$t.leve||(u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=4,u.shadow.bias=-6e-4,u.shadow.normalBias=.012,Object.assign(u.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:16}),u.shadow.autoUpdate=!1);let K=new pe(new rn(30,30),new Cr({color:4864546,opacity:.26}));K.rotation.x=-Math.PI/2,K.receiveShadow=!0,K.renderOrder=-1,a.add(K),a.userData.chao=K,M(s.esp)}async function E(K,ut){let B=o[K]??(o[K]={grupo:new de,c:{},pedindo:{}});return B.c[ut]||B.pedindo[ut]?B.pedindo[ut]:B.pedindo[ut]=(async()=>{let{g:k,m:P}=await vA(`${K}-${ut}${$t.leve&&ut!=="pele"?"-leve":""}`),gt=B.esc??(B.esc=uh/P.lado),it=B.centro??(B.centro=[0,P.min[1],P.min[2]+P.lado/2]),F=ut==="pele",{grupos:ht,t:Ut,t2:_t,meios:R}=TA(ut,P.pecas);for(let Y=0;Y<R.length;Y++)Y%4<3&&(R[Y]=(R[Y]-it[Y%4])*gt);let T={uTab:{value:Ut},uMeio:{value:_t},uEsc:{value:new D().setScalar(P.lado*gt)},uMin:{value:new D(...P.min.map((Y,nt)=>(Y-it[nt])*gt))},uVer:{value:0},uSel:{value:-1},uCorte:{value:-9},uSome:{value:0},uPulmao:{value:ut==="orgaos"?ht.findIndex(Y=>Y.id==="pulmoes"):-1}},q=Y=>(Y.position.copy(T.uMin.value),Y.scale.copy(T.uEsc.value),Y.frustumCulled=!1,B.grupo.add(Y),Y),X={u:T,grupos:ht,m:P,geo:k,ver:!1};if(F){X.malha=q(new pe(k,iv(11112312,T,.045,.6))),X.malha.material.uniforms.forca.value=1,X.malha.renderOrder=6,X.malha.material.depthFunc=rs;let Y=q(new pe(k,new gi({colorWrite:!1,transparent:!0})));Y.renderOrder=5,X.prof=Y}else{let{m:Y,d:nt}=wA(ut,T);X.malha=q(new pe(k,Y)),X.malha.customDepthMaterial=nt,X.malha.castShadow=X.malha.receiveShadow=!$t.leve,X.fantasma=q(new pe(k,iv(ut==="ossos"?12165758:12618364,T,.03,.34))),X.fantasma.visible=!1,X.fantasma.renderOrder=4,X.sondas=P.pecas.map(([,St,vt],Tt)=>{let Xt=new Ge;Xt.setAttribute("position",k.attributes.position),Xt.setIndex(k.index),Xt.setDrawRange(St,vt);let pt=P.pecas[Tt].slice(3),yt=new D(...pt.slice(0,3)),Jt=new D(...pt.slice(3)),Zt=se=>se.sub(new D(...P.min)).divideScalar(P.lado);Xt.boundingBox=new mi(Zt(yt),Zt(Jt)),Xt.boundingSphere=Xt.boundingBox.getBoundingSphere(new ni);let Rt=new pe(Xt,new gi({side:Tn}));return Rt.userData.grupo=ht.findIndex(se=>se.partes.includes(Tt)),Rt})}X.malha.visible=!1;for(let Y of ht)Y.meio=Y.caixa.getCenter(new D).sub(new D(...it)).multiplyScalar(gt);B.grupo.parent||c.add(B.grupo),B.grupo.visible=!1,X.malha.visible=!0,await Zi(a,l),X.malha.visible=!1,B.c[ut]=X,S()})()}let w=()=>s.on.has("musculos")&&s.on.size>1;function S(){let K=o[s.esp],ut=Re.matches?0:1;for(let B in o)o[B].grupo.visible=B===s.esp;if(K){for(let[B,k]of Object.entries(K.c)){let P=s.on.size===1&&s.on.has("musculos"),gt=B==="pele"||s.on.has(B)||B==="ossos"&&P;gt!==k.ver&&(k.ver=gt,gt&&(k.malha.visible=!0),Ne.to(k.u.uVer,{value:gt?1:0,duration:(gt?.95:.55)*ut,ease:"power2.inOut",overwrite:!0,onUpdate:b,onComplete:()=>{k.malha.visible=k.ver,k.fantasma&&(k.fantasma.visible=k.ver&&k.u.uSel.value>-.5),C()}})),B==="musculos"&&Ne.to(k.u.uCorte,{value:w()?0:-1.2,duration:.9*ut,ease:"power2.inOut",overwrite:!0,onUpdate:b});let it=s.sel?k.grupos.findIndex(F=>F.id===s.sel):-1;if(k.fantasma){let F=k.u.uSel.value>-.5;k.alvoSel=it,s.sel&&(k.u.uSel.value=it<0?254:it,k.fantasma.visible=k.ver),Ne.to(k.u.uSome,{value:s.sel?1.01:0,duration:.35*ut,ease:"power2.out",overwrite:!0,onUpdate:C,onComplete:()=>{s.sel||(k.u.uSel.value=-1,k.fantasma.visible=!1),C()}}),Ne.to(k.fantasma.material.uniforms.forca,{value:s.sel?1:0,duration:.35*ut,overwrite:!0}),!F&&!s.sel&&(k.u.uSel.value=-1)}}C()}}let C=()=>{f=!0},b=C;function M(K){let ut=Sa[K],B=s.on.size===Sa[s.esp].camadas.length;s.esp=K,s.sel=null;for(let k of[...s.on])ut.camadas.includes(k)||s.on.delete(k);(!s.on.size||B)&&ut.camadas.forEach(k=>s.on.add(k)),g.v=0,v.z=1,v.y=0,dt(),S();for(let k in o)k!==K&&o[k].usado<performance.now()-6e4&&U(k);I()}async function I(){let K=s.esp,ut=["ossos","orgaos","musculos","pele"].filter(B=>B==="pele"||B==="ossos"||s.on.has(B));if((o[K]??(o[K]={grupo:new de,c:{},pedindo:{}})).usado=performance.now(),ut.every(B=>o[K].c[B]))return dt();i.hidden=!1,i.textContent="Carregando o modelo\u2026";try{for(let B of ut){if(s.esp!==K)return;await E(K,B)}}catch(B){console.warn(B.message),o[K]&&(o[K].pedindo={}),s.esp===K&&(i.textContent="O modelo n\xE3o carregou. Escolha o animal de novo para tentar outra vez.");return}s.esp===K&&(i.hidden=!0,dt())}function U(K){let ut=o[K];c.remove(ut.grupo),Object.values(ut.c).forEach(B=>{B.geo.dispose(),B.malha.material.dispose(),B.malha.customDepthMaterial?.dispose(),B.fantasma?.material.dispose(),B.prof?.material.dispose(),B.u.uTab.value.dispose(),B.u.uMeio.value.dispose()}),delete o[K]}function V(K){let ut=Sa[s.esp];K==="tudo"?ut.camadas.forEach(B=>s.on.add(B)):s.on.size===ut.camadas.length&&ut.camadas.length>1?s.on=new Set([K]):s.on.has(K)?s.on.size>1&&s.on.delete(K):s.on.add(K),s.sel&&![...s.on].some(B=>wa[B].some(([,k])=>k===s.sel))&&(s.sel=null),dt(),S(),I()}function G(K){s.sel=s.sel===K?null:K,dt(),S()}let j=K=>{for(let ut of Object.values(o[s.esp]?.c??{})){let B=ut.grupos?.find(k=>k.id===K);if(B&&ut.ver)return B}return null},W=K=>{let ut=Sa[s.esp].nomes?.[K];if(ut)return ut;for(let B in wa){let k=wa[B].find(P=>P[1]===K);if(k)return k[2]}return""},Q=Mt("#anat-camadas [value=ossos] span").textContent,J=Mt("#anat-camadas [value=tudo] b").textContent,at=Mt(".sobre",t),L=innerWidth;addEventListener("resize",()=>{innerWidth!==L&&(L=innerWidth,at.style.minHeight="")});function dt(){s.sel?at.style.minHeight||(at.style.minHeight=at.offsetHeight+"px"):at.style.minHeight="";let K=Sa[s.esp],ut=s.on.size===K.camadas.length,B=s.sel;t.dataset.especie=s.esp,Fe("#anat-especies button").forEach(X=>X.setAttribute("aria-pressed",X.value===s.esp)),Fe("#anat-camadas button").forEach(X=>{X.hidden=X.value!=="tudo"&&!K.camadas.includes(X.value),X.setAttribute("aria-pressed",X.value==="tudo"?ut:!ut&&s.on.has(X.value))});let k=["orgaos","musculos","ossos"].filter(X=>s.on.has(X)),P=o[s.esp]?.c,gt=[];for(let X of k)for(let Y of gm[X].slice(0,9))(P?.[X]?P[X].grupos.some(nt=>nt.id===Y):!/rumen|abomaso/.test(Y)||s.esp==="boi")&&gt.push(Y);let it=k.length>1?Math.ceil(9/k.length):9,F=k.flatMap(X=>gt.filter(Y=>gm[X].includes(Y)).slice(0,it));B&&!F.includes(B)&&F.push(B);let ht=F.join()+s.esp,Ut=Mt("#anat-partes");if(Ut.dataset.chave!==ht){let X=Ut.contains(document.activeElement)&&document.activeElement.value;Ut.dataset.chave=ht,Ut.innerHTML=F.map(Y=>`<button type="button" value="${Y}">${W(Y)}</button>`).join(""),X&&(Fe("button",Ut).find(Y=>Y.value===X)??Mt("button",Ut))?.focus({preventScroll:!0})}Fe("button",Ut).forEach(X=>X.setAttribute("aria-pressed",X.value===B));let[_t,R]=B?K.sobre?.[B]??ev[B]??["Faz parte do "+(wa.musculos.some(X=>X[1]===B)?"sistema muscular":"esqueleto")+"."]:[K.fato];Mt("#anat-camadas [value=ossos] span").textContent=K.ossos??Q,Mt("#anat-camadas [value=tudo] b").textContent=K.nota?"Todas as camadas":J,Mt("#anat-conjunto").textContent=K.camadas.length>2?"Esqueleto, m\xFAsculos e \xF3rg\xE3os juntos":"Esqueleto e \xF3rg\xE3os juntos",Mt("#anat-nome").textContent=B?W(B):K.nome,Mt("#anat-texto").textContent=_t;let T=Mt("#anat-area");T.hidden=!R,R&&(T.value=R,T.textContent="Ver os exames desta \xE1rea");let q=Mt("#anat-nota");q.textContent=B?"":K.nota??"",q.hidden=!q.textContent,C()}let Vt=new Ko,ne=new ot;function et(K){let ut=o[s.esp];if(!ut)return null;let B=e.getBoundingClientRect();l.clearViewOffset(),l.updateMatrixWorld(),Vt.setFromCamera(ne.set((K.clientX-B.left)/B.width*2-1,1-(K.clientY-B.top)/B.height*2),l);let k=null;for(let P of Object.values(ut.c))if(!(!P.sondas||!P.ver))for(let gt of P.sondas){gt.matrixWorld.copy(P.malha.matrixWorld);for(let it of Vt.intersectObject(gt,!1))(!k||it.distance<k.d)&&(P.u.uCorte.value<-1||ut.grupo.worldToLocal(it.point.clone()).x>P.u.uCorte.value)&&(k={d:it.distance,id:P.grupos[gt.userData.grupo].id})}return k?.id??null}Nl(e,{arrastar:(K,ut)=>{v.solto=!1,g.x+=K,g.v=0,v.y=Te(v.y+ut*.7,-.28,.85),h=!0},soltar:K=>{v.solto=!0,g.v=Re.matches?0:K},clicar:K=>{let ut=et(K);ut&&ut!==s.sel?G(ut):s.sel&&G(s.sel)}});let st=K=>{v.z=Te(v.z*K,1,3.4),h=!0},wt=0;e.addEventListener("touchstart",K=>{K.touches.length===2&&(wt=Math.hypot(K.touches[0].clientX-K.touches[1].clientX,K.touches[0].clientY-K.touches[1].clientY))},{passive:!0}),e.addEventListener("touchmove",K=>{if(K.touches.length===2&&wt){K.preventDefault();let ut=Math.hypot(K.touches[0].clientX-K.touches[1].clientX,K.touches[0].clientY-K.touches[1].clientY);st(ut/wt),wt=ut}},{passive:!1}),e.addEventListener("wheel",K=>{K.ctrlKey&&(K.preventDefault(),st(Math.exp(-K.deltaY*.01)))},{passive:!1});let ct=(K,ut)=>Mt(K).addEventListener("click",B=>{let k=B.target.closest("button");k&&ut(k.value)});ct("#anat-especies",M),ct("#anat-camadas",V),ct("#anat-partes",G),ct("#anat-area",r),ct("#anat-controles",K=>{K==="+"||K==="-"?st(K==="+"?1.4:1/1.4):K==="0"?(v.z=1,v.y=0,v.volta=!0):(v.solto=!0,g.v=+K*(Re.matches?0:2.6),Re.matches&&(g.x+=+K*.8))}),dt();let bt=new D,Ot=new De;return{estado:s,get pronto(){return d&&i.hidden},selecionar:G,camada:V,escolher:M,desenhar(K,ut,B){if(document.documentElement.classList.contains("sem-modelo"))return;let k=t.getBoundingClientRect();if(!d){k.top<B*1.6&&k.bottom>0&&x();return}if(k.top>B*4||k.bottom<-B*3){for(let Y in o)o[Y].c.ossos&&!Object.keys(o[Y].pedindo).some(nt=>!o[Y].c[nt])&&(U(Y),d="guardado");return}if(d==="guardado"&&(d=!0,I()),!Dl(k,ut,B))return;let P=e.getBoundingClientRect(),gt=P.width/P.height,it=Re.matches?0:1,F=o[s.esp];if(v.solto){if(g.x+=g.v*K,g.v*=Math.exp(-2.4*K),v.volta){let Y=Math.round(g.x/(Math.PI*2))*Math.PI*2;g.x=it?li(g.x,Y,6,K):Y,g.v=0,Math.abs(g.x-Y)<.002&&(v.volta=!1)}}else v.volta=!1;_.passo(v.y,K),p.passo(v.z,K);let ht=h||!it?0:Te((P.top+P.height/2-B/2)/B,-1,1)*.5;c.rotation.y=Math.PI/2+.42+g.x+(v.prog=li(v.prog??0,ht,5,K)),c.updateMatrixWorld(!0);let Ut=F?.c.ossos?F.alt??(F.alt=F.c.ossos.m.pecas.reduce((Y,nt)=>Math.max(Y,nt[7]),0)*F.esc-F.centro[1]*F.esc):2,_t=s.sel&&j(s.sel);y.set(0,Ut*.49,0),_t&&(bt.copy(_t.meio),c.localToWorld(bt),y.lerp(bt,Te((p.x-1)*.8,0,1))),m.lerp(y,it?1-Math.exp(-7*K):1);let R=Math.tan(l.fov*Math.PI/360),T=Math.max(Ut*1.16/2/R,uh*1.06/2/(R*gt))/p.x+.4,q=Ue.x*.05*it*(v.solto?1:0),X=.1+_.x+Ue.y*.025*it;if(l.position.set(m.x+Math.sin(q)*Math.cos(X)*T,Math.max(.06,m.y+Math.sin(X)*T),m.z+Math.cos(q)*Math.cos(X)*T),l.lookAt(m),l.aspect=gt,l.near=.1,l.setViewOffset(P.width,P.height,k.left-P.left,k.top-P.top,k.width,k.height),u.castShadow&&(f||!Ot.equals(c.matrixWorld))&&(u.shadow.needsUpdate=!0,Ot.copy(c.matrixWorld),f=!1),$t.R.clearDepth(),$t.R.render(a,l),_t){bt.copy(_t.meio),c.localToWorld(bt).project(l);let Y=(bt.x+1)/2*k.width+k.left-P.left,nt=(1-bt.y)/2*k.height+k.top-P.top;n.textContent!==W(_t.id)&&(n.textContent=W(_t.id)),n.style.transform=`translate(${Math.round(Te(Y,10,P.width-150))}px,${Math.round(Te(nt,40,P.height-70))}px)`}n.classList.toggle("visivel",!!_t)}}}function sv(){let r=!1,t=!1,e=null,n=null,i=0;return({zona:s,y:o,t:a})=>{(n===null||Math.abs(o-n)>.5)&&(n=o,i=a);let l=a-i;return s?t?r?e===null?l>250&&(e=o):o-e>24?r=!1:e=Math.min(e,o):l>1600&&(r=!0,e=o):(r=t=!0,e=null):(r=t=!1,e=null),r}}function ov(r){let t=r.querySelector("strong"),e=r.querySelector("span"),n=r.querySelector("svg"),i=[t,e,n],s=sv(),o=null,a=!1,l=()=>Ne.set(i,{opacity:0,y:Re.matches?0:12});l();function c(){if(o?.kill(),Re.matches){Ne.set(i,{y:0}),o=Ne.timeline().to(i,{opacity:1,duration:.3,ease:"none"});return}let d=Ne.timeline({repeat:-1,repeatDelay:.35,defaults:{ease:"sine.inOut"}}).to(n,{y:6,duration:1.1},0).to(e,{opacity:.68,duration:1.1},0).to(n,{y:0,duration:1.6},1.1).to(e,{opacity:1,duration:1.6},1.1);o=Ne.timeline({defaults:{opacity:1,y:0,ease:"power2.out"}}).to(t,{duration:1.2},0).to(e,{duration:1},.25).to(n,{duration:1},.4).add(d,1.6)}function u(){o?.kill(),o=Ne.timeline({onComplete:l}).to(i,{opacity:0,duration:Re.matches?.2:.5,ease:"power1.out"})}return Re.addEventListener("change",()=>{a?c():(o?.kill(),l())}),(d,f)=>{let h=s({zona:d,y:scrollY,t:f})||r.matches(":focus-visible");h!==a&&(a=h,r.classList.toggle("vista",h),h?c():u())}}Ne.registerPlugin(be);var po=document.documentElement,hh=Mt("#jornada"),EA=Fe("#pontos button"),Yl=null,ci=null,_m=r=>{Yl?Yl.scrollTo(r,{duration:1.6}):scrollTo({top:r,behavior:"auto"})};function cv(r){uo()?_m(hh.offsetTop+Vr[r]/ju*(hh.offsetHeight-innerHeight)):Fe(".cap")[r].scrollIntoView()}function AA(){Fe("[data-cap]").forEach(r=>r.addEventListener("click",t=>{t.preventDefault(),cv(+r.dataset.cap)})),Fe('a[href^="#"]:not([data-cap])').forEach(r=>r.addEventListener("click",t=>{let e=Mt(r.getAttribute("href"));!e||!uo()||(t.preventDefault(),_m(e.getBoundingClientRect().top+scrollY-(e.id==="topo"?0:60)),e.tabIndex=-1,e.focus({preventScroll:!0}))}))}function av(){ci?.scrollTrigger?.kill(),ci?.kill();let r=Fe(".cap"),t=s=>[...s.querySelectorAll(".sobe")];Ne.set(r,{clearProps:"all"}),r.forEach(s=>Ne.set(t(s),{clearProps:"opacity,transform,clipPath"})),ci=Ne.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:hh,start:"top top",end:"bottom bottom",scrub:Re.matches?!0:.35}}),vx(ci,fr()&&innerHeight>520),ci.to({},{duration:.001},ju-.001),r.forEach((s,o)=>{let[a,l]=um[o],c=t(s),u=c.filter(f=>f.matches("h1, h2")),d=c.filter(f=>!f.matches("h1, h2"));a!==null&&(s.id!=="bichos"&&ci.fromTo(s,{autoAlpha:0},{autoAlpha:1,duration:.05},a),u.length&&ci.fromTo(u,{clipPath:"inset(0% -5% 100% -5%)",y:70},{clipPath:"inset(-12% -5% -25% -5%)",y:0,duration:.34,ease:"power3.out"},a),d.length&&ci.fromTo(d,{opacity:0,y:26},{opacity:1,y:0,duration:.24,stagger:.04,ease:"power3.out"},a+.12)),l!==null&&ci.to(c,{y:(f,h)=>h.id==="nomes-fila"?0:-46,opacity:0,duration:.24,stagger:.02,ease:"power2.in",overwrite:!1},l).to(s,{autoAlpha:0,duration:.05},l+.3)});let e=Mt(".retratos"),n=Fe(".retratos a");Ne.set([e,n],{clearProps:"opacity,transform"}),ci.set("#bichos",{autoAlpha:1},8.15).fromTo(e,{opacity:0},{opacity:1,duration:.5},8.15);let i=Re.matches?0:1;n.forEach((s,o)=>{let a=8.27+[.24,.3,0,.12][o];ci.fromTo(s,{opacity:0,x:[-50,-30,0,60][o]*i*(fr()&&o<2?-1:1),y:[30,40,56,34][o]*i,scale:1+.06*i},{opacity:1,x:0,y:[0,4,14,20][o]*i,scale:1,duration:.5,ease:"power2.out"},a).to(s,{y:0,duration:ju-a-.5},a+.5)}),be.refresh()}var lv=-1,uv=null;function CA(r){lt.pos=ci?ci.time():0;let t=Vr.length-1;for(;t>0&&lt.pos<(um[t][0]??0)-.15;)t--;t!==lv&&(lv=t,EA.forEach((i,s)=>s===t?i.setAttribute("aria-current","true"):i.removeAttribute("aria-current")));let e=hh.getBoundingClientRect().bottom,n=e<innerHeight-30;po.classList.toggle("fora",n),po.classList.toggle("retratando",lt.bicho>.3),po.classList.toggle("noite",lt.iris>.62&&!n),uv(lt.pos>=8.8&&!n,r)}$t.leve=fr()||(navigator.hardwareConcurrency??8)<=4||(navigator.deviceMemory??8)<=4;function RA(r){let t=0,e={corte:1.5},n=[()=>{e.corte=1.25},()=>r.menos(),()=>{e.corte=1},()=>{e.corte=.8}];return e.medir=i=>{t=i>.024?t+1:Math.max(0,t-.5),t>45&&n.length&&(t=0,n.shift()(),po.dataset.economia=4-n.length)},e}function PA(){let r=$t.R=new Bc({canvas:Mt("#cena"),antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"});r.toneMapping=Md,r.toneMappingExposure=1.02,r.shadowMap.enabled=!0,r.shadowMap.type=yd,r.autoClear=!1;let t=new Yo(r);return $t.env=t.fromScene(ix(),.008).texture,t.dispose(),r.domElement.addEventListener("webglcontextrestored",()=>{try{if(Date.now()-(+sessionStorage.recarga||0)<6e4)return;sessionStorage.recarga=Date.now()}catch{return}location.reload()}),r}async function IA(){if(!uo())return;try{await Promise.race([Promise.all(['700 60px "Instrument Sans Variable"','450 60px "Newsreader Variable"','500 30px "Cormorant Garamond"','400 16px "Plus Jakarta Sans"'].map(y=>document.fonts.load(y))),new Promise(y=>setTimeout(y,1500))])}catch{}let r=PA(),t=Jx({estado:pn,aoArea:y=>Ki(y)}),e=Kx(),n=tv(),i=rv({aoArea:y=>am(y)}),s=RA(t),o=r.domElement;r.setScissorTest(!0),kr.trocar=t.trocar;let a=()=>fr()?innerHeight>520?"em p\xE9":"deitado":"computador";uv=ov(Mt("#continua")),av();let l=a();addEventListener("resize",()=>{a()!==l&&(l=a(),av())}),Re.matches||(Yl=new ex({lerp:.1}),Yl.on("scroll",be.update));let c=0,u=0,d=0,f=performance.now(),h=0,g=0,_=-1,p=!1;t.preparar().then(()=>{p=!0,f=performance.now()});let m=(y=4)=>ox().then(()=>{_=99}).catch(v=>{console.warn(v.message),y>1&&setTimeout(m,5e3,y-1)});r.setAnimationLoop(y=>{let v=Math.min(.05,Math.max(0,(y-f)/1e3));if(f=y,Yl?.raf(y),CA(y),!p)return;++h>90&&s.medir(v);let x=o.clientWidth,E=o.clientHeight,w=Math.min(devicePixelRatio||1,s.corte);(x!==c||E!==u||w!==d)&&(c=x,u=E,d=w,r.setPixelRatio(w),r.setSize(x,E,!1)),g=li(g,y-Ue.quando<900?1:0,y-Ue.quando<900?6:1.3,v),Ue.x=li(Ue.x,(Ue.tx??0)*g,3.4,v),Ue.y=li(Ue.y,(Ue.ty??0)*g,3.4,v),$t.pintou&&($t.pintou=!1,r.setViewport(0,0,c,u),r.setScissor(0,0,c,u),r.clear()),t.desenhar(v,c,u),po.classList.contains("fora")||e(v),i.desenhar(v,c,u);for(let S of n)S.desenhar(v,c,u);h===1&&(po.classList.add("pronto"),t.entrar()),h===40&&m(),_>0&&h%3===0&&(_=t.construir())})}kr.irPara=cv;kr.irSecao=r=>{uo()?_m(r.getBoundingClientRect().top+scrollY-76):r.scrollIntoView()};gx();AA();mm();setInterval(mm,5e3);IA().catch(r=>{console.warn("3D indispon\xEDvel neste navegador:",r.message),po.classList.remove("com3d"),kr.trocar=null,ci?.scrollTrigger?.kill(),$t.R?.setAnimationLoop(null)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.12.5
   * https://gsap.com
   *
   * @license Copyright 2008-2024, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license or for
   * Club GSAP members, the agreement issued with that membership.
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.12.5
   * https://gsap.com
   *
   * Copyright 2008-2024, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license or for
   * Club GSAP members, the agreement issued with that membership.
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.12.5
   * https://gsap.com
   *
   * @license Copyright 2008-2024, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license or for
   * Club GSAP members, the agreement issued with that membership.
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.12.5
   * https://gsap.com
   *
   * @license Copyright 2008-2024, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license or for
   * Club GSAP members, the agreement issued with that membership.
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
