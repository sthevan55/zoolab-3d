(()=>{var av=Object.defineProperty;var lv=(r,e,t)=>e in r?av(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Je=(r,e,t)=>lv(r,typeof e!="symbol"?e+"":e,t);var cv=0,_m=1,uv=2;var A0=1,gd=2,_r=3,Kr=0,An=1,Fn=2,$r=0,Co=1,xm=2,vm=3,ym=4,_d=5,ws=100,hv=101,fv=102,dv=103,pv=104,xd=200,vd=201,mv=202,gv=203,Gh=204,Wh=205,_v=206,xv=207,vv=208,yv=209,Mv=210,bv=211,Sv=212,wv=213,Tv=214,Xh=0,qh=1,Yh=2,jr=3,$h=4,Zh=5,Jh=6,Kh=7,C0=0,Ev=1,Av=2,Zr=0,Cv=1,Rv=2,Pv=3,Iv=4,Lv=5,Dv=6,yd=7;var R0=300,Lo=301,Do=302,jh=303,Qh=304,Zc=306,Fa=1e3,Es=1001,ef=1002,fi=1003,Uv=1004;var Wl=1005;var bi=1006,lh=1007;var zi=1008;var br=1009,P0=1010,I0=1011,za=1012,Md=1013,As=1014,Si=1015,Er=1016,bd=1017,Sd=1018,Uo=1020,L0=35902,D0=1021,U0=1022,hi=1023,N0=1024,O0=1025,Ro=1026,No=1027,wd=1028,Td=1029,F0=1030,Ed=1031;var Ad=1033,vc=33776,yc=33777,Mc=33778,bc=33779,tf=35840,nf=35841,rf=35842,sf=35843,of=36196,af=37492,lf=37496,cf=37808,uf=37809,hf=37810,ff=37811,df=37812,pf=37813,mf=37814,gf=37815,_f=37816,xf=37817,vf=37818,yf=37819,Mf=37820,bf=37821,Sc=36492,Sf=36494,wf=36495,z0=36283,Tf=36284,Ef=36285,Af=36286;var wc=2300,Cf=2301,ch=2302,Mm=2400,bm=2401,Sm=2402;var Nv=3200,Cd=3201;var B0=0,Ov=1,qr="",Mn="srgb",Xo="srgb-linear",Jc="linear",At="srgb";var oo=7680,k0=7681;var Kc=514;var Tc=519,Fv=512,zv=513,Bv=514,V0=515,kv=516,Vv=517,Hv=518,Gv=519,Rf=35044;var wm="300 es",vr=2e3,Ec=2001,Qr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uh=Math.PI/180,Pf=180/Math.PI;function yr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[r&255]+Tn[r>>8&255]+Tn[r>>16&255]+Tn[r>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function _n(r,e,t){return Math.max(e,Math.min(t,r))}function Wv(r,e){return(r%e+e)%e}function hh(r,e,t){return(1-t)*r+t*e}function Ki(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ct(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ae=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],v=i[4],x=i[7],E=i[2],w=i[5],S=i[8];return s[0]=o*_+a*y+l*E,s[3]=o*p+a*v+l*w,s[6]=o*m+a*x+l*S,s[1]=c*_+u*y+h*E,s[4]=c*p+u*v+h*w,s[7]=c*m+u*x+h*S,s[2]=f*_+d*y+g*E,s[5]=f*p+d*v+g*w,s[8]=f*m+d*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fh.makeScale(e,t)),this}rotate(e){return this.premultiply(fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fh=new st;function H0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ac(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xv(){let r=Ac("canvas");return r.style.display="block",r}var Tm={};function La(r){r in Tm||(Tm[r]=!0,console.warn(r))}function qv(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Yv(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $v(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var gt={enabled:!0,workingColorSpace:Xo,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===At&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(r.r=Po(r.r),r.g=Po(r.g),r.b=Po(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qr?Jc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Mr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Po(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Em=[.64,.33,.3,.6,.15,.06],Am=[.2126,.7152,.0722],Cm=[.3127,.329],Rm=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pm=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt.define({[Xo]:{primaries:Em,whitePoint:Cm,transfer:Jc,toXYZ:Rm,fromXYZ:Pm,luminanceCoefficients:Am,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:Em,whitePoint:Cm,transfer:At,toXYZ:Rm,fromXYZ:Pm,luminanceCoefficients:Am,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}});var ao,If=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ao===void 0&&(ao=Ac("canvas")),ao.width=e.width,ao.height=e.height;let n=ao.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ao}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ac("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Mr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mr(t[n]/255)*255):t[n]=Mr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zv=0,Cc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(dh(i[o].image)):s.push(dh(i[o]))}else s=dh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function dh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?If.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jv=0,Kn=class r extends Qr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Es,i=Es,s=bi,o=zi,a=hi,l=br,c=r.DEFAULT_ANISOTROPY,u=qr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=yr(),this.name="",this.source=new Cc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==R0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fa:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case ef:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fa:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case ef:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=R0;Kn.DEFAULT_ANISOTROPY=1;var Kt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(d+1)/2,E=(m+1)/2,w=(u+f)/4,S=(h+_)/4,C=(g+p)/4;return v>x&&v>E?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=S/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=C/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=S/s,i=C/s),this.set(n,i,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lf=class extends Qr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Kn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Cc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Lf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rc=class extends Kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=fi,this.minFilter=fi,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Df=class extends Kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=fi,this.minFilter=fi,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let E=Math.sqrt(v),w=Math.atan2(E,m*y);p=Math.sin(p*w)/E,a=Math.sin(a*w)/E}let x=a*y;if(l=l*p+f*x,c=c*p+d*x,u=u*p+g*x,h=h*p+_*x,p===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Im.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Im.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ph.copy(this).projectOnVector(e),this.sub(ph)}reflect(e){return this.sub(ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ph=new N,Im=new ji,di=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xl.copy(n.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),ql.subVectors(this.max,Sa),lo.subVectors(e.a,Sa),co.subVectors(e.b,Sa),uo.subVectors(e.c,Sa),kr.subVectors(co,lo),Vr.subVectors(uo,co),_s.subVectors(lo,uo);let t=[0,-kr.z,kr.y,0,-Vr.z,Vr.y,0,-_s.z,_s.y,kr.z,0,-kr.x,Vr.z,0,-Vr.x,_s.z,0,-_s.x,-kr.y,kr.x,0,-Vr.y,Vr.x,0,-_s.y,_s.x,0];return!mh(t,lo,co,uo,ql)||(t=[1,0,0,0,1,0,0,0,1],!mh(t,lo,co,uo,ql))?!1:(Yl.crossVectors(kr,Vr),t=[Yl.x,Yl.y,Yl.z],mh(t,lo,co,uo,ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},fr=[new N,new N,new N,new N,new N,new N,new N,new N],Ni=new N,Xl=new di,lo=new N,co=new N,uo=new N,kr=new N,Vr=new N,_s=new N,Sa=new N,ql=new N,Yl=new N,xs=new N;function mh(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){xs.fromArray(r,s);let a=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),u=n.dot(xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Kv=new di,wa=new N,gh=new N,Qn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(wa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(gh)),this.expandByPoint(wa.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},dr=new N,_h=new N,$l=new N,Hr=new N,xh=new N,Zl=new N,vh=new N,Pc=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){_h.copy(e).add(t).multiplyScalar(.5),$l.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(_h);let s=e.distanceTo(t)*.5,o=-this.direction.dot($l),a=Hr.dot(this.direction),l=-Hr.dot($l),c=Hr.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(_h).addScaledVector($l,f),d}intersectSphere(e,t){dr.subVectors(e.center,this.origin);let n=dr.dot(this.direction),i=dr.dot(dr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,n,i,s){xh.subVectors(t,e),Zl.subVectors(n,e),vh.crossVectors(xh,Zl);let o=this.direction.dot(vh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hr.subVectors(this.origin,e);let l=a*this.direction.dot(Zl.crossVectors(Hr,Zl));if(l<0)return null;let c=a*this.direction.dot(xh.cross(Hr));if(c<0||l+c>o)return null;let u=-a*Hr.dot(vh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class r{constructor(e,t,n,i,s,o,a,l,c,u,h,f,d,g,_,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,f,d,g,_,p)}set(e,t,n,i,s,o,a,l,c,u,h,f,d,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ho.setFromMatrixColumn(e,0).length(),s=1/ho.setFromMatrixColumn(e,1).length(),o=1/ho.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jv,e,Qv)}lookAt(e,t,n){let i=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Gr.crossVectors(n,ci),Gr.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Gr.crossVectors(n,ci)),Gr.normalize(),Jl.crossVectors(ci,Gr),i[0]=Gr.x,i[4]=Jl.x,i[8]=ci.x,i[1]=Gr.y,i[5]=Jl.y,i[9]=ci.y,i[2]=Gr.z,i[6]=Jl.z,i[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],v=n[7],x=n[11],E=n[15],w=i[0],S=i[4],C=i[8],b=i[12],M=i[1],I=i[5],O=i[9],z=i[13],V=i[2],$=i[6],W=i[10],ne=i[14],Z=i[3],le=i[7],L=i[11],pe=i[15];return s[0]=o*w+a*M+l*V+c*Z,s[4]=o*S+a*I+l*$+c*le,s[8]=o*C+a*O+l*W+c*L,s[12]=o*b+a*z+l*ne+c*pe,s[1]=u*w+h*M+f*V+d*Z,s[5]=u*S+h*I+f*$+d*le,s[9]=u*C+h*O+f*W+d*L,s[13]=u*b+h*z+f*ne+d*pe,s[2]=g*w+_*M+p*V+m*Z,s[6]=g*S+_*I+p*$+m*le,s[10]=g*C+_*O+p*W+m*L,s[14]=g*b+_*z+p*ne+m*pe,s[3]=y*w+v*M+x*V+E*Z,s[7]=y*S+v*I+x*$+E*le,s[11]=y*C+v*O+x*W+E*L,s[15]=y*b+v*z+x*ne+E*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+s*l*h-i*c*h-s*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+s*o*f-i*o*d+i*c*u-s*l*u)+p*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+m*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=h*p*c-_*f*c+_*l*d-a*p*d-h*l*m+a*f*m,v=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,x=u*_*c-g*h*c+g*a*d-o*_*d-u*a*m+o*h*m,E=g*h*l-u*_*l-g*a*f+o*_*f+u*a*p-o*h*p,w=t*y+n*v+i*x+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=y*S,e[1]=(_*f*s-h*p*s-_*i*d+n*p*d+h*i*m-n*f*m)*S,e[2]=(a*p*s-_*l*s+_*i*c-n*p*c-a*i*m+n*l*m)*S,e[3]=(h*l*s-a*f*s-h*i*c+n*f*c+a*i*d-n*l*d)*S,e[4]=v*S,e[5]=(u*p*s-g*f*s+g*i*d-t*p*d-u*i*m+t*f*m)*S,e[6]=(g*l*s-o*p*s-g*i*c+t*p*c+o*i*m-t*l*m)*S,e[7]=(o*f*s-u*l*s+u*i*c-t*f*c-o*i*d+t*l*d)*S,e[8]=x*S,e[9]=(g*h*s-u*_*s-g*n*d+t*_*d+u*n*m-t*h*m)*S,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*m+t*a*m)*S,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*S,e[12]=E*S,e[13]=(u*_*i-g*h*i+g*n*f-t*_*f-u*n*p+t*h*p)*S,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*p-t*a*p)*S,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,_=o*u,p=o*h,m=a*h,y=l*c,v=l*u,x=l*h,E=n.x,w=n.y,S=n.z;return i[0]=(1-(_+m))*E,i[1]=(d+x)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(d-x)*w,i[5]=(1-(f+m))*w,i[6]=(p+y)*w,i[7]=0,i[8]=(g+v)*S,i[9]=(p-y)*S,i[10]=(1-(f+_))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ho.set(i[0],i[1],i[2]).length(),o=ho.set(i[4],i[5],i[6]).length(),a=ho.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Oi.copy(this);let c=1/s,u=1/o,h=1/a;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=h,Oi.elements[9]*=h,Oi.elements[10]*=h,t.setFromRotationMatrix(Oi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=vr){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===vr)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ec)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=vr){let l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-s),f=(t+e)*c,d=(n+i)*u,g,_;if(a===vr)g=(o+s)*h,_=-2*h;else if(a===Ec)g=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ho=new N,Oi=new Tt,jv=new N(0,0,0),Qv=new N(1,1,1),Gr=new N,Jl=new N,ci=new N,Lm=new Tt,Dm=new ji,Qi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(_n(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dm.setFromEuler(this),this.setFromQuaternion(Dm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ey=0,Um=new N,fo=new ji,pr=new Tt,Kl=new N,Ta=new N,ty=new N,ny=new ji,Nm=new N(1,0,0),Om=new N(0,1,0),Fm=new N(0,0,1),zm={type:"added"},iy={type:"removed"},po={type:"childadded",child:null},yh={type:"childremoved",child:null},jt=class r extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new N,t=new Qi,n=new ji,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Tt},normalMatrix:{value:new st}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(Nm,e)}rotateY(e){return this.rotateOnAxis(Om,e)}rotateZ(e){return this.rotateOnAxis(Fm,e)}translateOnAxis(e,t){return Um.copy(e).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nm,e)}translateY(e){return this.translateOnAxis(Om,e)}translateZ(e){return this.translateOnAxis(Fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kl.copy(e):Kl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(Ta,Kl,this.up):pr.lookAt(Kl,Ta,this.up),this.quaternion.setFromRotationMatrix(pr),i&&(pr.extractRotation(i.matrixWorld),fo.setFromRotationMatrix(pr),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zm),po.child=e,this.dispatchEvent(po),po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iy),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zm),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,ty),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,ny,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};jt.DEFAULT_UP=new N(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new N,mr=new N,Mh=new N,gr=new N,mo=new N,go=new N,Bm=new N,bh=new N,Sh=new N,wh=new N,Th=new Kt,Eh=new Kt,Ah=new Kt,Yr=class r{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fi.subVectors(e,t),i.cross(Fi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Fi.subVectors(i,t),mr.subVectors(n,t),Mh.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(mr),l=Fi.dot(Mh),c=mr.dot(mr),u=mr.dot(Mh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(o,gr.y),l.addScaledVector(a,gr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Th.setScalar(0),Eh.setScalar(0),Ah.setScalar(0),Th.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,n),Ah.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Th,s.x),o.addScaledVector(Eh,s.y),o.addScaledVector(Ah,s.z),o}static isFrontFacing(e,t,n,i){return Fi.subVectors(n,t),mr.subVectors(e,t),Fi.cross(mr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Fi.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;mo.subVectors(i,n),go.subVectors(s,n),bh.subVectors(e,n);let l=mo.dot(bh),c=go.dot(bh);if(l<=0&&c<=0)return t.copy(n);Sh.subVectors(e,i);let u=mo.dot(Sh),h=go.dot(Sh);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(mo,o);wh.subVectors(e,s);let d=mo.dot(wh),g=go.dot(wh);if(g>=0&&d<=g)return t.copy(s);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(go,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Bm.subVectors(s,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(Bm,a);let m=1/(p+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(mo,o).addScaledVector(go,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},G0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},jl={h:0,s:0,l:0};function Ch(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=Wv(e,1),t=_n(t,0,1),n=_n(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ch(o,s,e+1/3),this.g=Ch(o,s,e),this.b=Ch(o,s,e-1/3)}return gt.toWorkingColorSpace(this,i),this}setStyle(e,t=Mn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=G0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return gt.fromWorkingColorSpace(En.copy(this),e),Math.round(_n(En.r*255,0,255))*65536+Math.round(_n(En.g*255,0,255))*256+Math.round(_n(En.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(En.copy(this),t);let n=En.r,i=En.g,s=En.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Mn){gt.fromWorkingColorSpace(En.copy(this),e);let t=En.r,n=En.g,i=En.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(jl);let n=hh(Wr.h,jl.h,t),i=hh(Wr.s,jl.s,t),s=hh(Wr.l,jl.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ve;Ve.NAMES=G0;var ry=0,Sr=class extends Qr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=yr(),this.name="",this.blending=Co,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Wh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Co&&(n.blending=this.blending),this.side!==Kr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gh&&(n.blendSrc=this.blendSrc),this.blendDst!==Wh&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pi=class extends Sr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=C0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new N,Ql=new ae,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rf,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rf&&(e.usage=this.usage),e}};var Ic=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lc=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var at=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},sy=0,Mi=new Tt,Rh=new jt,_o=new N,ui=new di,Ea=new di,gn=new N,Ot=class r extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H0(e)?Lc:Ic)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,n){return Mi.makeTranslation(e,t,n),this.applyMatrix4(Mi),this}scale(e,t,n){return Mi.makeScale(e,t,n),this.applyMatrix4(Mi),this}lookAt(e){return Rh.lookAt(e),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ea.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(ui.min,Ea.min),ui.expandByPoint(gn),gn.addVectors(ui.max,Ea.max),ui.expandByPoint(gn)):(ui.expandByPoint(Ea.min),ui.expandByPoint(Ea.max))}ui.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)gn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(gn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gn.fromBufferAttribute(a,c),l&&(_o.fromBufferAttribute(e,c),gn.add(_o)),i=Math.max(i,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new N,l[C]=new N;let c=new N,u=new N,h=new N,f=new ae,d=new ae,g=new ae,_=new N,p=new N;function m(C,b,M){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[C].add(_),a[b].add(_),a[M].add(_),l[C].add(p),l[b].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,b=y.length;C<b;++C){let M=y[C],I=M.start,O=M.count;for(let z=I,V=I+O;z<V;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new N,x=new N,E=new N,w=new N;function S(C){E.fromBufferAttribute(i,C),w.copy(E);let b=a[C];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(w,b);let I=x.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,b=y.length;C<b;++C){let M=y[C],I=M.start,O=M.count;for(let z=I,V=I+O;z<V;z+=3)S(e.getX(z+0)),S(e.getX(z+1)),S(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Et(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},km=new Tt,vs=new Pc,ec=new Qn,Vm=new N,tc=new N,nc=new N,ic=new N,Ph=new N,rc=new N,Hm=new N,sc=new N,rt=class extends jt{constructor(e=new Ot,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){rc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Ph.fromBufferAttribute(h,e),o?rc.addScaledVector(Ph,u):rc.addScaledVector(Ph.sub(t),u))}t.add(rc)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(ec.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ec,Vm)===null||vs.origin.distanceToSquared(Vm)>(e.far-e.near)**2))&&(km.copy(s).invert(),vs.copy(e.ray).applyMatrix4(km),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,E=v;x<E;x+=3){let w=a.getX(x),S=a.getX(x+1),C=a.getX(x+2);i=oc(this,m,e,n,c,u,h,w,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);i=oc(this,o,e,n,c,u,h,y,v,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,E=v;x<E;x+=3){let w=x,S=x+1,C=x+2;i=oc(this,m,e,n,c,u,h,w,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let y=p,v=p+1,x=p+2;i=oc(this,o,e,n,c,u,h,y,v,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function oy(r,e,t,n,i,s,o,a){let l;if(e.side===An?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Kr,a),l===null)return null;sc.copy(a),sc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(sc);return c<t.near||c>t.far?null:{distance:c,point:sc.clone(),object:r}}function oc(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,tc),r.getVertexPosition(l,nc),r.getVertexPosition(c,ic);let u=oy(r,e,t,n,tc,nc,ic,Hm);if(u){let h=new N;Yr.getBarycoord(Hm,tc,nc,ic,h),i&&(u.uv=Yr.getInterpolatedAttribute(i,a,l,c,h,new ae)),s&&(u.uv1=Yr.getInterpolatedAttribute(s,a,l,c,h,new ae)),o&&(u.normal=Yr.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Yr.getNormal(tc,nc,ic,f.normal),u.face=f,u.barycoord=h}return u}var Cs=class r extends Ot{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function g(_,p,m,y,v,x,E,w,S,C,b){let M=x/S,I=E/C,O=x/2,z=E/2,V=w/2,$=S+1,W=C+1,ne=0,Z=0,le=new N;for(let L=0;L<W;L++){let pe=L*I-z;for(let Be=0;Be<$;Be++){let et=Be*M-O;le[_]=et*y,le[p]=pe*v,le[m]=V,c.push(le.x,le.y,le.z),le[_]=0,le[p]=0,le[m]=w>0?1:-1,u.push(le.x,le.y,le.z),h.push(Be/S),h.push(1-L/C),ne+=1}}for(let L=0;L<C;L++)for(let pe=0;pe<S;pe++){let Be=f+pe+$*L,et=f+pe+$*(L+1),Q=f+(pe+1)+$*(L+1),ce=f+(pe+1)+$*L;l.push(Be,et,ce),l.push(et,Q,ce),Z+=6}a.addGroup(d,Z,b),d+=Z,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Oo(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function On(r){let e={};for(let t=0;t<r.length;t++){let n=Oo(r[t]);for(let i in n)e[i]=n[i]}return e}function ay(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function W0(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var ly={clone:Oo,merge:On},cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Sr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cy,this.fragmentShader=uy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oo(e.uniforms),this.uniformsGroups=ay(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Dc=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=vr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xr=new N,Gm=new ae,Wm=new ae,rn=class extends Dc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pf*2*Math.atan(Math.tan(uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,Gm,Wm),t.subVectors(Wm,Gm)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uh*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xo=-90,vo=1,Uf=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(xo,vo,e,t);i.layers=this.layers,this.add(i);let s=new rn(xo,vo,e,t);s.layers=this.layers,this.add(s);let o=new rn(xo,vo,e,t);o.layers=this.layers,this.add(o);let a=new rn(xo,vo,e,t);a.layers=this.layers,this.add(a);let l=new rn(xo,vo,e,t);l.layers=this.layers,this.add(l);let c=new rn(xo,vo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===vr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ec)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Uc=class extends Kn{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Lo,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nf=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Uc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Cs(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:Oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:$r});s.uniforms.tEquirect.value=t;let o=new rt(i,s),a=t.minFilter;return t.minFilter===zi&&(t.minFilter=bi),new Uf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Ih=new N,hy=new N,fy=new st,xr=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ih.subVectors(n,t).cross(hy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ih),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fy.getNormalMatrix(e),i=this.coplanarPoint(Ih).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Qn,ac=new N,ka=class{constructor(e=new xr,t=new xr,n=new xr,i=new xr,s=new xr,o=new xr){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vr){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],f=i[7],d=i[8],g=i[9],_=i[10],p=i[11],m=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,p-d,x-m).normalize(),n[1].setComponents(l+s,f+c,p+d,x+m).normalize(),n[2].setComponents(l+o,f+u,p+g,x+y).normalize(),n[3].setComponents(l-o,f-u,p-g,x-y).normalize(),n[4].setComponents(l-a,f-h,p-_,x-v).normalize(),t===vr)n[5].setComponents(l+a,f+h,p+_,x+v).normalize();else if(t===Ec)n[5].setComponents(a,h,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ac.x=i.normal.x>0?e.max.x:e.min.x,ac.y=i.normal.y>0?e.max.y:e.min.y,ac.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ac)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function X0(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function dy(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Wt=class r extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let v=0;v<c;v++){let x=v*h-s;g.push(x,-y,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let v=y+c*m,x=y+c*(m+1),E=y+1+c*(m+1),w=y+1+c*m;d.push(v,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},py=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,my=`#ifdef USE_ALPHAHASH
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
#endif`,gy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_y=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yy=`#ifdef USE_AOMAP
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
#endif`,My=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,by=`#ifdef USE_BATCHING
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
#endif`,Sy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ty=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ey=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ay=`#ifdef USE_IRIDESCENCE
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
#endif`,Cy=`#ifdef USE_BUMPMAP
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
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fy=`#define PI 3.141592653589793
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
} // validated`,zy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,By=`vec3 transformedNormal = objectNormal;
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
#endif`,ky=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$y=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,Ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t1=`#ifdef USE_GRADIENTMAP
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
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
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
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h1=`PhysicalMaterial material;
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
#endif`,f1=`struct PhysicalMaterial {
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
}`,d1=`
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
#endif`,p1=`#if defined( RE_IndirectDiffuse )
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S1=`#if defined( USE_POINTS_UV )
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
#endif`,w1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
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
#endif`,P1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,O1=`#ifdef USE_NORMALMAP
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
#endif`,F1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j1=`float getShadowMask() {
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
}`,Q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eM=`#ifdef USE_SKINNING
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
#endif`,tM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nM=`#ifdef USE_SKINNING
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
#endif`,iM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aM=`#ifdef USE_TRANSMISSION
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
#endif`,lM=`#ifdef USE_TRANSMISSION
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pM=`uniform sampler2D t2D;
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
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vM=`#include <common>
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
}`,yM=`#if DEPTH_PACKING == 3200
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
}`,MM=`#define DISTANCE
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
}`,bM=`#define DISTANCE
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TM=`uniform float scale;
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
}`,EM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,CM=`uniform vec3 diffuse;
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
}`,RM=`#define LAMBERT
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
}`,PM=`#define LAMBERT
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
}`,IM=`#define MATCAP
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
}`,LM=`#define MATCAP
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
}`,DM=`#define NORMAL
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
}`,UM=`#define NORMAL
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
}`,NM=`#define PHONG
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
}`,OM=`#define PHONG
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
}`,FM=`#define STANDARD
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
}`,zM=`#define STANDARD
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
}`,BM=`#define TOON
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
}`,kM=`#define TOON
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
}`,VM=`uniform float size;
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
}`,HM=`uniform vec3 diffuse;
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
}`,GM=`#include <common>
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
}`,WM=`uniform vec3 color;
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
}`,XM=`uniform float rotation;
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
}`,qM=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:py,alphahash_pars_fragment:my,alphamap_fragment:gy,alphamap_pars_fragment:_y,alphatest_fragment:xy,alphatest_pars_fragment:vy,aomap_fragment:yy,aomap_pars_fragment:My,batching_pars_vertex:by,batching_vertex:Sy,begin_vertex:wy,beginnormal_vertex:Ty,bsdfs:Ey,iridescence_fragment:Ay,bumpmap_pars_fragment:Cy,clipping_planes_fragment:Ry,clipping_planes_pars_fragment:Py,clipping_planes_pars_vertex:Iy,clipping_planes_vertex:Ly,color_fragment:Dy,color_pars_fragment:Uy,color_pars_vertex:Ny,color_vertex:Oy,common:Fy,cube_uv_reflection_fragment:zy,defaultnormal_vertex:By,displacementmap_pars_vertex:ky,displacementmap_vertex:Vy,emissivemap_fragment:Hy,emissivemap_pars_fragment:Gy,colorspace_fragment:Wy,colorspace_pars_fragment:Xy,envmap_fragment:qy,envmap_common_pars_fragment:Yy,envmap_pars_fragment:$y,envmap_pars_vertex:Zy,envmap_physical_pars_fragment:o1,envmap_vertex:Jy,fog_vertex:Ky,fog_pars_vertex:jy,fog_fragment:Qy,fog_pars_fragment:e1,gradientmap_pars_fragment:t1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:r1,lights_pars_begin:s1,lights_toon_fragment:a1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:u1,lights_physical_fragment:h1,lights_physical_pars_fragment:f1,lights_fragment_begin:d1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:x1,logdepthbuf_vertex:v1,map_fragment:y1,map_pars_fragment:M1,map_particle_fragment:b1,map_particle_pars_fragment:S1,metalnessmap_fragment:w1,metalnessmap_pars_fragment:T1,morphinstance_vertex:E1,morphcolor_vertex:A1,morphnormal_vertex:C1,morphtarget_pars_vertex:R1,morphtarget_vertex:P1,normal_fragment_begin:I1,normal_fragment_maps:L1,normal_pars_fragment:D1,normal_pars_vertex:U1,normal_vertex:N1,normalmap_pars_fragment:O1,clearcoat_normal_fragment_begin:F1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:B1,iridescence_pars_fragment:k1,opaque_fragment:V1,packing:H1,premultiplied_alpha_fragment:G1,project_vertex:W1,dithering_fragment:X1,dithering_pars_fragment:q1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:J1,shadowmap_vertex:K1,shadowmask_pars_fragment:j1,skinbase_vertex:Q1,skinning_pars_vertex:eM,skinning_vertex:tM,skinnormal_vertex:nM,specularmap_fragment:iM,specularmap_pars_fragment:rM,tonemapping_fragment:sM,tonemapping_pars_fragment:oM,transmission_fragment:aM,transmission_pars_fragment:lM,uv_pars_fragment:cM,uv_pars_vertex:uM,uv_vertex:hM,worldpos_vertex:fM,background_vert:dM,background_frag:pM,backgroundCube_vert:mM,backgroundCube_frag:gM,cube_vert:_M,cube_frag:xM,depth_vert:vM,depth_frag:yM,distanceRGBA_vert:MM,distanceRGBA_frag:bM,equirect_vert:SM,equirect_frag:wM,linedashed_vert:TM,linedashed_frag:EM,meshbasic_vert:AM,meshbasic_frag:CM,meshlambert_vert:RM,meshlambert_frag:PM,meshmatcap_vert:IM,meshmatcap_frag:LM,meshnormal_vert:DM,meshnormal_frag:UM,meshphong_vert:NM,meshphong_frag:OM,meshphysical_vert:FM,meshphysical_frag:zM,meshtoon_vert:BM,meshtoon_frag:kM,points_vert:VM,points_frag:HM,shadow_vert:GM,shadow_frag:WM,sprite_vert:XM,sprite_frag:qM},Ue={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ji={basic:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:On([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:On([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ve(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:On([Ue.points,Ue.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:On([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:On([Ue.common,Ue.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:On([Ue.sprite,Ue.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:On([Ue.common,Ue.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:On([Ue.lights,Ue.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Ji.physical={uniforms:On([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var lc={r:0,b:0,g:0},Ms=new Qi,YM=new Tt;function $M(r,e,t,n,i,s,o){let a=new Ve(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1,x=g(y);x===null?m(a,l):x&&x.isColor&&(m(x,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===Zc)?(u===void 0&&(u=new rt(new Cs(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Oo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ms.copy(v.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(YM.makeRotationFromEuler(Ms)),u.material.toneMapped=gt.getTransfer(x.colorSpace)!==At,(h!==x||f!==x.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,h=x,f=x.version,d=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new rt(new Wt(2,2),new hn({name:"BackgroundMaterial",uniforms:Oo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=gt.getTransfer(x.colorSpace)!==At,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(lc,W0(r)),n.buffers.color.setClear(lc.r,lc.g,lc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p}}function ZM(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(M,I,O,z,V){let $=!1,W=h(z,O,I);s!==W&&(s=W,c(s.object)),$=d(M,z,O,V),$&&g(M,z,O,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(M,I,O,z),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function u(M){return r.deleteVertexArray(M)}function h(M,I,O){let z=O.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let $=V[I.id];$===void 0&&($={},V[I.id]=$);let W=$[z];return W===void 0&&(W=f(l()),$[z]=W),W}function f(M){let I=[],O=[],z=[];for(let V=0;V<t;V++)I[V]=0,O[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,I,O,z){let V=s.attributes,$=I.attributes,W=0,ne=O.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let L=V[Z],pe=$[Z];if(pe===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),L===void 0||L.attribute!==pe||pe&&L.data!==pe.data)return!0;W++}return s.attributesNum!==W||s.index!==z}function g(M,I,O,z){let V={},$=I.attributes,W=0,ne=O.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let L=$[Z];L===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(L=M.instanceColor));let pe={};pe.attribute=L,L&&L.data&&(pe.data=L.data),V[Z]=pe,W++}s.attributes=V,s.attributesNum=W,s.index=z}function _(){let M=s.newAttributes;for(let I=0,O=M.length;I<O;I++)M[I]=0}function p(M){m(M,0)}function m(M,I){let O=s.newAttributes,z=s.enabledAttributes,V=s.attributeDivisors;O[M]=1,z[M]===0&&(r.enableVertexAttribArray(M),z[M]=1),V[M]!==I&&(r.vertexAttribDivisor(M,I),V[M]=I)}function y(){let M=s.newAttributes,I=s.enabledAttributes;for(let O=0,z=I.length;O<z;O++)I[O]!==M[O]&&(r.disableVertexAttribArray(O),I[O]=0)}function v(M,I,O,z,V,$,W){W===!0?r.vertexAttribIPointer(M,I,O,V,$):r.vertexAttribPointer(M,I,O,z,V,$)}function x(M,I,O,z){_();let V=z.attributes,$=O.getAttributes(),W=I.defaultAttributeValues;for(let ne in $){let Z=$[ne];if(Z.location>=0){let le=V[ne];if(le===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let L=le.normalized,pe=le.itemSize,Be=e.get(le);if(Be===void 0)continue;let et=Be.buffer,Q=Be.type,ce=Be.bytesPerElement,Ee=Q===r.INT||Q===r.UNSIGNED_INT||le.gpuType===Md;if(le.isInterleavedBufferAttribute){let oe=le.data,Ae=oe.stride,Ne=le.offset;if(oe.isInstancedInterleavedBuffer){for(let J=0;J<Z.locationSize;J++)m(Z.location+J,oe.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let J=0;J<Z.locationSize;J++)p(Z.location+J);r.bindBuffer(r.ARRAY_BUFFER,et);for(let J=0;J<Z.locationSize;J++)v(Z.location+J,pe/Z.locationSize,Q,L,Ae*ce,(Ne+pe/Z.locationSize*J)*ce,Ee)}else{if(le.isInstancedBufferAttribute){for(let oe=0;oe<Z.locationSize;oe++)m(Z.location+oe,le.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let oe=0;oe<Z.locationSize;oe++)p(Z.location+oe);r.bindBuffer(r.ARRAY_BUFFER,et);for(let oe=0;oe<Z.locationSize;oe++)v(Z.location+oe,pe/Z.locationSize,Q,L,pe*ce,pe/Z.locationSize*oe*ce,Ee)}}else if(W!==void 0){let L=W[ne];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(Z.location,L);break;case 3:r.vertexAttrib3fv(Z.location,L);break;case 4:r.vertexAttrib4fv(Z.location,L);break;default:r.vertexAttrib1fv(Z.location,L)}}}}y()}function E(){C();for(let M in n){let I=n[M];for(let O in I){let z=I[O];for(let V in z)u(z[V].object),delete z[V];delete I[O]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let O in I){let z=I[O];for(let V in z)u(z[V].object),delete z[V];delete I[O]}delete n[M.id]}function S(M){for(let I in n){let O=n[I];if(O[M.id]===void 0)continue;let z=O[M.id];for(let V in z)u(z[V].object),delete z[V];delete O[M.id]}}function C(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function JM(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function KM(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==hi&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let C=S===Er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==br&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Si&&!C)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function jM(r){let e=this,t=null,n=0,i=!1,s=!1,o=new xr,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=r.get(h);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{let y=s?0:n,v=y*4,x=m.clippingState||null;l.value=x,x=u(g,f,v,d);for(let E=0;E!==v;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=d;v!==_;++v,x+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function QM(r){let e=new WeakMap;function t(o,a){return a===jh?o.mapping=Lo:a===Qh&&(o.mapping=Do),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===jh||a===Qh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Nf(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Fo=class extends Dc{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Eo=4,Xm=[.125,.215,.35,.446,.526,.582],Ts=20,Lh=new Fo,qm=new Ve,Dh=null,Uh=0,Nh=0,Oh=!1,Ss=(1+Math.sqrt(5))/2,yo=1/Ss,Ym=[new N(-Ss,yo,0),new N(Ss,yo,0),new N(-yo,0,Ss),new N(yo,0,Ss),new N(0,Ss,-yo),new N(0,Ss,yo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],zo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Dh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dh,Uh,Nh),this._renderer.xr.enabled=Oh,e.scissorTest=!1,cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lo||e.mapping===Do?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Er,format:hi,colorSpace:Xo,depthBuffer:!1},i=$m(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$m(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eb(s)),this._blurMaterial=tb(s,e,t)}return i}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Lh)}_sceneToCubeUV(e,t,n,i){let a=new rn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(qm),u.toneMapping=Zr,u.autoClear=!1;let d=new pi({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),g=new rt(new Cs,d),_=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,_=!0):(d.color.copy(qm),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;cc(i,y*v,m>2?v:0,v,v),u.setRenderTarget(i),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Lo||e.mapping===Do;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;cc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Lh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ym[(i-s-1)%Ym.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new rt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ts-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):Ts;p>Ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ts}`);let m=[],y=0;for(let S=0;S<Ts;++S){let C=S/_,b=Math.exp(-C*C/2);m.push(b),S===0?y+=b:S<p&&(y+=2*b)}for(let S=0;S<m.length;S++)m[S]=m[S]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[i],E=3*x*(i>v-Eo?i-v+Eo:0),w=4*(this._cubeSize-x);cc(t,E,w,3*x,2*x),l.setRenderTarget(t),l.render(h,Lh)}};function eb(r){let e=[],t=[],n=[],i=r,s=r-Eo+1+Xm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Eo?l=Xm[o-r+Eo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*d),v=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let w=0;w<d;w++){let S=w%3*2/3-1,C=w>2?0:-1,b=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];y.set(b,_*g*w),v.set(f,p*g*w);let M=[w,w,w,w,w,w];x.set(M,m*g*w)}let E=new Ot;E.setAttribute("position",new Et(y,_)),E.setAttribute("uv",new Et(v,p)),E.setAttribute("faceIndex",new Et(x,m)),e.push(E),i>Eo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $m(r,e,t){let n=new jn(r,e,t);return n.texture.mapping=Zc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function tb(r,e,t){let n=new Float32Array(Ts),i=new N(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Zm(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rd(),fragmentShader:`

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
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Jm(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$r,depthTest:!1,depthWrite:!1})}function Rd(){return`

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
	`}function nb(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===jh||l===Qh,u=l===Lo||l===Do;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new zo(r)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new zo(r)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ib(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&La("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function rb(r,e,t,n){let i={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],r.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let _=d[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],r.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let y=d.array;_=d.version;for(let v=0,x=y.length;v<x;v+=3){let E=y[v+0],w=y[v+1],S=y[v+2];f.push(E,w,w,S,S,E)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let E=v+0,w=v+1,S=v+2;f.push(E,w,w,S,S,E)}}else return;let p=new(H0(f)?Lc:Ic)(f,1);p.version=_;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function sb(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function h(f,d,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*_[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ob(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ab(r,e,t){let n=new WeakMap,i=new Kt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let b=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*E*4*h),S=new Rc(w,x,E,h);S.type=Si,S.needsUpdate=!0;let C=v*4;for(let M=0;M<h;M++){let I=p[M],O=m[M],z=y[M],V=x*E*4*M;for(let $=0;$<I.count;$++){let W=$*C;d===!0&&(i.fromBufferAttribute(I,$),w[V+W+0]=i.x,w[V+W+1]=i.y,w[V+W+2]=i.z,w[V+W+3]=0),g===!0&&(i.fromBufferAttribute(O,$),w[V+W+4]=i.x,w[V+W+5]=i.y,w[V+W+6]=i.z,w[V+W+7]=0),_===!0&&(i.fromBufferAttribute(z,$),w[V+W+8]=i.x,w[V+W+9]=i.y,w[V+W+10]=i.z,w[V+W+11]=z.itemSize===4?i.w:1)}}f={count:h,texture:S,size:new ae(x,E)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function lb(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Bo=class extends Kn{constructor(e,t,n,i,s,o,a,l,c,u=Ro){if(u!==Ro&&u!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ro&&(n=As),n===void 0&&u===No&&(n=Uo),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:fi,this.minFilter=l!==void 0?l:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},q0=new Kn,Km=new Bo(1,1),Y0=new Rc,$0=new Df,Z0=new Uc,jm=[],Qm=[],e0=new Float32Array(16),t0=new Float32Array(9),n0=new Float32Array(4);function qo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=jm[i];if(s===void 0&&(s=new Float32Array(i),jm[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function fn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function dn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function jc(r,e){let t=Qm[e];t===void 0&&(t=new Int32Array(e),Qm[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function cb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ub(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2fv(this.addr,e),dn(t,e)}}function hb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;r.uniform3fv(this.addr,e),dn(t,e)}}function fb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4fv(this.addr,e),dn(t,e)}}function db(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;n0.set(n),r.uniformMatrix2fv(this.addr,!1,n0),dn(t,n)}}function pb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;t0.set(n),r.uniformMatrix3fv(this.addr,!1,t0),dn(t,n)}}function mb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;e0.set(n),r.uniformMatrix4fv(this.addr,!1,e0),dn(t,n)}}function gb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function _b(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2iv(this.addr,e),dn(t,e)}}function xb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;r.uniform3iv(this.addr,e),dn(t,e)}}function vb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4iv(this.addr,e),dn(t,e)}}function yb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Mb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;r.uniform2uiv(this.addr,e),dn(t,e)}}function bb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;r.uniform3uiv(this.addr,e),dn(t,e)}}function Sb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;r.uniform4uiv(this.addr,e),dn(t,e)}}function wb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Km.compareFunction=V0,s=Km):s=q0,t.setTexture2D(e||s,i)}function Tb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$0,i)}function Eb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Z0,i)}function Ab(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Y0,i)}function Cb(r){switch(r){case 5126:return cb;case 35664:return ub;case 35665:return hb;case 35666:return fb;case 35674:return db;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return _b;case 35668:case 35672:return xb;case 35669:case 35673:return vb;case 5125:return yb;case 36294:return Mb;case 36295:return bb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Rb(r,e){r.uniform1fv(this.addr,e)}function Pb(r,e){let t=qo(e,this.size,2);r.uniform2fv(this.addr,t)}function Ib(r,e){let t=qo(e,this.size,3);r.uniform3fv(this.addr,t)}function Lb(r,e){let t=qo(e,this.size,4);r.uniform4fv(this.addr,t)}function Db(r,e){let t=qo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ub(r,e){let t=qo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Nb(r,e){let t=qo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ob(r,e){r.uniform1iv(this.addr,e)}function Fb(r,e){r.uniform2iv(this.addr,e)}function zb(r,e){r.uniform3iv(this.addr,e)}function Bb(r,e){r.uniform4iv(this.addr,e)}function kb(r,e){r.uniform1uiv(this.addr,e)}function Vb(r,e){r.uniform2uiv(this.addr,e)}function Hb(r,e){r.uniform3uiv(this.addr,e)}function Gb(r,e){r.uniform4uiv(this.addr,e)}function Wb(r,e,t){let n=this.cache,i=e.length,s=jc(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||q0,s[o])}function Xb(r,e,t){let n=this.cache,i=e.length,s=jc(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$0,s[o])}function qb(r,e,t){let n=this.cache,i=e.length,s=jc(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Z0,s[o])}function Yb(r,e,t){let n=this.cache,i=e.length,s=jc(t,i);fn(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Y0,s[o])}function $b(r){switch(r){case 5126:return Rb;case 35664:return Pb;case 35665:return Ib;case 35666:return Lb;case 35674:return Db;case 35675:return Ub;case 35676:return Nb;case 5124:case 35670:return Ob;case 35667:case 35671:return Fb;case 35668:case 35672:return zb;case 35669:case 35673:return Bb;case 5125:return kb;case 36294:return Vb;case 36295:return Hb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return Xb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Yb}}var Of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cb(t.type)}},Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$b(t.type)}},zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function i0(r,e){r.seq.push(e),r.map[e.id]=e}function Zb(r,e,t){let n=r.name,i=n.length;for(Fh.lastIndex=0;;){let s=Fh.exec(n),o=Fh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){i0(t,c===void 0?new Of(a,r,e):new Ff(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new zf(a),i0(t,h)),t=h}}}var Io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);Zb(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function r0(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Jb=37297,Kb=0;function jb(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var s0=new st;function Qb(r){gt._getMatrix(s0,gt.workingColorSpace,r);let e=`mat3( ${s0.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(r)){case Jc:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function o0(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+jb(r.getShaderSource(e),o)}else return i}function eS(r,e){let t=Qb(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tS(r,e){let t;switch(e){case Cv:t="Linear";break;case Rv:t="Reinhard";break;case Pv:t="Cineon";break;case Iv:t="ACESFilmic";break;case Dv:t="AgX";break;case yd:t="Neutral";break;case Lv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new N;function nS(){gt.getLuminanceCoefficients(uc);let r=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function rS(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sS(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Da(r){return r!==""}function a0(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function l0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bf(r){return r.replace(oS,lS)}var aS=new Map;function lS(r,e){let t=ot[e];if(t===void 0){let n=aS.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bf(t)}var cS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c0(r){return r.replace(cS,uS)}function uS(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function u0(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hS(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===A0?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===gd?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===_r&&(e="SHADOWMAP_TYPE_VSM"),e}function fS(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Lo:case Do:e="ENVMAP_TYPE_CUBE";break;case Zc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function dS(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Do&&(e="ENVMAP_MODE_REFRACTION"),e}function pS(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case C0:e="ENVMAP_BLENDING_MULTIPLY";break;case Ev:e="ENVMAP_BLENDING_MIX";break;case Av:e="ENVMAP_BLENDING_ADD";break}return e}function mS(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gS(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=hS(t),c=fS(t),u=dS(t),h=pS(t),f=mS(t),d=iS(t),g=rS(s),_=i.createProgram(),p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Da).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(p=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zr?"#define TONE_MAPPING":"",t.toneMapping!==Zr?ot.tonemapping_pars_fragment:"",t.toneMapping!==Zr?tS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,eS("linearToOutputTexel",t.outputColorSpace),nS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),o=Bf(o),o=a0(o,t),o=l0(o,t),a=Bf(a),a=a0(a,t),a=l0(a,t),o=c0(o),a=c0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===wm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+p+o,x=y+m+a,E=r0(i,i.VERTEX_SHADER,v),w=r0(i,i.FRAGMENT_SHADER,x);i.attachShader(_,E),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(I){if(r.debug.checkShaderErrors){let O=i.getProgramInfoLog(_).trim(),z=i.getShaderInfoLog(E).trim(),V=i.getShaderInfoLog(w).trim(),$=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,E,w);else{let ne=o0(i,E,"vertex"),Z=o0(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+ne+`
`+Z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||V==="")&&(W=!1);W&&(I.diagnostics={runnable:$,programLog:O,vertexShader:{log:z,prefix:p},fragmentShader:{log:V,prefix:m}})}i.deleteShader(E),i.deleteShader(w),C=new Io(i,_),b=sS(i,_)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Jb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var _S=0,kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vf(e),t.set(e,n)),n}},Vf=class{constructor(e){this.id=_S++,this.code=e,this.usedTimes=0}};function xS(r,e,t,n,i,s,o){let a=new Ba,l=new kf,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,I,O,z){let V=O.fog,$=z.geometry,W=b.isMeshStandardMaterial?O.environment:null,ne=(b.isMeshStandardMaterial?t:e).get(b.envMap||W),Z=ne&&ne.mapping===Zc?ne.image.height:null,le=g[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let L=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pe=L!==void 0?L.length:0,Be=0;$.morphAttributes.position!==void 0&&(Be=1),$.morphAttributes.normal!==void 0&&(Be=2),$.morphAttributes.color!==void 0&&(Be=3);let et,Q,ce,Ee;if(le){let De=Ji[le];et=De.vertexShader,Q=De.fragmentShader}else et=b.vertexShader,Q=b.fragmentShader,l.update(b),ce=l.getVertexShaderID(b),Ee=l.getFragmentShaderID(b);let oe=r.getRenderTarget(),Ae=r.state.buffers.depth.getReversed(),Ne=z.isInstancedMesh===!0,J=z.isBatchedMesh===!0,ue=!!b.map,B=!!b.matcap,k=!!ne,P=!!b.aoMap,me=!!b.lightMap,re=!!b.bumpMap,F=!!b.normalMap,he=!!b.displacementMap,Oe=!!b.emissiveMap,_e=!!b.metalnessMap,R=!!b.roughnessMap,T=b.anisotropy>0,X=b.clearcoat>0,q=b.dispersion>0,Y=b.iridescence>0,ie=b.sheen>0,we=b.transmission>0,ve=T&&!!b.anisotropyMap,Ce=X&&!!b.clearcoatMap,Ye=X&&!!b.clearcoatNormalMap,D=X&&!!b.clearcoatRoughnessMap,ee=Y&&!!b.iridescenceMap,fe=Y&&!!b.iridescenceThicknessMap,xe=ie&&!!b.sheenColorMap,de=ie&&!!b.sheenRoughnessMap,ze=!!b.specularMap,Le=!!b.specularColorMap,qe=!!b.specularIntensityMap,U=we&&!!b.transmissionMap,Me=we&&!!b.thicknessMap,te=!!b.gradientMap,se=!!b.alphaMap,be=b.alphaTest>0,Te=!!b.alphaHash,je=!!b.extensions,ct=Zr;b.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ct=r.toneMapping);let Pt={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:Q,defines:b.defines,customVertexShaderID:ce,customFragmentShaderID:Ee,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:J,batchingColor:J&&z._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&z.instanceColor!==null,instancingMorph:Ne&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?r.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Xo,alphaToCoverage:!!b.alphaToCoverage,map:ue,matcap:B,envMap:k,envMapMode:k&&ne.mapping,envMapCubeUVHeight:Z,aoMap:P,lightMap:me,bumpMap:re,normalMap:F,displacementMap:f&&he,emissiveMap:Oe,normalMapObjectSpace:F&&b.normalMapType===Ov,normalMapTangentSpace:F&&b.normalMapType===B0,metalnessMap:_e,roughnessMap:R,anisotropy:T,anisotropyMap:ve,clearcoat:X,clearcoatMap:Ce,clearcoatNormalMap:Ye,clearcoatRoughnessMap:D,dispersion:q,iridescence:Y,iridescenceMap:ee,iridescenceThicknessMap:fe,sheen:ie,sheenColorMap:xe,sheenRoughnessMap:de,specularMap:ze,specularColorMap:Le,specularIntensityMap:qe,transmission:we,transmissionMap:U,thicknessMap:Me,gradientMap:te,opaque:b.transparent===!1&&b.blending===Co&&b.alphaToCoverage===!1,alphaMap:se,alphaTest:be,alphaHash:Te,combine:b.combine,mapUv:ue&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:me&&_(b.lightMap.channel),bumpMapUv:re&&_(b.bumpMap.channel),normalMapUv:F&&_(b.normalMap.channel),displacementMapUv:he&&_(b.displacementMap.channel),emissiveMapUv:Oe&&_(b.emissiveMap.channel),metalnessMapUv:_e&&_(b.metalnessMap.channel),roughnessMapUv:R&&_(b.roughnessMap.channel),anisotropyMapUv:ve&&_(b.anisotropyMap.channel),clearcoatMapUv:Ce&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:de&&_(b.sheenRoughnessMap.channel),specularMapUv:ze&&_(b.specularMap.channel),specularColorMapUv:Le&&_(b.specularColorMap.channel),specularIntensityMapUv:qe&&_(b.specularIntensityMap.channel),transmissionMapUv:U&&_(b.transmissionMap.channel),thicknessMapUv:Me&&_(b.thicknessMap.channel),alphaMapUv:se&&_(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(F||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(ue||se),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ae,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:ct,decodeVideoTexture:ue&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===At,decodeVideoTextureEmissive:Oe&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===At,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Fn,flipSided:b.side===An,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:je&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&b.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],I;if(M){let O=Ji[M];I=ly.clone(O.uniforms)}else I=b.uniforms;return I}function E(b,M){let I;for(let O=0,z=u.length;O<z;O++){let V=u[O];if(V.cacheKey===M){I=V,++I.usedTimes;break}}return I===void 0&&(I=new gS(r,M,b,s),u.push(I)),I}function w(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function S(b){l.remove(b)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:u,dispose:C}}function vS(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function yS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function h0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function f0(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,_,p){let m=r[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},r[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),e++,m}function a(h,f,d,g,_,p){let m=o(h,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(h,f,d,g,_,p){let m=o(h,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||yS),n.length>1&&n.sort(f||h0),i.length>1&&i.sort(f||h0)}function u(){for(let h=e,f=r.length;h<f;h++){let d=r[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function MS(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new f0,r.set(n,[o])):i>=s.length?(o=new f0,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function bS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ve};break;case"SpotLight":t={position:new N,direction:new N,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new N,halfWidth:new N,halfHeight:new N};break}return r[e.id]=t,t}}}function SS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var wS=0;function TS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function ES(r){let e=new bS,t=SS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,s=new Tt,o=new Tt;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,y=0,v=0,x=0,E=0,w=0,S=0;c.sort(TS);for(let b=0,M=c.length;b<M;b++){let I=c[b],O=I.color,z=I.intensity,V=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=O.r*z,h+=O.g*z,f+=O.b*z;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],z);S++}else if(I.isDirectionalLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,Z=t.get(I);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=W,d++}else if(I.isSpotLight){let W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(O).multiplyScalar(z),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[_]=W;let ne=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,ne.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=ne.matrix,I.castShadow){let Z=t.get(I);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=$,x++}_++}else if(I.isRectAreaLight){let W=e.get(I);W.color.copy(O).multiplyScalar(z),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=W,p++}else if(I.isPointLight){let W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let ne=I.shadow,Z=t.get(I);Z.shadowIntensity=ne.intensity,Z.shadowBias=ne.bias,Z.shadowNormalBias=ne.normalBias,Z.shadowRadius=ne.radius,Z.shadowMapSize=ne.mapSize,Z.shadowCameraNear=ne.camera.near,Z.shadowCameraFar=ne.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(z),W.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[m]=W,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=S,n.version=wS++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0,p=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let v=c[m];if(v.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function d0(r){let e=new ES(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function AS(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new d0(r),e.set(i,[a])):s>=o.length?(a=new d0(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Va=class extends Sr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hf=class extends Sr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},CS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RS=`uniform sampler2D shadow_pass;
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
}`;function PS(r,e,t){let n=new ka,i=new ae,s=new ae,o=new Kt,a=new Va({depthPacking:Cd}),l=new Hf,c={},u=t.maxTextureSize,h={[Kr]:An,[An]:Kr,[Fn]:Fn},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:CS,fragmentShader:RS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new rt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=A0;let m=this.type;this.render=function(w,S,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let b=r.getRenderTarget(),M=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),O=r.state;O.setBlending($r),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=m!==_r&&this.type===_r,V=m===_r&&this.type!==_r;for(let $=0,W=w.length;$<W;$++){let ne=w[$],Z=ne.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let le=Z.getFrameExtents();if(i.multiply(le),s.copy(Z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/le.x),i.x=s.x*le.x,Z.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/le.y),i.y=s.y*le.y,Z.mapSize.y=s.y)),Z.map===null||z===!0||V===!0){let pe=this.type!==_r?{minFilter:fi,magFilter:fi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new jn(i.x,i.y,pe),Z.map.texture.name=ne.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();let L=Z.getViewportCount();for(let pe=0;pe<L;pe++){let Be=Z.getViewport(pe);o.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),O.viewport(o),Z.updateMatrices(ne,pe),n=Z.getFrustum(),x(S,C,Z.camera,ne,this.type)}Z.isPointLightShadow!==!0&&this.type===_r&&y(Z,C),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(b,M,I)};function y(w,S){let C=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new jn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(S,null,C,f,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(S,null,C,d,_,null)}function v(w,S,C,b){let M=null,I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=M.uuid,z=S.uuid,V=c[O];V===void 0&&(V={},c[O]=V);let $=V[z];$===void 0&&($=M.clone(),V[z]=$,S.addEventListener("dispose",E)),M=$}if(M.visible=S.visible,M.wireframe=S.wireframe,b===_r?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:h[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=r.properties.get(M);O.light=C}return M}function x(w,S,C,b,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===_r)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let z=e.update(w),V=w.material;if(Array.isArray(V)){let $=z.groups;for(let W=0,ne=$.length;W<ne;W++){let Z=$[W],le=V[Z.materialIndex];if(le&&le.visible){let L=v(w,le,b,M);w.onBeforeShadow(r,w,S,C,z,L,Z),r.renderBufferDirect(C,null,z,L,w,Z),w.onAfterShadow(r,w,S,C,z,L,Z)}}}else if(V.visible){let $=v(w,V,b,M);w.onBeforeShadow(r,w,S,C,z,$,null),r.renderBufferDirect(C,null,z,$,w,null),w.onAfterShadow(r,w,S,C,z,$,null)}}let O=w.children;for(let z=0,V=O.length;z<V;z++)x(O[z],S,C,b,M)}function E(w){w.target.removeEventListener("dispose",E);for(let C in c){let b=c[C],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var IS={[Xh]:qh,[Yh]:Jh,[$h]:Kh,[jr]:Zh,[qh]:Xh,[Jh]:Yh,[Kh]:$h,[Zh]:jr};function LS(r,e){function t(){let U=!1,Me=new Kt,te=null,se=new Kt(0,0,0,0);return{setMask:function(be){te!==be&&!U&&(r.colorMask(be,be,be,be),te=be)},setLocked:function(be){U=be},setClear:function(be,Te,je,ct,Pt){Pt===!0&&(be*=ct,Te*=ct,je*=ct),Me.set(be,Te,je,ct),se.equals(Me)===!1&&(r.clearColor(be,Te,je,ct),se.copy(Me))},reset:function(){U=!1,te=null,se.set(-1,0,0,0)}}}function n(){let U=!1,Me=!1,te=null,se=null,be=null;return{setReversed:function(Te){if(Me!==Te){let je=e.get("EXT_clip_control");Me?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT);let ct=be;be=null,this.setClear(ct)}Me=Te},getReversed:function(){return Me},setTest:function(Te){Te?oe(r.DEPTH_TEST):Ae(r.DEPTH_TEST)},setMask:function(Te){te!==Te&&!U&&(r.depthMask(Te),te=Te)},setFunc:function(Te){if(Me&&(Te=IS[Te]),se!==Te){switch(Te){case Xh:r.depthFunc(r.NEVER);break;case qh:r.depthFunc(r.ALWAYS);break;case Yh:r.depthFunc(r.LESS);break;case jr:r.depthFunc(r.LEQUAL);break;case $h:r.depthFunc(r.EQUAL);break;case Zh:r.depthFunc(r.GEQUAL);break;case Jh:r.depthFunc(r.GREATER);break;case Kh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}se=Te}},setLocked:function(Te){U=Te},setClear:function(Te){be!==Te&&(Me&&(Te=1-Te),r.clearDepth(Te),be=Te)},reset:function(){U=!1,te=null,se=null,be=null,Me=!1}}}function i(){let U=!1,Me=null,te=null,se=null,be=null,Te=null,je=null,ct=null,Pt=null;return{setTest:function(De){U||(De?oe(r.STENCIL_TEST):Ae(r.STENCIL_TEST))},setMask:function(De){Me!==De&&!U&&(r.stencilMask(De),Me=De)},setFunc:function(De,Ge,tt){(te!==De||se!==Ge||be!==tt)&&(r.stencilFunc(De,Ge,tt),te=De,se=Ge,be=tt)},setOp:function(De,Ge,tt){(Te!==De||je!==Ge||ct!==tt)&&(r.stencilOp(De,Ge,tt),Te=De,je=Ge,ct=tt)},setLocked:function(De){U=De},setClear:function(De){Pt!==De&&(r.clearStencil(De),Pt=De)},reset:function(){U=!1,Me=null,te=null,se=null,be=null,Te=null,je=null,ct=null,Pt=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,E=null,w=null,S=new Ve(0,0,0),C=0,b=!1,M=null,I=null,O=null,z=null,V=null,$=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ne=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=ne>=2);let le=null,L={},pe=r.getParameter(r.SCISSOR_BOX),Be=r.getParameter(r.VIEWPORT),et=new Kt().fromArray(pe),Q=new Kt().fromArray(Be);function ce(U,Me,te,se){let be=new Uint8Array(4),Te=r.createTexture();r.bindTexture(U,Te),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let je=0;je<te;je++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(Me,0,r.RGBA,1,1,se,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(Me+je,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return Te}let Ee={};Ee[r.TEXTURE_2D]=ce(r.TEXTURE_2D,r.TEXTURE_2D,1),Ee[r.TEXTURE_CUBE_MAP]=ce(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[r.TEXTURE_2D_ARRAY]=ce(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ee[r.TEXTURE_3D]=ce(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(r.DEPTH_TEST),o.setFunc(jr),re(!1),F(_m),oe(r.CULL_FACE),P($r);function oe(U){u[U]!==!0&&(r.enable(U),u[U]=!0)}function Ae(U){u[U]!==!1&&(r.disable(U),u[U]=!1)}function Ne(U,Me){return h[U]!==Me?(r.bindFramebuffer(U,Me),h[U]=Me,U===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=Me),U===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=Me),!0):!1}function J(U,Me){let te=d,se=!1;if(U){te=f.get(Me),te===void 0&&(te=[],f.set(Me,te));let be=U.textures;if(te.length!==be.length||te[0]!==r.COLOR_ATTACHMENT0){for(let Te=0,je=be.length;Te<je;Te++)te[Te]=r.COLOR_ATTACHMENT0+Te;te.length=be.length,se=!0}}else te[0]!==r.BACK&&(te[0]=r.BACK,se=!0);se&&r.drawBuffers(te)}function ue(U){return g!==U?(r.useProgram(U),g=U,!0):!1}let B={[ws]:r.FUNC_ADD,[hv]:r.FUNC_SUBTRACT,[fv]:r.FUNC_REVERSE_SUBTRACT};B[dv]=r.MIN,B[pv]=r.MAX;let k={[xd]:r.ZERO,[vd]:r.ONE,[mv]:r.SRC_COLOR,[Gh]:r.SRC_ALPHA,[Mv]:r.SRC_ALPHA_SATURATE,[vv]:r.DST_COLOR,[_v]:r.DST_ALPHA,[gv]:r.ONE_MINUS_SRC_COLOR,[Wh]:r.ONE_MINUS_SRC_ALPHA,[yv]:r.ONE_MINUS_DST_COLOR,[xv]:r.ONE_MINUS_DST_ALPHA,[bv]:r.CONSTANT_COLOR,[Sv]:r.ONE_MINUS_CONSTANT_COLOR,[wv]:r.CONSTANT_ALPHA,[Tv]:r.ONE_MINUS_CONSTANT_ALPHA};function P(U,Me,te,se,be,Te,je,ct,Pt,De){if(U===$r){_===!0&&(Ae(r.BLEND),_=!1);return}if(_===!1&&(oe(r.BLEND),_=!0),U!==_d){if(U!==p||De!==b){if((m!==ws||x!==ws)&&(r.blendEquation(r.FUNC_ADD),m=ws,x=ws),De)switch(U){case Co:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xm:r.blendFunc(r.ONE,r.ONE);break;case vm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ym:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Co:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xm:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case vm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ym:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,v=null,E=null,w=null,S.set(0,0,0),C=0,p=U,b=De}return}be=be||Me,Te=Te||te,je=je||se,(Me!==m||be!==x)&&(r.blendEquationSeparate(B[Me],B[be]),m=Me,x=be),(te!==y||se!==v||Te!==E||je!==w)&&(r.blendFuncSeparate(k[te],k[se],k[Te],k[je]),y=te,v=se,E=Te,w=je),(ct.equals(S)===!1||Pt!==C)&&(r.blendColor(ct.r,ct.g,ct.b,Pt),S.copy(ct),C=Pt),p=U,b=!1}function me(U,Me){U.side===Fn?Ae(r.CULL_FACE):oe(r.CULL_FACE);let te=U.side===An;Me&&(te=!te),re(te),U.blending===Co&&U.transparent===!1?P($r):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let se=U.stencilWrite;a.setTest(se),se&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):Ae(r.SAMPLE_ALPHA_TO_COVERAGE)}function re(U){M!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),M=U)}function F(U){U!==cv?(oe(r.CULL_FACE),U!==I&&(U===_m?r.cullFace(r.BACK):U===uv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ae(r.CULL_FACE),I=U}function he(U){U!==O&&(W&&r.lineWidth(U),O=U)}function Oe(U,Me,te){U?(oe(r.POLYGON_OFFSET_FILL),(z!==Me||V!==te)&&(r.polygonOffset(Me,te),z=Me,V=te)):Ae(r.POLYGON_OFFSET_FILL)}function _e(U){U?oe(r.SCISSOR_TEST):Ae(r.SCISSOR_TEST)}function R(U){U===void 0&&(U=r.TEXTURE0+$-1),le!==U&&(r.activeTexture(U),le=U)}function T(U,Me,te){te===void 0&&(le===null?te=r.TEXTURE0+$-1:te=le);let se=L[te];se===void 0&&(se={type:void 0,texture:void 0},L[te]=se),(se.type!==U||se.texture!==Me)&&(le!==te&&(r.activeTexture(te),le=te),r.bindTexture(U,Me||Ee[U]),se.type=U,se.texture=Me)}function X(){let U=L[le];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ye(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(U){et.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function de(U){Q.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),Q.copy(U))}function ze(U,Me){let te=c.get(Me);te===void 0&&(te=new WeakMap,c.set(Me,te));let se=te.get(U);se===void 0&&(se=r.getUniformBlockIndex(Me,U.name),te.set(U,se))}function Le(U,Me){let se=c.get(Me).get(U);l.get(Me)!==se&&(r.uniformBlockBinding(Me,se,U.__bindingPointIndex),l.set(Me,se))}function qe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},le=null,L={},h={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,E=null,w=null,S=new Ve(0,0,0),C=0,b=!1,M=null,I=null,O=null,z=null,V=null,et.set(0,0,r.canvas.width,r.canvas.height),Q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:Ae,bindFramebuffer:Ne,drawBuffers:J,useProgram:ue,setBlending:P,setMaterial:me,setFlipSided:re,setCullFace:F,setLineWidth:he,setPolygonOffset:Oe,setScissorTest:_e,activeTexture:R,bindTexture:T,unbindTexture:X,compressedTexImage2D:q,compressedTexImage3D:Y,texImage2D:ee,texImage3D:fe,updateUBOMapping:ze,uniformBlockBinding:Le,texStorage2D:Ye,texStorage3D:D,texSubImage2D:ie,texSubImage3D:we,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ce,scissor:xe,viewport:de,reset:qe}}function p0(r,e,t,n){let i=DS(n);switch(t){case D0:return r*e;case N0:return r*e;case O0:return r*e*2;case wd:return r*e/i.components*i.byteLength;case Td:return r*e/i.components*i.byteLength;case F0:return r*e*2/i.components*i.byteLength;case Ed:return r*e*2/i.components*i.byteLength;case U0:return r*e*3/i.components*i.byteLength;case hi:return r*e*4/i.components*i.byteLength;case Ad:return r*e*4/i.components*i.byteLength;case vc:case yc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Mc:case bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nf:case sf:return Math.max(r,16)*Math.max(e,8)/4;case tf:case rf:return Math.max(r,8)*Math.max(e,8)/2;case of:case af:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case lf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case uf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case hf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ff:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case df:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case pf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case mf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case gf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case _f:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case xf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case vf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case yf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Mf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case bf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Sc:case Sf:case wf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case z0:case Tf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ef:case Af:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function DS(r){switch(r){case br:case P0:return{byteLength:1,components:1};case za:case I0:case Er:return{byteLength:2,components:1};case bd:case Sd:return{byteLength:2,components:4};case As:case Md:case Si:return{byteLength:4,components:1};case L0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function US(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return d?new OffscreenCanvas(R,T):Ac("canvas")}function _(R,T,X){let q=1,Y=_e(R);if((Y.width>X||Y.height>X)&&(q=X/Math.max(Y.width,Y.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ie=Math.floor(q*Y.width),we=Math.floor(q*Y.height);h===void 0&&(h=g(ie,we));let ve=T?g(ie,we):h;return ve.width=ie,ve.height=we,ve.getContext("2d").drawImage(R,0,0,ie,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ie+"x"+we+")."),ve}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(R,T,X,q,Y=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ie=T;if(T===r.RED&&(X===r.FLOAT&&(ie=r.R32F),X===r.HALF_FLOAT&&(ie=r.R16F),X===r.UNSIGNED_BYTE&&(ie=r.R8)),T===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(ie=r.R8UI),X===r.UNSIGNED_SHORT&&(ie=r.R16UI),X===r.UNSIGNED_INT&&(ie=r.R32UI),X===r.BYTE&&(ie=r.R8I),X===r.SHORT&&(ie=r.R16I),X===r.INT&&(ie=r.R32I)),T===r.RG&&(X===r.FLOAT&&(ie=r.RG32F),X===r.HALF_FLOAT&&(ie=r.RG16F),X===r.UNSIGNED_BYTE&&(ie=r.RG8)),T===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(ie=r.RG8UI),X===r.UNSIGNED_SHORT&&(ie=r.RG16UI),X===r.UNSIGNED_INT&&(ie=r.RG32UI),X===r.BYTE&&(ie=r.RG8I),X===r.SHORT&&(ie=r.RG16I),X===r.INT&&(ie=r.RG32I)),T===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(ie=r.RGB8UI),X===r.UNSIGNED_SHORT&&(ie=r.RGB16UI),X===r.UNSIGNED_INT&&(ie=r.RGB32UI),X===r.BYTE&&(ie=r.RGB8I),X===r.SHORT&&(ie=r.RGB16I),X===r.INT&&(ie=r.RGB32I)),T===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(ie=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(ie=r.RGBA16UI),X===r.UNSIGNED_INT&&(ie=r.RGBA32UI),X===r.BYTE&&(ie=r.RGBA8I),X===r.SHORT&&(ie=r.RGBA16I),X===r.INT&&(ie=r.RGBA32I)),T===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(ie=r.RGB9_E5),T===r.RGBA){let we=Y?Jc:gt.getTransfer(q);X===r.FLOAT&&(ie=r.RGBA32F),X===r.HALF_FLOAT&&(ie=r.RGBA16F),X===r.UNSIGNED_BYTE&&(ie=we===At?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(ie=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(ie=r.RGB5_A1)}return(ie===r.R16F||ie===r.R32F||ie===r.RG16F||ie===r.RG32F||ie===r.RGBA16F||ie===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(R,T){let X;return R?T===null||T===As||T===Uo?X=r.DEPTH24_STENCIL8:T===Si?X=r.DEPTH32F_STENCIL8:T===za&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===As||T===Uo?X=r.DEPTH_COMPONENT24:T===Si?X=r.DEPTH_COMPONENT32F:T===za&&(X=r.DEPTH_COMPONENT16),X}function E(R,T){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==fi&&R.minFilter!==bi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function w(R){let T=R.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&u.delete(T)}function S(R){let T=R.target;T.removeEventListener("dispose",S),M(T)}function C(R){let T=n.get(R);if(T.__webglInit===void 0)return;let X=R.source,q=f.get(X);if(q){let Y=q[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(R),Object.keys(q).length===0&&f.delete(X)}n.remove(R)}function b(R){let T=n.get(R);r.deleteTexture(T.__webglTexture);let X=R.source,q=f.get(X);delete q[T.__cacheKey],o.memory.textures--}function M(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let Y=0;Y<T.__webglFramebuffer[q].length;Y++)r.deleteFramebuffer(T.__webglFramebuffer[q][Y]);else r.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)r.deleteFramebuffer(T.__webglFramebuffer[q]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=R.textures;for(let q=0,Y=X.length;q<Y;q++){let ie=n.get(X[q]);ie.__webglTexture&&(r.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(X[q])}n.remove(R)}let I=0;function O(){I=0}function z(){let R=I;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),I+=1,R}function V(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function $(R,T){let X=n.get(R);if(R.isVideoTexture&&he(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){let q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(X,R,T);return}}t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+T)}function W(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Q(X,R,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+T)}function ne(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Q(X,R,T);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+T)}function Z(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ce(X,R,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+T)}let le={[Fa]:r.REPEAT,[Es]:r.CLAMP_TO_EDGE,[ef]:r.MIRRORED_REPEAT},L={[fi]:r.NEAREST,[Uv]:r.NEAREST_MIPMAP_NEAREST,[Wl]:r.NEAREST_MIPMAP_LINEAR,[bi]:r.LINEAR,[lh]:r.LINEAR_MIPMAP_NEAREST,[zi]:r.LINEAR_MIPMAP_LINEAR},pe={[Fv]:r.NEVER,[Gv]:r.ALWAYS,[zv]:r.LESS,[V0]:r.LEQUAL,[Bv]:r.EQUAL,[Hv]:r.GEQUAL,[kv]:r.GREATER,[Vv]:r.NOTEQUAL};function Be(R,T){if(T.type===Si&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===bi||T.magFilter===lh||T.magFilter===Wl||T.magFilter===zi||T.minFilter===bi||T.minFilter===lh||T.minFilter===Wl||T.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,le[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,le[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,le[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,L[T.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===fi||T.minFilter!==Wl&&T.minFilter!==zi||T.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function et(R,T){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));let q=T.source,Y=f.get(q);Y===void 0&&(Y={},f.set(q,Y));let ie=V(T);if(ie!==R.__cacheKey){Y[ie]===void 0&&(Y[ie]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),Y[ie].usedTimes++;let we=Y[R.__cacheKey];we!==void 0&&(Y[R.__cacheKey].usedTimes--,we.usedTimes===0&&b(T)),R.__cacheKey=ie,R.__webglTexture=Y[ie].texture}return X}function Q(R,T,X){let q=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=r.TEXTURE_3D);let Y=et(R,T),ie=T.source;t.bindTexture(q,R.__webglTexture,r.TEXTURE0+X);let we=n.get(ie);if(ie.version!==we.__version||Y===!0){t.activeTexture(r.TEXTURE0+X);let ve=gt.getPrimaries(gt.workingColorSpace),Ce=T.colorSpace===qr?null:gt.getPrimaries(T.colorSpace),Ye=T.colorSpace===qr||ve===Ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let D=_(T.image,!1,i.maxTextureSize);D=Oe(T,D);let ee=s.convert(T.format,T.colorSpace),fe=s.convert(T.type),xe=v(T.internalFormat,ee,fe,T.colorSpace,T.isVideoTexture);Be(q,T);let de,ze=T.mipmaps,Le=T.isVideoTexture!==!0,qe=we.__version===void 0||Y===!0,U=ie.dataReady,Me=E(T,D);if(T.isDepthTexture)xe=x(T.format===No,T.type),qe&&(Le?t.texStorage2D(r.TEXTURE_2D,1,xe,D.width,D.height):t.texImage2D(r.TEXTURE_2D,0,xe,D.width,D.height,0,ee,fe,null));else if(T.isDataTexture)if(ze.length>0){Le&&qe&&t.texStorage2D(r.TEXTURE_2D,Me,xe,ze[0].width,ze[0].height);for(let te=0,se=ze.length;te<se;te++)de=ze[te],Le?U&&t.texSubImage2D(r.TEXTURE_2D,te,0,0,de.width,de.height,ee,fe,de.data):t.texImage2D(r.TEXTURE_2D,te,xe,de.width,de.height,0,ee,fe,de.data);T.generateMipmaps=!1}else Le?(qe&&t.texStorage2D(r.TEXTURE_2D,Me,xe,D.width,D.height),U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,D.width,D.height,ee,fe,D.data)):t.texImage2D(r.TEXTURE_2D,0,xe,D.width,D.height,0,ee,fe,D.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Le&&qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,xe,ze[0].width,ze[0].height,D.depth);for(let te=0,se=ze.length;te<se;te++)if(de=ze[te],T.format!==hi)if(ee!==null)if(Le){if(U)if(T.layerUpdates.size>0){let be=p0(de.width,de.height,T.format,T.type);for(let Te of T.layerUpdates){let je=de.data.subarray(Te*be/de.data.BYTES_PER_ELEMENT,(Te+1)*be/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,te,0,0,Te,de.width,de.height,1,ee,je)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,D.depth,ee,de.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,te,xe,de.width,de.height,D.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?U&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,te,0,0,0,de.width,de.height,D.depth,ee,fe,de.data):t.texImage3D(r.TEXTURE_2D_ARRAY,te,xe,de.width,de.height,D.depth,0,ee,fe,de.data)}else{Le&&qe&&t.texStorage2D(r.TEXTURE_2D,Me,xe,ze[0].width,ze[0].height);for(let te=0,se=ze.length;te<se;te++)de=ze[te],T.format!==hi?ee!==null?Le?U&&t.compressedTexSubImage2D(r.TEXTURE_2D,te,0,0,de.width,de.height,ee,de.data):t.compressedTexImage2D(r.TEXTURE_2D,te,xe,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?U&&t.texSubImage2D(r.TEXTURE_2D,te,0,0,de.width,de.height,ee,fe,de.data):t.texImage2D(r.TEXTURE_2D,te,xe,de.width,de.height,0,ee,fe,de.data)}else if(T.isDataArrayTexture)if(Le){if(qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,xe,D.width,D.height,D.depth),U)if(T.layerUpdates.size>0){let te=p0(D.width,D.height,T.format,T.type);for(let se of T.layerUpdates){let be=D.data.subarray(se*te/D.data.BYTES_PER_ELEMENT,(se+1)*te/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,se,D.width,D.height,1,ee,fe,be)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ee,fe,D.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,xe,D.width,D.height,D.depth,0,ee,fe,D.data);else if(T.isData3DTexture)Le?(qe&&t.texStorage3D(r.TEXTURE_3D,Me,xe,D.width,D.height,D.depth),U&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ee,fe,D.data)):t.texImage3D(r.TEXTURE_3D,0,xe,D.width,D.height,D.depth,0,ee,fe,D.data);else if(T.isFramebufferTexture){if(qe)if(Le)t.texStorage2D(r.TEXTURE_2D,Me,xe,D.width,D.height);else{let te=D.width,se=D.height;for(let be=0;be<Me;be++)t.texImage2D(r.TEXTURE_2D,be,xe,te,se,0,ee,fe,null),te>>=1,se>>=1}}else if(ze.length>0){if(Le&&qe){let te=_e(ze[0]);t.texStorage2D(r.TEXTURE_2D,Me,xe,te.width,te.height)}for(let te=0,se=ze.length;te<se;te++)de=ze[te],Le?U&&t.texSubImage2D(r.TEXTURE_2D,te,0,0,ee,fe,de):t.texImage2D(r.TEXTURE_2D,te,xe,ee,fe,de);T.generateMipmaps=!1}else if(Le){if(qe){let te=_e(D);t.texStorage2D(r.TEXTURE_2D,Me,xe,te.width,te.height)}U&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee,fe,D)}else t.texImage2D(r.TEXTURE_2D,0,xe,ee,fe,D);p(T)&&m(q),we.__version=ie.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ce(R,T,X){if(T.image.length!==6)return;let q=et(R,T),Y=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+X);let ie=n.get(Y);if(Y.version!==ie.__version||q===!0){t.activeTexture(r.TEXTURE0+X);let we=gt.getPrimaries(gt.workingColorSpace),ve=T.colorSpace===qr?null:gt.getPrimaries(T.colorSpace),Ce=T.colorSpace===qr||we===ve?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ye=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let se=0;se<6;se++)!Ye&&!D?ee[se]=_(T.image[se],!0,i.maxCubemapSize):ee[se]=D?T.image[se].image:T.image[se],ee[se]=Oe(T,ee[se]);let fe=ee[0],xe=s.convert(T.format,T.colorSpace),de=s.convert(T.type),ze=v(T.internalFormat,xe,de,T.colorSpace),Le=T.isVideoTexture!==!0,qe=ie.__version===void 0||q===!0,U=Y.dataReady,Me=E(T,fe);Be(r.TEXTURE_CUBE_MAP,T);let te;if(Ye){Le&&qe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Me,ze,fe.width,fe.height);for(let se=0;se<6;se++){te=ee[se].mipmaps;for(let be=0;be<te.length;be++){let Te=te[be];T.format!==hi?xe!==null?Le?U&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,0,0,Te.width,Te.height,xe,Te.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,0,0,Te.width,Te.height,xe,de,Te.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be,ze,Te.width,Te.height,0,xe,de,Te.data)}}}else{if(te=T.mipmaps,Le&&qe){te.length>0&&Me++;let se=_e(ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Me,ze,se.width,se.height)}for(let se=0;se<6;se++)if(D){Le?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ee[se].width,ee[se].height,xe,de,ee[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ze,ee[se].width,ee[se].height,0,xe,de,ee[se].data);for(let be=0;be<te.length;be++){let je=te[be].image[se].image;Le?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,0,0,je.width,je.height,xe,de,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,ze,je.width,je.height,0,xe,de,je.data)}}else{Le?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,xe,de,ee[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ze,xe,de,ee[se]);for(let be=0;be<te.length;be++){let Te=te[be];Le?U&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,0,0,xe,de,Te.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,be+1,ze,xe,de,Te.image[se])}}}p(T)&&m(r.TEXTURE_CUBE_MAP),ie.__version=Y.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Ee(R,T,X,q,Y,ie){let we=s.convert(X.format,X.colorSpace),ve=s.convert(X.type),Ce=v(X.internalFormat,we,ve,X.colorSpace),Ye=n.get(T),D=n.get(X);if(D.__renderTarget=T,!Ye.__hasExternalTextures){let ee=Math.max(1,T.width>>ie),fe=Math.max(1,T.height>>ie);Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?t.texImage3D(Y,ie,Ce,ee,fe,T.depth,0,we,ve,null):t.texImage2D(Y,ie,Ce,ee,fe,0,we,ve,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,q,Y,D.__webglTexture,0,re(T)):(Y===r.TEXTURE_2D||Y>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,q,Y,D.__webglTexture,ie),t.bindFramebuffer(r.FRAMEBUFFER,null)}function oe(R,T,X){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let q=T.depthTexture,Y=q&&q.isDepthTexture?q.type:null,ie=x(T.stencilBuffer,Y),we=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ve=re(T);F(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ve,ie,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,ve,ie,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ie,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,we,r.RENDERBUFFER,R)}else{let q=T.textures;for(let Y=0;Y<q.length;Y++){let ie=q[Y],we=s.convert(ie.format,ie.colorSpace),ve=s.convert(ie.type),Ce=v(ie.internalFormat,we,ve,ie.colorSpace),Ye=re(T);X&&F(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye,Ce,T.width,T.height):F(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ye,Ce,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Ce,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ae(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);let Y=q.__webglTexture,ie=re(T);if(T.depthTexture.format===Ro)F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0,ie):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Y,0);else if(T.depthTexture.format===No)F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0,ie):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function Ne(R){let T=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",Y)};q.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=q}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ae(T.__webglFramebuffer,R)}else if(X){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=r.createRenderbuffer(),oe(T.__webglDepthbuffer[q],R,!1);else{let Y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer[q];r.bindRenderbuffer(r.RENDERBUFFER,ie),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),oe(T.__webglDepthbuffer,R,!1);else{let q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,q,r.RENDERBUFFER,Y)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function J(R,T,X){let q=n.get(R);T!==void 0&&Ee(q.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Ne(R)}function ue(R){let T=R.texture,X=n.get(R),q=n.get(T);R.addEventListener("dispose",S);let Y=R.textures,ie=R.isWebGLCubeRenderTarget===!0,we=Y.length>1;if(we||(q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture()),q.__version=T.version,o.memory.textures++),ie){X.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[ve]=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)X.__webglFramebuffer[ve][Ce]=r.createFramebuffer()}else X.__webglFramebuffer[ve]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)X.__webglFramebuffer[ve]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(we)for(let ve=0,Ce=Y.length;ve<Ce;ve++){let Ye=n.get(Y[ve]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&F(R)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ve=0;ve<Y.length;ve++){let Ce=Y[ve];X.__webglColorRenderbuffer[ve]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[ve]);let Ye=s.convert(Ce.format,Ce.colorSpace),D=s.convert(Ce.type),ee=v(Ce.internalFormat,Ye,D,Ce.colorSpace,R.isXRRenderTarget===!0),fe=re(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,fe,ee,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,X.__webglColorRenderbuffer[ve])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),oe(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ie){t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),Be(r.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)Ee(X.__webglFramebuffer[ve][Ce],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ce);else Ee(X.__webglFramebuffer[ve],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(T)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ve=0,Ce=Y.length;ve<Ce;ve++){let Ye=Y[ve],D=n.get(Ye);t.bindTexture(r.TEXTURE_2D,D.__webglTexture),Be(r.TEXTURE_2D,Ye),Ee(X.__webglFramebuffer,R,Ye,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,0),p(Ye)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let ve=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ve=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ve,q.__webglTexture),Be(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)Ee(X.__webglFramebuffer[Ce],R,T,r.COLOR_ATTACHMENT0,ve,Ce);else Ee(X.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,ve,0);p(T)&&m(ve),t.unbindTexture()}R.depthBuffer&&Ne(R)}function B(R){let T=R.textures;for(let X=0,q=T.length;X<q;X++){let Y=T[X];if(p(Y)){let ie=y(R),we=n.get(Y).__webglTexture;t.bindTexture(ie,we),m(ie),t.unbindTexture()}}}let k=[],P=[];function me(R){if(R.samples>0){if(F(R)===!1){let T=R.textures,X=R.width,q=R.height,Y=r.COLOR_BUFFER_BIT,ie=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=n.get(R),ve=T.length>1;if(ve)for(let Ce=0;Ce<T.length;Ce++)t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Y|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Y|=r.STENCIL_BUFFER_BIT)),ve){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);let Ye=n.get(T[Ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ye,0)}r.blitFramebuffer(0,0,X,q,0,0,X,q,Y,r.NEAREST),l===!0&&(k.length=0,P.length=0,k.push(r.COLOR_ATTACHMENT0+Ce),R.depthBuffer&&R.resolveDepthBuffer===!1&&(k.push(ie),P.push(ie),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,P)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,k))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ve)for(let Ce=0;Ce<T.length;Ce++){t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,we.__webglColorRenderbuffer[Ce]);let Ye=n.get(T[Ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,Ye,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function re(R){return Math.min(i.maxSamples,R.samples)}function F(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function he(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Oe(R,T){let X=R.colorSpace,q=R.format,Y=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Xo&&X!==qr&&(gt.getTransfer(X)===At?(q!==hi||Y!==br)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function _e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=W,this.setTexture3D=ne,this.setTextureCube=Z,this.rebindTextures=J,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=F}function NS(r,e){function t(n,i=qr){let s,o=gt.getTransfer(i);if(n===br)return r.UNSIGNED_BYTE;if(n===bd)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Sd)return r.UNSIGNED_SHORT_5_5_5_1;if(n===L0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===P0)return r.BYTE;if(n===I0)return r.SHORT;if(n===za)return r.UNSIGNED_SHORT;if(n===Md)return r.INT;if(n===As)return r.UNSIGNED_INT;if(n===Si)return r.FLOAT;if(n===Er)return r.HALF_FLOAT;if(n===D0)return r.ALPHA;if(n===U0)return r.RGB;if(n===hi)return r.RGBA;if(n===N0)return r.LUMINANCE;if(n===O0)return r.LUMINANCE_ALPHA;if(n===Ro)return r.DEPTH_COMPONENT;if(n===No)return r.DEPTH_STENCIL;if(n===wd)return r.RED;if(n===Td)return r.RED_INTEGER;if(n===F0)return r.RG;if(n===Ed)return r.RG_INTEGER;if(n===Ad)return r.RGBA_INTEGER;if(n===vc||n===yc||n===Mc||n===bc)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===vc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===vc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tf||n===nf||n===rf||n===sf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===tf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===of||n===af||n===lf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===of||n===af)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===lf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cf||n===uf||n===hf||n===ff||n===df||n===pf||n===mf||n===gf||n===_f||n===xf||n===vf||n===yf||n===Mf||n===bf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===cf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ff)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===df)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_f)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bf)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===Sf||n===wf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Sc)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===z0||n===Tf||n===Ef||n===Af)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Sc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Tf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ef)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Af)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Uo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Gf=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},dt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},OS={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(OS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},FS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zS=`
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

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Kn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:FS,fragmentShader:zS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xf=class extends Qr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=new Wf,p=t.getContextAttributes(),m=null,y=null,v=[],x=[],E=new ae,w=null,S=new rn;S.viewport=new Kt;let C=new rn;C.viewport=new Kt;let b=[S,C],M=new Gf,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ce=v[Q];return ce===void 0&&(ce=new Ua,v[Q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Q){let ce=v[Q];return ce===void 0&&(ce=new Ua,v[Q]=ce),ce.getGripSpace()},this.getHand=function(Q){let ce=v[Q];return ce===void 0&&(ce=new Ua,v[Q]=ce),ce.getHandSpace()};function z(Q){let ce=x.indexOf(Q.inputSource);if(ce===-1)return;let Ee=v[ce];Ee!==void 0&&(Ee.update(Q.inputSource,Q.frame,c||o),Ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",$);for(let Q=0;Q<v.length;Q++){let ce=x[Q];ce!==null&&(x[Q]=null,v[Q].disconnect(ce))}I=null,O=null,_.reset(),e.setRenderTarget(m),d=null,f=null,h=null,i=null,y=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0){let ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ce),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new jn(d.framebufferWidth,d.framebufferHeight,{format:hi,type:br,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ce=null,Ee=null,oe=null;p.depth&&(oe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=p.stencil?No:Ro,Ee=p.stencil?Uo:As);let Ae={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=new XRWebGLBinding(i,t),f=h.createProjectionLayer(Ae),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new jn(f.textureWidth,f.textureHeight,{format:hi,type:br,depthTexture:new Bo(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Q){for(let ce=0;ce<Q.removed.length;ce++){let Ee=Q.removed[ce],oe=x.indexOf(Ee);oe>=0&&(x[oe]=null,v[oe].disconnect(Ee))}for(let ce=0;ce<Q.added.length;ce++){let Ee=Q.added[ce],oe=x.indexOf(Ee);if(oe===-1){for(let Ne=0;Ne<v.length;Ne++)if(Ne>=x.length){x.push(Ee),oe=Ne;break}else if(x[Ne]===null){x[Ne]=Ee,oe=Ne;break}if(oe===-1)break}let Ae=v[oe];Ae&&Ae.connect(Ee)}}let W=new N,ne=new N;function Z(Q,ce,Ee){W.setFromMatrixPosition(ce.matrixWorld),ne.setFromMatrixPosition(Ee.matrixWorld);let oe=W.distanceTo(ne),Ae=ce.projectionMatrix.elements,Ne=Ee.projectionMatrix.elements,J=Ae[14]/(Ae[10]-1),ue=Ae[14]/(Ae[10]+1),B=(Ae[9]+1)/Ae[5],k=(Ae[9]-1)/Ae[5],P=(Ae[8]-1)/Ae[0],me=(Ne[8]+1)/Ne[0],re=J*P,F=J*me,he=oe/(-P+me),Oe=he*-P;if(ce.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Oe),Q.translateZ(he),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ae[10]===-1)Q.projectionMatrix.copy(ce.projectionMatrix),Q.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let _e=J+he,R=ue+he,T=re-Oe,X=F+(oe-Oe),q=B*ue/R*_e,Y=k*ue/R*_e;Q.projectionMatrix.makePerspective(T,X,q,Y,_e,R),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function le(Q,ce){ce===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ce.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ce=Q.near,Ee=Q.far;_.texture!==null&&(_.depthNear>0&&(ce=_.depthNear),_.depthFar>0&&(Ee=_.depthFar)),M.near=C.near=S.near=ce,M.far=C.far=S.far=Ee,(I!==M.near||O!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,O=M.far),S.layers.mask=Q.layers.mask|2,C.layers.mask=Q.layers.mask|4,M.layers.mask=S.layers.mask|C.layers.mask;let oe=Q.parent,Ae=M.cameras;le(M,oe);for(let Ne=0;Ne<Ae.length;Ne++)le(Ae[Ne],oe);Ae.length===2?Z(M,S,C):M.projectionMatrix.copy(S.projectionMatrix),L(Q,M,oe)};function L(Q,ce,Ee){Ee===null?Q.matrix.copy(ce.matrixWorld):(Q.matrix.copy(Ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ce.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ce.projectionMatrix),Q.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Pf*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let pe=null;function Be(Q,ce){if(u=ce.getViewerPose(c||o),g=ce,u!==null){let Ee=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let oe=!1;Ee.length!==M.cameras.length&&(M.cameras.length=0,oe=!0);for(let Ne=0;Ne<Ee.length;Ne++){let J=Ee[Ne],ue=null;if(d!==null)ue=d.getViewport(J);else{let k=h.getViewSubImage(f,J);ue=k.viewport,Ne===0&&(e.setRenderTargetTextures(y,k.colorTexture,f.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(y))}let B=b[Ne];B===void 0&&(B=new rn,B.layers.enable(Ne),B.viewport=new Kt,b[Ne]=B),B.matrix.fromArray(J.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(J.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(ue.x,ue.y,ue.width,ue.height),Ne===0&&(M.matrix.copy(B.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),oe===!0&&M.cameras.push(B)}let Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let Ne=h.getDepthInformation(Ee[0]);Ne&&Ne.isValid&&Ne.texture&&_.init(e,Ne,i.renderState)}}for(let Ee=0;Ee<v.length;Ee++){let oe=x[Ee],Ae=v[Ee];oe!==null&&Ae!==void 0&&Ae.update(oe,ce,c||o)}pe&&pe(Q,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let et=new X0;et.setAnimationLoop(Be),this.setAnimationLoop=function(Q){pe=Q},this.dispose=function(){}}},bs=new Qi,BS=new Tt;function kS(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,W0(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),v=y.envMap,x=y.envMapRotation;v&&(p.envMap.value=v,bs.copy(x),bs.x*=-1,bs.y*=-1,bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),p.envMapRotation.value.setFromMatrix4(BS.makeRotationFromEuler(bs)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function VS(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=i[y.id];x===void 0&&(g(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",p));let E=v.program;n.updateUBOMapping(y,E);let w=e.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function u(y){let v=h();y.__bindingPointIndex=v;let x=r.createBuffer(),E=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,E,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=i[y.id],x=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,S=x.length;w<S;w++){let C=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,M=C.length;b<M;b++){let I=C[b];if(d(I,w,b,E)===!0){let O=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],V=0;for(let $=0;$<z.length;$++){let W=z[$],ne=_(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,O+V,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,V),V+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,O,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,v,x,E){let w=y.value,S=v+"_"+x;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let C=E[S];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[S]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){let v=y.uniforms,x=0,E=16;for(let S=0,C=v.length;S<C;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,I=b.length;M<I;M++){let O=b[M],z=Array.isArray(O.value)?O.value:[O.value];for(let V=0,$=z.length;V<$;V++){let W=z[V],ne=_(W),Z=x%E,le=Z%ne.boundary,L=Z+le;x+=le,L!==0&&E-L<ne.storage&&(x+=E-L),O.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=ne.storage}}}let w=x%E;return w>0&&(x+=E-w),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Nc=class{constructor(e={}){let{canvas:t=Xv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=Zr,this.toneMappingExposure=1;let x=this,E=!1,w=0,S=0,C=null,b=-1,M=null,I=new Kt,O=new Kt,z=null,V=new Ve(0),$=0,W=t.width,ne=t.height,Z=1,le=null,L=null,pe=new Kt(0,0,W,ne),Be=new Kt(0,0,W,ne),et=!1,Q=new ka,ce=!1,Ee=!1,oe=new Tt,Ae=new Tt,Ne=new N,J=new Kt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function k(){return C===null?Z:1}let P=n;function me(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),P===null){let H="webgl2";if(P=me(H,A),P===null)throw me(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let re,F,he,Oe,_e,R,T,X,q,Y,ie,we,ve,Ce,Ye,D,ee,fe,xe,de,ze,Le,qe,U;function Me(){re=new ib(P),re.init(),Le=new NS(P,re),F=new KM(P,re,e,Le),he=new LS(P,re),F.reverseDepthBuffer&&f&&he.buffers.depth.setReversed(!0),Oe=new ob(P),_e=new vS,R=new US(P,re,he,_e,F,Le,Oe),T=new QM(x),X=new nb(x),q=new dy(P),qe=new ZM(P,q),Y=new rb(P,q,Oe,qe),ie=new lb(P,Y,q,Oe),xe=new ab(P,F,R),D=new jM(_e),we=new xS(x,T,X,re,F,qe,D),ve=new kS(x,_e),Ce=new MS,Ye=new AS(re),fe=new $M(x,T,X,he,ie,d,l),ee=new PS(x,ie,F),U=new VS(P,Oe,F,he),de=new JM(P,re,Oe),ze=new sb(P,re,Oe),Oe.programs=we.programs,x.capabilities=F,x.extensions=re,x.properties=_e,x.renderLists=Ce,x.shadowMap=ee,x.state=he,x.info=Oe}Me();let te=new Xf(x,P);this.xr=te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=re.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=re.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(W,ne,!1))},this.getSize=function(A){return A.set(W,ne)},this.setSize=function(A,H,K=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,ne=H,t.width=Math.floor(A*Z),t.height=Math.floor(H*Z),K===!0&&(t.style.width=A+"px",t.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(W*Z,ne*Z).floor()},this.setDrawingBufferSize=function(A,H,K){W=A,ne=H,Z=K,t.width=Math.floor(A*K),t.height=Math.floor(H*K),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,H,K,j){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,H,K,j),he.viewport(I.copy(pe).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(Be)},this.setScissor=function(A,H,K,j){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,H,K,j),he.scissor(O.copy(Be).multiplyScalar(Z).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(A){he.setScissorTest(et=A)},this.setOpaqueSort=function(A){le=A},this.setTransparentSort=function(A){L=A},this.getClearColor=function(A){return A.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(A=!0,H=!0,K=!0){let j=0;if(A){let G=!1;if(C!==null){let ye=C.texture.format;G=ye===Ad||ye===Ed||ye===Td}if(G){let ye=C.texture.type,Se=ye===br||ye===As||ye===za||ye===Uo||ye===bd||ye===Sd,Pe=fe.getClearColor(),Fe=fe.getClearAlpha(),Qe=Pe.r,nt=Pe.g,We=Pe.b;Se?(g[0]=Qe,g[1]=nt,g[2]=We,g[3]=Fe,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Qe,_[1]=nt,_[2]=We,_[3]=Fe,P.clearBufferiv(P.COLOR,0,_))}else j|=P.COLOR_BUFFER_BIT}H&&(j|=P.DEPTH_BUFFER_BIT),K&&(j|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ce.dispose(),Ye.dispose(),_e.dispose(),T.dispose(),X.dispose(),ie.dispose(),qe.dispose(),U.dispose(),we.dispose(),te.dispose(),te.removeEventListener("sessionstart",Re),te.removeEventListener("sessionend",$e),ke.stop()};function se(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Oe.autoReset,H=ee.enabled,K=ee.autoUpdate,j=ee.needsUpdate,G=ee.type;Me(),Oe.autoReset=A,ee.enabled=H,ee.autoUpdate=K,ee.needsUpdate=j,ee.type=G}function Te(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function je(A){let H=A.target;H.removeEventListener("dispose",je),ct(H)}function ct(A){Pt(A),_e.remove(A)}function Pt(A){let H=_e.get(A).programs;H!==void 0&&(H.forEach(function(K){we.releaseProgram(K)}),A.isShaderMaterial&&we.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,K,j,G,ye){H===null&&(H=ue);let Se=G.isMesh&&G.matrixWorld.determinant()<0,Pe=ai(A,H,K,j,G);he.setMaterial(j,Se);let Fe=K.index,Qe=1;if(j.wireframe===!0){if(Fe=Y.getWireframeAttribute(K),Fe===void 0)return;Qe=2}let nt=K.drawRange,We=K.attributes.position,it=nt.start*Qe,xt=(nt.start+nt.count)*Qe;ye!==null&&(it=Math.max(it,ye.start*Qe),xt=Math.min(xt,(ye.start+ye.count)*Qe)),Fe!==null?(it=Math.max(it,0),xt=Math.min(xt,Fe.count)):We!=null&&(it=Math.max(it,0),xt=Math.min(xt,We.count));let bt=xt-it;if(bt<0||bt===1/0)return;qe.setup(G,j,Pe,K,Fe);let on,St=de;if(Fe!==null&&(on=q.get(Fe),St=ze,St.setIndex(on)),G.isMesh)j.wireframe===!0?(he.setLineWidth(j.wireframeLinewidth*k()),St.setMode(P.LINES)):St.setMode(P.TRIANGLES);else if(G.isLine){let Ze=j.linewidth;Ze===void 0&&(Ze=1),he.setLineWidth(Ze*k()),G.isLineSegments?St.setMode(P.LINES):G.isLineLoop?St.setMode(P.LINE_LOOP):St.setMode(P.LINE_STRIP)}else G.isPoints?St.setMode(P.POINTS):G.isSprite&&St.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)St.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ze=G._multiDrawStarts,hr=G._multiDrawCounts,wt=G._multiDrawCount,Ui=Fe?q.get(Fe).bytesPerElement:1,so=_e.get(j).currentProgram.getUniforms();for(let li=0;li<wt;li++)so.setValue(P,"_gl_DrawID",li),St.render(Ze[li]/Ui,hr[li])}else if(G.isInstancedMesh)St.renderInstances(it,bt,G.count);else if(K.isInstancedBufferGeometry){let Ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,hr=Math.min(K.instanceCount,Ze);St.renderInstances(it,bt,hr)}else St.render(it,bt)};function De(A,H,K){A.transparent===!0&&A.side===Fn&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,It(A,H,K),A.side=Kr,A.needsUpdate=!0,It(A,H,K),A.side=Fn):It(A,H,K)}this.compile=function(A,H,K=null){K===null&&(K=A),m=Ye.get(K),m.init(H),v.push(m),K.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),A!==K&&A.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let j=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ye=G.material;if(ye)if(Array.isArray(ye))for(let Se=0;Se<ye.length;Se++){let Pe=ye[Se];De(Pe,K,G),j.add(Pe)}else De(ye,K,G),j.add(ye)}),v.pop(),m=null,j},this.compileAsync=function(A,H,K=null){let j=this.compile(A,H,K);return new Promise(G=>{function ye(){if(j.forEach(function(Se){_e.get(Se).currentProgram.isReady()&&j.delete(Se)}),j.size===0){G(A);return}setTimeout(ye,10)}re.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ge=null;function tt(A){Ge&&Ge(A)}function Re(){ke.stop()}function $e(){ke.start()}let ke=new X0;ke.setAnimationLoop(tt),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(A){Ge=A,te.setAnimationLoop(A),A===null?ke.stop():ke.start()},te.addEventListener("sessionstart",Re),te.addEventListener("sessionend",$e),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(H),H=te.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,H,C),m=Ye.get(A,v.length),m.init(H),v.push(m),Ae.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Q.setFromProjectionMatrix(Ae),Ee=this.localClippingEnabled,ce=D.init(this.clippingPlanes,Ee),p=Ce.get(A,y.length),p.init(),y.push(p),te.enabled===!0&&te.isPresenting===!0){let ye=x.xr.getDepthSensingMesh();ye!==null&&Ke(ye,H,-1/0,x.sortObjects)}Ke(A,H,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(le,L),B=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,B&&fe.addToRenderList(p,A),this.info.render.frame++,ce===!0&&D.beginShadows();let K=m.state.shadowsArray;ee.render(K,A,H),ce===!0&&D.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,G=p.transmissive;if(m.setupLights(),H.isArrayCamera){let ye=H.cameras;if(G.length>0)for(let Se=0,Pe=ye.length;Se<Pe;Se++){let Fe=ye[Se];ut(j,G,A,Fe)}B&&fe.render(A);for(let Se=0,Pe=ye.length;Se<Pe;Se++){let Fe=ye[Se];nn(p,A,Fe,Fe.viewport)}}else G.length>0&&ut(j,G,A,H),B&&fe.render(A),nn(p,A,H);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,H),qe.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],ce===!0&&D.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Ke(A,H,K,j){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Q.intersectsSprite(A)){j&&J.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ae);let Se=ie.update(A),Pe=A.material;Pe.visible&&p.push(A,Se,Pe,K,J.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Q.intersectsObject(A))){let Se=ie.update(A),Pe=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),J.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),J.copy(Se.boundingSphere.center)),J.applyMatrix4(A.matrixWorld).applyMatrix4(Ae)),Array.isArray(Pe)){let Fe=Se.groups;for(let Qe=0,nt=Fe.length;Qe<nt;Qe++){let We=Fe[Qe],it=Pe[We.materialIndex];it&&it.visible&&p.push(A,Se,it,K,J.z,We)}}else Pe.visible&&p.push(A,Se,Pe,K,J.z,null)}}let ye=A.children;for(let Se=0,Pe=ye.length;Se<Pe;Se++)Ke(ye[Se],H,K,j)}function nn(A,H,K,j){let G=A.opaque,ye=A.transmissive,Se=A.transparent;m.setupLightsView(K),ce===!0&&D.setGlobalState(x.clippingPlanes,K),j&&he.viewport(I.copy(j)),G.length>0&&Nt(G,H,K),ye.length>0&&Nt(ye,H,K),Se.length>0&&Nt(Se,H,K),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function ut(A,H,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new jn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Er:br,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let ye=m.state.transmissionRenderTarget[j.id],Se=j.viewport||I;ye.setSize(Se.z,Se.w);let Pe=x.getRenderTarget();x.setRenderTarget(ye),x.getClearColor(V),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),B&&fe.render(K);let Fe=x.toneMapping;x.toneMapping=Zr;let Qe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),ce===!0&&D.setGlobalState(x.clippingPlanes,j),Nt(A,K,j),R.updateMultisampleRenderTarget(ye),R.updateRenderTargetMipmap(ye),re.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let We=0,it=H.length;We<it;We++){let xt=H[We],bt=xt.object,on=xt.geometry,St=xt.material,Ze=xt.group;if(St.side===Fn&&bt.layers.test(j.layers)){let hr=St.side;St.side=An,St.needsUpdate=!0,un(bt,K,j,on,St,Ze),St.side=hr,St.needsUpdate=!0,nt=!0}}nt===!0&&(R.updateMultisampleRenderTarget(ye),R.updateRenderTargetMipmap(ye))}x.setRenderTarget(Pe),x.setClearColor(V,$),Qe!==void 0&&(j.viewport=Qe),x.toneMapping=Fe}function Nt(A,H,K){let j=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ye=A.length;G<ye;G++){let Se=A[G],Pe=Se.object,Fe=Se.geometry,Qe=j===null?Se.material:j,nt=Se.group;Pe.layers.test(K.layers)&&un(Pe,H,K,Fe,Qe,nt)}}function un(A,H,K,j,G,ye){A.onBeforeRender(x,H,K,j,G,ye),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(x,H,K,j,A,ye),G.transparent===!0&&G.side===Fn&&G.forceSinglePass===!1?(G.side=An,G.needsUpdate=!0,x.renderBufferDirect(K,H,j,G,A,ye),G.side=Kr,G.needsUpdate=!0,x.renderBufferDirect(K,H,j,G,A,ye),G.side=Fn):x.renderBufferDirect(K,H,j,G,A,ye),A.onAfterRender(x,H,K,j,G,ye)}function It(A,H,K){H.isScene!==!0&&(H=ue);let j=_e.get(A),G=m.state.lights,ye=m.state.shadowsArray,Se=G.state.version,Pe=we.getParameters(A,G.state,ye,H,K),Fe=we.getProgramCacheKey(Pe),Qe=j.programs;j.environment=A.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(A.isMeshStandardMaterial?X:T).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",je),Qe=new Map,j.programs=Qe);let nt=Qe.get(Fe);if(nt!==void 0){if(j.currentProgram===nt&&j.lightsStateVersion===Se)return Mt(A,Pe),nt}else Pe.uniforms=we.getUniforms(A),A.onBeforeCompile(Pe,x),nt=we.acquireProgram(Pe,Fe),Qe.set(Fe,nt),j.uniforms=Pe.uniforms;let We=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=D.uniform),Mt(A,Pe),j.needsLights=Un(A),j.lightsStateVersion=Se,j.needsLights&&(We.ambientLightColor.value=G.state.ambient,We.lightProbe.value=G.state.probe,We.directionalLights.value=G.state.directional,We.directionalLightShadows.value=G.state.directionalShadow,We.spotLights.value=G.state.spot,We.spotLightShadows.value=G.state.spotShadow,We.rectAreaLights.value=G.state.rectArea,We.ltc_1.value=G.state.rectAreaLTC1,We.ltc_2.value=G.state.rectAreaLTC2,We.pointLights.value=G.state.point,We.pointLightShadows.value=G.state.pointShadow,We.hemisphereLights.value=G.state.hemi,We.directionalShadowMap.value=G.state.directionalShadowMap,We.directionalShadowMatrix.value=G.state.directionalShadowMatrix,We.spotShadowMap.value=G.state.spotShadowMap,We.spotLightMatrix.value=G.state.spotLightMatrix,We.spotLightMap.value=G.state.spotLightMap,We.pointShadowMap.value=G.state.pointShadowMap,We.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=nt,j.uniformsList=null,nt}function Lt(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Io.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Mt(A,H){let K=_e.get(A);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function ai(A,H,K,j,G){H.isScene!==!0&&(H=ue),R.resetTextureUnits();let ye=H.fog,Se=j.isMeshStandardMaterial?H.environment:null,Pe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xo,Fe=(j.isMeshStandardMaterial?X:T).get(j.envMap||Se),Qe=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,nt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),We=!!K.morphAttributes.position,it=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color,bt=Zr;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(bt=x.toneMapping);let on=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,St=on!==void 0?on.length:0,Ze=_e.get(j),hr=m.state.lights;if(ce===!0&&(Ee===!0||A!==M)){let yi=A===M&&j.id===b;D.setState(j,A,yi)}let wt=!1;j.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==hr.state.version||Ze.outputColorSpace!==Pe||G.isBatchedMesh&&Ze.batching===!1||!G.isBatchedMesh&&Ze.batching===!0||G.isBatchedMesh&&Ze.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ze.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ze.instancing===!1||!G.isInstancedMesh&&Ze.instancing===!0||G.isSkinnedMesh&&Ze.skinning===!1||!G.isSkinnedMesh&&Ze.skinning===!0||G.isInstancedMesh&&Ze.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ze.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ze.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ze.instancingMorph===!1&&G.morphTexture!==null||Ze.envMap!==Fe||j.fog===!0&&Ze.fog!==ye||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==D.numPlanes||Ze.numIntersection!==D.numIntersection)||Ze.vertexAlphas!==Qe||Ze.vertexTangents!==nt||Ze.morphTargets!==We||Ze.morphNormals!==it||Ze.morphColors!==xt||Ze.toneMapping!==bt||Ze.morphTargetsCount!==St)&&(wt=!0):(wt=!0,Ze.__version=j.version);let Ui=Ze.currentProgram;wt===!0&&(Ui=It(j,H,G));let so=!1,li=!1,Ma=!1,kt=Ui.getUniforms(),Zi=Ze.uniforms;if(he.useProgram(Ui.program)&&(so=!0,li=!0,Ma=!0),j.id!==b&&(b=j.id,li=!0),so||M!==A){he.buffers.depth.getReversed()?(oe.copy(A.projectionMatrix),Yv(oe),$v(oe),kt.setValue(P,"projectionMatrix",oe)):kt.setValue(P,"projectionMatrix",A.projectionMatrix),kt.setValue(P,"viewMatrix",A.matrixWorldInverse);let zr=kt.map.cameraPosition;zr!==void 0&&zr.setValue(P,Ne.setFromMatrixPosition(A.matrixWorld)),F.logarithmicDepthBuffer&&kt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&kt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,li=!0,Ma=!0)}if(G.isSkinnedMesh){kt.setOptional(P,G,"bindMatrix"),kt.setOptional(P,G,"bindMatrixInverse");let yi=G.skeleton;yi&&(yi.boneTexture===null&&yi.computeBoneTexture(),kt.setValue(P,"boneTexture",yi.boneTexture,R))}G.isBatchedMesh&&(kt.setOptional(P,G,"batchingTexture"),kt.setValue(P,"batchingTexture",G._matricesTexture,R),kt.setOptional(P,G,"batchingIdTexture"),kt.setValue(P,"batchingIdTexture",G._indirectTexture,R),kt.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&kt.setValue(P,"batchingColorTexture",G._colorsTexture,R));let ba=K.morphAttributes;if((ba.position!==void 0||ba.normal!==void 0||ba.color!==void 0)&&xe.update(G,K,Ui),(li||Ze.receiveShadow!==G.receiveShadow)&&(Ze.receiveShadow=G.receiveShadow,kt.setValue(P,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Zi.envMap.value=Fe,Zi.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(Zi.envMapIntensity.value=H.environmentIntensity),li&&(kt.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ze.needsLights&&Bt(Zi,Ma),ye&&j.fog===!0&&ve.refreshFogUniforms(Zi,ye),ve.refreshMaterialUniforms(Zi,j,Z,ne,m.state.transmissionRenderTarget[A.id]),Io.upload(P,Lt(Ze),Zi,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Io.upload(P,Lt(Ze),Zi,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&kt.setValue(P,"center",G.center),kt.setValue(P,"modelViewMatrix",G.modelViewMatrix),kt.setValue(P,"normalMatrix",G.normalMatrix),kt.setValue(P,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let yi=j.uniformsGroups;for(let zr=0,Br=yi.length;zr<Br;zr++){let gm=yi[zr];U.update(gm,Ui),U.bind(gm,Ui)}}return Ui}function Bt(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Un(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,H,K){_e.get(A.texture).__webglTexture=H,_e.get(A.depthTexture).__webglTexture=K;let j=_e.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=K===void 0,j.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){let K=_e.get(A);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,K=0){C=A,w=H,S=K;let j=!0,G=null,ye=!1,Se=!1;if(A){let Fe=_e.get(A);if(Fe.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(P.FRAMEBUFFER,null),j=!1;else if(Fe.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Fe.__hasExternalTextures)R.rebindTextures(A,_e.get(A.texture).__webglTexture,_e.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let We=A.depthTexture;if(Fe.__boundDepthTexture!==We){if(We!==null&&_e.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Qe=A.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Se=!0);let nt=_e.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(nt[H])?G=nt[H][K]:G=nt[H],ye=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?G=_e.get(A).__webglMultisampledFramebuffer:Array.isArray(nt)?G=nt[K]:G=nt,I.copy(A.viewport),O.copy(A.scissor),z=A.scissorTest}else I.copy(pe).multiplyScalar(Z).floor(),O.copy(Be).multiplyScalar(Z).floor(),z=et;if(he.bindFramebuffer(P.FRAMEBUFFER,G)&&j&&he.drawBuffers(A,G),he.viewport(I),he.scissor(O),he.setScissorTest(z),ye){let Fe=_e.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,K)}else if(Se){let Fe=_e.get(A.texture),Qe=H||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Fe.__webglTexture,K||0,Qe)}b=-1},this.readRenderTargetPixels=function(A,H,K,j,G,ye,Se){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=_e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){he.bindFramebuffer(P.FRAMEBUFFER,Pe);try{let Fe=A.texture,Qe=Fe.format,nt=Fe.type;if(!F.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-j&&K>=0&&K<=A.height-G&&P.readPixels(H,K,j,G,Le.convert(Qe),Le.convert(nt),ye)}finally{let Fe=C!==null?_e.get(C).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,H,K,j,G,ye,Se){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=_e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Pe=Pe[Se]),Pe){let Fe=A.texture,Qe=Fe.format,nt=Fe.type;if(!F.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-j&&K>=0&&K<=A.height-G){he.bindFramebuffer(P.FRAMEBUFFER,Pe);let We=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,We),P.bufferData(P.PIXEL_PACK_BUFFER,ye.byteLength,P.STREAM_READ),P.readPixels(H,K,j,G,Le.convert(Qe),Le.convert(nt),0);let it=C!==null?_e.get(C).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,it);let xt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await qv(P,xt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,We),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ye),P.deleteBuffer(We),P.deleteSync(xt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,K=0){A.isTexture!==!0&&(La("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);let j=Math.pow(2,-K),G=Math.floor(A.image.width*j),ye=Math.floor(A.image.height*j),Se=H!==null?H.x:0,Pe=H!==null?H.y:0;R.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,K,0,0,Se,Pe,G,ye),he.unbindTexture()},this.copyTextureToTexture=function(A,H,K=null,j=null,G=0){A.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],H=arguments[2],G=arguments[3]||0,K=null);let ye,Se,Pe,Fe,Qe,nt,We,it,xt,bt=A.isCompressedTexture?A.mipmaps[G]:A.image;K!==null?(ye=K.max.x-K.min.x,Se=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,Qe=K.min.y,nt=K.isBox3?K.min.z:0):(ye=bt.width,Se=bt.height,Pe=bt.depth||1,Fe=0,Qe=0,nt=0),j!==null?(We=j.x,it=j.y,xt=j.z):(We=0,it=0,xt=0);let on=Le.convert(H.format),St=Le.convert(H.type),Ze;H.isData3DTexture?(R.setTexture3D(H,0),Ze=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(R.setTexture2DArray(H,0),Ze=P.TEXTURE_2D_ARRAY):(R.setTexture2D(H,0),Ze=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);let hr=P.getParameter(P.UNPACK_ROW_LENGTH),wt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ui=P.getParameter(P.UNPACK_SKIP_PIXELS),so=P.getParameter(P.UNPACK_SKIP_ROWS),li=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,bt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Fe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Qe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,nt);let Ma=A.isDataArrayTexture||A.isData3DTexture,kt=H.isDataArrayTexture||H.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Zi=_e.get(A),ba=_e.get(H),yi=_e.get(Zi.__renderTarget),zr=_e.get(ba.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,yi.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,zr.__webglFramebuffer);for(let Br=0;Br<Pe;Br++)Ma&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(A).__webglTexture,G,nt+Br),A.isDepthTexture?(kt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(H).__webglTexture,G,xt+Br),P.blitFramebuffer(Fe,Qe,ye,Se,We,it,ye,Se,P.DEPTH_BUFFER_BIT,P.NEAREST)):kt?P.copyTexSubImage3D(Ze,G,We,it,xt+Br,Fe,Qe,ye,Se):P.copyTexSubImage2D(Ze,G,We,it,xt+Br,Fe,Qe,ye,Se);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else kt?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ze,G,We,it,xt,ye,Se,Pe,on,St,bt.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(Ze,G,We,it,xt,ye,Se,Pe,on,bt.data):P.texSubImage3D(Ze,G,We,it,xt,ye,Se,Pe,on,St,bt):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,G,We,it,ye,Se,on,St,bt.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,G,We,it,bt.width,bt.height,on,bt.data):P.texSubImage2D(P.TEXTURE_2D,G,We,it,ye,Se,on,St,bt);P.pixelStorei(P.UNPACK_ROW_LENGTH,hr),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,wt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ui),P.pixelStorei(P.UNPACK_SKIP_ROWS,so),P.pixelStorei(P.UNPACK_SKIP_IMAGES,li),G===0&&H.generateMipmaps&&P.generateMipmap(Ze),he.unbindTexture()},this.copyTextureToTexture3D=function(A,H,K=null,j=null,G=0){return A.isTexture!==!0&&(La("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,j=arguments[1]||null,A=arguments[2],H=arguments[3],G=arguments[4]||0),La('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,H,K,j,G)},this.initRenderTarget=function(A){_e.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){w=0,S=0,C=null,he.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Oc=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zn=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rf,this.updateRanges=[],this.version=0,this.uuid=yr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new N,Ha=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),i=Ct(i,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ga=class extends Sr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mo,Aa=new N,bo=new N,So=new N,wo=new ae,Ca=new ae,J0=new Tt,hc=new N,Ra=new N,fc=new N,m0=new ae,zh=new ae,g0=new ae,zc=class extends jt{constructor(e=new Ga){if(super(),this.isSprite=!0,this.type="Sprite",Mo===void 0){Mo=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fc(t,5);Mo.setIndex([0,1,2,0,2,3]),Mo.setAttribute("position",new Ha(n,3,0,!1)),Mo.setAttribute("uv",new Ha(n,2,3,!1))}this.geometry=Mo,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bo.setFromMatrixScale(this.matrixWorld),J0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),So.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bo.multiplyScalar(-So.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;dc(hc.set(-.5,-.5,0),So,o,bo,i,s),dc(Ra.set(.5,-.5,0),So,o,bo,i,s),dc(fc.set(.5,.5,0),So,o,bo,i,s),m0.set(0,0),zh.set(1,0),g0.set(1,1);let a=e.ray.intersectTriangle(hc,Ra,fc,!1,Aa);if(a===null&&(dc(Ra.set(-.5,.5,0),So,o,bo,i,s),zh.set(0,1),a=e.ray.intersectTriangle(hc,fc,Ra,!1,Aa),a===null))return;let l=e.ray.origin.distanceTo(Aa);l<e.near||l>e.far||t.push({distance:l,point:Aa.clone(),uv:Yr.getInterpolation(Aa,hc,Ra,fc,m0,zh,g0,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function dc(r,e,t,n,i,s){wo.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ca.x=s*wo.x-i*wo.y,Ca.y=i*wo.x+s*wo.y):Ca.copy(wo),r.copy(e),r.x+=Ca.x,r.y+=Ca.y,r.applyMatrix4(J0)}var es=class extends Kn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=fi,u=fi,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wa=class extends Et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},To=new Tt,_0=new Tt,pc=[],x0=new di,HS=new Tt,Pa=new rt,Ia=new Qn,wr=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,HS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,To),x0.copy(e.boundingBox).applyMatrix4(To),this.boundingBox.union(x0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,To),Ia.copy(e.boundingSphere).applyMatrix4(To),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),e.ray.intersectsSphere(Ia)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,To),_0.multiplyMatrices(n,To),Pa.matrixWorld=_0,Pa.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let l=pc[o];l.instanceId=s,l.object=this,t.push(l)}pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(i*this.count),i,this.count,wd,Si));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Tr=class extends Kn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new ae:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new N,i=[],s=[],o=[],a=new N,l=new Tt;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(_n(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(_n(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xa=class extends wi{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qf=class extends Xa{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pd(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var mc=new N,Bh=new Pd,kh=new Pd,Vh=new Pd,Yf=class extends wi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new N){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(mc.subVectors(i[0],i[1]).add(i[0]),c=mc);let h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(mc.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=mc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Bh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,p),kh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,p),Vh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),kh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Vh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Bh.calc(l),kh.calc(l),Vh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new N().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function v0(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function GS(r,e){let t=1-r;return t*t*e}function WS(r,e){return 2*(1-r)*r*e}function XS(r,e){return r*r*e}function Na(r,e,t,n){return GS(r,e)+WS(r,t)+XS(r,n)}function qS(r,e){let t=1-r;return t*t*t*e}function YS(r,e){let t=1-r;return 3*t*t*r*e}function $S(r,e){return 3*(1-r)*r*r*e}function ZS(r,e){return r*r*r*e}function Oa(r,e,t,n,i){return qS(r,e)+YS(r,t)+$S(r,n)+ZS(r,i)}var Bc=class extends wi{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Oa(e,i.x,s.x,o.x,a.x),Oa(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$f=class extends wi{constructor(e=new N,t=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Oa(e,i.x,s.x,o.x,a.x),Oa(e,i.y,s.y,o.y,a.y),Oa(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends wi{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zf=class extends wi{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends wi{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Na(e,i.x,s.x,o.x),Na(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jf=class extends wi{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Na(e,i.x,s.x,o.x),Na(e,i.y,s.y,o.y),Na(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(v0(a,l.x,c.x,u.x,h.x),v0(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},Kf=Object.freeze({__proto__:null,ArcCurve:qf,CatmullRomCurve3:Yf,CubicBezierCurve:Bc,CubicBezierCurve3:$f,EllipseCurve:Xa,LineCurve:kc,LineCurve3:Zf,QuadraticBezierCurve:Vc,QuadraticBezierCurve3:Jf,SplineCurve:Hc}),jf=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Kf[i.type]().fromJSON(i))}return this}},Gc=class extends jf{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new kc(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Vc(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Bc(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Xa(e,t,n,i,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ko=class r extends Ot{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=_n(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new N,f=new ae,d=new N,g=new N,_=new N,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=t;y++){let v=n+y*u*i,x=Math.sin(v),E=Math.cos(v);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*x,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);let S=l[3*w+0]*x,C=l[3*w+1],b=l[3*w+0]*E;c.push(S,C,b)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let x=v+y*e.length,E=x,w=x+e.length,S=x+e.length+1,C=x+1;s.push(E,w,C),s.push(S,C,w)}this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var Wc=class r extends Ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new N,u=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vo=class r extends Ot{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function y(){let x=new N,E=new N,w=0,S=(t-e)/n;for(let C=0;C<=s;C++){let b=[],M=C/s,I=M*(t-e)+e;for(let O=0;O<=i;O++){let z=O/i,V=z*l+a,$=Math.sin(V),W=Math.cos(V);E.x=I*$,E.y=-M*n+p,E.z=I*W,h.push(E.x,E.y,E.z),x.set($,S,W).normalize(),f.push(x.x,x.y,x.z),d.push(z,1-M),b.push(g++)}_.push(b)}for(let C=0;C<i;C++)for(let b=0;b<s;b++){let M=_[b][C],I=_[b+1][C],O=_[b+1][C+1],z=_[b][C+1];(e>0||b!==0)&&(u.push(M,I,z),w+=3),(t>0||b!==s-1)&&(u.push(I,O,z),w+=3)}c.addGroup(m,w,0),m+=w}function v(x){let E=g,w=new ae,S=new N,C=0,b=x===!0?e:t,M=x===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let I=g;for(let O=0;O<=i;O++){let V=O/i*l+a,$=Math.cos(V),W=Math.sin(V);S.x=b*W,S.y=p*M,S.z=b*$,h.push(S.x,S.y,S.z),f.push(0,M,0),w.x=$*.5+.5,w.y=W*.5*M+.5,d.push(w.x,w.y),g++}for(let O=0;O<i;O++){let z=E+O,V=I+O;x===!0?u.push(V,V+1,z):u.push(V+1,V,z),C+=3}c.addGroup(m,C,x===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qf=class r extends Ot{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(s.slice(),3)),this.setAttribute("uv",new at(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new N,x=new N,E=new N;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],x),d(t[w+2],E),l(v,x,E,y)}function l(y,v,x,E){let w=E+1,S=[];for(let C=0;C<=w;C++){S[C]=[];let b=y.clone().lerp(x,C/w),M=v.clone().lerp(x,C/w),I=w-C;for(let O=0;O<=I;O++)O===0&&C===w?S[C][O]=b:S[C][O]=b.clone().lerp(M,O/I)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(S[C][M+1]),f(S[C+1][M]),f(S[C][M])):(f(S[C][M+1]),f(S[C+1][M+1]),f(S[C+1][M]))}}function c(y){let v=new N;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(y),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function u(){let y=new N;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let x=p(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;o.push(x,1-E)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],x=o[y+2],E=o[y+4],w=Math.max(v,x,E),S=Math.min(v,x,E);w>.9&&S<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,v){let x=y*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){let y=new N,v=new N,x=new N,E=new N,w=new ae,S=new ae,C=new ae;for(let b=0,M=0;b<s.length;b+=9,M+=6){y.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),w.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(y).add(v).add(x).divideScalar(3);let I=p(E);_(w,M+0,y,I),_(S,M+2,v,I),_(C,M+4,x,I)}}function _(y,v,x,E){E<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=E/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var Ho=class extends Gc{constructor(e){super(e),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Gc().fromJSON(i))}return this}},JS={triangulate:function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=K0(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,h,f,d;if(n&&(s=tw(r,e,s,t)),r.length>80*t){a=c=r[0],l=u=r[1];for(let g=t;g<i;g+=t)h=r[g],f=r[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-a,u-l),d=d!==0?32767/d:0}return qa(s,o,t,a,l,d,0),o}};function K0(r,e,t,n,i){let s,o;if(i===fw(r,e,t,n)>0)for(s=e;s<t;s+=n)o=y0(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=y0(s,r[s],r[s+1],o);return o&&Qc(o,o.next)&&($a(o),o=o.next),o}function Rs(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Qc(t,t.next)||Yt(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qa(r,e,t,n,i,s,o){if(!r)return;!o&&s&&ow(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?jS(r,n,i,s):KS(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),$a(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=QS(Rs(r),e,t),qa(r,e,t,n,i,s,2)):o===2&&ew(r,e,t,n,i,s):qa(Rs(r),e,t,n,i,s,1);break}}}function KS(r){let e=r.prev,t=r,n=r.next;if(Yt(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,h=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,d=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Ao(i,a,s,l,o,c,g.x,g.y)&&Yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jS(r,e,t,n){let i=r.prev,s=r,o=r.next;if(Yt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,_=a>l?a>c?a:c:l>c?l:c,p=u>h?u>f?u:f:h>f?h:f,m=ed(d,g,e,t,n),y=ed(_,p,e,t,n),v=r.prevZ,x=r.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Ao(a,u,l,h,c,f,v.x,v.y)&&Yt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Ao(a,u,l,h,c,f,x.x,x.y)&&Yt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&Ao(a,u,l,h,c,f,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&Ao(a,u,l,h,c,f,x.x,x.y)&&Yt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function QS(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Qc(i,s)&&j0(i,n,n.next,s)&&Ya(i,s)&&Ya(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),$a(n),$a(n.next),n=r=s),n=n.next}while(n!==r);return Rs(n)}function ew(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cw(o,a)){let l=Q0(o,a);o=Rs(o,o.next),l=Rs(l,l.next),qa(o,e,t,n,i,s,0),qa(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function tw(r,e,t,n){let i=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=K0(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(lw(c));for(i.sort(nw),s=0;s<i.length;s++)t=iw(i[s],t);return t}function nw(r,e){return r.x-e.x}function iw(r,e){let t=rw(r,e);if(!t)return e;let n=Q0(t,r);return Rs(n,n.next),Rs(t,t.next)}function rw(r,e){let t=e,n=-1/0,i,s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===s))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,h;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&Ao(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(s-t.x),Ya(t,r)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&sw(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function sw(r,e){return Yt(r.prev,r,e.prev)<0&&Yt(e.next,r,r.next)<0}function ow(r,e,t,n){let i=r;do i.z===0&&(i.z=ed(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,aw(i)}function aw(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function ed(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function lw(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Ao(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function cw(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!uw(r,e)&&(Ya(r,e)&&Ya(e,r)&&hw(r,e)&&(Yt(r.prev,r,e.prev)||Yt(r,e.prev,e))||Qc(r,e)&&Yt(r.prev,r,r.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Qc(r,e){return r.x===e.x&&r.y===e.y}function j0(r,e,t,n){let i=_c(Yt(r,e,t)),s=_c(Yt(r,e,n)),o=_c(Yt(t,n,r)),a=_c(Yt(t,n,e));return!!(i!==s&&o!==a||i===0&&gc(r,t,e)||s===0&&gc(r,n,e)||o===0&&gc(t,r,n)||a===0&&gc(t,e,n))}function gc(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function _c(r){return r>0?1:r<0?-1:0}function uw(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&j0(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ya(r,e){return Yt(r.prev,r,r.next)<0?Yt(r,e,r.next)>=0&&Yt(r,r.prev,e)>=0:Yt(r,e,r.prev)<0||Yt(r,r.next,e)<0}function hw(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Q0(r,e){let t=new td(r.i,r.x,r.y),n=new td(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function y0(r,e,t,n){let i=new td(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $a(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function td(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fw(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Jr=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];M0(e),b0(n,e);let o=e.length;t.forEach(M0);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,b0(n,t[l]);let a=JS.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function M0(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function b0(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Xc=class r extends Ot{constructor(e=new Ho([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new at(i,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:dw,v,x=!1,E,w,S,C;m&&(v=m.getSpacedPoints(u),x=!0,f=!1,E=m.computeFrenetFrames(u,!1),w=new N,S=new N,C=new N),f||(p=0,d=0,g=0,_=0);let b=a.extractPoints(c),M=b.shape,I=b.holes;if(!Jr.isClockWise(M)){M=M.reverse();for(let B=0,k=I.length;B<k;B++){let P=I[B];Jr.isClockWise(P)&&(I[B]=P.reverse())}}let z=Jr.triangulateShape(M,I),V=M;for(let B=0,k=I.length;B<k;B++){let P=I[B];M=M.concat(P)}function $(B,k,P){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(k,P)}let W=M.length,ne=z.length;function Z(B,k,P){let me,re,F,he=B.x-k.x,Oe=B.y-k.y,_e=P.x-B.x,R=P.y-B.y,T=he*he+Oe*Oe,X=he*R-Oe*_e;if(Math.abs(X)>Number.EPSILON){let q=Math.sqrt(T),Y=Math.sqrt(_e*_e+R*R),ie=k.x-Oe/q,we=k.y+he/q,ve=P.x-R/Y,Ce=P.y+_e/Y,Ye=((ve-ie)*R-(Ce-we)*_e)/(he*R-Oe*_e);me=ie+he*Ye-B.x,re=we+Oe*Ye-B.y;let D=me*me+re*re;if(D<=2)return new ae(me,re);F=Math.sqrt(D/2)}else{let q=!1;he>Number.EPSILON?_e>Number.EPSILON&&(q=!0):he<-Number.EPSILON?_e<-Number.EPSILON&&(q=!0):Math.sign(Oe)===Math.sign(R)&&(q=!0),q?(me=-Oe,re=he,F=Math.sqrt(T)):(me=he,re=Oe,F=Math.sqrt(T/2))}return new ae(me/F,re/F)}let le=[];for(let B=0,k=V.length,P=k-1,me=B+1;B<k;B++,P++,me++)P===k&&(P=0),me===k&&(me=0),le[B]=Z(V[B],V[P],V[me]);let L=[],pe,Be=le.concat();for(let B=0,k=I.length;B<k;B++){let P=I[B];pe=[];for(let me=0,re=P.length,F=re-1,he=me+1;me<re;me++,F++,he++)F===re&&(F=0),he===re&&(he=0),pe[me]=Z(P[me],P[F],P[he]);L.push(pe),Be=Be.concat(pe)}for(let B=0;B<p;B++){let k=B/p,P=d*Math.cos(k*Math.PI/2),me=g*Math.sin(k*Math.PI/2)+_;for(let re=0,F=V.length;re<F;re++){let he=$(V[re],le[re],me);oe(he.x,he.y,-P)}for(let re=0,F=I.length;re<F;re++){let he=I[re];pe=L[re];for(let Oe=0,_e=he.length;Oe<_e;Oe++){let R=$(he[Oe],pe[Oe],me);oe(R.x,R.y,-P)}}}let et=g+_;for(let B=0;B<W;B++){let k=f?$(M[B],Be[B],et):M[B];x?(S.copy(E.normals[0]).multiplyScalar(k.x),w.copy(E.binormals[0]).multiplyScalar(k.y),C.copy(v[0]).add(S).add(w),oe(C.x,C.y,C.z)):oe(k.x,k.y,0)}for(let B=1;B<=u;B++)for(let k=0;k<W;k++){let P=f?$(M[k],Be[k],et):M[k];x?(S.copy(E.normals[B]).multiplyScalar(P.x),w.copy(E.binormals[B]).multiplyScalar(P.y),C.copy(v[B]).add(S).add(w),oe(C.x,C.y,C.z)):oe(P.x,P.y,h/u*B)}for(let B=p-1;B>=0;B--){let k=B/p,P=d*Math.cos(k*Math.PI/2),me=g*Math.sin(k*Math.PI/2)+_;for(let re=0,F=V.length;re<F;re++){let he=$(V[re],le[re],me);oe(he.x,he.y,h+P)}for(let re=0,F=I.length;re<F;re++){let he=I[re];pe=L[re];for(let Oe=0,_e=he.length;Oe<_e;Oe++){let R=$(he[Oe],pe[Oe],me);x?oe(R.x,R.y+v[u-1].y,v[u-1].x+P):oe(R.x,R.y,h+P)}}}Q(),ce();function Q(){let B=i.length/3;if(f){let k=0,P=W*k;for(let me=0;me<ne;me++){let re=z[me];Ae(re[2]+P,re[1]+P,re[0]+P)}k=u+p*2,P=W*k;for(let me=0;me<ne;me++){let re=z[me];Ae(re[0]+P,re[1]+P,re[2]+P)}}else{for(let k=0;k<ne;k++){let P=z[k];Ae(P[2],P[1],P[0])}for(let k=0;k<ne;k++){let P=z[k];Ae(P[0]+W*u,P[1]+W*u,P[2]+W*u)}}n.addGroup(B,i.length/3-B,0)}function ce(){let B=i.length/3,k=0;Ee(V,k),k+=V.length;for(let P=0,me=I.length;P<me;P++){let re=I[P];Ee(re,k),k+=re.length}n.addGroup(B,i.length/3-B,1)}function Ee(B,k){let P=B.length;for(;--P>=0;){let me=P,re=P-1;re<0&&(re=B.length-1);for(let F=0,he=u+p*2;F<he;F++){let Oe=W*F,_e=W*(F+1),R=k+me+Oe,T=k+re+Oe,X=k+re+_e,q=k+me+_e;Ne(R,T,X,q)}}}function oe(B,k,P){l.push(B),l.push(k),l.push(P)}function Ae(B,k,P){J(B),J(k),J(P);let me=i.length/3,re=y.generateTopUV(n,i,me-3,me-2,me-1);ue(re[0]),ue(re[1]),ue(re[2])}function Ne(B,k,P,me){J(B),J(k),J(me),J(k),J(P),J(me);let re=i.length/3,F=y.generateSideWallUV(n,i,re-6,re-3,re-2,re-1);ue(F[0]),ue(F[1]),ue(F[3]),ue(F[1]),ue(F[2]),ue(F[3])}function J(B){i.push(l[B*3+0]),i.push(l[B*3+1]),i.push(l[B*3+2])}function ue(B){s.push(B.x),s.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return pw(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Kf[i.type]().fromJSON(i)),new r(n,e.options)}},dw={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new ae(s,o),new ae(a,l),new ae(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],g=e[i*3+2],_=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-h),new ae(f,1-g),new ae(_,1-m)]:[new ae(a,1-l),new ae(u,1-h),new ae(d,1-g),new ae(p,1-m)]}};function pw(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qc=class r extends Qf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Yc=class r extends Ot{constructor(e=new Ho([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new at(i,3)),this.setAttribute("normal",new at(s,3)),this.setAttribute("uv",new at(o,2));function c(u){let h=i.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Jr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let y=g[p];Jr.isClockWise(y)===!0&&(g[p]=y.reverse())}let _=Jr.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let y=g[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){let y=d[p];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){let y=_[p],v=y[0]+h,x=y[1]+h,E=y[2]+h;n.push(v,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return mw(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function mw(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var ts=class r extends Ot{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new N,f=new N,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],v=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let w=E/t;h.x=-e*Math.cos(i+w*s)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+w*s)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(w+x,1-v),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let v=u[m][y+1],x=u[m][y],E=u[m+1][y],w=u[m+1][y+1];(m!==0||o>0)&&d.push(v,x,w),(m!==n-1||l<Math.PI)&&d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(_,3)),this.setAttribute("uv",new at(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class r extends Ot{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new N,h=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let _=g/i*s,p=d/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(_),h.y=(e+t*Math.cos(p))*Math.sin(_),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let _=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,y=(i+1)*d+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var er=class extends Sr{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Ve(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Za=class extends Sr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=B0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bi=class extends Za{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _n(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function xc(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function gw(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Go=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nd=class extends Go{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mm,endingEnd:Mm}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case bm:s=e,a=2*t-n;break;case Sm:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bm:o=e,l=2*n-t;break;case Sm:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-d)*p+(1.5+d)*_+.5*g,x=d*p-d*_;for(let E=0;E!==a;++E)s[E]=m*o[u+E]+y*o[c+E]+v*o[l+E]+x*o[h+E];return s}},id=class extends Go{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},rd=class extends Go{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ki=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xc(t,this.TimeBufferType),this.values=xc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xc(e.times,Array),values:xc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new id(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wc:t=this.InterpolantFactoryMethodDiscrete;break;case Cf:t=this.InterpolantFactoryMethodLinear;break;case ch:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wc;case this.InterpolantFactoryMethodLinear:return Cf;case this.InterpolantFactoryMethodSmooth:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&gw(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ch,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=Cf;var Is=class extends ki{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=wc;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends ki{};sd.prototype.ValueTypeName="color";var od=class extends ki{};od.prototype.ValueTypeName="number";var ad=class extends Go{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)ji.slerpFlat(s,0,o,c-a,o,c,l);return s}},$c=class extends ki{InterpolantFactoryMethodLinear(e){return new ad(this.times,this.values,this.getValueSize(),e)}};$c.prototype.ValueTypeName="quaternion";$c.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends ki{constructor(e,t,n){super(e,t,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=wc;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ld=class extends ki{};ld.prototype.ValueTypeName="vector";var cd=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},_w=new cd,ud=class{constructor(e){this.manager=e!==void 0?e:_w,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ud.DEFAULT_MATERIAL_NAME="__DEFAULT";var hd=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Hh=new Tt,S0=new N,w0=new N,fd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;S0.setFromMatrixPosition(e.matrixWorld),t.position.copy(S0),w0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(w0),t.updateMatrixWorld(),Hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var dd=class extends fd{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends hd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new dd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Id="\\[\\]\\.:\\/",xw=new RegExp("["+Id+"]","g"),Ld="[^"+Id+"]",vw="[^"+Id.replace("\\.","")+"]",yw=/((?:WC+[\/:])*)/.source.replace("WC",Ld),Mw=/(WCOD+)?/.source.replace("WCOD",vw),bw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),Sw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),ww=new RegExp("^"+yw+Mw+bw+Sw+"$"),Tw=["material","materials","bones","map"],pd=class{constructor(e,t,n){let i=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xw,"")}static parseTrackName(e){let t=ww.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Tw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=pd;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RA=new Float32Array(1);var T0=new Tt,Wo=class{constructor(e,t,n=0,i=1/0){this.ray=new Pc(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return T0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(T0),this}intersectObject(e,t=!0,n=[]){return md(e,this,n,t),n.sort(E0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)md(e[i],this,n,t);return n.sort(E0),n}};function E0(r,e){return r.distance-e.distance}function md(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)md(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Ar(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function ag(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var ii={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},$o={duration:.5,overwrite:!1,delay:0},Kd,Cn,Xt,Ei=1e8,Ft=1/Ei,kd=Math.PI*2,Ew=kd/4,Aw=0,lg=Math.sqrt,Cw=Math.cos,Rw=Math.sin,pn=function(e){return typeof e=="string"},Qt=function(e){return typeof e=="function"},Rr=function(e){return typeof e=="number"},cu=function(e){return typeof e>"u"},ir=function(e){return typeof e=="object"},ni=function(e){return e!==!1},jd=function(){return typeof window<"u"},eu=function(e){return Qt(e)||pn(e)},cg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Rn=Array.isArray,Vd=/(?:-?\.?\d|\.)+/gi,Qd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Fs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Dd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ep=/[+-]=-?[.\d]+/,ug=/[^,'"\[\]\s]+/gi,Pw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,$t,tr,Hd,tp,gi={},ru={},hg,fg=function(e){return(ru=Os(e,gi))&&Pn},uu=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},tl=function(e,t){return!t&&console.warn(e)},dg=function(e,t){return e&&(gi[e]=t)&&ru&&(ru[e]=t)||gi},nl=function(){return 0},Iw={suppressEvents:!0,isStart:!0,kill:!1},tu={suppressEvents:!0,kill:!1},Lw={suppressEvents:!0},np={},is=[],Gd={},pg,ei={},Ud={},eg=30,nu=[],ip="",rp=function(e){var t=e[0],n,i;if(ir(t)||Qt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=nu.length;i--&&!nu[i].targetTest(t););n=nu[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new ap(e[i],n)))||e.splice(i,1);return e},rs=function(e){return e._gsap||rp(Ai(e))[0]._gsap},sp=function(e,t,n){return(n=e[t])&&Qt(n)?e[t]():cu(n)&&e.getAttribute&&e.getAttribute(t)||n},Bn=function(e,t){return(e=e.split(",")).forEach(t)||e},en=function(e){return Math.round(e*1e5)/1e5||0},xn=function(e){return Math.round(e*1e7)/1e7||0},zs=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Dw=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},su=function(){var e=is.length,t=is.slice(0),n,i;for(Gd={},is.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},mg=function(e,t,n,i){is.length&&!Cn&&su(),e.render(t,n,i||Cn&&t<0&&(e._initted||e._startAt)),is.length&&!Cn&&su()},gg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(ug).length<2?t:pn(e)?e.trim():e},_g=function(e){return e},Ci=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Uw=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Os=function(e,t){for(var n in t)e[n]=t[n];return e},tg=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ir(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},ou=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},ja=function(e){var t=e.parent||$t,n=e.keyframes?Uw(Rn(e.keyframes)):Ci;if(ni(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Nw=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},xg=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},hu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},ss=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ds=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Ow=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Wd=function(e,t,n,i){return e._startAt&&(Cn?e._startAt.revert(tu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Fw=function r(e){return!e||e._ts&&r(e.parent)},ng=function(e){return e._repeat?Zo(e._tTime,e=e.duration()+e._rDelay)*e:0},Zo=function(e,t){var n=Math.floor(e/=t);return e&&n===e?n-1:n},au=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},fu=function(e){return e._end=xn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ft)||0))},du=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=xn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),fu(e),n._dirty||Ds(n,e)),e},vg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=au(e.rawTime(),t),(!t._dur||sl(0,t.totalDuration(),n)-t._tTime>Ft)&&t.render(n,!0)),Ds(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ft}},nr=function(e,t,n,i){return t.parent&&ss(t),t._start=xn((Rr(n)?n:n||e!==$t?Ti(e,n,t):e._time)+t._delay),t._end=xn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),xg(e,t,"_first","_last",e._sort?"_start":0),Xd(t)||(e._recent=t),i||vg(e,t),e._ts<0&&du(e,e._tTime),e},yg=function(e,t){return(gi.ScrollTrigger||uu("scrollTrigger",t))&&gi.ScrollTrigger.create(t,e)},Mg=function(e,t,n,i,s){if(up(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Cn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&pg!==ti.frame)return is.push(e),e._lazy=[s,i],1},zw=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Xd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Bw=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&zw(e)&&!(!e._initted&&Xd(e))||(e._ts<0||e._dp._ts<0)&&!Xd(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=sl(0,e._tDur,t),u=Zo(l,a),e._yoyo&&u&1&&(o=1-o),u!==Zo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Cn||i||e._zTime===Ft||!t&&e._zTime){if(!e._initted&&Mg(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?Ft:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Wd(e,t,n,!0),e._onUpdate&&!n&&mi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&mi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ss(e,1),!n&&!Cn&&(mi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},kw=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Jo=function(e,t,n,i){var s=e._repeat,o=xn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:xn(o*(s+1)+e._rDelay*s):o,a>0&&!i&&du(e,e._tTime=e._tDur*a),e.parent&&fu(e),n||Ds(e.parent,e),e},ig=function(e){return e instanceof bn?Ds(e):Jo(e,e._dur)},Vw={_start:0,endTime:nl,totalDuration:nl},Ti=function r(e,t,n){var i=e.labels,s=e._recent||Vw,o=e.duration()>=Ei?s.endTime(!1):e._dur,a,l,c;return pn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Rn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Qa=function(e,t,n){var i=Rr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ni(l.vars.inherit)&&l.parent;o.immediateRender=ni(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new sn(t[0],o,t[s+1])},os=function(e,t){return e||e===0?t(e):t},sl=function(e,t,n){return n<e?e:n>t?t:n},Sn=function(e,t){return!pn(e)||!(t=Pw.exec(e))?"":t[1]},Hw=function(e,t,n){return os(n,function(i){return sl(e,t,i)})},qd=[].slice,bg=function(e,t){return e&&ir(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ir(e[0]))&&!e.nodeType&&e!==tr},Gw=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return pn(i)&&!t||bg(i,1)?(s=n).push.apply(s,Ai(i)):n.push(i)})||n},Ai=function(e,t,n){return Xt&&!t&&Xt.selector?Xt.selector(e):pn(e)&&!n&&(Hd||!Ko())?qd.call((t||tp).querySelectorAll(e),0):Rn(e)?Gw(e,n):bg(e)?qd.call(e,0):e?[e]:[]},Yd=function(e){return e=Ai(e)[0]||tl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ai(t,n.querySelectorAll?n:n===e?tl("Invalid scope")||tp.createElement("div"):e)}},Sg=function(e){return e.sort(function(){return .5-Math.random()})},wg=function(e){if(Qt(e))return e;var t=ir(e)?e:{each:e},n=Us(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return pn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(f,d,g){var _=(g||t).length,p=o[_],m,y,v,x,E,w,S,C,b;if(!p){if(b=t.grid==="auto"?0:(t.grid||[1,Ei])[1],!b){for(S=-Ei;S<(S=g[b++].getBoundingClientRect().left)&&b<_;);b<_&&b--}for(p=o[_]=[],m=l?Math.min(b,_)*u-.5:i%b,y=b===Ei?0:l?_*h/b-.5:i/b|0,S=0,C=Ei,w=0;w<_;w++)v=w%b-m,x=y-(w/b|0),p[w]=E=c?Math.abs(c==="y"?x:v):lg(v*v+x*x),E>S&&(S=E),E<C&&(C=E);i==="random"&&Sg(p),p.max=S-C,p.min=C,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(b>_?_-1:c?c==="y"?_/b:b:Math.max(b,_/b))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Sn(t.amount||t.each)||0,n=n&&_<0?Dg(n):n}return _=(p[f]-p.min)/p.max||0,xn(p.b+(n?n(_):_)*p.v)+p.u}},$d=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=xn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Rr(n)?0:Sn(n))}},Tg=function(e,t){var n=Rn(e),i,s;return!n&&ir(e)&&(i=n=e.radius||Ei,e.values?(e=Ai(e.values),(s=!Rr(e[0]))&&(i*=i)):e=$d(e.increment)),os(t,n?Qt(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ei,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-a),f<c&&(c=f,u=h);return u=!i||c<=i?e[u]:o,s||u===o||Rr(o)?u:u+Sn(o)}:$d(e))},Eg=function(e,t,n,i){return os(Rn(e)?!t:n===!0?!!(n=0):!i,function(){return Rn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Ww=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},Xw=function(e,t){return function(n){return e(parseFloat(n))+(t||Sn(n))}},qw=function(e,t,n){return Cg(e,t,0,1,n)},Ag=function(e,t,n){return os(n,function(i){return e[~~t(i)]})},Yw=function r(e,t,n){var i=t-e;return Rn(e)?Ag(e,r(0,e.length),t):os(n,function(s){return(i+(s-e)%i)%i+e})},$w=function r(e,t,n){var i=t-e,s=i*2;return Rn(e)?Ag(e,r(0,e.length-1),t):os(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},jo=function(e){for(var t=0,n="",i,s,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",s=e.substr(i+7,o-i-7).match(a?ug:Vd),n+=e.substr(t,i-t)+Eg(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},Cg=function(e,t,n,i,s){var o=t-e,a=i-n;return os(s,function(l){return n+((l-e)/o*a||0)})},Zw=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=pn(e),a={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Rn(e)&&!Rn(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(g){g*=h;var _=Math.min(f,~~g);return u[_](g-_)},n=t}else i||(e=Os(Rn(e)?[]:{},e));if(!u){for(l in t)lp.call(a,e,l,"get",t[l]);s=function(g){return dp(g,a)||(o?e.p:e)}}}return os(n,s)},rg=function(e,t,n){var i=e.labels,s=Ei,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},mi=function(e,t,n){var i=e.vars,s=i[t],o=Xt,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&is.length&&su(),a&&(Xt=a),u=l?s.apply(c,l):s.call(c),Xt=o,u},Ja=function(e){return ss(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Cn),e.progress()<1&&mi(e,"onInterrupt"),e},Yo,Rg=[],Pg=function(e){if(e)if(e=!e.name&&e.default||e,jd()||e.headless){var t=e.name,n=Qt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:nl,render:dp,add:lp,kill:hT,modifier:uT,rawVars:0},o={targetTest:0,get:0,getSetter:pu,aliases:{},register:0};if(Ko(),e!==i){if(ei[t])return;Ci(i,Ci(ou(e,s),o)),Os(i.prototype,Os(s,ou(e,o))),ei[i.prop=t]=i,e.targetTest&&(nu.push(i),np[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}dg(t,i),e.register&&e.register(Pn,i,kn)}else Rg.push(e)},Dt=255,Ka={aqua:[0,Dt,Dt],lime:[0,Dt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Dt],navy:[0,0,128],white:[Dt,Dt,Dt],olive:[128,128,0],yellow:[Dt,Dt,0],orange:[Dt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Dt,0,0],pink:[Dt,192,203],cyan:[0,Dt,Dt],transparent:[Dt,Dt,Dt,0]},Nd=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Dt+.5|0},Ig=function(e,t,n){var i=e?Rr(e)?[e>>16,e>>8&Dt,e&Dt]:0:Ka.black,s,o,a,l,c,u,h,f,d,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ka[e])i=Ka[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Dt,i&Dt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Dt,e&Dt]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(Vd),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Nd(l+1/3,s,o),i[1]=Nd(l,s,o),i[2]=Nd(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(Qd),n&&i.length<4&&(i[3]=1),i}else i=e.match(Vd)||Ka.transparent;i=i.map(Number)}return t&&!g&&(s=i[0]/Dt,o=i[1]/Dt,a=i[2]/Dt,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Lg=function(e){var t=[],n=[],i=-1;return e.split(Cr).forEach(function(s){var o=s.match(Fs)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},sg=function(e,t,n){var i="",s=(e+i).match(Cr),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=Ig(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Lg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Cr,"1").split(Fs),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Cr),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},Cr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ka)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),Jw=/hsl[a]?\(/,op=function(e){var t=e.join(" "),n;if(Cr.lastIndex=0,Cr.test(t))return n=Jw.test(t),e[1]=sg(e[1],n),e[0]=sg(e[0],n,Lg(e[1])),!0},il,ti=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,f,d,g=function _(p){var m=r()-i,y=p===!0,v,x,E,w;if((m>e||m<0)&&(n+=m-t),i+=m,E=i-n,v=E-o,(v>0||y)&&(w=++h.frame,f=E-h.time*1e3,h.time=E=E/1e3,o+=v+(v>=s?4:s-v),x=1),y||(l=c(_)),x)for(d=0;d<a.length;d++)a[d](E,f,w,p)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){hg&&(!Hd&&jd()&&(tr=Hd=window,tp=tr.document||{},gi.gsap=Pn,(tr.gsapVersions||(tr.gsapVersions=[])).push(Pn.version),fg(ru||tr.GreenSockGlobals||!tr.gsap&&tr||{}),Rg.forEach(Pg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},il=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),il=0,c=nl},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,m,y){var v=m?function(x,E,w,S){p(x,E,w,S),h.remove(v)}:p;return h.remove(p),a[y?"unshift":"push"](v),Ko(),v},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h})(),Ko=function(){return!il&&ti.wake()},pt={},Kw=/^[\d.\-M][\d.\-,\s]/,jw=/["']/g,Qw=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(jw,"").trim():+c,i=l.substr(a+1).trim();return t},eT=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},tT=function(e){var t=(e+"").split("("),n=pt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Qw(t[1])]:eT(e).split(",").map(gg)):pt._CE&&Kw.test(e)?pt._CE("",e):n},Dg=function(e){return function(t){return 1-e(1-t)}},Ug=function r(e,t){for(var n=e._first,i;n;)n instanceof bn?r(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?r(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},Us=function(e,t){return e&&(Qt(e)?e:pt[e]||tT(e))||t},Bs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Bn(e,function(a){pt[a]=gi[a]=s,pt[o=a.toLowerCase()]=n;for(var l in s)pt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=pt[a+"."+l]=s[l]}),s},Ng=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Od=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/kd*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Rw((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Ng(a);return s=kd/s,l.config=function(c,u){return r(e,c,u)},l},Fd=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Ng(n);return i.config=function(s){return r(e,s)},i};Bn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Bs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});pt.Linear.easeNone=pt.none=pt.Linear.easeIn;Bs("Elastic",Od("in"),Od("out"),Od());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Bs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Bs("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});Bs("Circ",function(r){return-(lg(1-r*r)-1)});Bs("Sine",function(r){return r===1?1:-Cw(r*Ew)+1});Bs("Back",Fd("in"),Fd("out"),Fd());pt.SteppedEase=pt.steps=gi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Ft;return function(a){return((i*sl(0,o,a)|0)+s)*n}}};$o.ease=pt["quad.out"];Bn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return ip+=r+","+r+"Params,"});var ap=function(e,t){this.id=Aw++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:sp,this.set=t?t.getSetter:pu},rl=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Jo(this,+t.duration,1,1),this.data=t.data,Xt&&(this._ctx=Xt,Xt.data.push(this)),il||ti.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Jo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ko(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(du(this,n),!s._dp||s.parent||vg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&nr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ft||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),mg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+ng(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+ng(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Zo(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ft?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?au(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ft?0:this._rts,this.totalTime(sl(-Math.abs(this._delay),this._tDur,s),i!==!1),fu(this),Ow(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ko(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ft&&(this._tTime-=Ft)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&nr(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ni(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?au(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Lw);var i=Cn;return Cn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Cn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,ig(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,ig(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ti(this,n),ni(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ni(i))},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ft:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ft,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ft)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(s){var o=Qt(n)?n:_g,a=function(){var c=i.then;i.then=null,Qt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){Ja(this)},r})();Ci(rl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ft,_prom:0,_ps:!1,_rts:1});var bn=(function(r){ag(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ni(n.sortChildren),$t&&nr(n.parent||$t,Ar(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&yg(Ar(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return Qa(0,arguments,this),this},t.from=function(i,s,o){return Qa(1,arguments,this),this},t.fromTo=function(i,s,o,a){return Qa(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,ja(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new sn(i,s,Ti(this,o),1),this},t.call=function(i,s,o){return nr(this,sn.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new sn(i,o,Ti(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,ja(o).immediateRender=ni(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,ja(a).immediateRender=ni(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:xn(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,g,_,p,m,y,v,x,E,w,S;if(this!==$t&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,x=this._start,v=this._ts,m=!v,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(f=xn(u%p),u===l?(_=this._repeat,f=c):(_=~~(u/p),_&&_===u/p&&(f=c,_--),f>c&&(f=c)),E=Zo(this._tTime,p),!a&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),w&&_&1&&(f=c-f,S=1),_!==E&&!this._lock){var C=w&&E&1,b=C===(w&&_&1);if(_<E&&(C=!C),a=C?0:u%c?c:u,this._lock=1,this.render(a||(S?0:xn(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&mi(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Ug(this,S)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=kw(this,xn(a),xn(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&f&&!s&&!_&&(mi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=-Ft);break}}d=g}else{d=this._last;for(var M=i<0?i:f;d;){if(g=d._prev,(d._act||M<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(M-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(M-d._start)*d._ts,s,o||Cn&&(d._initted||d._startAt)),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=M?-Ft:Ft);break}}d=g}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-Ft)._zTime=f>=a?1:-1,this._ts))return this._start=x,fu(this),this.render(i,s,o);this._onUpdate&&!s&&mi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&ss(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(mi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(Rr(s)||(s=Ti(this,s,i)),!(i instanceof rl)){if(Rn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(pn(i))return this.addLabel(i,s);if(Qt(i))i=sn.delayedCall(0,i);else return this}return this!==i?nr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ei);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof sn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return pn(i)?this.removeLabel(i):Qt(i)?this.killTweensOf(i):(hu(this,i),i===this._recent&&(this._recent=this._last),Ds(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=xn(ti.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Ti(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=sn.delayedCall(0,s||nl,o);return a.data="isPause",this._hasPause=1,nr(this,a,Ti(this,i))},t.removePause=function(i){var s=this._first;for(i=Ti(this,i);s;)s._start===i&&s.data==="isPause"&&ss(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)ns!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Ai(i),l=this._first,c=Rr(s),u;l;)l instanceof sn?Dw(l._targets,a)&&(c?(!ns||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Ti(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,g=sn.to(o,Ci({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ft,onStart:function(){if(o.pause(),!d){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&Jo(g,p,0,1).render(g._time,!0,!0),d=1}u&&u.apply(g,h||[])}},s));return f?g.render(0):g},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,Ci({startAt:{time:Ti(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),rg(this,Ti(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),rg(this,Ti(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ft)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Ds(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Ds(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ei,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,nr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Jo(o,o===$t&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if($t._ts&&(mg($t,au(i,$t)),pg=ti.frame),ti.frame>=eg){eg+=ii.autoSleep||120;var s=$t._first;if((!s||!s._ts)&&ii.autoSleep&&ti._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ti.sleep()}}},e})(rl);Ci(bn.prototype,{_lock:0,_hasPause:0,_forcing:0});var nT=function(e,t,n,i,s,o,a){var l=new kn(this._pt,e,t,0,1,fp,null,s),c=0,u=0,h,f,d,g,_,p,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=jo(i)),o&&(y=[n,i],o(y,e,t),n=y[0],i=y[1]),f=n.match(Dd)||[];h=Dd.exec(i);)g=h[0],_=i.substring(c,h.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),g!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?zs(p,g)-p:parseFloat(g)-p,m:d&&d<4?Math.round:0},c=Dd.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(ep.test(i)||m)&&(l.e=0),this._pt=l,l},lp=function(e,t,n,i,s,o,a,l,c,u){Qt(i)&&(i=i(s||0,e,o));var h=e[t],f=n!=="get"?n:Qt(h)?c?e[t.indexOf("set")||!Qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=Qt(h)?c?aT:zg:hp,g;if(pn(i)&&(~i.indexOf("random(")&&(i=jo(i)),i.charAt(1)==="="&&(g=zs(f,i)+(Sn(f)||0),(g||g===0)&&(i=g))),!u||f!==i||Zd)return!isNaN(f*i)&&i!==""?(g=new kn(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?cT:Bg,0,d),c&&(g.fp=c),a&&g.modifier(a,this,e),this._pt=g):(!h&&!(t in e)&&uu(t,i),nT.call(this,e,t,f,i,d,l||ii.stringFilter,c))},iT=function(e,t,n,i,s){if(Qt(e)&&(e=el(e,s,t,n,i)),!ir(e)||e.style&&e.nodeType||Rn(e)||cg(e))return pn(e)?el(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=el(e[a],s,t,n,i);return o},cp=function(e,t,n,i,s,o){var a,l,c,u;if(ei[e]&&(a=new ei[e]).init(s,a.rawVars?t[e]:iT(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new kn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==Yo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ns,Zd,up=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,g=e._dur,_=e._startAt,p=e._targets,m=e.parent,y=m&&m.data==="nested"?m.vars.targets:p,v=e._overwrite==="auto"&&!Kd,x=e.timeline,E,w,S,C,b,M,I,O,z,V,$,W,ne;if(x&&(!f||!s)&&(s="none"),e._ease=Us(s,$o.ease),e._yEase=h?Dg(Us(h===!0?s:h,$o.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!x&&!!i.runBackwards,!x||f&&!i.stagger){if(O=p[0]?rs(p[0]).harness:0,W=O&&i[O.prop],E=ou(i,np),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&g?tu:Iw),_._lazy=0),o){if(ss(e._startAt=sn.set(p,Ci({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&ni(l),startAt:null,delay:0,onUpdate:c&&function(){return mi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Cn||!a&&!d)&&e._startAt.revert(tu),a&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(a=!1),S=Ci({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ni(l),immediateRender:a,stagger:0,parent:m},E),W&&(S[O.prop]=W),ss(e._startAt=sn.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Cn?e._startAt.revert(tu):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Ft,Ft);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&ni(l)||l&&!g,w=0;w<p.length;w++){if(b=p[w],I=b._gsap||rp(p)[w]._gsap,e._ptLookup[w]=V={},Gd[I.id]&&is.length&&su(),$=y===p?w:y.indexOf(b),O&&(z=new O).init(b,W||E,e,$,y)!==!1&&(e._pt=C=new kn(e._pt,b,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(Z){V[Z]=C}),z.priority&&(M=1)),!O||W)for(S in E)ei[S]&&(z=cp(S,E,e,$,b,y))?z.priority&&(M=1):V[S]=C=lp.call(e,b,S,"get",E[S],$,y,0,i.stringFilter);e._op&&e._op[w]&&e.kill(b,e._op[w]),v&&e._pt&&(ns=e,$t.killTweensOf(b,V,e.globalTime(t)),ne=!e.parent,ns=0),e._pt&&l&&(Gd[I.id]=1)}M&&pp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ne,f&&t<=0&&x.render(Ei,!0,!0)},rT=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Zd=1,e.vars[t]="+=0",up(e,a),Zd=0,l?tl(t+" not eligible for reset"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=en(n)+Sn(h.e)),h.b&&(h.b=u.s+Sn(h.b))},sT=function(e,t){var n=e[0]?rs(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=Os({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},oT=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Rn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},el=function(e,t,n,i,s){return Qt(e)?e.call(t,n,i,s):pn(e)&&~e.indexOf("random(")?jo(e):e},Og=ip+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Fg={};Bn(Og+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Fg[r]=1});var sn=(function(r){ag(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:ja(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,y=i.parent||$t,v=(Rn(n)||cg(n)?Rr(n[0]):"length"in i)?[n]:Ai(n),x,E,w,S,C,b,M,I;if(a._targets=v.length?rp(v):tl("GSAP target "+n+" not found. https://gsap.com",!ii.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||eu(c)||eu(u)){if(i=a.vars,x=a.timeline=new bn({data:"nested",defaults:_||{},targets:y&&y.data==="nested"?y.vars.targets:v}),x.kill(),x.parent=x._dp=Ar(a),x._start=0,f||eu(c)||eu(u)){if(S=v.length,M=f&&wg(f),ir(f))for(C in f)~Og.indexOf(C)&&(I||(I={}),I[C]=f[C]);for(E=0;E<S;E++)w=ou(i,Fg),w.stagger=0,m&&(w.yoyoEase=m),I&&Os(w,I),b=v[E],w.duration=+el(c,Ar(a),E,b,v),w.delay=(+el(u,Ar(a),E,b,v)||0)-a._delay,!f&&S===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),x.to(b,w,M?M(E,b,v):0),x._ease=pt.none;x.duration()?c=u=0:a.timeline=0}else if(g){ja(Ci(x.vars.defaults,{ease:"none"})),x._ease=Us(g.ease||i.ease||"none");var O=0,z,V,$;if(Rn(g))g.forEach(function(W){return x.to(v,W,">")}),x.duration();else{w={};for(C in g)C==="ease"||C==="easeEach"||oT(C,g[C],w,g.easeEach);for(C in w)for(z=w[C].sort(function(W,ne){return W.t-ne.t}),O=0,E=0;E<z.length;E++)V=z[E],$={ease:V.e,duration:(V.t-(E?z[E-1].t:0))/100*c},$[C]=V.v,x.to(v,$,O),O+=$.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return d===!0&&!Kd&&(ns=Ar(a),$t.killTweensOf(v),ns=0),nr(y,Ar(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!g&&a._start===xn(y._time)&&ni(h)&&Fw(Ar(a))&&y.data!=="nested")&&(a._tTime=-Ft,a.render(Math.max(0,-u)||0)),p&&yg(Ar(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Ft&&!u?l:i<Ft?0:i,f,d,g,_,p,m,y,v,x;if(!c)Bw(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(f=h,v=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(f=xn(h%_),h===l?(g=this._repeat,f=c):(g=~~(h/_),g&&g===xn(h/_)&&(f=c,g--),f>c&&(f=c)),m=this._yoyo&&g&1,m&&(x=this._yEase,f=c-f),p=Zo(this._tTime,_),f===a&&!o&&this._initted&&g===p)return this._tTime=h,this;g!==p&&(v&&this._yEase&&Ug(v,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==_&&this._initted&&(this._lock=o=1,this.render(xn(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(Mg(this,u?i:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(x||this._ease)(f/c),this._from&&(this.ratio=y=1-y),f&&!a&&!s&&!g&&(mi(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;v&&v.render(i<0?i:v._dur*v._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Wd(this,i,s,o),mi(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&mi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Wd(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&ss(this,1),!s&&!(u&&!a)&&(h||a||m)&&(mi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){il||ti.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||up(this,c),u=this._ease(c/this._dur),rT(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(du(this,0),this.parent||xg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ja(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ns&&ns.vars.overwrite!==!0)._first||Ja(this),this.parent&&o!==this.timeline.totalDuration()&&Jo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ai(i):a,c=this._ptLookup,u=this._pt,h,f,d,g,_,p,m;if((!s||s==="all")&&Nw(a,l))return s==="all"&&(this._pt=0),Ja(this);for(h=this._op=this._op||[],s!=="all"&&(pn(s)&&(_={},Bn(s,function(y){return _[y]=1}),s=_),s=sT(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],s==="all"?(h[m]=s,g=f,d={}):(d=h[m]=h[m]||{},g=s);for(_ in g)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&hu(this,p,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&Ja(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Qa(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return Qa(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return $t.killTweensOf(i,s,o)},e})(rl);Ci(sn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Bn("staggerTo,staggerFrom,staggerFromTo",function(r){sn[r]=function(){var e=new bn,t=qd.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var hp=function(e,t,n){return e[t]=n},zg=function(e,t,n){return e[t](n)},aT=function(e,t,n,i){return e[t](i.fp,n)},lT=function(e,t,n){return e.setAttribute(t,n)},pu=function(e,t){return Qt(e[t])?zg:cu(e[t])&&e.setAttribute?lT:hp},Bg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},cT=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},fp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},dp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},uT=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},hT=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?hu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},fT=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},pp=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},kn=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Bg,this.d=l||this,this.set=c||hp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=fT,this.m=n,this.mt=s,this.tween=i},r})();Bn(ip+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return np[r]=1});gi.TweenMax=gi.TweenLite=sn;gi.TimelineLite=gi.TimelineMax=bn;$t=new bn({sortChildren:!1,defaults:$o,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ii.stringFilter=op;var Ns=[],iu={},dT=[],og=0,pT=0,zd=function(e){return(iu[e]||dT).map(function(t){return t()})},Jd=function(){var e=Date.now(),t=[];e-og>2&&(zd("matchMediaInit"),Ns.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=tr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),zd("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),og=e,zd("matchMedia"))},kg=(function(){function r(t,n){this.selector=n&&Yd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=pT++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Qt(n)&&(s=i,i=n,n=Qt);var o=this,a=function(){var c=Xt,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=Yd(s)),Xt=o,h=i.apply(o,arguments),Qt(h)&&o._r.push(h),Xt=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Qt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Xt;Xt=null,n(this),Xt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof sn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof bn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof sn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Ns.length;o--;)Ns[o].id===this.id&&Ns.splice(o,1)},e.revert=function(n){this.kill(n||{})},r})(),mT=(function(){function r(t){this.contexts=[],this.scope=t,Xt&&Xt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){ir(n)||(n={matches:n});var o=new kg(0,s||this.scope),a=o.conditions={},l,c,u;Xt&&!o.selector&&(o.selector=Xt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=tr.matchMedia(n[c]),l&&(Ns.indexOf(o)<0&&Ns.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Jd):l.addEventListener("change",Jd)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),lu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Pg(i)})},timeline:function(e){return new bn(e)},getTweensOf:function(e,t){return $t.getTweensOf(e,t)},getProperty:function(e,t,n,i){pn(e)&&(e=Ai(e)[0]);var s=rs(e||{}).get,o=n?_g:gg;return n==="native"&&(n=""),e&&(t?o((ei[t]&&ei[t].get||s)(e,t,n,i)):function(a,l,c){return o((ei[a]&&ei[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Ai(e),e.length>1){var i=e.map(function(u){return Pn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=ei[t],a=rs(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;Yo._pt=0,h.init(e,n?u+n:u,Yo,0,[e]),h.render(1,h),Yo._pt&&dp(1,Yo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Pn.to(e,Os((i={},i[t]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return $t.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Us(e.ease,$o.ease)),tg($o,e||{})},config:function(e){return tg(ii,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ei[a]&&!gi[a]&&tl(t+" effect requires "+a+" plugin.")}),Ud[t]=function(a,l,c){return n(Ai(a),Ci(l||{},s),c)},o&&(bn.prototype[t]=function(a,l,c){return this.add(Ud[t](a,ir(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){pt[e]=Us(t)},parseEase:function(e,t){return arguments.length?Us(e,t):pt},getById:function(e){return $t.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new bn(e),i,s;for(n.smoothChildTiming=ni(e.smoothChildTiming),$t.remove(n),n._dp=0,n._time=n._tTime=$t._time,i=$t._first;i;)s=i._next,(t||!(!i._dur&&i instanceof sn&&i.vars.onComplete===i._targets[0]))&&nr(n,i,i._start-i._delay),i=s;return nr($t,n,0),n},context:function(e,t){return e?new kg(e,t):Xt},matchMedia:function(e){return new mT(e)},matchMediaRefresh:function(){return Ns.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Jd()},addEventListener:function(e,t){var n=iu[e]||(iu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=iu[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:Yw,wrapYoyo:$w,distribute:wg,random:Eg,snap:Tg,normalize:qw,getUnit:Sn,clamp:Hw,splitColor:Ig,toArray:Ai,selector:Yd,mapRange:Cg,pipe:Ww,unitize:Xw,interpolate:Zw,shuffle:Sg},install:fg,effects:Ud,ticker:ti,updateRoot:bn.updateRoot,plugins:ei,globalTimeline:$t,core:{PropTween:kn,globals:dg,Tween:sn,Timeline:bn,Animation:rl,getCache:rs,_removeLinkedListItem:hu,reverting:function(){return Cn},context:function(e){return e&&Xt&&(Xt.data.push(e),e._ctx=Xt),Xt},suppressOverwrites:function(e){return Kd=e}}};Bn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return lu[r]=sn[r]});ti.add(bn.updateRoot);Yo=lu.to({},{duration:0});var gT=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},_T=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=gT(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Bd=function(e,t){return{name:e,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(pn(s)&&(l={},Bn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}_T(a,s)}}}},Pn=lu.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Cn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Bd("roundProps",$d),Bd("modifiers"),Bd("snap",Tg))||lu;sn.version=bn.version=Pn.version="3.12.5";hg=1;jd()&&Ko();var xT=pt.Power0,vT=pt.Power1,yT=pt.Power2,MT=pt.Power3,bT=pt.Power4,ST=pt.Linear,wT=pt.Quad,TT=pt.Cubic,ET=pt.Quart,AT=pt.Quint,CT=pt.Strong,RT=pt.Elastic,PT=pt.Back,IT=pt.SteppedEase,LT=pt.Bounce,DT=pt.Sine,UT=pt.Expo,NT=pt.Circ;var Vg,as,ea,Mp,Gs,OT,Hg,bp,FT=function(){return typeof window<"u"},Ir={},Hs=180/Math.PI,ta=Math.PI/180,Qo=Math.atan2,Gg=1e8,Sp=/([A-Z])/g,zT=/(left|right|width|margin|padding|x)/i,BT=/[\s,\(]\S/,rr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},_p=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},kT=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},VT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},HT=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Jg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Kg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},GT=function(e,t,n){return e.style[t]=n},WT=function(e,t,n){return e.style.setProperty(t,n)},XT=function(e,t,n){return e._gsap[t]=n},qT=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},YT=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},$T=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Zt="transform",ri=Zt+"Origin",ZT=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in Ir&&s){if(this.tfm=this.tfm||{},e!=="transform")e=rr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Pr(i,a)}):this.tfm[e]=o.x?o[e]:Pr(i,e),e===ri&&(this.tfm.zOrigin=o.zOrigin);else return rr.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Zt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ri,t,"")),e=Zt}(s||t)&&this.props.push(e,t,s[e])},jg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},JT=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Sp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=bp(),(!s||!s.isStart)&&!n[Zt]&&(jg(n),i.zOrigin&&n[ri]&&(n[ri]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Qg=function(e,t){var n={target:e,props:[],revert:JT,save:ZT};return e._gsap||Pn.core.getCache(e),t&&t.split(",").forEach(function(i){return n.save(i)}),n},e_,xp=function(e,t){var n=as.createElementNS?as.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):as.createElement(e);return n&&n.style?n:as.createElement(e)},sr=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Sp,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,na(t)||t,1)||""},Wg="O,Moz,ms,Ms,Webkit".split(","),na=function(e,t,n){var i=t||Gs,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Wg[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Wg[o]:"")+e},vp=function(){FT()&&window.document&&(Vg=window,as=Vg.document,ea=as.documentElement,Gs=xp("div")||{style:{}},OT=xp("div"),Zt=na(Zt),ri=Zt+"Origin",Gs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",e_=!!na("perspective"),bp=Pn.core.reverting,Mp=1)},mp=function r(e){var t=xp("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(ea.appendChild(t),t.appendChild(this),this.style.display="block",e)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),ea.removeChild(t),this.style.cssText=s,o},Xg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},t_=function(e){var t;try{t=e.getBBox()}catch{t=mp.call(e,!0)}return t&&(t.width||t.height)||e.getBBox===mp||(t=mp.call(e,!0)),t&&!t.width&&!t.x&&!t.y?{x:+Xg(e,["x","cx","x1"])||0,y:+Xg(e,["y","cy","y1"])||0,width:0,height:0}:t},n_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&t_(e))},Ws=function(e,t){if(t){var n=e.style,i;t in Ir&&t!==ri&&(t=Zt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Sp,"-$1").toLowerCase())):n.removeAttribute(t)}},ls=function(e,t,n,i,s,o){var a=new kn(e._pt,t,n,0,1,o?Kg:Jg);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},qg={deg:1,rad:1,turn:1},KT={grid:1,flex:1},cs=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Gs.style,l=zT.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",g,_,p,m;if(i===o||!s||qg[i]||qg[o])return s;if(o!=="px"&&!f&&(s=r(e,t,n,"px")),m=e.getCTM&&n_(e),(d||o==="%")&&(Ir[t]||~t.indexOf("adius")))return g=m?e.getBBox()[l?"width":"height"]:e[u],en(d?s/g*h:s/100*g);if(a[l?"width":"height"]=h+(f?o:i),_=~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===as||!_.appendChild)&&(_=as.body),p=_._gsap,p&&d&&p.width&&l&&p.time===ti.time&&!p.uncache)return en(s/p.width*h);if(d&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=h+i,g=e[u],y?e.style[t]=y:Ws(e,t)}else(d||o==="%")&&!KT[sr(_,"display")]&&(a.position=sr(e,"position")),_===e&&(a.position="static"),_.appendChild(Gs),g=Gs[u],_.removeChild(Gs),a.position="absolute";return l&&d&&(p=rs(_),p.time=ti.time,p.width=_[u]),en(f?g*s/h:g&&s?h/g*s:0)},Pr=function(e,t,n,i){var s;return Mp||vp(),t in rr&&t!=="transform"&&(t=rr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ir[t]&&t!=="transform"?(s=ll(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:gu(sr(e,ri))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=mu[t]&&mu[t](e,t,n)||sr(e,t)||sp(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?cs(e,t,s,n)+n:s},jT=function(e,t,n,i){if(!n||n==="none"){var s=na(t,e,1),o=s&&sr(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=sr(e,"borderTopColor"))}var a=new kn(this._pt,e.style,t,0,1,fp),l=0,c=0,u,h,f,d,g,_,p,m,y,v,x,E;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(_=e.style[t],e.style[t]=i,i=sr(e,t)||i,_?e.style[t]=_:Ws(e,t)),u=[n,i],op(u),n=u[0],i=u[1],f=n.match(Fs)||[],E=i.match(Fs)||[],E.length){for(;h=Fs.exec(i);)p=h[0],y=i.substring(l,h.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),p!==(_=f[c++]||"")&&(d=parseFloat(_)||0,x=_.substr((d+"").length),p.charAt(1)==="="&&(p=zs(d,p)+x),m=parseFloat(p),v=p.substr((m+"").length),l=Fs.lastIndex-v.length,v||(v=v||ii.units[t]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(d=cs(e,t,_,v)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:d,c:m-d,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?Kg:Jg;return ep.test(i)&&(a.e=0),this._pt=a,a},Yg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},QT=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Yg[n]||n,t[1]=Yg[i]||i,t.join(" ")},eE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Ir[a]&&(l=1,a=a==="transformOrigin"?ri:Zt),Ws(n,a);l&&(Ws(n,Zt),o&&(o.svg&&n.removeAttribute("transform"),ll(n,1),o.uncache=1,jg(i)))}},mu={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new kn(e._pt,t,n,0,0,eE);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},al=[1,0,0,1,0,0],i_={},r_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},$g=function(e){var t=sr(e,Zt);return r_(t)?al:t.substr(7).match(Qd).map(en)},wp=function(e,t){var n=e._gsap||rs(e),i=e.style,s=$g(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?al:s):(s===al&&!e.offsetParent&&e!==ea&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent)&&(c=1,a=e.nextElementSibling,ea.appendChild(e)),s=$g(e),l?i.display=l:Ws(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):ea.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},yp=function(e,t,n,i,s,o){var a=e._gsap,l=s||wp(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],_=l[2],p=l[3],m=l[4],y=l[5],v=t.split(" "),x=parseFloat(v[0])||0,E=parseFloat(v[1])||0,w,S,C,b;n?l!==al&&(S=d*p-g*_)&&(C=x*(p/S)+E*(-_/S)+(_*y-p*m)/S,b=x*(-g/S)+E*(d/S)-(d*y-g*m)/S,x=C,E=b):(w=t_(e),x=w.x+(~v[0].indexOf("%")?x/100*w.width:x),E=w.y+(~(v[1]||v[0]).indexOf("%")?E/100*w.height:E)),i||i!==!1&&a.smooth?(m=x-c,y=E-u,a.xOffset=h+(m*d+y*_)-m,a.yOffset=f+(m*g+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=E,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[ri]="0px 0px",o&&(ls(o,a,"xOrigin",c,x),ls(o,a,"yOrigin",u,E),ls(o,a,"xOffset",h,a.xOffset),ls(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+E)},ll=function(e,t){var n=e._gsap||new ap(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=sr(e,ri)||"0",u,h,f,d,g,_,p,m,y,v,x,E,w,S,C,b,M,I,O,z,V,$,W,ne,Z,le,L,pe,Be,et,Q,ce;return u=h=f=_=p=m=y=v=x=0,d=g=1,n.svg=!!(e.getCTM&&n_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Zt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Zt]!=="none"?l[Zt]:"")),i.scale=i.rotate=i.translate="none"),S=wp(e,n.svg),n.svg&&(n.uncache?(Z=e.getBBox(),c=n.xOrigin-Z.x+"px "+(n.yOrigin-Z.y)+"px",ne=""):ne=!t&&e.getAttribute("data-svg-origin"),yp(e,ne||c,!!ne||n.originIsAbsolute,n.smooth!==!1,S)),E=n.xOrigin||0,w=n.yOrigin||0,S!==al&&(I=S[0],O=S[1],z=S[2],V=S[3],u=$=S[4],h=W=S[5],S.length===6?(d=Math.sqrt(I*I+O*O),g=Math.sqrt(V*V+z*z),_=I||O?Qo(O,I)*Hs:0,y=z||V?Qo(z,V)*Hs+_:0,y&&(g*=Math.abs(Math.cos(y*ta))),n.svg&&(u-=E-(E*I+w*z),h-=w-(E*O+w*V))):(ce=S[6],et=S[7],L=S[8],pe=S[9],Be=S[10],Q=S[11],u=S[12],h=S[13],f=S[14],C=Qo(ce,Be),p=C*Hs,C&&(b=Math.cos(-C),M=Math.sin(-C),ne=$*b+L*M,Z=W*b+pe*M,le=ce*b+Be*M,L=$*-M+L*b,pe=W*-M+pe*b,Be=ce*-M+Be*b,Q=et*-M+Q*b,$=ne,W=Z,ce=le),C=Qo(-z,Be),m=C*Hs,C&&(b=Math.cos(-C),M=Math.sin(-C),ne=I*b-L*M,Z=O*b-pe*M,le=z*b-Be*M,Q=V*M+Q*b,I=ne,O=Z,z=le),C=Qo(O,I),_=C*Hs,C&&(b=Math.cos(C),M=Math.sin(C),ne=I*b+O*M,Z=$*b+W*M,O=O*b-I*M,W=W*b-$*M,I=ne,$=Z),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),d=en(Math.sqrt(I*I+O*O+z*z)),g=en(Math.sqrt(W*W+ce*ce)),C=Qo($,W),y=Math.abs(C)>2e-4?C*Hs:0,x=Q?1/(Q<0?-Q:Q):0),n.svg&&(ne=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!r_(sr(e,Zt)),ne&&e.setAttribute("transform",ne))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(d*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=en(d),n.scaleY=en(g),n.rotation=en(_)+a,n.rotationX=en(p)+a,n.rotationY=en(m)+a,n.skewX=y+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ri]=gu(c)),n.xOffset=n.yOffset=0,n.force3D=ii.force3D,n.renderTransform=n.svg?nE:e_?s_:tE,n.uncache=0,n},gu=function(e){return(e=e.split(" "))[0]+" "+e[1]},gp=function(e,t,n){var i=Sn(t);return en(parseFloat(t)+parseFloat(cs(e,"x",n+"px",i)))+i},tE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,s_(e,t)},ks="0deg",ol="0px",Vs=") ",s_=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,y=n.target,v=n.zOrigin,x="",E=m==="auto"&&e&&e!==1||m===!0;if(v&&(h!==ks||u!==ks)){var w=parseFloat(u)*ta,S=Math.sin(w),C=Math.cos(w),b;w=parseFloat(h)*ta,b=Math.cos(w),o=gp(y,o,S*b*-v),a=gp(y,a,-Math.sin(w)*-v),l=gp(y,l,C*b*-v+v)}p!==ol&&(x+="perspective("+p+Vs),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(E||o!==ol||a!==ol||l!==ol)&&(x+=l!==ol||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Vs),c!==ks&&(x+="rotate("+c+Vs),u!==ks&&(x+="rotateY("+u+Vs),h!==ks&&(x+="rotateX("+h+Vs),(f!==ks||d!==ks)&&(x+="skew("+f+", "+d+Vs),(g!==1||_!==1)&&(x+="scale("+g+", "+_+Vs),y.style[Zt]=x||"translate(0, 0)"},nE=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,y=n.forceCSS,v=parseFloat(o),x=parseFloat(a),E,w,S,C,b;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ta,c*=ta,E=Math.cos(l)*h,w=Math.sin(l)*h,S=Math.sin(l-c)*-f,C=Math.cos(l-c)*f,c&&(u*=ta,b=Math.tan(c-u),b=Math.sqrt(1+b*b),S*=b,C*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),E*=b,w*=b)),E=en(E),w=en(w),S=en(S),C=en(C)):(E=h,C=f,w=S=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=cs(d,"x",o,"px"),x=cs(d,"y",a,"px")),(g||_||p||m)&&(v=en(v+g-(g*E+_*S)+p),x=en(x+_-(g*w+_*C)+m)),(i||s)&&(b=d.getBBox(),v=en(v+i/100*b.width),x=en(x+s/100*b.height)),b="matrix("+E+","+w+","+S+","+C+","+v+","+x+")",d.setAttribute("transform",b),y&&(d.style[Zt]=b)},iE=function(e,t,n,i,s){var o=360,a=pn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Hs:1),c=l-i,u=i+c+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*Gg)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*Gg)%o-~~(c/o)*o)),e._pt=f=new kn(e._pt,t,n,i,c,kT),f.e=u,f.u="deg",e._props.push(n),f},Zg=function(e,t){for(var n in t)e[n]=t[n];return e},rE=function(e,t,n){var i=Zg({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Zt]=t,a=ll(n,1),Ws(n,Zt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Zt],o[Zt]=t,a=ll(n,1),o[Zt]=c);for(l in Ir)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=Sn(c),g=Sn(u),h=d!==g?cs(n,l,c,g):parseFloat(c),f=parseFloat(u),e._pt=new kn(e._pt,a,l,h,f-h,_p),e._pt.u=g||0,e._props.push(l));Zg(a,i)};Bn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});mu[e>1?"border"+r:r]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(g){return Pr(a,g,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(g,_){return d[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,d,h)}});var Tp={name:"css",register:vp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,f,d,g,_,p,m,y,v,x,E,w,S,C;Mp||vp(),this.styles=this.styles||Qg(e),C=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(ei[_]&&cp(_,t,n,i,e,s)))){if(d=typeof u,g=mu[_],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=jo(u)),g)g(this,e,_,u,n)&&(S=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Cr.lastIndex=0,Cr.test(c)||(p=Sn(c),m=Sn(u)),m?p!==m&&(c=cs(e,_,c,m)+m):p&&(u+=p),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),C.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],pn(c)&&~c.indexOf("random(")&&(c=jo(c)),Sn(c+"")||c==="auto"||(c+=ii.units[_]||Sn(Pr(e,_))||""),(c+"").charAt(1)==="="&&(c=Pr(e,_))):c=Pr(e,_),f=parseFloat(c),y=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),_ in rr&&(_==="autoAlpha"&&(f===1&&Pr(e,"visibility")==="hidden"&&h&&(f=0),C.push("visibility",0,a.visibility),ls(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=rr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),v=_ in Ir,v){if(this.styles.save(_),x||(E=e._gsap,E.renderTransform&&!t.parseTransform||ll(e,t.parseTransform),w=t.smoothOrigin!==!1&&E.smooth,x=this._pt=new kn(this._pt,a,Zt,0,1,E.renderTransform,E,0,-1),x.dep=1),_==="scale")this._pt=new kn(this._pt,E,"scaleY",E.scaleY,(y?zs(E.scaleY,y+h):h)-E.scaleY||0,_p),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){C.push(ri,0,a[ri]),u=QT(u),E.svg?yp(e,u,0,w,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&ls(this,E,"zOrigin",E.zOrigin,m),ls(this,a,_,gu(c),gu(u)));continue}else if(_==="svgOrigin"){yp(e,u,1,w,0,this);continue}else if(_ in i_){iE(this,E,_,f,y?zs(f,y+u):u);continue}else if(_==="smoothOrigin"){ls(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){rE(this,u,e);continue}}else _ in a||(_=na(_)||_);if(v||(h||h===0)&&(f||f===0)&&!BT.test(u)&&_ in a)p=(c+"").substr((f+"").length),h||(h=0),m=Sn(u)||(_ in ii.units?ii.units[_]:p),p!==m&&(f=cs(e,_,c,m)),this._pt=new kn(this._pt,v?E:a,_,f,(y?zs(f,y+h):h)-f,!v&&(m==="px"||_==="zIndex")&&t.autoRound!==!1?HT:_p),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=VT);else if(_ in a)jT.call(this,e,_,c,y?y+u:u);else if(_ in e)this.add(e,_,c||e[_],y?y+u:u,i,s);else if(_!=="parseTransform"){uu(_,u);continue}v||(_ in a?C.push(_,0,a[_]):C.push(_,1,c||e[_])),o.push(_)}}S&&pp(this)},render:function(e,t){if(t.tween._time||!bp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Pr,aliases:rr,getSetter:function(e,t,n){var i=rr[t];return i&&i.indexOf(",")<0&&(t=i),t in Ir&&t!==ri&&(e._gsap.x||Pr(e,"x"))?n&&Hg===n?t==="scale"?qT:XT:(Hg=n||{})&&(t==="scale"?YT:$T):e.style&&!cu(e.style[t])?GT:~t.indexOf("-")?WT:pu(e,t)},core:{_removeProperty:Ws,_getMatrix:wp}};Pn.utils.checkPrefix=na;Pn.core.getStyleSaver=Qg;(function(r,e,t,n){var i=Bn(r+","+e+","+t,function(s){Ir[s]=1});Bn(e,function(s){ii.units[s]="deg",i_[s]=1}),rr[i[13]]=r+","+e,Bn(n,function(s){var o=s.split(":");rr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Bn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ii.units[r]="px"});Pn.registerPlugin(Tp);var qt=Pn.registerPlugin(Tp)||Pn,FA=qt.core.Tween;function o_(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function sE(r,e,t){return e&&o_(r.prototype,e),t&&o_(r,t),r}var wn,vu,oE,_i,us,hs,ra,l_,Xs,ul,c_,Lr,Gi,u_,h_=function(){return wn||typeof window<"u"&&(wn=window.gsap)&&wn.registerPlugin&&wn},f_=1,ia=[],ht=[],Wi=[],hl=Date.now,Ep=function(e,t){return t},aE=function(){var e=ul.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,ht),i.push.apply(i,Wi),ht=n,Wi=i,Ep=function(o,a){return t[o](a)}},Ur=function(e,t){return~Wi.indexOf(e)&&Wi[Wi.indexOf(e)+1][t]},fl=function(e){return!!~c_.indexOf(e)},Hn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Vn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},_u="scrollLeft",xu="scrollTop",Ap=function(){return Lr&&Lr.isPressed||ht.cache++},yu=function(e,t){var n=function i(s){if(s||s===0){f_&&(_i.history.scrollRestoration="manual");var o=Lr&&Lr.isPressed;s=i.v=Math.round(s)||(Lr&&Lr.iOS?1:0),e(s),i.cacheID=ht.cache,o&&Ep("ss",s)}else(t||ht.cache!==i.cacheID||Ep("ref"))&&(i.cacheID=ht.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},In={s:_u,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:yu(function(r){return arguments.length?_i.scrollTo(r,ln.sc()):_i.pageXOffset||us[_u]||hs[_u]||ra[_u]||0})},ln={s:xu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:In,sc:yu(function(r){return arguments.length?_i.scrollTo(In.sc(),r):_i.pageYOffset||us[xu]||hs[xu]||ra[xu]||0})},Gn=function(e,t){return(t&&t._ctx&&t._ctx.selector||wn.utils.toArray)(e)[0]||(typeof e=="string"&&wn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Dr=function(e,t){var n=t.s,i=t.sc;fl(e)&&(e=us.scrollingElement||hs);var s=ht.indexOf(e),o=i===ln.sc?1:2;!~s&&(s=ht.push(e)-1),ht[s+o]||Hn(e,"scroll",Ap);var a=ht[s+o],l=a||(ht[s+o]=yu(Ur(e,n),!0)||(fl(e)?i:yu(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=wn.getProperty(e,"scrollBehavior")==="smooth"),l},Mu=function(e,t,n){var i=e,s=e,o=hl(),a=o,l=t||50,c=Math.max(500,l*3),u=function(g,_){var p=hl();_||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},f=function(g){var _=a,p=s,m=hl();return(g||g===0)&&g!==i&&u(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-_)*1e3};return{update:u,reset:h,getVelocity:f}},cl=function(e,t){return t&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},a_=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},d_=function(){ul=wn.core.globals().ScrollTrigger,ul&&ul.core&&aE()},p_=function(e){return wn=e||h_(),!vu&&wn&&typeof document<"u"&&document.body&&(_i=window,us=document,hs=us.documentElement,ra=us.body,c_=[_i,us,hs,ra],oE=wn.utils.clamp,u_=wn.core.context||function(){},Xs="onpointerenter"in ra?"pointer":"mouse",l_=tn.isTouch=_i.matchMedia&&_i.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in _i||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Gi=tn.eventTypes=("ontouchstart"in hs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in hs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return f_=0},500),d_(),vu=1),vu};In.op=ln;ht.cache=0;var tn=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){vu||p_(wn)||console.warn("Please gsap.registerPlugin(Observer)"),ul||d_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,y=n.onDrag,v=n.onPress,x=n.onRelease,E=n.onRight,w=n.onLeft,S=n.onUp,C=n.onDown,b=n.onChangeX,M=n.onChangeY,I=n.onChange,O=n.onToggleX,z=n.onToggleY,V=n.onHover,$=n.onHoverEnd,W=n.onMove,ne=n.ignoreCheck,Z=n.isNormalizer,le=n.onGestureStart,L=n.onGestureEnd,pe=n.onWheel,Be=n.onEnable,et=n.onDisable,Q=n.onClick,ce=n.scrollSpeed,Ee=n.capture,oe=n.allowClicks,Ae=n.lockAxis,Ne=n.onLockAxis;this.target=a=Gn(a)||hs,this.vars=n,d&&(d=wn.utils.toArray(d)),i=i||1e-9,s=s||0,g=g||1,ce=ce||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(_i.getComputedStyle(ra).lineHeight)||22);var J,ue,B,k,P,me,re,F=this,he=0,Oe=0,_e=n.passive||!u,R=Dr(a,In),T=Dr(a,ln),X=R(),q=T(),Y=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Gi[0]==="pointerdown",ie=fl(a),we=a.ownerDocument||us,ve=[0,0,0],Ce=[0,0,0],Ye=0,D=function(){return Ye=hl()},ee=function(Ge,tt){return(F.event=Ge)&&d&&~d.indexOf(Ge.target)||tt&&Y&&Ge.pointerType!=="touch"||ne&&ne(Ge,tt)},fe=function(){F._vx.reset(),F._vy.reset(),ue.pause(),h&&h(F)},xe=function(){var Ge=F.deltaX=a_(ve),tt=F.deltaY=a_(Ce),Re=Math.abs(Ge)>=i,$e=Math.abs(tt)>=i;I&&(Re||$e)&&I(F,Ge,tt,ve,Ce),Re&&(E&&F.deltaX>0&&E(F),w&&F.deltaX<0&&w(F),b&&b(F),O&&F.deltaX<0!=he<0&&O(F),he=F.deltaX,ve[0]=ve[1]=ve[2]=0),$e&&(C&&F.deltaY>0&&C(F),S&&F.deltaY<0&&S(F),M&&M(F),z&&F.deltaY<0!=Oe<0&&z(F),Oe=F.deltaY,Ce[0]=Ce[1]=Ce[2]=0),(k||B)&&(W&&W(F),B&&(y(F),B=!1),k=!1),me&&!(me=!1)&&Ne&&Ne(F),P&&(pe(F),P=!1),J=0},de=function(Ge,tt,Re){ve[Re]+=Ge,Ce[Re]+=tt,F._vx.update(Ge),F._vy.update(tt),c?J||(J=requestAnimationFrame(xe)):xe()},ze=function(Ge,tt){Ae&&!re&&(F.axis=re=Math.abs(Ge)>Math.abs(tt)?"x":"y",me=!0),re!=="y"&&(ve[2]+=Ge,F._vx.update(Ge,!0)),re!=="x"&&(Ce[2]+=tt,F._vy.update(tt,!0)),c?J||(J=requestAnimationFrame(xe)):xe()},Le=function(Ge){if(!ee(Ge,1)){Ge=cl(Ge,u);var tt=Ge.clientX,Re=Ge.clientY,$e=tt-F.x,ke=Re-F.y,Ke=F.isDragging;F.x=tt,F.y=Re,(Ke||Math.abs(F.startX-tt)>=s||Math.abs(F.startY-Re)>=s)&&(y&&(B=!0),Ke||(F.isDragging=!0),ze($e,ke),Ke||p&&p(F))}},qe=F.onPress=function(De){ee(De,1)||De&&De.button||(F.axis=re=null,ue.pause(),F.isPressed=!0,De=cl(De),he=Oe=0,F.startX=F.x=De.clientX,F.startY=F.y=De.clientY,F._vx.reset(),F._vy.reset(),Hn(Z?a:we,Gi[1],Le,_e,!0),F.deltaX=F.deltaY=0,v&&v(F))},U=F.onRelease=function(De){if(!ee(De,1)){Vn(Z?a:we,Gi[1],Le,!0);var Ge=!isNaN(F.y-F.startY),tt=F.isDragging,Re=tt&&(Math.abs(F.x-F.startX)>3||Math.abs(F.y-F.startY)>3),$e=cl(De);!Re&&Ge&&(F._vx.reset(),F._vy.reset(),u&&oe&&wn.delayedCall(.08,function(){if(hl()-Ye>300&&!De.defaultPrevented){if(De.target.click)De.target.click();else if(we.createEvent){var ke=we.createEvent("MouseEvents");ke.initMouseEvent("click",!0,!0,_i,1,$e.screenX,$e.screenY,$e.clientX,$e.clientY,!1,!1,!1,!1,0,null),De.target.dispatchEvent(ke)}}})),F.isDragging=F.isGesturing=F.isPressed=!1,h&&tt&&!Z&&ue.restart(!0),m&&tt&&m(F),x&&x(F,Re)}},Me=function(Ge){return Ge.touches&&Ge.touches.length>1&&(F.isGesturing=!0)&&le(Ge,F.isDragging)},te=function(){return(F.isGesturing=!1)||L(F)},se=function(Ge){if(!ee(Ge)){var tt=R(),Re=T();de((tt-X)*ce,(Re-q)*ce,1),X=tt,q=Re,h&&ue.restart(!0)}},be=function(Ge){if(!ee(Ge)){Ge=cl(Ge,u),pe&&(P=!0);var tt=(Ge.deltaMode===1?l:Ge.deltaMode===2?_i.innerHeight:1)*g;de(Ge.deltaX*tt,Ge.deltaY*tt,0),h&&!Z&&ue.restart(!0)}},Te=function(Ge){if(!ee(Ge)){var tt=Ge.clientX,Re=Ge.clientY,$e=tt-F.x,ke=Re-F.y;F.x=tt,F.y=Re,k=!0,h&&ue.restart(!0),($e||ke)&&ze($e,ke)}},je=function(Ge){F.event=Ge,V(F)},ct=function(Ge){F.event=Ge,$(F)},Pt=function(Ge){return ee(Ge)||cl(Ge,u)&&Q(F)};ue=F._dc=wn.delayedCall(f||.25,fe).pause(),F.deltaX=F.deltaY=0,F._vx=Mu(0,50,!0),F._vy=Mu(0,50,!0),F.scrollX=R,F.scrollY=T,F.isDragging=F.isGesturing=F.isPressed=!1,u_(this),F.enable=function(De){return F.isEnabled||(Hn(ie?we:a,"scroll",Ap),o.indexOf("scroll")>=0&&Hn(ie?we:a,"scroll",se,_e,Ee),o.indexOf("wheel")>=0&&Hn(a,"wheel",be,_e,Ee),(o.indexOf("touch")>=0&&l_||o.indexOf("pointer")>=0)&&(Hn(a,Gi[0],qe,_e,Ee),Hn(we,Gi[2],U),Hn(we,Gi[3],U),oe&&Hn(a,"click",D,!0,!0),Q&&Hn(a,"click",Pt),le&&Hn(we,"gesturestart",Me),L&&Hn(we,"gestureend",te),V&&Hn(a,Xs+"enter",je),$&&Hn(a,Xs+"leave",ct),W&&Hn(a,Xs+"move",Te)),F.isEnabled=!0,De&&De.type&&qe(De),Be&&Be(F)),F},F.disable=function(){F.isEnabled&&(ia.filter(function(De){return De!==F&&fl(De.target)}).length||Vn(ie?we:a,"scroll",Ap),F.isPressed&&(F._vx.reset(),F._vy.reset(),Vn(Z?a:we,Gi[1],Le,!0)),Vn(ie?we:a,"scroll",se,Ee),Vn(a,"wheel",be,Ee),Vn(a,Gi[0],qe,Ee),Vn(we,Gi[2],U),Vn(we,Gi[3],U),Vn(a,"click",D,!0),Vn(a,"click",Pt),Vn(we,"gesturestart",Me),Vn(we,"gestureend",te),Vn(a,Xs+"enter",je),Vn(a,Xs+"leave",ct),Vn(a,Xs+"move",Te),F.isEnabled=F.isPressed=F.isDragging=!1,et&&et(F))},F.kill=F.revert=function(){F.disable();var De=ia.indexOf(F);De>=0&&ia.splice(De,1),Lr===F&&(Lr=0)},ia.push(F),Z&&fl(a)&&(Lr=F),F.enable(_)},sE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();tn.version="3.12.5";tn.create=function(r){return new tn(r)};tn.register=p_;tn.getAll=function(){return ia.slice()};tn.getById=function(r){return ia.filter(function(e){return e.vars.id===r})[0]};h_()&&wn.registerPlugin(tn);var He,aa,mt,Jt,Xi,Vt,L_,Fu,Tl,vl,pl,bu,Ln,Vu,Np,Xn,m_,g_,la,D_,Cp,U_,Wn,Op,N_,O_,fs,Fp,Hp,ca,Gp,zu,zp,Rp,Su=1,Dn=Date.now,Pp=Dn(),Ii=0,ml=0,__=function(e,t,n){var i=vi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},x_=function(e,t){return t&&(!vi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},lE=function r(){return ml&&requestAnimationFrame(r)},v_=function(){return Vu=1},y_=function(){return Vu=0},or=function(e){return e},gl=function(e){return Math.round(e*1e5)/1e5||0},F_=function(){return typeof window<"u"},z_=function(){return He||F_()&&(He=window.gsap)&&He.registerPlugin&&He},Ks=function(e){return!!~L_.indexOf(e)},B_=function(e){return(e==="Height"?Gp:mt["inner"+e])||Xi["client"+e]||Vt["client"+e]},k_=function(e){return Ur(e,"getBoundingClientRect")||(Ks(e)?function(){return Ou.width=mt.innerWidth,Ou.height=Gp,Ou}:function(){return Nr(e)})},cE=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Ur(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?B_(s):e["client"+s])||0}},uE=function(e,t){return!t||~Wi.indexOf(e)?k_(e):function(){return Ou}},ar=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Ur(e,n))?o()-k_(e)()[s]:Ks(e)?(Xi[n]||Vt[n])-B_(i):e[n]-e["offset"+i])},wu=function(e,t){for(var n=0;n<la.length;n+=3)(!t||~t.indexOf(la[n+1]))&&e(la[n],la[n+1],la[n+2])},vi=function(e){return typeof e=="string"},Yn=function(e){return typeof e=="function"},_l=function(e){return typeof e=="number"},qs=function(e){return typeof e=="object"},dl=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Ip=function(e,t){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e)}):t(e);n&&n.totalTime&&(e.callbackAnimation=n)}},sa=Math.abs,V_="left",H_="top",Wp="right",Xp="bottom",$s="width",Zs="height",yl="Right",Ml="Left",bl="Top",Sl="Bottom",cn="padding",Ri="margin",ha="Width",qp="Height",mn="px",Pi=function(e){return mt.getComputedStyle(e)},hE=function(e){var t=Pi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},M_=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Nr=function(e,t){var n=t&&Pi(e)[Np]!=="matrix(1, 0, 0, 1, 0, 0)"&&He.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect();return n&&n.progress(0).kill(),i},Bu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},G_=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},fE=function(e){return function(t){return He.utils.snap(G_(e),t)}},Yp=function(e){var t=He.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},dE=function(e){return function(t,n){return Yp(G_(e))(t,n.direction)}},Tu=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},yn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},vn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Eu=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},b_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Au={toggleActions:"play",anticipatePin:0},ku={top:0,left:0,center:.5,bottom:1,right:1},Lu=function(e,t){if(vi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in ku?ku[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Cu=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,g=Jt.createElement("div"),_=Ks(n)||Ur(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=_?Vt:n,y=e.indexOf("start")!==-1,v=y?c:u,x="border-color:"+v+";font-size:"+h+";color:"+v+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(x+=(i===ln?Wp:Xp)+":"+(o+parseFloat(f))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=x,g.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],Du(g,0,i,y),g},Du=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+ha]=1,s["border"+a+ha]=0,s[n.p]=t+"px",He.set(e,s)},ft=[],Bp={},El,S_=function(){return Dn()-Ii>34&&(El||(El=requestAnimationFrame(Or)))},oa=function(){(!Wn||!Wn.isPressed||Wn.startX>Vt.clientWidth)&&(ht.cache++,Wn?El||(El=requestAnimationFrame(Or)):Or(),Ii||Qs("scrollStart"),Ii=Dn())},Lp=function(){O_=mt.innerWidth,N_=mt.innerHeight},xl=function(){ht.cache++,!Ln&&!U_&&!Jt.fullscreenElement&&!Jt.webkitFullscreenElement&&(!Op||O_!==mt.innerWidth||Math.abs(mt.innerHeight-N_)>mt.innerHeight*.25)&&Fu.restart(!0)},js={},pE=[],W_=function r(){return vn(lt,"scrollEnd",r)||Ys(!0)},Qs=function(e){return js[e]&&js[e].map(function(t){return t()})||pE},xi=[],X_=function(e){for(var t=0;t<xi.length;t+=5)(!e||xi[t+4]&&xi[t+4].query===e)&&(xi[t].style.cssText=xi[t+1],xi[t].getBBox&&xi[t].setAttribute("transform",xi[t+2]||""),xi[t+3].uncache=1)},$p=function(e,t){var n;for(Xn=0;Xn<ft.length;Xn++)n=ft[Xn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));zu=!0,t&&X_(t),t||Qs("revert")},q_=function(e,t){ht.cache++,(t||!qn)&&ht.forEach(function(n){return Yn(n)&&n.cacheID++&&(n.rec=0)}),vi(e)&&(mt.history.scrollRestoration=Hp=e)},qn,Js=0,w_,mE=function(){if(w_!==Js){var e=w_=Js;requestAnimationFrame(function(){return e===Js&&Ys(!0)})}},Y_=function(){Vt.appendChild(ca),Gp=!Wn&&ca.offsetHeight||mt.innerHeight,Vt.removeChild(ca)},T_=function(e){return Tl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ys=function(e,t){if(Ii&&!e&&!zu){yn(lt,"scrollEnd",W_);return}Y_(),qn=lt.isRefreshing=!0,ht.forEach(function(i){return Yn(i)&&++i.cacheID&&(i.rec=i())});var n=Qs("refreshInit");D_&&lt.sort(),t||$p(),ht.forEach(function(i){Yn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ft.slice(0).forEach(function(i){return i.refresh()}),zu=!1,ft.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),zp=1,T_(!0),ft.forEach(function(i){var s=ar(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),T_(!1),zp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ht.forEach(function(i){Yn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),q_(Hp,1),Fu.pause(),Js++,qn=2,Or(2),ft.forEach(function(i){return Yn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),qn=lt.isRefreshing=!1,Qs("refresh")},kp=0,Uu=1,wl,Or=function(e){if(e===2||!qn&&!zu){lt.isUpdating=!0,wl&&wl.update(0);var t=ft.length,n=Dn(),i=n-Pp>=50,s=t&&ft[0].scroll();if(Uu=kp>s?-1:1,qn||(kp=s),i&&(Ii&&!Vu&&n-Ii>200&&(Ii=0,Qs("scrollEnd")),pl=Pp,Pp=n),Uu<0){for(Xn=t;Xn-- >0;)ft[Xn]&&ft[Xn].update(0,i);Uu=1}else for(Xn=0;Xn<t;Xn++)ft[Xn]&&ft[Xn].update(0,i);lt.isUpdating=!1}El=0},Vp=[V_,H_,Xp,Wp,Ri+Sl,Ri+yl,Ri+bl,Ri+Ml,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Nu=Vp.concat([$s,Zs,"boxSizing","max"+ha,"max"+qp,"position",Ri,cn,cn+bl,cn+yl,cn+Sl,cn+Ml]),gE=function(e,t,n){ua(n);var i=e._gsap;if(i.spacerIsNative)ua(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Dp=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Vp.length,o=t.style,a=e.style,l;s--;)l=Vp[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Xp]=a[Wp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[$s]=Bu(e,In)+mn,o[Zs]=Bu(e,ln)+mn,o[cn]=a[Ri]=a[H_]=a[V_]="0",ua(i),a[$s]=a["max"+ha]=n[$s],a[Zs]=a["max"+qp]=n[Zs],a[cn]=n[cn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},_E=/([A-Z])/g,ua=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||He.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(_E,"-$1").toLowerCase())}},Ru=function(e){for(var t=Nu.length,n=e.style,i=[],s=0;s<t;s++)i.push(Nu[s],n[Nu[s]]);return i.t=e,i},xE=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Ou={left:0,top:0},E_=function(e,t,n,i,s,o,a,l,c,u,h,f,d,g){Yn(e)&&(e=e(l)),vi(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Lu("0"+e.substr(3),n):0));var _=d?d.time():0,p,m,y;if(d&&d.seek(0),isNaN(e)||(e=+e),_l(e))d&&(e=He.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&Du(a,n,i,!0);else{Yn(t)&&(t=t(l));var v=(e||"0").split(" "),x,E,w,S;y=Gn(t,l)||Vt,x=Nr(y)||{},(!x||!x.left&&!x.top)&&Pi(y).display==="none"&&(S=y.style.display,y.style.display="block",x=Nr(y),S?y.style.display=S:y.style.removeProperty("display")),E=Lu(v[0],x[i.d]),w=Lu(v[1]||"0",n),e=x[i.p]-c[i.p]-u+E+s-w,a&&Du(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(g&&(l[g]=e||-.001,e<0&&(e=0)),o){var C=e+n,b=o._isStart;p="scroll"+i.d2,Du(o,C,i,b&&C>20||!b&&(h?Math.max(Vt[p],Xi[p]):o.parentNode[p])<=C+1),h&&(c=Nr(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+mn))}return d&&y&&(p=Nr(y),d.seek(f),m=Nr(y),d._caScrollDist=p[i.p]-m[i.p],e=e/d._caScrollDist*f),d&&d.seek(_),d?e:Math.round(e)},vE=/(webkit|moz|length|cssText|inset)/i,A_=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Vt){e._stOrig=s.cssText,a=Pi(e);for(o in a)!+o&&!vE.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;He.core.getCache(e).uncache=1,t.appendChild(e)}},$_=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},Pu=function(e,t,n){var i={};i[t.p]="+="+n,He.set(e,i)},C_=function(e,t){var n=Dr(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,h){var f=o.tween,d=l.onComplete,g={};c=c||n();var _=$_(n,c,function(){f.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){ht.cache++,o.tween&&Or()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=He.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},yn(e,"wheel",n.wheelHandler),lt.isTouch&&yn(e,"touchmove",n.wheelHandler),s},lt=(function(){function r(t,n){aa||r.register(He)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Fp(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ml){this.update=this.refresh=this.kill=or;return}n=M_(vi(n)||_l(n)||n.nodeType?{trigger:n}:n,Au);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,v=s.once,x=s.snap,E=s.pinReparent,w=s.pinSpacer,S=s.containerAnimation,C=s.fastScrollEnd,b=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?In:ln,I=!h&&h!==0,O=Gn(n.scroller||mt),z=He.core.getCache(O),V=Ks(O),$=("pinType"in n?n.pinType:Ur(O,"pinType")||V&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],ne=I&&n.toggleActions.split(" "),Z="markers"in n?n.markers:Au.markers,le=V?0:parseFloat(Pi(O)["border"+M.p2+ha])||0,L=this,pe=n.onRefreshInit&&function(){return n.onRefreshInit(L)},Be=cE(O,V,M),et=uE(O,V),Q=0,ce=0,Ee=0,oe=Dr(O,M),Ae,Ne,J,ue,B,k,P,me,re,F,he,Oe,_e,R,T,X,q,Y,ie,we,ve,Ce,Ye,D,ee,fe,xe,de,ze,Le,qe,U,Me,te,se,be,Te,je,ct;if(L._startClamp=L._endClamp=!1,L._dir=M,p*=45,L.scroller=O,L.scroll=S?S.time.bind(S):oe,ue=oe(),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(D_=1,n.refreshPriority===-9999&&(wl=L)),z.tweenScroll=z.tweenScroll||{top:C_(O,ln),left:C_(O,In)},L.tweenTo=Ae=z.tweenScroll[M.p],L.scrubDuration=function(Re){Me=_l(Re)&&Re,Me?U?U.duration(Re):U=He.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Me,paused:!0,onComplete:function(){return m&&m(L)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(h),Le=0,l||(l=i.vars.id)),x&&((!qs(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Vt.style&&He.set(V?[Vt,Xi]:O,{scrollBehavior:"auto"}),ht.forEach(function(Re){return Yn(Re)&&Re.target===(V?Jt.scrollingElement||Xi:O)&&(Re.smooth=!1)}),J=Yn(x.snapTo)?x.snapTo:x.snapTo==="labels"?fE(i):x.snapTo==="labelsDirectional"?dE(i):x.directional!==!1?function(Re,$e){return Yp(x.snapTo)(Re,Dn()-ce<500?0:$e.direction)}:He.utils.snap(x.snapTo),te=x.duration||{min:.1,max:2},te=qs(te)?vl(te.min,te.max):vl(te,te),se=He.delayedCall(x.delay||Me/2||.1,function(){var Re=oe(),$e=Dn()-ce<500,ke=Ae.tween;if(($e||Math.abs(L.getVelocity())<10)&&!ke&&!Vu&&Q!==Re){var Ke=(Re-k)/R,nn=i&&!I?i.totalProgress():Ke,ut=$e?0:(nn-qe)/(Dn()-pl)*1e3||0,Nt=He.utils.clamp(-Ke,1-Ke,sa(ut/2)*ut/.185),un=Ke+(x.inertia===!1?0:Nt),It,Lt,Mt=x,ai=Mt.onStart,Bt=Mt.onInterrupt,Un=Mt.onComplete;if(It=J(un,L),_l(It)||(It=un),Lt=Math.round(k+It*R),Re<=P&&Re>=k&&Lt!==Re){if(ke&&!ke._initted&&ke.data<=sa(Lt-Re))return;x.inertia===!1&&(Nt=It-Ke),Ae(Lt,{duration:te(sa(Math.max(sa(un-nn),sa(It-nn))*.185/ut/.05||0)),ease:x.ease||"power3",data:sa(Lt-Re),onInterrupt:function(){return se.restart(!0)&&Bt&&Bt(L)},onComplete:function(){L.update(),Q=oe(),i&&(U?U.resetTo("totalProgress",It,i._tTime/i._tDur):i.progress(It)),Le=qe=i&&!I?i.totalProgress():L.progress,y&&y(L),Un&&Un(L)}},Re,Nt*R,Lt-Re-Nt*R),ai&&ai(L,Ae.tween)}}else L.isActive&&Q!==Re&&se.restart(!0)}).pause()),l&&(Bp[l]=L),f=L.trigger=Gn(f||d!==!0&&d),ct=f&&f._gsap&&f._gsap.stRevert,ct&&(ct=ct(L)),d=d===!0?f:Gn(d),vi(a)&&(a={targets:f,className:a}),d&&(g===!1||g===Ri||(g=!g&&d.parentNode&&d.parentNode.style&&Pi(d.parentNode).display==="flex"?!1:cn),L.pin=d,Ne=He.core.getCache(d),Ne.spacer?T=Ne.pinState:(w&&(w=Gn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Ne.spacerIsNative=!!w,w&&(Ne.spacerState=Ru(w))),Ne.spacer=Y=w||Jt.createElement("div"),Y.classList.add("pin-spacer"),l&&Y.classList.add("pin-spacer-"+l),Ne.pinState=T=Ru(d)),n.force3D!==!1&&He.set(d,{force3D:!0}),L.spacer=Y=Ne.spacer,ze=Pi(d),D=ze[g+M.os2],we=He.getProperty(d),ve=He.quickSetter(d,M.a,mn),Dp(d,Y,ze),q=Ru(d)),Z){Oe=qs(Z)?M_(Z,b_):b_,F=Cu("scroller-start",l,O,M,Oe,0),he=Cu("scroller-end",l,O,M,Oe,0,F),ie=F["offset"+M.op.d2];var Pt=Gn(Ur(O,"content")||O);me=this.markerStart=Cu("start",l,Pt,M,Oe,ie,0,S),re=this.markerEnd=Cu("end",l,Pt,M,Oe,ie,0,S),S&&(je=He.quickSetter([me,re],M.a,mn)),!$&&!(Wi.length&&Ur(O,"fixedMarkers")===!0)&&(hE(V?Vt:O),He.set([F,he],{force3D:!0}),fe=He.quickSetter(F,M.a,mn),de=He.quickSetter(he,M.a,mn))}if(S){var De=S.vars.onUpdate,Ge=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){L.update(0,0,1),De&&De.apply(S,Ge||[])})}if(L.previous=function(){return ft[ft.indexOf(L)-1]},L.next=function(){return ft[ft.indexOf(L)+1]},L.revert=function(Re,$e){if(!$e)return L.kill(!0);var ke=Re!==!1||!L.enabled,Ke=Ln;ke!==L.isReverted&&(ke&&(be=Math.max(oe(),L.scroll.rec||0),Ee=L.progress,Te=i&&i.progress()),me&&[me,re,F,he].forEach(function(nn){return nn.style.display=ke?"none":"block"}),ke&&(Ln=L,L.update(ke)),d&&(!E||!L.isActive)&&(ke?gE(d,Y,T):Dp(d,Y,Pi(d),ee)),ke||L.update(ke),Ln=Ke,L.isReverted=ke)},L.refresh=function(Re,$e,ke,Ke){if(!((Ln||!L.enabled)&&!$e)){if(d&&Re&&Ii){yn(r,"scrollEnd",W_);return}!qn&&pe&&pe(L),Ln=L,Ae.tween&&!ke&&(Ae.tween.kill(),Ae.tween=0),U&&U.pause(),_&&i&&i.revert({kill:!1}).invalidate(),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var nn=Be(),ut=et(),Nt=S?S.duration():ar(O,M),un=R<=.01,It=0,Lt=Ke||0,Mt=qs(ke)?ke.end:n.end,ai=n.endTrigger||f,Bt=qs(ke)?ke.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),Un=L.pinnedContainer=n.pinnedContainer&&Gn(n.pinnedContainer,L),A=f&&Math.max(0,ft.indexOf(L))||0,H=A,K,j,G,ye,Se,Pe,Fe,Qe,nt,We,it,xt,bt;for(Z&&qs(ke)&&(xt=He.getProperty(F,M.p),bt=He.getProperty(he,M.p));H--;)Pe=ft[H],Pe.end||Pe.refresh(0,1)||(Ln=L),Fe=Pe.pin,Fe&&(Fe===f||Fe===d||Fe===Un)&&!Pe.isReverted&&(We||(We=[]),We.unshift(Pe),Pe.revert(!0,!0)),Pe!==ft[H]&&(A--,H--);for(Yn(Bt)&&(Bt=Bt(L)),Bt=__(Bt,"start",L),k=E_(Bt,f,nn,M,oe(),me,F,L,ut,le,$,Nt,S,L._startClamp&&"_startClamp")||(d?-.001:0),Yn(Mt)&&(Mt=Mt(L)),vi(Mt)&&!Mt.indexOf("+=")&&(~Mt.indexOf(" ")?Mt=(vi(Bt)?Bt.split(" ")[0]:"")+Mt:(It=Lu(Mt.substr(2),nn),Mt=vi(Bt)?Bt:(S?He.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,k):k)+It,ai=f)),Mt=__(Mt,"end",L),P=Math.max(k,E_(Mt||(ai?"100% 0":Nt),ai,nn,M,oe()+It,re,he,L,ut,le,$,Nt,S,L._endClamp&&"_endClamp"))||-.001,It=0,H=A;H--;)Pe=ft[H],Fe=Pe.pin,Fe&&Pe.start-Pe._pinPush<=k&&!S&&Pe.end>0&&(K=Pe.end-(L._startClamp?Math.max(0,Pe.start):Pe.start),(Fe===f&&Pe.start-Pe._pinPush<k||Fe===Un)&&isNaN(Bt)&&(It+=K*(1-Pe.progress)),Fe===d&&(Lt+=K));if(k+=It,P+=It,L._startClamp&&(L._startClamp+=It),L._endClamp&&!qn&&(L._endClamp=P||-.001,P=Math.min(P,ar(O,M))),R=P-k||(k-=.01)&&.001,un&&(Ee=He.utils.clamp(0,1,He.utils.normalize(k,P,be))),L._pinPush=Lt,me&&It&&(K={},K[M.a]="+="+It,Un&&(K[M.p]="-="+oe()),He.set([me,re],K)),d&&!(zp&&L.end>=ar(O,M)))K=Pi(d),ye=M===ln,G=oe(),Ce=parseFloat(we(M.a))+Lt,!Nt&&P>1&&(it=(V?Jt.scrollingElement||Xi:O).style,it={style:it,value:it["overflow"+M.a.toUpperCase()]},V&&Pi(Vt)["overflow"+M.a.toUpperCase()]!=="scroll"&&(it.style["overflow"+M.a.toUpperCase()]="scroll")),Dp(d,Y,K),q=Ru(d),j=Nr(d,!0),Qe=$&&Dr(O,ye?In:ln)(),g?(ee=[g+M.os2,R+Lt+mn],ee.t=Y,H=g===cn?Bu(d,M)+R+Lt:0,H&&(ee.push(M.d,H+mn),Y.style.flexBasis!=="auto"&&(Y.style.flexBasis=H+mn)),ua(ee),Un&&ft.forEach(function(on){on.pin===Un&&on.vars.pinSpacing!==!1&&(on._subPinOffset=!0)}),$&&oe(be)):(H=Bu(d,M),H&&Y.style.flexBasis!=="auto"&&(Y.style.flexBasis=H+mn)),$&&(Se={top:j.top+(ye?G-k:Qe)+mn,left:j.left+(ye?Qe:G-k)+mn,boxSizing:"border-box",position:"fixed"},Se[$s]=Se["max"+ha]=Math.ceil(j.width)+mn,Se[Zs]=Se["max"+qp]=Math.ceil(j.height)+mn,Se[Ri]=Se[Ri+bl]=Se[Ri+yl]=Se[Ri+Sl]=Se[Ri+Ml]="0",Se[cn]=K[cn],Se[cn+bl]=K[cn+bl],Se[cn+yl]=K[cn+yl],Se[cn+Sl]=K[cn+Sl],Se[cn+Ml]=K[cn+Ml],X=xE(T,Se,E),qn&&oe(0)),i?(nt=i._initted,Cp(1),i.render(i.duration(),!0,!0),Ye=we(M.a)-Ce+R+Lt,xe=Math.abs(R-Ye)>1,$&&xe&&X.splice(X.length-2,2),i.render(0,!0,!0),nt||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Cp(0)):Ye=R,it&&(it.value?it.style["overflow"+M.a.toUpperCase()]=it.value:it.style.removeProperty("overflow-"+M.a));else if(f&&oe()&&!S)for(j=f.parentNode;j&&j!==Vt;)j._pinOffset&&(k-=j._pinOffset,P-=j._pinOffset),j=j.parentNode;We&&We.forEach(function(on){return on.revert(!1,!0)}),L.start=k,L.end=P,ue=B=qn?be:oe(),!S&&!qn&&(ue<be&&oe(be),L.scroll.rec=0),L.revert(!1,!0),ce=Dn(),se&&(Q=-1,se.restart(!0)),Ln=0,i&&I&&(i._initted||Te)&&i.progress()!==Te&&i.progress(Te||0,!0).render(i.time(),!0,!0),(un||Ee!==L.progress||S||_)&&(i&&!I&&i.totalProgress(S&&k<-.001&&!Ee?He.utils.normalize(k,P,0):Ee,!0),L.progress=un||(ue-k)/R===Ee?0:Ee),d&&g&&(Y._pinOffset=Math.round(L.progress*Ye)),U&&U.invalidate(),isNaN(xt)||(xt-=He.getProperty(F,M.p),bt-=He.getProperty(he,M.p),Pu(F,M,xt),Pu(me,M,xt-(Ke||0)),Pu(he,M,bt),Pu(re,M,bt-(Ke||0))),un&&!qn&&L.update(),u&&!qn&&!_e&&(_e=!0,u(L),_e=!1)}},L.getVelocity=function(){return(oe()-B)/(Dn()-pl)*1e3||0},L.endAnimation=function(){dl(L.callbackAnimation),i&&(U?U.progress(1):i.paused()?I||dl(i,L.direction<0,1):dl(i,i.reversed()))},L.labelToScroll=function(Re){return i&&i.labels&&(k||L.refresh()||k)+i.labels[Re]/i.duration()*R||0},L.getTrailing=function(Re){var $e=ft.indexOf(L),ke=L.direction>0?ft.slice(0,$e).reverse():ft.slice($e+1);return(vi(Re)?ke.filter(function(Ke){return Ke.vars.preventOverlaps===Re}):ke).filter(function(Ke){return L.direction>0?Ke.end<=k:Ke.start>=P})},L.update=function(Re,$e,ke){if(!(S&&!ke&&!Re)){var Ke=qn===!0?be:L.scroll(),nn=Re?0:(Ke-k)/R,ut=nn<0?0:nn>1?1:nn||0,Nt=L.progress,un,It,Lt,Mt,ai,Bt,Un,A;if($e&&(B=ue,ue=S?oe():Ke,x&&(qe=Le,Le=i&&!I?i.totalProgress():ut)),p&&d&&!Ln&&!Su&&Ii&&(!ut&&k<Ke+(Ke-B)/(Dn()-pl)*p?ut=1e-4:ut===1&&P>Ke+(Ke-B)/(Dn()-pl)*p&&(ut=.9999)),ut!==Nt&&L.enabled){if(un=L.isActive=!!ut&&ut<1,It=!!Nt&&Nt<1,Bt=un!==It,ai=Bt||!!ut!=!!Nt,L.direction=ut>Nt?1:-1,L.progress=ut,ai&&!Ln&&(Lt=ut&&!Nt?0:ut===1?1:Nt===1?2:3,I&&(Mt=!Bt&&ne[Lt+1]!=="none"&&ne[Lt+1]||ne[Lt],A=i&&(Mt==="complete"||Mt==="reset"||Mt in i))),b&&(Bt||A)&&(A||h||!i)&&(Yn(b)?b(L):L.getTrailing(b).forEach(function(G){return G.endAnimation()})),I||(U&&!Ln&&!Su?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",ut,i._tTime/i._tDur):(U.vars.totalProgress=ut,U.invalidate().restart())):i&&i.totalProgress(ut,!!(Ln&&(ce||Re)))),d){if(Re&&g&&(Y.style[g+M.os2]=D),!$)ve(gl(Ce+Ye*ut));else if(ai){if(Un=!Re&&ut>Nt&&P+1>Ke&&Ke+1>=ar(O,M),E)if(!Re&&(un||Un)){var H=Nr(d,!0),K=Ke-k;A_(d,Vt,H.top+(M===ln?K:0)+mn,H.left+(M===ln?0:K)+mn)}else A_(d,Y);ua(un||Un?X:q),xe&&ut<1&&un||ve(Ce+(ut===1&&!Un?Ye:0))}}x&&!Ae.tween&&!Ln&&!Su&&se.restart(!0),a&&(Bt||v&&ut&&(ut<1||!Rp))&&Tl(a.targets).forEach(function(G){return G.classList[un||v?"add":"remove"](a.className)}),o&&!I&&!Re&&o(L),ai&&!Ln?(I&&(A&&(Mt==="complete"?i.pause().totalProgress(1):Mt==="reset"?i.restart(!0).pause():Mt==="restart"?i.restart(!0):i[Mt]()),o&&o(L)),(Bt||!Rp)&&(c&&Bt&&Ip(L,c),W[Lt]&&Ip(L,W[Lt]),v&&(ut===1?L.kill(!1,1):W[Lt]=0),Bt||(Lt=ut===1?1:3,W[Lt]&&Ip(L,W[Lt]))),C&&!un&&Math.abs(L.getVelocity())>(_l(C)?C:2500)&&(dl(L.callbackAnimation),U?U.progress(1):dl(i,Mt==="reverse"?1:!ut,1))):I&&o&&!Ln&&o(L)}if(de){var j=S?Ke/S.duration()*(S._caScrollDist||0):Ke;fe(j+(F._isFlipped?1:0)),de(j)}je&&je(-Ke/S.duration()*(S._caScrollDist||0))}},L.enable=function(Re,$e){L.enabled||(L.enabled=!0,yn(O,"resize",xl),V||yn(O,"scroll",oa),pe&&yn(r,"refreshInit",pe),Re!==!1&&(L.progress=Ee=0,ue=B=Q=oe()),$e!==!1&&L.refresh())},L.getTween=function(Re){return Re&&Ae?Ae.tween:U},L.setPositions=function(Re,$e,ke,Ke){if(S){var nn=S.scrollTrigger,ut=S.duration(),Nt=nn.end-nn.start;Re=nn.start+Nt*Re/ut,$e=nn.start+Nt*$e/ut}L.refresh(!1,!1,{start:x_(Re,ke&&!!L._startClamp),end:x_($e,ke&&!!L._endClamp)},Ke),L.update()},L.adjustPinSpacing=function(Re){if(ee&&Re){var $e=ee.indexOf(M.d)+1;ee[$e]=parseFloat(ee[$e])+Re+mn,ee[1]=parseFloat(ee[1])+Re+mn,ua(ee)}},L.disable=function(Re,$e){if(L.enabled&&(Re!==!1&&L.revert(!0,!0),L.enabled=L.isActive=!1,$e||U&&U.pause(),be=0,Ne&&(Ne.uncache=1),pe&&vn(r,"refreshInit",pe),se&&(se.pause(),Ae.tween&&Ae.tween.kill()&&(Ae.tween=0)),!V)){for(var ke=ft.length;ke--;)if(ft[ke].scroller===O&&ft[ke]!==L)return;vn(O,"resize",xl),V||vn(O,"scroll",oa)}},L.kill=function(Re,$e){L.disable(Re,$e),U&&!$e&&U.kill(),l&&delete Bp[l];var ke=ft.indexOf(L);ke>=0&&ft.splice(ke,1),ke===Xn&&Uu>0&&Xn--,ke=0,ft.forEach(function(Ke){return Ke.scroller===L.scroller&&(ke=1)}),ke||qn||(L.scroll.rec=0),i&&(i.scrollTrigger=null,Re&&i.revert({kill:!1}),$e||i.kill()),me&&[me,re,F,he].forEach(function(Ke){return Ke.parentNode&&Ke.parentNode.removeChild(Ke)}),wl===L&&(wl=0),d&&(Ne&&(Ne.uncache=1),ke=0,ft.forEach(function(Ke){return Ke.pin===d&&ke++}),ke||(Ne.spacer=0)),n.onKill&&n.onKill(L)},ft.push(L),L.enable(!1,!1),ct&&ct(L),i&&i.add&&!R){var tt=L.update;L.update=function(){L.update=tt,k||P||L.refresh()},He.delayedCall(.01,L.update),R=.01,k=P=0}else L.refresh();d&&mE()},r.register=function(n){return aa||(He=n||z_(),F_()&&window.document&&r.enable(),aa=ml),aa},r.defaults=function(n){if(n)for(var i in n)Au[i]=n[i];return Au},r.disable=function(n,i){ml=0,ft.forEach(function(o){return o[i?"kill":"disable"](n)}),vn(mt,"wheel",oa),vn(Jt,"scroll",oa),clearInterval(bu),vn(Jt,"touchcancel",or),vn(Vt,"touchstart",or),Tu(vn,Jt,"pointerdown,touchstart,mousedown",v_),Tu(vn,Jt,"pointerup,touchend,mouseup",y_),Fu.kill(),wu(vn);for(var s=0;s<ht.length;s+=3)Eu(vn,ht[s],ht[s+1]),Eu(vn,ht[s],ht[s+2])},r.enable=function(){if(mt=window,Jt=document,Xi=Jt.documentElement,Vt=Jt.body,He&&(Tl=He.utils.toArray,vl=He.utils.clamp,Fp=He.core.context||or,Cp=He.core.suppressOverwrites||or,Hp=mt.history.scrollRestoration||"auto",kp=mt.pageYOffset,He.core.globals("ScrollTrigger",r),Vt)){ml=1,ca=document.createElement("div"),ca.style.height="100vh",ca.style.position="absolute",Y_(),lE(),tn.register(He),r.isTouch=tn.isTouch,fs=tn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Op=tn.isTouch===1,yn(mt,"wheel",oa),L_=[mt,Jt,Xi,Vt],He.matchMedia?(r.matchMedia=function(l){var c=He.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},He.addEventListener("matchMediaInit",function(){return $p()}),He.addEventListener("matchMediaRevert",function(){return X_()}),He.addEventListener("matchMedia",function(){Ys(0,1),Qs("matchMedia")}),He.matchMedia("(orientation: portrait)",function(){return Lp(),Lp})):console.warn("Requires GSAP 3.11.0 or later"),Lp(),yn(Jt,"scroll",oa);var n=Vt.style,i=n.borderTopStyle,s=He.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=Nr(Vt),ln.m=Math.round(o.top+ln.sc())||0,In.m=Math.round(o.left+In.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),bu=setInterval(S_,250),He.delayedCall(.5,function(){return Su=0}),yn(Jt,"touchcancel",or),yn(Vt,"touchstart",or),Tu(yn,Jt,"pointerdown,touchstart,mousedown",v_),Tu(yn,Jt,"pointerup,touchend,mouseup",y_),Np=He.utils.checkPrefix("transform"),Nu.push(Np),aa=Dn(),Fu=He.delayedCall(.2,Ys).pause(),la=[Jt,"visibilitychange",function(){var l=mt.innerWidth,c=mt.innerHeight;Jt.hidden?(m_=l,g_=c):(m_!==l||g_!==c)&&xl()},Jt,"DOMContentLoaded",Ys,mt,"load",Ys,mt,"resize",xl],wu(yn),ft.forEach(function(l){return l.enable(0,1)}),a=0;a<ht.length;a+=3)Eu(vn,ht[a],ht[a+1]),Eu(vn,ht[a],ht[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Rp=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(bu)||(bu=i)&&setInterval(S_,i),"ignoreMobileResize"in n&&(Op=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(wu(vn)||wu(yn,n.autoRefreshEvents||"none"),U_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Gn(n),o=ht.indexOf(s),a=Ks(s);~o&&ht.splice(o,a?6:2),i&&(a?Wi.unshift(mt,i,Vt,i,Xi,i):Wi.unshift(s,i))},r.clearMatchMedia=function(n){ft.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(vi(n)?Gn(n):n).getBoundingClientRect(),a=o[s?$s:Zs]*i||0;return s?o.right-a>0&&o.left+a<mt.innerWidth:o.bottom-a>0&&o.top+a<mt.innerHeight},r.positionInViewport=function(n,i,s){vi(n)&&(n=Gn(n));var o=n.getBoundingClientRect(),a=o[s?$s:Zs],l=i==null?a/2:i in ku?ku[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/mt.innerWidth:(o.top+l)/mt.innerHeight},r.killAll=function(n){if(ft.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=js.killAll||[];js={},i.forEach(function(s){return s()})}},r})();lt.version="3.12.5";lt.saveStyles=function(r){return r?Tl(r).forEach(function(e){if(e&&e.style){var t=xi.indexOf(e);t>=0&&xi.splice(t,5),xi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),He.core.getCache(e),Fp())}}):xi};lt.revert=function(r,e){return $p(!r,e)};lt.create=function(r,e){return new lt(r,e)};lt.refresh=function(r){return r?xl():(aa||lt.register())&&Ys(!0)};lt.update=function(r){return++ht.cache&&Or(r===!0?2:0)};lt.clearScrollMemory=q_;lt.maxScroll=function(r,e){return ar(r,e?In:ln)};lt.getScrollFunc=function(r,e){return Dr(Gn(r),e?In:ln)};lt.getById=function(r){return Bp[r]};lt.getAll=function(){return ft.filter(function(r){return r.vars.id!=="ScrollSmoother"})};lt.isScrolling=function(){return!!Ii};lt.snapDirectional=Yp;lt.addEventListener=function(r,e){var t=js[r]||(js[r]=[]);~t.indexOf(e)||t.push(e)};lt.removeEventListener=function(r,e){var t=js[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};lt.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],f=[],d=He.delayedCall(i,function(){u(h,f),h=[],f=[]}).pause();return function(g){h.length||d.restart(!0),h.push(g.trigger),f.push(g),s<=h.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Yn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Yn(s)&&(s=s(),yn(lt,"refresh",function(){return s=e.batchMax()})),Tl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(lt.create(c))}),t};var R_=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Up=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(tn.isTouch?" pinch-zoom":""):"none",e===Xi&&r(Vt,t)},Iu={auto:1,scroll:1},yE=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||He.core.getCache(s),a=Dn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Vt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Iu[(l=Pi(s)).overflowY]||Iu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Ks(s)&&(Iu[(l=Pi(s)).overflowY]||Iu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Z_=function(e,t,n,i){return tn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&yE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&yn(Jt,tn.eventTypes[0],I_,!1,!0)},onDisable:function(){return vn(Jt,tn.eventTypes[0],I_,!0)}})},ME=/(input|label|select|textarea)/i,P_,I_=function(e){var t=ME.test(e.target.tagName);(t||P_)&&(e._gsapAllow=!0,P_=t)},bE=function(e){qs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Gn(e.target)||Xi,u=He.core.globals().ScrollSmoother,h=u&&u.get(),f=fs&&(e.content&&Gn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=Dr(c,ln),g=Dr(c,In),_=1,p=(tn.isTouch&&mt.visualViewport?mt.visualViewport.scale*mt.visualViewport.width:mt.outerWidth)/mt.innerWidth,m=0,y=Yn(i)?function(){return i(a)}:function(){return i||2.8},v,x,E=Z_(c,e.type,!0,s),w=function(){return x=!1},S=or,C=or,b=function(){l=ar(c,ln),C=vl(fs?1:0,l),n&&(S=vl(0,ar(c,In))),v=Js},M=function(){f._gsap.y=gl(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},I=function(){if(x){requestAnimationFrame(w);var Z=gl(a.deltaY/2),le=C(d.v-Z);if(f&&le!==d.v+d.offset){d.offset=le-d.v;var L=gl((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",f._gsap.y=L+"px",d.cacheID=ht.cache,Or()}return!0}d.offset&&M(),x=!0},O,z,V,$,W=function(){b(),O.isActive()&&O.vars.scrollY>l&&(d()>l?O.progress(1)&&d(l):O.resetTo("scrollY",l))};return f&&He.set(f,{y:"+=0"}),e.ignoreCheck=function(ne){return fs&&ne.type==="touchmove"&&I(ne)||_>1.05&&ne.type!=="touchstart"||a.isGesturing||ne.touches&&ne.touches.length>1},e.onPress=function(){x=!1;var ne=_;_=gl((mt.visualViewport&&mt.visualViewport.scale||1)/p),O.pause(),ne!==_&&Up(c,_>1.01?!0:n?!1:"x"),z=g(),V=d(),b(),v=Js},e.onRelease=e.onGestureStart=function(ne,Z){if(d.offset&&M(),!Z)$.restart(!0);else{ht.cache++;var le=y(),L,pe;n&&(L=g(),pe=L+le*.05*-ne.velocityX/.227,le*=R_(g,L,pe,ar(c,In)),O.vars.scrollX=S(pe)),L=d(),pe=L+le*.05*-ne.velocityY/.227,le*=R_(d,L,pe,ar(c,ln)),O.vars.scrollY=C(pe),O.invalidate().duration(le).play(.01),(fs&&O.vars.scrollY>=l||L>=l-1)&&He.to({},{onUpdate:W,duration:le})}o&&o(ne)},e.onWheel=function(){O._ts&&O.pause(),Dn()-m>1e3&&(v=0,m=Dn())},e.onChange=function(ne,Z,le,L,pe){if(Js!==v&&b(),Z&&n&&g(S(L[2]===Z?z+(ne.startX-ne.x):g()+Z-L[1])),le){d.offset&&M();var Be=pe[2]===le,et=Be?V+ne.startY-ne.y:d()+le-pe[1],Q=C(et);Be&&et!==Q&&(V+=Q-et),d(Q)}(le||Z)&&Or()},e.onEnable=function(){Up(c,n?!1:"x"),lt.addEventListener("refresh",W),yn(mt,"resize",W),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),E.enable()},e.onDisable=function(){Up(c,!0),vn(mt,"resize",W),lt.removeEventListener("refresh",W),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new tn(e),a.iOS=fs,fs&&!d()&&d(1),fs&&He.ticker.add(or),$=a._dc,O=He.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:$_(d,d(),function(){return O.pause()})},onUpdate:Or,onComplete:$.vars.onComplete}),a};lt.sort=function(r){return ft.sort(r||function(e,t){return(e.vars.refreshPriority||0)*-1e6+e.start-(t.start+(t.vars.refreshPriority||0)*-1e6)})};lt.observe=function(r){return new tn(r)};lt.normalizeScroll=function(r){if(typeof r>"u")return Wn;if(r===!0&&Wn)return Wn.enable();if(r===!1){Wn&&Wn.kill(),Wn=r;return}var e=r instanceof tn?r:bE(r);return Wn&&Wn.target===e.target&&Wn.kill(),Ks(e.target)&&(Wn=e),e};lt.core={_getVelocityProp:Mu,_inputObserver:Z_,_scrollers:ht,_proxies:Wi,bridge:{ss:function(){Ii||Qs("scrollStart"),Ii=Dn()},ref:function(){return Ln}}};z_()&&He.registerPlugin(lt);var SE="1.1.20";function K_(r,e,t){return Math.max(r,Math.min(e,t))}function wE(r,e,t){return(1-t)*r+t*e}function TE(r,e,t,n){return wE(r,e,1-Math.exp(-t*n))}function EE(r,e){return(r%e+e)%e}var AE=class{constructor(){Je(this,"isRunning",!1);Je(this,"value",0);Je(this,"from",0);Je(this,"to",0);Je(this,"currentTime",0);Je(this,"lerp");Je(this,"duration");Je(this,"easing");Je(this,"onUpdate")}advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;let t=K_(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=TE(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function CE(r,e){let t;return function(...n){let i=this;clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(i,n)},e)}}var RE=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){Je(this,"width",0);Je(this,"height",0);Je(this,"scrollHeight",0);Je(this,"scrollWidth",0);Je(this,"debouncedResize");Je(this,"wrapperResizeObserver");Je(this,"contentResizeObserver");Je(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Je(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Je(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=CE(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},j_=class{constructor(){Je(this,"events",{})}emit(r,...e){let t=this.events[r]||[];for(let n=0,i=t.length;n<i;n++)t[n]?.(...e)}on(r,e){return this.events[r]?.push(e)||(this.events[r]=[e]),()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}},J_=100/6,ds={passive:!1},PE=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){Je(this,"touchStart",{x:0,y:0});Je(this,"lastDelta",{x:0,y:0});Je(this,"window",{width:0,height:0});Je(this,"emitter",new j_);Je(this,"onTouchStart",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Je(this,"onTouchMove",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Je(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Je(this,"onWheel",r=>{let{deltaX:e,deltaY:t,deltaMode:n}=r,i=n===1?J_:n===2?this.window.width:1,s=n===1?J_:n===2?this.window.height:1;e*=i,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})});Je(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ds),this.element.addEventListener("touchstart",this.onTouchStart,ds),this.element.addEventListener("touchmove",this.onTouchMove,ds),this.element.addEventListener("touchend",this.onTouchEnd,ds)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,ds),this.element.removeEventListener("touchstart",this.onTouchStart,ds),this.element.removeEventListener("touchmove",this.onTouchMove,ds),this.element.removeEventListener("touchend",this.onTouchEnd,ds)}},Q_=class{constructor({wrapper:r=window,content:e=document.documentElement,eventsTarget:t=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=w=>Math.min(1,1.001-Math.pow(2,-10*w)),lerp:c=.1,infinite:u=!1,orientation:h="vertical",gestureOrientation:f="vertical",touchMultiplier:d=1,wheelMultiplier:g=1,autoResize:_=!0,prevent:p,virtualScroll:m,overscroll:y=!0,autoRaf:v=!1,anchors:x=!1,__experimental__naiveDimensions:E=!1}={}){Je(this,"_isScrolling",!1);Je(this,"_isStopped",!1);Je(this,"_isLocked",!1);Je(this,"_preventNextNativeScrollEvent",!1);Je(this,"_resetVelocityTimeout",null);Je(this,"__rafID",null);Je(this,"isTouching");Je(this,"time",0);Je(this,"userData",{});Je(this,"lastVelocity",0);Je(this,"velocity",0);Je(this,"direction",0);Je(this,"options");Je(this,"targetScroll");Je(this,"animatedScroll");Je(this,"animate",new AE);Je(this,"emitter",new j_);Je(this,"dimensions");Je(this,"virtualScroll");Je(this,"onScrollEnd",r=>{r instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&r.stopPropagation()});Je(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Je(this,"onClick",r=>{let t=r.composedPath().find(n=>n instanceof HTMLAnchorElement&&n.getAttribute("href")?.startsWith("#"));if(t){let n=t.getAttribute("href");if(n){let i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0;this.scrollTo(n,i)}}});Je(this,"onPointerDown",r=>{r.button===1&&this.reset()});Je(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;let{deltaX:e,deltaY:t,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:t,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";let o=e===0&&t===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let l=this.options.gestureOrientation==="vertical"&&t===0||this.options.gestureOrientation==="horizontal"&&e===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let u=this.options.prevent;if(c.find(p=>p instanceof HTMLElement&&(typeof u=="function"&&u?.(p)||p.hasAttribute?.("data-lenis-prevent")||i&&p.hasAttribute?.("data-lenis-prevent-touch")||s&&p.hasAttribute?.("data-lenis-prevent-wheel"))))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let f=t;this.options.gestureOrientation==="both"?f=Math.abs(t)>Math.abs(e)?t:e:this.options.gestureOrientation==="horizontal"&&(f=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&t>0||this.animatedScroll===this.limit&&t<0))&&(n.lenisStopPropagation=!0),n.preventDefault();let d=i&&this.options.syncTouch,_=i&&n.type==="touchend"&&Math.abs(f)>5;_&&(f=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+f,{programmatic:!1,...d?{lerp:_?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Je(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Je(this,"raf",r=>{let e=r-(this.time||r);this.time=r,this.animate.advance(e*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=SE,(!r||r===document.documentElement)&&(r=window),this.options={wrapper:r,content:e,eventsTarget:t,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:f,orientation:h,touchMultiplier:d,wheelMultiplier:g,autoResize:_,prevent:p,virtualScroll:m,overscroll:y,autoRaf:v,anchors:x,__experimental__naiveDimensions:E},this.dimensions=new RE(r,e,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.addEventListener("click",this.onClick,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new PE(t,{touchMultiplier:d,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.removeEventListener("click",this.onClick,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,e){return this.emitter.on(r,e)}off(r,e){return this.emitter.off(r,e)}setScroll(r){this.isHorizontal?this.options.wrapper.scrollTo({left:r,behavior:"instant"}):this.options.wrapper.scrollTo({top:r,behavior:"instant"})}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(r,{offset:e=0,immediate:t=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:u=!0,userData:h}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let f;if(typeof r=="string"?f=document.querySelector(r):r instanceof HTMLElement&&r?.nodeType&&(f=r),f){if(this.options.wrapper!==window){let g=this.rootElement.getBoundingClientRect();e-=this.isHorizontal?g.left:g.top}let d=f.getBoundingClientRect();r=(this.isHorizontal?d.left:d.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=e,r=Math.round(r),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):r=K_(0,r,this.limit),r===this.targetScroll){a?.(this),l?.(this);return}if(this.userData=h??{},t){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=r),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a?.(this)},onUpdate:(f,d)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=f-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=f,this.setScroll(this.scroll),u&&(this.targetScroll=f),d||this.emit(),d&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let r=this.options.wrapper;return this.isHorizontal?r.scrollX??r.scrollLeft:r.scrollY??r.scrollTop}get scroll(){return this.options.infinite?EE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var Ie=(r,e=document)=>e.querySelector(r),Rt=(r,e=document)=>[...e.querySelectorAll(r)],Ht=matchMedia("(prefers-reduced-motion: reduce)"),si=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),vt=(r,e,t)=>Math.min(t,Math.max(e,r)),Li=(r=6,e=1)=>({x:0,v:0,passo(t,n){for(let i=Math.ceil(n/.008),s=n/i;i-- >0;)this.v+=(r*r*(t-this.x)-2*e*r*this.v)*s,this.x+=this.v*s;return this.x}}),yt={x:0,y:0,quando:-1e9},Xe={R:null,env:null,leve:!1};addEventListener("pointermove",r=>{yt.quando=performance.now(),yt.px=r.clientX,yt.py=r.clientY,yt.tx=r.clientX/innerWidth*2-1,yt.ty=1-r.clientY/innerHeight*2},{passive:!0});function Al(r,e,t){let n=Math.max(0,r.top),i=Math.min(t,r.bottom);return i-n<2||r.width<2?!1:(Xe.R.setViewport(r.left,t-r.bottom,r.width,r.height),Xe.R.setScissor(Math.max(0,r.left),t-i,Math.min(e,r.right)-Math.max(0,r.left),i-n),!0)}var Hu=(r,e,t)=>{let n=Math.sign(e)===Math.sign(r.x)?Math.max(.06,1-(Math.abs(r.x)/t)**2):1;r.x+=e*n,r.v=0};function eo(r,e=[0,0,0],t=1.7){let n=new Vi(14937599,t);n.position.set(e[0]+4.5,e[1]+3.2,e[2]-5),n.target.position.set(...e);let i=new Vi(16773340,t*.22);i.position.set(e[0]+5,e[1]+.5,e[2]+5),i.target.position.set(...e),r.add(n,n.target,i,i.target)}var Zp;async function qi(r,e,{refletida:t=!1,direta:n=!0}={}){let i=Xe.R,s=[];t&&(Zp??(Zp=new jn(1,1,{type:Er})),r.traverse(a=>{a.material?.transmission>0&&(s.push([a,a.material]),a.material=null)}),i.setRenderTarget(Zp),i.compile(r,e),i.setRenderTarget(null),s.forEach(([a,l])=>{a.material=l})),n&&i.compile(r,e);let o=performance.now()+15e3;await new Promise(a=>{let l=()=>performance.now()>o||i.info.programs.every(c=>c.isReady())?a():setTimeout(l,16);l()})}function Cl(r,e,t,n=2.5,i=1024){let s=new Vi(16774370,n);return s.position.set(e[0]-3.2,e[1]+6,e[2]+5.4),s.target.position.set(...e),s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=5,s.shadow.normalBias=.025,s.shadow.bias=-4e-4,Object.assign(s.shadow.camera,{left:-t,right:t,top:t,bottom:-t,near:.5,far:24}),r.add(s,s.target),s}function Rl(r,{arrastar:e,soltar:t,clicar:n,passar:i}){let s=!1,o=0,a=0,l=0,c=0,u=0,h=0,f=0,d=0;r.addEventListener("pointerdown",_=>{_.button||(s=!0,o=l=_.clientX,a=c=_.clientY,u=f=d=0,h=_.timeStamp,r.setPointerCapture(_.pointerId))}),r.addEventListener("pointermove",_=>{if(s){let p=_.clientX-o,m=_.clientY-a,y=Math.max(8,_.timeStamp-h);o=_.clientX,a=_.clientY,u=Math.max(u,Math.hypot(_.clientX-l,_.clientY-c)),u>6&&(f=vt(f*.4+.6*(p*7/y),-6,6),d=vt(d*.4+.6*(m*7/y),-6,6),e(p*.007,m*.007),r.classList.add("girando")),h=_.timeStamp}else _.pointerType==="mouse"&&_.timeStamp-h>60&&(h=_.timeStamp,r.classList.toggle("clicavel",!!i?.(_)))});let g=(_,p)=>{s&&(s=!1,r.classList.remove("girando"),_.timeStamp-h>90&&(f=d=0),t?.(f,d),p&&u<=6&&n?.(_))};r.addEventListener("pointerup",_=>g(_,!0)),r.addEventListener("pointercancel",_=>g(_,!1)),r.addEventListener("pointerleave",()=>i?.(null))}var ex=new Wo;function Jp(r,e,t,n){let i=e.getBoundingClientRect();ex.setFromCamera(new ae((r.clientX-i.left)/i.width*2-1,1-(r.clientY-i.top)/i.height*2),t);for(let s of ex.intersectObject(n,!0))for(let o=s.object;o;o=o.parent)if(o.userData.id)return o.userData.id;return null}var fa=class{constructor(e,t){Object.assign(this,{giroM:Li(3.4,.9),fov:28,alt:.14,az:0,sombra:276027,chao:0,forca:.3,...t}),this.secao=Ie("#"+e),this.el=Ie(".palco",this.secao),this.t=0,Rl(this.el,{arrastar:n=>{this.solto=!1,Hu(this.giroM,n,this.limite??1.3)},soltar:n=>{this.solto=!0,this.giroM.v=n},clicar:n=>{let i=this.alvo(n);i&&this.clicar?.(i)},passar:n=>this.perto=n&&this.clicar?this.alvo(n):null}),this.solto=!0}alvo(e){return this.pronto?(this.cam.clearViewOffset(),this.cam.updateMatrixWorld(),Jp(e,this.el,this.cam,this.raiz)):null}iniciar(){let e=this.cena=new zn;if(e.environment=Xe.env,e.environmentIntensity=.72,this.cam=new rn(this.fov,1,.1,80),Cl(e,this.centro,this.L*.62,2.3,Xe.leve?512:1024),eo(e,this.centro),this.chao!==null){let t=new rt(new Wt(60,60),new er({color:this.sombra,opacity:this.forca}));t.rotation.x=-Math.PI/2,t.position.y=this.chao,t.receiveShadow=!0,e.add(t)}this.raiz=new dt,e.add(this.raiz),this.montar(this.raiz,this),this.pronto=!0,qi(e,this.cam).then(()=>{this.pode=!0})}guardar(){this.guardado=!0,this.cena.traverse(e=>{e.geometry?.dispose(),e.isLight&&e.shadow?.map&&(e.shadow.map.dispose(),e.shadow.map=null)})}desenhar(e,t,n){let i=this.secao.getBoundingClientRect();if(!this.pronto)if(i.top<n*1.4&&i.bottom>0&&(!this.precisa||this.precisa()))this.iniciar();else return;if(i.top>n*3||i.bottom<-n*2){this.guardado||this.guardar();return}if(!this.pode||!Al(i,t,n))return;this.guardado=!1;let s=this.el.getBoundingClientRect(),o=s.width/s.height;this.t+=e,this.solto&&this.giroM.passo(0,e);let a=vt((s.top+s.height/2-n/2)/n,-1,1);this.raiz.rotation.y=this.giroM.x+(Ht.matches?0:a*(this.rolagem??.35)),this.animar?.(e,this);let l=Math.tan(this.fov*Math.PI/360),c=Math.max(this.A/2/l,this.L/2/(l*o)),u=Ht.matches?0:1,h=this.az+yt.x*.07*u,f=Math.max(.01,this.alt+yt.y*.035*u),d=this.centro;this.cam.position.set(d[0]+Math.sin(h)*Math.cos(f)*c,d[1]+Math.sin(f)*c,d[2]+Math.cos(h)*Math.cos(f)*c),this.cam.lookAt(...d),this.cam.aspect=o,this.cam.setViewOffset(s.width,s.height,i.left-s.left,i.top-s.top,i.width,i.height),Xe.R.render(this.cena,this.cam)}};var Wu=`
float hz(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rz(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbz(vec3 p){ return .5*rz(p)+.27*rz(p*2.1+7.)+.15*rz(p*4.3+3.)+.08*rz(p*8.7); }
`;function tx(){let r=new zn,e=(t,n,i,s,o,a,l=[1,1,1])=>{let c=new rt(new Wt(t,n),new pi({color:new Ve(...l).multiplyScalar(a),side:Fn}));c.position.set(i,s,o),c.lookAt(0,0,0),r.add(c)};return r.add(new rt(new ts(20,32,24),new hn({side:An,vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; void main(){ float a=p.y; vec3 q=mix(vec3(.62,.58,.53),vec3(.5,.5,.51),smoothstep(-.15,.15,a)); q=mix(q,vec3(.72,.72,.74),smoothstep(.2,1.,a)); gl_FragColor=vec4(q,1.); }"}))),e(3.4,8,-7,2.4,4.2,6.2,[1,.975,.94]),e(.9,9,7.4,1.2,2.4,8.5,[.95,.98,1]),e(1.3,9,5.2,1.5,-6.2,7),e(1.3,9,-6,1.5,-5.8,5),e(7,4,0,9,1.5,4.2),e(1.7,9,-4.1,1,6.6,.03),e(2.2,9,6.3,.5,5,.05),e(5,5,1.6,.5,9.5,.3),r}var Kp={};function jp(r,e,t,n){if(Kp[r])return Kp[r];let i=new Float32Array(e*e);t(i,e);let s=new Uint8Array(e*e*4),o=(l,c)=>i[(c+e)%e*e+(l+e)%e];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let u=(o(c-1,l)-o(c+1,l))*n,h=(o(c,l-1)-o(c,l+1))*n,f=Math.hypot(u,h,1),d=(l*e+c)*4;s[d]=u/f*127+128,s[d+1]=h/f*127+128,s[d+2]=1/f*127+128,s[d+3]=255}let a=new es(s,e,e);return a.wrapS=a.wrapT=Fa,a.magFilter=bi,a.minFilter=zi,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,Kp[r]=a}var Qp=r=>()=>(r=r*16807%2147483647)/2147483647,Gu=(r,e,t)=>{let n=new Float32Array(r.length);for(let[i,s]of[[1,0],[0,1]]){for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=0;for(let c=-t;c<=t;c++)l+=r[(o+c*s+e)%e*e+(a+c*i+e)%e];n[o*e+a]=l/(2*t+1)}r.set(n)}},IE=()=>jp("plastico",256,(r,e)=>{let t=Qp(7);for(let n=0;n<r.length;n++)r[n]=t();Gu(r,e,2),Gu(r,e,2)},1.6),LE=()=>jp("papel",256,(r,e)=>{let t=Qp(19),n=new Float32Array(r.length);for(let i=0;i<r.length;i++)r[i]=t(),n[i]=t();Gu(r,e,1),Gu(n,e,5);for(let i=0;i<r.length;i++)r[i]=r[i]*.5+n[i]*3},.9),nx=()=>jp("tecido",128,(r,e)=>{let t=Qp(5);for(let n=0;n<e;n++)for(let i=0;i<e;i++)r[n*e+i]=Math.sin((i+n)*Math.PI/4)*.25+Math.sin((i-n)*Math.PI/4)*.25+t()*.2},1.2),DE=(r,e,t=e)=>{let n=r.clone();return n.repeat.set(e,t),n.needsUpdate=!0,n},zt=(r,e={})=>new Bi({color:r,roughness:.5,...e}),Xu=(r,e={})=>zt(r,{roughness:.4,clearcoat:.12,clearcoatRoughness:.3,normalMap:IE(),normalScale:new ae(.1,.1),...e}),Pl=(r={})=>new Bi({roughness:.62,normalMap:DE(LE(),3,6),normalScale:new ae(.16,.16),clearcoat:.12,clearcoatRoughness:.45,...r}),da=(r,e,t)=>(r.onBeforeCompile=t,r.customProgramCacheKey=()=>e,r),pa=(r={},e=.02,t=.42)=>da(zt(16055290,{transparent:!0,roughness:.03,depthWrite:!1,envMapIntensity:1.15,...r}),"fino"+e+t,n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); vec3 esp=totalSpecular; float br=max(esp.r,max(esp.g,esp.b)); float bd=smoothstep(.55,1.,fr); vec3 vd=mix(vec3(.93,.97,.96),vec3(.36,.43,.43),bd); diffuseColor.a=clamp(${e.toFixed(3)}+bd*${t.toFixed(3)}+br*1.1,0.,1.); outgoingLight=mix(vd,esp/max(br,.001)*min(br,1.6),clamp(br*1.5,0.,1.));
#include <opaque_fragment>`)}),em=()=>Xe.leve?pa({},.03,.5):da(zt(16777215,{transmission:1,thickness:.1,ior:1.47,roughness:.015,specularIntensity:1,envMapIntensity:1.1,attenuationColor:new Ve(14479337),attenuationDistance:1.6}),"vidro",r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); outgoingLight=mix(outgoingLight,vec3(.2,.27,.26)+totalSpecular,smoothstep(.6,1.,fr)*.62);
#include <opaque_fragment>`)});function ix(){let r={alt:{value:new N(1,1,1)},incl:{value:new ae},ca:{value:new Ve},cb:{value:new Ve},cc:{value:new Ve},raio:{value:.4},luzT:{value:1},espuma:{value:1}},e=zt(16777215,{roughness:.1,specularIntensity:.7,envMapIntensity:.55});return da(e,"liquido",t=>{Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float parte; uniform vec3 alt; uniform vec2 incl; uniform float raio; varying vec3 vq; varying float topo;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal; if(parte>1.5) objectNormal=normalize(vec3(-incl.x,1.,-incl.y)+vec3(position.x,0.,position.z)/raio*-.9*smoothstep(raio*.8,raio,length(position.xz)));").replace("#include <begin_vertex>","vec3 transformed=position; float nv=alt.z+dot(position.xz,incl); if(parte>1.5){ float b=length(position.xz)/raio; transformed.y=nv+.032*pow(b,9.); } else if(parte>.5) transformed.y=mix(raio,nv+.032,position.y); vq=transformed; topo=nv; "),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 alt,ca,cb,cc; uniform float raio,luzT,espuma; varying vec3 vq; varying float topo;`+Wu+`
      float bolhas(vec3 p,float e){ vec3 i=floor(p*e),f=fract(p*e); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z),o=vec3(hz(i+g),hz(i+g+17.),hz(i+g+41.))*.8+.1; d=min(d,length(g+o-f)/(.35+.5*hz(i+g+5.))); } return d; }`).replace("#include <color_fragment>",`
      float n1=(fbz(vq*vec3(7.,3.,7.))-.5)*.05, n2=(fbz(vq*vec3(16.,11.,16.)+9.)-.5)*.03; float y=vq.y;
      float a1=smoothstep(-.012,.02,y-alt.x-n1*step(.001,alt.y-alt.x)), a2=smoothstep(-.018,.018,y-alt.y-n2);
      vec3 corL=mix(mix(ca,cb,a1),cc,a2); float veu=(fbz(vq*vec3(3.,1.2,3.))-.5); corL*=1.+veu*.22;
      float faixaB=a1*(1.-a2); corL*=1.-faixaB*.2*(1.-fbz(vq*34.)); 
      float fio=exp(-pow((topo+.018-y)/.024,2.)), bl=bolhas(vq,24.); vec3 esp2=mix(corL,vec3(.97,.94,.88),.55); corL=mix(corL,mix(esp2*.8,esp2*1.12,smoothstep(.62,.95,bl)),fio*espuma*.75);
      diffuseColor.rgb=corL;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { vec3 N=normalize(normal),V=normalize(vViewPosition); float corda=abs(dot(N,V)); vec3 passa=pow(max(corL,vec3(.002)),vec3(mix(.75,1.55,corda))); float beira=smoothstep(0.,.55,corda); float claro=smoothstep(.02,.5,dot(corL,vec3(.33))); 
        diffuseColor.rgb*=mix(.72,.4,claro)*mix(.5,1.,beira); float lente=mix(1.,.6+.62*exp(-pow((N.x-.3)/.26,2.))+.3*exp(-pow((N.x+.5)/.16,2.)),claro); passa=mix(passa,passa*passa*1.25,claro*smoothstep(.45,1.,abs(N.x))*.8); totalEmissiveRadiance+=passa*lente*luzT*(.16+.62*claro)*mix(.42,1.,beira)*(1.-.35*exp(-pow((N.x-.12)/.42,2.))*(1.-claro)); }`)}),Object.assign(e,{u:r})}function Il(r,{escala:e=5,relevo:t=.5,borda:n=16759208,fb:i=.9,dentro:s=.25,...o}={}){return da(zt(r,{roughness:.42,clearcoat:.25,clearcoatRoughness:.35,envMapIntensity:.5,...o}),"org"+e+"_"+t+"_"+i+"_"+s+!!o.transparent,a=>{a.uniforms.corB={value:new Ve(n)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vo; varying float vs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vs=0.;
#ifdef USE_INSTANCING
 vs=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453)*40.; transformed*=1.+.16*sin(position.x*7.+vs)*sin(position.z*6.+vs*1.7); transformed.y+=.05*sin(position.x*8.+vs*2.);
#endif
 vo=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 corB; varying vec3 vo; varying float vs;`+Wu).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float man=.5; { vec3 p=vo*${e.toFixed(2)}+vs; float ap=clamp(1.2-length(fwidth(p))*9.,0.,1.); float a=(.62*rz(p)+.32*rz(p*2.3+7.)+.17*rz(p*5.1+3.)*ap)*ap; man=a/max(ap,.3); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); float hx=dFdx(a),hy=dFdy(a); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2); normal=normalize(abs(dt)*normal-gr*${(t*.28).toFixed(3)}); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float f=1.-abs(dot(normal,normalize(vViewPosition))); totalEmissiveRadiance+=corB*pow(f,3.)*${i.toFixed(2)}+diffuseColor.rgb*${s.toFixed(2)}*(1.-f); diffuseColor.rgb*=.72+.56*man; ${o.transparent?"diffuseColor.a=clamp(diffuseColor.a*(.35+1.7*pow(f,1.5))+.25*man*diffuseColor.a,0.,1.);":""} }`)})}var Ll=r=>Uint8Array.from(atob(r),e=>e.charCodeAt(0)).buffer,tm={},rx=null,sx=()=>rx??(rx=new Promise((r,e)=>{if(window.ZOO_MALHAS)return r();let t=document.createElement("script");t.src="celulas.js",t.onload=()=>r(),t.onerror=()=>e(new Error("celulas.js n\xE3o carregou")),document.head.append(t)}));function ox(r){if(tm[r])return tm[r];let e=window.ZOO_MALHAS[r],t=new Ot;return t.setAttribute("position",new Et(Float32Array.from(new Int16Array(Ll(e.p)),n=>n/32767*e.esc),3)),t.setAttribute("normal",new Et(new Int8Array(Ll(e.n)),3,!0)),t.setAttribute("color",new Et(Float32Array.from(new Uint8Array(Ll(e.c)),n=>(n/255)**2.2),3)),t.setAttribute("ao",new Et(new Uint8Array(Ll(e.a)),1,!0)),t.setIndex(new Et(new Uint16Array(Ll(e.i)),1)),t.computeBoundingSphere(),e.p=e.n=e.c=e.a=e.i=null,tm[r]=t}var qu={cor:"#0b6e75",claro:"#ffe2a3",escuro:"#07474c",fundo:"#fdf8f1"},$n=[{id:"bioquimica",nome:"Bioqu\xEDmica",titulo:["Os \xF3rg\xE3os","d\xE3o sinais"],amostra:"Soro",cor:"#d6263c",claro:"#ff9d8f",escuro:"#8f1128",fundo:"#fff1ec",liquido:[[.26,.03,.46],[8195360,16181976,16042333]],curto:"Como rins, f\xEDgado e metabolismo est\xE3o trabalhando.",dica:"Rins, f\xEDgado e glicose",texto:"Mede subst\xE2ncias no soro para mostrar como os \xF3rg\xE3os est\xE3o trabalhando, com destaque para rins e f\xEDgado.",itens:["Fun\xE7\xE3o renal","Fun\xE7\xE3o hep\xE1tica","Glicose e prote\xEDnas"]},{id:"hematologia",nome:"Hematologia",titulo:["Cada c\xE9lula","conta"],amostra:"Sangue total",cor:"#7b3fa0",claro:"#cfa6ea",escuro:"#4a2168",fundo:"#f8f0fb",liquido:[[.4,0,.36],[10687018,10687018,10687018]],curto:"As c\xE9lulas do sangue, contadas e observadas.",dica:"C\xE9lulas do sangue",texto:"Conta e observa as c\xE9lulas do sangue. \xC9 por aqui que aparecem sinais de anemia, inflama\xE7\xE3o e queda de plaquetas.",itens:["Hemograma","Contagem de plaquetas","Hemoparasitas"]},{id:"hemostasia",nome:"Hemostasia",titulo:["Coagular na","hora certa"],amostra:"Plasma",cor:"#1f86c7",claro:"#9fd6f5",escuro:"#0d4f7d",fundo:"#eef7fc",liquido:[[.34,.02,.4],[10687018,16181976,15908677]],curto:"Se o sangue coagula no tempo certo.",dica:"Coagula\xE7\xE3o",texto:"Avalia se o sangue coagula no tempo certo. Ajuda a planejar cirurgias e a investigar sangramentos.",itens:["TP","TTPa","Pr\xE9-cir\xFArgico"]},{id:"sorologia",nome:"Sorologia",titulo:["O rastro da","infec\xE7\xE3o"],amostra:"Soro",cor:"#f0ac1c",claro:"#ffe08f",escuro:"#a96400",fundo:"#fff8e6",textoEtiqueta:"#2b1a00",liquido:[[.24,.07,.44],[8195360,16116946,16042333]],curto:"Sinais de contato com agentes infecciosos.",dica:"Anticorpos e ant\xEDgenos",texto:"Procura anticorpos e ant\xEDgenos que indicam contato com agentes infecciosos.",itens:["Leishmaniose","Erliquiose"]},{id:"hormonios",nome:"Horm\xF4nios",completo:"Horm\xF4nios e imunologia",titulo:["O ritmo","do corpo"],amostra:"Soro",cor:"#1f8f5a",claro:"#a4e0bf",escuro:"#0b5432",fundo:"#eff9f2",liquido:[[.3,.02,.42],[15781754,15781754,15781754]],curto:"Tireoide, adrenais, reprodu\xE7\xE3o e defesa do corpo.",dica:"Tireoide e cortisol",texto:"Dosa horm\xF4nios e marcadores imunol\xF3gicos para investigar tireoide, adrenais e reprodu\xE7\xE3o.",itens:["Tireoide","Cortisol","Reprodutivos"]},{id:"molecular",nome:"Molecular",completo:"Biologia molecular",titulo:["O DNA entrega","a infec\xE7\xE3o"],amostra:"Sangue total",cor:"#0b8a92",claro:"#9be0df",escuro:"#07525a",fundo:"#edf8f7",tampa:"#f4f2ea",liquido:[[.36,0,.34],[9311536,9311536,9311536]],curto:"O material gen\xE9tico do agente, direto na amostra.",dica:"DNA do agente",texto:"Busca o material gen\xE9tico do agente na amostra. Pode encontrar a infec\xE7\xE3o mesmo quando h\xE1 poucos parasitas.",itens:["PCR leishmaniose","PCR hemoparasitas"]},{id:"citologia",nome:"Citologia",titulo:["A resposta","na l\xE2mina"],amostra:"C\xE9lulas em l\xE2mina",cor:"#ee7326",claro:"#ffc397",escuro:"#9c3f08",fundo:"#fff3ea",lamina:!0,liquido:[[.4,0,.36],[10687018,10687018,10687018]],curto:"C\xE9lulas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, vistas de perto.",dica:"C\xE9lulas na l\xE2mina",texto:"Analisa c\xE9lulas colhidas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, j\xE1 espalhadas em uma l\xE2mina.",itens:["N\xF3dulos e massas","L\xEDquidos cavit\xE1rios","Pele e ouvido"]}],Dl={saudavel:{cel:"neutrofilo",nome:"Sangue sem altera\xE7\xF5es",texto:"As hem\xE1cias t\xEAm o centro mais claro e tamanho parecido. Em destaque est\xE1 um neutr\xF3filo, c\xE9lula de defesa com o n\xFAcleo dividido em l\xF3bulos."},erliquiose:{cel:"monocito",nome:"Erliquiose",texto:"A bact\xE9ria Ehrlichia vive dentro das c\xE9lulas de defesa e forma um aglomerado chamado m\xF3rula: \xE9 a bolinha escura no canto do mon\xF3cito."},leishmaniose:{cel:"macrofago",nome:"Leishmaniose",texto:"O macr\xF3fago aparece cheio de amastigotas, a forma arredondada da Leishmania. Costumam ser vistas em amostras de linfonodo ou de medula \xF3ssea."}},ma=[{nome:"",funcao:"",cor:"#15191c"},{nome:"",funcao:"",cor:"#ffc83d",corTexto:"#15191c"},{nome:"",funcao:"",cor:"#f3e7d3",corTexto:"#15191c"}],ax="5567991416405",Yi=r=>r.completo??r.nome;var ux=document.documentElement,Ol=r=>$n.find(e=>e.id===r),to=()=>ux.classList.contains("com3d"),hx=r=>`https://wa.me/${ax}?text=${encodeURIComponent(r)}`,lx=()=>{try{return Ol(new URLSearchParams(location.search).get("area"))?.id}catch{return null}},Zn={area:lx()??"hematologia",marca:!lx(),campo:"saudavel",pedido:{quem:"vet",animal:"cao",area:""}},Fr={trocar:null,irPara:null,irSecao:null},fx=(r,e)=>Rt(r).forEach(t=>t.setAttribute("aria-pressed",t.value===e));function UE(){let r=(i,s,o="")=>`<button type="button" value="${i.id}" style="--c:${i.tampa??i.cor}" ${o}>${s}</button>`;Ie("#escala").innerHTML=$n.map(i=>r(i,"<i></i>",`aria-label="${Yi(i)}"`)).join(""),Ie("#menu-areas").innerHTML=$n.map(i=>r(i,`<i></i>${Yi(i)}`)).join("")+`<nav aria-label="Se\xE7\xF5es">${Ie("header>nav").innerHTML}</nav>`,Ie("#menu-areas nav").addEventListener("click",()=>$u()),Ie("#nomes-fila").innerHTML=$n.map(i=>r(i,i.nome,`data-tubo="${i.id}"`)).join("");let e=(i,s,o)=>`<img src="exames/${i.id}.webp" width="${s}" height="${o}" alt="" loading="lazy" decoding="async">`,t=i=>`--c:${i.cor};--e:${i.escuro};--f:${i.fundo};--l:${i.claro}`;Ie("#pedido-areas").insertAdjacentHTML("beforeend",$n.map(i=>`<label style="${t(i)}"><input type="radio" name="area" value="${i.id}"><span>${e(i,960,720)}<b>${i.nome}</b><small>${i.dica}</small></span></label>`).join("")+'<label><input type="radio" name="area" value="" checked><span><i aria-hidden="true">?</i><b>N\xE3o sei</b><small>O laborat\xF3rio orienta</small></span></label>'),Ie("#lista-exames").innerHTML=$n.map(i=>`<li class="cartao" data-area="${i.id}" style="${t(i)}"><div class="foto">${e(i,960,720)}</div><div class="corpo"><h3><button type="button" value="${i.id}" aria-expanded="false" aria-controls="detalhe">${Yi(i)}</button></h3><p>${i.curto}</p><p class="exemplos">${i.itens.join(" \xB7 ")}</p><span class="ver" aria-hidden="true"><span>Ver exames</span><svg width="12" height="8" viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div></li>`).join("")+'<li id="detalhe" role="region" aria-label="Exames da \xE1rea" inert><div><div class="dentro"></div></div></li>';let n=ma.some(i=>!i.nome);Ie("#equipe-aviso").hidden=!n,Ie("#equipe-lista").innerHTML=ma.map(i=>`<li>${i.nome||"Nome a confirmar"}, ${i.funcao||"fun\xE7\xE3o a confirmar"}</li>`).join("")}function nm(r){let e=Rt("#titulo .l > span");e[0].textContent=r.titulo[0],e[1].firstChild.textContent=r.titulo[1],Ie("#area-atual").textContent=Yi(r),Ie("#ir-area").firstChild.textContent=`Conhecer ${r.nome.toLowerCase()}`,Rt(".area-texto").forEach(t=>{t.textContent=r.texto}),Rt(".area-nome").forEach(t=>{t.textContent=Yi(r).replace(" e "," e\xA0")}),Ie("#ficha").innerHTML=`<div><dt>Amostra</dt><dd>${r.amostra}</dd></div><div><dt>Exemplos</dt>${r.itens.map(t=>`<dd>${t}</dd>`).join("")}</div>`,Ie("#pedir-topo").lastElementChild.textContent=r.nome}function NE(r){if(Ht.matches||!to())return nm(r);let e=Rt("#titulo .l > span"),t=Rt(".area-nome, .area-texto, #ficha");qt.killTweensOf([e,t]),qt.timeline().to(e,{yPercent:-112,duration:.26,ease:"power3.in",stagger:.04}).to(t,{opacity:0,duration:.18},0).add(()=>nm(r)).set(e,{yPercent:112}).to(e,{yPercent:0,duration:.65,ease:"power4.out",stagger:.07}).to(t,{opacity:1,duration:.35},"<")}function lr(r,e){let t=r!==Zn.area||Zn.marca;Zn.marca=!1,dx(r,t),e!==void 0&&Fr.irPara?.(e)}function dx(r,e){let t=Ol(r),n=Zn.marca?qu:t;Zn.area=r,fx("#escala button, #menu-areas button, #nomes-fila button",r),Ie("#escala").style.setProperty("--i",$n.indexOf(t));for(let[i,s]of[["--cor",n.cor],["--corescura",n.escuro],["--tinte",n.fundo],["--clara",n.claro]])ux.style.setProperty(i,s);if($u(),e){gx(r),Fr.trocar?.(t),NE(t);try{history.replaceState(null,"",`?area=${r}${location.hash}`)}catch{}}}function cx(r){Zn.campo=r,fx("#lista-campos button",r),Ie("#campo-nome").textContent=Dl[r].nome,Ie("#campo-texto").textContent=Dl[r].texto}function Yu(){let r=Zn.pedido,e=Ol(r.area),t={vet:"Sou m\xE9dico(a) veterin\xE1rio(a)",tutor:"Sou tutor(a)"}[r.quem],n={cao:"um c\xE3o",gato:"um gato",cavalo:"um cavalo",boi:"um bovino",outro:"outro animal"}[r.animal],i=`Ol\xE1, ZooLab! ${t} e preciso de exame para ${n}. ${e?`\xC1rea: ${Yi(e).toLowerCase()}. `:"Ainda n\xE3o sei qual exame pedir. "}Pode me orientar sobre preparo, coleta e valores?`;Ie("#previa").textContent=i,Ie("#area-resumo").innerHTML=e?`<b>${Yi(e)}:</b> ${e.itens.map((s,o)=>o&&/^.[a-zà-ú]/.test(s)?s[0].toLowerCase()+s.slice(1):s).join(", ")}. <button type="button" class="ligacao" value="${e.id}">Ver exames</button>`:"Tudo bem n\xE3o saber. O laborat\xF3rio indica o exame pelo WhatsApp.",Ie("#pedido-zap").href=hx(i),Ie("#contato").dataset.animal=r.animal}var Ul=()=>Ie("#menu-areas"),Nl=()=>Ie("#abre-menu");function $u(r){Ul().hidden||(Ul().hidden=!0,Nl().setAttribute("aria-expanded","false"),r&&Nl().focus())}function OE(){Nl().addEventListener("click",()=>{let r=Ul().hidden;Ul().hidden=!r,Nl().setAttribute("aria-expanded",String(r)),r&&Ie("[aria-pressed=true]",Ul())?.focus()}),addEventListener("keydown",r=>{r.key==="Escape"&&$u(!0)}),document.addEventListener("click",r=>{r.target.closest(".troca")||$u()})}async function FE(r){let e=r.currentTarget;try{await navigator.clipboard.writeText(Ie("#endereco").innerText.replace(/\s*\n\s*/g,", ")),e.textContent="Endere\xE7o copiado"}catch{e.textContent="Selecione o texto acima"}setTimeout(()=>{e.textContent="Copiar endere\xE7o"},2500)}function px(){UE(),nm(Ol(Zn.area)),dx(Zn.area),OE();for(let[t,n]of new FormData(Ie("#form-pedido")))Zn.pedido[t]=n;Yu(),cx("saudavel");let r=(t,n)=>Ie(t).addEventListener("click",i=>{let s=i.target.closest("button");s&&n(s.value)});r("#escala",t=>lr(t)),r("#nomes-fila",t=>lr(t)),r("#menu-areas",t=>{lr(t),Nl().focus()}),BE(),r("#area-resumo",rm),r("#lista-campos",cx);let e=Ie("#form-pedido");Rt(".retratos a").forEach(t=>t.addEventListener("click",()=>{let n=Ie(`[name=animal][value=${t.dataset.animal}]`);n.checked=!0,Zn.pedido.animal=n.value,Yu()})),e.addEventListener("change",t=>{let{name:n,value:i}=t.target;n==="area"&&i&&lr(i),Zn.pedido[n]=i,Yu()}),e.addEventListener("submit",t=>t.preventDefault()),Ie("#copiar").addEventListener("click",FE)}var ps=null;function mx(){let r=Ie("#detalhe"),e=Rt(".cartao"),t=e.find(i=>i.dataset.area===ps);if(!t)return;let n=e.filter(i=>Math.abs(i.offsetTop-t.offsetTop)<8).at(-1);n.nextElementSibling!==r&&n.after(r),r.style.setProperty("--x",`${t.offsetLeft+t.offsetWidth/2-r.offsetLeft}px`)}function im(r){let e=Ie("#detalhe"),t=Ol(r),n=ps;if(ps=r,Rt(".cartao").forEach(s=>{let o=s.dataset.area===r;s.classList.toggle("aberto",o),Ie("button",s).setAttribute("aria-expanded",o),Ie(".ver span",s).textContent=o?"Fechar":"Ver exames"}),e.inert=!r,!r){e.classList.remove("aberto");return}let i=e.previousElementSibling;e.style.cssText=`--c:${t.cor};--e:${t.escuro};--f:${t.fundo};--l:${t.claro}`,Ie(".dentro",e).innerHTML=`<div><h3>${Yi(t)}</h3><p>${t.texto}</p><p class="amostra">Amostra: <b>${t.amostra}</b></p></div><div><h4>Exemplos de exames</h4><ul>${t.itens.map(s=>`<li>${s}</li>`).join("")}</ul></div><div class="acoes"><a class="botao" href="#contato" data-ir="pedir">Pedir exame</a><a class="botao claro" href="${hx(`Ol\xE1! Gostaria de saber sobre os exames de ${Yi(t).toLowerCase()} do ZooLab.`)}" target="_blank" rel="noopener">Perguntar<span class="so-leitor"> sobre ${Yi(t)}</span></a>${to()?'<button type="button" class="ligacao" data-ir="amostra">Ver a amostra em 3D</button>':""}</div>`,mx(),(!n||i!==e.previousElementSibling)&&(e.classList.remove("aberto"),e.offsetHeight),e.classList.add("aberto")}function zE(r){if(ps===r)return im(null);lr(r),im(r)}function rm(r){lr(r),ps!==r&&im(r),Fr.irSecao?.(Ie(`.cartao[data-area=${r}]`)),Ie(`.cartao[data-area=${r}] button`).focus({preventScroll:!0})}function BE(){Ie("#lista-exames").addEventListener("click",r=>{let e=r.target.closest(".cartao"),t=r.target.closest("[data-ir]")?.dataset.ir;e?zE(e.dataset.area):t==="amostra"?lr(ps,3):t==="pedir"&&(r.preventDefault(),lr(ps),gx(ps),Fr.irSecao?.(Ie("#contato .texto")),Ie("#pedido-areas input:checked").focus({preventScroll:!0}))}),addEventListener("resize",mx)}function gx(r){Zn.pedido.area=r,Ie(`#pedido-areas [value="${r}"]`).checked=!0,Yu()}var sm=9.75,kE=860,ms=()=>innerWidth<=kE,om=[[null,.32],[.9,1.72],[2.3,3.05],[3.55,4.35],[4.77,6.13],[6.78,7.95],[8.5,null]],am=[0,1.4,2.78,3.97,6.03,7.4,9.45],ge={pos:0},VE=r=>({tx:r?.1:.4,ty:r?-.1:-.09,ts:r?innerHeight<720?.54:.62:1.08,rx:.16,ry:-.42,rz:r?-.26:-.3,jato:1,nome:0,fila:0,k:0,sep:0,giro:0,rotor:0,iris:0,zc:0,bicho:0,frente:0});function _x(r,e){let t=(n,i,s,o="power2.inOut")=>r.to(ge,{...s,duration:i,ease:o},n);Object.assign(ge,VE(e)),t(0,2,{frente:1},"none"),t(.4,.8,{tx:e?.27:.26,ty:e?.55:.35,ts:e?.42:.78,rx:.1,ry:0,rz:1.42,jato:.3,nome:1}),t(1.2,.8,{rz:1.34},"none"),t(1.8,.45,{nome:0,jato:0}),t(1.95,.7,{fila:1},"none"),r.set(ge,{tx:e?0:.03,ty:e?-.03:-.08,ts:e?.55:1,rx:.06,ry:-.2,rz:0},2.75),t(3.05,.6,{fila:0},"none"),t(4.35,.6,{tx:e?-.36:.26,ty:e?-.12:-.05,rx:.1,rz:.04,k:1}),t(4.3,.75,{rotor:1},"power3.out"),t(4.7,1.3,{giro:Ht.matches?0:Math.PI*3.5},"power2.inOut"),t(4.85,1.15,{sep:1},"power1.inOut"),t(6.15,.95,{ts:e?1.5:2.2,ty:e?.2:.3,tx:e?0:.2},"power2.in"),t(6.3,.85,{iris:1},"power2.inOut"),t(6.3,2.4,{zc:1},"none"),r.set(ge,{ts:.001,k:0,sep:0,rz:0,rotor:0},8.1),t(8.15,.55,{bicho:1},"none")}var Fl=new N;function Di(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Fl.copy(e),Fl[n]=0,Fl.normalize();let c=.5*o/(o+a),u=1-Fl.angleTo(r)/l;return Math.sign(Fl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Zu=class extends Cs{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,l=new N,c=new N(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,d=u.length/6,g=new N,_=.5/i;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/d)){case 0:g.set(1,0,0),f[m+0]=Di(g,l,"z","y",s,n),f[m+1]=1-Di(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[m+0]=1-Di(g,l,"z","y",s,n),f[m+1]=1-Di(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[m+0]=1-Di(g,l,"x","z",s,e),f[m+1]=Di(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[m+0]=1-Di(g,l,"x","z",s,e),f[m+1]=1-Di(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[m+0]=1-Di(g,l,"x","y",s,e),f[m+1]=1-Di(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[m+0]=Di(g,l,"x","y",s,e),f[m+1]=1-Di(g,l,"y","x",s,t);break}}};function vx(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Ot,c=0;for(let u=0;u<r.length;++u){let h=r[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=r[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=xx(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let g=xx(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function xx(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Et(o,t,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let _=u.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}var HE="#14185c",GE="#0f8a25",WE="#afd021",XE="M23 161H82.500L28 248.800H72C78.5 248.8 80.8 245.5 81.8 238H83L82.5 252.500H15L68.8 164.700H34C28 164.7 25.5 167 24.4 173.500H22.800ZM162.4 205.4C163.2 231.3 147.1 252.9 126.6 253.5C106.1 254.1 88.8 233.6 88.0 207.6C87.2 181.7 103.3 160.1 123.8 159.5C144.3 158.9 161.6 179.4 162.4 205.4ZM155.4 200.8C159.5 225.2 149.4 247.3 132.8 250.2C116.1 253.0 99.2 235.6 95.0 211.2C90.9 186.8 101.0 164.7 117.6 161.8C134.3 159.0 151.2 176.4 155.4 200.8ZM243.8 205.4C244.6 231.3 228.5 252.9 208.0 253.5C187.5 254.1 170.2 233.6 169.4 207.6C168.6 181.7 184.7 160.1 205.2 159.5C225.7 158.9 243.0 179.4 243.8 205.4ZM236.8 200.8C240.9 225.2 230.8 247.3 214.2 250.2C197.5 253.0 180.6 235.6 176.4 211.2C172.3 186.8 182.4 164.7 199.0 161.8C215.7 159.0 232.6 176.4 236.8 200.8ZM258 219.900H276V223.700H258ZM305.5 191H321.500V192.600C318 193 317 194 317 197.500V244C317 248 318.5 249.3 323 249.300H333C341 249.3 344.5 246.5 346 238.500H347.300L346 252.500H304.500V251C308 250.6 309.3 249.6 309.3 246V197.500C309.3 194 308.5 193 305.5 192.600ZM380 189.500L402.5 245C404.5 249.6 405.5 250.7 408.5 251V252.500H389V251C394 250.6 394.8 249.3 393 245L386.3 228H366.600L360.5 244C358.8 249 359.6 250.6 364 251V252.500H351.500V251C354.5 250.6 356 249 358 244L378.8 189.500ZM376.5 201.500L367.6 225.400H385.300ZM412 191H430C443 191 450 196.5 450 205C450 212.5 445.5 217 438 218.800C449 220 457 226 457 235C457 246 448 252.5 432 252.500H412V251C415.6 250.6 416.7 249.6 416.7 246V197.500C416.7 194 415.6 193 412 192.600ZM424.4 194.500V217.800H429C437.5 217.8 442.3 213.6 442.3 206C442.3 198.5 437.5 194 429 194C427 194 425 194.2 424.4 194.500ZM424.4 221V246C424.4 248.6 425 249.6 431 249.600C442 249.6 448.6 244.5 448.6 235.500C448.6 226.5 442 221 431 221Z",qE=[[WE,"M-3 95.500C24 99 36 71 66 71C80 71 88 78 91.500 87.500C68 83 55 91 45.500 101C34 112 14 113 5 103.500C2 100.500 -1 98 -3 95.500ZM25.500 119C44 131 61 128 71.500 116.500C86 102 124 98 130.500 129C114 114 96 120 86 131.500C68 157 42 154 33.500 140.500C28 132 26 126 25.500 119Z"],[GE,"M5.500 102.500C20 112 38 112 50 101C64 88 99 77 109.500 106.500C90 101 74 107 64 118.500C53 131 38 129 25 118L27.500 131C14 125 8 114 5.500 102.500Z"]],yx=(r,e,t,n,[i,s,o],a)=>{let l=n/o;r.save(),r.translate(e,t),r.scale(l,l),r.translate(-i,-s);for(let[c,u]of a)r.fillStyle=c,r.fill(new Path2D(u),"evenodd");r.restore()},zl=(r,e,t,n,i=HE)=>yx(r,e,t,n,[15,159,442],[[i,XE]]),Mx=(r,e,t,n)=>yx(r,e,t,n,[-3,71,133.5],qE);var Ku="#15191c";var YE="#ffc83d",lm={},_t=(r,e)=>lm[r]??(lm[r]=e());function Ut(r,e,t=0,n=0,i=0,s){let o=new rt(r,e);return o.position.set(t,n,i),o.castShadow=o.receiveShadow=!0,s?.add(o),o}var um=(r,e,t,n=40)=>new Vo(r,e,t,n),io=(r,e,t,n=.05)=>new Zu(r,e,t,4,n),ga=(r,e=72)=>new ko(r.map(t=>new ae(...t)),e),wx=r=>()=>(r=r*16807%2147483647)/2147483647,ro=(r,e,t,n=1)=>{let i=document.createElement("canvas");i.width=r*n,i.height=e*n;let s=i.getContext("2d");s.scale(n,n),t(s,r,e);let o=new Tr(i);return o.colorSpace=Mn,o.anisotropy=8,o},$i=(r,e)=>`${r} ${e}px "Instrument Sans Variable", sans-serif`,gs=()=>_t("escovado",()=>zt(12172994,{metalness:1,roughness:.3})),$E=()=>_t("escuro",()=>zt(3422268,{metalness:.85,roughness:.36,clearcoat:.2,clearcoatRoughness:.4})),Tx=()=>_t("borracha",()=>zt(8751756,{roughness:.8})),ur={r:.46,h:3.5},cr=ur.r*.895,Ex=(r,e,t,n,i)=>{for(let s=0;e<n;s++){let o=3+s*7%5*2.4;s%2===0&&r.fillRect(e,t,o,i),e+=o}},cm={};function ju(r,e,t="#ffffff"){return cm[r]??(cm[r]=ro(720,1600,(n,i,s)=>{n.translate(i,0),n.rotate(Math.PI/2),n.beginPath(),n.roundRect(3,3,s-6,i-6,30),n.clip(),n.fillStyle="#fbf8f1",n.fillRect(0,0,s,i),n.fillStyle=e,n.fillRect(0,0,s,420),n.fillStyle=t;let o=300;n.font=$i(700,o);let a=n.measureText(r).width;a>s-130&&(o=Math.floor(o*(s-130)/a),n.font=$i(700,o)),n.fillText(r,60,218+o*.34),zl(n,60,470,372),n.fillStyle=Ku,n.font=$i(700,37),n.fillText("Laborat\xF3rio veterin\xE1rio",60,614),n.fillText("Tr\xEAs Lagoas, MS",60,658),n.font=$i(700,36),n.strokeStyle="rgba(21,25,28,.7)",n.lineWidth=3.5,["Paciente","Esp\xE9cie","Coleta"].forEach((l,c)=>{let u=508+c*66;n.fillText(l,520,u),n.beginPath(),n.moveTo(680,u+6),n.lineTo(1010,u+6),n.stroke()}),Ex(n,1080,468,1525,150),n.strokeStyle="rgba(21,25,28,.18)",n.lineWidth=2,n.strokeRect(28,446,s-56,i-474)},Xe.leve?.6:1))}function ZE(){let r=Pl({alphaTest:.5}),e={mapB:{value:null},troca:{value:0}};return da(r,"rotulo",t=>{Object.assign(t.uniforms,e),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mapB; uniform float troca;`).replace("#include <map_fragment>","vec4 ea=texture2D(map,vMapUv), eb=texture2D(mapB,vMapUv); diffuseColor*=mix(ea,eb,smoothstep(0.,.12,troca*1.12-(1.-vMapUv.y)));")}),Object.assign(r,{u:e,estampa(t){this.map=e.mapB.value=t,e.troca.value=0},proxima(t){e.troca.value>.5&&(this.map=e.mapB.value),e.mapB.value=t,e.troca.value=0}})}function Ax(r,e){let t=[[1.02,-.37],[1.16,-.37],[1.19,-.362],[1.2,-.345],[1.2,-.275],[1.19,-.258],[1.165,-.25],[1.13,-.245],[1.122,-.23,1],[1.12,-.2,1],[1.116,0,1],[1.112,.2,1],[1.108,.31,1],[1.108,.335,.6],[1.112,.35],[1.14,.356],[1.148,.368],[1.146,.455],[1.13,.49],[1.1,.51],[1.06,.516],[.68,.516],[.63,.512],[.595,.495],[.58,.465],[.57,.3],[.565,.16]],n=48,i=n*(Xe.leve?5:8),s=[],o=[];for(let[l,c,u=0]of t)for(let h=0;h<i;h++){let f=h/i*Math.PI*2,d=.5+.5*Math.cos(f*n),g=r*(l+u*.045*Math.min(1,d*1.7));s.push(Math.cos(f)*g,e+c,Math.sin(f)*g)}for(let l=0;l<t.length-1;l++)for(let c=0;c<i;c++){let u=l*i+c,h=l*i+(c+1)%i;o.push(u,u+i,h,h,u+i,h+i)}let a=new Ot;return a.setAttribute("position",new at(s,3)),a.setAttribute("uv",new at(s.flatMap((l,c)=>c%3===0?[l*3+s[c+1],s[c+1]*2]:[]),2)),a.setIndex(o),a.computeVertexNormals(),a}var Cx=(r,e)=>ga([[0,e-.5],[r*.7,e-.5],[r*.86,e-.47],[r*.885,e-.42],[r*.885,e+.1],[r*.56,e+.12],[r*.55,e+.36],[r*.5,e+.385],[r*.42,e+.36],[r*.3,e+.27],[0,e+.24]],48);function JE(){let r=Xe.leve?40:64,e=[],t=[],n=[],i=[],s=(l,c,u,h,f)=>{for(let d=0;d<=r;d++){let g=d/r*Math.PI*2;e.push(Math.cos(g)*l,c,Math.sin(g)*l),t.push(Math.cos(g)*u,h,Math.sin(g)*u),n.push(f)}},o=(l,c)=>{for(let u=l;u<c;u++)for(let h=0;h<r;h++){let f=u*(r+1)+h,d=f+r+1;i.push(f,d,f+1,f+1,d,d+1)}};for(let l=0;l<=14;l++){let c=l/14*Math.PI/2;s(Math.sin(c)*cr,cr-Math.cos(c)*cr,Math.sin(c),-Math.cos(c),0)}for(let l=0;l<=24;l++)s(cr,l/24,1,0,1);for(let l=0;l<=18;l++)s(cr*(1-(l/18)**1.8),0,0,1,2);o(0,14),o(15,39),o(40,58);let a=new Ot;return a.setAttribute("position",new at(e,3)),a.setAttribute("normal",new at(t,3)),a.setAttribute("parte",new at(n,1)),a.setIndex(i),a.boundingSphere=new Qn(new N(0,ur.h/2,0),ur.h),a}var Rx=(r,e,t=14)=>[...Array.from({length:t+1},(n,i)=>{let s=i/t*Math.PI/2;return[Math.sin(s)*r,r-Math.cos(s)*r]}),[r,e*.35],[r,e*.7],[r,e-.02],[r*.985,e],[r*.93,e],[r*.915,e-.02],[r*.915,e-.6]],bx=new ji,Ju=new N;function Qu({refrata:r=!1}={}){let e=new dt,{r:t,h:n}=ur,i=new dt;i.position.y=-n*.56,e.add(i);let s=r&&!Xe.leve,o=Ut(_t("vidro",()=>ga(Rx(t,n),96)),_t("mv"+s,()=>s?em():pa({},.035,.5)),0,0,0,i);o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=3;let a=ix(),l=Ut(_t("liquido",JE),a,0,t-cr,0,i);a.u.raio.value=cr,l.receiveShadow=!1;let c=Xu(16777215),u=Ut(_t("tampa",()=>Ax(t,n)),c,0,0,0,i);Ut(_t("rolha",()=>Cx(t,n)),Tx(),0,0,0,i);let h=ZE(),f=Ut(_t("rotulo",()=>new Vo(t*1.014,t*1.014,2,64,1,!0,-.95,1.9)),h,0,n*.545,0,i);f.castShadow=!1;let d=a.u.incl.value,g=new ae,_=new ae,p=!1;return Object.assign(e,{eixo:i,tampa:c,papel:h,etiquetaMalha:f,tampaMalha:u,liquido:a,nivel(m,y,v,x,E,w){let S=t-cr;a.u.alt.value.set(m-S,m+y-S,m+y+v-S),a.u.ca.value.copy(x),a.u.cb.value.copy(E),a.u.cc.value.copy(w)},assentar(m){l.getWorldQuaternion(bx).invert(),Ju.set(0,1,0).applyQuaternion(bx);let y=Math.max(.3,Math.abs(Ju.y));if(_.set(-Ju.x/y,-Ju.z/y),!p||!m){d.copy(_),g.set(0,0),p=!0;return}for(let v of["x","y"])g[v]+=(-95*(d[v]-_[v])-7.5*g[v])*m,d[v]+=g[v]*m,d[v]=Math.min(3.2,Math.max(-3.2,d[v]))}})}var KE=()=>_t("esfregaco",()=>ro(420,900,(r,e,t)=>{let n=wx(23),i=r.createLinearGradient(0,t*.94,0,t*.08);i.addColorStop(0,"rgba(146,62,128,.78)"),i.addColorStop(.45,"rgba(176,86,150,.55)"),i.addColorStop(.85,"rgba(196,120,172,.22)"),i.addColorStop(1,"rgba(200,130,180,0)"),r.beginPath(),r.moveTo(74,t-60),r.bezierCurveTo(40,t*.6,60,t*.28,120,130),r.bezierCurveTo(180,40,260,60,306,140),r.bezierCurveTo(364,t*.3,380,t*.62,344,t-56),r.bezierCurveTo(260,t-30,150,t-34,74,t-60),r.fillStyle=i,r.fill(),r.save(),r.clip();for(let s=0;s<2600;s++){let o=t*(.06+.9*n()**.8),a=.1+n()*.35;r.fillStyle=n()<.12?`rgba(72,28,110,${a+.2})`:`rgba(150,50,100,${a*.6})`,r.beginPath(),r.arc(n()*e,o,.8+n()*2.1,0,7),r.fill()}r.restore()}));function eh(r,{refrata:e=!1}={}){let t=new dt,n=e&&!Xe.leve,i=Ut(_t("laminaG",()=>io(.42,1.36,.024,.008)),_t("ml"+n,()=>n?em():pa({},.12,.4)),0,.69,0,t);i.castShadow=!1,i.renderOrder=3,Ut(_t("fosco",()=>io(.4215,.33,.0252,.008)),_t("foscoM",()=>Pl({color:15627046})),0,1.206,0,t);let s=new rt(new Wt(.39,.165),Pl({map:ro(512,216,a=>{a.fillStyle="#fbf8f1",a.beginPath(),a.roundRect(4,4,504,208,18),a.fill(),a.fillStyle=Ku,a.font=$i(700,88),a.textBaseline="middle",a.fillText(r,30,72,452),Ex(a,32,132,480,52)}),alphaTest:.5}));s.position.set(0,1.2,.0131),t.add(s);let o=new rt(new Wt(.38,.92),zt(16777215,{map:KE(),transparent:!0,roughness:.55,depthWrite:!1}));return o.position.set(0,.52,.0135),o.renderOrder=4,t.add(o),t}function Px(r=8){let e=new dt,t=new dt;e.add(t);let n=Ut(ga([[0,.34],[.2,.34],[.3,.31],[.34,.24],[.4,.2],[.75,.16],[.82,.12],[1.62,-.18],[1.74,-.2],[1.8,-.24],[1.82,-.32],[1.82,-.62],[1.78,-.7],[1.66,-.74],[0,-.74]].reverse(),128),$E(),0,0,0,t);Ut(new Ps(1.79,.022,14,128).rotateX(Math.PI/2),gs(),0,-.25,0,t),Ut(um(.15,.17,.2,6),gs(),0,.42,0,t),Ut(new Ps(.25,.02,12,48).rotateX(Math.PI/2),gs(),0,.335,0,t);let i=.27,{r:s,h:o}=ur,a=new jt,l=new N,c=(h,f)=>um(cr,cr,(f-h)*o,28).translate(0,(h+f)/2*o,0),u=[[new Ps(s*1.3,s*.16,12,40).rotateX(Math.PI/2).translate(0,o*.62,0),gs()],[_t("vidro",()=>ga(Rx(s,o),96)),pa({},.05,.4)],[c(.3,.6),zt(5900824,{roughness:.2})],[c(.6,.625),zt(15786699,{roughness:.5})],[c(.625,.86),zt(14721070,{roughness:.12,emissive:9064960,emissiveIntensity:.35})],[_t("tampa",()=>Ax(s,o)),Xu(13115438)],[_t("rolha",()=>Cx(s,o)),Tx()]];for(let[h,f]of u){let d=new wr(h,f,r);d.castShadow=d.receiveShadow=!f.transparent,f.transparent&&(d.renderOrder=3);for(let g=0;g<r;g++){let _=g/r*Math.PI*2;l.set(-Math.cos(_)*.52,1,-Math.sin(_)*.52).normalize(),a.quaternion.setFromUnitVectors(a.up,l),a.position.set(Math.cos(_)*1.5,-.62,Math.sin(_)*1.5),a.scale.setScalar(i),a.updateMatrix(),d.setMatrixAt(g,a.matrix)}t.add(d)}return n.castShadow=!1,Object.assign(e,{gira:t})}var Ix=()=>Ut(_t("pote",()=>ga([[0,0],[.66,0],[.69,.015],[.7,.05],[.7,.4],[.69,.435],[.66,.45],[.54,.45],[.515,.435],[.51,.4],[.51,.08],[0,.08]],72)),_t("matPote",()=>zt(14277852,{metalness:.9,roughness:.34}))),Lx=10227746,Dx=15579986,_a=(r=26,e=40)=>{let t=[],i=s=>{let o=(s/.3)**2;return .15*Math.sqrt(Math.max(0,1-o))*(.2+2*o-1.12*o*o)};for(let s=0;s<=r;s++){let o=.3*Math.sin(s/r*Math.PI/2);t.push(new ae(o,-i(o)))}for(let s=r-1;s>=0;s--){let o=.3*Math.sin(s/r*Math.PI/2);t.push(new ae(o,i(o)))}return new ko(t,e)},Bl=()=>Il(9833498,{escala:7,relevo:.2,borda:16745576,fb:.7,dentro:.3,roughness:.38,clearcoat:0}),Ux=()=>{let r=new qc(.1,6),e=r.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t),s=e.getZ(t),o=1+.24*Math.sin(n*34+1)*Math.cos(i*29)+.13*Math.sin(s*52+n*20)+.07*Math.sin(i*80);e.setXYZ(t,n*o*1.25,i*o*.95,s*o*.55)}return r.computeVertexNormals(),r},Nx=()=>Il(11897542,{escala:26,relevo:.4,borda:16769776,fb:.5,dentro:.22});function jE(r,e,t,n,i=.05){let s=new ts(r,Xe.leve?56:96,Xe.leve?40:68),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)/r,c=o.getY(a)/r,u=o.getZ(a)/r,h=1+i*(Math.sin(l*3.1+c*2.3+1)+.6*Math.sin(c*5.7-u*4.1+2)+.35*Math.sin(l*11+u*9.3)*Math.cos(c*10.1))+i*.22*Math.sin(l*23)*Math.sin(c*21+1)*Math.sin(u*22);o.setXYZ(a,l*r*h*e,c*r*h*t,u*r*h*n)}return s.computeVertexNormals(),s}var QE=()=>_t("cromatina",()=>Il(4857204,{escala:10,relevo:.5,borda:13081599,fb:.42,dentro:.3,roughness:.5})),eA=(r,e)=>Il(r,{escala:6,relevo:.26,borda:e,fb:.75,dentro:.18,transparent:!0,opacity:.62,roughness:.3});function no(r,e,t,n){let i=new wr(e,t,n.length),s=new jt;return i.frustumCulled=!1,n.forEach(([o,a,l,c,u=0,h=1],f)=>{s.position.set(o,a,l),s.rotation.set(0,0,u),s.scale.set(c*h,c,c),s.updateMatrix(),i.setMatrixAt(f,s.matrix)}),r.add(i),i}function Ox(r){let e=new dt,t=wx(r.length*97),n=(a,l,c,u,h,f=0)=>{let d=Ut(ox(a),QE(),l,c,u,e);return d.scale.setScalar(h),d.rotation.z=f,d},i=(a,l,c,u,h,f,d)=>{let g=Ut(jE(a,l,c,u,d),eA(h,f),0,0,0,e);return g.castShadow=!1,g.renderOrder=6,g},s=(a,l,c,u,h=1)=>Array.from({length:a},()=>{let f=t()*6.283,d=t()*2-1,g=Math.cbrt(.25+t()*.75)*l,_=Math.sqrt(1-d*d);return[Math.cos(f)*_*g,d*g,Math.sin(f)*_*g*h,c+t()*(u-c)]}),o=()=>_t("grao",()=>new ts(1,12,9));if(r==="neutrofilo")i(.54,1.02,.98,.96,15182276,16769262,.026),n("nucleoN",0,0,0,.98),no(e,o(),_t("gran",()=>zt(12614306,{roughness:.4})),s(Xe.leve?110:220,.47,.006,.013));else if(r==="monocito"){i(.74,1.05,.95,.9,11118294,15131903,.04),n("nucleoM",-.08,.06,0,1),no(e,o(),_t("vac",()=>zt(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(34,.62,.014,.036,.85));let a=new dt;a.position.set(.33,-.27,.4),e.add(a);let l=[],c=30;for(let u=0;u<c;u++){let h=1-u/(c-1)*2,f=Math.sqrt(1-h*h),d=u*2.399,g=.092+t()*.018;l.push([Math.cos(d)*f*g,h*g,Math.sin(d)*f*g,.026+t()*.012])}no(a,o(),_t("morula",()=>zt(2757720,{roughness:.42,clearcoat:.3})),l),e.alvo=a}else{i(.88,1.12,.94,.78,12035546,15524607,.075),n("rim",-.42,.24,.02,3.3,.7),no(e,o(),_t("vac",()=>zt(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(40,.72,.02,.06,.7));let a=[];for(let l=0;l<26;l++){let c=l*2.399,u=.1+.105*Math.sqrt(l);a.push([.2+Math.cos(c)*u,-.12+Math.sin(c)*u*.85,.44-u*.42+t()*.05,.055+t()*.012,c*1.7])}no(e,o(),_t("amast",()=>zt(14467306,{roughness:.35,clearcoat:.3})),a.map(l=>[...l,1.45])),no(e,o(),_t("amastN",()=>zt(4528752)),a.map(([l,c,u,h,f])=>[l-Math.cos(f)*h*.45,c-Math.sin(f)*h*.45,u+h*.72,h*.46,f])),no(e,o(),_t("amastK",()=>zt(2427717)),a.map(([l,c,u,h,f])=>[l+Math.cos(f)*h*.6,c+Math.sin(f)*h*.6,u+h*.72,h*.15,f+1.4,2.4]))}return e}function Fx(){let r=new dt,e=Ut(ga([[1.2,-.12],[1.36,-.12],[1.4,-.09],[1.4,.06],[1.375,.115],[1.33,.135],[1.29,.125],[1.265,.09],[1.258,.03],[1.258,-.02]],128),Xu(749173,{roughness:.28,clearcoat:.5}),0,0,0,r);e.rotation.x=Math.PI/2;let t=ro(1024,1024,c=>{c.fillStyle="#fbf8f1",c.fillRect(0,0,1024,1024),c.translate(512,512);let u=(h,f)=>{c.beginPath(),c.arc(0,0,470,h/12*6.2832-1.5708,f/12*6.2832-1.5708),c.arc(0,0,432,f/12*6.2832-1.5708,h/12*6.2832-1.5708,!0),c.fill()};c.fillStyle=YE,u(8,11),u(1,5),c.fillStyle=Ku;for(let h=0;h<60;h++){c.save(),c.rotate(h/60*6.2832);let f=h%5===0;c.fillRect(f?-5:-1.8,-424,f?10:3.6,f?34:18),c.restore()}c.textAlign="center",c.textBaseline="middle",c.font=$i(700,84);for(let h=1;h<=12;h++){let f=h/12*6.2832;c.fillText(h,Math.sin(f)*336,6-Math.cos(f)*336)}zl(c,-84,118,168)}),n=Ut(new Wc(1.262,96),Pl({map:t}),0,0,0,r);n.castShadow=!1;let i=(c,u,h,f)=>{let d=new dt;return Ut(io(u,c,.016,.007),zt(f,{roughness:.35}),0,c/2-.12,h,d),r.add(d),d},s=i(.74,.07,.05,1382684),o=i(1.08,.045,.075,1382684),a=i(1.14,.014,.098,14034492);Ut(um(.05,.05,.11),gs(),0,0,.055,r).rotation.x=Math.PI/2;let l=Ut(new ts(3.4,64,24,0,Math.PI*2,0,.379),pa({},0,.25),0,0,-3.045,r);return l.rotation.x=Math.PI/2,l.castShadow=l.receiveShadow=!1,l.renderOrder=4,Object.assign(r,{ponteiros:{hora:s,minuto:o,seg:a}})}function zx(){let r=new dt,e=2.7,t=1.75,n=.16,i=(y,v,x)=>{let E=new Ho,w=y/2,S=v/2;return E.moveTo(-w+x,-S),E.lineTo(w-x,-S),E.absarc(w-x,-S+x,x,-Math.PI/2,0),E.lineTo(w,S-x),E.absarc(w-x,S-x,x,0,Math.PI/2),E.lineTo(-w+x,S),E.absarc(-w+x,S-x,x,Math.PI/2,Math.PI),E.lineTo(-w,-S+x),E.absarc(-w+x,-S+x,x,Math.PI,Math.PI*1.5),E},s=(y,v)=>(x,E,w)=>{let S=E/e;x.fillStyle=y,x.fillRect(0,0,E,w),x.strokeStyle=x.fillStyle=v,x.lineWidth=.022*S,x.beginPath(),x.roundRect(.085*S,.085*S,E-.17*S,w-.17*S,.1*S),x.stroke(),x.textAlign="center",x.font=$i(600,.128*S),x.fillText("Rua Capit\xE3o Bernardo Ant\xF4nio Leite",E/2,.36*S),x.font=$i(700,1.12*S),x.fillText("436",E/2,1.33*S),x.font=$i(500,.105*S),x.fillText("Jardim Primaveril",E/2,1.555*S)},o=1620,a=1050,l=new Bi({map:ro(o,a,s("#07525a","#f4eee1")),bumpMap:ro(o,a,s("#000","#fff")),bumpScale:.9,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5}),c=new Xc(i(e,t,n),{depth:.03,bevelThickness:.018,bevelSize:.018,bevelSegments:5,curveSegments:20});Ut(c,zt(479834,{roughness:.3,clearcoat:1,clearcoatRoughness:.08}),0,0,-.052,r);let u=new Yc(i(e-.01,t-.01,n),20),h=new Wt(e-.01,t-.01,72,46),f=h.attributes.position,d=h.attributes.normal,g=new N;u.dispose();for(let y=0;y<f.count;y++){let v=f.getX(y),x=f.getY(y),E=Math.abs(v)-(e/2-.005-n),w=Math.abs(x)-(t/2-.005-n);if(E>0&&w>0){let b=Math.max(E,w)/Math.hypot(E,w);v=Math.sign(v)*(Math.abs(v)-E+E*b),x=Math.sign(x)*(Math.abs(x)-w+w*b)}let S=2*v/e,C=2*x/t;f.setXYZ(y,v,x,5e-4+.028*(1-S*S)*(1-C*C)),g.set(.2*S*S*S+.05*S,.24*C*C*C+.05*C,1).normalize(),d.setXYZ(y,g.x,g.y,g.z)}for(let y=0;y<f.count;y++)h.attributes.uv.setXY(y,f.getX(y)/(e-.01)+.5,f.getY(y)/(t-.01)+.5);Ut(h,l,0,0,0,r);let _=new ko([[.05,0],[.05,.008],[.041,.021],[.023,.029],[0,.031]].map(y=>new ae(...y)),40).rotateX(Math.PI/2),p=io(.066,.011,.012,.002),m=zt(1315086,{roughness:.7});return[[-1,1,.5],[1,1,-.7],[-1,-1,1.2],[1,-1,.1]].forEach(([y,v,x])=>{let E=new dt;E.position.set(y*(e/2-.19),v*(t/2-.19),.004),E.rotation.z=x,r.add(E),Ut(_,gs(),0,0,0,E),Ut(p,m,0,0,.0262,E)}),r}function Bx(r,e){let t=document.createElement("canvas"),n=t.getContext("2d"),i=new Tr(t);i.anisotropy=8,i.colorSpace=Mn;let s="";document.fonts.ready.then(()=>{s=""});let o=new rt(new Wt(1,1),new pi({map:i,blending:_d,blendSrcAlpha:xd,blendDstAlpha:vd,depthWrite:!1,toneMapped:!1}));return o.medir=(a,l)=>{if(s===a+"x"+l)return o.caixa;s=a+"x"+l;let c=e.getBoundingClientRect(),u=r.getBoundingClientRect(),h=getComputedStyle(r),f=parseFloat(h.fontSize),d=u.left-c.left,g=u.top-c.top,_=V=>`${h.fontWeight} ${f*V}px ${h.fontFamily}`,p=Math.min(Math.min(devicePixelRatio||1,2)*1.15,3600/u.width),m=f*.06,y=f*1.02;n.font=_(1);let v=n.measureText("Z"),x=g+(u.height+v.fontBoundingBoxAscent-v.fontBoundingBoxDescent)/2,E=x-f*.7,w=d-m,S=E-y*.6-f*.09,C=u.width+m*2,b=x+f*.08-S;t.width=Math.ceil(C*p),t.height=Math.ceil(b*p),n.fillStyle=h.color,n.font=_(p);let M=document.createRange(),I=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),O=[],z;for(;z=I.nextNode();)for(let V=0;V<z.length;V++){M.setStart(z,V),M.setEnd(z,V+1);let $=M.getBoundingClientRect();O.push($.top),n.fillText(z.data[V],($.left-c.left-w)*p,(x-S+$.top-O[0])*p)}return Mx(n,f*.02*p+m*p,0,y*p),i.dispose(),i.needsUpdate=!0,o.caixa={x:w+C/2,y:S+b/2,w:C,h:b,letras:[d,E,d+u.width,x]}},o}function Sx(r,e,t,n,i){r.fillStyle=i;for(let[s,o,a,l]of[[0,.32,.62,.5],[-.72,-.2,.24,.32],[-.27,-.62,.25,.35],[.27,-.62,.25,.35],[.72,-.2,.24,.32]])r.beginPath(),r.ellipse(e+s*n,t+o*n,a*n,l*n,s*.4,0,7),r.fill()}function kx({nome:r,funcao:e,cor:t,corTexto:n="#ffffff"}){let i=c=>new Bi({roughness:.38,clearcoat:.7,clearcoatRoughness:.12,map:ro(640,880,(u,h,f)=>{if(u.textAlign="center",u.fillStyle=c?t:"#fbf8f1",u.fillRect(0,0,h,f),c){Sx(u,h/2,f/2,170,n),zl(u,130,f-190,h-260,n);return}u.fillStyle=t,u.fillRect(0,0,h,235),zl(u,85,90,h-170,n),u.fillStyle=t,u.beginPath(),u.arc(h/2,425,135,0,7),u.fill(),Sx(u,h/2,432,78,n),u.fillStyle=Ku;let d=r?r.split(" "):["Nome","a confirmar"],g=Math.ceil(d.length/2),_=r?[d.slice(0,g).join(" "),d.slice(g).join(" ")]:d;u.font=$i(700,72),u.fillText(_[0],h/2,655),u.fillText(_[1],h/2,727),u.font=$i(500,42),u.fillText(e||"Fun\xE7\xE3o a confirmar",h/2,800)})}),s=new dt,o=new dt;s.add(o),Ut(_t("cartao",()=>io(1.2,1.64,.034,.015)),_t("pvc",()=>zt(16052714,{roughness:.3,clearcoat:.6})),0,-.98,0,o);for(let c of[1,-1]){let u=new rt(_t("facec",()=>new Wt(1.14,1.568)),i(c<0));u.position.set(0,-.98,c*.0182),u.rotation.y=c<0?Math.PI:0,u.receiveShadow=!0,o.add(u)}Ut(_t("presilha",()=>vx([io(.17,.2,.05,.015),new Vo(.035,.035,.075,20).rotateX(Math.PI/2).translate(0,-.03,0).toNonIndexed()].map(c=>c.index?c.toNonIndexed():c))),gs(),0,-.1,0,o),Ut(_t("argola",()=>new Ps(.075,.014,14,40)),gs(),0,.06,0,s);let a=nx().clone();a.repeat.set(4,220),a.needsUpdate=!0;let l=zt(t,{roughness:.75,normalMap:a,normalScale:new ae(.5,.5),sheen:.3});for(let c of[1,-1]){let u=Ut(io(.12,7,.014,.005),l,c*.24,3.55,-.01*c,s);u.rotation.z=-c*.066}return Object.assign(s,{placa:o})}var nh=new Wt(2,2),hm=new Fo(-1,1,1,-1,0,1),ih="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }",Vx="vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }",kl=r=>{let e=parseInt(r.slice(1),16);return new N((e>>16)/255,(e>>8&255)/255,(e&255)/255)};function Hx(r){let e={tam:{value:new ae(1,1)},foco:{value:new ae},forca:{value:1},chao:{value:1},fundo:{value:kl(r.fundo)},c1:{value:kl(r.cor)},c3:{value:kl(r.claro)}},t=new rt(nh,new hn({uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:ih,fragmentShader:`uniform vec2 tam,foco; uniform float forca,chao; uniform vec3 fundo,c1,c3; varying vec2 u; ${Vx}
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), f=p-foco*vec2(e,1.); vec3 creme=mix(vec3(.992,.973,.945),fundo,.25), q=creme;
      q*=1.-.055*smoothstep(.1,1.3,p.y)-.04*smoothstep(.2,1.5,abs(p.x)/max(e,.6));
      q=mix(q,c3,(.24*exp(-dot(f,f)*1.1)+.05*exp(-dot(f,f)*.3))*forca); q=mix(q,vec3(1.,.995,.985),.42*exp(-dot(f-vec2(-.1,.16),f-vec2(-.1,.16))*2.6)*forca);
      float y=p.y+.62; q*=1.-.06*chao*exp(-y*y/.03); q=mix(q,creme*1.012,.55*chao*smoothstep(.0,-.42,y)); q=mix(q,mix(q,c1,.1),chao*forca*exp(-pow((p.y+.86)/.16,2.)-pow(f.x/.7,2.)));
      float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(lin(min(q,1.))+g*.006,1.);
      #include <colorspace_fragment>
    }`}));return t.frustumCulled=!1,t.renderOrder=-10,t.raycast=()=>{},Object.assign(t,{u:e})}function Gx(){let r={tam:{value:new ae(1,1)},c:{value:new ae},r:{value:0},w:{value:0}},e=new zn,t=(n,i)=>{let s=new rt(nh,new hn({uniforms:r,vertexShader:ih,depthTest:!1,depthWrite:!1,transparent:!0,colorWrite:n,stencilWrite:!n,stencilRef:1,stencilFunc:Tc,stencilZPass:k0,fragmentShader:"uniform vec2 tam,c; uniform float r,w; varying vec2 u; void main(){ vec2 p=u*tam-c; float d=length(p); "+i+" }"}));s.renderOrder=n?0:1,e.add(s)};return t(!0,"float a=smoothstep(r+w,r+w-1.5,d), s=.34*exp(-pow((d-r-w*1.1)/(w*1.1),2.)); float k=clamp((d-r)/max(w,.001),0.,1.), an=atan(p.y,p.x); float usin=.5+.5*sin(an*220.); vec3 q=mix(vec3(.03,.034,.038),vec3(.2,.215,.225),sin(k*3.1416)); float br=pow(max(cos(an-2.3),0.),6.)+.6*pow(max(cos(an+.7),0.),10.)+.3*pow(max(cos(an-.6),0.),14.); q+=vec3(.95,.97,1.)*br*(exp(-pow((k-.78)/.07,2.))+.55*exp(-pow((k-.34)/.12,2.))*(.7+.3*usin)); q*=1.-.75*exp(-pow((k-.56)/.035,2.)); gl_FragColor=vec4(mix(vec3(.05,.03,.04),q,a),max(a,s*smoothstep(r+w*3.2,r+w,d)));"),t(!1,"if(d>r) discard; gl_FragColor=vec4(1.);"),{u:r,desenhar:()=>{Xe.R.clearStencil(),Xe.R.render(e,hm),Xe.R.clearDepth()}}}function Wx(){let r={tam:{value:new ae(1,1)},foco:{value:new ae(.4,0)},f:{value:0}},e=new rt(nh,new hn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:ih,fragmentShader:`uniform vec2 tam,foco; uniform float f; varying vec2 u; ${Vx}${Wu}
    float disco(vec2 p,float e,float s){ vec2 i=floor(p*e),q=fract(p*e)-.5; float h=hz(vec3(i,s)); vec2 o=vec2(hz(vec3(i,s+3.)),hz(vec3(i,s+7.)))-.5; float R=.12+.2*h; return smoothstep(R,R*.72,length(q-o*.5))*step(.62,h)*(.35+.65*h); }
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), g=p-foco*vec2(e,1.); vec2 w=mat2(.92,.39,-.39,.92)*p;
      float n=fbz(vec3(w.x*.55-f*1.1,w.y*2.1,f*.5)), n2=fbz(vec3(w.x*1.1-f*1.9,w.y*3.6+4.,2.)); float luz=exp(-dot(g,g)*.55);
      vec3 v=mix(vec3(.13,.012,.024),vec3(.43,.035,.06),luz*.9+.35*(n-.4)); v+=vec3(.42,.07,.06)*pow(max(n2-.42,0.)*2.2,2.)*(.35+luz); v+=vec3(.5,.13,.1)*(disco(w+vec2(-f*.6,0.),1.5,1.)+.6*disco(w*1.7+vec2(-f*.9,3.),1.7,5.))*.16; v*=1.-.45*smoothstep(.6,2.,length(p/vec2(max(e,.8),1.)));
      gl_FragColor=vec4(lin(clamp(v,0.,1.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e.raycast=()=>{},Object.assign(e,{u:r})}function Xx(){let r=new Bo(1,1),e=new jn(1,1,{type:Er,samples:2,depthTexture:r,generateMipmaps:!0,minFilter:zi}),t=30,n={cor:{value:e.texture},prof:{value:r},px:{value:new ae},np:{value:new ae},foco:{value:12},raio:{value:14}},i=new zn;return i.add(new rt(nh,new hn({uniforms:n,vertexShader:ih,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Kc,fragmentShader:`uniform sampler2D cor,prof; uniform vec2 px,np; uniform float foco,raio; varying vec2 u;
    float circ(vec2 q,out float z){ float d=texture2D(prof,q).x; if(d>.99999){ z=1e3; return 0.; } z=np.x*np.y/(np.y-d*(np.y-np.x)); return clamp((abs(z-foco)-.7)/z*3.4,0.,1.)*raio; }
    void main(){ float z0; float c0=circ(u,z0); vec3 s=texture2D(cor,u).rgb; float w=1., nivel=log2(max(1.,raio*.26));
      for(int i=1;i<${t};i++){ float a=float(i)*2.39996, r=sqrt(float(i)/${t}.)*raio; vec2 q=u+vec2(cos(a),sin(a))*r*px; float z; float k=circ(q,z); if(z>z0) k=min(k,c0*2.); float p=smoothstep(r-1.5,r+1.5,k); if(k<.01&&c0<.01) p=0.; vec3 m=textureLod(cor,q,nivel).rgb; p*=1.+.8*max(max(m.r,m.g),m.b); s+=m*p; w+=p; }
      gl_FragColor=vec4(s/w,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}))),{u:n,desenhar(s,o,a,l,c){let u=Xe.R,h=Math.min(u.getPixelRatio(),1),f=Math.round(a*h),d=Math.round(l*h);(e.width!==f||e.height!==d)&&e.setSize(f,d),n.px.value.set(1/f,1/d),n.np.value.set(o.near,o.far),n.raio.value=11*h*c*Math.min(1,l/820+.2),u.setRenderTarget(e),u.clear(),u.render(s,o),u.setRenderTarget(null),u.render(i,hm)},aquecer:(s,o)=>Promise.all([qi(s,o,{refletida:!0,direta:!1}),qi(i,hm)]),soltar(){e.width>1&&(e.dispose(),e.setSize(1,1))}}}function qx(r,e,t){let n=new jn(256,256,{samples:4}),i=new zn,s=new rn(30,1,.1,10),o=[];i.environment=Xe.env,s.position.z=1.75;let a=new Vi(16777215,2.4),l=new Vi(16763320,3),c=new rt(e,t);return a.position.set(-1,2,2),l.position.set(2,1,-2),i.add(a,l,c),[[1.1,.2,.3],[.7,0,-.6],[1.35,.3,0]].forEach((u,h)=>{c.rotation.set(...u),Xe.R.setRenderTarget(n),Xe.R.setClearColor(0,0),Xe.R.clear(),Xe.R.render(i,s);let f=new Uint8Array(256*256*4);Xe.R.readRenderTargetPixels(n,0,0,256,256,f),Xe.R.setRenderTarget(null);let d=document.createElement("canvas");d.width=d.height=256;let g=new ImageData(new Uint8ClampedArray(f),256,256);for(let y=0;y<g.data.length;y+=4){let v=g.data[y+3]/255||1;for(let x=0;x<3;x++)g.data[y+x]=255*Math.pow(Math.min(1,g.data[y+x]/255/v),1/2.2)}d.getContext("2d").putImageData(g,0,0);let _=d;for(let y of[96,40,20,40,80,160]){let v=document.createElement("canvas");v.width=v.height=y;let x=v.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(_,0,0,y,y),_=v}let p=new Tr(_);p.colorSpace=Mn;let m=new zc(new Ga({map:p,depthTest:!1,depthWrite:!1,toneMapped:!1}));m.renderOrder=20+h,m.raycast=()=>{},r.add(m),o.push(m)}),n.dispose(),o}var tA=new Ve,nA=new Ve,iA=new Ve;function rA(r,e){let t=new dt;if(r.lamina){let a=eh("Citologia",e);return a.scale.setScalar(2.7),a.position.y=-1.92,t.add(a),t}let n=Qu(e),i=ur.h,[s,o]=r.liquido;return n.papel.estampa(ju(r.nome,r.cor,r.textoEtiqueta)),n.tampa.color.set(r.tampa??r.cor),n.nivel(s[0]*i,s[1]*i,s[2]*i,tA.set(o[0]),nA.set(o[1]),iA.set(o[2])),t.add(n),t.tubo=n,t}function Yx(r,e,t){let n=$n.map(a=>{let l=new dt,c=rA(a,{refrata:!0}),u=Ix().clone();return u.position.y=-2.1,l.add(c,u),l.userData.id="f-"+a.id,r.add(l),{g:l,am:c,sombra:e(.7),sobe:0}}),i=Rt("[data-tubo]"),s=new N,o=(a,l)=>{if(!l.m||l.h<520)return{x:-.78+a*.26,y:l.m?-.24:-.2,s:l.m?.5:Math.min(.66,.26*l.hw/1.5)};let c=a<4;return{x:c?-.76+a*.46:-.53+(a-4)*.46,y:c?.22:-.5,s:l.h<700?.37:.4}};return function(l,c,u){let h=ge.fila>.002,f=$n.findIndex(g=>g.id===t.area),d=null;return n.forEach((g,_)=>{if(g.g.visible=g.sombra.visible=h,!h)return;let p=o(_,l),m=_===f?1:vt(ge.fila*1.75-Math.min(5,Math.abs(_-f))*.14,0,1),y=1-(1-m)**3,v=p.y*l.hh-(1-y)*1.9*l.hh,x=_===f?vt(ge.fila*2.2-1.1,0,1):1;g.sobe=si(g.sobe,_===f?1:c==="f-"+$n[_].id||i[_].matches(":hover, :focus-visible")?.55:0,9,l.dt),g.g.position.set(p.x*l.hw,v,0),g.g.scale.setScalar(p.s),g.am.visible=_!==f,g.am.position.y=g.sobe*.5,g.am.rotation.y=-.2-p.x*.35+l.mx*.22+g.sobe*.2,g.g.children[1].scale.setScalar(Math.max(.001,x)),g.sombra.position.set(p.x*l.hw,v-2.12*p.s,-.4),g.sombra.scale.set(2.5*p.s,.6*p.s,1),g.sombra.material.opacity=.7*y*x,_===f&&(d={x:p.x*l.hw,y:v+g.sobe*.5*p.s,s:p.s,ry:g.am.rotation.y}),s.set(p.x*l.hw,v-2.3*p.s,0).project(u),i[_].style.transform=`translate(${(s.x+1)/2*l.w}px,${(1-s.y)/2*l.h}px) translateX(-50%)`}),d}}function $x(r,e,t){r.environment=Xe.env,r.environmentIntensity=.42,r.fog=new Oc(2819081,12,24),Cl(r,[.6,0,0],4.4,1.9,Xe.leve?512:1024),eo(r,[.6,0,0],4.2);let n=Wx(),i=Xe.leve?null:Xx(),s=new dt,o=new dt;r.add(n,s),s.add(o);let a=(_,p,m,y,v)=>{let x=new wr(_,p,m);return x.frustumCulled=!1,x.userData.id=v,x.boundingSphere=new Qn(new N,99),s.add(x),{o:x,n:m,c:Array.from({length:m},()=>({x:(t()-.5)*15,y:(t()-.5)*9,z:t()*17,a:t()*6.3,b:t()*6.3,v:.4+t()*.6,s:y*(.84+t()*.34)}))}},l=a(Xe.leve?_a(12,28):_a(20,56),Bl(),Xe.leve?60:104,1.55,"hemacia"),c=a(Ux(),Nx(),Xe.leve?26:46,1.35,"plaqueta"),u=_=>_.traverse(p=>{p.material&&(p.material.stencilWrite=!0,p.material.stencilRef=1,p.material.stencilFunc=Kc)});i||u(r);let h={},f=new jt,d={soco:0,muitas:1};function g(_,p){let m=!_.m||_.h<520,y=(m?.42:0)*_.hw,v=m?0:.02*_.hh;d.soco=Math.max(0,d.soco-_.dt*.9);let x=(m?2.05:1.55)+Math.sin(d.soco*Math.PI)*.22;d.muitas=si(d.muitas,e.campo==="erliquiose"?.25:1,3,_.dt);for(let[E,w]of[[l,1],[c,d.muitas]])E.c.forEach((S,C)=>{let b=(S.z+ge.zc*13+_.t*.045)%17-11,M=S.x-y,I=S.y-v,O=Math.hypot(M,I)||1,z=x+Math.max(0,b)*.12,{x:V,y:$}=S;O<z&&(V=y+M/O*(z+O*.25),$=v+I/O*(z+O*.25)),f.position.set(V,$,b),f.rotation.set(1.5+Math.sin(S.a)*.75+ge.zc*S.v*.8,Math.sin(S.b)*.6,S.b+ge.zc*S.v),f.scale.setScalar(S.s*vt((b+11)/2,0,1)*p*vt(w*E.n-C,0,1)),f.updateMatrix(),E.o.setMatrixAt(C,f.matrix)}),E.o.instanceMatrix.needsUpdate=!0;o.position.set(y,v,0),o.scale.setScalar((m?1.75:1.15)*p*(1+Math.sin(d.soco*Math.PI)*.03));for(let E in h){let w=h[E],S=E===e.campo;w.scale.setScalar(si(w.scale.x,S?1:.001,S?4:11,_.dt)),w.visible=w.scale.x>.02,w.rotation.set(-_.my*.16,_.mx*.22+(ge.zc-.5)*.7,0)}}return{campo:s,montar:[...Object.entries(Dl).map(([_,p])=>()=>{let m=Ox(p.cel);m.userData.id="celula",m.scale.setScalar(_===e.campo?1:.001),i||u(m),o.add(m),h[_]=m})],socar(){d.soco=1},menos(){l.o.count=Math.floor(l.n*.6),c.o.count=Math.floor(c.n*.6),i&&(i.fraco=!0)},desenhar(_,p,m){let y=n.material.uniforms;y.tam.value.set(_.w,_.h),y.foco.value.set(_.m&&_.h>520?0:.4,0),y.f.value=ge.zc*1.6,g(_,1),i?i.desenhar(r,m,_.w,_.h,i.fraco?0:1):Xe.R.render(r,m)},descansar(){i?.soltar()},aquecer:_=>i?i.aquecer(r,_):qi(r,_)}}var rh=12,sh=ur.h,Vl=r=>r*r*(3-2*r),Jn=(r,e,t)=>r+(e-r)*t,sA=r=>()=>(r=r*16807%2147483647)/2147483647,oA={hemacia:"Hem\xE1cia",plaqueta:"Plaqueta",saudavel:"Neutr\xF3filo",erliquiose:"Mon\xF3cito",leishmaniose:"Macr\xF3fago"};function aA(){let r=document.createElement("canvas");r.width=r.height=128;let e=r.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(44,32,22,.6)"),t.addColorStop(.35,"rgba(44,32,22,.3)"),t.addColorStop(.7,"rgba(44,32,22,.08)"),t.addColorStop(1,"rgba(44,32,22,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Tr(r)}function Zx({aoArea:r,estado:e}){let t=Ie("#fixo"),n=Ie("#pega"),i=Ie("#dica"),s=Rt(".camada",t),o=sA(11),a=new rn(26,1,.1,60),l=$n.find(D=>D.id===e.area),c=Gx(),u=new zn,h=Hx(e.marca?qu:l);u.add(h),u.environment=Xe.env,u.environmentIntensity=.82,Cl(u,[.4,0,0],5.6,2.2,Xe.leve?1024:1536),eo(u);let f=aA(),d=new Wt(1,1),g=(D=.8)=>{let ee=new rt(d,new pi({map:f,transparent:!0,depthWrite:!1,opacity:D,toneMapped:!1}));return ee.raycast=()=>{},u.add(ee),ee},_=new dt,p=Qu({refrata:!0}),m=eh("Citologia",{refrata:!0}),y=new dt;m.scale.setScalar(2.7),m.position.y=-1.92,y.add(m),_.add(p,y),_.userData.id="tubo",u.add(_);let v=Bx(Ie("#nome"),t),x=Ie("header");v.renderOrder=-1,u.add(v);let E=Yx(u,g,e),w=g(),S=Px();S.visible=!1,S.traverse(D=>{D.raycast=()=>{}}),u.add(S);let C=Xe.leve?20:34,b=Xe.leve?_a(12,28):_a(20,56),M=new wr(b,Bl(),C);M.frustumCulled=!1,M.castShadow=!1,M.raycast=()=>{},u.add(M);let I=Array.from({length:C},(D,ee)=>{let fe=ee*2.399+o()*.5,xe=1+Math.sqrt(o())*1.7,de=-2.4+o()*3.6;return{x:Math.cos(fe)*xe*(Math.cos(fe)<0?.62:.95),y:Math.sin(fe)*xe*1.05,z:de,s:.3+o()**2*.55,a:o()*6.3,b:o()*6.3,v:.4+o()}}),O=qx(u,b,Bl()),z=new zn,V=$x(z,e,o),$={a:0,b:0,c:0,ca:new Ve,cb:new Ve,cc:new Ve,lam:0,entra:Ht.matches?1:0},W=D=>ju(D.nome,D.cor,D.textoEtiqueta),ne=D=>({a:D.liquido[0][0],b:D.liquido[0][1],c:D.liquido[0][2],lam:D.lamina?1:0}),Z=(D,ee)=>[[p.tampa.color,D.tampa??D.cor],[$.ca,D.liquido[1][0]],[$.cb,D.liquido[1][1]],[$.cc,D.liquido[1][2]]].forEach(([fe,xe])=>{let de=new Ve(xe);qt.killTweensOf(fe),ee?qt.to(fe,{r:de.r,g:de.g,b:de.b,duration:ee,ease:"power2.inOut"}):fe.copy(de)});Object.assign($,ne(l)),Z(l,0),p.papel.estampa(W(l));function le(D){let ee=Ht.matches?0:1.1,fe=h.u,xe=p.papel.u.troca;for(let[de,ze]of[[fe.fundo,D.fundo],[fe.c1,D.cor],[fe.c3,D.claro]]){let Le=kl(ze);qt.to(de.value,{x:Le.x,y:Le.y,z:Le.z,duration:ee,ease:"power2.inOut",overwrite:!0})}if(qt.killTweensOf($,"a,b,c,lam"),qt.killTweensOf(xe),ge.fila>.6||!ee){Object.assign($,ne(D)),Z(D,0),p.papel.estampa(W(D));return}Z(D,ee*.8),qt.to($,{...ne(D),duration:ee,ease:"power2.inOut"}),p.papel.proxima(W(D)),qt.to(xe,{value:1,duration:ee*.9,ease:"power2.inOut",onComplete:()=>p.papel.estampa(W(D))})}let L=Li(2.6,.86),pe=Li(3.2,.86),Be=Li(4.2,1),et=Li(4.2,1),Q={solto:!0,perto:null},ce=()=>ge.iris>.5,Ee=D=>(a.updateMatrixWorld(),Jp(D,t,a,ce()?V.campo:u));Rl(n,{arrastar:(D,ee)=>{Q.solto=!1,Hu(L,D,1.9),Hu(pe,ee,.55)},soltar:(D,ee)=>{Q.solto=!0,L.v=D,pe.v=ee*.6},passar:D=>Q.perto=D&&Ee(D),clicar:D=>{let ee=Ee(D);Q.perto=ee,ee&&(ee==="tubo"?L.v+=1.6:ee==="celula"?V.socar():ee.startsWith("f-")?r(ee.slice(2)):ee.startsWith("par-")&&par[ee.slice(4)].v.chamar())}});let oe=new N,Ae=new jt,Ne={v:new Ve,b:new Ve,s:new Ve},J=new Ve(Lx),ue=new Ve(6162196),B=new Ve(15852493),k=new Ve(Dx),P=[0,0,0],me=-sh*.56,re=0;function F(D){let ee=E(D,Q.perto,a),fe=Vl(ge.fila),xe=$.entra,de=1-fe,ze=ge.tx*D.hw,Le=ge.ty*D.hh+(1-xe)*1.1;Q.solto&&(L.passo(0,D.dt),pe.passo(0,D.dt)),Be.passo(D.mx,D.dt),et.passo(D.my,D.dt);let qe=ge.ts,U=Le,Me=ge.nome>.01?v.medir(D.w,D.h).letras:null,te=$e=>.3*$e*D.h,se=Me?Me[1]-D.topo-22:0;Me&&(qe=Jn(ge.ts,ge.ts*Math.min(1,se/te(ge.ts)),ge.nome),U=Jn(Le,(1-(Me[1]-12-te(qe)/2)/D.h*2)*D.hh,ge.nome));let be=D.h<=520;if((D.m||be)&&ge.pos<1.2&&_e[4]){let $e=be?D.topo+2:_e[3]+6,ke=be?D.h-32:_e[4]-10,Ke=1-vt((ge.pos-.4)/.8,0,1);qe=Jn(qe,Math.min(qe,(ke-$e)/(.72*D.h)),Ke),U=Jn(U,(1-($e+ke)/D.h)*D.hh+(1-xe)*1.1,Ke)}_.position.set(ee?Jn(ze,ee.x,fe):ze,ee?Jn(U,ee.y,fe):U,0),_.scale.setScalar(ee?Jn(qe,ee.s,fe):qe),_.visible=ge.ts>.01,_.rotation.set((ge.rx+pe.x-et.x*.13)*de,0,(ge.rz-Be.x*.07-(1-xe)*.22)*de);let Te=Vl($.lam*(1-ge.k)),je=ge.ry+ge.giro*.09+L.x+Be.x*.3-(1-xe)*.9;p.rotation.y=y.rotation.y=ee?Jn(je,ee.ry,fe):je,p.position.y=Te*6.5,y.position.y=(Te-1)*6.5,p.visible=Te<.98,y.visible=Te>.02;let ct=Vl(ge.sep),Pt=Jn($.a,.74-.4*ct,ge.k)*sh,De=Jn($.b,.03*ct,ge.k)*sh,Ge=Jn($.c,.02+.35*ct,ge.k)*sh;Ne.v.copy($.ca).lerp(Ne.b.copy(J).lerp(ue,ct),ge.k),Ne.s.copy($.cc).lerp(Ne.b.copy(J).lerp(k,ct),ge.k),Ne.b.copy($.cb).lerp(B,ge.k),p.nivel(Pt,De,Ge,Ne.v,Ne.b,Ne.s),P[0]=me+Pt+De+Ge*.5,P[1]=me+Pt+De*.5,P[2]=me+Pt*.55;let tt=1-vt((ge.k-.2)*2,0,1);p.etiquetaMalha.visible=tt>.01,p.papel.transparent=tt<.99,p.papel.opacity=tt,p.papel.alphaTest=.5*tt,_.updateMatrixWorld(!0),p.assentar(Ht.matches?0:D.dt);let Re=Math.abs(Math.sin(ge.rz));if(w.position.set(_.position.x-ge.rz*1.1,_.position.y-2.35*(ge.fila>.01?ge.ts:_.scale.x),-1.4),w.scale.set((2.6+Re*2)*ge.ts,.5*ge.ts,1),w.material.opacity=.75*de*xe*(1-ge.nome)*(1-ge.rotor),v.visible=ge.nome>.01,v.visible){let $e=v.medir(D.w,D.h),ke=-1.6,Ke=2*D.hh/D.h*(1-ke/rh);v.scale.set($e.w*Ke,$e.h*Ke,1),v.position.set(($e.x-D.w/2)*Ke-D.mx*.12,(D.h/2-$e.y)*Ke+(1-ge.nome)*-.5,ke),v.material.opacity=ge.nome}if(S.visible=ge.rotor>.01,S.visible){let $e=D.m?1.15:2.05;S.scale.setScalar($e),S.position.set((D.m?-.1:.34)*D.hw,-D.hh*(D.m?.86:.98)-(1-ge.rotor)*3.2,-3.4),S.rotation.x=.5,S.gira.rotation.y=ge.giro}}let he=Ie("#titulo"),Oe=Ie(".baixo"),_e=[0,0,0,0,0],R=0;function T(){if(ge.pos>1.2||R++%12)return;let D=he;[D.offsetLeft,D.offsetTop,D.offsetLeft+D.offsetWidth,D.offsetTop+D.offsetHeight,Oe.offsetTop].forEach((ee,fe)=>{_e[fe]=R<2?ee:Jn(_e[fe],ee,.5)})}function X(D,ee,fe){let xe=D.h/2/(D.hh*(1-ee.z/rh)),de=D.w/2+ee.x*xe,ze=D.h/2-ee.y*xe,Le=fe*xe,qe=vt((ze-Le-D.topo)/36,0,1),U=([Me,te,se,be],Te)=>{let je=Math.max(Me-de,de-se,te-ze,ze-be)-Le;qe*=1-Te*(1-vt(je/30,0,1))};return ge.nome>.01&&v.caixa&&U(v.caixa.letras,ge.nome),ge.pos<.6&&U(_e,1-ge.pos/.6),qe}function q(D){let ee=ge.jato*$.entra;M.visible=ee>.01,T(),M.visible&&(I.forEach((fe,xe)=>{let de=(.8+.2*ee)*(D.m?.72:1),ze=(fe.z+2.4)/3.6;Ae.position.set(_.position.x+fe.x*de*1.25-D.mx*(.05+ze*.16),ge.ty*D.hh+fe.y*de+ge.pos*(.4+ze)-D.my*(.03+ze*.1),fe.z),Ae.rotation.set(fe.a+ge.pos*fe.v,fe.b+ge.pos*.5*fe.v,0),Ae.scale.setScalar(fe.s*X(D,Ae.position,fe.s)*Math.min(1,ee*1.6)*(D.m?vt((Ae.position.y/D.hh+.42)*8,0,1):1)),Ae.updateMatrix(),M.setMatrixAt(xe,Ae.matrix)}),M.instanceMatrix.needsUpdate=!0),[[-1,-.98,1.6,.5],[1.12,D.m?.52:.78,1.7,.9],[.5,1.2,1.1,-.5]].forEach(([fe,xe,de,ze],Le)=>{let qe=O[Le];qe.position.set((fe+Math.sign(fe)*ge.nome*.6)*D.hw*.78-D.mx*.22,(xe+ge.frente*2.6*(.7+Le*.25))*D.hh*.78-D.my*.14,2.6),qe.scale.setScalar(de*(D.m?.6:1)),qe.material.rotation=ze+ge.pos*.3,qe.visible=ge.frente<.98})}function Y(D){let ee=ge.k>.5&&ge.iris<.4;s.forEach((fe,xe)=>{if(!ee){fe.style.opacity=0;return}oe.set(ur.r+.02,P[xe],0),_.localToWorld(oe).project(a),fe.style.transform=`translate(${Math.round((oe.x+1)/2*D.w)}px,${Math.round((1-oe.y)/2*D.h)}px)`,fe.style.opacity=vt((ge.sep-.55-xe*.1)*5,0,1)*vt((6.32-ge.pos)*6,0,1)})}function ie(D){let{u:ee}=c,fe=ge.pos>8,xe=Vl(vt(ge.iris*1.5,0,1)),de=D.w*(D.m?.5:.6),ze=D.h*.5,Le=D.w*(D.m?.5:.68),qe=D.h*(D.m?.4:.42);fe||(oe.set(0,P[1],0),_.localToWorld(oe).project(a),Le=(oe.x+1)/2*D.w,qe=(oe.y+1)/2*D.h);let U=Jn(Le,de,xe),Me=Jn(qe,ze,xe),te=Math.hypot(Math.max(de,D.w-de),Math.max(ze,D.h-ze))+50;ee.tam.value.set(D.w,D.h),ee.c.value.set(U,Me),ee.r.value=ge.iris*te,ee.w.value=Math.min(D.m?20:34,ge.iris*220),c.desenhar(),a.zoom=fe?1:Jn(.42,1,Vl(ge.iris)),a.updateProjectionMatrix(),V.desenhar(D,Q.perto,a),a.zoom!==1&&(a.zoom=1,a.updateProjectionMatrix())}function we(D,ee){let fe=ce()&&ge.iris>.95&&oA[Q.perto==="celula"?e.campo:Q.perto];i.classList.toggle("visivel",!!fe),fe&&(i.textContent=fe,i.style.transform=`translate(${Math.round(vt((yt.px??0)-ee.left+18,8,D.w-130))}px,${Math.round((yt.py??0)-ee.top-42)}px)`)}let ve=0;function Ce(D,ee,fe){let xe=t.getBoundingClientRect();if(!Al(xe,ee,fe)||ge.bicho>.99){ve++===30&&V.descansar();return}ve=0;let de=Ht.matches?0:1,ze=rh*Math.tan(13*Math.PI/180),Le={w:xe.width,h:xe.height,hh:ze,hw:ze*xe.width/xe.height,m:ms(),topo:x.offsetHeight,dt:D,mov:de,mx:yt.x*de,my:yt.y*de,t:re+=D*de};if(a.aspect=xe.width/xe.height,a.position.set(Le.mx*.3,Le.my*.16,rh),a.lookAt(0,0,0),a.updateProjectionMatrix(),a.updateMatrixWorld(),ge.iris<.999){let qe=h.u;qe.tam.value.set(Le.w,Le.h),qe.foco.value.set(ge.fila>.5?0:ge.tx,Le.m?.05:.02),qe.forca.value=1-ge.fila*.35,qe.chao.value=1-ge.nome*.6,F(Le),q(Le),Xe.R.clearDepth(),Xe.R.render(u,a)}Y(Le),ge.iris>.001&&ie(Le),we(Le,xe)}let Ye=[...$n.map(D=>()=>Xe.R.initTexture(W(D))),...V.montar,()=>{qi(u,a,{refletida:!Xe.leve}),V.aquecer(a)}];return{desenhar:Ce,trocar:le,entrar:()=>qt.to($,{entra:1,duration:2.1,ease:"expo.out"}),construir:()=>(Ye.shift()?.(),Ye.length),preparar:()=>qi(u,a,{refletida:!Xe.leve}),menos(){M.count=Math.floor(C*.55),V.menos()}}}var lA=[15,20,7,10];function Jx(){let r=Rt(".retratos a img").map((e,t)=>({el:e,d:lA[t],x:Li(2.4,1),y:Li(2.4,1)}));return e=>{if(!(Ht.matches||ge.bicho<.02))for(let t of r)t.x.passo(-yt.x*t.d,e),t.y.passo(yt.y*t.d*.4,e),t.el.style.transform=`translate3d(${t.x.x.toFixed(2)}px,${t.y.x.toFixed(2)}px,0)`}}var cA=new Intl.DateTimeFormat("en-US",{timeZone:"America/Campo_Grande",weekday:"short",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),Kx,jx=-1;function fm(){let r=Math.floor(Date.now()/1e3);if(r===jx)return Kx;jx=r;let e=Object.fromEntries(cA.formatToParts(new Date).map(t=>[t.type,t.value]));return Kx={d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(e.weekday),h:+e.hour,m:+e.minute,s:+e.second}}function uA(r,e,t){return e&&r<8?"Voltamos hoje \xE0s 8h.":e&&r<13?"Voltamos hoje \xE0s 13h.":t>=5?"Voltamos na segunda-feira \xE0s 8h.":t===0?"Voltamos amanh\xE3, segunda-feira, \xE0s 8h.":"Voltamos amanh\xE3 \xE0s 8h."}function dm(){let{d:r,h:e,m:t}=fm(),n=e+t/60,i=r>0&&r<6,s=i&&(n>=8&&n<11||n>=13&&n<17),o=Ie("#situacao");Ie("#hora").textContent=`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`,o.textContent=s?"Hor\xE1rio de atendimento":"Fora do hor\xE1rio",o.dataset.aberto=s,Ie("#proxima").textContent=s?`Atendimento at\xE9 as ${n<11?11:17}h.`:uA(n,i,r)}var hA=()=>new fa("equipe",{L:4.7,A:3.5,centro:[0,-.15,0],chao:null,rolagem:.12,alt:.02,sombra:139042,montar(r,e){e.itens=ma.map((n,i)=>{let s=kx(n),o=new dt;return s.position.y=-7+[0,-.42,.1][i%3],o.position.set((i-(ma.length-1)/2)*1.52,7.9,[0,.22,.05][i%3]),s.userData.id="c"+i,o.add(s),r.add(o),{eixo:o,c:s,a:0,v:0,b:0,bv:0,gira:0,alvo:0,k:1-i*.09}});let t=new rt(new Wt(40,40),new er({color:139042,opacity:.32}));t.position.z=-.7,t.receiveShadow=!0,e.cena.add(t),e.mx=0,e.yy=null},animar(r,e){let t=e.el.getBoundingClientRect().top,n=Ht.matches?0:1,i=e.yy===null?0:vt(t-e.yy,-60,60),s=vt(yt.x-e.mx,-.08,.08);e.yy=t,e.mx=yt.x,e.itens.forEach((o,a)=>{o.v+=(-26*o.k*o.a-1.7*o.v)*r+n*s*.9,o.a+=o.v*r,o.bv+=(-30*o.k*o.b-2*o.bv)*r+n*i*.004,o.b+=o.bv*r,o.gira=si(o.gira,o.alvo,4.5,r),o.eixo.rotation.z=vt(o.a,-.5,.5)*.12,o.c.rotation.z=vt(o.a,-.5,.5),o.c.placa.rotation.x=vt(o.b,-.5,.5),o.c.placa.rotation.y=o.gira+n*yt.x*.14+(e.perto==="c"+a?.18:0)})},clicar(r){let e=this.itens[+r.slice(1)];e.alvo+=Math.PI,e.v+=.5}}),fA=()=>new fa("horario",{L:2.95,A:3.05,centro:[0,0,0],alt:.03,az:-.2,chao:null,rolagem:.8,montar(r,e){e.r=Fx(),r.add(e.r);let t=new rt(new Wt(40,40),new er({color:3806464,opacity:.2}));t.position.z=-.16,t.receiveShadow=!0,e.cena.add(t)},animar(r,e){let{h:t,m:n,s:i}=fm(),{hora:s,minuto:o,seg:a}=e.r.ponteiros,l=Math.PI*2;s.rotation.z=-((t%12+n/60)/12)*l,o.rotation.z=-((n+i/60)/60)*l,a.rotation.z=-(i/60)*l}}),dA=()=>new fa("local",{L:3.3,A:2.7,centro:[0,0,0],alt:.05,az:-.34,chao:null,rolagem:.35,limite:.55,montar(r,e){r.add(zx());let t=new rt(new Wt(40,40),new er({color:4864546,opacity:.42}));t.position.z=-.1,t.receiveShadow=!0,e.cena.add(t)}}),Qx=()=>[hA(),fA(),dA()];var xa={gato:{nome:"Gato",camadas:["ossos","musculos","orgaos"],fato:"13 pares de costelas, clav\xEDculas pequenas e uma coluna muito flex\xEDvel."},cao:{nome:"C\xE3o",camadas:["ossos","orgaos"],fato:"13 pares de costelas e peito profundo. O cr\xE2nio varia bastante de uma ra\xE7a para outra.",nota:"Por causa da licen\xE7a dos modelos, faltam ossos da perna (t\xEDbia e f\xEDbula), do antebra\xE7o (r\xE1dio), do pesco\xE7o (atlas) e da ponta das patas da frente. Tamb\xE9m faltam os m\xFAsculos e o enc\xE9falo.",ossos:"Faltam alguns ossos",nomes:{radio:"Ulna"},sobre:{cervicais:["S\xE3o sete na maioria dos mam\xEDferos. Aqui aparecem seis: falta a primeira, o atlas, que sustenta a cabe\xE7a."],radio:["Forma o antebra\xE7o junto com o r\xE1dio, que ainda n\xE3o aparece neste modelo."]}},cavalo:{nome:"Cavalo",camadas:["ossos","orgaos"],fato:"18 pares de costelas, um s\xF3 dedo em cada pata e um intestino grosso muito volumoso.",nota:"Ainda faltam os m\xFAsculos, a traqueia, o es\xF4fago e a tireoide. Entram assim que houver um modelo realista com licen\xE7a de uso."},boi:{nome:"Boi",camadas:["ossos","orgaos"],fato:"13 pares de costelas, dois dedos principais em cada pata e est\xF4mago com quatro c\xE2maras.",nota:"Ainda faltam os m\xFAsculos, o enc\xE9falo, a traqueia, o es\xF4fago e a tireoide. Entram assim que houver um modelo realista com licen\xE7a de uso."}};var va={ossos:[[/^skull/,"cranio","Cr\xE2nio"],[/^mandible/,"mandibula","Mand\xEDbula"],[/^hyoid/,"hioide","Hioide"],[/^(atlas|axis|vertebra-c|vertebrae-cervical)/,"cervicais","V\xE9rtebras do pesco\xE7o"],[/^vertebrae-thoracic/,"toracicas","V\xE9rtebras tor\xE1cicas"],[/^(vertebra-l|vertebrae-lumbar)/,"lombares","V\xE9rtebras lombares"],[/^sacrum/,"sacro","Sacro"],[/^vertebrae-caudal/,"cauda","V\xE9rtebras da cauda"],[/^ribs/,"costelas","Costelas"],[/^(sternum|manubrium)/,"esterno","Esterno"],[/^clavicle/,"clavicula","Clav\xEDcula"],[/^scapula/,"escapula","Esc\xE1pula"],[/^humerus/,"umero","\xDAmero"],[/^(radius|ulna)/,"radio","R\xE1dio e ulna"],[/^(carpus|metacarpus|phalanges-thoracic)/,"mao","Ossos da pata da frente"],[/^os-coxae/,"pelve","Pelve"],[/^femur/,"femur","F\xEAmur"],[/^patella/,"patela","Patela"],[/^(tibia|fibula)/,"tibia","T\xEDbia e f\xEDbula"],[/^(tarsus|metatarsus|phalanges-pelvic)/,"pe","Ossos da pata de tr\xE1s"]],orgaos:[[/^brain/,"cerebro","Enc\xE9falo",13215384],[/^heart/,"coracao","Cora\xE7\xE3o",9383977],[/^(great-vessels|aorta|pulmonary-trunk|pulmonary-veins)/,"vasos","Grandes vasos",10105904],[/^venae-cavae/,"vasos","Grandes vasos",4935792],[/^lungs/,"pulmoes","Pulm\xF5es",12882056],[/^trachea/,"traqueia","Traqueia",13877416],[/^esophagus/,"esofago","Es\xF4fago",10512990],[/^stomach/,"estomago","Est\xF4mago",12158068],[/^rumen/,"rumen","R\xFAmen",11109224],[/^reticulum/,"reticulo","Ret\xEDculo",11370345],[/^omasum/,"omaso","Omaso",10252381],[/^abomasum/,"abomaso","Abomaso",12159091],[/^liver/,"figado","F\xEDgado",7219744],[/^pancreas/,"pancreas","P\xE2ncreas",13082751],[/^spleen/,"baco","Ba\xE7o",5843002],[/^small-intestine/,"delgado","Intestino delgado",12618362],[/^(large-intestine|large-colon|small-colon|cecum)/,"grosso","Intestino grosso",11040612],[/^kidneys/,"rins","Rins",8205352],[/^urinary-bladder/,"bexiga","Bexiga",13216655],[/^thyroid/,"tireoide","Tireoide",10109752]],musculos:[[/^temporalis/,"temporal","Temporal"],[/^masseter/,"masseter","Masseter"],[/^digastricus/,"digastrico","Dig\xE1strico"],[/^(rectus-capitis|obliquus-capitis)/,"nuca","M\xFAsculos da nuca"],[/^mylohyoideus/,"milo","Milo-hi\xF3ideo"],[/^sternohyoideus/,"esternohioideo","Esterno-hi\xF3ideo"],[/^sternocephalicus/,"esternocefalico","Esternocef\xE1lico"],[/^brachiocephalicus/,"braquiocefalico","Braquiocef\xE1lico"],[/^omotransversarius/,"omotransverso","Omotransverso"],[/^trapezius/,"trapezio","Trap\xE9zio"],[/^rhomboideus/,"romboide","Romboide"],[/^latissimus/,"grandedorsal","Grande dorsal"],[/^epaxial/,"eretores","Eretores da coluna"],[/^serratus/,"serratil","Serr\xE1til ventral"],[/^pectorales/,"peitorais","Peitorais"],[/^obliquus-(in|ex)ternus-ab/,"obliquos","Obl\xEDquos do abdome"],[/^rectus-abdominis/,"reto","Reto do abdome"],[/^diaphragm/,"diafragma","Diafragma"],[/^sacrocaudales/,"caudais","M\xFAsculos da cauda"],[/^supraspinatus/,"supraespinhal","Supraespinhal"],[/^infraspinatus/,"infraespinhal","Infraespinhal"],[/^teres/,"redondo","Redondo maior"],[/^deltoideus/,"deltoide","Deltoide"],[/^(brachialis|biceps-brachii)/,"biceps","B\xEDceps braquial e braquial"],[/^(triceps|anconeus)/,"triceps","Tr\xEDceps braquial"],[/^(pronator|flexor-carpi|flexor-digitorum-superficialis-thoracic)/,"flexoresfrente","Flexores do antebra\xE7o"],[/^(extensor-carpi|extensor-digitorum-(communis|lateralis)|brachioradialis)/,"extensoresfrente","Extensores do antebra\xE7o"],[/^gluteus/,"gluteos","Gl\xFAteos"],[/^tensor/,"tensor","Tensor da f\xE1scia lata"],[/^sartorius/,"sartorio","Sart\xF3rio"],[/^quadriceps/,"quadriceps","Quadr\xEDceps femoral"],[/^biceps-femoris/,"bicepsfemoral","B\xEDceps femoral"],[/^(semi|caudofemoralis)/,"posteriores","Posteriores da coxa"],[/^(adductor|gracilis)/,"adutores","Adutores e gr\xE1cil"],[/^(gastrocnemius|soleus|flexor-digitorum-superficialis-pelvic)/,"panturrilha","Panturrilha"],[/^(tibialis|extensor-digitorum-longus|fibularis)/,"perna","Extensores da perna"]]},pm={ossos:["cranio","cervicais","costelas","escapula","pelve","femur"],musculos:["masseter","trapezio","triceps","grandedorsal","gluteos","quadriceps"],orgaos:["coracao","pulmoes","figado","estomago","rumen","abomaso","baco","rins","delgado","tireoide"]},ev={rins:["Filtram o sangue e controlam a \xE1gua do corpo. A bioqu\xEDmica acompanha a fun\xE7\xE3o renal com dosagens como ureia e creatinina.","bioquimica"],figado:["Processa nutrientes, rem\xE9dios e toxinas. Enzimas como ALT e fosfatase alcalina ajudam a perceber les\xF5es hep\xE1ticas.","bioquimica"],tireoide:["Regula o ritmo do metabolismo. As dosagens hormonais ajudam a investigar cansa\xE7o, ganho de peso e queda de pelo.","hormonios"],femur:["Dentro dos ossos fica a medula, que fabrica as c\xE9lulas do sangue. Leishmaniose e erliquiose podem afetar essa produ\xE7\xE3o, e o hemograma costuma dar o primeiro sinal.","hematologia"],coracao:["Bombeia o sangue para todo o corpo. Altera\xE7\xF5es no pot\xE1ssio, medidas no sangue, podem afetar o ritmo dos batimentos.","bioquimica"],pulmoes:["Levam oxig\xEAnio ao sangue e retiram o g\xE1s carb\xF4nico. O hemograma ajuda a investigar infec\xE7\xF5es respirat\xF3rias.","hematologia"],vasos:["Levam e trazem o sangue de todo o corpo. \xC9 do sangue que sai a amostra da maioria dos exames.","hematologia"],baco:["Filtra o sangue e participa da defesa do corpo. Pode aumentar em doen\xE7as como erliquiose e leishmaniose.","sorologia"],pancreas:["Produz insulina e enzimas digestivas. A glicose no sangue ajuda a acompanhar o seu funcionamento.","bioquimica"],delgado:["Absorve a maior parte dos nutrientes. A perda de prote\xEDnas pelo intestino pode aparecer na bioqu\xEDmica.","bioquimica"],grosso:["Absorve \xE1gua e abriga a fermenta\xE7\xE3o dos alimentos. No cavalo, ocupa grande parte do abdome."],estomago:["Come\xE7a a digest\xE3o das prote\xEDnas e libera o alimento aos poucos para o intestino."],rumen:["A maior das quatro c\xE2maras. Micr\xF3bios fermentam o capim antes de o alimento seguir adiante."],reticulo:["Trabalha junto com o r\xFAmen e ret\xE9m objetos pesados engolidos com o pasto."],omaso:["Tem dobras em forma de folhas que absorvem \xE1gua."],abomaso:["\xC9 o est\xF4mago que produz \xE1cido, parecido com o do c\xE3o e do gato."],bexiga:["Guarda a urina antes da elimina\xE7\xE3o."],cerebro:["Comanda os movimentos, os sentidos e o funcionamento dos \xF3rg\xE3os."],traqueia:["Leva o ar at\xE9 os pulm\xF5es."],esofago:["Leva o alimento da boca ao est\xF4mago."],quadriceps:["Estende o joelho. Uma les\xE3o muscular pode elevar a enzima CK, dosada na bioqu\xEDmica.","bioquimica"],gluteos:["Estendem o quadril e d\xE3o impulso ao andar."],triceps:["Estende o cotovelo e sustenta o peso na pata da frente."],trapezio:["Une o pesco\xE7o e o dorso \xE0 esc\xE1pula."],grandedorsal:["Puxa a pata da frente para tr\xE1s durante o passo."],masseter:["Fecha a boca e d\xE1 for\xE7a \xE0 mordida."],diafragma:["Separa o t\xF3rax do abdome e comanda a respira\xE7\xE3o."],cranio:["Protege o enc\xE9falo e abriga os olhos, as cavidades nasais e os dentes de cima."],cervicais:["S\xE3o sete na maioria dos mam\xEDferos, do pesco\xE7o curto do gato ao longo do cavalo."],costelas:["Protegem cora\xE7\xE3o e pulm\xF5es e abrem espa\xE7o a cada respira\xE7\xE3o."],escapula:["Prende a pata da frente ao tronco por m\xFAsculos, sem articula\xE7\xE3o \xF3ssea direta."],pelve:["Liga as patas de tr\xE1s \xE0 coluna e transmite o impulso do passo."]};var oh=3.6,Hl={},pA=r=>Hl[r]??(Hl[r]=new Promise((e,t)=>{if(window.ZOO_ANAT?.[r])return e(window.ZOO_ANAT[r]);let n=document.createElement("script");n.src=`anatomia/${r}.js`,n.onload=()=>e(window.ZOO_ANAT[r]),n.onerror=()=>{delete Hl[r],n.remove(),t(new Error(r+" n\xE3o carregou"))},document.head.append(n)})),tv=(r,e,t,n)=>{let i=r/127,s=e/127,o=1-Math.abs(i)-Math.abs(s);if(o<0){let l=i;i=(1-Math.abs(s))*(l<0?-1:1),s=(1-Math.abs(l))*(s<0?-1:1)}let a=Math.hypot(i,s,o)||1;t[n]=i/a*127,t[n+1]=s/a*127,t[n+2]=o/a*127};async function mA(r){let e=await pA(r),t=await fetch("data:application/octet-stream;base64,"+e.d),n=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());e.d=null;let{nv:i,ni:s,planos:o}=e,a=new Uint16Array(i*3),l=new Int8Array(i*3),c=n.slice(i*8,i*9),u=n.slice(i*9,i*10),h=v=>v>>>1^-(v&1),f=[0,0,0],d=0,g=0;for(let v=0;v<i;v++){for(let x=0;x<3;x++)f[x]=f[x]+h(n[v+i*x*2]|n[v+i*(x*2+1)]<<8)&65535,a[v*3+x]=f[x];d=d+n[v+i*6]<<24>>24,g=g+n[v+i*7]<<24>>24,tv(d,g,l,v*3)}let _=new Ot;if(_.setAttribute("position",new Et(a,3,!0)),_.setAttribute("normal",new Et(l,3,!0)),_.setAttribute("ao",new Et(c,1,!0)),_.setAttribute("peca",new Et(u,1)),o===13){let v=new Int8Array(i*4),x=0,E=0;for(let w=0;w<i;w++)x=x+n[w+i*10]<<24>>24,E=E+n[w+i*11]<<24>>24,tv(x,E,v,w*4),v[w*4+3]=n[w+i*12]>>1;_.setAttribute("fibra",new Et(v,4,!0))}let p=new Uint32Array(s),m=i*o,y=0;for(let v=0;v<s;v++){let x=y-h(n[m+v]|n[m+v+s]<<8|n[m+v+s*2]<<16);p[v]=x,x>=y&&(y=x+1)}return _.setIndex(new Et(p,1)),_.boundingSphere=new Qn(new N(.5,.5,.5),.87),delete window.ZOO_ANAT[r],delete Hl[r],{g:_,m:e}}var gA=`float azar(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ruido(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(azar(i),azar(i+vec3(1,0,0)),f.x),mix(azar(i+vec3(0,1,0)),azar(i+vec3(1,1,0)),f.x),f.y),mix(mix(azar(i+vec3(0,0,1)),azar(i+vec3(1,0,1)),f.x),mix(azar(i+vec3(0,1,1)),azar(i+vec3(1,1,1)),f.x),f.y),f.z);}`,_A=`attribute float ao;attribute float peca;uniform vec3 uEsc,uMin;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
attribute vec4 fibra;varying vec4 vF;
#endif
void main(){vAo=ao;vId=int(peca+.5);vP=position*uEsc+uMin;
#ifdef FIBRA
vF=fibra;
#endif`,xA=`uniform sampler2D uTab,uMeio;uniform float uVer,uSel,uCorte,uSome,uPulmao;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
varying vec4 vF;
#endif
${gA}
float grao(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
vec4 ficha(){return texelFetch(uTab,ivec2(vId,0),0);}
void recorte(){float g=grao();if((vP.z/${oh.toFixed(1)}+.5)*.86+.14*g>uVer*1.01)discard;if(vP.x<uCorte)discard;
if(uSel>-.5&&abs(ficha().a*255.-uSel)>.5&&g<uSome)discard;}`,vA={ossos:`float m=ruido(vP*9.)*.6+ruido(vP*34.)*.4;vec3 osso=mix(vec3(.80,.71,.55),vec3(.93,.88,.77),smoothstep(.25,.75,m));diffuseColor.rgb=osso*mix(vec3(.50,.37,.24),vec3(1.),smoothstep(.12,.95,vAo));
float poro=ruido(vP*120.);diffuseColor.rgb*=.95+.05*poro;roughnessFactor=mix(.72,.5,m);`,orgaos:`float px=length(fwidth(vP)),fi=1.-smoothstep(.005,.016,px),m=ruido(vP*7.),v=ruido(vP*26.+3.),n=ruido(vP*64.);vec4 fc=ficha();vec3 c=fc.rgb*fc.rgb;altura=(v*.5+n*.12*fi)*.55;c*=mix(.74,1.18,m)*mix(.88,1.09,v)*mix(1.,mix(.92,1.06,n),fi);
if(uPulmao>-.5&&abs(fc.a*255.-uPulmao)<.5){vec3 g=vP*26.+ruido(vP*40.)*.35,ig=floor(g);float d1=9.,d2=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 o=vec3(x,y,z),q=o+vec3(azar(ig+o),azar(ig+o+7.),azar(ig+o+13.))-fract(g);float d=dot(q,q);if(d<d1){d2=d1;d1=d;}else d2=min(d2,d);}float borda=1.-smoothstep(.0,.14,sqrt(d2)-sqrt(d1));c*=mix(.9,1.08,azar(ig+floor(d1*3.)));c=mix(c,c*vec3(.70,.55,.58),borda*.42*(.35+.65*fi));c=mix(c,vec3(.42,.17,.17),smoothstep(.5,.85,ruido(vP*3.3+5.))*.3);}
float veia=1.-smoothstep(.0,.03,abs(ruido(vP*11.+7.)-.5));c=mix(c,c*vec3(.66,.36,.40),veia*.26);diffuseColor.rgb=c*mix(vec3(.36,.2,.19),vec3(1.),smoothstep(.1,1.,vAo));roughnessFactor=mix(.36,.54,v);`,musculos:`vec3 f=vF.xyz;float comp=length(f),tendao=smoothstep(.2,.9,vF.w);vec3 carne=mix(vec3(.25,.030,.027),vec3(.40,.082,.062),ruido(vP*5.));if(comp>.3){f/=comp;vec3 r=vP-texelFetch(uMeio,ivec2(vId,0),0).xyz,a=normalize(cross(f,abs(f.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.))),b=cross(f,a);vec3 q=vec3(dot(r,a),dot(r,b),dot(r,f)*.06);float px=length(fwidth(vP));
float grosso=ruido(q*30.+vec3(vId)),fino=ruido(q*92.+vec3(vId)*3.),kg=1.-smoothstep(.012,.035,px),kf=1.-smoothstep(.0035,.010,px);float h=mix(.5,grosso,kg)*.6+mix(.5,fino,kf)*.4;altura=h*(1.-.7*tendao)*.55;carne*=mix(.66,1.28,h);carne=mix(carne,vec3(.60,.33,.27),smoothstep(.60,.85,mix(.5,fino,kf))*.30);}
vec3 perola=mix(vec3(.74,.66,.54),vec3(.86,.80,.70),ruido(vP*18.));float fascia=smoothstep(.55,.8,ruido(vP*3.1+9.))*.16;diffuseColor.rgb=mix(carne,perola,max(tendao*.88,fascia))*mix(vec3(.30,.14,.12),vec3(1.),smoothstep(.1,.95,vAo));roughnessFactor=mix(.5,.4,tendao);`};function yA(r,e){let t={ossos:[Za,{roughness:.62}],orgaos:[Bi,{roughness:.46,clearcoat:.45,clearcoatRoughness:.3}],musculos:[Bi,{roughness:.5,clearcoat:.22,clearcoatRoughness:.42}]}[r],n=(o,a)=>{Object.assign(o.uniforms,e),o.vertexShader=o.vertexShader.replace("void main() {",_A),o.fragmentShader=o.fragmentShader.replace("void main() {",`${xA}
void main() {
recorte();
${a?"":"float altura=0.;"}`)},i=new t[0]({side:Fn,...t[1]}),s=new Va({depthPacking:Cd,side:Fn});return r==="musculos"&&(i.defines={...i.defines,FIBRA:""}),i.onBeforeCompile=o=>{n(o),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{${vA[r]}}`).replace("#include <normal_fragment_maps>",r!=="ossos"?`#include <normal_fragment_maps>
{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(dFdx(altura)*r1+dFdy(altura)*r2)*.012;normal=normalize(abs(det)*normal-gr);}`:"#include <normal_fragment_maps>").replace("#include <opaque_fragment>",`if(uSel>-.5&&abs(ficha().a*255.-uSel)<.5){float b=1.-abs(dot(normalize(normal),normalize(vViewPosition)));outgoingLight+=vec3(1.,.58,.05)*pow(b,3.)*.5;}
#include <opaque_fragment>`)},s.onBeforeCompile=o=>n(o,!0),i.customProgramCacheKey=()=>"anat-"+r,s.customProgramCacheKey=()=>"anat-s",{m:i,d:s}}var nv=(r,e,t,n)=>new hn({transparent:!0,depthWrite:!1,uniforms:{...e,cor:{value:new Ve(r)},forca:{value:0}},vertexShader:"attribute float peca;uniform vec3 uEsc,uMin;varying vec3 vN,vV,vP;flat varying int vId;void main(){vId=int(peca+.5);vP=position*uEsc+uMin;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 cor;uniform float forca,uVer,uSel;uniform sampler2D uTab;varying vec3 vN,vV,vP;flat varying int vId;void main(){if(uSel>-.5&&abs(texelFetch(uTab,ivec2(vId,0),0).a*255.-uSel)<.5)discard;float b=1.-abs(dot(normalize(vN),normalize(vV)));float a=(${t.toFixed(3)}+${n.toFixed(2)}*pow(b,2.6))*forca*smoothstep(0.,.12,uVer*1.12-(vP.z/${oh.toFixed(1)}+.5));gl_FragColor=vec4(mix(cor,cor*.62,pow(b,3.)),a);
#include <colorspace_fragment>
}`});function MA(r,e){let t=[],n=new Uint8Array(1024),i=new Float32Array(256*4),s=new Ve;e.forEach(([l,c,u,...h],f)=>{let[,d,g,_]=va[r]?.find(([m])=>m.test(l))??[0,l,l],p=t.findIndex(m=>m.id===d);p<0&&(p=t.length,t.push({id:d,nome:g,partes:[],caixa:new di})),t[p].partes.push(f),t[p].caixa.union(new di(new N(...h.slice(0,3)),new N(...h.slice(3)))),s.set(_??16777215),i.set(h.slice(0,3).map((m,y)=>(m+h[y+3])/2),f*4),n.set([s.getHex()>>16,s.getHex()>>8&255,s.getHex()&255,p],f*4)});let o=new es(n,256,1);o.needsUpdate=!0;let a=new es(i,256,1,hi,Si);return a.needsUpdate=!0,{grupos:t,t:o,t2:a,meios:i}}function iv({aoArea:r}){let e=Ie("#anatomia"),t=Ie(".palco",e),n=Ie("#anat-rotulo"),i=Ie("#anat-aviso"),s={esp:"gato",on:new Set(["ossos","musculos","orgaos"]),sel:null},o={},a=new zn,l=new rn(24,1,.1,60),c=new dt;a.add(c);let u,h=!1,f=!0,d=!1,g={x:0,v:0},_=Li(5,1),p=Li(7,1),m=new N,y=new N,v={solto:!0,y:0,z:1,vy:null};p.x=1;function x(){h=!0,a.environment=Xe.env,a.environmentIntensity=.62,u=new Vi(16773855,2.9),u.position.set(-3.4,6.4,5.2),a.add(u,u.target),eo(a,[0,0,0],2.1),Xe.leve||(u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=4,u.shadow.bias=-6e-4,u.shadow.normalBias=.012,Object.assign(u.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:16}),u.shadow.autoUpdate=!1);let J=new rt(new Wt(30,30),new er({color:4864546,opacity:.26}));J.rotation.x=-Math.PI/2,J.receiveShadow=!0,J.renderOrder=-1,a.add(J),a.userData.chao=J,M(s.esp)}async function E(J,ue){let B=o[J]??(o[J]={grupo:new dt,c:{},pedindo:{}});return B.c[ue]||B.pedindo[ue]?B.pedindo[ue]:B.pedindo[ue]=(async()=>{let{g:k,m:P}=await mA(`${J}-${ue}${Xe.leve&&ue!=="pele"?"-leve":""}`),me=B.esc??(B.esc=oh/P.lado),re=B.centro??(B.centro=[0,P.min[1],P.min[2]+P.lado/2]),F=ue==="pele",{grupos:he,t:Oe,t2:_e,meios:R}=MA(ue,P.pecas);for(let Y=0;Y<R.length;Y++)Y%4<3&&(R[Y]=(R[Y]-re[Y%4])*me);let T={uTab:{value:Oe},uMeio:{value:_e},uEsc:{value:new N().setScalar(P.lado*me)},uMin:{value:new N(...P.min.map((Y,ie)=>(Y-re[ie])*me))},uVer:{value:0},uSel:{value:-1},uCorte:{value:-9},uSome:{value:0},uPulmao:{value:ue==="orgaos"?he.findIndex(Y=>Y.id==="pulmoes"):-1}},X=Y=>(Y.position.copy(T.uMin.value),Y.scale.copy(T.uEsc.value),Y.frustumCulled=!1,B.grupo.add(Y),Y),q={u:T,grupos:he,m:P,geo:k,ver:!1};if(F){q.malha=X(new rt(k,nv(11112312,T,.045,.6))),q.malha.material.uniforms.forca.value=1,q.malha.renderOrder=6,q.malha.material.depthFunc=jr;let Y=X(new rt(k,new pi({colorWrite:!1,transparent:!0})));Y.renderOrder=5,q.prof=Y}else{let{m:Y,d:ie}=yA(ue,T);q.malha=X(new rt(k,Y)),q.malha.customDepthMaterial=ie,q.malha.castShadow=q.malha.receiveShadow=!Xe.leve,q.fantasma=X(new rt(k,nv(ue==="ossos"?12165758:12618364,T,.03,.34))),q.fantasma.visible=!1,q.fantasma.renderOrder=4,q.sondas=P.pecas.map(([,we,ve],Ce)=>{let Ye=new Ot;Ye.setAttribute("position",k.attributes.position),Ye.setIndex(k.index),Ye.setDrawRange(we,ve);let D=P.pecas[Ce].slice(3),ee=new N(...D.slice(0,3)),fe=new N(...D.slice(3)),xe=ze=>ze.sub(new N(...P.min)).divideScalar(P.lado);Ye.boundingBox=new di(xe(ee),xe(fe)),Ye.boundingSphere=Ye.boundingBox.getBoundingSphere(new Qn);let de=new rt(Ye,new pi({side:Fn}));return de.userData.grupo=he.findIndex(ze=>ze.partes.includes(Ce)),de})}q.malha.visible=!1;for(let Y of he)Y.meio=Y.caixa.getCenter(new N).sub(new N(...re)).multiplyScalar(me);B.grupo.parent||c.add(B.grupo),B.grupo.visible=!1,q.malha.visible=!0,await qi(a,l),q.malha.visible=!1,B.c[ue]=q,S()})()}let w=()=>s.on.has("musculos")&&s.on.size>1;function S(){let J=o[s.esp],ue=Ht.matches?0:1;for(let B in o)o[B].grupo.visible=B===s.esp;if(J){for(let[B,k]of Object.entries(J.c)){let P=s.on.size===1&&s.on.has("musculos"),me=B==="pele"||s.on.has(B)||B==="ossos"&&P;me!==k.ver&&(k.ver=me,me&&(k.malha.visible=!0),qt.to(k.u.uVer,{value:me?1:0,duration:(me?.95:.55)*ue,ease:"power2.inOut",overwrite:!0,onUpdate:b,onComplete:()=>{k.malha.visible=k.ver,k.fantasma&&(k.fantasma.visible=k.ver&&k.u.uSel.value>-.5),C()}})),B==="musculos"&&qt.to(k.u.uCorte,{value:w()?0:-1.2,duration:.9*ue,ease:"power2.inOut",overwrite:!0,onUpdate:b});let re=s.sel?k.grupos.findIndex(F=>F.id===s.sel):-1;if(k.fantasma){let F=k.u.uSel.value>-.5;k.alvoSel=re,s.sel&&(k.u.uSel.value=re<0?254:re,k.fantasma.visible=k.ver),qt.to(k.u.uSome,{value:s.sel?1.01:0,duration:.35*ue,ease:"power2.out",overwrite:!0,onUpdate:C,onComplete:()=>{s.sel||(k.u.uSel.value=-1,k.fantasma.visible=!1),C()}}),qt.to(k.fantasma.material.uniforms.forca,{value:s.sel?1:0,duration:.35*ue,overwrite:!0}),!F&&!s.sel&&(k.u.uSel.value=-1)}}C()}}let C=()=>{f=!0},b=C;function M(J){let ue=xa[J],B=s.on.size===xa[s.esp].camadas.length;s.esp=J,s.sel=null;for(let k of[...s.on])ue.camadas.includes(k)||s.on.delete(k);(!s.on.size||B)&&ue.camadas.forEach(k=>s.on.add(k)),g.v=0,v.z=1,v.y=0,pe(),S();for(let k in o)k!==J&&o[k].usado<performance.now()-6e4&&O(k);I()}async function I(){let J=s.esp,ue=["ossos","pele","orgaos","musculos"].filter(B=>B==="pele"||B==="ossos"||s.on.has(B));if((o[J]??(o[J]={grupo:new dt,c:{},pedindo:{}})).usado=performance.now(),ue.every(B=>o[J].c[B]))return pe();i.hidden=!1,i.textContent="Carregando o modelo\u2026";try{for(let B of ue){if(s.esp!==J)return;await E(J,B)}}catch(B){console.warn(B.message),o[J]&&(o[J].pedindo={}),s.esp===J&&(i.textContent="O modelo n\xE3o carregou. Escolha o animal de novo para tentar outra vez.");return}s.esp===J&&(i.hidden=!0,pe())}function O(J){let ue=o[J];c.remove(ue.grupo),Object.values(ue.c).forEach(B=>{B.geo.dispose(),B.malha.material.dispose(),B.malha.customDepthMaterial?.dispose(),B.fantasma?.material.dispose(),B.prof?.material.dispose(),B.u.uTab.value.dispose(),B.u.uMeio.value.dispose()}),delete o[J]}function z(J){let ue=xa[s.esp];J==="tudo"?ue.camadas.forEach(B=>s.on.add(B)):s.on.size===ue.camadas.length&&ue.camadas.length>1?s.on=new Set([J]):s.on.has(J)?s.on.size>1&&s.on.delete(J):s.on.add(J),s.sel&&![...s.on].some(B=>va[B].some(([,k])=>k===s.sel))&&(s.sel=null),pe(),S(),I()}function V(J){s.sel=s.sel===J?null:J,pe(),S()}let $=J=>{for(let ue of Object.values(o[s.esp]?.c??{})){let B=ue.grupos?.find(k=>k.id===J);if(B&&ue.ver)return B}return null},W=J=>{let ue=xa[s.esp].nomes?.[J];if(ue)return ue;for(let B in va){let k=va[B].find(P=>P[1]===J);if(k)return k[2]}return""},ne=Ie("#anat-camadas [value=ossos] span").textContent,Z=Ie("#anat-camadas [value=tudo] b").textContent,le=Ie(".sobre",e),L=innerWidth;addEventListener("resize",()=>{innerWidth!==L&&(L=innerWidth,le.style.minHeight="")});function pe(){s.sel?le.style.minHeight||(le.style.minHeight=le.offsetHeight+"px"):le.style.minHeight="";let J=xa[s.esp],ue=s.on.size===J.camadas.length,B=s.sel;e.dataset.especie=s.esp,Rt("#anat-especies button").forEach(q=>q.setAttribute("aria-pressed",q.value===s.esp)),Rt("#anat-camadas button").forEach(q=>{q.hidden=q.value!=="tudo"&&!J.camadas.includes(q.value),q.setAttribute("aria-pressed",q.value==="tudo"?ue:!ue&&s.on.has(q.value))});let k=["orgaos","musculos","ossos"].filter(q=>s.on.has(q)),P=o[s.esp]?.c,me=[];for(let q of k)for(let Y of pm[q].slice(0,9))(P?.[q]?P[q].grupos.some(ie=>ie.id===Y):!/rumen|abomaso/.test(Y)||s.esp==="boi")&&me.push(Y);let re=k.length>1?Math.ceil(9/k.length):9,F=k.flatMap(q=>me.filter(Y=>pm[q].includes(Y)).slice(0,re));B&&!F.includes(B)&&F.push(B);let he=F.join()+s.esp,Oe=Ie("#anat-partes");if(Oe.dataset.chave!==he){let q=Oe.contains(document.activeElement)&&document.activeElement.value;Oe.dataset.chave=he,Oe.innerHTML=F.map(Y=>`<button type="button" value="${Y}">${W(Y)}</button>`).join(""),q&&(Rt("button",Oe).find(Y=>Y.value===q)??Ie("button",Oe))?.focus({preventScroll:!0})}Rt("button",Oe).forEach(q=>q.setAttribute("aria-pressed",q.value===B));let[_e,R]=B?J.sobre?.[B]??ev[B]??["Faz parte do "+(va.musculos.some(q=>q[1]===B)?"sistema muscular":"esqueleto")+"."]:[J.fato];Ie("#anat-camadas [value=ossos] span").textContent=J.ossos??ne,Ie("#anat-camadas [value=tudo] b").textContent=J.nota?"Todas as camadas":Z,Ie("#anat-conjunto").textContent=J.camadas.length>2?"Esqueleto, m\xFAsculos e \xF3rg\xE3os juntos":"Esqueleto e \xF3rg\xE3os juntos",Ie("#anat-nome").textContent=B?W(B):J.nome,Ie("#anat-texto").textContent=_e;let T=Ie("#anat-area");T.hidden=!R,R&&(T.value=R,T.textContent="Ver os exames desta \xE1rea");let X=Ie("#anat-nota");X.textContent=B?"":J.nota??"",X.hidden=!X.textContent,C()}let Be=new Wo,et=new ae;function Q(J){let ue=o[s.esp];if(!ue)return null;let B=t.getBoundingClientRect();l.clearViewOffset(),l.updateMatrixWorld(),Be.setFromCamera(et.set((J.clientX-B.left)/B.width*2-1,1-(J.clientY-B.top)/B.height*2),l);let k=null;for(let P of Object.values(ue.c))if(!(!P.sondas||!P.ver))for(let me of P.sondas){me.matrixWorld.copy(P.malha.matrixWorld);for(let re of Be.intersectObject(me,!1))(!k||re.distance<k.d)&&(P.u.uCorte.value<-1||ue.grupo.worldToLocal(re.point.clone()).x>P.u.uCorte.value)&&(k={d:re.distance,id:P.grupos[me.userData.grupo].id})}return k?.id??null}Rl(t,{arrastar:(J,ue)=>{v.solto=!1,g.x+=J,g.v=0,v.y=vt(v.y+ue*.7,-.28,.85),d=!0},soltar:J=>{v.solto=!0,g.v=Ht.matches?0:J},clicar:J=>{let ue=Q(J);ue&&ue!==s.sel?V(ue):s.sel&&V(s.sel)}});let ce=J=>{v.z=vt(v.z*J,1,3.4),d=!0},Ee=0;t.addEventListener("touchstart",J=>{J.touches.length===2&&(Ee=Math.hypot(J.touches[0].clientX-J.touches[1].clientX,J.touches[0].clientY-J.touches[1].clientY))},{passive:!0}),t.addEventListener("touchmove",J=>{if(J.touches.length===2&&Ee){J.preventDefault();let ue=Math.hypot(J.touches[0].clientX-J.touches[1].clientX,J.touches[0].clientY-J.touches[1].clientY);ce(ue/Ee),Ee=ue}},{passive:!1}),t.addEventListener("wheel",J=>{J.ctrlKey&&(J.preventDefault(),ce(Math.exp(-J.deltaY*.01)))},{passive:!1});let oe=(J,ue)=>Ie(J).addEventListener("click",B=>{let k=B.target.closest("button");k&&ue(k.value)});oe("#anat-especies",M),oe("#anat-camadas",z),oe("#anat-partes",V),oe("#anat-area",r),oe("#anat-controles",J=>{J==="+"||J==="-"?ce(J==="+"?1.4:1/1.4):J==="0"?(v.z=1,v.y=0,v.volta=!0):(v.solto=!0,g.v=+J*(Ht.matches?0:2.6),Ht.matches&&(g.x+=+J*.8))}),pe();let Ae=new N,Ne=new Tt;return{estado:s,get pronto(){return h&&i.hidden},selecionar:V,camada:z,escolher:M,desenhar(J,ue,B){let k=e.getBoundingClientRect();if(!h){k.top<B*1.6&&k.bottom>0&&x();return}if(k.top>B*4||k.bottom<-B*3){for(let Y in o)o[Y].c.ossos&&!Object.keys(o[Y].pedindo).some(ie=>!o[Y].c[ie])&&(O(Y),h="guardado");return}if(h==="guardado"&&(h=!0,I()),!Al(k,ue,B))return;let P=t.getBoundingClientRect(),me=P.width/P.height,re=Ht.matches?0:1,F=o[s.esp];if(v.solto){if(g.x+=g.v*J,g.v*=Math.exp(-2.4*J),v.volta){let Y=Math.round(g.x/(Math.PI*2))*Math.PI*2;g.x=re?si(g.x,Y,6,J):Y,g.v=0,Math.abs(g.x-Y)<.002&&(v.volta=!1)}}else v.volta=!1;_.passo(v.y,J),p.passo(v.z,J);let he=d||!re?0:vt((P.top+P.height/2-B/2)/B,-1,1)*.5;c.rotation.y=Math.PI/2+.42+g.x+(v.prog=si(v.prog??0,he,5,J)),c.updateMatrixWorld(!0);let Oe=F?.c.ossos?F.alt??(F.alt=F.c.ossos.m.pecas.reduce((Y,ie)=>Math.max(Y,ie[7]),0)*F.esc-F.centro[1]*F.esc):2,_e=s.sel&&$(s.sel);y.set(0,Oe*.49,0),_e&&(Ae.copy(_e.meio),c.localToWorld(Ae),y.lerp(Ae,vt((p.x-1)*.8,0,1))),m.lerp(y,re?1-Math.exp(-7*J):1);let R=Math.tan(l.fov*Math.PI/360),T=Math.max(Oe*1.16/2/R,oh*1.06/2/(R*me))/p.x+.4,X=yt.x*.05*re*(v.solto?1:0),q=.1+_.x+yt.y*.025*re;if(l.position.set(m.x+Math.sin(X)*Math.cos(q)*T,Math.max(.06,m.y+Math.sin(q)*T),m.z+Math.cos(X)*Math.cos(q)*T),l.lookAt(m),l.aspect=me,l.near=.1,l.setViewOffset(P.width,P.height,k.left-P.left,k.top-P.top,k.width,k.height),u.castShadow&&(f||!Ne.equals(c.matrixWorld))&&(u.shadow.needsUpdate=!0,Ne.copy(c.matrixWorld),f=!1),Xe.R.clearDepth(),Xe.R.render(a,l),_e){Ae.copy(_e.meio),c.localToWorld(Ae).project(l);let Y=(Ae.x+1)/2*k.width+k.left-P.left,ie=(1-Ae.y)/2*k.height+k.top-P.top;n.textContent!==W(_e.id)&&(n.textContent=W(_e.id)),n.style.transform=`translate(${Math.round(vt(Y,10,P.width-150))}px,${Math.round(vt(ie,40,P.height-70))}px)`}n.classList.toggle("visivel",!!_e)}}}qt.registerPlugin(lt);var ya=document.documentElement,ah=Ie("#jornada"),bA=Rt("#pontos button"),Gl=null,oi=null,mm=r=>{Gl?Gl.scrollTo(r,{duration:1.6}):scrollTo({top:r,behavior:"auto"})};function ov(r){to()?mm(ah.offsetTop+am[r]/sm*(ah.offsetHeight-innerHeight)):Rt(".cap")[r].scrollIntoView()}function SA(){Rt("[data-cap]").forEach(r=>r.addEventListener("click",e=>{e.preventDefault(),ov(+r.dataset.cap)})),Rt('a[href^="#"]:not([data-cap])').forEach(r=>r.addEventListener("click",e=>{let t=Ie(r.getAttribute("href"));!t||!to()||(e.preventDefault(),mm(t.getBoundingClientRect().top+scrollY-(t.id==="topo"?0:60)),t.tabIndex=-1,t.focus({preventScroll:!0}))}))}function rv(){oi?.scrollTrigger?.kill(),oi?.kill();let r=Rt(".cap"),e=i=>[...i.querySelectorAll(".sobe")];qt.set(r,{clearProps:"all"}),r.forEach(i=>qt.set(e(i),{clearProps:"opacity,transform,clipPath"})),oi=qt.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:ah,start:"top top",end:"bottom bottom",scrub:Ht.matches?!0:.35}}),_x(oi,ms()&&innerHeight>520),oi.to({},{duration:.001},sm-.001),r.forEach((i,s)=>{let[o,a]=om[s],l=e(i),c=l.filter(h=>h.matches("h1, h2")),u=l.filter(h=>!h.matches("h1, h2"));o!==null&&(i.id!=="bichos"&&oi.fromTo(i,{autoAlpha:0},{autoAlpha:1,duration:.05},o),c.length&&oi.fromTo(c,{clipPath:"inset(0% -5% 100% -5%)",y:70},{clipPath:"inset(-12% -5% -25% -5%)",y:0,duration:.34,ease:"power3.out"},o),u.length&&oi.fromTo(u,{opacity:0,y:26},{opacity:1,y:0,duration:.24,stagger:.04,ease:"power3.out"},o+.12)),a!==null&&oi.to(l,{y:-46,opacity:0,duration:.24,stagger:.02,ease:"power2.in",overwrite:!1},a).to(i,{autoAlpha:0,duration:.05},a+.3)});let t=Ie(".retratos"),n=Rt(".retratos a");qt.set([t,n],{clearProps:"opacity,transform"}),oi.set("#bichos",{autoAlpha:1},8.15).fromTo(t,{opacity:0},{opacity:1,duration:.5},8.15),n.forEach((i,s)=>oi.fromTo(i,{opacity:0,y:Ht.matches?0:36},{opacity:1,y:0,duration:.5,ease:"power2.out"},8.27+[.24,.3,0,.12][s])),lt.refresh()}var sv=-1;function wA(){ge.pos=oi?oi.time():0;let r=am.length-1;for(;r>0&&ge.pos<(om[r][0]??0)-.15;)r--;r!==sv&&(sv=r,bA.forEach((n,i)=>i===r?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current")));let e=ah.getBoundingClientRect().bottom,t=e<innerHeight-30;ya.classList.toggle("fora",t),ya.classList.toggle("retratando",ge.bicho>.3),ya.classList.toggle("noite",ge.iris>.62&&!t)}Xe.leve=ms()||(navigator.hardwareConcurrency??8)<=4||(navigator.deviceMemory??8)<=4;function TA(r){let e=0,t={corte:1.5},n=[()=>{t.corte=1.25},()=>r.menos(),()=>{t.corte=1},()=>{t.corte=.8}];return t.medir=i=>{e=i>.024?e+1:Math.max(0,e-.5),e>45&&n.length&&(e=0,n.shift()(),ya.dataset.economia=4-n.length)},t}function EA(){let r=Xe.R=new Nc({canvas:Ie("#cena"),antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"});r.toneMapping=yd,r.toneMappingExposure=1.02,r.shadowMap.enabled=!0,r.shadowMap.type=gd,r.autoClear=!1;let e=new zo(r);return Xe.env=e.fromScene(tx(),.008).texture,e.dispose(),r.domElement.addEventListener("webglcontextrestored",()=>{try{if(Date.now()-(+sessionStorage.recarga||0)<6e4)return;sessionStorage.recarga=Date.now()}catch{return}location.reload()}),r}async function AA(){if(!to())return;try{await Promise.race([Promise.all(['700 60px "Instrument Sans Variable"','450 60px "Newsreader Variable"'].map(p=>document.fonts.load(p))),new Promise(p=>setTimeout(p,1500))])}catch{}let r=EA(),e=Zx({estado:Zn,aoArea:p=>lr(p)}),t=Jx(),n=Qx(),i=iv({aoArea:p=>rm(p)}),s=TA(e),o=r.domElement;r.setScissorTest(!0),Fr.trocar=e.trocar,rv();let a=ms();addEventListener("resize",()=>{ms()!==a&&(a=ms(),rv())}),Ht.matches||(Gl=new Q_({lerp:.1}),Gl.on("scroll",lt.update));let l=0,c=0,u=0,h=performance.now(),f=0,d=0,g=-1,_=!1;e.preparar().then(()=>{_=!0,h=performance.now()}),r.setAnimationLoop(p=>{let m=Math.min(.05,Math.max(0,(p-h)/1e3));if(h=p,Gl?.raf(p),wA(),!_)return;++f>90&&s.medir(m);let y=o.clientWidth,v=o.clientHeight,x=Math.min(devicePixelRatio||1,s.corte);(y!==l||v!==c||x!==u)&&(l=y,c=v,u=x,r.setPixelRatio(x),r.setSize(y,v,!1)),d=si(d,p-yt.quando<900?1:0,p-yt.quando<900?6:1.3,m),yt.x=si(yt.x,(yt.tx??0)*d,3.4,m),yt.y=si(yt.y,(yt.ty??0)*d,3.4,m),r.setViewport(0,0,l,c),r.setScissor(0,0,l,c),r.clear(),e.desenhar(m,l,c),t(m),i.desenhar(m,l,c);for(let E of n)E.desenhar(m,l,c);f===1&&(ya.classList.add("pronto"),e.entrar()),f===40&&sx().then(()=>{g=99}).catch(E=>console.warn(E.message)),g>0&&f%3===0&&(g=e.construir())})}Fr.irPara=ov;Fr.irSecao=r=>{to()?mm(r.getBoundingClientRect().top+scrollY-76):r.scrollIntoView()};px();SA();dm();setInterval(dm,5e3);AA().catch(r=>{console.warn("3D indispon\xEDvel neste navegador:",r.message),ya.classList.remove("com3d"),Fr.trocar=null,oi?.scrollTrigger?.kill(),Xe.R?.setAnimationLoop(null)});})();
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
