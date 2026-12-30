(()=>{var sv=Object.defineProperty;var ov=(r,t,e)=>t in r?sv(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var Wt=(r,t,e)=>ov(r,typeof t!="symbol"?t+"":t,e);var av=0,pm=1,lv=2;var w0=1,gd=2,dr=3,Jr=0,Rn=1,gi=2,Yr=0,Ao=1,mm=2,gm=3,_m=4,Za=5,mr=100,cv=101,hv=102,uv=103,fv=104,_d=200,$a=201,dv=202,xd=203,Vu=204,Hu=205,pv=206,mv=207,gv=208,_v=209,xv=210,vv=211,yv=212,Mv=213,Sv=214,Gu=0,Wu=1,Xu=2,Io=3,qu=4,Yu=5,Zu=6,$u=7,T0=0,bv=1,wv=2,Zr=0,Tv=1,Ev=2,Av=3,Cv=4,Rv=5,Pv=6,vd=7;var E0=300,Lo=301,Do=302,Ju=303,Ku=304,$c=306,Na=1e3,Ss=1001,ju=1002,li=1003,Iv=1004;var Gl=1005;var _i=1006,ou=1007;var Li=1008;var vr=1009,A0=1010,C0=1011,Oa=1012,yd=1013,bs=1014,Xi=1015,Tr=1016,Md=1017,Sd=1018,Uo=1020,R0=35902,P0=1021,I0=1022,Di=1023,L0=1024,D0=1025,Co=1026,No=1027,bd=1028,wd=1029,U0=1030,Td=1031;var Ed=1033,xc=33776,vc=33777,yc=33778,Mc=33779,Qu=35840,tf=35841,ef=35842,nf=35843,rf=36196,sf=37492,of=37496,af=37808,lf=37809,cf=37810,hf=37811,uf=37812,ff=37813,df=37814,pf=37815,mf=37816,gf=37817,_f=37818,xf=37819,vf=37820,yf=37821,Sc=36492,Mf=36494,Sf=36495,N0=36283,bf=36284,wf=36285,Tf=36286;var bc=2300,Ef=2301,au=2302,xm=2400,vm=2401,ym=2402;var Lv=3200,Dv=3201;var O0=0,Uv=1,Xr="",Mn="srgb",Go="srgb-linear",Jc="linear",we="srgb";var so=7680,F0=7681;var Kc=514;var wc=519,Nv=512,Ov=513,Fv=514,B0=515,Bv=516,zv=517,kv=518,Vv=519,Af=35044;var Mm="300 es",gr=2e3,Tc=2001,Kr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lu=Math.PI/180,Cf=180/Math.PI;function _r(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function gn(r,t,e){return Math.max(t,Math.min(e,r))}function Hv(r,t){return(r%t+t)%t}function cu(r,t,e){return(1-e)*r+e*t}function Wi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Te(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ot=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],_=i[0],m=i[3],g=i[6],v=i[1],y=i[4],x=i[7],E=i[2],b=i[5],w=i[8];return s[0]=o*_+a*v+l*E,s[3]=o*m+a*y+l*b,s[6]=o*g+a*x+l*w,s[1]=c*_+h*v+f*E,s[4]=c*m+h*y+f*b,s[7]=c*g+h*x+f*w,s[2]=d*_+u*v+p*E,s[5]=d*m+u*y+p*b,s[8]=d*g+u*x+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*s,u=c*s-o*l,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hu.makeScale(t,e)),this}rotate(t){return this.premultiply(hu.makeRotation(-t)),this}translate(t,e){return this.premultiply(hu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hu=new ie;function z0(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ec(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Gv(){let r=Ec("canvas");return r.style.display="block",r}var Sm={};function Pa(r){r in Sm||(Sm[r]=!0,console.warn(r))}function Wv(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Xv(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qv(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var me={enabled:!0,workingColorSpace:Go,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===we&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===we&&(r.r=Ro(r.r),r.g=Ro(r.g),r.b=Ro(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xr?Jc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function xr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ro(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var bm=[.64,.33,.3,.6,.15,.06],wm=[.2126,.7152,.0722],Tm=[.3127,.329],Em=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Am=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);me.define({[Go]:{primaries:bm,whitePoint:Tm,transfer:Jc,toXYZ:Em,fromXYZ:Am,luminanceCoefficients:wm,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:bm,whitePoint:Tm,transfer:we,toXYZ:Em,fromXYZ:Am,luminanceCoefficients:wm,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}});var oo,Rf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{oo===void 0&&(oo=Ec("canvas")),oo.width=t.width,oo.height=t.height;let n=oo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=oo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ec("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=xr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xr(e[n]/255)*255):e[n]=xr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yv=0,Ac=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(uu(i[o].image)):s.push(uu(i[o]))}else s=uu(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function uu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Rf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zv=0,Jn=class r extends Kr{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ss,i=Ss,s=_i,o=Li,a=Di,l=vr,c=r.DEFAULT_ANISOTROPY,h=Xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=_r(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==E0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Na:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case ju:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Na:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case ju:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=E0;Jn.DEFAULT_ANISOTROPY=1;var Ye=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(u+1)/2,E=(g+1)/2,b=(h+d)/4,w=(f+_)/4,C=(p+m)/4;return y>x&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=w/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=b/i,s=C/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=w/s,i=C/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pf=class extends Kr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_i,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Jn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ac(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Pf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Cc=class extends Jn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=li,this.minFilter=li,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var If=class extends Jn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=li,this.minFilter=li,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=s[o+0],u=s[o+1],p=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=_;return}if(f!==_||l!==d||c!==u||h!==p){let m=1-a,g=l*d+c*u+h*p+f*_,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let E=Math.sqrt(y),b=Math.atan2(E,g*v);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}let x=a*v;if(l=l*m+d*x,c=c*m+u*x,h=h*m+p*x,f=f*m+_*x,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[o],d=s[o+1],u=s[o+2],p=s[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(s/2),d=l(n/2),u=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(s+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(s-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-s*f,this.z=i+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fu.copy(this).projectOnVector(t),this.sub(fu)}reflect(t){return this.sub(fu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new N,Cm=new qi,yr=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(s,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wl.copy(n.boundingBox)),Wl.applyMatrix4(t.matrixWorld),this.union(Wl)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),Xl.subVectors(this.max,Ma),ao.subVectors(t.a,Ma),lo.subVectors(t.b,Ma),co.subVectors(t.c,Ma),zr.subVectors(lo,ao),kr.subVectors(co,lo),ps.subVectors(ao,co);let e=[0,-zr.z,zr.y,0,-kr.z,kr.y,0,-ps.z,ps.y,zr.z,0,-zr.x,kr.z,0,-kr.x,ps.z,0,-ps.x,-zr.y,zr.x,0,-kr.y,kr.x,0,-ps.y,ps.x,0];return!du(e,ao,lo,co,Xl)||(e=[1,0,0,0,1,0,0,0,1],!du(e,ao,lo,co,Xl))?!1:(ql.crossVectors(zr,kr),e=[ql.x,ql.y,ql.z],du(e,ao,lo,co,Xl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(lr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),lr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),lr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),lr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),lr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),lr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),lr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),lr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(lr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},lr=[new N,new N,new N,new N,new N,new N,new N,new N],Ri=new N,Wl=new yr,ao=new N,lo=new N,co=new N,zr=new N,kr=new N,ps=new N,Ma=new N,Xl=new N,ql=new N,ms=new N;function du(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){ms.fromArray(r,s);let a=i.x*Math.abs(ms.x)+i.y*Math.abs(ms.y)+i.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $v=new yr,Sa=new N,pu=new N,Ui=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$v.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Sa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(pu)),this.expandByPoint(Sa.copy(t.center).sub(pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},cr=new N,mu=new N,Yl=new N,Vr=new N,gu=new N,Zl=new N,_u=new N,Rc=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cr.copy(this.origin).addScaledVector(this.direction,e),cr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mu.copy(t).add(e).multiplyScalar(.5),Yl.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(mu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Yl),a=Vr.dot(this.direction),l=-Vr.dot(Yl),c=Vr.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=s*h,f>=0)if(d>=-p)if(d<=p){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(mu).addScaledVector(Yl,d),u}intersectSphere(t,e){cr.subVectors(t.center,this.origin);let n=cr.dot(this.direction),i=cr.dot(cr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,cr)!==null}intersectTriangle(t,e,n,i,s){gu.subVectors(e,t),Zl.subVectors(n,t),_u.crossVectors(gu,Zl);let o=this.direction.dot(_u),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vr.subVectors(this.origin,t);let l=a*this.direction.dot(Zl.crossVectors(Vr,Zl));if(l<0)return null;let c=a*this.direction.dot(gu.cross(Vr));if(c<0||l+c>o)return null;let h=-a*Vr.dot(_u);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class r{constructor(t,e,n,i,s,o,a,l,c,h,f,d,u,p,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,f,d,u,p,_,m)}set(t,e,n,i,s,o,a,l,c,h,f,d,u,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ho.setFromMatrixColumn(t,0).length(),s=1/ho.setFromMatrixColumn(t,1).length(),o=1/ho.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d+_*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jv,t,Kv)}lookAt(t,e,n){let i=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Hr.crossVectors(n,oi),Hr.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Hr.crossVectors(n,oi)),Hr.normalize(),$l.crossVectors(oi,Hr),i[0]=Hr.x,i[4]=$l.x,i[8]=oi.x,i[1]=Hr.y,i[5]=$l.y,i[9]=oi.y,i[2]=Hr.z,i[6]=$l.z,i[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],y=n[7],x=n[11],E=n[15],b=i[0],w=i[4],C=i[8],S=i[12],M=i[1],P=i[5],D=i[9],O=i[13],F=i[2],W=i[6],H=i[10],$=i[14],G=i[3],lt=i[7],L=i[11],ft=i[15];return s[0]=o*b+a*M+l*F+c*G,s[4]=o*w+a*P+l*W+c*lt,s[8]=o*C+a*D+l*H+c*L,s[12]=o*S+a*O+l*$+c*ft,s[1]=h*b+f*M+d*F+u*G,s[5]=h*w+f*P+d*W+u*lt,s[9]=h*C+f*D+d*H+u*L,s[13]=h*S+f*O+d*$+u*ft,s[2]=p*b+_*M+m*F+g*G,s[6]=p*w+_*P+m*W+g*lt,s[10]=p*C+_*D+m*H+g*L,s[14]=p*S+_*O+m*$+g*ft,s[3]=v*b+y*M+x*F+E*G,s[7]=v*w+y*P+x*W+E*lt,s[11]=v*C+y*D+x*H+E*L,s[15]=v*S+y*O+x*$+E*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],_=t[7],m=t[11],g=t[15];return p*(+s*l*f-i*c*f-s*a*d+n*c*d+i*a*u-n*l*u)+_*(+e*l*u-e*c*d+s*o*d-i*o*u+i*c*h-s*l*h)+m*(+e*c*f-e*a*u-s*o*f+n*o*u+s*a*h-n*c*h)+g*(-i*a*h-e*l*f+e*a*d+i*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=f*m*c-_*d*c+_*l*u-a*m*u-f*l*g+a*d*g,y=p*d*c-h*m*c-p*l*u+o*m*u+h*l*g-o*d*g,x=h*_*c-p*f*c+p*a*u-o*_*u-h*a*g+o*f*g,E=p*f*l-h*_*l-p*a*d+o*_*d+h*a*m-o*f*m,b=e*v+n*y+i*x+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=v*w,t[1]=(_*d*s-f*m*s-_*i*u+n*m*u+f*i*g-n*d*g)*w,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*g+n*l*g)*w,t[3]=(f*l*s-a*d*s-f*i*c+n*d*c+a*i*u-n*l*u)*w,t[4]=y*w,t[5]=(h*m*s-p*d*s+p*i*u-e*m*u-h*i*g+e*d*g)*w,t[6]=(p*l*s-o*m*s-p*i*c+e*m*c+o*i*g-e*l*g)*w,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*u+e*l*u)*w,t[8]=x*w,t[9]=(p*f*s-h*_*s-p*n*u+e*_*u+h*n*g-e*f*g)*w,t[10]=(o*_*s-p*a*s+p*n*c-e*_*c-o*n*g+e*a*g)*w,t[11]=(h*a*s-o*f*s-h*n*c+e*f*c+o*n*u-e*a*u)*w,t[12]=E*w,t[13]=(h*_*i-p*f*i+p*n*d-e*_*d-h*n*m+e*f*m)*w,t[14]=(p*a*i-o*_*i-p*n*l+e*_*l+o*n*m-e*a*m)*w,t[15]=(o*f*i-h*a*i+h*n*l-e*f*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,d=s*c,u=s*h,p=s*f,_=o*h,m=o*f,g=a*f,v=l*c,y=l*h,x=l*f,E=n.x,b=n.y,w=n.z;return i[0]=(1-(_+g))*E,i[1]=(u+x)*E,i[2]=(p-y)*E,i[3]=0,i[4]=(u-x)*b,i[5]=(1-(d+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+y)*w,i[9]=(m-v)*w,i[10]=(1-(d+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=ho.set(i[0],i[1],i[2]).length(),o=ho.set(i[4],i[5],i[6]).length(),a=ho.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Pi.copy(this);let c=1/s,h=1/o,f=1/a;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=f,Pi.elements[9]*=f,Pi.elements[10]*=f,e.setFromRotationMatrix(Pi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=gr){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),u,p;if(a===gr)u=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Tc)u=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=gr){let l=this.elements,c=1/(e-t),h=1/(n-i),f=1/(o-s),d=(e+t)*c,u=(n+i)*h,p,_;if(a===gr)p=(o+s)*f,_=-2*f;else if(a===Tc)p=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ho=new N,Pi=new Re,Jv=new N(0,0,0),Kv=new N(1,1,1),Hr=new N,$l=new N,oi=new N,Rm=new Re,Pm=new qi,Yi=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(gn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pm.setFromEuler(this),this.setFromQuaternion(Pm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jv=0,Im=new N,uo=new qi,hr=new Re,Jl=new N,ba=new N,Qv=new N,ty=new qi,Lm=new N(1,0,0),Dm=new N(0,1,0),Um=new N(0,0,1),Nm={type:"added"},ey={type:"removed"},fo={type:"childadded",child:null},xu={type:"childremoved",child:null},$e=class r extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new N,e=new Yi,n=new qi,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Re},normalMatrix:{value:new ie}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return uo.setFromAxisAngle(t,e),this.quaternion.multiply(uo),this}rotateOnWorldAxis(t,e){return uo.setFromAxisAngle(t,e),this.quaternion.premultiply(uo),this}rotateX(t){return this.rotateOnAxis(Lm,t)}rotateY(t){return this.rotateOnAxis(Dm,t)}rotateZ(t){return this.rotateOnAxis(Um,t)}translateOnAxis(t,e){return Im.copy(t).applyQuaternion(this.quaternion),this.position.add(Im.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lm,t)}translateY(t){return this.translateOnAxis(Dm,t)}translateZ(t){return this.translateOnAxis(Um,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jl.copy(t):Jl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(ba,Jl,this.up):hr.lookAt(Jl,ba,this.up),this.quaternion.setFromRotationMatrix(hr),i&&(hr.extractRotation(i.matrixWorld),uo.setFromRotationMatrix(hr),this.quaternion.premultiply(uo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nm),fo.child=t,this.dispatchEvent(fo),fo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ey),xu.child=t,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hr.multiply(t.parent.matrixWorld)),t.applyMatrix4(hr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nm),fo.child=t,this.dispatchEvent(fo),fo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,Qv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,ty,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};$e.DEFAULT_UP=new N(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ii=new N,ur=new N,vu=new N,fr=new N,po=new N,mo=new N,Om=new N,yu=new N,Mu=new N,Su=new N,bu=new Ye,wu=new Ye,Tu=new Ye,qr=class r{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ii.subVectors(t,e),i.cross(Ii);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ii.subVectors(i,e),ur.subVectors(n,e),vu.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(ur),l=Ii.dot(vu),c=ur.dot(ur),h=ur.dot(vu),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fr.x),l.addScaledVector(o,fr.y),l.addScaledVector(a,fr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return bu.setScalar(0),wu.setScalar(0),Tu.setScalar(0),bu.fromBufferAttribute(t,e),wu.fromBufferAttribute(t,n),Tu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(bu,s.x),o.addScaledVector(wu,s.y),o.addScaledVector(Tu,s.z),o}static isFrontFacing(t,e,n,i){return Ii.subVectors(n,e),ur.subVectors(t,e),Ii.cross(ur).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),Ii.cross(ur).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;po.subVectors(i,n),mo.subVectors(s,n),yu.subVectors(t,n);let l=po.dot(yu),c=mo.dot(yu);if(l<=0&&c<=0)return e.copy(n);Mu.subVectors(t,i);let h=po.dot(Mu),f=mo.dot(Mu);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(po,o);Su.subVectors(t,s);let u=po.dot(Su),p=mo.dot(Su);if(p>=0&&u<=p)return e.copy(s);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(mo,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return Om.subVectors(s,i),a=(f-h)/(f-h+(u-p)),e.copy(i).addScaledVector(Om,a);let g=1/(m+_+d);return o=_*g,a=d*g,e.copy(n).addScaledVector(po,o).addScaledVector(mo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},k0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function Eu(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=Hv(t,1),e=gn(e,0,1),n=gn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Eu(o,s,t+1/3),this.g=Eu(o,s,t),this.b=Eu(o,s,t-1/3)}return me.toWorkingColorSpace(this,i),this}setStyle(t,e=Mn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){let n=k0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xr(t.r),this.g=xr(t.g),this.b=xr(t.b),this}copyLinearToSRGB(t){return this.r=Ro(t.r),this.g=Ro(t.g),this.b=Ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return me.fromWorkingColorSpace(Cn.copy(this),t),Math.round(gn(Cn.r*255,0,255))*65536+Math.round(gn(Cn.g*255,0,255))*256+Math.round(gn(Cn.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(Cn.copy(this),e);let n=Cn.r,i=Cn.g,s=Cn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Mn){me.fromWorkingColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,i=Cn.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Gr),this.setHSL(Gr.h+t,Gr.s+e,Gr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gr),t.getHSL(Kl);let n=cu(Gr.h,Kl.h,e),i=cu(Gr.s,Kl.s,e),s=cu(Gr.l,Kl.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ot;Ot.NAMES=k0;var ny=0,Mr=class extends Kr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=_r(),this.name="",this.blending=Ao,this.side=Jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vu,this.blendDst=Hu,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ao&&(n.blending=this.blending),this.side!==Jr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vu&&(n.blendSrc=this.blendSrc),this.blendDst!==Hu&&(n.blendDst=this.blendDst),this.blendEquation!==mr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==so&&(n.stencilFail=this.stencilFail),this.stencilZFail!==so&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==so&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xi=class extends Mr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=T0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new N,jl=new ot,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jl.fromBufferAttribute(this,e),jl.applyMatrix3(t),this.setXY(e,jl.x,jl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Af&&(t.usage=this.usage),t}};var Pc=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ic=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},iy=0,mi=new Re,Au=new $e,go=new N,ai=new yr,wa=new yr,mn=new N,He=class r extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(z0(t)?Ic:Pc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ie().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return Au.lookAt(t),Au.updateMatrix(),this.applyMatrix4(Au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];wa.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(ai.min,wa.min),ai.expandByPoint(mn),mn.addVectors(ai.max,wa.max),ai.expandByPoint(mn)):(ai.expandByPoint(wa.min),ai.expandByPoint(wa.max))}ai.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)mn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(mn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mn.fromBufferAttribute(a,c),l&&(go.fromBufferAttribute(t,c),mn.add(go)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new N,l[C]=new N;let c=new N,h=new N,f=new N,d=new ot,u=new ot,p=new ot,_=new N,m=new N;function g(C,S,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(s,C),u.fromBufferAttribute(s,S),p.fromBufferAttribute(s,M),h.sub(c),f.sub(c),u.sub(d),p.sub(d);let P=1/(u.x*p.y-p.x*u.y);isFinite(P)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(P),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(P),a[C].add(_),a[S].add(_),a[M].add(_),l[C].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,S=v.length;C<S;++C){let M=v[C],P=M.start,D=M.count;for(let O=P,F=P+D;O<F;O+=3)g(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new N,x=new N,E=new N,b=new N;function w(C){E.fromBufferAttribute(i,C),b.copy(E);let S=a[C];y.copy(S),y.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(b,S);let P=x.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,S=v.length;C<S;++C){let M=v[C],P=M.start,D=M.count;for(let O=P,F=P+D;O<F;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[u++]}return new Ze(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fm=new Re,gs=new Rc,Ql=new Ui,Bm=new N,tc=new N,ec=new N,nc=new N,Cu=new N,ic=new N,zm=new N,rc=new N,se=class extends $e{constructor(t=new He,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){ic.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(Cu.fromBufferAttribute(f,t),o?ic.addScaledVector(Cu,h):ic.addScaledVector(Cu.sub(e),h))}e.add(ic)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(s),gs.copy(t.ray).recast(t.near),!(Ql.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Ql,Bm)===null||gs.origin.distanceToSquared(Bm)>(t.far-t.near)**2))&&(Fm.copy(s).invert(),gs.copy(t.ray).applyMatrix4(Fm),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=v,E=y;x<E;x+=3){let b=a.getX(x),w=a.getX(x+1),C=a.getX(x+2);i=sc(this,g,t,n,c,h,f,b,w,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=sc(this,o,t,n,c,h,f,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=v,E=y;x<E;x+=3){let b=x,w=x+1,C=x+2;i=sc(this,g,t,n,c,h,f,b,w,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let v=m,y=m+1,x=m+2;i=sc(this,o,t,n,c,h,f,v,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function ry(r,t,e,n,i,s,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Jr,a),l===null)return null;rc.copy(a),rc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(rc);return c<e.near||c>e.far?null:{distance:c,point:rc.clone(),object:r}}function sc(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,tc),r.getVertexPosition(l,ec),r.getVertexPosition(c,nc);let h=ry(r,t,e,n,tc,ec,nc,zm);if(h){let f=new N;qr.getBarycoord(zm,tc,ec,nc,f),i&&(h.uv=qr.getInterpolatedAttribute(i,a,l,c,f,new ot)),s&&(h.uv1=qr.getInterpolatedAttribute(s,a,l,c,f,new ot)),o&&(h.normal=qr.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new N,materialIndex:0};qr.getNormal(tc,ec,nc,d.normal),h.face=d,h.barycoord=f}return h}var ws=class r extends He{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function p(_,m,g,v,y,x,E,b,w,C,S){let M=x/w,P=E/C,D=x/2,O=E/2,F=b/2,W=w+1,H=C+1,$=0,G=0,lt=new N;for(let L=0;L<H;L++){let ft=L*P-O;for(let Ut=0;Ut<W;Ut++){let jt=Ut*M-D;lt[_]=jt*v,lt[m]=ft*y,lt[g]=F,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[g]=b>0?1:-1,h.push(lt.x,lt.y,lt.z),f.push(Ut/w),f.push(1-L/C),$+=1}}for(let L=0;L<C;L++)for(let ft=0;ft<w;ft++){let Ut=d+ft+W*L,jt=d+ft+W*(L+1),Z=d+(ft+1)+W*(L+1),ct=d+(ft+1)+W*L;l.push(Ut,jt,ct),l.push(jt,Z,ct),G+=6}a.addGroup(u,G,S),u+=G,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Oo(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function zn(r){let t={};for(let e=0;e<r.length;e++){let n=Oo(r[e]);for(let i in n)t[i]=n[i]}return t}function sy(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function V0(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var oy={clone:Oo,merge:zn},ay=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ly=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Mr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ay,this.fragmentShader=ly,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oo(t.uniforms),this.uniformsGroups=sy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Lc=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=gr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wr=new N,km=new ot,Vm=new ot,en=class extends Lc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cf*2*Math.atan(Math.tan(lu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wr.x,Wr.y).multiplyScalar(-t/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wr.x,Wr.y).multiplyScalar(-t/Wr.z)}getViewSize(t,e){return this.getViewBounds(t,km,Vm),e.subVectors(Vm,km)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lu*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_o=-90,xo=1,Lf=class extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(_o,xo,t,e);i.layers=this.layers,this.add(i);let s=new en(_o,xo,t,e);s.layers=this.layers,this.add(s);let o=new en(_o,xo,t,e);o.layers=this.layers,this.add(o);let a=new en(_o,xo,t,e);a.layers=this.layers,this.add(a);let l=new en(_o,xo,t,e);l.layers=this.layers,this.add(l);let c=new en(_o,xo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===gr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dc=class extends Jn{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Lo,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Df=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Dc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_i}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ws(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Yr});s.uniforms.tEquirect.value=e;let o=new se(i,s),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=_i),new Lf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Ru=new N,cy=new N,hy=new ie,pr=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ru.subVectors(n,e).cross(cy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ru),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hy.getNormalMatrix(t),i=this.coplanarPoint(Ru).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Ui,oc=new N,Ba=class{constructor(t=new pr,e=new pr,n=new pr,i=new pr,s=new pr,o=new pr){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gr){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],f=i[6],d=i[7],u=i[8],p=i[9],_=i[10],m=i[11],g=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,m-u,x-g).normalize(),n[1].setComponents(l+s,d+c,m+u,x+g).normalize(),n[2].setComponents(l+o,d+h,m+p,x+v).normalize(),n[3].setComponents(l-o,d-h,m-p,x-v).normalize(),n[4].setComponents(l-a,d-f,m-_,x-y).normalize(),e===gr)n[5].setComponents(l+a,d+f,m+_,x+y).normalize();else if(e===Tc)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(oc.x=i.normal.x>0?t.max.x:t.min.x,oc.y=i.normal.y>0?t.max.y:t.min.y,oc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(oc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function H0(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function uy(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=r.SHORT;else if(c instanceof Uint32Array)u=r.UNSIGNED_INT;else if(c instanceof Int32Array)u=r.INT;else if(c instanceof Int8Array)u=r.BYTE;else if(c instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(r.bindBuffer(c,a),f.length===0)r.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],_=f[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let _=f[u];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Je=class r extends He{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let v=g*d-o;for(let y=0;y<c;y++){let x=y*f-s;p.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let y=v+c*g,x=v+c*(g+1),E=v+1+c*(g+1),b=v+1+c*g;u.push(y,x,b),u.push(x,E,b)}this.setIndex(u),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},fy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dy=`#ifdef USE_ALPHAHASH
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
#endif`,py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,my=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_y=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xy=`#ifdef USE_AOMAP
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
#endif`,vy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yy=`#ifdef USE_BATCHING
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
#endif`,My=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,by=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ty=`#ifdef USE_IRIDESCENCE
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
#endif`,Ey=`#ifdef USE_BUMPMAP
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
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Iy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ny=`#define PI 3.141592653589793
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
} // validated`,Oy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fy=`vec3 transformedNormal = objectNormal;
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
#endif`,By=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ky=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zy=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ky=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qy=`#ifdef USE_GRADIENTMAP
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
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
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
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c1=`PhysicalMaterial material;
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
#endif`,h1=`struct PhysicalMaterial {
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
}`,u1=`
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
#endif`,f1=`#if defined( RE_IndirectDiffuse )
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M1=`#if defined( USE_POINTS_UV )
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
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,K1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tM=`#ifdef USE_SKINNING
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
#endif`,eM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sM=`#ifdef USE_TRANSMISSION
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
#endif`,oM=`#ifdef USE_TRANSMISSION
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
#endif`,aM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fM=`uniform sampler2D t2D;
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
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_M=`#include <common>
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
}`,xM=`#if DEPTH_PACKING == 3200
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
}`,vM=`#define DISTANCE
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
}`,yM=`#define DISTANCE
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`uniform float scale;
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
}`,wM=`uniform vec3 diffuse;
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
}`,TM=`#include <common>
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
}`,EM=`uniform vec3 diffuse;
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
}`,AM=`#define LAMBERT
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
}`,CM=`#define LAMBERT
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
}`,RM=`#define MATCAP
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
}`,PM=`#define MATCAP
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
}`,IM=`#define NORMAL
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
}`,LM=`#define NORMAL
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
}`,DM=`#define PHONG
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
}`,UM=`#define PHONG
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
}`,NM=`#define STANDARD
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
}`,OM=`#define STANDARD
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
}`,FM=`#define TOON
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
}`,BM=`#define TOON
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
}`,zM=`uniform float size;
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
}`,kM=`uniform vec3 diffuse;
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
}`,VM=`#include <common>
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
}`,HM=`uniform vec3 color;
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
}`,GM=`uniform float rotation;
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
}`,WM=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:fy,alphahash_pars_fragment:dy,alphamap_fragment:py,alphamap_pars_fragment:my,alphatest_fragment:gy,alphatest_pars_fragment:_y,aomap_fragment:xy,aomap_pars_fragment:vy,batching_pars_vertex:yy,batching_vertex:My,begin_vertex:Sy,beginnormal_vertex:by,bsdfs:wy,iridescence_fragment:Ty,bumpmap_pars_fragment:Ey,clipping_planes_fragment:Ay,clipping_planes_pars_fragment:Cy,clipping_planes_pars_vertex:Ry,clipping_planes_vertex:Py,color_fragment:Iy,color_pars_fragment:Ly,color_pars_vertex:Dy,color_vertex:Uy,common:Ny,cube_uv_reflection_fragment:Oy,defaultnormal_vertex:Fy,displacementmap_pars_vertex:By,displacementmap_vertex:zy,emissivemap_fragment:ky,emissivemap_pars_fragment:Vy,colorspace_fragment:Hy,colorspace_pars_fragment:Gy,envmap_fragment:Wy,envmap_common_pars_fragment:Xy,envmap_pars_fragment:qy,envmap_pars_vertex:Yy,envmap_physical_pars_fragment:r1,envmap_vertex:Zy,fog_vertex:$y,fog_pars_vertex:Jy,fog_fragment:Ky,fog_pars_fragment:jy,gradientmap_pars_fragment:Qy,lightmap_pars_fragment:t1,lights_lambert_fragment:e1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:s1,lights_toon_pars_fragment:o1,lights_phong_fragment:a1,lights_phong_pars_fragment:l1,lights_physical_fragment:c1,lights_physical_pars_fragment:h1,lights_fragment_begin:u1,lights_fragment_maps:f1,lights_fragment_end:d1,logdepthbuf_fragment:p1,logdepthbuf_pars_fragment:m1,logdepthbuf_pars_vertex:g1,logdepthbuf_vertex:_1,map_fragment:x1,map_pars_fragment:v1,map_particle_fragment:y1,map_particle_pars_fragment:M1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:b1,morphinstance_vertex:w1,morphcolor_vertex:T1,morphnormal_vertex:E1,morphtarget_pars_vertex:A1,morphtarget_vertex:C1,normal_fragment_begin:R1,normal_fragment_maps:P1,normal_pars_fragment:I1,normal_pars_vertex:L1,normal_vertex:D1,normalmap_pars_fragment:U1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:O1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:B1,opaque_fragment:z1,packing:k1,premultiplied_alpha_fragment:V1,project_vertex:H1,dithering_fragment:G1,dithering_pars_fragment:W1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:q1,shadowmap_pars_fragment:Y1,shadowmap_pars_vertex:Z1,shadowmap_vertex:$1,shadowmask_pars_fragment:J1,skinbase_vertex:K1,skinning_pars_vertex:j1,skinning_vertex:Q1,skinnormal_vertex:tM,specularmap_fragment:eM,specularmap_pars_fragment:nM,tonemapping_fragment:iM,tonemapping_pars_fragment:rM,transmission_fragment:sM,transmission_pars_fragment:oM,uv_pars_fragment:aM,uv_pars_vertex:lM,uv_vertex:cM,worldpos_vertex:hM,background_vert:uM,background_frag:fM,backgroundCube_vert:dM,backgroundCube_frag:pM,cube_vert:mM,cube_frag:gM,depth_vert:_M,depth_frag:xM,distanceRGBA_vert:vM,distanceRGBA_frag:yM,equirect_vert:MM,equirect_frag:SM,linedashed_vert:bM,linedashed_frag:wM,meshbasic_vert:TM,meshbasic_frag:EM,meshlambert_vert:AM,meshlambert_frag:CM,meshmatcap_vert:RM,meshmatcap_frag:PM,meshnormal_vert:IM,meshnormal_frag:LM,meshphong_vert:DM,meshphong_frag:UM,meshphysical_vert:NM,meshphysical_frag:OM,meshtoon_vert:FM,meshtoon_frag:BM,points_vert:zM,points_frag:kM,shadow_vert:VM,shadow_frag:HM,sprite_vert:GM,sprite_frag:WM},Rt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Gi={basic:{uniforms:zn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:zn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:zn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:zn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:zn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:zn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:zn([Rt.points,Rt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:zn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:zn([Rt.common,Rt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:zn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:zn([Rt.sprite,Rt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:zn([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:zn([Rt.lights,Rt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Gi.physical={uniforms:zn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var ac={r:0,b:0,g:0},xs=new Yi,XM=new Re;function qM(r,t,e,n,i,s,o){let a=new Ot(0),l=s===!0?0:1,c,h,f=null,d=0,u=null;function p(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function _(v){let y=!1,x=p(v);x===null?g(a,l):x&&x.isColor&&(g(x,1),y=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,y){let x=p(y);x&&(x.isCubeTexture||x.mapping===$c)?(h===void 0&&(h=new se(new ws(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Oo(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),xs.copy(y.backgroundRotation),xs.x*=-1,xs.y*=-1,xs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(XM.makeRotationFromEuler(xs)),h.material.toneMapped=me.getTransfer(x.colorSpace)!==we,(f!==x||d!==x.version||u!==r.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,u=r.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new se(new Je(2,2),new _n({name:"BackgroundMaterial",uniforms:Oo(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Jr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,u=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,y){v.getRGB(ac,V0(r)),n.buffers.color.setClear(ac.r,ac.g,ac.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:_,addToRenderList:m}}function YM(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(M,P,D,O,F){let W=!1,H=f(O,D,P);s!==H&&(s=H,c(s.object)),W=u(M,O,D,F),W&&p(M,O,D,F),F!==null&&t.update(F,r.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(M,P,D,O),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function f(M,P,D){let O=D.wireframe===!0,F=n[M.id];F===void 0&&(F={},n[M.id]=F);let W=F[P.id];W===void 0&&(W={},F[P.id]=W);let H=W[O];return H===void 0&&(H=d(l()),W[O]=H),H}function d(M){let P=[],D=[],O=[];for(let F=0;F<e;F++)P[F]=0,D[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:O,object:M,attributes:{},index:null}}function u(M,P,D,O){let F=s.attributes,W=P.attributes,H=0,$=D.getAttributes();for(let G in $)if($[G].location>=0){let L=F[G],ft=W[G];if(ft===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),L===void 0||L.attribute!==ft||ft&&L.data!==ft.data)return!0;H++}return s.attributesNum!==H||s.index!==O}function p(M,P,D,O){let F={},W=P.attributes,H=0,$=D.getAttributes();for(let G in $)if($[G].location>=0){let L=W[G];L===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(L=M.instanceColor));let ft={};ft.attribute=L,L&&L.data&&(ft.data=L.data),F[G]=ft,H++}s.attributes=F,s.attributesNum=H,s.index=O}function _(){let M=s.newAttributes;for(let P=0,D=M.length;P<D;P++)M[P]=0}function m(M){g(M,0)}function g(M,P){let D=s.newAttributes,O=s.enabledAttributes,F=s.attributeDivisors;D[M]=1,O[M]===0&&(r.enableVertexAttribArray(M),O[M]=1),F[M]!==P&&(r.vertexAttribDivisor(M,P),F[M]=P)}function v(){let M=s.newAttributes,P=s.enabledAttributes;for(let D=0,O=P.length;D<O;D++)P[D]!==M[D]&&(r.disableVertexAttribArray(D),P[D]=0)}function y(M,P,D,O,F,W,H){H===!0?r.vertexAttribIPointer(M,P,D,F,W):r.vertexAttribPointer(M,P,D,O,F,W)}function x(M,P,D,O){_();let F=O.attributes,W=D.getAttributes(),H=P.defaultAttributeValues;for(let $ in W){let G=W[$];if(G.location>=0){let lt=F[$];if(lt===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){let L=lt.normalized,ft=lt.itemSize,Ut=t.get(lt);if(Ut===void 0)continue;let jt=Ut.buffer,Z=Ut.type,ct=Ut.bytesPerElement,vt=Z===r.INT||Z===r.UNSIGNED_INT||lt.gpuType===yd;if(lt.isInterleavedBufferAttribute){let ht=lt.data,bt=ht.stride,Dt=lt.offset;if(ht.isInstancedInterleavedBuffer){for(let Nt=0;Nt<G.locationSize;Nt++)g(G.location+Nt,ht.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Nt=0;Nt<G.locationSize;Nt++)m(G.location+Nt);r.bindBuffer(r.ARRAY_BUFFER,jt);for(let Nt=0;Nt<G.locationSize;Nt++)y(G.location+Nt,ft/G.locationSize,Z,L,bt*ct,(Dt+ft/G.locationSize*Nt)*ct,vt)}else{if(lt.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht,lt.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht);r.bindBuffer(r.ARRAY_BUFFER,jt);for(let ht=0;ht<G.locationSize;ht++)y(G.location+ht,ft/G.locationSize,Z,L,ft*ct,ft/G.locationSize*ht*ct,vt)}}else if(H!==void 0){let L=H[$];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(G.location,L);break;case 3:r.vertexAttrib3fv(G.location,L);break;case 4:r.vertexAttrib4fv(G.location,L);break;default:r.vertexAttrib1fv(G.location,L)}}}}v()}function E(){C();for(let M in n){let P=n[M];for(let D in P){let O=P[D];for(let F in O)h(O[F].object),delete O[F];delete P[D]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let D in P){let O=P[D];for(let F in O)h(O[F].object),delete O[F];delete P[D]}delete n[M.id]}function w(M){for(let P in n){let D=n[P];if(D[M.id]===void 0)continue;let O=D[M.id];for(let F in O)h(O[F].object),delete O[F];delete D[M.id]}}function C(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function ZM(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(r.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_]*d[_];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $M(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Di&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===Tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==vr&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Xi&&!C)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:b}}function JM(r){let t=this,e=null,n=0,i=!1,s=!1,o=new pr,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=r.get(f);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,y=v*4,x=g.clippingState||null;l.value=x,x=h(p,d,y,u);for(let E=0;E!==y;++E)x[E]=e[E];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=u+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,x=u;y!==_;++y,x+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function KM(r){let t=new WeakMap;function e(o,a){return a===Ju?o.mapping=Lo:a===Ku&&(o.mapping=Do),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ju||a===Ku)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Df(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Fo=class extends Lc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},To=4,Hm=[.125,.215,.35,.446,.526,.582],Ms=20,Pu=new Fo,Gm=new Ot,Iu=null,Lu=0,Du=0,Uu=!1,ys=(1+Math.sqrt(5))/2,vo=1/ys,Wm=[new N(-ys,vo,0),new N(ys,vo,0),new N(-vo,0,ys),new N(vo,0,ys),new N(0,ys,-vo),new N(0,ys,vo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Bo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Iu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Iu,Lu,Du),this._renderer.xr.enabled=Uu,t.scissorTest=!1,lc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Lo||t.mapping===Do?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Iu=this._renderer.getRenderTarget(),Lu=this._renderer.getActiveCubeFace(),Du=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_i,minFilter:_i,generateMipmaps:!1,type:Tr,format:Di,colorSpace:Go,depthBuffer:!1},i=Xm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xm(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jM(s)),this._blurMaterial=QM(s,t,e)}return i}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Pu)}_sceneToCubeUV(t,e,n,i){let a=new en(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Gm),h.toneMapping=Zr,h.autoClear=!1;let u=new xi({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),p=new se(new ws,u),_=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,_=!0):(u.color.copy(Gm),_=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):v===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let y=this._cubeSize;lc(i,v*y,g>2?y:0,y,y),h.setRenderTarget(i),_&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Lo||t.mapping===Do;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;lc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Pu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wm[(i-s-1)%Wm.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new se(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Ms-1),_=s/p,m=isFinite(s)?1+Math.floor(h*_):Ms;m>Ms&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ms}`);let g=[],v=0;for(let w=0;w<Ms;++w){let C=w/_,S=Math.exp(-C*C/2);g.push(S),w===0?v+=S:w<m&&(v+=2*S)}for(let w=0;w<g.length;w++)g[w]=g[w]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let x=this._sizeLods[i],E=3*x*(i>y-To?i-y+To:0),b=4*(this._cubeSize-x);lc(e,E,b,3*x,2*x),l.setRenderTarget(e),l.render(f,Pu)}};function jM(r){let t=[],e=[],n=[],i=r,s=r-To+1+Hm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-To?l=Hm[o-r+To-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,_=3,m=2,g=1,v=new Float32Array(_*p*u),y=new Float32Array(m*p*u),x=new Float32Array(g*p*u);for(let b=0;b<u;b++){let w=b%3*2/3-1,C=b>2?0:-1,S=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];v.set(S,_*p*b),y.set(d,m*p*b);let M=[b,b,b,b,b,b];x.set(M,g*p*b)}let E=new He;E.setAttribute("position",new Ze(v,_)),E.setAttribute("uv",new Ze(y,m)),E.setAttribute("faceIndex",new Ze(x,g)),t.push(E),i>To&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xm(r,t,e){let n=new Kn(r,t,e);return n.texture.mapping=$c,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lc(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function QM(r,t,e){let n=new Float32Array(Ms),i=new N(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function qm(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function Ym(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yr,depthTest:!1,depthWrite:!1})}function Ad(){return`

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
	`}function tS(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ju||l===Ku,h=l===Lo||l===Do;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Bo(r)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Bo(r)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function eS(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Pa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nS(r,t,e,n){let i={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let _=d.morphAttributes[p];for(let m=0,g=_.length;m<g;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];let u=s.get(d);u&&(t.remove(u),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)t.update(d[p],r.ARRAY_BUFFER);let u=f.morphAttributes;for(let p in u){let _=u[p];for(let m=0,g=_.length;m<g;m++)t.update(_[m],r.ARRAY_BUFFER)}}function c(f){let d=[],u=f.index,p=f.attributes.position,_=0;if(u!==null){let v=u.array;_=u.version;for(let y=0,x=v.length;y<x;y+=3){let E=v[y+0],b=v[y+1],w=v[y+2];d.push(E,b,b,w,w,E)}}else if(p!==void 0){let v=p.array;_=p.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let E=y+0,b=y+1,w=y+2;d.push(E,b,b,w,w,E)}}else return;let m=new(z0(d)?Ic:Pc)(d,1);m.version=_;let g=s.get(f);g&&t.remove(g),s.set(f,m)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function iS(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){r.drawElements(n,u,s,d*o),e.update(u,n,1)}function c(d,u,p){p!==0&&(r.drawElementsInstanced(n,u,s,d*o,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,p);let m=0;for(let g=0;g<p;g++)m+=u[g];e.update(m,n,1)}function f(d,u,p,_){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)c(d[g]/o,u[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,s,d,0,_,0,p);let g=0;for(let v=0;v<p;v++)g+=u[v]*_[v];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function rS(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function sS(r,t,e){let n=new WeakMap,i=new Ye;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;u===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*E*4*f),w=new Cc(b,x,E,f);w.type=Xi,w.needsUpdate=!0;let C=y*4;for(let M=0;M<f;M++){let P=m[M],D=g[M],O=v[M],F=x*E*4*M;for(let W=0;W<P.count;W++){let H=W*C;u===!0&&(i.fromBufferAttribute(P,W),b[F+H+0]=i.x,b[F+H+1]=i.y,b[F+H+2]=i.z,b[F+H+3]=0),p===!0&&(i.fromBufferAttribute(D,W),b[F+H+4]=i.x,b[F+H+5]=i.y,b[F+H+6]=i.z,b[F+H+7]=0),_===!0&&(i.fromBufferAttribute(O,W),b[F+H+8]=i.x,b[F+H+9]=i.y,b[F+H+10]=i.z,b[F+H+11]=O.itemSize===4?i.w:1)}}d={count:f,texture:w,size:new ot(x,E)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function oS(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var zo=class extends Jn{constructor(t,e,n,i,s,o,a,l,c,h=Co){if(h!==Co&&h!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Co&&(n=bs),n===void 0&&h===No&&(n=Uo),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:li,this.minFilter=l!==void 0?l:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},G0=new Jn,Zm=new zo(1,1),W0=new Cc,X0=new If,q0=new Dc,$m=[],Jm=[],Km=new Float32Array(16),jm=new Float32Array(9),Qm=new Float32Array(4);function Wo(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=$m[i];if(s===void 0&&(s=new Float32Array(i),$m[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function hn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function un(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function jc(r,t){let e=Jm[t];e===void 0&&(e=new Int32Array(t),Jm[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function aS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function lS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;r.uniform2fv(this.addr,t),un(e,t)}}function cS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;r.uniform3fv(this.addr,t),un(e,t)}}function hS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;r.uniform4fv(this.addr,t),un(e,t)}}function uS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Qm.set(n),r.uniformMatrix2fv(this.addr,!1,Qm),un(e,n)}}function fS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;jm.set(n),r.uniformMatrix3fv(this.addr,!1,jm),un(e,n)}}function dS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,n))return;Km.set(n),r.uniformMatrix4fv(this.addr,!1,Km),un(e,n)}}function pS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function mS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;r.uniform2iv(this.addr,t),un(e,t)}}function gS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;r.uniform3iv(this.addr,t),un(e,t)}}function _S(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;r.uniform4iv(this.addr,t),un(e,t)}}function xS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function vS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;r.uniform2uiv(this.addr,t),un(e,t)}}function yS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;r.uniform3uiv(this.addr,t),un(e,t)}}function MS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;r.uniform4uiv(this.addr,t),un(e,t)}}function SS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Zm.compareFunction=B0,s=Zm):s=G0,e.setTexture2D(t||s,i)}function bS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||X0,i)}function wS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||q0,i)}function TS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||W0,i)}function ES(r){switch(r){case 5126:return aS;case 35664:return lS;case 35665:return cS;case 35666:return hS;case 35674:return uS;case 35675:return fS;case 35676:return dS;case 5124:case 35670:return pS;case 35667:case 35671:return mS;case 35668:case 35672:return gS;case 35669:case 35673:return _S;case 5125:return xS;case 36294:return vS;case 36295:return yS;case 36296:return MS;case 35678:case 36198:case 36298:case 36306:case 35682:return SS;case 35679:case 36299:case 36307:return bS;case 35680:case 36300:case 36308:case 36293:return wS;case 36289:case 36303:case 36311:case 36292:return TS}}function AS(r,t){r.uniform1fv(this.addr,t)}function CS(r,t){let e=Wo(t,this.size,2);r.uniform2fv(this.addr,e)}function RS(r,t){let e=Wo(t,this.size,3);r.uniform3fv(this.addr,e)}function PS(r,t){let e=Wo(t,this.size,4);r.uniform4fv(this.addr,e)}function IS(r,t){let e=Wo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function LS(r,t){let e=Wo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function DS(r,t){let e=Wo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function US(r,t){r.uniform1iv(this.addr,t)}function NS(r,t){r.uniform2iv(this.addr,t)}function OS(r,t){r.uniform3iv(this.addr,t)}function FS(r,t){r.uniform4iv(this.addr,t)}function BS(r,t){r.uniform1uiv(this.addr,t)}function zS(r,t){r.uniform2uiv(this.addr,t)}function kS(r,t){r.uniform3uiv(this.addr,t)}function VS(r,t){r.uniform4uiv(this.addr,t)}function HS(r,t,e){let n=this.cache,i=t.length,s=jc(e,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||G0,s[o])}function GS(r,t,e){let n=this.cache,i=t.length,s=jc(e,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||X0,s[o])}function WS(r,t,e){let n=this.cache,i=t.length,s=jc(e,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||q0,s[o])}function XS(r,t,e){let n=this.cache,i=t.length,s=jc(e,i);hn(n,s)||(r.uniform1iv(this.addr,s),un(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||W0,s[o])}function qS(r){switch(r){case 5126:return AS;case 35664:return CS;case 35665:return RS;case 35666:return PS;case 35674:return IS;case 35675:return LS;case 35676:return DS;case 5124:case 35670:return US;case 35667:case 35671:return NS;case 35668:case 35672:return OS;case 35669:case 35673:return FS;case 5125:return BS;case 36294:return zS;case 36295:return kS;case 36296:return VS;case 35678:case 36198:case 36298:case 36306:case 35682:return HS;case 35679:case 36299:case 36307:return GS;case 35680:case 36300:case 36308:case 36293:return WS;case 36289:case 36303:case 36311:case 36292:return XS}}var Uf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ES(e.type)}},Nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qS(e.type)}},Of=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function t0(r,t){r.seq.push(t),r.map[t.id]=t}function YS(r,t,e){let n=r.name,i=n.length;for(Nu.lastIndex=0;;){let s=Nu.exec(n),o=Nu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){t0(e,c===void 0?new Uf(a,r,t):new Nf(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Of(a),t0(e,f)),e=f}}}var Po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);YS(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function e0(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var ZS=37297,$S=0;function JS(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var n0=new ie;function KS(r){me._getMatrix(n0,me.workingColorSpace,r);let t=`mat3( ${n0.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(r)){case Jc:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function i0(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+JS(r.getShaderSource(t),o)}else return i}function jS(r,t){let e=KS(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function QS(r,t){let e;switch(t){case Tv:e="Linear";break;case Ev:e="Reinhard";break;case Av:e="Cineon";break;case Cv:e="ACESFilmic";break;case Pv:e="AgX";break;case vd:e="Neutral";break;case Rv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cc=new N;function tb(){me.getLuminanceCoefficients(cc);let r=cc.x.toFixed(4),t=cc.y.toFixed(4),e=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eb(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function nb(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ib(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ia(r){return r!==""}function r0(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function s0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ff(r){return r.replace(rb,ob)}var sb=new Map;function ob(r,t){let e=re[t];if(e===void 0){let n=sb.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ff(e)}var ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(r){return r.replace(ab,lb)}function lb(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function a0(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function cb(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===w0?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===gd?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===dr&&(t="SHADOWMAP_TYPE_VSM"),t}function hb(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Lo:case Do:t="ENVMAP_TYPE_CUBE";break;case $c:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ub(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Do&&(t="ENVMAP_MODE_REFRACTION"),t}function fb(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case T0:t="ENVMAP_BLENDING_MULTIPLY";break;case bv:t="ENVMAP_BLENDING_MIX";break;case wv:t="ENVMAP_BLENDING_ADD";break}return t}function db(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function pb(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=cb(e),c=hb(e),h=ub(e),f=fb(e),d=db(e),u=eb(e),p=nb(s),_=i.createProgram(),m,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),g.length>0&&(g+=`
`)):(m=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),g=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zr?"#define TONE_MAPPING":"",e.toneMapping!==Zr?re.tonemapping_pars_fragment:"",e.toneMapping!==Zr?QS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,jS("linearToOutputTexel",e.outputColorSpace),tb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Ff(o),o=r0(o,e),o=s0(o,e),a=Ff(a),a=r0(a,e),a=s0(a,e),o=o0(o),a=o0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+m+o,x=v+g+a,E=e0(i,i.VERTEX_SHADER,y),b=e0(i,i.FRAGMENT_SHADER,x);i.attachShader(_,E),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(P){if(r.debug.checkShaderErrors){let D=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(E).trim(),F=i.getShaderInfoLog(b).trim(),W=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,E,b);else{let $=i0(i,E,"vertex"),G=i0(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+$+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||F==="")&&(H=!1);H&&(P.diagnostics={runnable:W,programLog:D,vertexShader:{log:O,prefix:m},fragmentShader:{log:F,prefix:g}})}i.deleteShader(E),i.deleteShader(b),C=new Po(i,_),S=ib(i,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,ZS)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$S++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=b,this}var mb=0,Bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zf(t),e.set(t,n)),n}},zf=class{constructor(t){this.id=mb++,this.code=t,this.usedTimes=0}};function gb(r,t,e,n,i,s,o){let a=new Fa,l=new Bf,c=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,D,O){let F=D.fog,W=O.geometry,H=S.isMeshStandardMaterial?D.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||H),G=$&&$.mapping===$c?$.image.height:null,lt=p[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let L=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ft=L!==void 0?L.length:0,Ut=0;W.morphAttributes.position!==void 0&&(Ut=1),W.morphAttributes.normal!==void 0&&(Ut=2),W.morphAttributes.color!==void 0&&(Ut=3);let jt,Z,ct,vt;if(lt){let It=Gi[lt];jt=It.vertexShader,Z=It.fragmentShader}else jt=S.vertexShader,Z=S.fragmentShader,l.update(S),ct=l.getVertexShaderID(S),vt=l.getFragmentShaderID(S);let ht=r.getRenderTarget(),bt=r.state.buffers.depth.getReversed(),Dt=O.isInstancedMesh===!0,Nt=O.isBatchedMesh===!0,qt=!!S.map,st=!!S.matcap,rt=!!$,I=!!S.aoMap,At=!!S.lightMap,at=!!S.bumpMap,B=!!S.normalMap,dt=!!S.displacementMap,kt=!!S.emissiveMap,wt=!!S.metalnessMap,R=!!S.roughnessMap,T=S.anisotropy>0,X=S.clearcoat>0,Q=S.dispersion>0,nt=S.iridescence>0,j=S.sheen>0,k=S.transmission>0,K=T&&!!S.anisotropyMap,et=X&&!!S.clearcoatMap,yt=X&&!!S.clearcoatNormalMap,it=X&&!!S.clearcoatRoughnessMap,ut=nt&&!!S.iridescenceMap,Tt=nt&&!!S.iridescenceThicknessMap,Pt=j&&!!S.sheenColorMap,Ct=j&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Ht=!!S.specularColorMap,le=!!S.specularIntensityMap,U=k&&!!S.transmissionMap,_t=k&&!!S.thicknessMap,J=!!S.gradientMap,tt=!!S.alphaMap,xt=S.alphaTest>0,Mt=!!S.alphaHash,$t=!!S.extensions,_e=Zr;S.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(_e=r.toneMapping);let qe={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:jt,fragmentShader:Z,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:vt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Nt,batchingColor:Nt&&O._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&O.instanceColor!==null,instancingMorph:Dt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?r.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Go,alphaToCoverage:!!S.alphaToCoverage,map:qt,matcap:st,envMap:rt,envMapMode:rt&&$.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:At,bumpMap:at,normalMap:B,displacementMap:d&&dt,emissiveMap:kt,normalMapObjectSpace:B&&S.normalMapType===Uv,normalMapTangentSpace:B&&S.normalMapType===O0,metalnessMap:wt,roughnessMap:R,anisotropy:T,anisotropyMap:K,clearcoat:X,clearcoatMap:et,clearcoatNormalMap:yt,clearcoatRoughnessMap:it,dispersion:Q,iridescence:nt,iridescenceMap:ut,iridescenceThicknessMap:Tt,sheen:j,sheenColorMap:Pt,sheenRoughnessMap:Ct,specularMap:Yt,specularColorMap:Ht,specularIntensityMap:le,transmission:k,transmissionMap:U,thicknessMap:_t,gradientMap:J,opaque:S.transparent===!1&&S.blending===Ao&&S.alphaToCoverage===!1,alphaMap:tt,alphaTest:xt,alphaHash:Mt,combine:S.combine,mapUv:qt&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:At&&_(S.lightMap.channel),bumpMapUv:at&&_(S.bumpMap.channel),normalMapUv:B&&_(S.normalMap.channel),displacementMapUv:dt&&_(S.displacementMap.channel),emissiveMapUv:kt&&_(S.emissiveMap.channel),metalnessMapUv:wt&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:K&&_(S.anisotropyMap.channel),clearcoatMapUv:et&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:yt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(S.sheenRoughnessMap.channel),specularMapUv:Yt&&_(S.specularMap.channel),specularColorMapUv:Ht&&_(S.specularColorMap.channel),specularIntensityMapUv:le&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:_t&&_(S.thicknessMap.channel),alphaMapUv:tt&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(B||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(qt||tt),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:bt,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:_e,decodeVideoTexture:qt&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===we,decodeVideoTextureEmissive:kt&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===we,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gi,flipSided:S.side===Rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function g(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=p[S.type],P;if(M){let D=Gi[M];P=oy.clone(D.uniforms)}else P=S.uniforms;return P}function E(S,M){let P;for(let D=0,O=h.length;D<O;D++){let F=h[D];if(F.cacheKey===M){P=F,++P.usedTimes;break}}return P===void 0&&(P=new pb(r,M,S,s),h.push(P)),P}function b(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:x,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:C}}function _b(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function xb(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function l0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function c0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,u,p,_,m){let g=r[t];return g===void 0?(g={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:_,group:m},r[t]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=u,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=_,g.group=m),t++,g}function a(f,d,u,p,_,m){let g=o(f,d,u,p,_,m);u.transmission>0?n.push(g):u.transparent===!0?i.push(g):e.push(g)}function l(f,d,u,p,_,m){let g=o(f,d,u,p,_,m);u.transmission>0?n.unshift(g):u.transparent===!0?i.unshift(g):e.unshift(g)}function c(f,d){e.length>1&&e.sort(f||xb),n.length>1&&n.sort(d||l0),i.length>1&&i.sort(d||l0)}function h(){for(let f=t,d=r.length;f<d;f++){let u=r[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function vb(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new c0,r.set(n,[o])):i>=s.length?(o=new c0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function yb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Ot};break;case"SpotLight":e={position:new N,direction:new N,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function Mb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Sb=0;function bb(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function wb(r){let t=new yb,e=Mb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,s=new Re,o=new Re;function a(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,p=0,_=0,m=0,g=0,v=0,y=0,x=0,E=0,b=0,w=0;c.sort(bb);for(let S=0,M=c.length;S<M;S++){let P=c[S],D=P.color,O=P.intensity,F=P.distance,W=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*O,f+=D.g*O,d+=D.b*O;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],O);w++}else if(P.isDirectionalLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[u]=G,n.directionalShadowMap[u]=W,n.directionalShadowMatrix[u]=P.shadow.matrix,v++}n.directional[u]=H,u++}else if(P.isSpotLight){let H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(D).multiplyScalar(O),H.distance=F,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[_]=H;let $=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,$.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[_]=$.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=W,x++}_++}else if(P.isRectAreaLight){let H=t.get(P);H.color.copy(D).multiplyScalar(O),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=H,m++}else if(P.isPointLight){let H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let $=P.shadow,G=e.get(P);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=P.shadow.matrix,y++}n.point[p]=H,p++}else if(P.isHemisphereLight){let H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(O),H.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[g]=H,g++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==u||C.pointLength!==p||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==g||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==w)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,C.directionalLength=u,C.pointLength=p,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=g,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=w,n.version=Sb++)}function l(c,h){let f=0,d=0,u=0,p=0,_=0,m=h.matrixWorldInverse;for(let g=0,v=c.length;g<v;g++){let y=c[g];if(y.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function h0(r){let t=new wb(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Tb(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new h0(r),t.set(i,[a])):s>=o.length?(a=new h0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var kf=class extends Mr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vf=class extends Mr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ab=`uniform sampler2D shadow_pass;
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
}`;function Cb(r,t,e){let n=new Ba,i=new ot,s=new ot,o=new Ye,a=new kf({depthPacking:Dv}),l=new Vf,c={},h=e.maxTextureSize,f={[Jr]:Rn,[Rn]:Jr,[gi]:gi},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Eb,fragmentShader:Ab}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=w0;let g=this.type;this.render=function(b,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Yr),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=g!==dr&&this.type===dr,F=g===dr&&this.type!==dr;for(let W=0,H=b.length;W<H;W++){let $=b[W],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let lt=G.getFrameExtents();if(i.multiply(lt),s.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/lt.x),i.x=s.x*lt.x,G.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/lt.y),i.y=s.y*lt.y,G.mapSize.y=s.y)),G.map===null||O===!0||F===!0){let ft=this.type!==dr?{minFilter:li,magFilter:li}:{};G.map!==null&&G.map.dispose(),G.map=new Kn(i.x,i.y,ft),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();let L=G.getViewportCount();for(let ft=0;ft<L;ft++){let Ut=G.getViewport(ft);o.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),D.viewport(o),G.updateMatrices($,ft),n=G.getFrustum(),x(w,C,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===dr&&v(G,C),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(S,M,P)};function v(b,w){let C=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Kn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(w,null,C,d,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(w,null,C,u,_,null)}function y(b,w,C,S){let M=null,P=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=M.uuid,O=w.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let W=F[O];W===void 0&&(W=M.clone(),F[O]=W,w.addEventListener("dispose",E)),M=W}if(M.visible=w.visible,M.wireframe=w.wireframe,S===dr?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=r.properties.get(M);D.light=C}return M}function x(b,w,C,S,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===dr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let O=t.update(b),F=b.material;if(Array.isArray(F)){let W=O.groups;for(let H=0,$=W.length;H<$;H++){let G=W[H],lt=F[G.materialIndex];if(lt&&lt.visible){let L=y(b,lt,S,M);b.onBeforeShadow(r,b,w,C,O,L,G),r.renderBufferDirect(C,null,O,L,b,G),b.onAfterShadow(r,b,w,C,O,L,G)}}}else if(F.visible){let W=y(b,F,S,M);b.onBeforeShadow(r,b,w,C,O,W,null),r.renderBufferDirect(C,null,O,W,b,null),b.onAfterShadow(r,b,w,C,O,W,null)}}let D=b.children;for(let O=0,F=D.length;O<F;O++)x(D[O],w,C,S,M)}function E(b){b.target.removeEventListener("dispose",E);for(let C in c){let S=c[C],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Rb={[Gu]:Wu,[Xu]:Zu,[qu]:$u,[Io]:Yu,[Wu]:Gu,[Zu]:Xu,[$u]:qu,[Yu]:Io};function Pb(r,t){function e(){let U=!1,_t=new Ye,J=null,tt=new Ye(0,0,0,0);return{setMask:function(xt){J!==xt&&!U&&(r.colorMask(xt,xt,xt,xt),J=xt)},setLocked:function(xt){U=xt},setClear:function(xt,Mt,$t,_e,qe){qe===!0&&(xt*=_e,Mt*=_e,$t*=_e),_t.set(xt,Mt,$t,_e),tt.equals(_t)===!1&&(r.clearColor(xt,Mt,$t,_e),tt.copy(_t))},reset:function(){U=!1,J=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,_t=!1,J=null,tt=null,xt=null;return{setReversed:function(Mt){if(_t!==Mt){let $t=t.get("EXT_clip_control");_t?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let _e=xt;xt=null,this.setClear(_e)}_t=Mt},getReversed:function(){return _t},setTest:function(Mt){Mt?ht(r.DEPTH_TEST):bt(r.DEPTH_TEST)},setMask:function(Mt){J!==Mt&&!U&&(r.depthMask(Mt),J=Mt)},setFunc:function(Mt){if(_t&&(Mt=Rb[Mt]),tt!==Mt){switch(Mt){case Gu:r.depthFunc(r.NEVER);break;case Wu:r.depthFunc(r.ALWAYS);break;case Xu:r.depthFunc(r.LESS);break;case Io:r.depthFunc(r.LEQUAL);break;case qu:r.depthFunc(r.EQUAL);break;case Yu:r.depthFunc(r.GEQUAL);break;case Zu:r.depthFunc(r.GREATER);break;case $u:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}tt=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){xt!==Mt&&(_t&&(Mt=1-Mt),r.clearDepth(Mt),xt=Mt)},reset:function(){U=!1,J=null,tt=null,xt=null,_t=!1}}}function i(){let U=!1,_t=null,J=null,tt=null,xt=null,Mt=null,$t=null,_e=null,qe=null;return{setTest:function(It){U||(It?ht(r.STENCIL_TEST):bt(r.STENCIL_TEST))},setMask:function(It){_t!==It&&!U&&(r.stencilMask(It),_t=It)},setFunc:function(It,zt,ne){(J!==It||tt!==zt||xt!==ne)&&(r.stencilFunc(It,zt,ne),J=It,tt=zt,xt=ne)},setOp:function(It,zt,ne){(Mt!==It||$t!==zt||_e!==ne)&&(r.stencilOp(It,zt,ne),Mt=It,$t=zt,_e=ne)},setLocked:function(It){U=It},setClear:function(It){qe!==It&&(r.clearStencil(It),qe=It)},reset:function(){U=!1,_t=null,J=null,tt=null,xt=null,Mt=null,$t=null,_e=null,qe=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],p=null,_=!1,m=null,g=null,v=null,y=null,x=null,E=null,b=null,w=new Ot(0,0,0),C=0,S=!1,M=null,P=null,D=null,O=null,F=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=$>=2);let lt=null,L={},ft=r.getParameter(r.SCISSOR_BOX),Ut=r.getParameter(r.VIEWPORT),jt=new Ye().fromArray(ft),Z=new Ye().fromArray(Ut);function ct(U,_t,J,tt){let xt=new Uint8Array(4),Mt=r.createTexture();r.bindTexture(U,Mt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let $t=0;$t<J;$t++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(_t,0,r.RGBA,1,1,tt,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(_t+$t,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return Mt}let vt={};vt[r.TEXTURE_2D]=ct(r.TEXTURE_2D,r.TEXTURE_2D,1),vt[r.TEXTURE_CUBE_MAP]=ct(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[r.TEXTURE_2D_ARRAY]=ct(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),vt[r.TEXTURE_3D]=ct(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(r.DEPTH_TEST),o.setFunc(Io),at(!1),B(pm),ht(r.CULL_FACE),I(Yr);function ht(U){h[U]!==!0&&(r.enable(U),h[U]=!0)}function bt(U){h[U]!==!1&&(r.disable(U),h[U]=!1)}function Dt(U,_t){return f[U]!==_t?(r.bindFramebuffer(U,_t),f[U]=_t,U===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=_t),U===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=_t),!0):!1}function Nt(U,_t){let J=u,tt=!1;if(U){J=d.get(_t),J===void 0&&(J=[],d.set(_t,J));let xt=U.textures;if(J.length!==xt.length||J[0]!==r.COLOR_ATTACHMENT0){for(let Mt=0,$t=xt.length;Mt<$t;Mt++)J[Mt]=r.COLOR_ATTACHMENT0+Mt;J.length=xt.length,tt=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,tt=!0);tt&&r.drawBuffers(J)}function qt(U){return p!==U?(r.useProgram(U),p=U,!0):!1}let st={[mr]:r.FUNC_ADD,[cv]:r.FUNC_SUBTRACT,[hv]:r.FUNC_REVERSE_SUBTRACT};st[uv]=r.MIN,st[fv]=r.MAX;let rt={[_d]:r.ZERO,[$a]:r.ONE,[dv]:r.SRC_COLOR,[Vu]:r.SRC_ALPHA,[xv]:r.SRC_ALPHA_SATURATE,[gv]:r.DST_COLOR,[pv]:r.DST_ALPHA,[xd]:r.ONE_MINUS_SRC_COLOR,[Hu]:r.ONE_MINUS_SRC_ALPHA,[_v]:r.ONE_MINUS_DST_COLOR,[mv]:r.ONE_MINUS_DST_ALPHA,[vv]:r.CONSTANT_COLOR,[yv]:r.ONE_MINUS_CONSTANT_COLOR,[Mv]:r.CONSTANT_ALPHA,[Sv]:r.ONE_MINUS_CONSTANT_ALPHA};function I(U,_t,J,tt,xt,Mt,$t,_e,qe,It){if(U===Yr){_===!0&&(bt(r.BLEND),_=!1);return}if(_===!1&&(ht(r.BLEND),_=!0),U!==Za){if(U!==m||It!==S){if((g!==mr||x!==mr)&&(r.blendEquation(r.FUNC_ADD),g=mr,x=mr),It)switch(U){case Ao:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mm:r.blendFunc(r.ONE,r.ONE);break;case gm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _m:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ao:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mm:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case gm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _m:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,E=null,b=null,w.set(0,0,0),C=0,m=U,S=It}return}xt=xt||_t,Mt=Mt||J,$t=$t||tt,(_t!==g||xt!==x)&&(r.blendEquationSeparate(st[_t],st[xt]),g=_t,x=xt),(J!==v||tt!==y||Mt!==E||$t!==b)&&(r.blendFuncSeparate(rt[J],rt[tt],rt[Mt],rt[$t]),v=J,y=tt,E=Mt,b=$t),(_e.equals(w)===!1||qe!==C)&&(r.blendColor(_e.r,_e.g,_e.b,qe),w.copy(_e),C=qe),m=U,S=!1}function At(U,_t){U.side===gi?bt(r.CULL_FACE):ht(r.CULL_FACE);let J=U.side===Rn;_t&&(J=!J),at(J),U.blending===Ao&&U.transparent===!1?I(Yr):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),kt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ht(r.SAMPLE_ALPHA_TO_COVERAGE):bt(r.SAMPLE_ALPHA_TO_COVERAGE)}function at(U){M!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),M=U)}function B(U){U!==av?(ht(r.CULL_FACE),U!==P&&(U===pm?r.cullFace(r.BACK):U===lv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):bt(r.CULL_FACE),P=U}function dt(U){U!==D&&(H&&r.lineWidth(U),D=U)}function kt(U,_t,J){U?(ht(r.POLYGON_OFFSET_FILL),(O!==_t||F!==J)&&(r.polygonOffset(_t,J),O=_t,F=J)):bt(r.POLYGON_OFFSET_FILL)}function wt(U){U?ht(r.SCISSOR_TEST):bt(r.SCISSOR_TEST)}function R(U){U===void 0&&(U=r.TEXTURE0+W-1),lt!==U&&(r.activeTexture(U),lt=U)}function T(U,_t,J){J===void 0&&(lt===null?J=r.TEXTURE0+W-1:J=lt);let tt=L[J];tt===void 0&&(tt={type:void 0,texture:void 0},L[J]=tt),(tt.type!==U||tt.texture!==_t)&&(lt!==J&&(r.activeTexture(J),lt=J),r.bindTexture(U,_t||vt[U]),tt.type=U,tt.texture=_t)}function X(){let U=L[lt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(U){jt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),jt.copy(U))}function Ct(U){Z.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function Yt(U,_t){let J=c.get(_t);J===void 0&&(J=new WeakMap,c.set(_t,J));let tt=J.get(U);tt===void 0&&(tt=r.getUniformBlockIndex(_t,U.name),J.set(U,tt))}function Ht(U,_t){let tt=c.get(_t).get(U);l.get(_t)!==tt&&(r.uniformBlockBinding(_t,tt,U.__bindingPointIndex),l.set(_t,tt))}function le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},lt=null,L={},f={},d=new WeakMap,u=[],p=null,_=!1,m=null,g=null,v=null,y=null,x=null,E=null,b=null,w=new Ot(0,0,0),C=0,S=!1,M=null,P=null,D=null,O=null,F=null,jt.set(0,0,r.canvas.width,r.canvas.height),Z.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ht,disable:bt,bindFramebuffer:Dt,drawBuffers:Nt,useProgram:qt,setBlending:I,setMaterial:At,setFlipSided:at,setCullFace:B,setLineWidth:dt,setPolygonOffset:kt,setScissorTest:wt,activeTexture:R,bindTexture:T,unbindTexture:X,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:ut,texImage3D:Tt,updateUBOMapping:Yt,uniformBlockBinding:Ht,texStorage2D:yt,texStorage3D:it,texSubImage2D:j,texSubImage3D:k,compressedTexSubImage2D:K,compressedTexSubImage3D:et,scissor:Pt,viewport:Ct,reset:le}}function u0(r,t,e,n){let i=Ib(n);switch(e){case P0:return r*t;case L0:return r*t;case D0:return r*t*2;case bd:return r*t/i.components*i.byteLength;case wd:return r*t/i.components*i.byteLength;case U0:return r*t*2/i.components*i.byteLength;case Td:return r*t*2/i.components*i.byteLength;case I0:return r*t*3/i.components*i.byteLength;case Di:return r*t*4/i.components*i.byteLength;case Ed:return r*t*4/i.components*i.byteLength;case xc:case vc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case yc:case Mc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case tf:case nf:return Math.max(r,16)*Math.max(t,8)/4;case Qu:case ef:return Math.max(r,8)*Math.max(t,8)/2;case rf:case sf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case of:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case af:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case lf:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case cf:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case hf:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case uf:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ff:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case df:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case pf:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case mf:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case gf:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case _f:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case xf:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case vf:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case yf:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sc:case Mf:case Sf:return Math.ceil(r/4)*Math.ceil(t/4)*16;case N0:case bf:return Math.ceil(r/4)*Math.ceil(t/4)*8;case wf:case Tf:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ib(r){switch(r){case vr:case A0:return{byteLength:1,components:1};case Oa:case C0:case Tr:return{byteLength:2,components:1};case Md:case Sd:return{byteLength:2,components:4};case bs:case yd:case Xi:return{byteLength:4,components:1};case R0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Lb(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return u?new OffscreenCanvas(R,T):Ec("canvas")}function _(R,T,X){let Q=1,nt=wt(R);if((nt.width>X||nt.height>X)&&(Q=X/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(Q*nt.width),k=Math.floor(Q*nt.height);f===void 0&&(f=p(j,k));let K=T?p(j,k):f;return K.width=j,K.height=k,K.getContext("2d").drawImage(R,0,0,j,k),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+k+")."),K}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function m(R){return R.generateMipmaps}function g(R){r.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(R,T,X,Q,nt=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=T;if(T===r.RED&&(X===r.FLOAT&&(j=r.R32F),X===r.HALF_FLOAT&&(j=r.R16F),X===r.UNSIGNED_BYTE&&(j=r.R8)),T===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(j=r.R8UI),X===r.UNSIGNED_SHORT&&(j=r.R16UI),X===r.UNSIGNED_INT&&(j=r.R32UI),X===r.BYTE&&(j=r.R8I),X===r.SHORT&&(j=r.R16I),X===r.INT&&(j=r.R32I)),T===r.RG&&(X===r.FLOAT&&(j=r.RG32F),X===r.HALF_FLOAT&&(j=r.RG16F),X===r.UNSIGNED_BYTE&&(j=r.RG8)),T===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(j=r.RG8UI),X===r.UNSIGNED_SHORT&&(j=r.RG16UI),X===r.UNSIGNED_INT&&(j=r.RG32UI),X===r.BYTE&&(j=r.RG8I),X===r.SHORT&&(j=r.RG16I),X===r.INT&&(j=r.RG32I)),T===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(j=r.RGB8UI),X===r.UNSIGNED_SHORT&&(j=r.RGB16UI),X===r.UNSIGNED_INT&&(j=r.RGB32UI),X===r.BYTE&&(j=r.RGB8I),X===r.SHORT&&(j=r.RGB16I),X===r.INT&&(j=r.RGB32I)),T===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),X===r.UNSIGNED_INT&&(j=r.RGBA32UI),X===r.BYTE&&(j=r.RGBA8I),X===r.SHORT&&(j=r.RGBA16I),X===r.INT&&(j=r.RGBA32I)),T===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),T===r.RGBA){let k=nt?Jc:me.getTransfer(Q);X===r.FLOAT&&(j=r.RGBA32F),X===r.HALF_FLOAT&&(j=r.RGBA16F),X===r.UNSIGNED_BYTE&&(j=k===we?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,T){let X;return R?T===null||T===bs||T===Uo?X=r.DEPTH24_STENCIL8:T===Xi?X=r.DEPTH32F_STENCIL8:T===Oa&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bs||T===Uo?X=r.DEPTH_COMPONENT24:T===Xi?X=r.DEPTH_COMPONENT32F:T===Oa&&(X=r.DEPTH_COMPONENT16),X}function E(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==li&&R.minFilter!==_i?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function b(R){let T=R.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&h.delete(T)}function w(R){let T=R.target;T.removeEventListener("dispose",w),M(T)}function C(R){let T=n.get(R);if(T.__webglInit===void 0)return;let X=R.source,Q=d.get(X);if(Q){let nt=Q[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(R),Object.keys(Q).length===0&&d.delete(X)}n.remove(R)}function S(R){let T=n.get(R);r.deleteTexture(T.__webglTexture);let X=R.source,Q=d.get(X);delete Q[T.__cacheKey],o.memory.textures--}function M(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let nt=0;nt<T.__webglFramebuffer[Q].length;nt++)r.deleteFramebuffer(T.__webglFramebuffer[Q][nt]);else r.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)r.deleteFramebuffer(T.__webglFramebuffer[Q]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=R.textures;for(let Q=0,nt=X.length;Q<nt;Q++){let j=n.get(X[Q]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(X[Q])}n.remove(R)}let P=0;function D(){P=0}function O(){let R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function F(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function W(R,T){let X=n.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,R,T);return}}e.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+T)}function H(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Z(X,R,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+T)}function $(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Z(X,R,T);return}e.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+T)}function G(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ct(X,R,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+T)}let lt={[Na]:r.REPEAT,[Ss]:r.CLAMP_TO_EDGE,[ju]:r.MIRRORED_REPEAT},L={[li]:r.NEAREST,[Iv]:r.NEAREST_MIPMAP_NEAREST,[Gl]:r.NEAREST_MIPMAP_LINEAR,[_i]:r.LINEAR,[ou]:r.LINEAR_MIPMAP_NEAREST,[Li]:r.LINEAR_MIPMAP_LINEAR},ft={[Nv]:r.NEVER,[Vv]:r.ALWAYS,[Ov]:r.LESS,[B0]:r.LEQUAL,[Fv]:r.EQUAL,[kv]:r.GEQUAL,[Bv]:r.GREATER,[zv]:r.NOTEQUAL};function Ut(R,T){if(T.type===Xi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===_i||T.magFilter===ou||T.magFilter===Gl||T.magFilter===Li||T.minFilter===_i||T.minFilter===ou||T.minFilter===Gl||T.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,lt[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,lt[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,lt[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,L[T.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===li||T.minFilter!==Gl&&T.minFilter!==Li||T.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function jt(R,T){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",b));let Q=T.source,nt=d.get(Q);nt===void 0&&(nt={},d.set(Q,nt));let j=F(T);if(j!==R.__cacheKey){nt[j]===void 0&&(nt[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),nt[j].usedTimes++;let k=nt[R.__cacheKey];k!==void 0&&(nt[R.__cacheKey].usedTimes--,k.usedTimes===0&&S(T)),R.__cacheKey=j,R.__webglTexture=nt[j].texture}return X}function Z(R,T,X){let Q=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=r.TEXTURE_3D);let nt=jt(R,T),j=T.source;e.bindTexture(Q,R.__webglTexture,r.TEXTURE0+X);let k=n.get(j);if(j.version!==k.__version||nt===!0){e.activeTexture(r.TEXTURE0+X);let K=me.getPrimaries(me.workingColorSpace),et=T.colorSpace===Xr?null:me.getPrimaries(T.colorSpace),yt=T.colorSpace===Xr||K===et?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let it=_(T.image,!1,i.maxTextureSize);it=kt(T,it);let ut=s.convert(T.format,T.colorSpace),Tt=s.convert(T.type),Pt=y(T.internalFormat,ut,Tt,T.colorSpace,T.isVideoTexture);Ut(Q,T);let Ct,Yt=T.mipmaps,Ht=T.isVideoTexture!==!0,le=k.__version===void 0||nt===!0,U=j.dataReady,_t=E(T,it);if(T.isDepthTexture)Pt=x(T.format===No,T.type),le&&(Ht?e.texStorage2D(r.TEXTURE_2D,1,Pt,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,Pt,it.width,it.height,0,ut,Tt,null));else if(T.isDataTexture)if(Yt.length>0){Ht&&le&&e.texStorage2D(r.TEXTURE_2D,_t,Pt,Yt[0].width,Yt[0].height);for(let J=0,tt=Yt.length;J<tt;J++)Ct=Yt[J],Ht?U&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,Ct.width,Ct.height,ut,Tt,Ct.data):e.texImage2D(r.TEXTURE_2D,J,Pt,Ct.width,Ct.height,0,ut,Tt,Ct.data);T.generateMipmaps=!1}else Ht?(le&&e.texStorage2D(r.TEXTURE_2D,_t,Pt,it.width,it.height),U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,it.width,it.height,ut,Tt,it.data)):e.texImage2D(r.TEXTURE_2D,0,Pt,it.width,it.height,0,ut,Tt,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ht&&le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,Pt,Yt[0].width,Yt[0].height,it.depth);for(let J=0,tt=Yt.length;J<tt;J++)if(Ct=Yt[J],T.format!==Di)if(ut!==null)if(Ht){if(U)if(T.layerUpdates.size>0){let xt=u0(Ct.width,Ct.height,T.format,T.type);for(let Mt of T.layerUpdates){let $t=Ct.data.subarray(Mt*xt/Ct.data.BYTES_PER_ELEMENT,(Mt+1)*xt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,Mt,Ct.width,Ct.height,1,ut,$t)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,it.depth,ut,Ct.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,Pt,Ct.width,Ct.height,it.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?U&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,it.depth,ut,Tt,Ct.data):e.texImage3D(r.TEXTURE_2D_ARRAY,J,Pt,Ct.width,Ct.height,it.depth,0,ut,Tt,Ct.data)}else{Ht&&le&&e.texStorage2D(r.TEXTURE_2D,_t,Pt,Yt[0].width,Yt[0].height);for(let J=0,tt=Yt.length;J<tt;J++)Ct=Yt[J],T.format!==Di?ut!==null?Ht?U&&e.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,Ct.width,Ct.height,ut,Ct.data):e.compressedTexImage2D(r.TEXTURE_2D,J,Pt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?U&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,Ct.width,Ct.height,ut,Tt,Ct.data):e.texImage2D(r.TEXTURE_2D,J,Pt,Ct.width,Ct.height,0,ut,Tt,Ct.data)}else if(T.isDataArrayTexture)if(Ht){if(le&&e.texStorage3D(r.TEXTURE_2D_ARRAY,_t,Pt,it.width,it.height,it.depth),U)if(T.layerUpdates.size>0){let J=u0(it.width,it.height,T.format,T.type);for(let tt of T.layerUpdates){let xt=it.data.subarray(tt*J/it.data.BYTES_PER_ELEMENT,(tt+1)*J/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,ut,Tt,xt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ut,Tt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Pt,it.width,it.height,it.depth,0,ut,Tt,it.data);else if(T.isData3DTexture)Ht?(le&&e.texStorage3D(r.TEXTURE_3D,_t,Pt,it.width,it.height,it.depth),U&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ut,Tt,it.data)):e.texImage3D(r.TEXTURE_3D,0,Pt,it.width,it.height,it.depth,0,ut,Tt,it.data);else if(T.isFramebufferTexture){if(le)if(Ht)e.texStorage2D(r.TEXTURE_2D,_t,Pt,it.width,it.height);else{let J=it.width,tt=it.height;for(let xt=0;xt<_t;xt++)e.texImage2D(r.TEXTURE_2D,xt,Pt,J,tt,0,ut,Tt,null),J>>=1,tt>>=1}}else if(Yt.length>0){if(Ht&&le){let J=wt(Yt[0]);e.texStorage2D(r.TEXTURE_2D,_t,Pt,J.width,J.height)}for(let J=0,tt=Yt.length;J<tt;J++)Ct=Yt[J],Ht?U&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,ut,Tt,Ct):e.texImage2D(r.TEXTURE_2D,J,Pt,ut,Tt,Ct);T.generateMipmaps=!1}else if(Ht){if(le){let J=wt(it);e.texStorage2D(r.TEXTURE_2D,_t,Pt,J.width,J.height)}U&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,Tt,it)}else e.texImage2D(r.TEXTURE_2D,0,Pt,ut,Tt,it);m(T)&&g(Q),k.__version=j.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ct(R,T,X){if(T.image.length!==6)return;let Q=jt(R,T),nt=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+X);let j=n.get(nt);if(nt.version!==j.__version||Q===!0){e.activeTexture(r.TEXTURE0+X);let k=me.getPrimaries(me.workingColorSpace),K=T.colorSpace===Xr?null:me.getPrimaries(T.colorSpace),et=T.colorSpace===Xr||k===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,it=T.image[0]&&T.image[0].isDataTexture,ut=[];for(let tt=0;tt<6;tt++)!yt&&!it?ut[tt]=_(T.image[tt],!0,i.maxCubemapSize):ut[tt]=it?T.image[tt].image:T.image[tt],ut[tt]=kt(T,ut[tt]);let Tt=ut[0],Pt=s.convert(T.format,T.colorSpace),Ct=s.convert(T.type),Yt=y(T.internalFormat,Pt,Ct,T.colorSpace),Ht=T.isVideoTexture!==!0,le=j.__version===void 0||Q===!0,U=nt.dataReady,_t=E(T,Tt);Ut(r.TEXTURE_CUBE_MAP,T);let J;if(yt){Ht&&le&&e.texStorage2D(r.TEXTURE_CUBE_MAP,_t,Yt,Tt.width,Tt.height);for(let tt=0;tt<6;tt++){J=ut[tt].mipmaps;for(let xt=0;xt<J.length;xt++){let Mt=J[xt];T.format!==Di?Pt!==null?Ht?U&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,Mt.width,Mt.height,Pt,Mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,Yt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,0,0,Mt.width,Mt.height,Pt,Ct,Mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt,Yt,Mt.width,Mt.height,0,Pt,Ct,Mt.data)}}}else{if(J=T.mipmaps,Ht&&le){J.length>0&&_t++;let tt=wt(ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,_t,Yt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){Ht?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ut[tt].width,ut[tt].height,Pt,Ct,ut[tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,ut[tt].width,ut[tt].height,0,Pt,Ct,ut[tt].data);for(let xt=0;xt<J.length;xt++){let $t=J[xt].image[tt].image;Ht?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,$t.width,$t.height,Pt,Ct,$t.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,Yt,$t.width,$t.height,0,Pt,Ct,$t.data)}}else{Ht?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Pt,Ct,ut[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Yt,Pt,Ct,ut[tt]);for(let xt=0;xt<J.length;xt++){let Mt=J[xt];Ht?U&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,0,0,Pt,Ct,Mt.image[tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+tt,xt+1,Yt,Pt,Ct,Mt.image[tt])}}}m(T)&&g(r.TEXTURE_CUBE_MAP),j.__version=nt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function vt(R,T,X,Q,nt,j){let k=s.convert(X.format,X.colorSpace),K=s.convert(X.type),et=y(X.internalFormat,k,K,X.colorSpace),yt=n.get(T),it=n.get(X);if(it.__renderTarget=T,!yt.__hasExternalTextures){let ut=Math.max(1,T.width>>j),Tt=Math.max(1,T.height>>j);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,et,ut,Tt,T.depth,0,k,K,null):e.texImage2D(nt,j,et,ut,Tt,0,k,K,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),B(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,nt,it.__webglTexture,0,at(T)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,nt,it.__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ht(R,T,X){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let Q=T.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,j=x(T.stencilBuffer,nt),k=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,K=at(T);B(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,K,j,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,K,j,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,j,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,k,r.RENDERBUFFER,R)}else{let Q=T.textures;for(let nt=0;nt<Q.length;nt++){let j=Q[nt],k=s.convert(j.format,j.colorSpace),K=s.convert(j.type),et=y(j.internalFormat,k,K,j.colorSpace),yt=at(T);X&&B(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,yt,et,T.width,T.height):B(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,yt,et,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,et,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function bt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),W(T.depthTexture,0);let nt=Q.__webglTexture,j=at(T);if(T.depthTexture.format===Co)B(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(T.depthTexture.format===No)B(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Dt(R){let T=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=Q}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");bt(T.__webglFramebuffer,R)}else if(X){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=r.createRenderbuffer(),ht(T.__webglDepthbuffer[Q],R,!1);else{let nt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ht(T.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,nt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Nt(R,T,X){let Q=n.get(R);T!==void 0&&vt(Q.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Dt(R)}function qt(R){let T=R.texture,X=n.get(R),Q=n.get(T);R.addEventListener("dispose",w);let nt=R.textures,j=R.isWebGLCubeRenderTarget===!0,k=nt.length>1;if(k||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=T.version,o.memory.textures++),j){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let et=0;et<T.mipmaps.length;et++)X.__webglFramebuffer[K][et]=r.createFramebuffer()}else X.__webglFramebuffer[K]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)X.__webglFramebuffer[K]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(k)for(let K=0,et=nt.length;K<et;K++){let yt=n.get(nt[K]);yt.__webglTexture===void 0&&(yt.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&B(R)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<nt.length;K++){let et=nt[K];X.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let yt=s.convert(et.format,et.colorSpace),it=s.convert(et.type),ut=y(et.internalFormat,yt,it,et.colorSpace,R.isXRRenderTarget===!0),Tt=at(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,ut,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,X.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),ht(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),Ut(r.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps&&T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)vt(X.__webglFramebuffer[K][et],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,et);else vt(X.__webglFramebuffer[K],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);m(T)&&g(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(k){for(let K=0,et=nt.length;K<et;K++){let yt=nt[K],it=n.get(yt);e.bindTexture(r.TEXTURE_2D,it.__webglTexture),Ut(r.TEXTURE_2D,yt),vt(X.__webglFramebuffer,R,yt,r.COLOR_ATTACHMENT0+K,r.TEXTURE_2D,0),m(yt)&&g(r.TEXTURE_2D)}e.unbindTexture()}else{let K=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(K,Q.__webglTexture),Ut(K,T),T.mipmaps&&T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)vt(X.__webglFramebuffer[et],R,T,r.COLOR_ATTACHMENT0,K,et);else vt(X.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,K,0);m(T)&&g(K),e.unbindTexture()}R.depthBuffer&&Dt(R)}function st(R){let T=R.textures;for(let X=0,Q=T.length;X<Q;X++){let nt=T[X];if(m(nt)){let j=v(R),k=n.get(nt).__webglTexture;e.bindTexture(j,k),g(j),e.unbindTexture()}}}let rt=[],I=[];function At(R){if(R.samples>0){if(B(R)===!1){let T=R.textures,X=R.width,Q=R.height,nt=r.COLOR_BUFFER_BIT,j=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,k=n.get(R),K=T.length>1;if(K)for(let et=0;et<T.length;et++)e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+et,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+et,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let et=0;et<T.length;et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),K){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,k.__webglColorRenderbuffer[et]);let yt=n.get(T[et]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,yt,0)}r.blitFramebuffer(0,0,X,Q,0,0,X,Q,nt,r.NEAREST),l===!0&&(rt.length=0,I.length=0,rt.push(r.COLOR_ATTACHMENT0+et),R.depthBuffer&&R.resolveDepthBuffer===!1&&(rt.push(j),I.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let et=0;et<T.length;et++){e.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+et,r.RENDERBUFFER,k.__webglColorRenderbuffer[et]);let yt=n.get(T[et]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,k.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+et,r.TEXTURE_2D,yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function at(R){return Math.min(i.maxSamples,R.samples)}function B(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function dt(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function kt(R,T){let X=R.colorSpace,Q=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Go&&X!==Xr&&(me.getTransfer(X)===we?(Q!==Di||nt!==vr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Nt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=B}function Db(r,t){function e(n,i=Xr){let s,o=me.getTransfer(i);if(n===vr)return r.UNSIGNED_BYTE;if(n===Md)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Sd)return r.UNSIGNED_SHORT_5_5_5_1;if(n===R0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===A0)return r.BYTE;if(n===C0)return r.SHORT;if(n===Oa)return r.UNSIGNED_SHORT;if(n===yd)return r.INT;if(n===bs)return r.UNSIGNED_INT;if(n===Xi)return r.FLOAT;if(n===Tr)return r.HALF_FLOAT;if(n===P0)return r.ALPHA;if(n===I0)return r.RGB;if(n===Di)return r.RGBA;if(n===L0)return r.LUMINANCE;if(n===D0)return r.LUMINANCE_ALPHA;if(n===Co)return r.DEPTH_COMPONENT;if(n===No)return r.DEPTH_STENCIL;if(n===bd)return r.RED;if(n===wd)return r.RED_INTEGER;if(n===U0)return r.RG;if(n===Td)return r.RG_INTEGER;if(n===Ed)return r.RGBA_INTEGER;if(n===xc||n===vc||n===yc||n===Mc)if(o===we)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===xc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===xc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qu||n===tf||n===ef||n===nf)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ef)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rf||n===sf||n===of)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===rf||n===sf)return o===we?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===of)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===af||n===lf||n===cf||n===hf||n===uf||n===ff||n===df||n===pf||n===mf||n===gf||n===_f||n===xf||n===vf||n===yf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===af)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ff)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===df)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_f)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yf)return o===we?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===Mf||n===Sf)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Sc)return o===we?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===N0||n===bf||n===wf||n===Tf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Sc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Uo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Hf=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fe=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ub={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ub)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ob=`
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

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Jn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:Nb,fragmentShader:Ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wf=class extends Kr{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,_=new Gf,m=e.getContextAttributes(),g=null,v=null,y=[],x=[],E=new ot,b=null,w=new en;w.viewport=new Ye;let C=new en;C.viewport=new Ye;let S=[w,C],M=new Hf,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ct=y[Z];return ct===void 0&&(ct=new La,y[Z]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Z){let ct=y[Z];return ct===void 0&&(ct=new La,y[Z]=ct),ct.getGripSpace()},this.getHand=function(Z){let ct=y[Z];return ct===void 0&&(ct=new La,y[Z]=ct),ct.getHandSpace()};function O(Z){let ct=x.indexOf(Z.inputSource);if(ct===-1)return;let vt=y[ct];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||o),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",W);for(let Z=0;Z<y.length;Z++){let ct=x[Z];ct!==null&&(x[Z]=null,y[Z].disconnect(ct))}P=null,D=null,_.reset(),t.setRenderTarget(g),u=null,d=null,f=null,i=null,v=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",F),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){let ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Kn(u.framebufferWidth,u.framebufferHeight,{format:Di,type:vr,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ct=null,vt=null,ht=null;m.depth&&(ht=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?No:Co,vt=m.stencil?Uo:bs);let bt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(bt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Kn(d.textureWidth,d.textureHeight,{format:Di,type:vr,depthTexture:new zo(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),jt.setContext(i),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(Z){for(let ct=0;ct<Z.removed.length;ct++){let vt=Z.removed[ct],ht=x.indexOf(vt);ht>=0&&(x[ht]=null,y[ht].disconnect(vt))}for(let ct=0;ct<Z.added.length;ct++){let vt=Z.added[ct],ht=x.indexOf(vt);if(ht===-1){for(let Dt=0;Dt<y.length;Dt++)if(Dt>=x.length){x.push(vt),ht=Dt;break}else if(x[Dt]===null){x[Dt]=vt,ht=Dt;break}if(ht===-1)break}let bt=y[ht];bt&&bt.connect(vt)}}let H=new N,$=new N;function G(Z,ct,vt){H.setFromMatrixPosition(ct.matrixWorld),$.setFromMatrixPosition(vt.matrixWorld);let ht=H.distanceTo($),bt=ct.projectionMatrix.elements,Dt=vt.projectionMatrix.elements,Nt=bt[14]/(bt[10]-1),qt=bt[14]/(bt[10]+1),st=(bt[9]+1)/bt[5],rt=(bt[9]-1)/bt[5],I=(bt[8]-1)/bt[0],At=(Dt[8]+1)/Dt[0],at=Nt*I,B=Nt*At,dt=ht/(-I+At),kt=dt*-I;if(ct.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(kt),Z.translateZ(dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),bt[10]===-1)Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let wt=Nt+dt,R=qt+dt,T=at-kt,X=B+(ht-kt),Q=st*qt/R*wt,nt=rt*qt/R*wt;Z.projectionMatrix.makePerspective(T,X,Q,nt,wt,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function lt(Z,ct){ct===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ct.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ct=Z.near,vt=Z.far;_.texture!==null&&(_.depthNear>0&&(ct=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),M.near=C.near=w.near=ct,M.far=C.far=w.far=vt,(P!==M.near||D!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,D=M.far),w.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,M.layers.mask=w.layers.mask|C.layers.mask;let ht=Z.parent,bt=M.cameras;lt(M,ht);for(let Dt=0;Dt<bt.length;Dt++)lt(bt[Dt],ht);bt.length===2?G(M,w,C):M.projectionMatrix.copy(w.projectionMatrix),L(Z,M,ht)};function L(Z,ct,vt){vt===null?Z.matrix.copy(ct.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ct.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ct.projectionMatrix),Z.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Cf*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ft=null;function Ut(Z,ct){if(h=ct.getViewerPose(c||o),p=ct,h!==null){let vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let ht=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,ht=!0);for(let Dt=0;Dt<vt.length;Dt++){let Nt=vt[Dt],qt=null;if(u!==null)qt=u.getViewport(Nt);else{let rt=f.getViewSubImage(d,Nt);qt=rt.viewport,Dt===0&&(t.setRenderTargetTextures(v,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(v))}let st=S[Dt];st===void 0&&(st=new en,st.layers.enable(Dt),st.viewport=new Ye,S[Dt]=st),st.matrix.fromArray(Nt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Nt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(qt.x,qt.y,qt.width,qt.height),Dt===0&&(M.matrix.copy(st.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ht===!0&&M.cameras.push(st)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Dt=f.getDepthInformation(vt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,i.renderState)}}for(let vt=0;vt<y.length;vt++){let ht=x[vt],bt=y[vt];ht!==null&&bt!==void 0&&bt.update(ht,ct,c||o)}ft&&ft(Z,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let jt=new H0;jt.setAnimationLoop(Ut),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}},vs=new Yi,Fb=new Re;function Bb(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,V0(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,y,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(m,g):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,x)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,vs.copy(x),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(vs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zb(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(p(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(v,E);let b=t.render.frame;s[v.id]!==b&&(d(v),s[v.id]=b)}function h(v){let y=f();v.__bindingPointIndex=y;let x=r.createBuffer(),E=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,E,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],x=v.uniforms,E=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,w=x.length;b<w;b++){let C=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,M=C.length;S<M;S++){let P=C[S];if(u(P,b,S,E)===!0){let D=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],F=0;for(let W=0;W<O.length;W++){let H=O[W],$=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,D+F,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,y,x,E){let b=v.value,w=y+"_"+x;if(E[w]===void 0)return typeof b=="number"||typeof b=="boolean"?E[w]=b:E[w]=b.clone(),!0;{let C=E[w];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[w]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function p(v){let y=v.uniforms,x=0,E=16;for(let w=0,C=y.length;w<C;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,P=S.length;M<P;M++){let D=S[M],O=Array.isArray(D.value)?D.value:[D.value];for(let F=0,W=O.length;F<W;F++){let H=O[F],$=_(H),G=x%E,lt=G%$.boundary,L=G+lt;x+=lt,L!==0&&E-L<$.storage&&(x+=E-L),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=$.storage}}}let b=x%E;return b>0&&(x+=E-b),v.__size=x,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:g}}var Uc=class{constructor(t={}){let{canvas:e=Gv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let p=new Uint32Array(4),_=new Int32Array(4),m=null,g=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=Zr,this.toneMappingExposure=1;let x=this,E=!1,b=0,w=0,C=null,S=-1,M=null,P=new Ye,D=new Ye,O=null,F=new Ot(0),W=0,H=e.width,$=e.height,G=1,lt=null,L=null,ft=new Ye(0,0,H,$),Ut=new Ye(0,0,H,$),jt=!1,Z=new Ba,ct=!1,vt=!1,ht=new Re,bt=new Re,Dt=new N,Nt=new Ye,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function rt(){return C===null?G:1}let I=n;function At(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),I===null){let z="webgl2";if(I=At(z,A),I===null)throw At(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let at,B,dt,kt,wt,R,T,X,Q,nt,j,k,K,et,yt,it,ut,Tt,Pt,Ct,Yt,Ht,le,U;function _t(){at=new eS(I),at.init(),Ht=new Db(I,at),B=new $M(I,at,t,Ht),dt=new Pb(I,at),B.reverseDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),kt=new rS(I),wt=new _b,R=new Lb(I,at,dt,wt,B,Ht,kt),T=new KM(x),X=new tS(x),Q=new uy(I),le=new YM(I,Q),nt=new nS(I,Q,kt,le),j=new oS(I,nt,Q,kt),Pt=new sS(I,B,R),it=new JM(wt),k=new gb(x,T,X,at,B,le,it),K=new Bb(x,wt),et=new vb,yt=new Tb(at),Tt=new qM(x,T,X,dt,j,u,l),ut=new Cb(x,j,B),U=new zb(I,kt,B,dt),Ct=new ZM(I,at,kt),Yt=new iS(I,at,kt),kt.programs=k.programs,x.capabilities=B,x.extensions=at,x.properties=wt,x.renderLists=et,x.shadowMap=ut,x.state=dt,x.info=kt}_t();let J=new Wf(x,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=at.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=at.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(A){A!==void 0&&(G=A,this.setSize(H,$,!1))},this.getSize=function(A){return A.set(H,$)},this.setSize=function(A,z,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,$=z,e.width=Math.floor(A*G),e.height=Math.floor(z*G),q===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(H*G,$*G).floor()},this.setDrawingBufferSize=function(A,z,q){H=A,$=z,G=q,e.width=Math.floor(A*q),e.height=Math.floor(z*q),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,z,q,Y){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,z,q,Y),dt.viewport(P.copy(ft).multiplyScalar(G).round())},this.getScissor=function(A){return A.copy(Ut)},this.setScissor=function(A,z,q,Y){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,z,q,Y),dt.scissor(D.copy(Ut).multiplyScalar(G).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(A){dt.setScissorTest(jt=A)},this.setOpaqueSort=function(A){lt=A},this.setTransparentSort=function(A){L=A},this.getClearColor=function(A){return A.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(A=!0,z=!0,q=!0){let Y=0;if(A){let V=!1;if(C!==null){let mt=C.texture.format;V=mt===Ed||mt===Td||mt===wd}if(V){let mt=C.texture.type,gt=mt===vr||mt===bs||mt===Oa||mt===Uo||mt===Md||mt===Sd,St=Tt.getClearColor(),Lt=Tt.getClearAlpha(),Jt=St.r,te=St.g,Bt=St.b;gt?(p[0]=Jt,p[1]=te,p[2]=Bt,p[3]=Lt,I.clearBufferuiv(I.COLOR,0,p)):(_[0]=Jt,_[1]=te,_[2]=Bt,_[3]=Lt,I.clearBufferiv(I.COLOR,0,_))}else Y|=I.COLOR_BUFFER_BIT}z&&(Y|=I.DEPTH_BUFFER_BIT),q&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),et.dispose(),yt.dispose(),wt.dispose(),T.dispose(),X.dispose(),j.dispose(),le.dispose(),U.dispose(),k.dispose(),J.dispose(),J.removeEventListener("sessionstart",Et),J.removeEventListener("sessionend",Qt),Vt.stop()};function tt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=kt.autoReset,z=ut.enabled,q=ut.autoUpdate,Y=ut.needsUpdate,V=ut.type;_t(),kt.autoReset=A,ut.enabled=z,ut.autoUpdate=q,ut.needsUpdate=Y,ut.type=V}function Mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $t(A){let z=A.target;z.removeEventListener("dispose",$t),_e(z)}function _e(A){qe(A),wt.remove(A)}function qe(A){let z=wt.get(A).programs;z!==void 0&&(z.forEach(function(q){k.releaseProgram(q)}),A.isShaderMaterial&&k.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,q,Y,V,mt){z===null&&(z=qt);let gt=V.isMesh&&V.matrixWorld.determinant()<0,St=ri(A,z,q,Y,V);dt.setMaterial(Y,gt);let Lt=q.index,Jt=1;if(Y.wireframe===!0){if(Lt=nt.getWireframeAttribute(q),Lt===void 0)return;Jt=2}let te=q.drawRange,Bt=q.attributes.position,ee=te.start*Jt,xe=(te.start+te.count)*Jt;mt!==null&&(ee=Math.max(ee,mt.start*Jt),xe=Math.min(xe,(mt.start+mt.count)*Jt)),Lt!==null?(ee=Math.max(ee,0),xe=Math.min(xe,Lt.count)):Bt!=null&&(ee=Math.max(ee,0),xe=Math.min(xe,Bt.count));let ye=xe-ee;if(ye<0||ye===1/0)return;le.setup(V,Y,St,q,Lt);let rn,Me=Ct;if(Lt!==null&&(rn=Q.get(Lt),Me=Yt,Me.setIndex(rn)),V.isMesh)Y.wireframe===!0?(dt.setLineWidth(Y.wireframeLinewidth*rt()),Me.setMode(I.LINES)):Me.setMode(I.TRIANGLES);else if(V.isLine){let Gt=Y.linewidth;Gt===void 0&&(Gt=1),dt.setLineWidth(Gt*rt()),V.isLineSegments?Me.setMode(I.LINES):V.isLineLoop?Me.setMode(I.LINE_LOOP):Me.setMode(I.LINE_STRIP)}else V.isPoints?Me.setMode(I.POINTS):V.isSprite&&Me.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Me.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Me.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Gt=V._multiDrawStarts,ar=V._multiDrawCounts,Se=V._multiDrawCount,Ci=Lt?Q.get(Lt).bytesPerElement:1,ro=wt.get(Y).currentProgram.getUniforms();for(let si=0;si<Se;si++)ro.setValue(I,"_gl_DrawID",si),Me.render(Gt[si]/Ci,ar[si])}else if(V.isInstancedMesh)Me.renderInstances(ee,ye,V.count);else if(q.isInstancedBufferGeometry){let Gt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ar=Math.min(q.instanceCount,Gt);Me.renderInstances(ee,ye,ar)}else Me.render(ee,ye)};function It(A,z,q){A.transparent===!0&&A.side===gi&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,Ae(A,z,q),A.side=Jr,A.needsUpdate=!0,Ae(A,z,q),A.side=gi):Ae(A,z,q)}this.compile=function(A,z,q=null){q===null&&(q=A),g=yt.get(q),g.init(z),y.push(g),q.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),A!==q&&A.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();let Y=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let gt=0;gt<mt.length;gt++){let St=mt[gt];It(St,q,V),Y.add(St)}else It(mt,q,V),Y.add(mt)}),y.pop(),g=null,Y},this.compileAsync=function(A,z,q=null){let Y=this.compile(A,z,q);return new Promise(V=>{function mt(){if(Y.forEach(function(gt){wt.get(gt).currentProgram.isReady()&&Y.delete(gt)}),Y.size===0){V(A);return}setTimeout(mt,10)}at.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let zt=null;function ne(A){zt&&zt(A)}function Et(){Vt.stop()}function Qt(){Vt.start()}let Vt=new H0;Vt.setAnimationLoop(ne),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(A){zt=A,J.setAnimationLoop(A),A===null?Vt.stop():Vt.start()},J.addEventListener("sessionstart",Et),J.addEventListener("sessionend",Qt),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,z,C),g=yt.get(A,y.length),g.init(z),y.push(g),bt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(bt),vt=this.localClippingEnabled,ct=it.init(this.clippingPlanes,vt),m=et.get(A,v.length),m.init(),v.push(m),J.enabled===!0&&J.isPresenting===!0){let mt=x.xr.getDepthSensingMesh();mt!==null&&Kt(mt,z,-1/0,x.sortObjects)}Kt(A,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(lt,L),st=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,st&&Tt.addToRenderList(m,A),this.info.render.frame++,ct===!0&&it.beginShadows();let q=g.state.shadowsArray;ut.render(q,A,z),ct===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,V=m.transmissive;if(g.setupLights(),z.isArrayCamera){let mt=z.cameras;if(V.length>0)for(let gt=0,St=mt.length;gt<St;gt++){let Lt=mt[gt];ce(Y,V,A,Lt)}st&&Tt.render(A);for(let gt=0,St=mt.length;gt<St;gt++){let Lt=mt[gt];tn(m,A,Lt,Lt.viewport)}}else V.length>0&&ce(Y,V,A,z),st&&Tt.render(A),tn(m,A,z);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,z),le.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(g=y[y.length-1],ct===!0&&it.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Kt(A,z,q,Y){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Z.intersectsSprite(A)){Y&&Nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);let gt=j.update(A),St=A.material;St.visible&&m.push(A,gt,St,q,Nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Z.intersectsObject(A))){let gt=j.update(A),St=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Nt.copy(A.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Nt.copy(gt.boundingSphere.center)),Nt.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(St)){let Lt=gt.groups;for(let Jt=0,te=Lt.length;Jt<te;Jt++){let Bt=Lt[Jt],ee=St[Bt.materialIndex];ee&&ee.visible&&m.push(A,gt,ee,q,Nt.z,Bt)}}else St.visible&&m.push(A,gt,St,q,Nt.z,null)}}let mt=A.children;for(let gt=0,St=mt.length;gt<St;gt++)Kt(mt[gt],z,q,Y)}function tn(A,z,q,Y){let V=A.opaque,mt=A.transmissive,gt=A.transparent;g.setupLightsView(q),ct===!0&&it.setGlobalState(x.clippingPlanes,q),Y&&dt.viewport(P.copy(Y)),V.length>0&&Le(V,z,q),mt.length>0&&Le(mt,z,q),gt.length>0&&Le(gt,z,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ce(A,z,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Y.id]===void 0&&(g.state.transmissionRenderTarget[Y.id]=new Kn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Tr:vr,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let mt=g.state.transmissionRenderTarget[Y.id],gt=Y.viewport||P;mt.setSize(gt.z,gt.w);let St=x.getRenderTarget();x.setRenderTarget(mt),x.getClearColor(F),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),st&&Tt.render(q);let Lt=x.toneMapping;x.toneMapping=Zr;let Jt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),g.setupLightsView(Y),ct===!0&&it.setGlobalState(x.clippingPlanes,Y),Le(A,q,Y),R.updateMultisampleRenderTarget(mt),R.updateRenderTargetMipmap(mt),at.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Bt=0,ee=z.length;Bt<ee;Bt++){let xe=z[Bt],ye=xe.object,rn=xe.geometry,Me=xe.material,Gt=xe.group;if(Me.side===gi&&ye.layers.test(Y.layers)){let ar=Me.side;Me.side=Rn,Me.needsUpdate=!0,cn(ye,q,Y,rn,Me,Gt),Me.side=ar,Me.needsUpdate=!0,te=!0}}te===!0&&(R.updateMultisampleRenderTarget(mt),R.updateRenderTargetMipmap(mt))}x.setRenderTarget(St),x.setClearColor(F,W),Jt!==void 0&&(Y.viewport=Jt),x.toneMapping=Lt}function Le(A,z,q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let V=0,mt=A.length;V<mt;V++){let gt=A[V],St=gt.object,Lt=gt.geometry,Jt=Y===null?gt.material:Y,te=gt.group;St.layers.test(q.layers)&&cn(St,z,q,Lt,Jt,te)}}function cn(A,z,q,Y,V,mt){A.onBeforeRender(x,z,q,Y,V,mt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(x,z,q,Y,A,mt),V.transparent===!0&&V.side===gi&&V.forceSinglePass===!1?(V.side=Rn,V.needsUpdate=!0,x.renderBufferDirect(q,z,Y,V,A,mt),V.side=Jr,V.needsUpdate=!0,x.renderBufferDirect(q,z,Y,V,A,mt),V.side=gi):x.renderBufferDirect(q,z,Y,V,A,mt),A.onAfterRender(x,z,q,Y,V,mt)}function Ae(A,z,q){z.isScene!==!0&&(z=qt);let Y=wt.get(A),V=g.state.lights,mt=g.state.shadowsArray,gt=V.state.version,St=k.getParameters(A,V.state,mt,z,q),Lt=k.getProgramCacheKey(St),Jt=Y.programs;Y.environment=A.isMeshStandardMaterial?z.environment:null,Y.fog=z.fog,Y.envMap=(A.isMeshStandardMaterial?X:T).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Jt===void 0&&(A.addEventListener("dispose",$t),Jt=new Map,Y.programs=Jt);let te=Jt.get(Lt);if(te!==void 0){if(Y.currentProgram===te&&Y.lightsStateVersion===gt)return ve(A,St),te}else St.uniforms=k.getUniforms(A),A.onBeforeCompile(St,x),te=k.acquireProgram(St,Lt),Jt.set(Lt,te),Y.uniforms=St.uniforms;let Bt=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=it.uniform),ve(A,St),Y.needsLights=Fn(A),Y.lightsStateVersion=gt,Y.needsLights&&(Bt.ambientLightColor.value=V.state.ambient,Bt.lightProbe.value=V.state.probe,Bt.directionalLights.value=V.state.directional,Bt.directionalLightShadows.value=V.state.directionalShadow,Bt.spotLights.value=V.state.spot,Bt.spotLightShadows.value=V.state.spotShadow,Bt.rectAreaLights.value=V.state.rectArea,Bt.ltc_1.value=V.state.rectAreaLTC1,Bt.ltc_2.value=V.state.rectAreaLTC2,Bt.pointLights.value=V.state.point,Bt.pointLightShadows.value=V.state.pointShadow,Bt.hemisphereLights.value=V.state.hemi,Bt.directionalShadowMap.value=V.state.directionalShadowMap,Bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Bt.spotShadowMap.value=V.state.spotShadowMap,Bt.spotLightMatrix.value=V.state.spotLightMatrix,Bt.spotLightMap.value=V.state.spotLightMap,Bt.pointShadowMap.value=V.state.pointShadowMap,Bt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=te,Y.uniformsList=null,te}function Ce(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Po.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function ve(A,z){let q=wt.get(A);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function ri(A,z,q,Y,V){z.isScene!==!0&&(z=qt),R.resetTextureUnits();let mt=z.fog,gt=Y.isMeshStandardMaterial?z.environment:null,St=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Go,Lt=(Y.isMeshStandardMaterial?X:T).get(Y.envMap||gt),Jt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,te=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Bt=!!q.morphAttributes.position,ee=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color,ye=Zr;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ye=x.toneMapping);let rn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=rn!==void 0?rn.length:0,Gt=wt.get(Y),ar=g.state.lights;if(ct===!0&&(vt===!0||A!==M)){let pi=A===M&&Y.id===S;it.setState(Y,A,pi)}let Se=!1;Y.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ar.state.version||Gt.outputColorSpace!==St||V.isBatchedMesh&&Gt.batching===!1||!V.isBatchedMesh&&Gt.batching===!0||V.isBatchedMesh&&Gt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Gt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Gt.instancing===!1||!V.isInstancedMesh&&Gt.instancing===!0||V.isSkinnedMesh&&Gt.skinning===!1||!V.isSkinnedMesh&&Gt.skinning===!0||V.isInstancedMesh&&Gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Gt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Gt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Gt.instancingMorph===!1&&V.morphTexture!==null||Gt.envMap!==Lt||Y.fog===!0&&Gt.fog!==mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==it.numPlanes||Gt.numIntersection!==it.numIntersection)||Gt.vertexAlphas!==Jt||Gt.vertexTangents!==te||Gt.morphTargets!==Bt||Gt.morphNormals!==ee||Gt.morphColors!==xe||Gt.toneMapping!==ye||Gt.morphTargetsCount!==Me)&&(Se=!0):(Se=!0,Gt.__version=Y.version);let Ci=Gt.currentProgram;Se===!0&&(Ci=Ae(Y,z,V));let ro=!1,si=!1,va=!1,Fe=Ci.getUniforms(),Hi=Gt.uniforms;if(dt.useProgram(Ci.program)&&(ro=!0,si=!0,va=!0),Y.id!==S&&(S=Y.id,si=!0),ro||M!==A){dt.buffers.depth.getReversed()?(ht.copy(A.projectionMatrix),Xv(ht),qv(ht),Fe.setValue(I,"projectionMatrix",ht)):Fe.setValue(I,"projectionMatrix",A.projectionMatrix),Fe.setValue(I,"viewMatrix",A.matrixWorldInverse);let Fr=Fe.map.cameraPosition;Fr!==void 0&&Fr.setValue(I,Dt.setFromMatrixPosition(A.matrixWorld)),B.logarithmicDepthBuffer&&Fe.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Fe.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,si=!0,va=!0)}if(V.isSkinnedMesh){Fe.setOptional(I,V,"bindMatrix"),Fe.setOptional(I,V,"bindMatrixInverse");let pi=V.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),Fe.setValue(I,"boneTexture",pi.boneTexture,R))}V.isBatchedMesh&&(Fe.setOptional(I,V,"batchingTexture"),Fe.setValue(I,"batchingTexture",V._matricesTexture,R),Fe.setOptional(I,V,"batchingIdTexture"),Fe.setValue(I,"batchingIdTexture",V._indirectTexture,R),Fe.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&Fe.setValue(I,"batchingColorTexture",V._colorsTexture,R));let ya=q.morphAttributes;if((ya.position!==void 0||ya.normal!==void 0||ya.color!==void 0)&&Pt.update(V,q,Ci),(si||Gt.receiveShadow!==V.receiveShadow)&&(Gt.receiveShadow=V.receiveShadow,Fe.setValue(I,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Hi.envMap.value=Lt,Hi.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&z.environment!==null&&(Hi.envMapIntensity.value=z.environmentIntensity),si&&(Fe.setValue(I,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&Oe(Hi,va),mt&&Y.fog===!0&&K.refreshFogUniforms(Hi,mt),K.refreshMaterialUniforms(Hi,Y,G,$,g.state.transmissionRenderTarget[A.id]),Po.upload(I,Ce(Gt),Hi,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Po.upload(I,Ce(Gt),Hi,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Fe.setValue(I,"center",V.center),Fe.setValue(I,"modelViewMatrix",V.modelViewMatrix),Fe.setValue(I,"normalMatrix",V.normalMatrix),Fe.setValue(I,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let pi=Y.uniformsGroups;for(let Fr=0,Br=pi.length;Fr<Br;Fr++){let dm=pi[Fr];U.update(dm,Ci),U.bind(dm,Ci)}}return Ci}function Oe(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Fn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,z,q){wt.get(A.texture).__webglTexture=z,wt.get(A.depthTexture).__webglTexture=q;let Y=wt.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,z){let q=wt.get(A);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,q=0){C=A,b=z,w=q;let Y=!0,V=null,mt=!1,gt=!1;if(A){let Lt=wt.get(A);if(Lt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Lt.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Lt.__hasExternalTextures)R.rebindTextures(A,wt.get(A.texture).__webglTexture,wt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Bt=A.depthTexture;if(Lt.__boundDepthTexture!==Bt){if(Bt!==null&&wt.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Jt=A.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(gt=!0);let te=wt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(te[z])?V=te[z][q]:V=te[z],mt=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?V=wt.get(A).__webglMultisampledFramebuffer:Array.isArray(te)?V=te[q]:V=te,P.copy(A.viewport),D.copy(A.scissor),O=A.scissorTest}else P.copy(ft).multiplyScalar(G).floor(),D.copy(Ut).multiplyScalar(G).floor(),O=jt;if(dt.bindFramebuffer(I.FRAMEBUFFER,V)&&Y&&dt.drawBuffers(A,V),dt.viewport(P),dt.scissor(D),dt.setScissorTest(O),mt){let Lt=wt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,q)}else if(gt){let Lt=wt.get(A.texture),Jt=z||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.__webglTexture,q||0,Jt)}S=-1},this.readRenderTargetPixels=function(A,z,q,Y,V,mt,gt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){dt.bindFramebuffer(I.FRAMEBUFFER,St);try{let Lt=A.texture,Jt=Lt.format,te=Lt.type;if(!B.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-Y&&q>=0&&q<=A.height-V&&I.readPixels(z,q,Y,V,Ht.convert(Jt),Ht.convert(te),mt)}finally{let Lt=C!==null?wt.get(C).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(A,z,q,Y,V,mt,gt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){let Lt=A.texture,Jt=Lt.format,te=Lt.type;if(!B.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=A.width-Y&&q>=0&&q<=A.height-V){dt.bindFramebuffer(I.FRAMEBUFFER,St);let Bt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Bt),I.bufferData(I.PIXEL_PACK_BUFFER,mt.byteLength,I.STREAM_READ),I.readPixels(z,q,Y,V,Ht.convert(Jt),Ht.convert(te),0);let ee=C!==null?wt.get(C).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,ee);let xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Wv(I,xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Bt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,mt),I.deleteBuffer(Bt),I.deleteSync(xe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,z=null,q=0){A.isTexture!==!0&&(Pa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,A=arguments[1]);let Y=Math.pow(2,-q),V=Math.floor(A.image.width*Y),mt=Math.floor(A.image.height*Y),gt=z!==null?z.x:0,St=z!==null?z.y:0;R.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,gt,St,V,mt),dt.unbindTexture()},this.copyTextureToTexture=function(A,z,q=null,Y=null,V=0){A.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],z=arguments[2],V=arguments[3]||0,q=null);let mt,gt,St,Lt,Jt,te,Bt,ee,xe,ye=A.isCompressedTexture?A.mipmaps[V]:A.image;q!==null?(mt=q.max.x-q.min.x,gt=q.max.y-q.min.y,St=q.isBox3?q.max.z-q.min.z:1,Lt=q.min.x,Jt=q.min.y,te=q.isBox3?q.min.z:0):(mt=ye.width,gt=ye.height,St=ye.depth||1,Lt=0,Jt=0,te=0),Y!==null?(Bt=Y.x,ee=Y.y,xe=Y.z):(Bt=0,ee=0,xe=0);let rn=Ht.convert(z.format),Me=Ht.convert(z.type),Gt;z.isData3DTexture?(R.setTexture3D(z,0),Gt=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(R.setTexture2DArray(z,0),Gt=I.TEXTURE_2D_ARRAY):(R.setTexture2D(z,0),Gt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let ar=I.getParameter(I.UNPACK_ROW_LENGTH),Se=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ci=I.getParameter(I.UNPACK_SKIP_PIXELS),ro=I.getParameter(I.UNPACK_SKIP_ROWS),si=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Jt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,te);let va=A.isDataArrayTexture||A.isData3DTexture,Fe=z.isDataArrayTexture||z.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Hi=wt.get(A),ya=wt.get(z),pi=wt.get(Hi.__renderTarget),Fr=wt.get(ya.__renderTarget);dt.bindFramebuffer(I.READ_FRAMEBUFFER,pi.__webglFramebuffer),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let Br=0;Br<St;Br++)va&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(A).__webglTexture,V,te+Br),A.isDepthTexture?(Fe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(z).__webglTexture,V,xe+Br),I.blitFramebuffer(Lt,Jt,mt,gt,Bt,ee,mt,gt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Fe?I.copyTexSubImage3D(Gt,V,Bt,ee,xe+Br,Lt,Jt,mt,gt):I.copyTexSubImage2D(Gt,V,Bt,ee,xe+Br,Lt,Jt,mt,gt);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Fe?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Gt,V,Bt,ee,xe,mt,gt,St,rn,Me,ye.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(Gt,V,Bt,ee,xe,mt,gt,St,rn,ye.data):I.texSubImage3D(Gt,V,Bt,ee,xe,mt,gt,St,rn,Me,ye):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,V,Bt,ee,mt,gt,rn,Me,ye.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,V,Bt,ee,ye.width,ye.height,rn,ye.data):I.texSubImage2D(I.TEXTURE_2D,V,Bt,ee,mt,gt,rn,Me,ye);I.pixelStorei(I.UNPACK_ROW_LENGTH,ar),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Se),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ci),I.pixelStorei(I.UNPACK_SKIP_ROWS,ro),I.pixelStorei(I.UNPACK_SKIP_IMAGES,si),V===0&&z.generateMipmaps&&I.generateMipmap(Gt),dt.unbindTexture()},this.copyTextureToTexture3D=function(A,z,q=null,Y=null,V=0){return A.isTexture!==!0&&(Pa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],z=arguments[3],V=arguments[4]||0),Pa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,z,q,Y,V)},this.initRenderTarget=function(A){wt.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),dt.unbindTexture()},this.resetState=function(){b=0,w=0,C=null,dt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Nc=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kn=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Af,this.updateRanges=[],this.version=0,this.uuid=_r()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_r()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_r()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new N,za=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Te(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),n=Te(n,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ka=class extends Mr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yo,Ta=new N,Mo=new N,So=new N,bo=new ot,Ea=new ot,Y0=new Re,hc=new N,Aa=new N,uc=new N,f0=new ot,Ou=new ot,d0=new ot,Fc=class extends $e{constructor(t=new ka){if(super(),this.isSprite=!0,this.type="Sprite",yo===void 0){yo=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oc(e,5);yo.setIndex([0,1,2,0,2,3]),yo.setAttribute("position",new za(n,3,0,!1)),yo.setAttribute("uv",new za(n,2,3,!1))}this.geometry=yo,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mo.setFromMatrixScale(this.matrixWorld),Y0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),So.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mo.multiplyScalar(-So.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;fc(hc.set(-.5,-.5,0),So,o,Mo,i,s),fc(Aa.set(.5,-.5,0),So,o,Mo,i,s),fc(uc.set(.5,.5,0),So,o,Mo,i,s),f0.set(0,0),Ou.set(1,0),d0.set(1,1);let a=t.ray.intersectTriangle(hc,Aa,uc,!1,Ta);if(a===null&&(fc(Aa.set(-.5,.5,0),So,o,Mo,i,s),Ou.set(0,1),a=t.ray.intersectTriangle(hc,uc,Aa,!1,Ta),a===null))return;let l=t.ray.origin.distanceTo(Ta);l<t.near||l>t.far||e.push({distance:l,point:Ta.clone(),uv:qr.getInterpolation(Ta,hc,Aa,uc,f0,Ou,d0,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function fc(r,t,e,n,i,s){bo.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Ea.x=s*bo.x-i*bo.y,Ea.y=i*bo.x+s*bo.y):Ea.copy(bo),r.copy(t),r.x+=Ea.x,r.y+=Ea.y,r.applyMatrix4(Y0)}var Va=class extends Jn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=li,h=li,f,d){super(null,o,a,l,c,h,i,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ha=class extends Ze{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wo=new Re,p0=new Re,dc=[],m0=new yr,kb=new Re,Ca=new se,Ra=new Ui,Sr=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wo),m0.copy(t.boundingBox).applyMatrix4(wo),this.boundingBox.union(m0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wo),Ra.copy(t.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,wo),p0.multiplyMatrices(n,wo),Ca.matrixWorld=p0,Ca.raycast(t,dc);for(let o=0,a=dc.length;o<a;o++){let l=dc[o];l.instanceId=s,l.object=this,e.push(l)}dc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Va(new Float32Array(i*this.count),i,this.count,bd,Xi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var br=class extends Jn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,u=(o-h)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ot:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,i=[],s=[],o=[],a=new N,l=new Re;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gn(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(gn(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ga=class extends vi{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xf=class extends Ga{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,i(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var pc=new N,Fu=new Cd,Bu=new Cd,zu=new Cd,qf=class extends vi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(pc.subVectors(i[0],i[1]).add(i[0]),c=pc);let f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(pc.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=pc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Fu.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,_,m),Bu.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,_,m),zu.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Fu.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Bu.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),zu.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Fu.calc(l),Bu.calc(l),zu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function g0(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Vb(r,t){let e=1-r;return e*e*t}function Hb(r,t){return 2*(1-r)*r*t}function Gb(r,t){return r*r*t}function Da(r,t,e,n){return Vb(r,t)+Hb(r,e)+Gb(r,n)}function Wb(r,t){let e=1-r;return e*e*e*t}function Xb(r,t){let e=1-r;return 3*e*e*r*t}function qb(r,t){return 3*(1-r)*r*r*t}function Yb(r,t){return r*r*r*t}function Ua(r,t,e,n,i){return Wb(r,t)+Xb(r,e)+qb(r,n)+Yb(r,i)}var Bc=class extends vi{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ua(t,i.x,s.x,o.x,a.x),Ua(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yf=class extends vi{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ua(t,i.x,s.x,o.x,a.x),Ua(t,i.y,s.y,o.y,a.y),Ua(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zc=class extends vi{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zf=class extends vi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kc=class extends vi{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Da(t,i.x,s.x,o.x),Da(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$f=class extends vi{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Da(t,i.x,s.x,o.x),Da(t,i.y,s.y,o.y),Da(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vc=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(g0(a,l.x,c.x,h.x,f.x),g0(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},Jf=Object.freeze({__proto__:null,ArcCurve:Xf,CatmullRomCurve3:qf,CubicBezierCurve:Bc,CubicBezierCurve3:Yf,EllipseCurve:Ga,LineCurve:zc,LineCurve3:Zf,QuadraticBezierCurve:kc,QuadraticBezierCurve3:$f,SplineCurve:Vc}),Kf=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Jf[i.type]().fromJSON(i))}return this}},Wa=class extends Kf{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new zc(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new kc(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Bc(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new Ga(t,e,n,i,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ts=class r extends He{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=gn(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,f=new N,d=new ot,u=new N,p=new N,_=new N,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,u.x=g*1,u.y=-m,u.z=g*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,u.x=g*1,u.y=-m,u.z=g*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(p)}for(let v=0;v<=e;v++){let y=n+v*h*i,x=Math.sin(y),E=Math.cos(y);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*x,f.y=t[b].y,f.z=t[b].x*E,o.push(f.x,f.y,f.z),d.x=v/e,d.y=b/(t.length-1),a.push(d.x,d.y);let w=l[3*b+0]*x,C=l[3*b+1],S=l[3*b+0]*E;c.push(w,C,S)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let x=y+v*t.length,E=x,b=x+t.length,w=x+t.length+1,C=x+1;s.push(E,b,C),s.push(w,C,b)}this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Hc=class r extends Ts{constructor(t=1,e=1,n=4,i=8){let s=new Wa;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},Gc=class r extends He{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new N,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ko=class r extends He{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],d=[],u=[],p=0,_=[],m=n/2,g=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(u,2));function v(){let x=new N,E=new N,b=0,w=(e-t)/n;for(let C=0;C<=s;C++){let S=[],M=C/s,P=M*(e-t)+t;for(let D=0;D<=i;D++){let O=D/i,F=O*l+a,W=Math.sin(F),H=Math.cos(F);E.x=P*W,E.y=-M*n+m,E.z=P*H,f.push(E.x,E.y,E.z),x.set(W,w,H).normalize(),d.push(x.x,x.y,x.z),u.push(O,1-M),S.push(p++)}_.push(S)}for(let C=0;C<i;C++)for(let S=0;S<s;S++){let M=_[S][C],P=_[S+1][C],D=_[S+1][C+1],O=_[S][C+1];(t>0||S!==0)&&(h.push(M,P,O),b+=3),(e>0||S!==s-1)&&(h.push(P,D,O),b+=3)}c.addGroup(g,b,0),g+=b}function y(x){let E=p,b=new ot,w=new N,C=0,S=x===!0?t:e,M=x===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,m*M,0),d.push(0,M,0),u.push(.5,.5),p++;let P=p;for(let D=0;D<=i;D++){let F=D/i*l+a,W=Math.cos(F),H=Math.sin(F);w.x=S*H,w.y=m*M,w.z=S*W,f.push(w.x,w.y,w.z),d.push(0,M,0),b.x=W*.5+.5,b.y=H*.5*M+.5,u.push(b.x,b.y),p++}for(let D=0;D<i;D++){let O=E+D,F=P+D;x===!0?h.push(F,F+1,O):h.push(F+1,F,O),C+=3}c.addGroup(g,C,x===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jf=class r extends He{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new N,x=new N,E=new N;for(let b=0;b<e.length;b+=3)u(e[b+0],y),u(e[b+1],x),u(e[b+2],E),l(y,x,E,v)}function l(v,y,x,E){let b=E+1,w=[];for(let C=0;C<=b;C++){w[C]=[];let S=v.clone().lerp(x,C/b),M=y.clone().lerp(x,C/b),P=b-C;for(let D=0;D<=P;D++)D===0&&C===b?w[C][D]=S:w[C][D]=S.clone().lerp(M,D/P)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){let M=Math.floor(S/2);S%2===0?(d(w[C][M+1]),d(w[C+1][M]),d(w[C][M])):(d(w[C][M+1]),d(w[C+1][M+1]),d(w[C+1][M]))}}function c(v){let y=new N;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(v),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){let v=new N;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];let x=m(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;o.push(x,1-E)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let y=o[v+0],x=o[v+2],E=o[v+4],b=Math.max(y,x,E),w=Math.min(y,x,E);b>.9&&w<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function u(v,y){let x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function p(){let v=new N,y=new N,x=new N,E=new N,b=new ot,w=new ot,C=new ot;for(let S=0,M=0;S<s.length;S+=9,M+=6){v.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(v).add(y).add(x).divideScalar(3);let P=m(E);_(b,M+0,v,P),_(w,M+2,y,P),_(C,M+4,x,P)}}function _(v,y,x,E){E<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Vo=class extends Wa{constructor(t){super(t),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Wa().fromJSON(i))}return this}},Zb={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Z0(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,f,d,u;if(n&&(s=Qb(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let p=e;p<i;p+=e)f=r[p],d=r[p+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Xa(s,o,e,a,l,u,0),o}};function Z0(r,t,e,n,i){let s,o;if(i===hw(r,t,e,n)>0)for(s=t;s<e;s+=n)o=_0(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=_0(s,r[s],r[s+1],o);return o&&Qc(o,o.next)&&(Ya(o),o=o.next),o}function Es(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Qc(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xa(r,t,e,n,i,s,o){if(!r)return;!o&&s&&rw(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?Jb(r,n,i,s):$b(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Ya(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Kb(Es(r),t,e),Xa(r,t,e,n,i,s,2)):o===2&&jb(r,t,e,n,i,s):Xa(Es(r),t,e,n,i,s,1);break}}}function $b(r){let t=r.prev,e=r,n=r.next;if(Ve(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,u=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Eo(i,a,s,l,o,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Jb(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Ve(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,f=s.y,d=o.y,u=a<l?a<c?a:c:l<c?l:c,p=h<f?h<d?h:d:f<d?f:d,_=a>l?a>c?a:c:l>c?l:c,m=h>f?h>d?h:d:f>d?f:d,g=Qf(u,p,t,e,n),v=Qf(_,m,t,e,n),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=g&&x&&x.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Eo(a,h,l,f,c,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=u&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&Eo(a,h,l,f,c,d,x.x,x.y)&&Ve(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=_&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Eo(a,h,l,f,c,d,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=u&&x.x<=_&&x.y>=p&&x.y<=m&&x!==i&&x!==o&&Eo(a,h,l,f,c,d,x.x,x.y)&&Ve(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Kb(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!Qc(i,s)&&$0(i,n,n.next,s)&&qa(i,s)&&qa(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Ya(n),Ya(n.next),n=r=s),n=n.next}while(n!==r);return Es(n)}function jb(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&aw(o,a)){let l=J0(o,a);o=Es(o,o.next),l=Es(l,l.next),Xa(o,t,e,n,i,s,0),Xa(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Qb(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Z0(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(ow(c));for(i.sort(tw),s=0;s<i.length;s++)e=ew(i[s],e);return e}function tw(r,t){return r.x-t.x}function ew(r,t){let e=nw(r,t);if(!e)return t;let n=J0(e,r);return Es(n,n.next),Es(e,e.next)}function nw(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,f;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Eo(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),qa(e,r)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&iw(i,e)))&&(i=e,h=f)),e=e.next;while(e!==a);return i}function iw(r,t){return Ve(r.prev,r,t.prev)<0&&Ve(t.next,r,r.next)<0}function rw(r,t,e,n){let i=r;do i.z===0&&(i.z=Qf(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,sw(i)}function sw(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function Qf(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function ow(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Eo(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function aw(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!lw(r,t)&&(qa(r,t)&&qa(t,r)&&cw(r,t)&&(Ve(r.prev,r,t.prev)||Ve(r,t.prev,t))||Qc(r,t)&&Ve(r.prev,r,r.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Qc(r,t){return r.x===t.x&&r.y===t.y}function $0(r,t,e,n){let i=gc(Ve(r,t,e)),s=gc(Ve(r,t,n)),o=gc(Ve(e,n,r)),a=gc(Ve(e,n,t));return!!(i!==s&&o!==a||i===0&&mc(r,e,t)||s===0&&mc(r,n,t)||o===0&&mc(e,r,n)||a===0&&mc(e,t,n))}function mc(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function gc(r){return r>0?1:r<0?-1:0}function lw(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&$0(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function qa(r,t){return Ve(r.prev,r,r.next)<0?Ve(r,t,r.next)>=0&&Ve(r,r.prev,t)>=0:Ve(r,t,r.prev)<0||Ve(r,r.next,t)<0}function cw(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function J0(r,t){let e=new td(r.i,r.x,r.y),n=new td(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function _0(r,t,e,n){let i=new td(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ya(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function td(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hw(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var $r=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];x0(t),v0(n,t);let o=t.length;e.forEach(x0);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,v0(n,e[l]);let a=Zb.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function x0(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function v0(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Wc=class r extends He{constructor(t=new Vo([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:uw,y,x=!1,E,b,w,C;g&&(y=g.getSpacedPoints(h),x=!0,d=!1,E=g.computeFrenetFrames(h,!1),b=new N,w=new N,C=new N),d||(m=0,u=0,p=0,_=0);let S=a.extractPoints(c),M=S.shape,P=S.holes;if(!$r.isClockWise(M)){M=M.reverse();for(let st=0,rt=P.length;st<rt;st++){let I=P[st];$r.isClockWise(I)&&(P[st]=I.reverse())}}let O=$r.triangulateShape(M,P),F=M;for(let st=0,rt=P.length;st<rt;st++){let I=P[st];M=M.concat(I)}function W(st,rt,I){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(rt,I)}let H=M.length,$=O.length;function G(st,rt,I){let At,at,B,dt=st.x-rt.x,kt=st.y-rt.y,wt=I.x-st.x,R=I.y-st.y,T=dt*dt+kt*kt,X=dt*R-kt*wt;if(Math.abs(X)>Number.EPSILON){let Q=Math.sqrt(T),nt=Math.sqrt(wt*wt+R*R),j=rt.x-kt/Q,k=rt.y+dt/Q,K=I.x-R/nt,et=I.y+wt/nt,yt=((K-j)*R-(et-k)*wt)/(dt*R-kt*wt);At=j+dt*yt-st.x,at=k+kt*yt-st.y;let it=At*At+at*at;if(it<=2)return new ot(At,at);B=Math.sqrt(it/2)}else{let Q=!1;dt>Number.EPSILON?wt>Number.EPSILON&&(Q=!0):dt<-Number.EPSILON?wt<-Number.EPSILON&&(Q=!0):Math.sign(kt)===Math.sign(R)&&(Q=!0),Q?(At=-kt,at=dt,B=Math.sqrt(T)):(At=dt,at=kt,B=Math.sqrt(T/2))}return new ot(At/B,at/B)}let lt=[];for(let st=0,rt=F.length,I=rt-1,At=st+1;st<rt;st++,I++,At++)I===rt&&(I=0),At===rt&&(At=0),lt[st]=G(F[st],F[I],F[At]);let L=[],ft,Ut=lt.concat();for(let st=0,rt=P.length;st<rt;st++){let I=P[st];ft=[];for(let At=0,at=I.length,B=at-1,dt=At+1;At<at;At++,B++,dt++)B===at&&(B=0),dt===at&&(dt=0),ft[At]=G(I[At],I[B],I[dt]);L.push(ft),Ut=Ut.concat(ft)}for(let st=0;st<m;st++){let rt=st/m,I=u*Math.cos(rt*Math.PI/2),At=p*Math.sin(rt*Math.PI/2)+_;for(let at=0,B=F.length;at<B;at++){let dt=W(F[at],lt[at],At);ht(dt.x,dt.y,-I)}for(let at=0,B=P.length;at<B;at++){let dt=P[at];ft=L[at];for(let kt=0,wt=dt.length;kt<wt;kt++){let R=W(dt[kt],ft[kt],At);ht(R.x,R.y,-I)}}}let jt=p+_;for(let st=0;st<H;st++){let rt=d?W(M[st],Ut[st],jt):M[st];x?(w.copy(E.normals[0]).multiplyScalar(rt.x),b.copy(E.binormals[0]).multiplyScalar(rt.y),C.copy(y[0]).add(w).add(b),ht(C.x,C.y,C.z)):ht(rt.x,rt.y,0)}for(let st=1;st<=h;st++)for(let rt=0;rt<H;rt++){let I=d?W(M[rt],Ut[rt],jt):M[rt];x?(w.copy(E.normals[st]).multiplyScalar(I.x),b.copy(E.binormals[st]).multiplyScalar(I.y),C.copy(y[st]).add(w).add(b),ht(C.x,C.y,C.z)):ht(I.x,I.y,f/h*st)}for(let st=m-1;st>=0;st--){let rt=st/m,I=u*Math.cos(rt*Math.PI/2),At=p*Math.sin(rt*Math.PI/2)+_;for(let at=0,B=F.length;at<B;at++){let dt=W(F[at],lt[at],At);ht(dt.x,dt.y,f+I)}for(let at=0,B=P.length;at<B;at++){let dt=P[at];ft=L[at];for(let kt=0,wt=dt.length;kt<wt;kt++){let R=W(dt[kt],ft[kt],At);x?ht(R.x,R.y+y[h-1].y,y[h-1].x+I):ht(R.x,R.y,f+I)}}}Z(),ct();function Z(){let st=i.length/3;if(d){let rt=0,I=H*rt;for(let At=0;At<$;At++){let at=O[At];bt(at[2]+I,at[1]+I,at[0]+I)}rt=h+m*2,I=H*rt;for(let At=0;At<$;At++){let at=O[At];bt(at[0]+I,at[1]+I,at[2]+I)}}else{for(let rt=0;rt<$;rt++){let I=O[rt];bt(I[2],I[1],I[0])}for(let rt=0;rt<$;rt++){let I=O[rt];bt(I[0]+H*h,I[1]+H*h,I[2]+H*h)}}n.addGroup(st,i.length/3-st,0)}function ct(){let st=i.length/3,rt=0;vt(F,rt),rt+=F.length;for(let I=0,At=P.length;I<At;I++){let at=P[I];vt(at,rt),rt+=at.length}n.addGroup(st,i.length/3-st,1)}function vt(st,rt){let I=st.length;for(;--I>=0;){let At=I,at=I-1;at<0&&(at=st.length-1);for(let B=0,dt=h+m*2;B<dt;B++){let kt=H*B,wt=H*(B+1),R=rt+At+kt,T=rt+at+kt,X=rt+at+wt,Q=rt+At+wt;Dt(R,T,X,Q)}}}function ht(st,rt,I){l.push(st),l.push(rt),l.push(I)}function bt(st,rt,I){Nt(st),Nt(rt),Nt(I);let At=i.length/3,at=v.generateTopUV(n,i,At-3,At-2,At-1);qt(at[0]),qt(at[1]),qt(at[2])}function Dt(st,rt,I,At){Nt(st),Nt(rt),Nt(At),Nt(rt),Nt(I),Nt(At);let at=i.length/3,B=v.generateSideWallUV(n,i,at-6,at-3,at-2,at-1);qt(B[0]),qt(B[1]),qt(B[3]),qt(B[1]),qt(B[2]),qt(B[3])}function Nt(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function qt(st){s.push(st.x),s.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fw(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Jf[i.type]().fromJSON(i)),new r(n,t.options)}},uw={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(s,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],p=t[i*3+2],_=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-f),new ot(d,1-p),new ot(_,1-g)]:[new ot(a,1-l),new ot(h,1-f),new ot(u,1-p),new ot(m,1-g)]}};function fw(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xc=class r extends jf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var qc=class r extends He{constructor(t=new Vo([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new oe(i,3)),this.setAttribute("normal",new oe(s,3)),this.setAttribute("uv",new oe(o,2));function c(h){let f=i.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;$r.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];$r.isClockWise(v)===!0&&(p[m]=v.reverse())}let _=$r.triangulateShape(u,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];u=u.concat(v)}for(let m=0,g=u.length;m<g;m++){let v=u[m];i.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=_.length;m<g;m++){let v=_[m],y=v[0]+f,x=v[1]+f,E=v[2]+f;n.push(y,x,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return dw(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function dw(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var Ni=class r extends He{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new N,d=new N,u=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let b=E/e;f.x=-t*Math.cos(i+b*s)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(i+b*s)*Math.sin(o+y*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(b+x,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let y=h[g][v+1],x=h[g][v],E=h[g+1][v],b=h[g+1][v+1];(g!==0||o>0)&&u.push(y,x,b),(g!==n-1||l<Math.PI)&&u.push(x,E,b)}this.setIndex(u),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var As=class r extends He{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new N,f=new N,d=new N;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){let _=p/i*s,m=u/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){let _=(i+1)*u+p-1,m=(i+1)*(u-1)+p-1,g=(i+1)*(u-1)+p,v=(i+1)*u+p;o.push(_,m,v),o.push(m,g,v)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var jr=class extends Mr{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Ot(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ed=class extends Mr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=O0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qr=class extends ed{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function _c(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function pw(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ho=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nd=class extends Ho{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xm,endingEnd:xm}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case vm:s=t,a=2*e-n;break;case ym:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vm:o=t,l=2*n-e;break;case ym:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,y=(-1-u)*m+(1.5+u)*_+.5*p,x=u*m-u*_;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+v*o[c+E]+y*o[l+E]+x*o[f+E];return s}},id=class extends Ho{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},rd=class extends Ho{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Oi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_c(e,this.TimeBufferType),this.values=_c(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_c(t.times,Array),values:_c(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new id(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case bc:e=this.InterpolantFactoryMethodDiscrete;break;case Ef:e=this.InterpolantFactoryMethodLinear;break;case au:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bc;case this.InterpolantFactoryMethodLinear:return Ef;case this.InterpolantFactoryMethodSmooth:return au}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&pw(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===au,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Ef;var Cs=class extends Oi{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=bc;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends Oi{};sd.prototype.ValueTypeName="color";var od=class extends Oi{};od.prototype.ValueTypeName="number";var ad=class extends Ho{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)qi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Yc=class extends Oi{InterpolantFactoryMethodLinear(t){return new ad(this.times,this.values,this.getValueSize(),t)}};Yc.prototype.ValueTypeName="quaternion";Yc.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Oi{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=bc;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ld=class extends Oi{};ld.prototype.ValueTypeName="vector";var cd=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null}}},mw=new cd,hd=class{constructor(t){this.manager=t!==void 0?t:mw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hd.DEFAULT_MATERIAL_NAME="__DEFAULT";var ud=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var ku=new Re,y0=new N,M0=new N,fd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ba,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;y0.setFromMatrixPosition(t.matrixWorld),e.position.copy(y0),M0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(M0),e.updateMatrixWorld(),ku.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ku)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var dd=class extends fd{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends ud{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new dd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rd="\\[\\]\\.:\\/",gw=new RegExp("["+Rd+"]","g"),Pd="[^"+Rd+"]",_w="[^"+Rd.replace("\\.","")+"]",xw=/((?:WC+[\/:])*)/.source.replace("WC",Pd),vw=/(WCOD+)?/.source.replace("WCOD",_w),yw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),Mw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),Sw=new RegExp("^"+xw+vw+yw+Mw+"$"),bw=["material","materials","bones","map"],pd=class{constructor(t,e,n){let i=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gw,"")}static parseTrackName(t){let e=Sw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);bw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=pd;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pA=new Float32Array(1);var S0=new Re,Zc=class{constructor(t,e,n=0,i=1/0){this.ray=new Rc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return S0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(S0),this}intersectObject(t,e=!0,n=[]){return md(t,this,n,e),n.sort(b0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)md(t[i],this,n,e);return n.sort(b0),n}};function b0(r,t){return r.distance-t.distance}function md(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)md(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Er(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function rg(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var ei={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},qo={duration:.5,overwrite:!1,delay:0},$d,Pn,ke,Mi=1e8,De=1/Mi,Bd=Math.PI*2,ww=Bd/4,Tw=0,sg=Math.sqrt,Ew=Math.cos,Aw=Math.sin,fn=function(t){return typeof t=="string"},Ke=function(t){return typeof t=="function"},Cr=function(t){return typeof t=="number"},ch=function(t){return typeof t>"u"},Ki=function(t){return typeof t=="object"},ti=function(t){return t!==!1},Jd=function(){return typeof window<"u"},th=function(t){return Ke(t)||fn(t)},og=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},In=Array.isArray,zd=/(?:-?\.?\d|\.)+/gi,Kd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Us=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Id=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,jd=/[+-]=-?[.\d]+/,ag=/[^,'"\[\]\s]+/gi,Cw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ge,$i,kd,Qd,hi={},rh={},lg,cg=function(t){return(rh=Ds(t,hi))&&Ln},hh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},el=function(t,e){return!e&&console.warn(t)},hg=function(t,e){return t&&(hi[t]=e)&&rh&&(rh[t]=e)||hi},nl=function(){return 0},Rw={suppressEvents:!0,isStart:!0,kill:!1},eh={suppressEvents:!0,kill:!1},Pw={suppressEvents:!0},tp={},es=[],Vd={},ug,jn={},Ld={},K0=30,nh=[],ep="",np=function(t){var e=t[0],n,i;if(Ki(e)||Ke(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=nh.length;i--&&!nh[i].targetTest(e););n=nh[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new sp(t[i],n)))||t.splice(i,1);return t},ns=function(t){return t._gsap||np(Si(t))[0]._gsap},ip=function(t,e,n){return(n=t[e])&&Ke(n)?t[e]():ch(n)&&t.getAttribute&&t.getAttribute(e)||n},Vn=function(t,e){return(t=t.split(",")).forEach(e)||t},je=function(t){return Math.round(t*1e5)/1e5||0},xn=function(t){return Math.round(t*1e7)/1e7||0},Ns=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Iw=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},sh=function(){var t=es.length,e=es.slice(0),n,i;for(Vd={},es.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},fg=function(t,e,n,i){es.length&&!Pn&&sh(),t.render(e,n,i||Pn&&e<0&&(t._initted||t._startAt)),es.length&&!Pn&&sh()},dg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(ag).length<2?e:fn(t)?t.trim():t},pg=function(t){return t},bi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Lw=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Ds=function(t,e){for(var n in e)t[n]=e[n];return t},j0=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Ki(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},oh=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},ja=function(t){var e=t.parent||Ge,n=t.keyframes?Lw(In(t.keyframes)):bi;if(ti(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Dw=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},mg=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},uh=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},is=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Ps=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Uw=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Hd=function(t,e,n,i){return t._startAt&&(Pn?t._startAt.revert(eh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Nw=function r(t){return!t||t._ts&&r(t.parent)},Q0=function(t){return t._repeat?Yo(t._tTime,t=t.duration()+t._rDelay)*t:0},Yo=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},ah=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},fh=function(t){return t._end=xn(t._start+(t._tDur/Math.abs(t._ts||t._rts||De)||0))},dh=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=xn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),fh(t),n._dirty||Ps(n,t)),t},gg=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=ah(t.rawTime(),e),(!e._dur||sl(0,e.totalDuration(),n)-e._tTime>De)&&e.render(n,!0)),Ps(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-De}},Ji=function(t,e,n,i){return e.parent&&is(e),e._start=xn((Cr(n)?n:n||t!==Ge?yi(t,n,e):t._time)+e._delay),e._end=xn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),mg(t,e,"_first","_last",t._sort?"_start":0),Gd(e)||(t._recent=e),i||gg(t,e),t._ts<0&&dh(t,t._tTime),t},_g=function(t,e){return(hi.ScrollTrigger||hh("scrollTrigger",e))&&hi.ScrollTrigger.create(e,t)},xg=function(t,e,n,i,s){if(lp(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Pn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&ug!==Qn.frame)return es.push(t),t._lazy=[s,i],1},Ow=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Gd=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Fw=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Ow(t)&&!(!t._initted&&Gd(t))||(t._ts<0||t._dp._ts<0)&&!Gd(t))?0:1,a=t._rDelay,l=0,c,h,f;if(a&&t._repeat&&(l=sl(0,t._tDur,e),h=Yo(l,a),t._yoyo&&h&1&&(o=1-o),h!==Yo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Pn||i||t._zTime===De||!e&&t._zTime){if(!t._initted&&xg(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?De:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Hd(t,e,n,!0),t._onUpdate&&!n&&ci(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ci(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&is(t,1),!n&&!Pn&&(ci(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Bw=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Zo=function(t,e,n,i){var s=t._repeat,o=xn(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:xn(o*(s+1)+t._rDelay*s):o,a>0&&!i&&dh(t,t._tTime=t._tDur*a),t.parent&&fh(t),n||Ps(t.parent,t),t},tg=function(t){return t instanceof Sn?Ps(t):Zo(t,t._dur)},zw={_start:0,endTime:nl,totalDuration:nl},yi=function r(t,e,n){var i=t.labels,s=t._recent||zw,o=t.duration()>=Mi?s.endTime(!1):t._dur,a,l,c;return fn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(In(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},Qa=function(t,e,n){var i=Cr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ti(l.vars.inherit)&&l.parent;o.immediateRender=ti(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new nn(e[0],o,e[s+1])},rs=function(t,e){return t||t===0?e(t):e},sl=function(t,e,n){return n<t?t:n>e?e:n},bn=function(t,e){return!fn(t)||!(e=Cw.exec(t))?"":e[1]},kw=function(t,e,n){return rs(n,function(i){return sl(t,e,i)})},Wd=[].slice,vg=function(t,e){return t&&Ki(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Ki(t[0]))&&!t.nodeType&&t!==$i},Vw=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return fn(i)&&!e||vg(i,1)?(s=n).push.apply(s,Si(i)):n.push(i)})||n},Si=function(t,e,n){return ke&&!e&&ke.selector?ke.selector(t):fn(t)&&!n&&(kd||!$o())?Wd.call((e||Qd).querySelectorAll(t),0):In(t)?Vw(t,n):vg(t)?Wd.call(t,0):t?[t]:[]},Xd=function(t){return t=Si(t)[0]||el("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Si(e,n.querySelectorAll?n:n===t?el("Invalid scope")||Qd.createElement("div"):t)}},yg=function(t){return t.sort(function(){return .5-Math.random()})},Mg=function(t){if(Ke(t))return t;var e=Ki(t)?t:{each:t},n=Is(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,f=i;return fn(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],f=i[1]),function(d,u,p){var _=(p||e).length,m=o[_],g,v,y,x,E,b,w,C,S;if(!m){if(S=e.grid==="auto"?0:(e.grid||[1,Mi])[1],!S){for(w=-Mi;w<(w=p[S++].getBoundingClientRect().left)&&S<_;);S<_&&S--}for(m=o[_]=[],g=l?Math.min(S,_)*h-.5:i%S,v=S===Mi?0:l?_*f/S-.5:i/S|0,w=0,C=Mi,b=0;b<_;b++)y=b%S-g,x=v-(b/S|0),m[b]=E=c?Math.abs(c==="y"?x:y):sg(y*y+x*x),E>w&&(w=E),E<C&&(C=E);i==="random"&&yg(m),m.max=w-C,m.min=C,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(S>_?_-1:c?c==="y"?_/S:S:Math.max(S,_/S))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=bn(e.amount||e.each)||0,n=n&&_<0?Pg(n):n}return _=(m[d]-m.min)/m.max||0,xn(m.b+(n?n(_):_)*m.v)+m.u}},qd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=xn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Cr(n)?0:bn(n))}},Sg=function(t,e){var n=In(t),i,s;return!n&&Ki(t)&&(i=n=t.radius||Mi,t.values?(t=Si(t.values),(s=!Cr(t[0]))&&(i*=i)):t=qd(t.increment)),rs(e,n?Ke(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Mi,h=0,f=t.length,d,u;f--;)s?(d=t[f].x-a,u=t[f].y-l,d=d*d+u*u):d=Math.abs(t[f]-a),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:o,s||h===o||Cr(o)?h:h+bn(o)}:qd(t))},bg=function(t,e,n,i){return rs(In(t)?!e:n===!0?!!(n=0):!i,function(){return In(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Hw=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},Gw=function(t,e){return function(n){return t(parseFloat(n))+(e||bn(n))}},Ww=function(t,e,n){return Tg(t,e,0,1,n)},wg=function(t,e,n){return rs(n,function(i){return t[~~e(i)]})},Xw=function r(t,e,n){var i=e-t;return In(t)?wg(t,r(0,t.length),e):rs(n,function(s){return(i+(s-t)%i)%i+t})},qw=function r(t,e,n){var i=e-t,s=i*2;return In(t)?wg(t,r(0,t.length-1),e):rs(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Jo=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?ag:zd),n+=t.substr(e,i-e)+bg(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},Tg=function(t,e,n,i,s){var o=e-t,a=i-n;return rs(s,function(l){return n+((l-t)/o*a||0)})},Yw=function r(t,e,n,i){var s=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!s){var o=fn(t),a={},l,c,h,f,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(In(t)&&!In(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(r(t[c-1],t[c]));f--,s=function(p){p*=f;var _=Math.min(d,~~p);return h[_](p-_)},n=e}else i||(t=Ds(In(t)?[]:{},t));if(!h){for(l in e)op.call(a,t,l,"get",e[l]);s=function(p){return up(p,a)||(o?t.p:t)}}}return rs(n,s)},eg=function(t,e,n){var i=t.labels,s=Mi,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},ci=function(t,e,n){var i=t.vars,s=i[e],o=ke,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&es.length&&sh(),a&&(ke=a),h=l?s.apply(c,l):s.call(c),ke=o,h},Ja=function(t){return is(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Pn),t.progress()<1&&ci(t,"onInterrupt"),t},Xo,Eg=[],Ag=function(t){if(t)if(t=!t.name&&t.default||t,Jd()||t.headless){var e=t.name,n=Ke(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:nl,render:up,add:op,kill:cT,modifier:lT,rawVars:0},o={targetTest:0,get:0,getSetter:ph,aliases:{},register:0};if($o(),t!==i){if(jn[e])return;bi(i,bi(oh(t,s),o)),Ds(i.prototype,Ds(s,oh(t,o))),jn[i.prop=e]=i,t.targetTest&&(nh.push(i),tp[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}hg(e,i),t.register&&t.register(Ln,i,Hn)}else Eg.push(t)},Pe=255,Ka={aqua:[0,Pe,Pe],lime:[0,Pe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Pe],navy:[0,0,128],white:[Pe,Pe,Pe],olive:[128,128,0],yellow:[Pe,Pe,0],orange:[Pe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Pe,0,0],pink:[Pe,192,203],cyan:[0,Pe,Pe],transparent:[Pe,Pe,Pe,0]},Dd=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Pe+.5|0},Cg=function(t,e,n){var i=t?Cr(t)?[t>>16,t>>8&Pe,t&Pe]:0:Ka.black,s,o,a,l,c,h,f,d,u,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Ka[t])i=Ka[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Pe,i&Pe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Pe,t&Pe]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(zd),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=Dd(l+1/3,s,o),i[1]=Dd(l,s,o),i[2]=Dd(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(Kd),n&&i.length<4&&(i[3]=1),i}else i=t.match(zd)||Ka.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Pe,o=i[1]/Pe,a=i[2]/Pe,f=Math.max(s,o,a),d=Math.min(s,o,a),h=(f+d)/2,f===d?l=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),l=f===s?(o-a)/u+(o<a?6:0):f===o?(a-s)/u+2:(s-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},Rg=function(t){var e=[],n=[],i=-1;return t.split(Ar).forEach(function(s){var o=s.match(Us)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},ng=function(t,e,n){var i="",s=(t+i).match(Ar),o=e?"hsla(":"rgba(",a=0,l,c,h,f;if(!s)return t;if(s=s.map(function(d){return(d=Cg(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=Rg(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Ar,"1").split(Us),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(Ar),f=c.length-1;a<f;a++)i+=c[a]+s[a];return i+c[f]},Ar=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Ka)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),Zw=/hsl[a]?\(/,rp=function(t){var e=t.join(" "),n;if(Ar.lastIndex=0,Ar.test(e))return n=Zw.test(e),t[1]=ng(t[1],n),t[0]=ng(t[0],n,Rg(t[1])),!0},il,Qn=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,f,d,u,p=function _(m){var g=r()-i,v=m===!0,y,x,E,b;if((g>t||g<0)&&(n+=g-e),i+=g,E=i-n,y=E-o,(y>0||v)&&(b=++f.frame,d=E-f.time*1e3,f.time=E=E/1e3,o+=y+(y>=s?4:s-y),x=1),v||(l=c(_)),x)for(u=0;u<a.length;u++)a[u](E,d,b,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){lg&&(!kd&&Jd()&&($i=kd=window,Qd=$i.document||{},hi.gsap=Ln,($i.gsapVersions||($i.gsapVersions=[])).push(Ln.version),cg(rh||$i.GreenSockGlobals||!$i.gsap&&$i||{}),Eg.forEach(Ag)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(m){return setTimeout(m,o-f.time*1e3+1|0)},il=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),il=0,c=nl},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){s=1e3/(m||240),o=f.time*1e3+s},add:function(m,g,v){var y=g?function(x,E,b,w){m(x,E,b,w),f.remove(y)}:m;return f.remove(m),a[v?"unshift":"push"](y),$o(),y},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&u>=g&&u--},_listeners:a},f})(),$o=function(){return!il&&Qn.wake()},de={},$w=/^[\d.\-M][\d.\-,\s]/,Jw=/["']/g,Kw=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(Jw,"").trim():+c,i=l.substr(a+1).trim();return e},jw=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},Qw=function(t){var e=(t+"").split("("),n=de[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[Kw(e[1])]:jw(t).split(",").map(dg)):de._CE&&$w.test(t)?de._CE("",t):n},Pg=function(t){return function(e){return 1-t(1-e)}},Ig=function r(t,e){for(var n=t._first,i;n;)n instanceof Sn?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},Is=function(t,e){return t&&(Ke(t)?t:de[t]||Qw(t))||e},Os=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Vn(t,function(a){de[a]=hi[a]=s,de[o=a.toLowerCase()]=n;for(var l in s)de[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=de[a+"."+l]=s[l]}),s},Lg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Ud=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Bd*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Aw((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Lg(a);return s=Bd/s,l.config=function(c,h){return r(t,c,h)},l},Nd=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Lg(n);return i.config=function(s){return r(t,s)},i};Vn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Os(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});de.Linear.easeNone=de.none=de.Linear.easeIn;Os("Elastic",Ud("in"),Ud("out"),Ud());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Os("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Os("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});Os("Circ",function(r){return-(sg(1-r*r)-1)});Os("Sine",function(r){return r===1?1:-Ew(r*ww)+1});Os("Back",Nd("in"),Nd("out"),Nd());de.SteppedEase=de.steps=hi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-De;return function(a){return((i*sl(0,o,a)|0)+s)*n}}};qo.ease=de["quad.out"];Vn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return ep+=r+","+r+"Params,"});var sp=function(t,e){this.id=Tw++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:ip,this.set=e?e.getSetter:ph},rl=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Zo(this,+e.duration,1,1),this.data=e.data,ke&&(this._ctx=ke,ke.data.push(this)),il||Qn.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Zo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if($o(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(dh(this,n),!s._dp||s.parent||gg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ji(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===De||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),fg(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Q0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Q0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Yo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-De?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?ah(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-De?0:this._rts,this.totalTime(sl(-Math.abs(this._delay),this._tDur,s),i!==!1),fh(this),Uw(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):($o(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==De&&(this._tTime-=De)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Ji(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ti(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ah(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Pw);var i=Pn;return Pn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Pn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,tg(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,tg(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(yi(this,n),ti(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ti(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-De:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-De,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-De)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=Ke(n)?n:pg,a=function(){var c=i.then;i.then=null,Ke(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){Ja(this)},r})();bi(rl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-De,_prom:0,_ps:!1,_rts:1});var Sn=(function(r){rg(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ti(n.sortChildren),Ge&&Ji(n.parent||Ge,Er(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&_g(Er(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return Qa(0,arguments,this),this},e.from=function(i,s,o){return Qa(1,arguments,this),this},e.fromTo=function(i,s,o,a){return Qa(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,ja(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new nn(i,s,yi(this,o),1),this},e.call=function(i,s,o){return Ji(this,nn.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new nn(i,o,yi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,ja(o).immediateRender=ti(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,f){return a.startAt=o,ja(a).immediateRender=ti(a.immediateRender),this.staggerTo(i,s,a,l,c,h,f)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:xn(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,p,_,m,g,v,y,x,E,b,w;if(this!==Ge&&h>l&&i>=0&&(h=l),h!==this._tTime||o||f){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,x=this._start,y=this._ts,g=!y,f&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=xn(h%m),h===l?(_=this._repeat,d=c):(_=~~(h/m),_&&_===h/m&&(d=c,_--),d>c&&(d=c)),E=Yo(this._tTime,m),!a&&this._tTime&&E!==_&&this._tTime-E*m-this._dur<=0&&(E=_),b&&_&1&&(d=c-d,w=1),_!==E&&!this._lock){var C=b&&E&1,S=C===(b&&_&1);if(_<E&&(C=!C),a=C?0:h%c?c:h,this._lock=1,this.render(a||(w?0:xn(_*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&ci(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!g)return this;Ig(this,w)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Bw(this,xn(a),xn(d)),v&&(h-=d-(d=v._start))),this._tTime=h,this._time=d,this._act=!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&d&&!s&&!_&&(ci(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||d>=u._start)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,o);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,s,o),d!==this._time||!this._ts&&!g){v=0,p&&(h+=this._zTime=-De);break}}u=p}else{u=this._last;for(var M=i<0?i:d;u;){if(p=u._prev,(u._act||M<=u._end)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,s,o);if(u.render(u._ts>0?(M-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(M-u._start)*u._ts,s,o||Pn&&(u._initted||u._startAt)),d!==this._time||!this._ts&&!g){v=0,p&&(h+=this._zTime=M?-De:De);break}}u=p}}if(v&&!s&&(this.pause(),v.render(d>=a?0:-De)._zTime=d>=a?1:-1,this._ts))return this._start=x,fh(this),this.render(i,s,o);this._onUpdate&&!s&&ci(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(x===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&is(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(ci(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Cr(s)||(s=yi(this,s,i)),!(i instanceof rl)){if(In(i))return i.forEach(function(a){return o.add(a,s)}),this;if(fn(i))return this.addLabel(i,s);if(Ke(i))i=nn.delayedCall(0,i);else return this}return this!==i?Ji(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Mi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof nn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return fn(i)?this.removeLabel(i):Ke(i)?this.killTweensOf(i):(uh(this,i),i===this._recent&&(this._recent=this._last),Ps(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=xn(Qn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=yi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=nn.delayedCall(0,s||nl,o);return a.data="isPause",this._hasPause=1,Ji(this,a,yi(this,i))},e.removePause=function(i){var s=this._first;for(i=yi(this,i);s;)s._start===i&&s.data==="isPause"&&is(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)ts!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Si(i),l=this._first,c=Cr(s),h;l;)l instanceof nn?Iw(l._targets,a)&&(c?(!ts||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=yi(o,i),l=s,c=l.startAt,h=l.onStart,f=l.onStartParams,d=l.immediateRender,u,p=nn.to(o,bi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||De,onStart:function(){if(o.pause(),!u){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Zo(p,m,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,f||[])}},s));return d?p.render(0):p},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,bi({startAt:{time:yi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),eg(this,yi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),eg(this,yi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+De)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Ps(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Ps(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Mi,c,h,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ji(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=h/o._ts,o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Zo(o,o===Ge&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ge._ts&&(fg(Ge,ah(i,Ge)),ug=Qn.frame),Qn.frame>=K0){K0+=ei.autoSleep||120;var s=Ge._first;if((!s||!s._ts)&&ei.autoSleep&&Qn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Qn.sleep()}}},t})(rl);bi(Sn.prototype,{_lock:0,_hasPause:0,_forcing:0});var tT=function(t,e,n,i,s,o,a){var l=new Hn(this._pt,t,e,0,1,hp,null,s),c=0,h=0,f,d,u,p,_,m,g,v;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=Jo(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),d=n.match(Id)||[];f=Id.exec(i);)p=f[0],_=i.substring(c,f.index),u?u=(u+1)%5:_.substr(-5)==="rgba("&&(u=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:p.charAt(1)==="="?Ns(m,p)-m:parseFloat(p)-m,m:u&&u<4?Math.round:0},c=Id.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(jd.test(i)||g)&&(l.e=0),this._pt=l,l},op=function(t,e,n,i,s,o,a,l,c,h){Ke(i)&&(i=i(s||0,t,o));var f=t[e],d=n!=="get"?n:Ke(f)?c?t[e.indexOf("set")||!Ke(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=Ke(f)?c?sT:Ng:cp,p;if(fn(i)&&(~i.indexOf("random(")&&(i=Jo(i)),i.charAt(1)==="="&&(p=Ns(d,i)+(bn(d)||0),(p||p===0)&&(i=p))),!h||d!==i||Yd)return!isNaN(d*i)&&i!==""?(p=new Hn(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?aT:Og,0,u),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!f&&!(e in t)&&hh(e,i),tT.call(this,t,e,d,i,u,l||ei.stringFilter,c))},eT=function(t,e,n,i,s){if(Ke(t)&&(t=tl(t,s,e,n,i)),!Ki(t)||t.style&&t.nodeType||In(t)||og(t))return fn(t)?tl(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=tl(t[a],s,e,n,i);return o},ap=function(t,e,n,i,s,o){var a,l,c,h;if(jn[t]&&(a=new jn[t]).init(s,a.rawVars?e[t]:eT(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Hn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Xo))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},ts,Yd,lp=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,p=t._dur,_=t._startAt,m=t._targets,g=t.parent,v=g&&g.data==="nested"?g.vars.targets:m,y=t._overwrite==="auto"&&!$d,x=t.timeline,E,b,w,C,S,M,P,D,O,F,W,H,$;if(x&&(!d||!s)&&(s="none"),t._ease=Is(s,qo.ease),t._yEase=f?Pg(Is(f===!0?s:f,qo.ease)):0,f&&t._yoyo&&!t._repeat&&(f=t._yEase,t._yEase=t._ease,t._ease=f),t._from=!x&&!!i.runBackwards,!x||d&&!i.stagger){if(D=m[0]?ns(m[0]).harness:0,H=D&&i[D.prop],E=oh(i,tp),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!u?_.render(-1,!0):_.revert(h&&p?eh:Rw),_._lazy=0),o){if(is(t._startAt=nn.set(m,bi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&ti(l),startAt:null,delay:0,onUpdate:c&&function(){return ci(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pn||!a&&!u)&&t._startAt.revert(eh),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!_){if(e&&(a=!1),w=bi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ti(l),immediateRender:a,stagger:0,parent:g},E),H&&(w[D.prop]=H),is(t._startAt=nn.set(m,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pn?t._startAt.revert(eh):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,De,De);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&ti(l)||l&&!p,b=0;b<m.length;b++){if(S=m[b],P=S._gsap||np(m)[b]._gsap,t._ptLookup[b]=F={},Vd[P.id]&&es.length&&sh(),W=v===m?b:v.indexOf(S),D&&(O=new D).init(S,H||E,t,W,v)!==!1&&(t._pt=C=new Hn(t._pt,S,O.name,0,1,O.render,O,0,O.priority),O._props.forEach(function(G){F[G]=C}),O.priority&&(M=1)),!D||H)for(w in E)jn[w]&&(O=ap(w,E,t,W,S,v))?O.priority&&(M=1):F[w]=C=op.call(t,S,w,"get",E[w],W,v,0,i.stringFilter);t._op&&t._op[b]&&t.kill(S,t._op[b]),y&&t._pt&&(ts=t,Ge.killTweensOf(S,F,t.globalTime(e)),$=!t.parent,ts=0),t._pt&&l&&(Vd[P.id]=1)}M&&fp(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!$,d&&e<=0&&x.render(Mi,!0,!0)},nT=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return Yd=1,t.vars[e]="+=0",lp(t,a),Yd=0,l?el(e+" not eligible for reset"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,f.e&&(f.e=je(n)+bn(f.e)),f.b&&(f.b=h.s+bn(f.b))},iT=function(t,e){var n=t[0]?ns(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Ds({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},rT=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(In(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},tl=function(t,e,n,i,s){return Ke(t)?t.call(e,n,i,s):fn(t)&&~t.indexOf("random(")?Jo(t):t},Dg=ep+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Ug={};Vn(Dg+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Ug[r]=1});var nn=(function(r){rg(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:ja(i))||this;var l=a.vars,c=l.duration,h=l.delay,f=l.immediateRender,d=l.stagger,u=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=l.yoyoEase,v=i.parent||Ge,y=(In(n)||og(n)?Cr(n[0]):"length"in i)?[n]:Si(n),x,E,b,w,C,S,M,P;if(a._targets=y.length?np(y):el("GSAP target "+n+" not found. https://gsap.com",!ei.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,p||d||th(c)||th(h)){if(i=a.vars,x=a.timeline=new Sn({data:"nested",defaults:_||{},targets:v&&v.data==="nested"?v.vars.targets:y}),x.kill(),x.parent=x._dp=Er(a),x._start=0,d||th(c)||th(h)){if(w=y.length,M=d&&Mg(d),Ki(d))for(C in d)~Dg.indexOf(C)&&(P||(P={}),P[C]=d[C]);for(E=0;E<w;E++)b=oh(i,Ug),b.stagger=0,g&&(b.yoyoEase=g),P&&Ds(b,P),S=y[E],b.duration=+tl(c,Er(a),E,S,y),b.delay=(+tl(h,Er(a),E,S,y)||0)-a._delay,!d&&w===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),x.to(S,b,M?M(E,S,y):0),x._ease=de.none;x.duration()?c=h=0:a.timeline=0}else if(p){ja(bi(x.vars.defaults,{ease:"none"})),x._ease=Is(p.ease||i.ease||"none");var D=0,O,F,W;if(In(p))p.forEach(function(H){return x.to(y,H,">")}),x.duration();else{b={};for(C in p)C==="ease"||C==="easeEach"||rT(C,p[C],b,p.easeEach);for(C in b)for(O=b[C].sort(function(H,$){return H.t-$.t}),D=0,E=0;E<O.length;E++)F=O[E],W={ease:F.e,duration:(F.t-(E?O[E-1].t:0))/100*c},W[C]=F.v,x.to(y,W,D),D+=W.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return u===!0&&!$d&&(ts=Er(a),Ge.killTweensOf(y),ts=0),Ji(v,Er(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!p&&a._start===xn(v._time)&&ti(f)&&Nw(Er(a))&&v.data!=="nested")&&(a._tTime=-De,a.render(Math.max(0,-h)||0)),m&&_g(Er(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-De&&!h?l:i<De?0:i,d,u,p,_,m,g,v,y,x;if(!c)Fw(this,i,s,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h){if(d=f,y=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,s,o);if(d=xn(f%_),f===l?(p=this._repeat,d=c):(p=~~(f/_),p&&p===xn(f/_)&&(d=c,p--),d>c&&(d=c)),g=this._yoyo&&p&1,g&&(x=this._yEase,d=c-d),m=Yo(this._tTime,_),d===a&&!o&&this._initted&&p===m)return this._tTime=f,this;p!==m&&(y&&this._yEase&&Ig(y,g),this.vars.repeatRefresh&&!g&&!this._lock&&this._time!==_&&this._initted&&(this._lock=o=1,this.render(xn(_*p),!0).invalidate()._lock=0))}if(!this._initted){if(xg(this,h?i:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=v=(x||this._ease)(d/c),this._from&&(this.ratio=v=1-v),d&&!a&&!s&&!p&&(ci(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(v,u.d),u=u._next;y&&y.render(i<0?i:y._dur*y._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&Hd(this,i,s,o),ci(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&ci(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&Hd(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&is(this,1),!s&&!(h&&!a)&&(f||a||g)&&(ci(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){il||Qn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||lp(this,c),h=this._ease(c/this._dur),nT(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(dh(this,0),this.parent||mg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ja(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ts&&ts.vars.overwrite!==!0)._first||Ja(this),this.parent&&o!==this.timeline.totalDuration()&&Zo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Si(i):a,c=this._ptLookup,h=this._pt,f,d,u,p,_,m,g;if((!s||s==="all")&&Dw(a,l))return s==="all"&&(this._pt=0),Ja(this);for(f=this._op=this._op||[],s!=="all"&&(fn(s)&&(_={},Vn(s,function(v){return _[v]=1}),s=_),s=iT(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],s==="all"?(f[g]=s,p=d,u={}):(u=f[g]=f[g]||{},p=s);for(_ in p)m=d&&d[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&uh(this,m,"_pt"),delete d[_]),u!=="all"&&(u[_]=1)}return this._initted&&!this._pt&&h&&Ja(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return Qa(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return Qa(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ge.killTweensOf(i,s,o)},t})(rl);bi(nn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Vn("staggerTo,staggerFrom,staggerFromTo",function(r){nn[r]=function(){var t=new Sn,e=Wd.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var cp=function(t,e,n){return t[e]=n},Ng=function(t,e,n){return t[e](n)},sT=function(t,e,n,i){return t[e](i.fp,n)},oT=function(t,e,n){return t.setAttribute(e,n)},ph=function(t,e){return Ke(t[e])?Ng:ch(t[e])&&t.setAttribute?oT:cp},Og=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},aT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},hp=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},up=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},lT=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},cT=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?uh(this,e,"_pt"):e.dep||(n=1),e=i;return!n},hT=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},fp=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Hn=(function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Og,this.d=l||this,this.set=c||cp,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=hT,this.m=n,this.mt=s,this.tween=i},r})();Vn(ep+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return tp[r]=1});hi.TweenMax=hi.TweenLite=nn;hi.TimelineLite=hi.TimelineMax=Sn;Ge=new Sn({sortChildren:!1,defaults:qo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ei.stringFilter=rp;var Ls=[],ih={},uT=[],ig=0,fT=0,Od=function(t){return(ih[t]||uT).map(function(e){return e()})},Zd=function(){var t=Date.now(),e=[];t-ig>2&&(Od("matchMediaInit"),Ls.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=$i.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Od("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ig=t,Od("matchMedia"))},Fg=(function(){function r(e,n){this.selector=n&&Xd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=fT++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Ke(n)&&(s=i,i=n,n=Ke);var o=this,a=function(){var c=ke,h=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Xd(s)),ke=o,f=i.apply(o,arguments),Ke(f)&&o._r.push(f),ke=c,o.selector=h,o.isReverted=!1,f};return o.last=a,n===Ke?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=ke;ke=null,n(this),ke=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof nn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Sn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof nn)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Ls.length;o--;)Ls[o].id===this.id&&Ls.splice(o,1)},t.revert=function(n){this.kill(n||{})},r})(),dT=(function(){function r(e){this.contexts=[],this.scope=e,ke&&ke.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Ki(n)||(n={matches:n});var o=new Fg(0,s||this.scope),a=o.conditions={},l,c,h;ke&&!o.selector&&(o.selector=ke.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=$i.matchMedia(n[c]),l&&(Ls.indexOf(o)<0&&Ls.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Zd):l.addEventListener("change",Zd)));return h&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),lh={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Ag(i)})},timeline:function(t){return new Sn(t)},getTweensOf:function(t,e){return Ge.getTweensOf(t,e)},getProperty:function(t,e,n,i){fn(t)&&(t=Si(t)[0]);var s=ns(t||{}).get,o=n?pg:dg;return n==="native"&&(n=""),t&&(e?o((jn[e]&&jn[e].get||s)(t,e,n,i)):function(a,l,c){return o((jn[a]&&jn[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Si(t),t.length>1){var i=t.map(function(h){return Ln.quickSetter(h,e,n)}),s=i.length;return function(h){for(var f=s;f--;)i[f](h)}}t=t[0]||{};var o=jn[e],a=ns(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var f=new o;Xo._pt=0,f.init(t,n?h+n:h,Xo,0,[t]),f.render(1,f),Xo._pt&&up(1,Xo)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=Ln.to(t,Ds((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return Ge.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Is(t.ease,qo.ease)),j0(qo,t||{})},config:function(t){return j0(ei,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!jn[a]&&!hi[a]&&el(e+" effect requires "+a+" plugin.")}),Ld[e]=function(a,l,c){return n(Si(a),bi(l||{},s),c)},o&&(Sn.prototype[e]=function(a,l,c){return this.add(Ld[e](a,Ki(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){de[t]=Is(e)},parseEase:function(t,e){return arguments.length?Is(t,e):de},getById:function(t){return Ge.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Sn(t),i,s;for(n.smoothChildTiming=ti(t.smoothChildTiming),Ge.remove(n),n._dp=0,n._time=n._tTime=Ge._time,i=Ge._first;i;)s=i._next,(e||!(!i._dur&&i instanceof nn&&i.vars.onComplete===i._targets[0]))&&Ji(n,i,i._start-i._delay),i=s;return Ji(Ge,n,0),n},context:function(t,e){return t?new Fg(t,e):ke},matchMedia:function(t){return new dT(t)},matchMediaRefresh:function(){return Ls.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Zd()},addEventListener:function(t,e){var n=ih[t]||(ih[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=ih[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Xw,wrapYoyo:qw,distribute:Mg,random:bg,snap:Sg,normalize:Ww,getUnit:bn,clamp:kw,splitColor:Cg,toArray:Si,selector:Xd,mapRange:Tg,pipe:Hw,unitize:Gw,interpolate:Yw,shuffle:yg},install:cg,effects:Ld,ticker:Qn,updateRoot:Sn.updateRoot,plugins:jn,globalTimeline:Ge,core:{PropTween:Hn,globals:hg,Tween:nn,Timeline:Sn,Animation:rl,getCache:ns,_removeLinkedListItem:uh,reverting:function(){return Pn},context:function(t){return t&&ke&&(ke.data.push(t),t._ctx=ke),ke},suppressOverwrites:function(t){return $d=t}}};Vn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return lh[r]=nn[r]});Qn.add(Sn.updateRoot);Xo=lh.to({},{duration:0});var pT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},mT=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=pT(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Fd=function(t,e){return{name:t,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(fn(s)&&(l={},Vn(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}mT(a,s)}}}},Ln=lh.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Pn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Fd("roundProps",qd),Fd("modifiers"),Fd("snap",Sg))||lh;nn.version=Sn.version=Ln.version="3.12.5";lg=1;Jd()&&$o();var gT=de.Power0,_T=de.Power1,xT=de.Power2,vT=de.Power3,yT=de.Power4,MT=de.Linear,ST=de.Quad,bT=de.Cubic,wT=de.Quart,TT=de.Quint,ET=de.Strong,AT=de.Elastic,CT=de.Back,RT=de.SteppedEase,PT=de.Bounce,IT=de.Sine,LT=de.Expo,DT=de.Circ;var Bg,ss,jo,vp,ks,UT,zg,yp,NT=function(){return typeof window<"u"},Pr={},zs=180/Math.PI,Qo=Math.PI/180,Ko=Math.atan2,kg=1e8,Mp=/([A-Z])/g,OT=/(left|right|width|margin|padding|x)/i,FT=/[\s,\(]\S/,ji={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},mp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},BT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},zT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},kT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Yg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Zg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},VT=function(t,e,n){return t.style[e]=n},HT=function(t,e,n){return t.style.setProperty(e,n)},GT=function(t,e,n){return t._gsap[e]=n},WT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},XT=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},qT=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},We="transform",ni=We+"Origin",YT=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Pr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=ji[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Rr(i,a)}):this.tfm[t]=o.x?o[t]:Rr(i,t),t===ni&&(this.tfm.zOrigin=o.zOrigin);else return ji.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(We)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ni,e,"")),t=We}(s||e)&&this.props.push(t,e,s[t])},$g=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},ZT=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Mp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=yp(),(!s||!s.isStart)&&!n[We]&&($g(n),i.zOrigin&&n[ni]&&(n[ni]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Jg=function(t,e){var n={target:t,props:[],revert:ZT,save:YT};return t._gsap||Ln.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},Kg,gp=function(t,e){var n=ss.createElementNS?ss.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ss.createElement(t);return n&&n.style?n:ss.createElement(t)},Qi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Mp,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,ta(e)||e,1)||""},Vg="O,Moz,ms,Ms,Webkit".split(","),ta=function(t,e,n){var i=e||ks,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Vg[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Vg[o]:"")+t},_p=function(){NT()&&window.document&&(Bg=window,ss=Bg.document,jo=ss.documentElement,ks=gp("div")||{style:{}},UT=gp("div"),We=ta(We),ni=We+"Origin",ks.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Kg=!!ta("perspective"),yp=Ln.core.reverting,vp=1)},dp=function r(t){var e=gp("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(jo.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),jo.removeChild(e),this.style.cssText=s,o},Hg=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},jg=function(t){var e;try{e=t.getBBox()}catch{e=dp.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===dp||(e=dp.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Hg(t,["x","cx","x1"])||0,y:+Hg(t,["y","cy","y1"])||0,width:0,height:0}:e},Qg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&jg(t))},Vs=function(t,e){if(e){var n=t.style,i;e in Pr&&e!==ni&&(e=We),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Mp,"-$1").toLowerCase())):n.removeAttribute(e)}},os=function(t,e,n,i,s,o){var a=new Hn(t._pt,e,n,0,1,o?Zg:Yg);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},Gg={deg:1,rad:1,turn:1},$T={grid:1,flex:1},as=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=ks.style,l=OT.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",u=i==="%",p,_,m,g;if(i===o||!s||Gg[i]||Gg[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),g=t.getCTM&&Qg(t),(u||o==="%")&&(Pr[e]||~e.indexOf("adius")))return p=g?t.getBBox()[l?"width":"height"]:t[h],je(u?s/p*f:s/100*p);if(a[l?"width":"height"]=f+(d?o:i),_=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===ss||!_.appendChild)&&(_=ss.body),m=_._gsap,m&&u&&m.width&&l&&m.time===Qn.time&&!m.uncache)return je(s/m.width*f);if(u&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=f+i,p=t[h],v?t.style[e]=v:Vs(t,e)}else(u||o==="%")&&!$T[Qi(_,"display")]&&(a.position=Qi(t,"position")),_===t&&(a.position="static"),_.appendChild(ks),p=ks[h],_.removeChild(ks),a.position="absolute";return l&&u&&(m=ns(_),m.time=Qn.time,m.width=_[h]),je(d?p*s/f:p&&s?f/p*s:0)},Rr=function(t,e,n,i){var s;return vp||_p(),e in ji&&e!=="transform"&&(e=ji[e],~e.indexOf(",")&&(e=e.split(",")[0])),Pr[e]&&e!=="transform"?(s=ll(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:gh(Qi(t,ni))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=mh[e]&&mh[e](t,e,n)||Qi(t,e)||ip(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?as(t,e,s,n)+n:s},JT=function(t,e,n,i){if(!n||n==="none"){var s=ta(e,t,1),o=s&&Qi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Qi(t,"borderTopColor"))}var a=new Hn(this._pt,t.style,e,0,1,hp),l=0,c=0,h,f,d,u,p,_,m,g,v,y,x,E;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(_=t.style[e],t.style[e]=i,i=Qi(t,e)||i,_?t.style[e]=_:Vs(t,e)),h=[n,i],rp(h),n=h[0],i=h[1],d=n.match(Us)||[],E=i.match(Us)||[],E.length){for(;f=Us.exec(i);)m=f[0],v=i.substring(l,f.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(_=d[c++]||"")&&(u=parseFloat(_)||0,x=_.substr((u+"").length),m.charAt(1)==="="&&(m=Ns(u,m)+x),g=parseFloat(m),y=m.substr((g+"").length),l=Us.lastIndex-y.length,y||(y=y||ei.units[e]||x,l===i.length&&(i+=y,a.e+=y)),x!==y&&(u=as(t,e,_,y)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:u,c:g-u,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Zg:Yg;return jd.test(i)&&(a.e=0),this._pt=a,a},Wg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},KT=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Wg[n]||n,e[1]=Wg[i]||i,e.join(" ")},jT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Pr[a]&&(l=1,a=a==="transformOrigin"?ni:We),Vs(n,a);l&&(Vs(n,We),o&&(o.svg&&n.removeAttribute("transform"),ll(n,1),o.uncache=1,$g(i)))}},mh={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Hn(t._pt,e,n,0,0,jT);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},al=[1,0,0,1,0,0],t_={},e_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Xg=function(t){var e=Qi(t,We);return e_(e)?al:e.substr(7).match(Kd).map(je)},Sp=function(t,e){var n=t._gsap||ns(t),i=t.style,s=Xg(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?al:s):(s===al&&!t.offsetParent&&t!==jo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,jo.appendChild(t)),s=Xg(t),l?i.display=l:Vs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):jo.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},xp=function(t,e,n,i,s,o){var a=t._gsap,l=s||Sp(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,u=l[0],p=l[1],_=l[2],m=l[3],g=l[4],v=l[5],y=e.split(" "),x=parseFloat(y[0])||0,E=parseFloat(y[1])||0,b,w,C,S;n?l!==al&&(w=u*m-p*_)&&(C=x*(m/w)+E*(-_/w)+(_*v-m*g)/w,S=x*(-p/w)+E*(u/w)-(u*v-p*g)/w,x=C,E=S):(b=jg(t),x=b.x+(~y[0].indexOf("%")?x/100*b.width:x),E=b.y+(~(y[1]||y[0]).indexOf("%")?E/100*b.height:E)),i||i!==!1&&a.smooth?(g=x-c,v=E-h,a.xOffset=f+(g*u+v*_)-g,a.yOffset=d+(g*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=E,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ni]="0px 0px",o&&(os(o,a,"xOrigin",c,x),os(o,a,"yOrigin",h,E),os(o,a,"xOffset",f,a.xOffset),os(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+E)},ll=function(t,e){var n=t._gsap||new sp(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Qi(t,ni)||"0",h,f,d,u,p,_,m,g,v,y,x,E,b,w,C,S,M,P,D,O,F,W,H,$,G,lt,L,ft,Ut,jt,Z,ct;return h=f=d=_=m=g=v=y=x=0,u=p=1,n.svg=!!(t.getCTM&&Qg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[We]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[We]!=="none"?l[We]:"")),i.scale=i.rotate=i.translate="none"),w=Sp(t,n.svg),n.svg&&(n.uncache?(G=t.getBBox(),c=n.xOrigin-G.x+"px "+(n.yOrigin-G.y)+"px",$=""):$=!e&&t.getAttribute("data-svg-origin"),xp(t,$||c,!!$||n.originIsAbsolute,n.smooth!==!1,w)),E=n.xOrigin||0,b=n.yOrigin||0,w!==al&&(P=w[0],D=w[1],O=w[2],F=w[3],h=W=w[4],f=H=w[5],w.length===6?(u=Math.sqrt(P*P+D*D),p=Math.sqrt(F*F+O*O),_=P||D?Ko(D,P)*zs:0,v=O||F?Ko(O,F)*zs+_:0,v&&(p*=Math.abs(Math.cos(v*Qo))),n.svg&&(h-=E-(E*P+b*O),f-=b-(E*D+b*F))):(ct=w[6],jt=w[7],L=w[8],ft=w[9],Ut=w[10],Z=w[11],h=w[12],f=w[13],d=w[14],C=Ko(ct,Ut),m=C*zs,C&&(S=Math.cos(-C),M=Math.sin(-C),$=W*S+L*M,G=H*S+ft*M,lt=ct*S+Ut*M,L=W*-M+L*S,ft=H*-M+ft*S,Ut=ct*-M+Ut*S,Z=jt*-M+Z*S,W=$,H=G,ct=lt),C=Ko(-O,Ut),g=C*zs,C&&(S=Math.cos(-C),M=Math.sin(-C),$=P*S-L*M,G=D*S-ft*M,lt=O*S-Ut*M,Z=F*M+Z*S,P=$,D=G,O=lt),C=Ko(D,P),_=C*zs,C&&(S=Math.cos(C),M=Math.sin(C),$=P*S+D*M,G=W*S+H*M,D=D*S-P*M,H=H*S-W*M,P=$,W=G),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),u=je(Math.sqrt(P*P+D*D+O*O)),p=je(Math.sqrt(H*H+ct*ct)),C=Ko(W,H),v=Math.abs(C)>2e-4?C*zs:0,x=Z?1/(Z<0?-Z:Z):0),n.svg&&($=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!e_(Qi(t,We)),$&&t.setAttribute("transform",$))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(u*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=je(u),n.scaleY=je(p),n.rotation=je(_)+a,n.rotationX=je(m)+a,n.rotationY=je(g)+a,n.skewX=v+a,n.skewY=y+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ni]=gh(c)),n.xOffset=n.yOffset=0,n.force3D=ei.force3D,n.renderTransform=n.svg?tE:Kg?n_:QT,n.uncache=0,n},gh=function(t){return(t=t.split(" "))[0]+" "+t[1]},pp=function(t,e,n){var i=bn(e);return je(parseFloat(e)+parseFloat(as(t,"x",n+"px",i)))+i},QT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,n_(t,e)},Fs="0deg",ol="0px",Bs=") ",n_=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,v=n.target,y=n.zOrigin,x="",E=g==="auto"&&t&&t!==1||g===!0;if(y&&(f!==Fs||h!==Fs)){var b=parseFloat(h)*Qo,w=Math.sin(b),C=Math.cos(b),S;b=parseFloat(f)*Qo,S=Math.cos(b),o=pp(v,o,w*S*-y),a=pp(v,a,-Math.sin(b)*-y),l=pp(v,l,C*S*-y+y)}m!==ol&&(x+="perspective("+m+Bs),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(E||o!==ol||a!==ol||l!==ol)&&(x+=l!==ol||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Bs),c!==Fs&&(x+="rotate("+c+Bs),h!==Fs&&(x+="rotateY("+h+Bs),f!==Fs&&(x+="rotateX("+f+Bs),(d!==Fs||u!==Fs)&&(x+="skew("+d+", "+u+Bs),(p!==1||_!==1)&&(x+="scale("+p+", "+_+Bs),v.style[We]=x||"translate(0, 0)"},tE=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,v=n.forceCSS,y=parseFloat(o),x=parseFloat(a),E,b,w,C,S;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Qo,c*=Qo,E=Math.cos(l)*f,b=Math.sin(l)*f,w=Math.sin(l-c)*-d,C=Math.cos(l-c)*d,c&&(h*=Qo,S=Math.tan(c-h),S=Math.sqrt(1+S*S),w*=S,C*=S,h&&(S=Math.tan(h),S=Math.sqrt(1+S*S),E*=S,b*=S)),E=je(E),b=je(b),w=je(w),C=je(C)):(E=f,C=d,b=w=0),(y&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(y=as(u,"x",o,"px"),x=as(u,"y",a,"px")),(p||_||m||g)&&(y=je(y+p-(p*E+_*w)+m),x=je(x+_-(p*b+_*C)+g)),(i||s)&&(S=u.getBBox(),y=je(y+i/100*S.width),x=je(x+s/100*S.height)),S="matrix("+E+","+b+","+w+","+C+","+y+","+x+")",u.setAttribute("transform",S),v&&(u.style[We]=S)},eE=function(t,e,n,i,s){var o=360,a=fn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?zs:1),c=l-i,h=i+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*kg)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*kg)%o-~~(c/o)*o)),t._pt=d=new Hn(t._pt,e,n,i,c,BT),d.e=h,d.u="deg",t._props.push(n),d},qg=function(t,e){for(var n in e)t[n]=e[n];return t},nE=function(t,e,n){var i=qg({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,f,d,u,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[We]=e,a=ll(n,1),Vs(n,We),n.setAttribute("transform",c)):(c=getComputedStyle(n)[We],o[We]=e,a=ll(n,1),o[We]=c);for(l in Pr)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(u=bn(c),p=bn(h),f=u!==p?as(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new Hn(t._pt,a,l,f,d-f,mp),t._pt.u=p||0,t._props.push(l));qg(a,i)};Vn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});mh[t>1?"border"+r:r]=function(a,l,c,h,f){var d,u;if(arguments.length<4)return d=o.map(function(p){return Rr(a,p,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},o.forEach(function(p,_){return u[p]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,u,f)}});var bp={name:"css",register:_p,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,f,d,u,p,_,m,g,v,y,x,E,b,w,C;vp||_p(),this.styles=this.styles||Jg(t),C=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(jn[_]&&ap(_,e,n,i,t,s)))){if(u=typeof h,p=mh[_],u==="function"&&(h=h.call(n,i,t,s),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=Jo(h)),p)p(this,t,_,h,n)&&(w=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",Ar.lastIndex=0,Ar.test(c)||(m=bn(c),g=bn(h)),g?m!==g&&(c=as(t,_,c,g)+g):m&&(h+=m),this.add(a,"setProperty",c,h,i,s,0,0,_),o.push(_),C.push(_,0,a[_]);else if(u!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],fn(c)&&~c.indexOf("random(")&&(c=Jo(c)),bn(c+"")||c==="auto"||(c+=ei.units[_]||bn(Rr(t,_))||""),(c+"").charAt(1)==="="&&(c=Rr(t,_))):c=Rr(t,_),d=parseFloat(c),v=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),f=parseFloat(h),_ in ji&&(_==="autoAlpha"&&(d===1&&Rr(t,"visibility")==="hidden"&&f&&(d=0),C.push("visibility",0,a.visibility),os(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=ji[_],~_.indexOf(",")&&(_=_.split(",")[0]))),y=_ in Pr,y){if(this.styles.save(_),x||(E=t._gsap,E.renderTransform&&!e.parseTransform||ll(t,e.parseTransform),b=e.smoothOrigin!==!1&&E.smooth,x=this._pt=new Hn(this._pt,a,We,0,1,E.renderTransform,E,0,-1),x.dep=1),_==="scale")this._pt=new Hn(this._pt,E,"scaleY",E.scaleY,(v?Ns(E.scaleY,v+f):f)-E.scaleY||0,mp),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){C.push(ni,0,a[ni]),h=KT(h),E.svg?xp(t,h,0,b,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==E.zOrigin&&os(this,E,"zOrigin",E.zOrigin,g),os(this,a,_,gh(c),gh(h)));continue}else if(_==="svgOrigin"){xp(t,h,1,b,0,this);continue}else if(_ in t_){eE(this,E,_,d,v?Ns(d,v+h):h);continue}else if(_==="smoothOrigin"){os(this,E,"smooth",E.smooth,h);continue}else if(_==="force3D"){E[_]=h;continue}else if(_==="transform"){nE(this,h,t);continue}}else _ in a||(_=ta(_)||_);if(y||(f||f===0)&&(d||d===0)&&!FT.test(h)&&_ in a)m=(c+"").substr((d+"").length),f||(f=0),g=bn(h)||(_ in ei.units?ei.units[_]:m),m!==g&&(d=as(t,_,c,g)),this._pt=new Hn(this._pt,y?E:a,_,d,(v?Ns(d,v+f):f)-d,!y&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?kT:mp),this._pt.u=g||0,m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=zT);else if(_ in a)JT.call(this,t,_,c,v?v+h:h);else if(_ in t)this.add(t,_,c||t[_],v?v+h:h,i,s);else if(_!=="parseTransform"){hh(_,h);continue}y||(_ in a?C.push(_,0,a[_]):C.push(_,1,c||t[_])),o.push(_)}}w&&fp(this)},render:function(t,e){if(e.tween._time||!yp())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Rr,aliases:ji,getSetter:function(t,e,n){var i=ji[e];return i&&i.indexOf(",")<0&&(e=i),e in Pr&&e!==ni&&(t._gsap.x||Rr(t,"x"))?n&&zg===n?e==="scale"?WT:GT:(zg=n||{})&&(e==="scale"?XT:qT):t.style&&!ch(t.style[e])?VT:~e.indexOf("-")?HT:ph(t,e)},core:{_removeProperty:Vs,_getMatrix:Sp}};Ln.utils.checkPrefix=ta;Ln.core.getStyleSaver=Jg;(function(r,t,e,n){var i=Vn(r+","+t+","+e,function(s){Pr[s]=1});Vn(t,function(s){ei.units[s]="deg",t_[s]=1}),ji[i[13]]=r+","+t,Vn(n,function(s){var o=s.split(":");ji[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Vn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ei.units[r]="px"});Ln.registerPlugin(bp);var dn=Ln.registerPlugin(bp)||Ln,SA=dn.core.Tween;function i_(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function iE(r,t,e){return t&&i_(r.prototype,t),e&&i_(r,e),r}var wn,vh,rE,ui,ls,cs,na,s_,Hs,hl,o_,Ir,Fi,a_,l_=function(){return wn||typeof window<"u"&&(wn=window.gsap)&&wn.registerPlugin&&wn},c_=1,ea=[],he=[],Bi=[],ul=Date.now,wp=function(t,e){return e},sE=function(){var t=hl.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,he),i.push.apply(i,Bi),he=n,Bi=i,wp=function(o,a){return e[o](a)}},Dr=function(t,e){return~Bi.indexOf(t)&&Bi[Bi.indexOf(t)+1][e]},fl=function(t){return!!~o_.indexOf(t)},Wn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Gn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},_h="scrollLeft",xh="scrollTop",Tp=function(){return Ir&&Ir.isPressed||he.cache++},yh=function(t,e){var n=function i(s){if(s||s===0){c_&&(ui.history.scrollRestoration="manual");var o=Ir&&Ir.isPressed;s=i.v=Math.round(s)||(Ir&&Ir.iOS?1:0),t(s),i.cacheID=he.cache,o&&wp("ss",s)}else(e||he.cache!==i.cacheID||wp("ref"))&&(i.cacheID=he.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Dn={s:_h,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:yh(function(r){return arguments.length?ui.scrollTo(r,on.sc()):ui.pageXOffset||ls[_h]||cs[_h]||na[_h]||0})},on={s:xh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Dn,sc:yh(function(r){return arguments.length?ui.scrollTo(Dn.sc(),r):ui.pageYOffset||ls[xh]||cs[xh]||na[xh]||0})},Xn=function(t,e){return(e&&e._ctx&&e._ctx.selector||wn.utils.toArray)(t)[0]||(typeof t=="string"&&wn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Lr=function(t,e){var n=e.s,i=e.sc;fl(t)&&(t=ls.scrollingElement||cs);var s=he.indexOf(t),o=i===on.sc?1:2;!~s&&(s=he.push(t)-1),he[s+o]||Wn(t,"scroll",Tp);var a=he[s+o],l=a||(he[s+o]=yh(Dr(t,n),!0)||(fl(t)?i:yh(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=wn.getProperty(t,"scrollBehavior")==="smooth"),l},Mh=function(t,e,n){var i=t,s=t,o=ul(),a=o,l=e||50,c=Math.max(500,l*3),h=function(p,_){var m=ul();_||m-o>l?(s=i,i=p,a=o,o=m):n?i+=p:i=s+(p-s)/(m-a)*(o-a)},f=function(){s=i=n?0:i,a=o=0},d=function(p){var _=a,m=s,g=ul();return(p||p===0)&&p!==i&&h(p),o===a||g-a>c?0:(i+(n?m:-m))/((n?g:o)-_)*1e3};return{update:h,reset:f,getVelocity:d}},cl=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},r_=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},h_=function(){hl=wn.core.globals().ScrollTrigger,hl&&hl.core&&sE()},u_=function(t){return wn=t||l_(),!vh&&wn&&typeof document<"u"&&document.body&&(ui=window,ls=document,cs=ls.documentElement,na=ls.body,o_=[ui,ls,cs,na],rE=wn.utils.clamp,a_=wn.core.context||function(){},Hs="onpointerenter"in na?"pointer":"mouse",s_=Qe.isTouch=ui.matchMedia&&ui.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ui||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Fi=Qe.eventTypes=("ontouchstart"in cs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in cs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return c_=0},500),h_(),vh=1),vh};Dn.op=on;he.cache=0;var Qe=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){vh||u_(wn)||console.warn("Please gsap.registerPlugin(Observer)"),hl||h_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,g=n.onDragEnd,v=n.onDrag,y=n.onPress,x=n.onRelease,E=n.onRight,b=n.onLeft,w=n.onUp,C=n.onDown,S=n.onChangeX,M=n.onChangeY,P=n.onChange,D=n.onToggleX,O=n.onToggleY,F=n.onHover,W=n.onHoverEnd,H=n.onMove,$=n.ignoreCheck,G=n.isNormalizer,lt=n.onGestureStart,L=n.onGestureEnd,ft=n.onWheel,Ut=n.onEnable,jt=n.onDisable,Z=n.onClick,ct=n.scrollSpeed,vt=n.capture,ht=n.allowClicks,bt=n.lockAxis,Dt=n.onLockAxis;this.target=a=Xn(a)||cs,this.vars=n,u&&(u=wn.utils.toArray(u)),i=i||1e-9,s=s||0,p=p||1,ct=ct||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ui.getComputedStyle(na).lineHeight)||22);var Nt,qt,st,rt,I,At,at,B=this,dt=0,kt=0,wt=n.passive||!h,R=Lr(a,Dn),T=Lr(a,on),X=R(),Q=T(),nt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Fi[0]==="pointerdown",j=fl(a),k=a.ownerDocument||ls,K=[0,0,0],et=[0,0,0],yt=0,it=function(){return yt=ul()},ut=function(zt,ne){return(B.event=zt)&&u&&~u.indexOf(zt.target)||ne&&nt&&zt.pointerType!=="touch"||$&&$(zt,ne)},Tt=function(){B._vx.reset(),B._vy.reset(),qt.pause(),f&&f(B)},Pt=function(){var zt=B.deltaX=r_(K),ne=B.deltaY=r_(et),Et=Math.abs(zt)>=i,Qt=Math.abs(ne)>=i;P&&(Et||Qt)&&P(B,zt,ne,K,et),Et&&(E&&B.deltaX>0&&E(B),b&&B.deltaX<0&&b(B),S&&S(B),D&&B.deltaX<0!=dt<0&&D(B),dt=B.deltaX,K[0]=K[1]=K[2]=0),Qt&&(C&&B.deltaY>0&&C(B),w&&B.deltaY<0&&w(B),M&&M(B),O&&B.deltaY<0!=kt<0&&O(B),kt=B.deltaY,et[0]=et[1]=et[2]=0),(rt||st)&&(H&&H(B),st&&(v(B),st=!1),rt=!1),At&&!(At=!1)&&Dt&&Dt(B),I&&(ft(B),I=!1),Nt=0},Ct=function(zt,ne,Et){K[Et]+=zt,et[Et]+=ne,B._vx.update(zt),B._vy.update(ne),c?Nt||(Nt=requestAnimationFrame(Pt)):Pt()},Yt=function(zt,ne){bt&&!at&&(B.axis=at=Math.abs(zt)>Math.abs(ne)?"x":"y",At=!0),at!=="y"&&(K[2]+=zt,B._vx.update(zt,!0)),at!=="x"&&(et[2]+=ne,B._vy.update(ne,!0)),c?Nt||(Nt=requestAnimationFrame(Pt)):Pt()},Ht=function(zt){if(!ut(zt,1)){zt=cl(zt,h);var ne=zt.clientX,Et=zt.clientY,Qt=ne-B.x,Vt=Et-B.y,Kt=B.isDragging;B.x=ne,B.y=Et,(Kt||Math.abs(B.startX-ne)>=s||Math.abs(B.startY-Et)>=s)&&(v&&(st=!0),Kt||(B.isDragging=!0),Yt(Qt,Vt),Kt||m&&m(B))}},le=B.onPress=function(It){ut(It,1)||It&&It.button||(B.axis=at=null,qt.pause(),B.isPressed=!0,It=cl(It),dt=kt=0,B.startX=B.x=It.clientX,B.startY=B.y=It.clientY,B._vx.reset(),B._vy.reset(),Wn(G?a:k,Fi[1],Ht,wt,!0),B.deltaX=B.deltaY=0,y&&y(B))},U=B.onRelease=function(It){if(!ut(It,1)){Gn(G?a:k,Fi[1],Ht,!0);var zt=!isNaN(B.y-B.startY),ne=B.isDragging,Et=ne&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),Qt=cl(It);!Et&&zt&&(B._vx.reset(),B._vy.reset(),h&&ht&&wn.delayedCall(.08,function(){if(ul()-yt>300&&!It.defaultPrevented){if(It.target.click)It.target.click();else if(k.createEvent){var Vt=k.createEvent("MouseEvents");Vt.initMouseEvent("click",!0,!0,ui,1,Qt.screenX,Qt.screenY,Qt.clientX,Qt.clientY,!1,!1,!1,!1,0,null),It.target.dispatchEvent(Vt)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,f&&ne&&!G&&qt.restart(!0),g&&ne&&g(B),x&&x(B,Et)}},_t=function(zt){return zt.touches&&zt.touches.length>1&&(B.isGesturing=!0)&&lt(zt,B.isDragging)},J=function(){return(B.isGesturing=!1)||L(B)},tt=function(zt){if(!ut(zt)){var ne=R(),Et=T();Ct((ne-X)*ct,(Et-Q)*ct,1),X=ne,Q=Et,f&&qt.restart(!0)}},xt=function(zt){if(!ut(zt)){zt=cl(zt,h),ft&&(I=!0);var ne=(zt.deltaMode===1?l:zt.deltaMode===2?ui.innerHeight:1)*p;Ct(zt.deltaX*ne,zt.deltaY*ne,0),f&&!G&&qt.restart(!0)}},Mt=function(zt){if(!ut(zt)){var ne=zt.clientX,Et=zt.clientY,Qt=ne-B.x,Vt=Et-B.y;B.x=ne,B.y=Et,rt=!0,f&&qt.restart(!0),(Qt||Vt)&&Yt(Qt,Vt)}},$t=function(zt){B.event=zt,F(B)},_e=function(zt){B.event=zt,W(B)},qe=function(zt){return ut(zt)||cl(zt,h)&&Z(B)};qt=B._dc=wn.delayedCall(d||.25,Tt).pause(),B.deltaX=B.deltaY=0,B._vx=Mh(0,50,!0),B._vy=Mh(0,50,!0),B.scrollX=R,B.scrollY=T,B.isDragging=B.isGesturing=B.isPressed=!1,a_(this),B.enable=function(It){return B.isEnabled||(Wn(j?k:a,"scroll",Tp),o.indexOf("scroll")>=0&&Wn(j?k:a,"scroll",tt,wt,vt),o.indexOf("wheel")>=0&&Wn(a,"wheel",xt,wt,vt),(o.indexOf("touch")>=0&&s_||o.indexOf("pointer")>=0)&&(Wn(a,Fi[0],le,wt,vt),Wn(k,Fi[2],U),Wn(k,Fi[3],U),ht&&Wn(a,"click",it,!0,!0),Z&&Wn(a,"click",qe),lt&&Wn(k,"gesturestart",_t),L&&Wn(k,"gestureend",J),F&&Wn(a,Hs+"enter",$t),W&&Wn(a,Hs+"leave",_e),H&&Wn(a,Hs+"move",Mt)),B.isEnabled=!0,It&&It.type&&le(It),Ut&&Ut(B)),B},B.disable=function(){B.isEnabled&&(ea.filter(function(It){return It!==B&&fl(It.target)}).length||Gn(j?k:a,"scroll",Tp),B.isPressed&&(B._vx.reset(),B._vy.reset(),Gn(G?a:k,Fi[1],Ht,!0)),Gn(j?k:a,"scroll",tt,vt),Gn(a,"wheel",xt,vt),Gn(a,Fi[0],le,vt),Gn(k,Fi[2],U),Gn(k,Fi[3],U),Gn(a,"click",it,!0),Gn(a,"click",qe),Gn(k,"gesturestart",_t),Gn(k,"gestureend",J),Gn(a,Hs+"enter",$t),Gn(a,Hs+"leave",_e),Gn(a,Hs+"move",Mt),B.isEnabled=B.isPressed=B.isDragging=!1,jt&&jt(B))},B.kill=B.revert=function(){B.disable();var It=ea.indexOf(B);It>=0&&ea.splice(It,1),Ir===B&&(Ir=0)},ea.push(B),G&&fl(a)&&(Ir=B),B.enable(_)},iE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Qe.version="3.12.5";Qe.create=function(r){return new Qe(r)};Qe.register=u_;Qe.getAll=function(){return ea.slice()};Qe.getById=function(r){return ea.filter(function(t){return t.vars.id===r})[0]};l_()&&wn.registerPlugin(Qe);var Ft,sa,pe,Xe,zi,Be,R_,Fh,Tl,vl,pl,Sh,Un,Vh,Dp,Yn,f_,d_,oa,P_,Ep,I_,qn,Up,L_,D_,hs,Np,kp,aa,Vp,Bh,Op,Ap,bh=1,Nn=Date.now,Cp=Nn(),Ei=0,ml=0,p_=function(t,e,n){var i=di(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},m_=function(t,e){return e&&(!di(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},oE=function r(){return ml&&requestAnimationFrame(r)},g_=function(){return Vh=1},__=function(){return Vh=0},tr=function(t){return t},gl=function(t){return Math.round(t*1e5)/1e5||0},U_=function(){return typeof window<"u"},N_=function(){return Ft||U_()&&(Ft=window.gsap)&&Ft.registerPlugin&&Ft},Zs=function(t){return!!~R_.indexOf(t)},O_=function(t){return(t==="Height"?Vp:pe["inner"+t])||zi["client"+t]||Be["client"+t]},F_=function(t){return Dr(t,"getBoundingClientRect")||(Zs(t)?function(){return Oh.width=pe.innerWidth,Oh.height=Vp,Oh}:function(){return Ur(t)})},aE=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Dr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?O_(s):t["client"+s])||0}},lE=function(t,e){return!e||~Bi.indexOf(t)?F_(t):function(){return Oh}},er=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Dr(t,n))?o()-F_(t)()[s]:Zs(t)?(zi[n]||Be[n])-O_(i):t[n]-t["offset"+i])},wh=function(t,e){for(var n=0;n<oa.length;n+=3)(!e||~e.indexOf(oa[n+1]))&&t(oa[n],oa[n+1],oa[n+2])},di=function(t){return typeof t=="string"},$n=function(t){return typeof t=="function"},_l=function(t){return typeof t=="number"},Gs=function(t){return typeof t=="object"},dl=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Rp=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},ia=Math.abs,B_="left",z_="top",Hp="right",Gp="bottom",Xs="width",qs="height",yl="Right",Ml="Left",Sl="Top",bl="Bottom",an="padding",wi="margin",ca="Width",Wp="Height",pn="px",Ti=function(t){return pe.getComputedStyle(t)},cE=function(t){var e=Ti(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},x_=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ur=function(t,e){var n=e&&Ti(t)[Dp]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ft.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},zh=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},k_=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},hE=function(t){return function(e){return Ft.utils.snap(k_(t),e)}},Xp=function(t){var e=Ft.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},uE=function(t){return function(e,n){return Xp(k_(t))(e,n.direction)}},Th=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},yn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},vn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Eh=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},v_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ah={toggleActions:"play",anticipatePin:0},kh={top:0,left:0,center:.5,bottom:1,right:1},Lh=function(t,e){if(di(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in kh?kh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Ch=function(t,e,n,i,s,o,a,l){var c=s.startColor,h=s.endColor,f=s.fontSize,d=s.indent,u=s.fontWeight,p=Xe.createElement("div"),_=Zs(n)||Dr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,g=_?Be:n,v=t.indexOf("start")!==-1,y=v?c:h,x="border-color:"+y+";font-size:"+f+";color:"+y+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(x+=(i===on?Hp:Gp)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=x,p.innerText=e||e===0?t+"-"+e:t,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],Dh(p,0,i,v),p},Dh=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+ca]=1,s["border"+a+ca]=0,s[n.p]=e+"px",Ft.set(t,s)},ue=[],Fp={},El,y_=function(){return Nn()-Ei>34&&(El||(El=requestAnimationFrame(Nr)))},ra=function(){(!qn||!qn.isPressed||qn.startX>Be.clientWidth)&&(he.cache++,qn?El||(El=requestAnimationFrame(Nr)):Nr(),Ei||Js("scrollStart"),Ei=Nn())},Pp=function(){D_=pe.innerWidth,L_=pe.innerHeight},xl=function(){he.cache++,!Un&&!I_&&!Xe.fullscreenElement&&!Xe.webkitFullscreenElement&&(!Up||D_!==pe.innerWidth||Math.abs(pe.innerHeight-L_)>pe.innerHeight*.25)&&Fh.restart(!0)},$s={},fE=[],V_=function r(){return vn(ae,"scrollEnd",r)||Ws(!0)},Js=function(t){return $s[t]&&$s[t].map(function(e){return e()})||fE},fi=[],H_=function(t){for(var e=0;e<fi.length;e+=5)(!t||fi[e+4]&&fi[e+4].query===t)&&(fi[e].style.cssText=fi[e+1],fi[e].getBBox&&fi[e].setAttribute("transform",fi[e+2]||""),fi[e+3].uncache=1)},qp=function(t,e){var n;for(Yn=0;Yn<ue.length;Yn++)n=ue[Yn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Bh=!0,e&&H_(e),e||Js("revert")},G_=function(t,e){he.cache++,(e||!Zn)&&he.forEach(function(n){return $n(n)&&n.cacheID++&&(n.rec=0)}),di(t)&&(pe.history.scrollRestoration=kp=t)},Zn,Ys=0,M_,dE=function(){if(M_!==Ys){var t=M_=Ys;requestAnimationFrame(function(){return t===Ys&&Ws(!0)})}},W_=function(){Be.appendChild(aa),Vp=!qn&&aa.offsetHeight||pe.innerHeight,Be.removeChild(aa)},S_=function(t){return Tl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Ws=function(t,e){if(Ei&&!t&&!Bh){yn(ae,"scrollEnd",V_);return}W_(),Zn=ae.isRefreshing=!0,he.forEach(function(i){return $n(i)&&++i.cacheID&&(i.rec=i())});var n=Js("refreshInit");P_&&ae.sort(),e||qp(),he.forEach(function(i){$n(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ue.slice(0).forEach(function(i){return i.refresh()}),Bh=!1,ue.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Op=1,S_(!0),ue.forEach(function(i){var s=er(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),S_(!1),Op=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),he.forEach(function(i){$n(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),G_(kp,1),Fh.pause(),Ys++,Zn=2,Nr(2),ue.forEach(function(i){return $n(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Zn=ae.isRefreshing=!1,Js("refresh")},Bp=0,Uh=1,wl,Nr=function(t){if(t===2||!Zn&&!Bh){ae.isUpdating=!0,wl&&wl.update(0);var e=ue.length,n=Nn(),i=n-Cp>=50,s=e&&ue[0].scroll();if(Uh=Bp>s?-1:1,Zn||(Bp=s),i&&(Ei&&!Vh&&n-Ei>200&&(Ei=0,Js("scrollEnd")),pl=Cp,Cp=n),Uh<0){for(Yn=e;Yn-- >0;)ue[Yn]&&ue[Yn].update(0,i);Uh=1}else for(Yn=0;Yn<e;Yn++)ue[Yn]&&ue[Yn].update(0,i);ae.isUpdating=!1}El=0},zp=[B_,z_,Gp,Hp,wi+bl,wi+yl,wi+Sl,wi+Ml,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Nh=zp.concat([Xs,qs,"boxSizing","max"+ca,"max"+Wp,"position",wi,an,an+Sl,an+yl,an+bl,an+Ml]),pE=function(t,e,n){la(n);var i=t._gsap;if(i.spacerIsNative)la(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Ip=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=zp.length,o=e.style,a=t.style,l;s--;)l=zp[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Gp]=a[Hp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Xs]=zh(t,Dn)+pn,o[qs]=zh(t,on)+pn,o[an]=a[wi]=a[z_]=a[B_]="0",la(i),a[Xs]=a["max"+ca]=n[Xs],a[qs]=a["max"+Wp]=n[qs],a[an]=n[an],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},mE=/([A-Z])/g,la=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ft.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(mE,"-$1").toLowerCase())}},Rh=function(t){for(var e=Nh.length,n=t.style,i=[],s=0;s<e;s++)i.push(Nh[s],n[Nh[s]]);return i.t=t,i},gE=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Oh={left:0,top:0},b_=function(t,e,n,i,s,o,a,l,c,h,f,d,u,p){$n(t)&&(t=t(l)),di(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Lh("0"+t.substr(3),n):0));var _=u?u.time():0,m,g,v;if(u&&u.seek(0),isNaN(t)||(t=+t),_l(t))u&&(t=Ft.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),a&&Dh(a,n,i,!0);else{$n(e)&&(e=e(l));var y=(t||"0").split(" "),x,E,b,w;v=Xn(e,l)||Be,x=Ur(v)||{},(!x||!x.left&&!x.top)&&Ti(v).display==="none"&&(w=v.style.display,v.style.display="block",x=Ur(v),w?v.style.display=w:v.style.removeProperty("display")),E=Lh(y[0],x[i.d]),b=Lh(y[1]||"0",n),t=x[i.p]-c[i.p]-h+E+s-b,a&&Dh(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var C=t+n,S=o._isStart;m="scroll"+i.d2,Dh(o,C,i,S&&C>20||!S&&(f?Math.max(Be[m],zi[m]):o.parentNode[m])<=C+1),f&&(c=Ur(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+pn))}return u&&v&&(m=Ur(v),u.seek(d),g=Ur(v),u._caScrollDist=m[i.p]-g[i.p],t=t/u._caScrollDist*d),u&&u.seek(_),u?t:Math.round(t)},_E=/(webkit|moz|length|cssText|inset)/i,w_=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Be){t._stOrig=s.cssText,a=Ti(t);for(o in a)!+o&&!_E.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ft.core.getCache(t).uncache=1,e.appendChild(t)}},X_=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},Ph=function(t,e,n){var i={};i[e.p]="+="+n,Ft.set(t,i)},T_=function(t,e){var n=Lr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,h,f){var d=o.tween,u=l.onComplete,p={};c=c||n();var _=X_(n,c,function(){d.kill(),o.tween=0});return f=h&&f||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){he.cache++,o.tween&&Nr()},l.onComplete=function(){o.tween=0,u&&u.call(d)},d=o.tween=Ft.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},yn(t,"wheel",n.wheelHandler),ae.isTouch&&yn(t,"touchmove",n.wheelHandler),s},ae=(function(){function r(e,n){sa||r.register(Ft)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Np(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ml){this.update=this.refresh=this.kill=tr;return}n=x_(di(n)||_l(n)||n.nodeType?{trigger:n}:n,Ah);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,f=s.scrub,d=s.trigger,u=s.pin,p=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,y=s.once,x=s.snap,E=s.pinReparent,b=s.pinSpacer,w=s.containerAnimation,C=s.fastScrollEnd,S=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Dn:on,P=!f&&f!==0,D=Xn(n.scroller||pe),O=Ft.core.getCache(D),F=Zs(D),W=("pinType"in n?n.pinType:Dr(D,"pinType")||F&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],$=P&&n.toggleActions.split(" "),G="markers"in n?n.markers:Ah.markers,lt=F?0:parseFloat(Ti(D)["border"+M.p2+ca])||0,L=this,ft=n.onRefreshInit&&function(){return n.onRefreshInit(L)},Ut=aE(D,F,M),jt=lE(D,F),Z=0,ct=0,vt=0,ht=Lr(D,M),bt,Dt,Nt,qt,st,rt,I,At,at,B,dt,kt,wt,R,T,X,Q,nt,j,k,K,et,yt,it,ut,Tt,Pt,Ct,Yt,Ht,le,U,_t,J,tt,xt,Mt,$t,_e;if(L._startClamp=L._endClamp=!1,L._dir=M,m*=45,L.scroller=D,L.scroll=w?w.time.bind(w):ht,qt=ht(),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(P_=1,n.refreshPriority===-9999&&(wl=L)),O.tweenScroll=O.tweenScroll||{top:T_(D,on),left:T_(D,Dn)},L.tweenTo=bt=O.tweenScroll[M.p],L.scrubDuration=function(Et){_t=_l(Et)&&Et,_t?U?U.duration(Et):U=Ft.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:_t,paused:!0,onComplete:function(){return g&&g(L)}}):(U&&U.progress(1).kill(),U=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(f),Ht=0,l||(l=i.vars.id)),x&&((!Gs(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Be.style&&Ft.set(F?[Be,zi]:D,{scrollBehavior:"auto"}),he.forEach(function(Et){return $n(Et)&&Et.target===(F?Xe.scrollingElement||zi:D)&&(Et.smooth=!1)}),Nt=$n(x.snapTo)?x.snapTo:x.snapTo==="labels"?hE(i):x.snapTo==="labelsDirectional"?uE(i):x.directional!==!1?function(Et,Qt){return Xp(x.snapTo)(Et,Nn()-ct<500?0:Qt.direction)}:Ft.utils.snap(x.snapTo),J=x.duration||{min:.1,max:2},J=Gs(J)?vl(J.min,J.max):vl(J,J),tt=Ft.delayedCall(x.delay||_t/2||.1,function(){var Et=ht(),Qt=Nn()-ct<500,Vt=bt.tween;if((Qt||Math.abs(L.getVelocity())<10)&&!Vt&&!Vh&&Z!==Et){var Kt=(Et-rt)/R,tn=i&&!P?i.totalProgress():Kt,ce=Qt?0:(tn-le)/(Nn()-pl)*1e3||0,Le=Ft.utils.clamp(-Kt,1-Kt,ia(ce/2)*ce/.185),cn=Kt+(x.inertia===!1?0:Le),Ae,Ce,ve=x,ri=ve.onStart,Oe=ve.onInterrupt,Fn=ve.onComplete;if(Ae=Nt(cn,L),_l(Ae)||(Ae=cn),Ce=Math.round(rt+Ae*R),Et<=I&&Et>=rt&&Ce!==Et){if(Vt&&!Vt._initted&&Vt.data<=ia(Ce-Et))return;x.inertia===!1&&(Le=Ae-Kt),bt(Ce,{duration:J(ia(Math.max(ia(cn-tn),ia(Ae-tn))*.185/ce/.05||0)),ease:x.ease||"power3",data:ia(Ce-Et),onInterrupt:function(){return tt.restart(!0)&&Oe&&Oe(L)},onComplete:function(){L.update(),Z=ht(),i&&(U?U.resetTo("totalProgress",Ae,i._tTime/i._tDur):i.progress(Ae)),Ht=le=i&&!P?i.totalProgress():L.progress,v&&v(L),Fn&&Fn(L)}},Et,Le*R,Ce-Et-Le*R),ri&&ri(L,bt.tween)}}else L.isActive&&Z!==Et&&tt.restart(!0)}).pause()),l&&(Fp[l]=L),d=L.trigger=Xn(d||u!==!0&&u),_e=d&&d._gsap&&d._gsap.stRevert,_e&&(_e=_e(L)),u=u===!0?d:Xn(u),di(a)&&(a={targets:d,className:a}),u&&(p===!1||p===wi||(p=!p&&u.parentNode&&u.parentNode.style&&Ti(u.parentNode).display==="flex"?!1:an),L.pin=u,Dt=Ft.core.getCache(u),Dt.spacer?T=Dt.pinState:(b&&(b=Xn(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Dt.spacerIsNative=!!b,b&&(Dt.spacerState=Rh(b))),Dt.spacer=nt=b||Xe.createElement("div"),nt.classList.add("pin-spacer"),l&&nt.classList.add("pin-spacer-"+l),Dt.pinState=T=Rh(u)),n.force3D!==!1&&Ft.set(u,{force3D:!0}),L.spacer=nt=Dt.spacer,Yt=Ti(u),it=Yt[p+M.os2],k=Ft.getProperty(u),K=Ft.quickSetter(u,M.a,pn),Ip(u,nt,Yt),Q=Rh(u)),G){kt=Gs(G)?x_(G,v_):v_,B=Ch("scroller-start",l,D,M,kt,0),dt=Ch("scroller-end",l,D,M,kt,0,B),j=B["offset"+M.op.d2];var qe=Xn(Dr(D,"content")||D);At=this.markerStart=Ch("start",l,qe,M,kt,j,0,w),at=this.markerEnd=Ch("end",l,qe,M,kt,j,0,w),w&&($t=Ft.quickSetter([At,at],M.a,pn)),!W&&!(Bi.length&&Dr(D,"fixedMarkers")===!0)&&(cE(F?Be:D),Ft.set([B,dt],{force3D:!0}),Tt=Ft.quickSetter(B,M.a,pn),Ct=Ft.quickSetter(dt,M.a,pn))}if(w){var It=w.vars.onUpdate,zt=w.vars.onUpdateParams;w.eventCallback("onUpdate",function(){L.update(0,0,1),It&&It.apply(w,zt||[])})}if(L.previous=function(){return ue[ue.indexOf(L)-1]},L.next=function(){return ue[ue.indexOf(L)+1]},L.revert=function(Et,Qt){if(!Qt)return L.kill(!0);var Vt=Et!==!1||!L.enabled,Kt=Un;Vt!==L.isReverted&&(Vt&&(xt=Math.max(ht(),L.scroll.rec||0),vt=L.progress,Mt=i&&i.progress()),At&&[At,at,B,dt].forEach(function(tn){return tn.style.display=Vt?"none":"block"}),Vt&&(Un=L,L.update(Vt)),u&&(!E||!L.isActive)&&(Vt?pE(u,nt,T):Ip(u,nt,Ti(u),ut)),Vt||L.update(Vt),Un=Kt,L.isReverted=Vt)},L.refresh=function(Et,Qt,Vt,Kt){if(!((Un||!L.enabled)&&!Qt)){if(u&&Et&&Ei){yn(r,"scrollEnd",V_);return}!Zn&&ft&&ft(L),Un=L,bt.tween&&!Vt&&(bt.tween.kill(),bt.tween=0),U&&U.pause(),_&&i&&i.revert({kill:!1}).invalidate(),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var tn=Ut(),ce=jt(),Le=w?w.duration():er(D,M),cn=R<=.01,Ae=0,Ce=Kt||0,ve=Gs(Vt)?Vt.end:n.end,ri=n.endTrigger||d,Oe=Gs(Vt)?Vt.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),Fn=L.pinnedContainer=n.pinnedContainer&&Xn(n.pinnedContainer,L),A=d&&Math.max(0,ue.indexOf(L))||0,z=A,q,Y,V,mt,gt,St,Lt,Jt,te,Bt,ee,xe,ye;for(G&&Gs(Vt)&&(xe=Ft.getProperty(B,M.p),ye=Ft.getProperty(dt,M.p));z--;)St=ue[z],St.end||St.refresh(0,1)||(Un=L),Lt=St.pin,Lt&&(Lt===d||Lt===u||Lt===Fn)&&!St.isReverted&&(Bt||(Bt=[]),Bt.unshift(St),St.revert(!0,!0)),St!==ue[z]&&(A--,z--);for($n(Oe)&&(Oe=Oe(L)),Oe=p_(Oe,"start",L),rt=b_(Oe,d,tn,M,ht(),At,B,L,ce,lt,W,Le,w,L._startClamp&&"_startClamp")||(u?-.001:0),$n(ve)&&(ve=ve(L)),di(ve)&&!ve.indexOf("+=")&&(~ve.indexOf(" ")?ve=(di(Oe)?Oe.split(" ")[0]:"")+ve:(Ae=Lh(ve.substr(2),tn),ve=di(Oe)?Oe:(w?Ft.utils.mapRange(0,w.duration(),w.scrollTrigger.start,w.scrollTrigger.end,rt):rt)+Ae,ri=d)),ve=p_(ve,"end",L),I=Math.max(rt,b_(ve||(ri?"100% 0":Le),ri,tn,M,ht()+Ae,at,dt,L,ce,lt,W,Le,w,L._endClamp&&"_endClamp"))||-.001,Ae=0,z=A;z--;)St=ue[z],Lt=St.pin,Lt&&St.start-St._pinPush<=rt&&!w&&St.end>0&&(q=St.end-(L._startClamp?Math.max(0,St.start):St.start),(Lt===d&&St.start-St._pinPush<rt||Lt===Fn)&&isNaN(Oe)&&(Ae+=q*(1-St.progress)),Lt===u&&(Ce+=q));if(rt+=Ae,I+=Ae,L._startClamp&&(L._startClamp+=Ae),L._endClamp&&!Zn&&(L._endClamp=I||-.001,I=Math.min(I,er(D,M))),R=I-rt||(rt-=.01)&&.001,cn&&(vt=Ft.utils.clamp(0,1,Ft.utils.normalize(rt,I,xt))),L._pinPush=Ce,At&&Ae&&(q={},q[M.a]="+="+Ae,Fn&&(q[M.p]="-="+ht()),Ft.set([At,at],q)),u&&!(Op&&L.end>=er(D,M)))q=Ti(u),mt=M===on,V=ht(),et=parseFloat(k(M.a))+Ce,!Le&&I>1&&(ee=(F?Xe.scrollingElement||zi:D).style,ee={style:ee,value:ee["overflow"+M.a.toUpperCase()]},F&&Ti(Be)["overflow"+M.a.toUpperCase()]!=="scroll"&&(ee.style["overflow"+M.a.toUpperCase()]="scroll")),Ip(u,nt,q),Q=Rh(u),Y=Ur(u,!0),Jt=W&&Lr(D,mt?Dn:on)(),p?(ut=[p+M.os2,R+Ce+pn],ut.t=nt,z=p===an?zh(u,M)+R+Ce:0,z&&(ut.push(M.d,z+pn),nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=z+pn)),la(ut),Fn&&ue.forEach(function(rn){rn.pin===Fn&&rn.vars.pinSpacing!==!1&&(rn._subPinOffset=!0)}),W&&ht(xt)):(z=zh(u,M),z&&nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=z+pn)),W&&(gt={top:Y.top+(mt?V-rt:Jt)+pn,left:Y.left+(mt?Jt:V-rt)+pn,boxSizing:"border-box",position:"fixed"},gt[Xs]=gt["max"+ca]=Math.ceil(Y.width)+pn,gt[qs]=gt["max"+Wp]=Math.ceil(Y.height)+pn,gt[wi]=gt[wi+Sl]=gt[wi+yl]=gt[wi+bl]=gt[wi+Ml]="0",gt[an]=q[an],gt[an+Sl]=q[an+Sl],gt[an+yl]=q[an+yl],gt[an+bl]=q[an+bl],gt[an+Ml]=q[an+Ml],X=gE(T,gt,E),Zn&&ht(0)),i?(te=i._initted,Ep(1),i.render(i.duration(),!0,!0),yt=k(M.a)-et+R+Ce,Pt=Math.abs(R-yt)>1,W&&Pt&&X.splice(X.length-2,2),i.render(0,!0,!0),te||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Ep(0)):yt=R,ee&&(ee.value?ee.style["overflow"+M.a.toUpperCase()]=ee.value:ee.style.removeProperty("overflow-"+M.a));else if(d&&ht()&&!w)for(Y=d.parentNode;Y&&Y!==Be;)Y._pinOffset&&(rt-=Y._pinOffset,I-=Y._pinOffset),Y=Y.parentNode;Bt&&Bt.forEach(function(rn){return rn.revert(!1,!0)}),L.start=rt,L.end=I,qt=st=Zn?xt:ht(),!w&&!Zn&&(qt<xt&&ht(xt),L.scroll.rec=0),L.revert(!1,!0),ct=Nn(),tt&&(Z=-1,tt.restart(!0)),Un=0,i&&P&&(i._initted||Mt)&&i.progress()!==Mt&&i.progress(Mt||0,!0).render(i.time(),!0,!0),(cn||vt!==L.progress||w||_)&&(i&&!P&&i.totalProgress(w&&rt<-.001&&!vt?Ft.utils.normalize(rt,I,0):vt,!0),L.progress=cn||(qt-rt)/R===vt?0:vt),u&&p&&(nt._pinOffset=Math.round(L.progress*yt)),U&&U.invalidate(),isNaN(xe)||(xe-=Ft.getProperty(B,M.p),ye-=Ft.getProperty(dt,M.p),Ph(B,M,xe),Ph(At,M,xe-(Kt||0)),Ph(dt,M,ye),Ph(at,M,ye-(Kt||0))),cn&&!Zn&&L.update(),h&&!Zn&&!wt&&(wt=!0,h(L),wt=!1)}},L.getVelocity=function(){return(ht()-st)/(Nn()-pl)*1e3||0},L.endAnimation=function(){dl(L.callbackAnimation),i&&(U?U.progress(1):i.paused()?P||dl(i,L.direction<0,1):dl(i,i.reversed()))},L.labelToScroll=function(Et){return i&&i.labels&&(rt||L.refresh()||rt)+i.labels[Et]/i.duration()*R||0},L.getTrailing=function(Et){var Qt=ue.indexOf(L),Vt=L.direction>0?ue.slice(0,Qt).reverse():ue.slice(Qt+1);return(di(Et)?Vt.filter(function(Kt){return Kt.vars.preventOverlaps===Et}):Vt).filter(function(Kt){return L.direction>0?Kt.end<=rt:Kt.start>=I})},L.update=function(Et,Qt,Vt){if(!(w&&!Vt&&!Et)){var Kt=Zn===!0?xt:L.scroll(),tn=Et?0:(Kt-rt)/R,ce=tn<0?0:tn>1?1:tn||0,Le=L.progress,cn,Ae,Ce,ve,ri,Oe,Fn,A;if(Qt&&(st=qt,qt=w?ht():Kt,x&&(le=Ht,Ht=i&&!P?i.totalProgress():ce)),m&&u&&!Un&&!bh&&Ei&&(!ce&&rt<Kt+(Kt-st)/(Nn()-pl)*m?ce=1e-4:ce===1&&I>Kt+(Kt-st)/(Nn()-pl)*m&&(ce=.9999)),ce!==Le&&L.enabled){if(cn=L.isActive=!!ce&&ce<1,Ae=!!Le&&Le<1,Oe=cn!==Ae,ri=Oe||!!ce!=!!Le,L.direction=ce>Le?1:-1,L.progress=ce,ri&&!Un&&(Ce=ce&&!Le?0:ce===1?1:Le===1?2:3,P&&(ve=!Oe&&$[Ce+1]!=="none"&&$[Ce+1]||$[Ce],A=i&&(ve==="complete"||ve==="reset"||ve in i))),S&&(Oe||A)&&(A||f||!i)&&($n(S)?S(L):L.getTrailing(S).forEach(function(V){return V.endAnimation()})),P||(U&&!Un&&!bh?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",ce,i._tTime/i._tDur):(U.vars.totalProgress=ce,U.invalidate().restart())):i&&i.totalProgress(ce,!!(Un&&(ct||Et)))),u){if(Et&&p&&(nt.style[p+M.os2]=it),!W)K(gl(et+yt*ce));else if(ri){if(Fn=!Et&&ce>Le&&I+1>Kt&&Kt+1>=er(D,M),E)if(!Et&&(cn||Fn)){var z=Ur(u,!0),q=Kt-rt;w_(u,Be,z.top+(M===on?q:0)+pn,z.left+(M===on?0:q)+pn)}else w_(u,nt);la(cn||Fn?X:Q),Pt&&ce<1&&cn||K(et+(ce===1&&!Fn?yt:0))}}x&&!bt.tween&&!Un&&!bh&&tt.restart(!0),a&&(Oe||y&&ce&&(ce<1||!Ap))&&Tl(a.targets).forEach(function(V){return V.classList[cn||y?"add":"remove"](a.className)}),o&&!P&&!Et&&o(L),ri&&!Un?(P&&(A&&(ve==="complete"?i.pause().totalProgress(1):ve==="reset"?i.restart(!0).pause():ve==="restart"?i.restart(!0):i[ve]()),o&&o(L)),(Oe||!Ap)&&(c&&Oe&&Rp(L,c),H[Ce]&&Rp(L,H[Ce]),y&&(ce===1?L.kill(!1,1):H[Ce]=0),Oe||(Ce=ce===1?1:3,H[Ce]&&Rp(L,H[Ce]))),C&&!cn&&Math.abs(L.getVelocity())>(_l(C)?C:2500)&&(dl(L.callbackAnimation),U?U.progress(1):dl(i,ve==="reverse"?1:!ce,1))):P&&o&&!Un&&o(L)}if(Ct){var Y=w?Kt/w.duration()*(w._caScrollDist||0):Kt;Tt(Y+(B._isFlipped?1:0)),Ct(Y)}$t&&$t(-Kt/w.duration()*(w._caScrollDist||0))}},L.enable=function(Et,Qt){L.enabled||(L.enabled=!0,yn(D,"resize",xl),F||yn(D,"scroll",ra),ft&&yn(r,"refreshInit",ft),Et!==!1&&(L.progress=vt=0,qt=st=Z=ht()),Qt!==!1&&L.refresh())},L.getTween=function(Et){return Et&&bt?bt.tween:U},L.setPositions=function(Et,Qt,Vt,Kt){if(w){var tn=w.scrollTrigger,ce=w.duration(),Le=tn.end-tn.start;Et=tn.start+Le*Et/ce,Qt=tn.start+Le*Qt/ce}L.refresh(!1,!1,{start:m_(Et,Vt&&!!L._startClamp),end:m_(Qt,Vt&&!!L._endClamp)},Kt),L.update()},L.adjustPinSpacing=function(Et){if(ut&&Et){var Qt=ut.indexOf(M.d)+1;ut[Qt]=parseFloat(ut[Qt])+Et+pn,ut[1]=parseFloat(ut[1])+Et+pn,la(ut)}},L.disable=function(Et,Qt){if(L.enabled&&(Et!==!1&&L.revert(!0,!0),L.enabled=L.isActive=!1,Qt||U&&U.pause(),xt=0,Dt&&(Dt.uncache=1),ft&&vn(r,"refreshInit",ft),tt&&(tt.pause(),bt.tween&&bt.tween.kill()&&(bt.tween=0)),!F)){for(var Vt=ue.length;Vt--;)if(ue[Vt].scroller===D&&ue[Vt]!==L)return;vn(D,"resize",xl),F||vn(D,"scroll",ra)}},L.kill=function(Et,Qt){L.disable(Et,Qt),U&&!Qt&&U.kill(),l&&delete Fp[l];var Vt=ue.indexOf(L);Vt>=0&&ue.splice(Vt,1),Vt===Yn&&Uh>0&&Yn--,Vt=0,ue.forEach(function(Kt){return Kt.scroller===L.scroller&&(Vt=1)}),Vt||Zn||(L.scroll.rec=0),i&&(i.scrollTrigger=null,Et&&i.revert({kill:!1}),Qt||i.kill()),At&&[At,at,B,dt].forEach(function(Kt){return Kt.parentNode&&Kt.parentNode.removeChild(Kt)}),wl===L&&(wl=0),u&&(Dt&&(Dt.uncache=1),Vt=0,ue.forEach(function(Kt){return Kt.pin===u&&Vt++}),Vt||(Dt.spacer=0)),n.onKill&&n.onKill(L)},ue.push(L),L.enable(!1,!1),_e&&_e(L),i&&i.add&&!R){var ne=L.update;L.update=function(){L.update=ne,rt||I||L.refresh()},Ft.delayedCall(.01,L.update),R=.01,rt=I=0}else L.refresh();u&&dE()},r.register=function(n){return sa||(Ft=n||N_(),U_()&&window.document&&r.enable(),sa=ml),sa},r.defaults=function(n){if(n)for(var i in n)Ah[i]=n[i];return Ah},r.disable=function(n,i){ml=0,ue.forEach(function(o){return o[i?"kill":"disable"](n)}),vn(pe,"wheel",ra),vn(Xe,"scroll",ra),clearInterval(Sh),vn(Xe,"touchcancel",tr),vn(Be,"touchstart",tr),Th(vn,Xe,"pointerdown,touchstart,mousedown",g_),Th(vn,Xe,"pointerup,touchend,mouseup",__),Fh.kill(),wh(vn);for(var s=0;s<he.length;s+=3)Eh(vn,he[s],he[s+1]),Eh(vn,he[s],he[s+2])},r.enable=function(){if(pe=window,Xe=document,zi=Xe.documentElement,Be=Xe.body,Ft&&(Tl=Ft.utils.toArray,vl=Ft.utils.clamp,Np=Ft.core.context||tr,Ep=Ft.core.suppressOverwrites||tr,kp=pe.history.scrollRestoration||"auto",Bp=pe.pageYOffset,Ft.core.globals("ScrollTrigger",r),Be)){ml=1,aa=document.createElement("div"),aa.style.height="100vh",aa.style.position="absolute",W_(),oE(),Qe.register(Ft),r.isTouch=Qe.isTouch,hs=Qe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Up=Qe.isTouch===1,yn(pe,"wheel",ra),R_=[pe,Xe,zi,Be],Ft.matchMedia?(r.matchMedia=function(l){var c=Ft.matchMedia(),h;for(h in l)c.add(h,l[h]);return c},Ft.addEventListener("matchMediaInit",function(){return qp()}),Ft.addEventListener("matchMediaRevert",function(){return H_()}),Ft.addEventListener("matchMedia",function(){Ws(0,1),Js("matchMedia")}),Ft.matchMedia("(orientation: portrait)",function(){return Pp(),Pp})):console.warn("Requires GSAP 3.11.0 or later"),Pp(),yn(Xe,"scroll",ra);var n=Be.style,i=n.borderTopStyle,s=Ft.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=Ur(Be),on.m=Math.round(o.top+on.sc())||0,Dn.m=Math.round(o.left+Dn.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),Sh=setInterval(y_,250),Ft.delayedCall(.5,function(){return bh=0}),yn(Xe,"touchcancel",tr),yn(Be,"touchstart",tr),Th(yn,Xe,"pointerdown,touchstart,mousedown",g_),Th(yn,Xe,"pointerup,touchend,mouseup",__),Dp=Ft.utils.checkPrefix("transform"),Nh.push(Dp),sa=Nn(),Fh=Ft.delayedCall(.2,Ws).pause(),oa=[Xe,"visibilitychange",function(){var l=pe.innerWidth,c=pe.innerHeight;Xe.hidden?(f_=l,d_=c):(f_!==l||d_!==c)&&xl()},Xe,"DOMContentLoaded",Ws,pe,"load",Ws,pe,"resize",xl],wh(yn),ue.forEach(function(l){return l.enable(0,1)}),a=0;a<he.length;a+=3)Eh(vn,he[a],he[a+1]),Eh(vn,he[a],he[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Ap=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Sh)||(Sh=i)&&setInterval(y_,i),"ignoreMobileResize"in n&&(Up=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(wh(vn)||wh(yn,n.autoRefreshEvents||"none"),I_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Xn(n),o=he.indexOf(s),a=Zs(s);~o&&he.splice(o,a?6:2),i&&(a?Bi.unshift(pe,i,Be,i,zi,i):Bi.unshift(s,i))},r.clearMatchMedia=function(n){ue.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(di(n)?Xn(n):n).getBoundingClientRect(),a=o[s?Xs:qs]*i||0;return s?o.right-a>0&&o.left+a<pe.innerWidth:o.bottom-a>0&&o.top+a<pe.innerHeight},r.positionInViewport=function(n,i,s){di(n)&&(n=Xn(n));var o=n.getBoundingClientRect(),a=o[s?Xs:qs],l=i==null?a/2:i in kh?kh[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/pe.innerWidth:(o.top+l)/pe.innerHeight},r.killAll=function(n){if(ue.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=$s.killAll||[];$s={},i.forEach(function(s){return s()})}},r})();ae.version="3.12.5";ae.saveStyles=function(r){return r?Tl(r).forEach(function(t){if(t&&t.style){var e=fi.indexOf(t);e>=0&&fi.splice(e,5),fi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ft.core.getCache(t),Np())}}):fi};ae.revert=function(r,t){return qp(!r,t)};ae.create=function(r,t){return new ae(r,t)};ae.refresh=function(r){return r?xl():(sa||ae.register())&&Ws(!0)};ae.update=function(r){return++he.cache&&Nr(r===!0?2:0)};ae.clearScrollMemory=G_;ae.maxScroll=function(r,t){return er(r,t?Dn:on)};ae.getScrollFunc=function(r,t){return Lr(Xn(r),t?Dn:on)};ae.getById=function(r){return Fp[r]};ae.getAll=function(){return ue.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ae.isScrolling=function(){return!!Ei};ae.snapDirectional=Xp;ae.addEventListener=function(r,t){var e=$s[r]||($s[r]=[]);~e.indexOf(t)||e.push(t)};ae.removeEventListener=function(r,t){var e=$s[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ae.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,h){var f=[],d=[],u=Ft.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(p){f.length||u.restart(!0),f.push(p.trigger),d.push(p),s<=f.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&$n(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return $n(s)&&(s=s(),yn(ae,"refresh",function(){return s=t.batchMax()})),Tl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ae.create(c))}),e};var E_=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Lp=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Qe.isTouch?" pinch-zoom":""):"none",t===zi&&r(Be,e)},Ih={auto:1,scroll:1},xE=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ft.core.getCache(s),a=Nn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Be&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Ih[(l=Ti(s)).overflowY]||Ih[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Zs(s)&&(Ih[(l=Ti(s)).overflowY]||Ih[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},q_=function(t,e,n,i){return Qe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&xE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&yn(Xe,Qe.eventTypes[0],C_,!1,!0)},onDisable:function(){return vn(Xe,Qe.eventTypes[0],C_,!0)}})},vE=/(input|label|select|textarea)/i,A_,C_=function(t){var e=vE.test(t.target.tagName);(e||A_)&&(t._gsapAllow=!0,A_=e)},yE=function(t){Gs(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Xn(t.target)||zi,h=Ft.core.globals().ScrollSmoother,f=h&&h.get(),d=hs&&(t.content&&Xn(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=Lr(c,on),p=Lr(c,Dn),_=1,m=(Qe.isTouch&&pe.visualViewport?pe.visualViewport.scale*pe.visualViewport.width:pe.outerWidth)/pe.innerWidth,g=0,v=$n(i)?function(){return i(a)}:function(){return i||2.8},y,x,E=q_(c,t.type,!0,s),b=function(){return x=!1},w=tr,C=tr,S=function(){l=er(c,on),C=vl(hs?1:0,l),n&&(w=vl(0,er(c,Dn))),y=Ys},M=function(){d._gsap.y=gl(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},P=function(){if(x){requestAnimationFrame(b);var G=gl(a.deltaY/2),lt=C(u.v-G);if(d&&lt!==u.v+u.offset){u.offset=lt-u.v;var L=gl((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",d._gsap.y=L+"px",u.cacheID=he.cache,Nr()}return!0}u.offset&&M(),x=!0},D,O,F,W,H=function(){S(),D.isActive()&&D.vars.scrollY>l&&(u()>l?D.progress(1)&&u(l):D.resetTo("scrollY",l))};return d&&Ft.set(d,{y:"+=0"}),t.ignoreCheck=function($){return hs&&$.type==="touchmove"&&P($)||_>1.05&&$.type!=="touchstart"||a.isGesturing||$.touches&&$.touches.length>1},t.onPress=function(){x=!1;var $=_;_=gl((pe.visualViewport&&pe.visualViewport.scale||1)/m),D.pause(),$!==_&&Lp(c,_>1.01?!0:n?!1:"x"),O=p(),F=u(),S(),y=Ys},t.onRelease=t.onGestureStart=function($,G){if(u.offset&&M(),!G)W.restart(!0);else{he.cache++;var lt=v(),L,ft;n&&(L=p(),ft=L+lt*.05*-$.velocityX/.227,lt*=E_(p,L,ft,er(c,Dn)),D.vars.scrollX=w(ft)),L=u(),ft=L+lt*.05*-$.velocityY/.227,lt*=E_(u,L,ft,er(c,on)),D.vars.scrollY=C(ft),D.invalidate().duration(lt).play(.01),(hs&&D.vars.scrollY>=l||L>=l-1)&&Ft.to({},{onUpdate:H,duration:lt})}o&&o($)},t.onWheel=function(){D._ts&&D.pause(),Nn()-g>1e3&&(y=0,g=Nn())},t.onChange=function($,G,lt,L,ft){if(Ys!==y&&S(),G&&n&&p(w(L[2]===G?O+($.startX-$.x):p()+G-L[1])),lt){u.offset&&M();var Ut=ft[2]===lt,jt=Ut?F+$.startY-$.y:u()+lt-ft[1],Z=C(jt);Ut&&jt!==Z&&(F+=Z-jt),u(Z)}(lt||G)&&Nr()},t.onEnable=function(){Lp(c,n?!1:"x"),ae.addEventListener("refresh",H),yn(pe,"resize",H),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),E.enable()},t.onDisable=function(){Lp(c,!0),vn(pe,"resize",H),ae.removeEventListener("refresh",H),E.kill()},t.lockAxis=t.lockAxis!==!1,a=new Qe(t),a.iOS=hs,hs&&!u()&&u(1),hs&&Ft.ticker.add(tr),W=a._dc,D=Ft.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:X_(u,u(),function(){return D.pause()})},onUpdate:Nr,onComplete:W.vars.onComplete}),a};ae.sort=function(r){return ue.sort(r||function(t,e){return(t.vars.refreshPriority||0)*-1e6+t.start-(e.start+(e.vars.refreshPriority||0)*-1e6)})};ae.observe=function(r){return new Qe(r)};ae.normalizeScroll=function(r){if(typeof r>"u")return qn;if(r===!0&&qn)return qn.enable();if(r===!1){qn&&qn.kill(),qn=r;return}var t=r instanceof Qe?r:yE(r);return qn&&qn.target===t.target&&qn.kill(),Zs(t.target)&&(qn=t),t};ae.core={_getVelocityProp:Mh,_inputObserver:q_,_scrollers:he,_proxies:Bi,bridge:{ss:function(){Ei||Js("scrollStart"),Ei=Nn()},ref:function(){return Un}}};N_()&&Ft.registerPlugin(ae);var ME="1.1.20";function Z_(r,t,e){return Math.max(r,Math.min(t,e))}function SE(r,t,e){return(1-e)*r+e*t}function bE(r,t,e,n){return SE(r,t,1-Math.exp(-e*n))}function wE(r,t){return(r%t+t)%t}var TE=class{constructor(){Wt(this,"isRunning",!1);Wt(this,"value",0);Wt(this,"from",0);Wt(this,"to",0);Wt(this,"currentTime",0);Wt(this,"lerp");Wt(this,"duration");Wt(this,"easing");Wt(this,"onUpdate")}advance(r){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=r;let e=Z_(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=bE(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(r,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function EE(r,t){let e;return function(...n){let i=this;clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(i,n)},t)}}var AE=class{constructor(r,t,{autoResize:e=!0,debounce:n=250}={}){Wt(this,"width",0);Wt(this,"height",0);Wt(this,"scrollHeight",0);Wt(this,"scrollWidth",0);Wt(this,"debouncedResize");Wt(this,"wrapperResizeObserver");Wt(this,"contentResizeObserver");Wt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Wt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Wt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=t,e&&(this.debouncedResize=EE(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},$_=class{constructor(){Wt(this,"events",{})}emit(r,...t){let e=this.events[r]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(r,t){return this.events[r]?.push(t)||(this.events[r]=[t]),()=>{this.events[r]=this.events[r]?.filter(e=>t!==e)}}off(r,t){this.events[r]=this.events[r]?.filter(e=>t!==e)}destroy(){this.events={}}},Y_=100/6,us={passive:!1},CE=class{constructor(r,t={wheelMultiplier:1,touchMultiplier:1}){Wt(this,"touchStart",{x:0,y:0});Wt(this,"lastDelta",{x:0,y:0});Wt(this,"window",{width:0,height:0});Wt(this,"emitter",new $_);Wt(this,"onTouchStart",r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Wt(this,"onTouchMove",r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Wt(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Wt(this,"onWheel",r=>{let{deltaX:t,deltaY:e,deltaMode:n}=r,i=n===1?Y_:n===2?this.window.width:1,s=n===1?Y_:n===2?this.window.height:1;t*=i,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:r})});Wt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=t,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,us),this.element.addEventListener("touchstart",this.onTouchStart,us),this.element.addEventListener("touchmove",this.onTouchMove,us),this.element.addEventListener("touchend",this.onTouchEnd,us)}on(r,t){return this.emitter.on(r,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,us),this.element.removeEventListener("touchstart",this.onTouchStart,us),this.element.removeEventListener("touchmove",this.onTouchMove,us),this.element.removeEventListener("touchend",this.onTouchEnd,us)}},J_=class{constructor({wrapper:r=window,content:t=document.documentElement,eventsTarget:e=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=b=>Math.min(1,1.001-Math.pow(2,-10*b)),lerp:c=.1,infinite:h=!1,orientation:f="vertical",gestureOrientation:d="vertical",touchMultiplier:u=1,wheelMultiplier:p=1,autoResize:_=!0,prevent:m,virtualScroll:g,overscroll:v=!0,autoRaf:y=!1,anchors:x=!1,__experimental__naiveDimensions:E=!1}={}){Wt(this,"_isScrolling",!1);Wt(this,"_isStopped",!1);Wt(this,"_isLocked",!1);Wt(this,"_preventNextNativeScrollEvent",!1);Wt(this,"_resetVelocityTimeout",null);Wt(this,"__rafID",null);Wt(this,"isTouching");Wt(this,"time",0);Wt(this,"userData",{});Wt(this,"lastVelocity",0);Wt(this,"velocity",0);Wt(this,"direction",0);Wt(this,"options");Wt(this,"targetScroll");Wt(this,"animatedScroll");Wt(this,"animate",new TE);Wt(this,"emitter",new $_);Wt(this,"dimensions");Wt(this,"virtualScroll");Wt(this,"onScrollEnd",r=>{r instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&r.stopPropagation()});Wt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Wt(this,"onClick",r=>{let e=r.composedPath().find(n=>n instanceof HTMLAnchorElement&&n.getAttribute("href")?.startsWith("#"));if(e){let n=e.getAttribute("href");if(n){let i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0;this.scrollTo(n,i)}}});Wt(this,"onPointerDown",r=>{r.button===1&&this.reset()});Wt(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;let{deltaX:t,deltaY:e,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:e,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";let o=t===0&&e===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let l=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&t===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let h=this.options.prevent;if(c.find(m=>m instanceof HTMLElement&&(typeof h=="function"&&h?.(m)||m.hasAttribute?.("data-lenis-prevent")||i&&m.hasAttribute?.("data-lenis-prevent-touch")||s&&m.hasAttribute?.("data-lenis-prevent-wheel"))))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let d=e;this.options.gestureOrientation==="both"?d=Math.abs(e)>Math.abs(t)?e:t:this.options.gestureOrientation==="horizontal"&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&e>0||this.animatedScroll===this.limit&&e<0))&&(n.lenisStopPropagation=!0),n.preventDefault();let u=i&&this.options.syncTouch,_=i&&n.type==="touchend"&&Math.abs(d)>5;_&&(d=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+d,{programmatic:!1,...u?{lerp:_?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Wt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Wt(this,"raf",r=>{let t=r-(this.time||r);this.time=r,this.animate.advance(t*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=ME,(!r||r===document.documentElement)&&(r=window),this.options={wrapper:r,content:t,eventsTarget:e,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:h,gestureOrientation:d,orientation:f,touchMultiplier:u,wheelMultiplier:p,autoResize:_,prevent:m,virtualScroll:g,overscroll:v,autoRaf:y,anchors:x,__experimental__naiveDimensions:E},this.dimensions=new AE(r,t,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.addEventListener("click",this.onClick,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new CE(e,{touchMultiplier:u,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.removeEventListener("click",this.onClick,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,t){return this.emitter.on(r,t)}off(r,t){return this.emitter.off(r,t)}setScroll(r){this.isHorizontal?this.options.wrapper.scrollTo({left:r,behavior:"instant"}):this.options.wrapper.scrollTo({top:r,behavior:"instant"})}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(r,{offset:t=0,immediate:e=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:h=!0,userData:f}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let d;if(typeof r=="string"?d=document.querySelector(r):r instanceof HTMLElement&&r?.nodeType&&(d=r),d){if(this.options.wrapper!==window){let p=this.rootElement.getBoundingClientRect();t-=this.isHorizontal?p.left:p.top}let u=d.getBoundingClientRect();r=(this.isHorizontal?u.left:u.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=t,r=Math.round(r),this.options.infinite?h&&(this.targetScroll=this.animatedScroll=this.scroll):r=Z_(0,r,this.limit),r===this.targetScroll){a?.(this),l?.(this);return}if(this.userData=f??{},e){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}h||(this.targetScroll=r),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a?.(this)},onUpdate:(d,u)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),h&&(this.targetScroll=d),u||this.emit(),u&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let r=this.options.wrapper;return this.isHorizontal?r.scrollX??r.scrollLeft:r.scrollY??r.scrollTop}get scroll(){return this.options.infinite?wE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var Zt=(r,t=document)=>t.querySelector(r),Ee=(r,t=document)=>[...t.querySelectorAll(r)],ln=matchMedia("(prefers-reduced-motion: reduce)"),Tn=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n)),Ue=(r,t,e)=>Math.min(e,Math.max(t,r)),ki=(r=6,t=1)=>({x:0,v:0,passo(e,n){for(let i=Math.ceil(n/.008),s=n/i;i-- >0;)this.v+=(r*r*(e-this.x)-2*t*r*this.v)*s,this.x+=this.v*s;return this.x}}),be={x:0,y:0,quando:-1e9},Xt={R:null,env:null,leve:!1};addEventListener("pointermove",r=>{be.quando=performance.now(),be.px=r.clientX,be.py=r.clientY,be.tx=r.clientX/innerWidth*2-1,be.ty=1-r.clientY/innerHeight*2},{passive:!0});function Al(r,t,e){let n=Math.max(0,r.top),i=Math.min(e,r.bottom);return i-n<2||r.width<2?!1:(Xt.R.setViewport(r.left,e-r.bottom,r.width,r.height),Xt.R.setScissor(Math.max(0,r.left),e-i,Math.min(t,r.right)-Math.max(0,r.left),i-n),!0)}var ua=(r,t,e)=>{let n=Math.sign(t)===Math.sign(r.x)?Math.max(.06,1-(Math.abs(r.x)/e)**2):1;r.x+=t*n,r.v=0};function Ks(r,t=[0,0,0],e=1.7){let n=new wr(14937599,e);n.position.set(t[0]+4.5,t[1]+3.2,t[2]-5),n.target.position.set(...t);let i=new wr(16773340,e*.22);i.position.set(t[0]+5,t[1]+.5,t[2]+5),i.target.position.set(...t),r.add(n,n.target,i,i.target)}var Yp;async function Or(r,t,{refletida:e=!1,direta:n=!0}={}){let i=Xt.R,s=[];e&&(Yp??(Yp=new Kn(1,1,{type:Tr})),r.traverse(a=>{a.material?.transmission>0&&(s.push([a,a.material]),a.material=null)}),i.setRenderTarget(Yp),i.compile(r,t),i.setRenderTarget(null),s.forEach(([a,l])=>{a.material=l})),n&&i.compile(r,t);let o=performance.now()+15e3;await new Promise(a=>{let l=()=>performance.now()>o||i.info.programs.every(c=>c.isReady())?a():setTimeout(l,16);l()})}function js(r,t,e,n=2.5,i=1024){let s=new wr(16774370,n);return s.position.set(t[0]-3.2,t[1]+6,t[2]+5.4),s.target.position.set(...t),s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=5,s.shadow.normalBias=.025,s.shadow.bias=-4e-4,Object.assign(s.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:.5,far:24}),r.add(s,s.target),s}function Zp(r,{arrastar:t,soltar:e,clicar:n,passar:i}){let s=!1,o=0,a=0,l=0,c=0,h=0,f=0,d=0,u=0;r.addEventListener("pointerdown",_=>{_.button||(s=!0,o=l=_.clientX,a=c=_.clientY,h=d=u=0,f=_.timeStamp,r.setPointerCapture(_.pointerId))}),r.addEventListener("pointermove",_=>{if(s){let m=_.clientX-o,g=_.clientY-a,v=Math.max(8,_.timeStamp-f);o=_.clientX,a=_.clientY,h=Math.max(h,Math.hypot(_.clientX-l,_.clientY-c)),h>6&&(d=Ue(d*.4+.6*(m*7/v),-6,6),u=Ue(u*.4+.6*(g*7/v),-6,6),t(m*.007,g*.007),r.classList.add("girando")),f=_.timeStamp}else _.pointerType==="mouse"&&_.timeStamp-f>60&&(f=_.timeStamp,r.classList.toggle("clicavel",!!i?.(_)))});let p=(_,m)=>{s&&(s=!1,r.classList.remove("girando"),_.timeStamp-f>90&&(d=u=0),e?.(d,u),m&&h<=6&&n?.(_))};r.addEventListener("pointerup",_=>p(_,!0)),r.addEventListener("pointercancel",_=>p(_,!1)),r.addEventListener("pointerleave",()=>i?.(null))}var K_=new Zc;function $p(r,t,e,n){let i=t.getBoundingClientRect();K_.setFromCamera(new ot((r.clientX-i.left)/i.width*2-1,1-(r.clientY-i.top)/i.height*2),e);for(let s of K_.intersectObject(n,!0))for(let o=s.object;o;o=o.parent)if(o.userData.id)return o.userData.id;return null}var ha=class{constructor(t,e){Object.assign(this,{giroM:ki(3.4,.9),fov:28,alt:.14,az:0,sombra:276027,chao:0,forca:.3,...e}),this.secao=Zt("#"+t),this.el=Zt(".palco",this.secao),this.t=0,Zp(this.el,{arrastar:n=>{this.solto=!1,ua(this.giroM,n,this.limite??1.3)},soltar:n=>{this.solto=!0,this.giroM.v=n},clicar:n=>{let i=this.alvo(n);i&&this.clicar?.(i)},passar:n=>this.perto=n&&this.clicar?this.alvo(n):null}),this.solto=!0}alvo(t){return this.pronto?(this.cam.clearViewOffset(),this.cam.updateMatrixWorld(),$p(t,this.el,this.cam,this.raiz)):null}iniciar(){let t=this.cena=new kn;if(t.environment=Xt.env,t.environmentIntensity=.72,this.cam=new en(this.fov,1,.1,80),js(t,this.centro,this.L*.62,2.3,Xt.leve?512:1024),Ks(t,this.centro),this.chao!==null){let e=new se(new Je(60,60),new jr({color:this.sombra,opacity:this.forca}));e.rotation.x=-Math.PI/2,e.position.y=this.chao,e.receiveShadow=!0,t.add(e)}this.raiz=new fe,t.add(this.raiz),this.montar(this.raiz,this),this.pronto=!0,Or(t,this.cam).then(()=>{this.pode=!0})}guardar(){this.guardado=!0,this.cena.traverse(t=>{t.geometry?.dispose(),t.isLight&&t.shadow?.map&&(t.shadow.map.dispose(),t.shadow.map=null)})}desenhar(t,e,n){let i=this.secao.getBoundingClientRect();if(!this.pronto)if(i.top<n*1.4&&i.bottom>0&&(!this.precisa||this.precisa()))this.iniciar();else return;if(i.top>n*3||i.bottom<-n*2){this.guardado||this.guardar();return}if(!this.pode||!Al(i,e,n))return;this.guardado=!1;let s=this.el.getBoundingClientRect(),o=s.width/s.height;this.t+=t,this.solto&&this.giroM.passo(0,t);let a=Ue((s.top+s.height/2-n/2)/n,-1,1);this.raiz.rotation.y=this.giroM.x+(ln.matches?0:a*(this.rolagem??.35)),this.animar?.(t,this);let l=Math.tan(this.fov*Math.PI/360),c=Math.max(this.A/2/l,this.L/2/(l*o)),h=ln.matches?0:1,f=this.az+be.x*.07*h,d=Math.max(.01,this.alt+be.y*.035*h),u=this.centro;this.cam.position.set(u[0]+Math.sin(f)*Math.cos(d)*c,u[1]+Math.sin(d)*c,u[2]+Math.cos(f)*Math.cos(d)*c),this.cam.lookAt(...u),this.cam.aspect=o,this.cam.setViewOffset(s.width,s.height,i.left-s.left,i.top-s.top,i.width,i.height),Xt.R.render(this.cena,this.cam)}};var Cl=`
float hz(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rz(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbz(vec3 p){ return .5*rz(p)+.27*rz(p*2.1+7.)+.15*rz(p*4.3+3.)+.08*rz(p*8.7); }
`;function j_(){let r=new kn,t=(e,n,i,s,o,a,l=[1,1,1])=>{let c=new se(new Je(e,n),new xi({color:new Ot(...l).multiplyScalar(a),side:gi}));c.position.set(i,s,o),c.lookAt(0,0,0),r.add(c)};return r.add(new se(new Ni(20,32,24),new _n({side:Rn,vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; void main(){ float a=p.y; vec3 q=mix(vec3(.62,.58,.53),vec3(.5,.5,.51),smoothstep(-.15,.15,a)); q=mix(q,vec3(.72,.72,.74),smoothstep(.2,1.,a)); gl_FragColor=vec4(q,1.); }"}))),t(3.4,8,-7,2.4,4.2,6.2,[1,.975,.94]),t(.9,9,7.4,1.2,2.4,8.5,[.95,.98,1]),t(1.3,9,5.2,1.5,-6.2,7),t(1.3,9,-6,1.5,-5.8,5),t(7,4,0,9,1.5,4.2),t(1.7,9,-4.1,1,6.6,.03),t(2.2,9,6.3,.5,5,.05),t(5,5,1.6,.5,9.5,.3),r}var Jp={};function Kp(r,t,e,n){if(Jp[r])return Jp[r];let i=new Float32Array(t*t);e(i,t);let s=new Uint8Array(t*t*4),o=(l,c)=>i[(c+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=(o(c-1,l)-o(c+1,l))*n,f=(o(c,l-1)-o(c,l+1))*n,d=Math.hypot(h,f,1),u=(l*t+c)*4;s[u]=h/d*127+128,s[u+1]=f/d*127+128,s[u+2]=1/d*127+128,s[u+3]=255}let a=new Va(s,t,t);return a.wrapS=a.wrapT=Na,a.magFilter=_i,a.minFilter=Li,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,Jp[r]=a}var jp=r=>()=>(r=r*16807%2147483647)/2147483647,Hh=(r,t,e)=>{let n=new Float32Array(r.length);for(let[i,s]of[[1,0],[0,1]]){for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=0;for(let c=-e;c<=e;c++)l+=r[(o+c*s+t)%t*t+(a+c*i+t)%t];n[o*t+a]=l/(2*e+1)}r.set(n)}},RE=()=>Kp("plastico",256,(r,t)=>{let e=jp(7);for(let n=0;n<r.length;n++)r[n]=e();Hh(r,t,2),Hh(r,t,2)},1.6),PE=()=>Kp("papel",256,(r,t)=>{let e=jp(19),n=new Float32Array(r.length);for(let i=0;i<r.length;i++)r[i]=e(),n[i]=e();Hh(r,t,1),Hh(n,t,5);for(let i=0;i<r.length;i++)r[i]=r[i]*.5+n[i]*3},.9),Q_=()=>Kp("tecido",128,(r,t)=>{let e=jp(5);for(let n=0;n<t;n++)for(let i=0;i<t;i++)r[n*t+i]=Math.sin((i+n)*Math.PI/4)*.25+Math.sin((i-n)*Math.PI/4)*.25+e()*.2},1.2),IE=(r,t,e=t)=>{let n=r.clone();return n.repeat.set(t,e),n.needsUpdate=!0,n},Ne=(r,t={})=>new Qr({color:r,roughness:.5,...t}),Gh=(r,t={})=>Ne(r,{roughness:.4,clearcoat:.12,clearcoatRoughness:.3,normalMap:RE(),normalScale:new ot(.1,.1),...t}),Rl=(r={})=>new Qr({roughness:.62,normalMap:IE(PE(),3,6),normalScale:new ot(.16,.16),clearcoat:.12,clearcoatRoughness:.45,...r}),fa=(r,t,e)=>(r.onBeforeCompile=e,r.customProgramCacheKey=()=>t,r),da=(r={},t=.02,e=.42)=>fa(Ne(16055290,{transparent:!0,roughness:.03,depthWrite:!1,envMapIntensity:1.15,...r}),"fino"+t+e,n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); vec3 esp=totalSpecular; float br=max(esp.r,max(esp.g,esp.b)); float bd=smoothstep(.55,1.,fr); vec3 vd=mix(vec3(.93,.97,.96),vec3(.36,.43,.43),bd); diffuseColor.a=clamp(${t.toFixed(3)}+bd*${e.toFixed(3)}+br*1.1,0.,1.); outgoingLight=mix(vd,esp/max(br,.001)*min(br,1.6),clamp(br*1.5,0.,1.));
#include <opaque_fragment>`)}),Qp=()=>Xt.leve?da({},.03,.5):fa(Ne(16777215,{transmission:1,thickness:.1,ior:1.47,roughness:.015,specularIntensity:1,envMapIntensity:1.1,attenuationColor:new Ot(14479337),attenuationDistance:1.6}),"vidro",r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); outgoingLight=mix(outgoingLight,vec3(.2,.27,.26)+totalSpecular,smoothstep(.6,1.,fr)*.62);
#include <opaque_fragment>`)});function tx(){let r={alt:{value:new N(1,1,1)},incl:{value:new ot},ca:{value:new Ot},cb:{value:new Ot},cc:{value:new Ot},raio:{value:.4},luzT:{value:1},espuma:{value:1}},t=Ne(16777215,{roughness:.1,specularIntensity:.7,envMapIntensity:.55});return fa(t,"liquido",e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float parte; uniform vec3 alt; uniform vec2 incl; uniform float raio; varying vec3 vq; varying float topo;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal; if(parte>1.5) objectNormal=normalize(vec3(-incl.x,1.,-incl.y)+vec3(position.x,0.,position.z)/raio*-.9*smoothstep(raio*.8,raio,length(position.xz)));").replace("#include <begin_vertex>","vec3 transformed=position; float nv=alt.z+dot(position.xz,incl); if(parte>1.5){ float b=length(position.xz)/raio; transformed.y=nv+.032*pow(b,9.); } else if(parte>.5) transformed.y=mix(raio,nv+.032,position.y); vq=transformed; topo=nv; "),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 alt,ca,cb,cc; uniform float raio,luzT,espuma; varying vec3 vq; varying float topo;`+Cl+`
      float bolhas(vec3 p,float e){ vec3 i=floor(p*e),f=fract(p*e); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z),o=vec3(hz(i+g),hz(i+g+17.),hz(i+g+41.))*.8+.1; d=min(d,length(g+o-f)/(.35+.5*hz(i+g+5.))); } return d; }`).replace("#include <color_fragment>",`
      float n1=(fbz(vq*vec3(7.,3.,7.))-.5)*.05, n2=(fbz(vq*vec3(16.,11.,16.)+9.)-.5)*.03; float y=vq.y;
      float a1=smoothstep(-.012,.02,y-alt.x-n1*step(.001,alt.y-alt.x)), a2=smoothstep(-.018,.018,y-alt.y-n2);
      vec3 corL=mix(mix(ca,cb,a1),cc,a2); float veu=(fbz(vq*vec3(3.,1.2,3.))-.5); corL*=1.+veu*.22;
      float faixaB=a1*(1.-a2); corL*=1.-faixaB*.2*(1.-fbz(vq*34.)); 
      float fio=exp(-pow((topo+.018-y)/.024,2.)), bl=bolhas(vq,24.); vec3 esp2=mix(corL,vec3(.97,.94,.88),.55); corL=mix(corL,mix(esp2*.8,esp2*1.12,smoothstep(.62,.95,bl)),fio*espuma*.75);
      diffuseColor.rgb=corL;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { vec3 N=normalize(normal),V=normalize(vViewPosition); float corda=abs(dot(N,V)); vec3 passa=pow(max(corL,vec3(.002)),vec3(mix(.75,1.55,corda))); float beira=smoothstep(0.,.55,corda); float claro=smoothstep(.02,.5,dot(corL,vec3(.33))); 
        diffuseColor.rgb*=mix(.72,.4,claro)*mix(.5,1.,beira); float lente=mix(1.,.6+.62*exp(-pow((N.x-.3)/.26,2.))+.3*exp(-pow((N.x+.5)/.16,2.)),claro); passa=mix(passa,passa*passa*1.25,claro*smoothstep(.45,1.,abs(N.x))*.8); totalEmissiveRadiance+=passa*lente*luzT*(.16+.62*claro)*mix(.42,1.,beira)*(1.-.35*exp(-pow((N.x-.12)/.42,2.))*(1.-claro)); }`)}),Object.assign(t,{u:r})}function Wh(r,{base:t=.05,borda:e=.8,pot:n=2,claro:i=1}={}){return new _n({transparent:!0,depthWrite:!1,depthTest:!1,side:gi,blending:Za,blendEquation:mr,blendSrc:$a,blendDst:xd,uniforms:{cor:{value:new Ot(r)},forca:{value:i},base:{value:t},borda:{value:e},pot:{value:n}},vertexShader:"varying vec3 n,v,q; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); n=normalMatrix*normal; v=-p.xyz; q=position; gl_Position=projectionMatrix*p; }",fragmentShader:"uniform vec3 cor; uniform float forca,base,borda,pot; varying vec3 n,v,q;"+Cl+"void main(){ float f=1.-abs(dot(normalize(n),normalize(v))); float a=(base+borda*pow(f,pot))*forca*(.86+.28*rz(q*26.)); gl_FragColor=vec4(min(cor*a,1.),1.); }"})}function Pl(r,{escala:t=5,relevo:e=.5,borda:n=16759208,fb:i=.9,dentro:s=.25,...o}={}){return fa(Ne(r,{roughness:.42,clearcoat:.25,clearcoatRoughness:.35,envMapIntensity:.5,...o}),"org"+t+"_"+e+"_"+i+"_"+s+!!o.transparent,a=>{a.uniforms.corB={value:new Ot(n)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vo; varying float vs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vs=0.;
#ifdef USE_INSTANCING
 vs=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453)*40.; transformed*=1.+.16*sin(position.x*7.+vs)*sin(position.z*6.+vs*1.7); transformed.y+=.05*sin(position.x*8.+vs*2.);
#endif
 vo=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 corB; varying vec3 vo; varying float vs;`+Cl).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float man=.5; { vec3 p=vo*${t.toFixed(2)}+vs; float ap=clamp(1.2-length(fwidth(p))*9.,0.,1.); float a=(.62*rz(p)+.32*rz(p*2.3+7.)+.17*rz(p*5.1+3.)*ap)*ap; man=a/max(ap,.3); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); float hx=dFdx(a),hy=dFdy(a); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2); normal=normalize(abs(dt)*normal-gr*${(e*.28).toFixed(3)}); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float f=1.-abs(dot(normal,normalize(vViewPosition))); totalEmissiveRadiance+=corB*pow(f,3.)*${i.toFixed(2)}+diffuseColor.rgb*${s.toFixed(2)}*(1.-f); diffuseColor.rgb*=.72+.56*man; ${o.transparent?"diffuseColor.a=clamp(diffuseColor.a*(.35+1.7*pow(f,1.5))+.25*man*diffuseColor.a,0.,1.);":""} }`)})}var Il=r=>Uint8Array.from(atob(r),t=>t.charCodeAt(0)).buffer,ma={},ex=null,ix=()=>ex??(ex=new Promise((r,t)=>{if(window.ZOO_MALHAS)return r();let e=document.createElement("script");e.src="animais.js",e.onload=()=>r(),e.onerror=()=>t(new Error("animais.js n\xE3o carregou")),document.head.append(e)}));function pa(r){if(ma[r])return ma[r];let t=window.ZOO_MALHAS[r],e=new He;return e.setAttribute("position",new Ze(Float32Array.from(new Int16Array(Il(t.p)),n=>n/32767*t.esc),3)),e.setAttribute("normal",new Ze(new Int8Array(Il(t.n)),3,!0)),e.setAttribute("color",new Ze(Float32Array.from(new Uint8Array(Il(t.c)),n=>(n/255)**2.2),3)),e.setAttribute("ao",new Ze(new Uint8Array(Il(t.a)),1,!0)),e.setIndex(new Ze(new Uint16Array(Il(t.i)),1)),e.computeBoundingSphere(),t.p=t.n=t.c=t.a=t.i=null,ma[r]=e}var nx=(r,t,e)=>{let n=Ue((e-r)/(t-r),0,1);return n*n*(3-2*n)},Xh=([r,t,e])=>{let n=nx(1.36,1.72,t)*nx(.55,.82,r);return[r+n*(.05+(r-.98)*.12),t+n*(-.13+(t-1.86)*.12),e*(1+n*.12)]};function rx(){let r=new fe,t=12179199,e=Wh(8826592,{base:.018,borda:.62,pot:2.5}),n=Wh(t,{base:.13,borda:.62,pot:1.35}),i=(u,p,_)=>{let m=new se(pa(u),p);return m.renderOrder=_,m.frustumCulled=!1,r.add(m),m};i("caoCorpo",e,5),i("caoCabeca",e,5);for(let u of["ossoTronco","ossoFrente","ossoTras","cranio"])i(u,n,6);let s=(u,p)=>{let _=new fe;return _.userData.id=u,_.mat=Wh(p,{base:.34,borda:.7,pot:1.6}),r.add(_),_},o=(u,p,_=0,m=0,g=0)=>{let v=new se(u,p.mat);return v.position.set(_,m,g),v.renderOrder=7,v.frustumCulled=!1,p.add(v),v},a=s("figado",13783098);o(pa("figado"),a);let l=s("rins",15760028);o(pa("rim"),l,-.34,1.235,.1).rotation.z=.1,o(pa("rim"),l,-.25,1.25,-.1).rotation.z=.1;let c=s("tireoide",16762941);for(let u of[1,-1]){let p=o(ma.tir??(ma.tir=new Ni(1,28,20)),c,...Xh([.9,1.605,u*.052]));p.scale.set(.026,.058,.02),p.rotation.z=-.5}let h=new se(new Ni(.11,10,8),new xi({colorWrite:!1,depthWrite:!1,depthTest:!1,transparent:!0}));h.position.set(...Xh([.9,1.605,0])),c.add(h);let f=s("medula",16747082),d=(u,p,_)=>{let m=new N(...u),g=new N(...p),v=g.clone().sub(m);o(new Hc(_,v.length(),6,16),f,...m.add(g).multiplyScalar(.5)).quaternion.setFromUnitVectors(new N(0,1,0),v.normalize())};for(let u of[1,-1])d([-.625,1.11,u*.171],[-.475,.86,u*.179],.017),d([.575,1,u*.186],[.44,.89,u*.189],.016),d([-.51,.72,u*.18],[-.755,.535,u*.18],.0135);return Object.assign(r,{orgaos:[a,l,c,f],revelar(u){e.uniforms.forca.value=u,n.uniforms.forca.value=u}})}var qh={cor:"#0b6e75",claro:"#ffe2a3",escuro:"#07474c",fundo:"#fdf8f1"},En=[{id:"bioquimica",nome:"Bioqu\xEDmica",titulo:["Os \xF3rg\xE3os","d\xE3o sinais"],amostra:"Soro",cor:"#d6263c",claro:"#ff9d8f",escuro:"#8f1128",fundo:"#fff1ec",liquido:[[.26,.03,.46],[8195360,16181976,16042333]],texto:"Mede subst\xE2ncias no soro para mostrar como os \xF3rg\xE3os est\xE3o trabalhando, com destaque para rins e f\xEDgado.",itens:["Fun\xE7\xE3o renal","Fun\xE7\xE3o hep\xE1tica","Glicose e prote\xEDnas"]},{id:"hematologia",nome:"Hematologia",titulo:["Cada c\xE9lula","conta"],amostra:"Sangue total",cor:"#7b3fa0",claro:"#cfa6ea",escuro:"#4a2168",fundo:"#f8f0fb",liquido:[[.4,0,.36],[10687018,10687018,10687018]],texto:"Conta e observa as c\xE9lulas do sangue. \xC9 por aqui que aparecem sinais de anemia, inflama\xE7\xE3o e queda de plaquetas.",itens:["Hemograma","Contagem de plaquetas","Hemoparasitas"]},{id:"hemostasia",nome:"Hemostasia",titulo:["Coagular na","hora certa"],amostra:"Plasma",cor:"#1f86c7",claro:"#9fd6f5",escuro:"#0d4f7d",fundo:"#eef7fc",liquido:[[.34,.02,.4],[10687018,16181976,15908677]],texto:"Avalia se o sangue coagula no tempo certo. Ajuda a planejar cirurgias e a investigar sangramentos.",itens:["TP","TTPa","Pr\xE9-cir\xFArgico"]},{id:"sorologia",nome:"Sorologia",titulo:["O rastro da","infec\xE7\xE3o"],amostra:"Soro",cor:"#f0ac1c",claro:"#ffe08f",escuro:"#a96400",fundo:"#fff8e6",textoEtiqueta:"#2b1a00",liquido:[[.24,.07,.44],[8195360,16116946,16042333]],texto:"Procura anticorpos e ant\xEDgenos que indicam contato com agentes infecciosos.",itens:["Leishmaniose","Erliquiose"]},{id:"hormonios",nome:"Horm\xF4nios",completo:"Horm\xF4nios e imunologia",titulo:["O ritmo","do corpo"],amostra:"Soro",cor:"#1f8f5a",claro:"#a4e0bf",escuro:"#0b5432",fundo:"#eff9f2",liquido:[[.3,.02,.42],[15781754,15781754,15781754]],texto:"Dosa horm\xF4nios e marcadores imunol\xF3gicos para investigar tireoide, adrenais e reprodu\xE7\xE3o.",itens:["Tireoide","Cortisol","Reprodutivos"]},{id:"molecular",nome:"Molecular",completo:"Biologia molecular",titulo:["O DNA entrega","a infec\xE7\xE3o"],amostra:"Sangue total",cor:"#0b8a92",claro:"#9be0df",escuro:"#07525a",fundo:"#edf8f7",tampa:"#f4f2ea",liquido:[[.36,0,.34],[9311536,9311536,9311536]],texto:"Busca o material gen\xE9tico do agente na amostra. Pode encontrar a infec\xE7\xE3o mesmo quando h\xE1 poucos parasitas.",itens:["PCR leishmaniose","PCR hemoparasitas"]},{id:"citologia",nome:"Citologia",titulo:["A resposta","na l\xE2mina"],amostra:"C\xE9lulas em l\xE2mina",cor:"#ee7326",claro:"#ffc397",escuro:"#9c3f08",fundo:"#fff3ea",lamina:!0,liquido:[[.4,0,.36],[10687018,10687018,10687018]],texto:"Analisa c\xE9lulas colhidas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, j\xE1 espalhadas em uma l\xE2mina.",itens:["N\xF3dulos e massas","L\xEDquidos cavit\xE1rios","Pele e ouvido"]}],Ll={saudavel:{cel:"neutrofilo",nome:"Sangue sem altera\xE7\xF5es",texto:"As hem\xE1cias t\xEAm o centro mais claro e tamanho parecido. Em destaque est\xE1 um neutr\xF3filo, c\xE9lula de defesa com o n\xFAcleo dividido em l\xF3bulos."},erliquiose:{cel:"monocito",nome:"Erliquiose",texto:"A bact\xE9ria Ehrlichia vive dentro das c\xE9lulas de defesa e forma um aglomerado chamado m\xF3rula: \xE9 a bolinha escura no canto do mon\xF3cito."},leishmaniose:{cel:"macrofago",nome:"Leishmaniose",texto:"O macr\xF3fago aparece cheio de amastigotas, a forma arredondada da Leishmania. Costumam ser vistas em amostras de linfonodo ou de medula \xF3ssea."}},sx={rins:{nome:"Rins",texto:"Filtram o sangue e controlam a \xE1gua do corpo. A bioqu\xEDmica acompanha a fun\xE7\xE3o renal com dosagens como ureia e creatinina.",area:"bioquimica"},figado:{nome:"F\xEDgado",texto:"Processa nutrientes, rem\xE9dios e toxinas. Enzimas como ALT e fosfatase alcalina ajudam a perceber les\xF5es hep\xE1ticas.",area:"bioquimica"},medula:{nome:"Medula \xF3ssea",texto:"Fabrica as c\xE9lulas do sangue. Leishmaniose e erliquiose podem afetar essa produ\xE7\xE3o, e o hemograma costuma dar o primeiro sinal.",area:"hematologia"},tireoide:{nome:"Tireoide",texto:"Regula o ritmo do metabolismo. As dosagens hormonais ajudam a investigar cansa\xE7o, ganho de peso e queda de pelo.",area:"hormonios"}},ga=[{nome:"",funcao:"",cor:"#15191c"},{nome:"",funcao:"",cor:"#ffc83d",corTexto:"#15191c"},{nome:"",funcao:"",cor:"#f3e7d3",corTexto:"#15191c"}],ox="5567991416405",nr=r=>r.completo??r.nome;var cx=document.documentElement,Nl=r=>En.find(t=>t.id===r),Ol=()=>cx.classList.contains("com3d"),hx=r=>`https://wa.me/${ox}?text=${encodeURIComponent(r)}`,ax=()=>{try{return Nl(new URLSearchParams(location.search).get("area"))?.id}catch{return null}},On={area:ax()??"hematologia",marca:!ax(),campo:"saudavel",orgao:"rins",pedido:{quem:"vet",animal:"cao",area:""}},fs={trocar:null,girar:null,irPara:null},ux=(r,t)=>Ee(r).forEach(e=>e.setAttribute("aria-pressed",e.value===t));function LE(){let r=(e,n,i="")=>`<button type="button" value="${e.id}" style="--c:${e.tampa??e.cor}" ${i}>${n}</button>`;Zt("#escala").innerHTML=En.map(e=>r(e,"<i></i>",`aria-label="${nr(e)}"`)).join(""),Zt("#menu-areas").innerHTML=En.map(e=>r(e,`<i></i>${nr(e)}`)).join(""),Zt("#nomes-fila").innerHTML=En.map(e=>r(e,e.nome,`data-tubo="${e.id}"`)).join(""),Zt("#pedido-area").innerHTML='<option value="">Ainda n\xE3o sei</option>'+En.map(e=>`<option value="${e.id}">${nr(e)}</option>`).join(""),Zt("#lista-exames").innerHTML=En.map(e=>`<li data-area="${e.id}" style="--c:${e.cor};--e:${e.escuro};--f:${e.fundo};--l:${e.claro}"><h3><button type="button" value="${e.id}">${nr(e)}</button></h3><div><p><b>${e.amostra}</b></p><p>${e.itens.map((n,i)=>i&&/^.[a-zà-ú]/.test(n)?n[0].toLowerCase()+n.slice(1):n).join(", ")}</p><a href="${hx(`Ol\xE1! Gostaria de saber sobre os exames de ${nr(e).toLowerCase()} do ZooLab.`)}" target="_blank" rel="noopener">Perguntar<span class="so-leitor"> sobre ${nr(e)}</span></a></div></li>`).join("");let t=ga.some(e=>!e.nome);Zt("#equipe-aviso").hidden=!t,Zt("#equipe-lista").innerHTML=ga.map(e=>`<li>${e.nome||"Nome a confirmar"}, ${e.funcao||"fun\xE7\xE3o a confirmar"}</li>`).join("")}function tm(r){let t=Ee("#titulo .l > span");t[0].textContent=r.titulo[0],t[1].firstChild.textContent=r.titulo[1],Zt("#area-atual").textContent=nr(r),Zt("#ir-area").firstChild.textContent=`Conhecer ${r.nome.toLowerCase()}`,Ee(".area-texto").forEach(e=>{e.textContent=r.texto}),Ee(".area-nome").forEach(e=>{e.textContent=nr(r).replace(" e "," e\xA0")}),Zt("#ficha").innerHTML=`<div><dt>Amostra</dt><dd>${r.amostra}</dd></div><div><dt>Exemplos</dt>${r.itens.map(e=>`<dd>${e}</dd>`).join("")}</div>`,Zt("#pedir-topo").lastElementChild.textContent=r.nome}function DE(r){if(ln.matches||!Ol())return tm(r);let t=Ee("#titulo .l > span"),e=Ee(".area-nome, .area-texto, #ficha");dn.killTweensOf([t,e]),dn.timeline().to(t,{yPercent:-112,duration:.26,ease:"power3.in",stagger:.04}).to(e,{opacity:0,duration:.18},0).add(()=>tm(r)).set(t,{yPercent:112}).to(t,{yPercent:0,duration:.65,ease:"power4.out",stagger:.07}).to(e,{opacity:1,duration:.35},"<")}function Qs(r,t){let e=r!==On.area||On.marca;On.marca=!1,fx(r,e),t!==void 0&&fs.irPara?.(t)}function fx(r,t){let e=Nl(r),n=On.marca?qh:e;On.area=r,ux("#escala button, #menu-areas button, #nomes-fila button",r),Zt("#escala").style.setProperty("--i",En.indexOf(e));for(let[i,s]of[["--cor",n.cor],["--corescura",n.escuro],["--tinte",n.fundo],["--clara",n.claro]])cx.style.setProperty(i,s);if(em(),t){On.pedido.area=r,Zt("#pedido-area").value=r,Yh(),fs.trocar?.(e),DE(e);try{history.replaceState(null,"",`?area=${r}${location.hash}`)}catch{}}}function Zh(r){let t=sx[r];if(!t)return;On.orgao=r,Ee("[data-orgao]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.orgao===r)),Zt("#orgao-nome").textContent=t.nome,Zt("#orgao-texto").textContent=t.texto;let e=Zt("#orgao-area");e.textContent=`Ver ${Nl(t.area).nome.toLowerCase()}`,e.value=t.area}function lx(r){On.campo=r,ux("#lista-campos button",r),Zt("#campo-nome").textContent=Ll[r].nome,Zt("#campo-texto").textContent=Ll[r].texto}function Yh(){let r=On.pedido,t=Nl(r.area),e={vet:"Sou m\xE9dico(a) veterin\xE1rio(a)",tutor:"Sou tutor(a)"}[r.quem],n={cao:"um c\xE3o",gato:"um gato",cavalo:"um cavalo",boi:"um bovino",outro:"outro animal"}[r.animal],i=`Ol\xE1, ZooLab! ${e} e preciso de exame para ${n}. ${t?`\xC1rea: ${nr(t).toLowerCase()}. `:"Ainda n\xE3o sei qual exame pedir. "}Pode me orientar sobre preparo, coleta e valores?`;Zt("#previa").textContent=i,Zt("#pedido-zap").href=hx(i),Zt("#contato").dataset.animal=r.animal}var Dl=()=>Zt("#menu-areas"),Ul=()=>Zt("#abre-menu");function em(r){Dl().hidden||(Dl().hidden=!0,Ul().setAttribute("aria-expanded","false"),r&&Ul().focus())}function UE(){Ul().addEventListener("click",()=>{let r=Dl().hidden;Dl().hidden=!r,Ul().setAttribute("aria-expanded",String(r)),r&&Zt("[aria-pressed=true]",Dl())?.focus()}),addEventListener("keydown",r=>{r.key==="Escape"&&em(!0)}),document.addEventListener("click",r=>{r.target.closest(".troca")||em()})}async function NE(r){let t=r.currentTarget;try{await navigator.clipboard.writeText(Zt("#endereco").innerText.replace(/\s*\n\s*/g,", ")),t.textContent="Endere\xE7o copiado"}catch{t.textContent="Selecione o texto acima"}setTimeout(()=>{t.textContent="Copiar endere\xE7o"},2500)}function dx(){LE(),tm(Nl(On.area)),fx(On.area),UE();for(let[e,n]of new FormData(Zt("#form-pedido")))On.pedido[e]=n;Yh(),lx("saudavel"),Zh("rins");let r=(e,n)=>Zt(e).addEventListener("click",i=>{let s=i.target.closest("button");s&&n(s.value)});r("#escala",e=>Qs(e)),r("#nomes-fila",e=>Qs(e)),r("#menu-areas",e=>{Qs(e),Ul().focus()}),r("#lista-exames",e=>Qs(e,3)),r("#lista-campos",lx),Zt("#orgao-area").addEventListener("click",e=>Qs(e.currentTarget.value,3)),Ee("[data-orgao]").forEach(e=>e.addEventListener("click",()=>Zh(e.dataset.orgao))),Ee("[data-gira]").forEach(e=>e.addEventListener("click",()=>fs.girar?.(+e.dataset.gira)));let t=Zt("#form-pedido");Ee(".retratos a").forEach(e=>e.addEventListener("click",()=>{let n=Zt(`[name=animal][value=${e.dataset.animal}]`);n.checked=!0,On.pedido.animal=n.value,Yh()})),t.addEventListener("change",e=>{On.pedido[e.target.name]=e.target.value,Yh()}),t.addEventListener("submit",e=>e.preventDefault()),Zt("#copiar").addEventListener("click",NE)}var nm=11.4,OE=860,ir=()=>innerWidth<=OE,im=[[null,.32],[.9,1.72],[2.3,3.05],[3.55,4.35],[4.77,6.13],[6.78,7.95],[8.6,9.62],[10.15,null]],rm=[0,1.4,2.78,3.97,6.03,7.4,9.15,11.1],pt={pos:0},FE=r=>({tx:r?.1:.4,ty:r?-.1:-.09,ts:r?innerHeight<720?.54:.62:1.08,rx:.16,ry:-.42,rz:r?-.26:-.3,jato:1,nome:0,fila:0,k:0,sep:0,giro:0,rotor:0,iris:0,zc:0,noite:0,xr:0,bicho:0,frente:0});function px(r,t){let e=(n,i,s,o="power2.inOut")=>r.to(pt,{...s,duration:i,ease:o},n);Object.assign(pt,FE(t)),e(0,2,{frente:1},"none"),e(.4,.8,{tx:t?.27:.26,ty:t?.55:.35,ts:t?.42:.78,rx:.1,ry:0,rz:1.42,jato:.3,nome:1}),e(1.2,.8,{rz:1.34},"none"),e(1.8,.45,{nome:0,jato:0}),e(1.95,.7,{fila:1},"none"),r.set(pt,{tx:t?0:.03,ty:t?-.03:-.08,ts:t?.55:1,rx:.06,ry:-.2,rz:0},2.75),e(3.05,.6,{fila:0},"none"),e(4.35,.6,{tx:t?-.36:.26,ty:t?-.12:-.05,rx:.1,rz:.04,k:1}),e(4.3,.75,{rotor:1},"power3.out"),e(4.7,1.3,{giro:ln.matches?0:Math.PI*3.5},"power2.inOut"),e(4.85,1.15,{sep:1},"power1.inOut"),e(6.15,.95,{ts:t?1.5:2.2,ty:t?.2:.3,tx:t?0:.2},"power2.in"),e(6.3,.85,{iris:1},"power2.inOut"),e(6.3,2.4,{zc:1},"none"),e(8.12,.55,{noite:1}),e(8.22,.7,{xr:1}),r.set(pt,{ts:.001,k:0,sep:0,rz:0,rotor:0},9.15),e(9.8,.55,{bicho:1},"none")}var Fl=new N;function Ai(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Fl.copy(t),Fl[n]=0,Fl.normalize();let c=.5*o/(o+a),h=1-Fl.angleTo(r)/l;return Math.sign(Fl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var $h=class extends ws{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,l=new N,c=new N(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,u=h.length/6,p=new N,_=.5/i;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/u)){case 0:p.set(1,0,0),d[g+0]=Ai(p,l,"z","y",s,n),d[g+1]=1-Ai(p,l,"y","z",s,e);break;case 1:p.set(-1,0,0),d[g+0]=1-Ai(p,l,"z","y",s,n),d[g+1]=1-Ai(p,l,"y","z",s,e);break;case 2:p.set(0,1,0),d[g+0]=1-Ai(p,l,"x","z",s,t),d[g+1]=Ai(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),d[g+0]=1-Ai(p,l,"x","z",s,t),d[g+1]=1-Ai(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),d[g+0]=1-Ai(p,l,"x","y",s,t),d[g+1]=1-Ai(p,l,"y","x",s,e);break;case 5:p.set(0,0,-1),d[g+0]=Ai(p,l,"x","y",s,t),d[g+1]=1-Ai(p,l,"y","x",s,e);break}}};function gx(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new He,c=0;for(let h=0;h<r.length;++h){let f=r[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let d=0;d<r.length;++d){let u=r[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=r[d].attributes.position.count}l.setIndex(f)}for(let h in s){let f=mx(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][d]);let p=mx(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function mx(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Ze(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+f,p,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var _x="#14185c",BE="#0f8a25",zE="#afd021",xx="M23 161H82.500L28 248.800H72C78.5 248.8 80.8 245.5 81.8 238H83L82.5 252.500H15L68.8 164.700H34C28 164.7 25.5 167 24.4 173.500H22.800ZM162.4 205.4C163.2 231.3 147.1 252.9 126.6 253.5C106.1 254.1 88.8 233.6 88.0 207.6C87.2 181.7 103.3 160.1 123.8 159.5C144.3 158.9 161.6 179.4 162.4 205.4ZM155.4 200.8C159.5 225.2 149.4 247.3 132.8 250.2C116.1 253.0 99.2 235.6 95.0 211.2C90.9 186.8 101.0 164.7 117.6 161.8C134.3 159.0 151.2 176.4 155.4 200.8ZM243.8 205.4C244.6 231.3 228.5 252.9 208.0 253.5C187.5 254.1 170.2 233.6 169.4 207.6C168.6 181.7 184.7 160.1 205.2 159.5C225.7 158.9 243.0 179.4 243.8 205.4ZM236.8 200.8C240.9 225.2 230.8 247.3 214.2 250.2C197.5 253.0 180.6 235.6 176.4 211.2C172.3 186.8 182.4 164.7 199.0 161.8C215.7 159.0 232.6 176.4 236.8 200.8ZM258 219.900H276V223.700H258ZM305.5 191H321.500V192.600C318 193 317 194 317 197.500V244C317 248 318.5 249.3 323 249.300H333C341 249.3 344.5 246.5 346 238.500H347.300L346 252.500H304.500V251C308 250.6 309.3 249.6 309.3 246V197.500C309.3 194 308.5 193 305.5 192.600ZM380 189.500L402.5 245C404.5 249.6 405.5 250.7 408.5 251V252.500H389V251C394 250.6 394.8 249.3 393 245L386.3 228H366.600L360.5 244C358.8 249 359.6 250.6 364 251V252.500H351.500V251C354.5 250.6 356 249 358 244L378.8 189.500ZM376.5 201.500L367.6 225.400H385.300ZM412 191H430C443 191 450 196.5 450 205C450 212.5 445.5 217 438 218.800C449 220 457 226 457 235C457 246 448 252.5 432 252.500H412V251C415.6 250.6 416.7 249.6 416.7 246V197.500C416.7 194 415.6 193 412 192.600ZM424.4 194.500V217.800H429C437.5 217.8 442.3 213.6 442.3 206C442.3 198.5 437.5 194 429 194C427 194 425 194.2 424.4 194.500ZM424.4 221V246C424.4 248.6 425 249.6 431 249.600C442 249.6 448.6 244.5 448.6 235.500C448.6 226.5 442 221 431 221Z",kE=[[zE,"M-3 95.500C24 99 36 71 66 71C80 71 88 78 91.500 87.500C68 83 55 91 45.500 101C34 112 14 113 5 103.500C2 100.500 -1 98 -3 95.500ZM25.500 119C44 131 61 128 71.500 116.500C86 102 124 98 130.500 129C114 114 96 120 86 131.500C68 157 42 154 33.500 140.500C28 132 26 126 25.500 119Z"],[BE,"M5.500 102.500C20 112 38 112 50 101C64 88 99 77 109.500 106.500C90 101 74 107 64 118.500C53 131 38 129 25 118L27.500 131C14 125 8 114 5.500 102.500Z"]],vx=(r,t,e,n,[i,s,o],a)=>{let l=n/o;r.save(),r.translate(t,e),r.scale(l,l),r.translate(-i,-s);for(let[c,h]of a)r.fillStyle=c,r.fill(new Path2D(h),"evenodd");r.restore()},Bl=(r,t,e,n,i=_x)=>vx(r,t,e,n,[15,159,442],[[i,xx]]),yx=(r,t,e,n,i=_x)=>vx(r,t,e,n,[-3,70,461],[...kE,[i,xx]]);var Kh="#15191c";var VE="#ffc83d",sm={},ge=(r,t)=>sm[r]??(sm[r]=t());function Ie(r,t,e=0,n=0,i=0,s){let o=new se(r,t);return o.position.set(e,n,i),o.castShadow=o.receiveShadow=!0,s?.add(o),o}var am=(r,t,e,n=40)=>new ko(r,t,e,n),eo=(r,t,e,n=.05)=>new $h(r,t,e,4,n),_a=(r,t=72)=>new Ts(r.map(e=>new ot(...e)),t),bx=r=>()=>(r=r*16807%2147483647)/2147483647,no=(r,t,e,n=1)=>{let i=document.createElement("canvas");i.width=r*n,i.height=t*n;let s=i.getContext("2d");s.scale(n,n),e(s,r,t);let o=new br(i);return o.colorSpace=Mn,o.anisotropy=8,o},Vi=(r,t)=>`${r} ${t}px "Gabarito Variable", sans-serif`,ds=()=>ge("escovado",()=>Ne(12172994,{metalness:1,roughness:.3})),HE=()=>ge("escuro",()=>Ne(3422268,{metalness:.85,roughness:.36,clearcoat:.2,clearcoatRoughness:.4})),wx=()=>ge("borracha",()=>Ne(8751756,{roughness:.8})),sr={r:.46,h:3.5},rr=sr.r*.895,Tx=(r,t,e,n,i)=>{for(let s=0;t<n;s++){let o=3+s*7%5*2.4;s%2===0&&r.fillRect(t,e,o,i),t+=o}},om={};function jh(r,t,e="#ffffff"){return om[r]??(om[r]=no(720,1600,(n,i,s)=>{n.translate(i,0),n.rotate(Math.PI/2),n.beginPath(),n.roundRect(3,3,s-6,i-6,30),n.clip(),n.fillStyle="#fbf8f1",n.fillRect(0,0,s,i),n.fillStyle=t,n.fillRect(0,0,s,420),n.fillStyle=e;let o=300;n.font=Vi(900,o);let a=n.measureText(r).width;a>s-130&&(o=Math.floor(o*(s-130)/a),n.font=Vi(900,o)),n.fillText(r,60,218+o*.34),Bl(n,60,470,372),n.fillStyle=Kh,n.font=Vi(700,37),n.fillText("Laborat\xF3rio veterin\xE1rio",60,614),n.fillText("Tr\xEAs Lagoas, MS",60,658),n.font=Vi(700,36),n.strokeStyle="rgba(21,25,28,.7)",n.lineWidth=3.5,["Paciente","Esp\xE9cie","Coleta"].forEach((l,c)=>{let h=508+c*66;n.fillText(l,520,h),n.beginPath(),n.moveTo(680,h+6),n.lineTo(1010,h+6),n.stroke()}),Tx(n,1080,468,1525,150),n.strokeStyle="rgba(21,25,28,.18)",n.lineWidth=2,n.strokeRect(28,446,s-56,i-474)},Xt.leve?.6:1))}function GE(){let r=Rl({alphaTest:.5}),t={mapB:{value:null},troca:{value:0}};return fa(r,"rotulo",e=>{Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mapB; uniform float troca;`).replace("#include <map_fragment>","vec4 ea=texture2D(map,vMapUv), eb=texture2D(mapB,vMapUv); diffuseColor*=mix(ea,eb,smoothstep(0.,.12,troca*1.12-(1.-vMapUv.y)));")}),Object.assign(r,{u:t,estampa(e){this.map=t.mapB.value=e,t.troca.value=0},proxima(e){t.troca.value>.5&&(this.map=t.mapB.value),t.mapB.value=e,t.troca.value=0}})}function Ex(r,t){let e=[[1.02,-.37],[1.16,-.37],[1.19,-.362],[1.2,-.345],[1.2,-.275],[1.19,-.258],[1.165,-.25],[1.13,-.245],[1.122,-.23,1],[1.12,-.2,1],[1.116,0,1],[1.112,.2,1],[1.108,.31,1],[1.108,.335,.6],[1.112,.35],[1.14,.356],[1.148,.368],[1.146,.455],[1.13,.49],[1.1,.51],[1.06,.516],[.68,.516],[.63,.512],[.595,.495],[.58,.465],[.57,.3],[.565,.16]],n=48,i=n*(Xt.leve?5:8),s=[],o=[];for(let[l,c,h=0]of e)for(let f=0;f<i;f++){let d=f/i*Math.PI*2,u=.5+.5*Math.cos(d*n),p=r*(l+h*.045*Math.min(1,u*1.7));s.push(Math.cos(d)*p,t+c,Math.sin(d)*p)}for(let l=0;l<e.length-1;l++)for(let c=0;c<i;c++){let h=l*i+c,f=l*i+(c+1)%i;o.push(h,h+i,f,f,h+i,f+i)}let a=new He;return a.setAttribute("position",new oe(s,3)),a.setAttribute("uv",new oe(s.flatMap((l,c)=>c%3===0?[l*3+s[c+1],s[c+1]*2]:[]),2)),a.setIndex(o),a.computeVertexNormals(),a}var Ax=(r,t)=>_a([[0,t-.5],[r*.7,t-.5],[r*.86,t-.47],[r*.885,t-.42],[r*.885,t+.1],[r*.56,t+.12],[r*.55,t+.36],[r*.5,t+.385],[r*.42,t+.36],[r*.3,t+.27],[0,t+.24]],48);function WE(){let r=Xt.leve?40:64,t=[],e=[],n=[],i=[],s=(l,c,h,f,d)=>{for(let u=0;u<=r;u++){let p=u/r*Math.PI*2;t.push(Math.cos(p)*l,c,Math.sin(p)*l),e.push(Math.cos(p)*h,f,Math.sin(p)*h),n.push(d)}},o=(l,c)=>{for(let h=l;h<c;h++)for(let f=0;f<r;f++){let d=h*(r+1)+f,u=d+r+1;i.push(d,u,d+1,d+1,u,u+1)}};for(let l=0;l<=14;l++){let c=l/14*Math.PI/2;s(Math.sin(c)*rr,rr-Math.cos(c)*rr,Math.sin(c),-Math.cos(c),0)}for(let l=0;l<=24;l++)s(rr,l/24,1,0,1);for(let l=0;l<=18;l++)s(rr*(1-(l/18)**1.8),0,0,1,2);o(0,14),o(15,39),o(40,58);let a=new He;return a.setAttribute("position",new oe(t,3)),a.setAttribute("normal",new oe(e,3)),a.setAttribute("parte",new oe(n,1)),a.setIndex(i),a.boundingSphere=new Ui(new N(0,sr.h/2,0),sr.h),a}var Cx=(r,t,e=14)=>[...Array.from({length:e+1},(n,i)=>{let s=i/e*Math.PI/2;return[Math.sin(s)*r,r-Math.cos(s)*r]}),[r,t*.35],[r,t*.7],[r,t-.02],[r*.985,t],[r*.93,t],[r*.915,t-.02],[r*.915,t-.6]],Mx=new qi,Jh=new N;function Qh({refrata:r=!1}={}){let t=new fe,{r:e,h:n}=sr,i=new fe;i.position.y=-n*.56,t.add(i);let s=r&&!Xt.leve,o=Ie(ge("vidro",()=>_a(Cx(e,n),96)),ge("mv"+s,()=>s?Qp():da({},.035,.5)),0,0,0,i);o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=3;let a=tx(),l=Ie(ge("liquido",WE),a,0,e-rr,0,i);a.u.raio.value=rr,l.receiveShadow=!1;let c=Gh(16777215),h=Ie(ge("tampa",()=>Ex(e,n)),c,0,0,0,i);Ie(ge("rolha",()=>Ax(e,n)),wx(),0,0,0,i);let f=GE(),d=Ie(ge("rotulo",()=>new ko(e*1.014,e*1.014,2,64,1,!0,-.95,1.9)),f,0,n*.545,0,i);d.castShadow=!1;let u=a.u.incl.value,p=new ot,_=new ot,m=!1;return Object.assign(t,{eixo:i,tampa:c,papel:f,etiquetaMalha:d,tampaMalha:h,liquido:a,nivel(g,v,y,x,E,b){let w=e-rr;a.u.alt.value.set(g-w,g+v-w,g+v+y-w),a.u.ca.value.copy(x),a.u.cb.value.copy(E),a.u.cc.value.copy(b)},assentar(g){l.getWorldQuaternion(Mx).invert(),Jh.set(0,1,0).applyQuaternion(Mx);let v=Math.max(.3,Math.abs(Jh.y));if(_.set(-Jh.x/v,-Jh.z/v),!m||!g){u.copy(_),p.set(0,0),m=!0;return}for(let y of["x","y"])p[y]+=(-95*(u[y]-_[y])-7.5*p[y])*g,u[y]+=p[y]*g,u[y]=Math.min(3.2,Math.max(-3.2,u[y]))}})}var XE=()=>ge("esfregaco",()=>no(420,900,(r,t,e)=>{let n=bx(23),i=r.createLinearGradient(0,e*.94,0,e*.08);i.addColorStop(0,"rgba(146,62,128,.78)"),i.addColorStop(.45,"rgba(176,86,150,.55)"),i.addColorStop(.85,"rgba(196,120,172,.22)"),i.addColorStop(1,"rgba(200,130,180,0)"),r.beginPath(),r.moveTo(74,e-60),r.bezierCurveTo(40,e*.6,60,e*.28,120,130),r.bezierCurveTo(180,40,260,60,306,140),r.bezierCurveTo(364,e*.3,380,e*.62,344,e-56),r.bezierCurveTo(260,e-30,150,e-34,74,e-60),r.fillStyle=i,r.fill(),r.save(),r.clip();for(let s=0;s<2600;s++){let o=e*(.06+.9*n()**.8),a=.1+n()*.35;r.fillStyle=n()<.12?`rgba(72,28,110,${a+.2})`:`rgba(150,50,100,${a*.6})`,r.beginPath(),r.arc(n()*t,o,.8+n()*2.1,0,7),r.fill()}r.restore()}));function tu(r,{refrata:t=!1}={}){let e=new fe,n=t&&!Xt.leve,i=Ie(ge("laminaG",()=>eo(.42,1.36,.024,.008)),ge("ml"+n,()=>n?Qp():da({},.12,.4)),0,.69,0,e);i.castShadow=!1,i.renderOrder=3,Ie(ge("fosco",()=>eo(.4215,.33,.0252,.008)),ge("foscoM",()=>Rl({color:15627046})),0,1.206,0,e);let s=new se(new Je(.39,.165),Rl({map:no(512,216,a=>{a.fillStyle="#fbf8f1",a.beginPath(),a.roundRect(4,4,504,208,18),a.fill(),a.fillStyle=Kh,a.font=Vi(800,88),a.textBaseline="middle",a.fillText(r,30,72,452),Tx(a,32,132,480,52)}),alphaTest:.5}));s.position.set(0,1.2,.0131),e.add(s);let o=new se(new Je(.38,.92),Ne(16777215,{map:XE(),transparent:!0,roughness:.55,depthWrite:!1}));return o.position.set(0,.52,.0135),o.renderOrder=4,e.add(o),e}function Rx(r=8){let t=new fe,e=new fe;t.add(e);let n=Ie(_a([[0,.34],[.2,.34],[.3,.31],[.34,.24],[.4,.2],[.75,.16],[.82,.12],[1.62,-.18],[1.74,-.2],[1.8,-.24],[1.82,-.32],[1.82,-.62],[1.78,-.7],[1.66,-.74],[0,-.74]].reverse(),128),HE(),0,0,0,e);Ie(new As(1.79,.022,14,128).rotateX(Math.PI/2),ds(),0,-.25,0,e),Ie(am(.15,.17,.2,6),ds(),0,.42,0,e),Ie(new As(.25,.02,12,48).rotateX(Math.PI/2),ds(),0,.335,0,e);let i=.27,{r:s,h:o}=sr,a=new $e,l=new N,c=(f,d)=>am(rr,rr,(d-f)*o,28).translate(0,(f+d)/2*o,0),h=[[new As(s*1.3,s*.16,12,40).rotateX(Math.PI/2).translate(0,o*.62,0),ds()],[ge("vidro",()=>_a(Cx(s,o),96)),da({},.05,.4)],[c(.3,.6),Ne(5900824,{roughness:.2})],[c(.6,.625),Ne(15786699,{roughness:.5})],[c(.625,.86),Ne(14721070,{roughness:.12,emissive:9064960,emissiveIntensity:.35})],[ge("tampa",()=>Ex(s,o)),Gh(13115438)],[ge("rolha",()=>Ax(s,o)),wx()]];for(let[f,d]of h){let u=new Sr(f,d,r);u.castShadow=u.receiveShadow=!d.transparent,d.transparent&&(u.renderOrder=3);for(let p=0;p<r;p++){let _=p/r*Math.PI*2;l.set(-Math.cos(_)*.52,1,-Math.sin(_)*.52).normalize(),a.quaternion.setFromUnitVectors(a.up,l),a.position.set(Math.cos(_)*1.5,-.62,Math.sin(_)*1.5),a.scale.setScalar(i),a.updateMatrix(),u.setMatrixAt(p,a.matrix)}e.add(u)}return n.castShadow=!1,Object.assign(t,{gira:e})}var Px=()=>Ie(ge("pote",()=>_a([[0,0],[.66,0],[.69,.015],[.7,.05],[.7,.4],[.69,.435],[.66,.45],[.54,.45],[.515,.435],[.51,.4],[.51,.08],[0,.08]],72)),ge("matPote",()=>Ne(14277852,{metalness:.9,roughness:.34}))),Ix=10227746,Lx=15579986,xa=(r=26,t=40)=>{let e=[],i=s=>{let o=(s/.3)**2;return .15*Math.sqrt(Math.max(0,1-o))*(.2+2*o-1.12*o*o)};for(let s=0;s<=r;s++){let o=.3*Math.sin(s/r*Math.PI/2);e.push(new ot(o,-i(o)))}for(let s=r-1;s>=0;s--){let o=.3*Math.sin(s/r*Math.PI/2);e.push(new ot(o,i(o)))}return new Ts(e,t)},zl=()=>Pl(9833498,{escala:7,relevo:.2,borda:16745576,fb:.7,dentro:.3,roughness:.38,clearcoat:0}),Dx=()=>{let r=new Xc(.1,6),t=r.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),s=t.getZ(e),o=1+.24*Math.sin(n*34+1)*Math.cos(i*29)+.13*Math.sin(s*52+n*20)+.07*Math.sin(i*80);t.setXYZ(e,n*o*1.25,i*o*.95,s*o*.55)}return r.computeVertexNormals(),r},Ux=()=>Pl(11897542,{escala:26,relevo:.4,borda:16769776,fb:.5,dentro:.22});function qE(r,t,e,n,i=.05){let s=new Ni(r,Xt.leve?56:96,Xt.leve?40:68),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)/r,c=o.getY(a)/r,h=o.getZ(a)/r,f=1+i*(Math.sin(l*3.1+c*2.3+1)+.6*Math.sin(c*5.7-h*4.1+2)+.35*Math.sin(l*11+h*9.3)*Math.cos(c*10.1))+i*.22*Math.sin(l*23)*Math.sin(c*21+1)*Math.sin(h*22);o.setXYZ(a,l*r*f*t,c*r*f*e,h*r*f*n)}return s.computeVertexNormals(),s}var YE=()=>ge("cromatina",()=>Pl(4857204,{escala:10,relevo:.5,borda:13081599,fb:.42,dentro:.3,roughness:.5})),ZE=(r,t)=>Pl(r,{escala:6,relevo:.26,borda:t,fb:.75,dentro:.18,transparent:!0,opacity:.62,roughness:.3});function to(r,t,e,n){let i=new Sr(t,e,n.length),s=new $e;return i.frustumCulled=!1,n.forEach(([o,a,l,c,h=0,f=1],d)=>{s.position.set(o,a,l),s.rotation.set(0,0,h),s.scale.set(c*f,c,c),s.updateMatrix(),i.setMatrixAt(d,s.matrix)}),r.add(i),i}function Nx(r){let t=new fe,e=bx(r.length*97),n=(a,l,c,h,f,d=0)=>{let u=Ie(pa(a),YE(),l,c,h,t);return u.scale.setScalar(f),u.rotation.z=d,u},i=(a,l,c,h,f,d,u)=>{let p=Ie(qE(a,l,c,h,u),ZE(f,d),0,0,0,t);return p.castShadow=!1,p.renderOrder=6,p},s=(a,l,c,h,f=1)=>Array.from({length:a},()=>{let d=e()*6.283,u=e()*2-1,p=Math.cbrt(.25+e()*.75)*l,_=Math.sqrt(1-u*u);return[Math.cos(d)*_*p,u*p,Math.sin(d)*_*p*f,c+e()*(h-c)]}),o=()=>ge("grao",()=>new Ni(1,12,9));if(r==="neutrofilo")i(.54,1.02,.98,.96,15182276,16769262,.026),n("nucleoN",0,0,0,.98),to(t,o(),ge("gran",()=>Ne(12614306,{roughness:.4})),s(Xt.leve?110:220,.47,.006,.013));else if(r==="monocito"){i(.74,1.05,.95,.9,11118294,15131903,.04),n("nucleoM",-.08,.06,0,1),to(t,o(),ge("vac",()=>Ne(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(34,.62,.014,.036,.85));let a=new fe;a.position.set(.33,-.27,.4),t.add(a);let l=[],c=30;for(let h=0;h<c;h++){let f=1-h/(c-1)*2,d=Math.sqrt(1-f*f),u=h*2.399,p=.092+e()*.018;l.push([Math.cos(u)*d*p,f*p,Math.sin(u)*d*p,.026+e()*.012])}to(a,o(),ge("morula",()=>Ne(2757720,{roughness:.42,clearcoat:.3})),l),t.alvo=a}else{i(.88,1.12,.94,.78,12035546,15524607,.075),n("rim",-.42,.24,.02,3.3,.7),to(t,o(),ge("vac",()=>Ne(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(40,.72,.02,.06,.7));let a=[];for(let l=0;l<26;l++){let c=l*2.399,h=.1+.105*Math.sqrt(l);a.push([.2+Math.cos(c)*h,-.12+Math.sin(c)*h*.85,.44-h*.42+e()*.05,.055+e()*.012,c*1.7])}to(t,o(),ge("amast",()=>Ne(14467306,{roughness:.35,clearcoat:.3})),a.map(l=>[...l,1.45])),to(t,o(),ge("amastN",()=>Ne(4528752)),a.map(([l,c,h,f,d])=>[l-Math.cos(d)*f*.45,c-Math.sin(d)*f*.45,h+f*.72,f*.46,d])),to(t,o(),ge("amastK",()=>Ne(2427717)),a.map(([l,c,h,f,d])=>[l+Math.cos(d)*f*.6,c+Math.sin(d)*f*.6,h+f*.72,f*.15,d+1.4,2.4]))}return t}function Ox(){let r=new fe,t=Ie(_a([[1.2,-.12],[1.36,-.12],[1.4,-.09],[1.4,.06],[1.375,.115],[1.33,.135],[1.29,.125],[1.265,.09],[1.258,.03],[1.258,-.02]],128),Gh(749173,{roughness:.28,clearcoat:.5}),0,0,0,r);t.rotation.x=Math.PI/2;let e=no(1024,1024,c=>{c.fillStyle="#fbf8f1",c.fillRect(0,0,1024,1024),c.translate(512,512);let h=(f,d)=>{c.beginPath(),c.arc(0,0,470,f/12*6.2832-1.5708,d/12*6.2832-1.5708),c.arc(0,0,432,d/12*6.2832-1.5708,f/12*6.2832-1.5708,!0),c.fill()};c.fillStyle=VE,h(8,11),h(1,5),c.fillStyle=Kh;for(let f=0;f<60;f++){c.save(),c.rotate(f/60*6.2832);let d=f%5===0;c.fillRect(d?-5:-1.8,-424,d?10:3.6,d?34:18),c.restore()}c.textAlign="center",c.textBaseline="middle",c.font=Vi(700,84);for(let f=1;f<=12;f++){let d=f/12*6.2832;c.fillText(f,Math.sin(d)*336,6-Math.cos(d)*336)}Bl(c,-84,118,168)}),n=Ie(new Gc(1.262,96),Rl({map:e}),0,0,0,r);n.castShadow=!1;let i=(c,h,f,d)=>{let u=new fe;return Ie(eo(h,c,.016,.007),Ne(d,{roughness:.35}),0,c/2-.12,f,u),r.add(u),u},s=i(.74,.07,.05,1382684),o=i(1.08,.045,.075,1382684),a=i(1.14,.014,.098,14034492);Ie(am(.05,.05,.11),ds(),0,0,.055,r).rotation.x=Math.PI/2;let l=Ie(new Ni(3.4,64,24,0,Math.PI*2,0,.379),da({},0,.25),0,0,-3.045,r);return l.rotation.x=Math.PI/2,l.castShadow=l.receiveShadow=!1,l.renderOrder=4,Object.assign(r,{ponteiros:{hora:s,minuto:o,seg:a}})}function Fx(){let r=new fe,t=2.7,e=1.75,n=.16,i=(v,y,x)=>{let E=new Vo,b=v/2,w=y/2;return E.moveTo(-b+x,-w),E.lineTo(b-x,-w),E.absarc(b-x,-w+x,x,-Math.PI/2,0),E.lineTo(b,w-x),E.absarc(b-x,w-x,x,0,Math.PI/2),E.lineTo(-b+x,w),E.absarc(-b+x,w-x,x,Math.PI/2,Math.PI),E.lineTo(-b,-w+x),E.absarc(-b+x,-w+x,x,Math.PI,Math.PI*1.5),E},s=(v,y)=>(x,E,b)=>{let w=E/t;x.fillStyle=v,x.fillRect(0,0,E,b),x.strokeStyle=x.fillStyle=y,x.lineWidth=.022*w,x.beginPath(),x.roundRect(.085*w,.085*w,E-.17*w,b-.17*w,.1*w),x.stroke(),x.textAlign="center",x.font=Vi(600,.128*w),x.fillText("Rua Capit\xE3o Bernardo Ant\xF4nio Leite",E/2,.36*w),x.font=Vi(700,1.12*w),x.fillText("436",E/2,1.33*w),x.font=Vi(500,.105*w),x.fillText("Jardim Primaveril",E/2,1.555*w)},o=1620,a=1050,l=new Qr({map:no(o,a,s("#07525a","#f4eee1")),bumpMap:no(o,a,s("#000","#fff")),bumpScale:.9,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5}),c=new Wc(i(t,e,n),{depth:.03,bevelThickness:.018,bevelSize:.018,bevelSegments:5,curveSegments:20});Ie(c,Ne(479834,{roughness:.3,clearcoat:1,clearcoatRoughness:.08}),0,0,-.052,r);let h=new qc(i(t-.01,e-.01,n),20),f=new Je(t-.01,e-.01,72,46),d=f.attributes.position,u=f.attributes.normal,p=new N;h.dispose();for(let v=0;v<d.count;v++){let y=d.getX(v),x=d.getY(v),E=Math.abs(y)-(t/2-.005-n),b=Math.abs(x)-(e/2-.005-n);if(E>0&&b>0){let S=Math.max(E,b)/Math.hypot(E,b);y=Math.sign(y)*(Math.abs(y)-E+E*S),x=Math.sign(x)*(Math.abs(x)-b+b*S)}let w=2*y/t,C=2*x/e;d.setXYZ(v,y,x,5e-4+.028*(1-w*w)*(1-C*C)),p.set(.2*w*w*w+.05*w,.24*C*C*C+.05*C,1).normalize(),u.setXYZ(v,p.x,p.y,p.z)}for(let v=0;v<d.count;v++)f.attributes.uv.setXY(v,d.getX(v)/(t-.01)+.5,d.getY(v)/(e-.01)+.5);Ie(f,l,0,0,0,r);let _=new Ts([[.05,0],[.05,.008],[.041,.021],[.023,.029],[0,.031]].map(v=>new ot(...v)),40).rotateX(Math.PI/2),m=eo(.066,.011,.012,.002),g=Ne(1315086,{roughness:.7});return[[-1,1,.5],[1,1,-.7],[-1,-1,1.2],[1,-1,.1]].forEach(([v,y,x])=>{let E=new fe;E.position.set(v*(t/2-.19),y*(e/2-.19),.004),E.rotation.z=x,r.add(E),Ie(_,ds(),0,0,0,E),Ie(m,g,0,0,.0262,E)}),r}function Bx(){let r=document.createElement("canvas");r.width=2048,r.height=832,yx(r.getContext("2d"),4,4,2040);let t=new br(r);return t.anisotropy=8,t.colorSpace=Mn,new se(new Je(1,832/2048),new xi({map:t,blending:Za,blendSrcAlpha:_d,blendDstAlpha:$a,depthWrite:!1,toneMapped:!1}))}function Sx(r,t,e,n,i){r.fillStyle=i;for(let[s,o,a,l]of[[0,.32,.62,.5],[-.72,-.2,.24,.32],[-.27,-.62,.25,.35],[.27,-.62,.25,.35],[.72,-.2,.24,.32]])r.beginPath(),r.ellipse(t+s*n,e+o*n,a*n,l*n,s*.4,0,7),r.fill()}function zx({nome:r,funcao:t,cor:e,corTexto:n="#ffffff"}){let i=c=>new Qr({roughness:.38,clearcoat:.7,clearcoatRoughness:.12,map:no(640,880,(h,f,d)=>{if(h.textAlign="center",h.fillStyle=c?e:"#fbf8f1",h.fillRect(0,0,f,d),c){Sx(h,f/2,d/2,170,n),Bl(h,130,d-190,f-260,n);return}h.fillStyle=e,h.fillRect(0,0,f,235),Bl(h,85,90,f-170,n),h.fillStyle=e,h.beginPath(),h.arc(f/2,425,135,0,7),h.fill(),Sx(h,f/2,432,78,n),h.fillStyle=Kh;let u=r?r.split(" "):["Nome","a confirmar"],p=Math.ceil(u.length/2),_=r?[u.slice(0,p).join(" "),u.slice(p).join(" ")]:u;h.font=Vi(900,72),h.fillText(_[0],f/2,655),h.fillText(_[1],f/2,727),h.font=Vi(500,42),h.fillText(t||"Fun\xE7\xE3o a confirmar",f/2,800)})}),s=new fe,o=new fe;s.add(o),Ie(ge("cartao",()=>eo(1.2,1.64,.034,.015)),ge("pvc",()=>Ne(16052714,{roughness:.3,clearcoat:.6})),0,-.98,0,o);for(let c of[1,-1]){let h=new se(ge("facec",()=>new Je(1.14,1.568)),i(c<0));h.position.set(0,-.98,c*.0182),h.rotation.y=c<0?Math.PI:0,h.receiveShadow=!0,o.add(h)}Ie(ge("presilha",()=>gx([eo(.17,.2,.05,.015),new ko(.035,.035,.075,20).rotateX(Math.PI/2).translate(0,-.03,0).toNonIndexed()].map(c=>c.index?c.toNonIndexed():c))),ds(),0,-.1,0,o),Ie(ge("argola",()=>new As(.075,.014,14,40)),ds(),0,.06,0,s);let a=Q_().clone();a.repeat.set(4,220),a.needsUpdate=!0;let l=Ne(e,{roughness:.75,normalMap:a,normalScale:new ot(.5,.5),sheen:.3});for(let c of[1,-1]){let h=Ie(eo(.12,7,.014,.005),l,c*.24,3.55,-.01*c,s);h.rotation.z=-c*.066}return Object.assign(s,{placa:o})}var nu=new Je(2,2),lm=new Fo(-1,1,1,-1,0,1),iu="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }",kx="vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }",kl=r=>{let t=parseInt(r.slice(1),16);return new N((t>>16)/255,(t>>8&255)/255,(t&255)/255)};function Vx(r){let t={tam:{value:new ot(1,1)},foco:{value:new ot},forca:{value:1},chao:{value:1},fundo:{value:kl(r.fundo)},c1:{value:kl(r.cor)},c3:{value:kl(r.claro)}},e=new se(nu,new _n({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:iu,fragmentShader:`uniform vec2 tam,foco; uniform float forca,chao; uniform vec3 fundo,c1,c3; varying vec2 u; ${kx}
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), f=p-foco*vec2(e,1.); vec3 creme=mix(vec3(.992,.973,.945),fundo,.25), q=creme;
      q*=1.-.055*smoothstep(.1,1.3,p.y)-.04*smoothstep(.2,1.5,abs(p.x)/max(e,.6));
      q=mix(q,c3,(.24*exp(-dot(f,f)*1.1)+.05*exp(-dot(f,f)*.3))*forca); q=mix(q,vec3(1.,.995,.985),.42*exp(-dot(f-vec2(-.1,.16),f-vec2(-.1,.16))*2.6)*forca);
      float y=p.y+.62; q*=1.-.06*chao*exp(-y*y/.03); q=mix(q,creme*1.012,.55*chao*smoothstep(.0,-.42,y)); q=mix(q,mix(q,c1,.1),chao*forca*exp(-pow((p.y+.86)/.16,2.)-pow(f.x/.7,2.)));
      float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(lin(min(q,1.))+g*.006,1.);
      #include <colorspace_fragment>
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e.raycast=()=>{},Object.assign(e,{u:t})}function Hx(){let r={tam:{value:new ot(1,1)},c:{value:new ot},r:{value:0},w:{value:0}},t=new kn,e=(n,i)=>{let s=new se(nu,new _n({uniforms:r,vertexShader:iu,depthTest:!1,depthWrite:!1,transparent:!0,colorWrite:n,stencilWrite:!n,stencilRef:1,stencilFunc:wc,stencilZPass:F0,fragmentShader:"uniform vec2 tam,c; uniform float r,w; varying vec2 u; void main(){ vec2 p=u*tam-c; float d=length(p); "+i+" }"}));s.renderOrder=n?0:1,t.add(s)};return e(!0,"float a=smoothstep(r+w,r+w-1.5,d), s=.34*exp(-pow((d-r-w*1.1)/(w*1.1),2.)); float k=clamp((d-r)/max(w,.001),0.,1.), an=atan(p.y,p.x); float usin=.5+.5*sin(an*220.); vec3 q=mix(vec3(.03,.034,.038),vec3(.2,.215,.225),sin(k*3.1416)); float br=pow(max(cos(an-2.3),0.),6.)+.6*pow(max(cos(an+.7),0.),10.)+.3*pow(max(cos(an-.6),0.),14.); q+=vec3(.95,.97,1.)*br*(exp(-pow((k-.78)/.07,2.))+.55*exp(-pow((k-.34)/.12,2.))*(.7+.3*usin)); q*=1.-.75*exp(-pow((k-.56)/.035,2.)); gl_FragColor=vec4(mix(vec3(.05,.03,.04),q,a),max(a,s*smoothstep(r+w*3.2,r+w,d)));"),e(!1,"if(d>r) discard; gl_FragColor=vec4(1.);"),{u:r,desenhar:()=>{Xt.R.clearStencil(),Xt.R.render(t,lm),Xt.R.clearDepth()}}}function Gx(){let r={tam:{value:new ot(1,1)},foco:{value:new ot(.4,0)},f:{value:0},noite:{value:0}},t=new se(nu,new _n({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:iu,fragmentShader:`uniform vec2 tam,foco; uniform float f,noite; varying vec2 u; ${kx}${Cl}
    float disco(vec2 p,float e,float s){ vec2 i=floor(p*e),q=fract(p*e)-.5; float h=hz(vec3(i,s)); vec2 o=vec2(hz(vec3(i,s+3.)),hz(vec3(i,s+7.)))-.5; float R=.12+.2*h; return smoothstep(R,R*.72,length(q-o*.5))*step(.62,h)*(.35+.65*h); }
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), g=p-foco*vec2(e,1.); vec2 w=mat2(.92,.39,-.39,.92)*p;
      float n=fbz(vec3(w.x*.55-f*1.1,w.y*2.1,f*.5)), n2=fbz(vec3(w.x*1.1-f*1.9,w.y*3.6+4.,2.)); float luz=exp(-dot(g,g)*.55);
      vec3 v=mix(vec3(.13,.012,.024),vec3(.43,.035,.06),luz*.9+.35*(n-.4)); v+=vec3(.42,.07,.06)*pow(max(n2-.42,0.)*2.2,2.)*(.35+luz); v+=vec3(.5,.13,.1)*(disco(w+vec2(-f*.6,0.),1.5,1.)+.6*disco(w*1.7+vec2(-f*.9,3.),1.7,5.))*.16; v*=1.-.45*smoothstep(.6,2.,length(p/vec2(max(e,.8),1.)));
      vec3 x=mix(vec3(.006,.012,.026),vec3(.03,.075,.14),exp(-dot(g,g)*.9)); x*=1.+.12*(n-.5);
      gl_FragColor=vec4(lin(clamp(mix(v,x,noite),0.,1.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));return t.frustumCulled=!1,t.renderOrder=-10,t.raycast=()=>{},Object.assign(t,{u:r})}function Wx(){let r=new zo(1,1),t=new Kn(1,1,{type:Tr,samples:2,depthTexture:r,generateMipmaps:!0,minFilter:Li}),e=30,n={cor:{value:t.texture},prof:{value:r},px:{value:new ot},np:{value:new ot},foco:{value:12},raio:{value:14}},i=new kn;return i.add(new se(nu,new _n({uniforms:n,vertexShader:iu,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Kc,fragmentShader:`uniform sampler2D cor,prof; uniform vec2 px,np; uniform float foco,raio; varying vec2 u;
    float circ(vec2 q,out float z){ float d=texture2D(prof,q).x; if(d>.99999){ z=1e3; return 0.; } z=np.x*np.y/(np.y-d*(np.y-np.x)); return clamp((abs(z-foco)-.7)/z*3.4,0.,1.)*raio; }
    void main(){ float z0; float c0=circ(u,z0); vec3 s=texture2D(cor,u).rgb; float w=1., nivel=log2(max(1.,raio*.26));
      for(int i=1;i<${e};i++){ float a=float(i)*2.39996, r=sqrt(float(i)/${e}.)*raio; vec2 q=u+vec2(cos(a),sin(a))*r*px; float z; float k=circ(q,z); if(z>z0) k=min(k,c0*2.); float p=smoothstep(r-1.5,r+1.5,k); if(k<.01&&c0<.01) p=0.; vec3 m=textureLod(cor,q,nivel).rgb; p*=1.+.8*max(max(m.r,m.g),m.b); s+=m*p; w+=p; }
      gl_FragColor=vec4(s/w,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}))),{u:n,desenhar(s,o,a,l,c){let h=Xt.R,f=Math.min(h.getPixelRatio(),1),d=Math.round(a*f),u=Math.round(l*f);(t.width!==d||t.height!==u)&&t.setSize(d,u),n.px.value.set(1/d,1/u),n.np.value.set(o.near,o.far),n.raio.value=11*f*c*Math.min(1,l/820+.2),h.setRenderTarget(t),h.clear(),h.render(s,o),h.setRenderTarget(null),h.render(i,lm)},aquecer:(s,o)=>Promise.all([Or(s,o,{refletida:!0,direta:!1}),Or(i,lm)]),soltar(){t.width>1&&(t.dispose(),t.setSize(1,1))}}}function Xx(r,t,e){let n=new Kn(256,256,{samples:4}),i=new kn,s=new en(30,1,.1,10),o=[];i.environment=Xt.env,s.position.z=1.75;let a=new wr(16777215,2.4),l=new wr(16763320,3),c=new se(t,e);return a.position.set(-1,2,2),l.position.set(2,1,-2),i.add(a,l,c),[[1.1,.2,.3],[.7,0,-.6],[1.35,.3,0]].forEach((h,f)=>{c.rotation.set(...h),Xt.R.setRenderTarget(n),Xt.R.setClearColor(0,0),Xt.R.clear(),Xt.R.render(i,s);let d=new Uint8Array(256*256*4);Xt.R.readRenderTargetPixels(n,0,0,256,256,d),Xt.R.setRenderTarget(null);let u=document.createElement("canvas");u.width=u.height=256;let p=new ImageData(new Uint8ClampedArray(d),256,256);for(let v=0;v<p.data.length;v+=4){let y=p.data[v+3]/255||1;for(let x=0;x<3;x++)p.data[v+x]=255*Math.pow(Math.min(1,p.data[v+x]/255/y),1/2.2)}u.getContext("2d").putImageData(p,0,0);let _=u;for(let v of[96,40,20,40,80,160]){let y=document.createElement("canvas");y.width=y.height=v;let x=y.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(_,0,0,v,v),_=y}let m=new br(_);m.colorSpace=Mn;let g=new Fc(new ka({map:m,depthTest:!1,depthWrite:!1,toneMapped:!1}));g.renderOrder=20+f,g.raycast=()=>{},r.add(g),o.push(g)}),n.dispose(),o}var $E=new Ot,JE=new Ot,KE=new Ot;function cm(r,t){let e=new fe;if(r.lamina){let a=tu("Citologia",t);return a.scale.setScalar(2.7),a.position.y=-1.92,e.add(a),e}let n=Qh(t),i=sr.h,[s,o]=r.liquido;return n.papel.estampa(jh(r.nome,r.cor,r.textoEtiqueta)),n.tampa.color.set(r.tampa??r.cor),n.nivel(s[0]*i,s[1]*i,s[2]*i,$E.set(o[0]),JE.set(o[1]),KE.set(o[2])),e.add(n),e.tubo=n,e}function qx(r,t,e){let n=En.map(a=>{let l=new fe,c=cm(a,{refrata:!0}),h=Px().clone();return h.position.y=-2.1,l.add(c,h),l.userData.id="f-"+a.id,r.add(l),{g:l,am:c,sombra:t(.7),sobe:0}}),i=Ee("[data-tubo]"),s=new N,o=(a,l)=>{if(!l.m||l.h<520)return{x:-.78+a*.26,y:l.m?-.24:-.2,s:l.m?.5:Math.min(.66,.26*l.hw/1.5)};let c=a<4;return{x:c?-.76+a*.46:-.53+(a-4)*.46,y:c?.22:-.5,s:l.h<700?.37:.4}};return function(l,c,h){let f=pt.fila>.002,d=En.findIndex(p=>p.id===e.area),u=null;return n.forEach((p,_)=>{if(p.g.visible=p.sombra.visible=f,!f)return;let m=o(_,l),g=_===d?1:Ue(pt.fila*1.75-Math.min(5,Math.abs(_-d))*.14,0,1),v=1-(1-g)**3,y=m.y*l.hh-(1-v)*1.9*l.hh,x=_===d?Ue(pt.fila*2.2-1.1,0,1):1;p.sobe=Tn(p.sobe,_===d?1:c==="f-"+En[_].id||i[_].matches(":hover, :focus-visible")?.55:0,9,l.dt),p.g.position.set(m.x*l.hw,y,0),p.g.scale.setScalar(m.s),p.am.visible=_!==d,p.am.position.y=p.sobe*.5,p.am.rotation.y=-.2-m.x*.35+l.mx*.22+p.sobe*.2,p.g.children[1].scale.setScalar(Math.max(.001,x)),p.sombra.position.set(m.x*l.hw,y-2.12*m.s,-.4),p.sombra.scale.set(2.5*m.s,.6*m.s,1),p.sombra.material.opacity=.7*v*x,_===d&&(u={x:m.x*l.hw,y:y+p.sobe*.5*m.s,s:m.s,ry:p.am.rotation.y}),s.set(m.x*l.hw,y-2.3*m.s,0).project(h),i[_].style.transform=`translate(${(s.x+1)/2*l.w}px,${(1-s.y)/2*l.h}px) translateX(-50%)`}),u}}var hm=2.7;function Yx(r,t,e){r.environment=Xt.env,r.environmentIntensity=.42,r.fog=new Nc(2819081,12,24),js(r,[.6,0,0],4.4,1.9,Xt.leve?512:1024),Ks(r,[.6,0,0],4.2);let n=Gx(),i=Xt.leve?null:Wx(),s=new fe,o=new fe,a=new fe;r.add(n,s,a),s.add(o);let l=(b,w,C,S,M)=>{let P=new Sr(b,w,C);return P.frustumCulled=!1,P.userData.id=M,P.boundingSphere=new Ui(new N,99),s.add(P),{o:P,n:C,c:Array.from({length:C},()=>({x:(e()-.5)*15,y:(e()-.5)*9,z:e()*17,a:e()*6.3,b:e()*6.3,v:.4+e()*.6,s:S*(.84+e()*.34)}))}},c=l(Xt.leve?xa(12,28):xa(20,56),zl(),Xt.leve?60:104,1.55,"hemacia"),h=l(Dx(),Ux(),Xt.leve?26:46,1.35,"plaqueta"),f=b=>b.traverse(w=>{w.material&&(w.material.stencilWrite=!0,w.material.stencilRef=1,w.material.stencilFunc=Kc)});i||f(r);let d={},u=null,p=Ee(".marcas [data-orgao]").map(b=>({b,id:b.dataset.orgao})),_={rins:[-.3,1.43,0],figado:[.04,.85,0],medula:[-.62,.62,0],tireoide:Xh([.98,1.56,0])},m=new $e,g=new N,v=ki(1.7,1),y={solto:!0,soco:0,muitas:1};function x(b,w){let C=!b.m||b.h<520,S=(C?.42:0)*b.hw,M=C?0:.02*b.hh;y.soco=Math.max(0,y.soco-b.dt*.9);let P=(C?2.05:1.55)+Math.sin(y.soco*Math.PI)*.22+pt.xr*9;y.muitas=Tn(y.muitas,t.campo==="erliquiose"?.25:1,3,b.dt);for(let[D,O]of[[c,1],[h,y.muitas]])D.c.forEach((F,W)=>{let H=(F.z+pt.zc*13+b.t*.045)%17-11,$=F.x-S,G=F.y-M,lt=Math.hypot($,G)||1,L=P+Math.max(0,H)*.12,{x:ft,y:Ut}=F;lt<L&&(ft=S+$/lt*(L+lt*.25),Ut=M+G/lt*(L+lt*.25)),m.position.set(ft,Ut,H),m.rotation.set(1.5+Math.sin(F.a)*.75+pt.zc*F.v*.8,Math.sin(F.b)*.6,F.b+pt.zc*F.v),m.scale.setScalar(F.s*Ue((H+11)/2,0,1)*w*Ue(O*D.n-W,0,1)),m.updateMatrix(),D.o.setMatrixAt(W,m.matrix)}),D.o.instanceMatrix.needsUpdate=!0;o.position.set(S,M,0),o.scale.setScalar((C?1.75:1.15)*w*(1+Math.sin(y.soco*Math.PI)*.03));for(let D in d){let O=d[D],F=D===t.campo;O.scale.setScalar(Tn(O.scale.x,F?1:.001,F?4:11,b.dt)),O.visible=O.scale.x>.02,O.rotation.set(-b.my*.16,b.mx*.22+(pt.zc-.5)*.7,0)}}function E(b,w,C){let[S,M,P]=b.m?b.h<520?[.24,-.72,1.24]:b.h<700?[0,-.1,.54]:[0,-.2,.48*b.hw]:[.37,-.8,1.62],D=1-(1-pt.xr)**2;a.position.set(S*b.hw,M*b.hh,0),a.scale.setScalar(P*(.94+D*.06)),a.rotation.set(.1+b.my*.03,.3+v.x+(pt.pos-9.1)*.35*b.mov+b.mx*.08,0),u.revelar(D),u.orgaos.forEach(O=>{let F=O.userData.id===t.orgao,W=w===O.userData.id,H=O.mat.uniforms.forca;O.f=Tn(O.f??.4,F?1.15:W?.85:.42,7,b.dt),H.value=O.f*D}),a.updateMatrixWorld(!0),p.forEach(({b:O,id:F})=>{g.set(..._[F]),a.localToWorld(g).project(C),O.style.transform=`translate(${Math.round((g.x+1)/2*b.w)}px,${Math.round((1-g.y)/2*b.h)}px)`})}return{get orgaos(){return u??a},campo:s,montar:[...Object.entries(Ll).map(([b,w])=>()=>{let C=Nx(w.cel);C.userData.id="celula",C.scale.setScalar(b===t.campo?1:.001),i||f(C),o.add(C),d[b]=C}),()=>{u=rx(),i||f(u),a.add(u)}],arrastar(b){y.solto=!1,ua(v,b,hm)},soltar(b){y.solto=!0,v.v=Ue(b,-4,4),y.pousa=Ue(v.x+v.v*.55,-hm+.2,hm-.2)},socar(){y.soco=1},menos(){c.o.count=Math.floor(c.n*.6),h.o.count=Math.floor(h.n*.6),i&&(i.fraco=!0)},desenhar(b,w,C){y.solto&&v.passo(y.pousa??0,b.dt),pt.xr<.02&&(y.pousa=0);let S=1-pt.xr,M=n.material.uniforms;M.tam.value.set(b.w,b.h),M.foco.value.set(b.m&&b.h>520?0:.4,0),M.f.value=pt.zc*1.6,M.noite.value=pt.noite,s.visible=S>.01,a.visible=pt.xr>.01&&!!u,s.visible&&x(b,S),a.visible&&E(b,w,C),i?i.desenhar(r,C,b.w,b.h,i.fraco?0:S):Xt.R.render(r,C)},descansar(){i?.soltar()},aquecer:b=>i?i.aquecer(r,b):Or(r,b)}}var Zx=12,ru=sr.h,Vl=r=>r*r*(3-2*r),or=(r,t,e)=>r+(t-r)*e,jE=r=>()=>(r=r*16807%2147483647)/2147483647,QE={hemacia:"Hem\xE1cia",plaqueta:"Plaqueta",saudavel:"Neutr\xF3filo",erliquiose:"Mon\xF3cito",leishmaniose:"Macr\xF3fago"};function tA(){let r=document.createElement("canvas");r.width=r.height=128;let t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(44,32,22,.6)"),e.addColorStop(.35,"rgba(44,32,22,.3)"),e.addColorStop(.7,"rgba(44,32,22,.08)"),e.addColorStop(1,"rgba(44,32,22,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new br(r)}function $x({aoOrgao:r,aoArea:t,estado:e}){let n=Zt("#fixo"),i=Zt("#pega"),s=Zt("#dica"),o=Ee(".camada",n),a=jE(11),l=new en(26,1,.1,60),c=En.find(k=>k.id===e.area),h=Hx(),f=new kn,d=Vx(e.marca?qh:c);f.add(d),f.environment=Xt.env,f.environmentIntensity=.82,js(f,[.4,0,0],5.6,2.2,Xt.leve?1024:1536),Ks(f);let u=tA(),p=new Je(1,1),_=(k=.8)=>{let K=new se(p,new xi({map:u,transparent:!0,depthWrite:!1,opacity:k,toneMapped:!1}));return K.raycast=()=>{},f.add(K),K},m=new fe,g=Qh({refrata:!0}),v=tu("Citologia",{refrata:!0}),y=new fe;v.scale.setScalar(2.7),v.position.y=-1.92,y.add(v),m.add(g,y),m.userData.id="tubo",f.add(m);let x=Bx();x.renderOrder=-1,f.add(x);let E=qx(f,_,e),b=_(),w=Rx();w.visible=!1,w.traverse(k=>{k.raycast=()=>{}}),f.add(w);let C=Xt.leve?20:34,S=Xt.leve?xa(12,28):xa(20,56),M=new Sr(S,zl(),C);M.frustumCulled=!1,M.castShadow=!1,M.raycast=()=>{},f.add(M);let P=Array.from({length:C},(k,K)=>{let et=K*2.399+a()*.5,yt=1+Math.sqrt(a())*1.7,it=-2.4+a()*3.6;return{x:Math.cos(et)*yt*(Math.cos(et)<0?.62:.95),y:Math.sin(et)*yt*1.05,z:it,s:.3+a()**2*.55,a:a()*6.3,b:a()*6.3,v:.4+a()}}),D=Xx(f,S,zl()),O=new kn,F=Yx(O,e,a),W={a:0,b:0,c:0,ca:new Ot,cb:new Ot,cc:new Ot,lam:0,entra:ln.matches?1:0},H=k=>jh(k.nome,k.cor,k.textoEtiqueta),$=k=>({a:k.liquido[0][0],b:k.liquido[0][1],c:k.liquido[0][2],lam:k.lamina?1:0}),G=(k,K)=>[[g.tampa.color,k.tampa??k.cor],[W.ca,k.liquido[1][0]],[W.cb,k.liquido[1][1]],[W.cc,k.liquido[1][2]]].forEach(([et,yt])=>{let it=new Ot(yt);dn.killTweensOf(et),K?dn.to(et,{r:it.r,g:it.g,b:it.b,duration:K,ease:"power2.inOut"}):et.copy(it)});Object.assign(W,$(c)),G(c,0),g.papel.estampa(H(c));function lt(k){let K=ln.matches?0:1.1,et=d.u,yt=g.papel.u.troca;for(let[it,ut]of[[et.fundo,k.fundo],[et.c1,k.cor],[et.c3,k.claro]]){let Tt=kl(ut);dn.to(it.value,{x:Tt.x,y:Tt.y,z:Tt.z,duration:K,ease:"power2.inOut",overwrite:!0})}if(dn.killTweensOf(W,"a,b,c,lam"),dn.killTweensOf(yt),pt.fila>.6||!K){Object.assign(W,$(k)),G(k,0),g.papel.estampa(H(k));return}G(k,K*.8),dn.to(W,{...$(k),duration:K,ease:"power2.inOut"}),g.papel.proxima(H(k)),dn.to(yt,{value:1,duration:K*.9,ease:"power2.inOut",onComplete:()=>g.papel.estampa(H(k))})}let L=ki(2.6,.86),ft=ki(3.2,.86),Ut=ki(4.2,1),jt=ki(4.2,1),Z={solto:!0,perto:null},ct=()=>pt.iris>.5,vt=()=>ct()&&pt.xr>.4,ht=k=>(l.updateMatrixWorld(),$p(k,n,l,ct()?vt()?F.orgaos:F.campo:f));Zp(i,{arrastar:(k,K)=>{if(vt())return F.arrastar(k);Z.solto=!1,ua(L,k,1.9),ua(ft,K,.55)},soltar:(k,K)=>{Z.solto=!0,vt()?F.soltar(k):(L.v=k,ft.v=K*.6)},passar:k=>Z.perto=k&&ht(k),clicar:k=>{let K=ht(k);Z.perto=K,K&&(vt()?r(K):K==="tubo"?L.v+=1.6:K==="celula"?F.socar():K.startsWith("f-")?t(K.slice(2)):K.startsWith("par-")&&par[K.slice(4)].v.chamar())}});let bt=new N,Dt=new $e,Nt={v:new Ot,b:new Ot,s:new Ot},qt=new Ot(Ix),st=new Ot(6162196),rt=new Ot(15852493),I=new Ot(Lx),At=[new Ot(2819081),new Ot(132620)],at=[0,0,0],B=-ru*.56,dt=0;function kt(k){let K=E(k,Z.perto,l),et=Vl(pt.fila),yt=W.entra,it=1-et,ut=pt.tx*k.hw,Tt=pt.ty*k.hh+(1-yt)*1.1;Z.solto&&(L.passo(0,k.dt),ft.passo(0,k.dt)),Ut.passo(k.mx,k.dt),jt.passo(k.my,k.dt),m.position.set(K?or(ut,K.x,et):ut,K?or(Tt,K.y,et):Tt,0),m.scale.setScalar(K?or(pt.ts,K.s,et):pt.ts),m.visible=pt.ts>.01,m.rotation.set((pt.rx+ft.x-jt.x*.13)*it,0,(pt.rz-Ut.x*.07-(1-yt)*.22)*it);let Pt=Vl(W.lam*(1-pt.k)),Ct=pt.ry+pt.giro*.09+L.x+Ut.x*.3-(1-yt)*.9;g.rotation.y=y.rotation.y=K?or(Ct,K.ry,et):Ct,g.position.y=Pt*6.5,y.position.y=(Pt-1)*6.5,g.visible=Pt<.98,y.visible=Pt>.02;let Yt=Vl(pt.sep),Ht=or(W.a,.74-.4*Yt,pt.k)*ru,le=or(W.b,.03*Yt,pt.k)*ru,U=or(W.c,.02+.35*Yt,pt.k)*ru;Nt.v.copy(W.ca).lerp(Nt.b.copy(qt).lerp(st,Yt),pt.k),Nt.s.copy(W.cc).lerp(Nt.b.copy(qt).lerp(I,Yt),pt.k),Nt.b.copy(W.cb).lerp(rt,pt.k),g.nivel(Ht,le,U,Nt.v,Nt.b,Nt.s),at[0]=B+Ht+le+U*.5,at[1]=B+Ht+le*.5,at[2]=B+Ht*.55;let _t=1-Ue((pt.k-.2)*2,0,1);g.etiquetaMalha.visible=_t>.01,g.papel.transparent=_t<.99,g.papel.opacity=_t,g.papel.alphaTest=.5*_t,m.updateMatrixWorld(!0),g.assentar(ln.matches?0:k.dt);let J=Math.abs(Math.sin(pt.rz));if(b.position.set(m.position.x-pt.rz*1.1,pt.ty*k.hh-2.35*pt.ts,-1.4),b.scale.set((2.6+J*2)*pt.ts,.5*pt.ts,1),b.material.opacity=.75*it*yt*(1-pt.nome)*(1-pt.rotor),x.visible=pt.nome>.01,x.visible){let tt=k.h<520,xt=k.hw*1.13*(tt?1.15:k.m?1.7:1.6);x.scale.set(xt,xt,1),x.position.set(-k.mx*.12,(k.m&&!tt?.34:tt?.3:.14)*k.hh*1.13+(1-pt.nome)*-.5,-1.6),x.material.opacity=pt.nome}if(w.visible=pt.rotor>.01,w.visible){let tt=k.m?1.15:2.05;w.scale.setScalar(tt),w.position.set((k.m?-.1:.34)*k.hw,-k.hh*(k.m?.86:.98)-(1-pt.rotor)*3.2,-3.4),w.rotation.x=.5,w.gira.rotation.y=pt.giro}}function wt(k){let K=pt.jato*W.entra;M.visible=K>.01,M.visible&&(P.forEach((et,yt)=>{let it=(.8+.2*K)*(k.m?.72:1),ut=(et.z+2.4)/3.6;Dt.position.set(m.position.x+et.x*it*1.25-k.mx*(.05+ut*.16),pt.ty*k.hh+et.y*it+pt.pos*(.4+ut)-k.my*(.03+ut*.1),et.z),Dt.rotation.set(et.a+pt.pos*et.v,et.b+pt.pos*.5*et.v,0),Dt.scale.setScalar(et.s*Math.min(1,K*1.6)*(k.m?Ue((Dt.position.y/k.hh+.42)*8,0,1):1)),Dt.updateMatrix(),M.setMatrixAt(yt,Dt.matrix)}),M.instanceMatrix.needsUpdate=!0),[[-1,-.98,1.6,.5],[1.12,.78,1.7,.9],[.5,1.2,1.1,-.5]].forEach(([et,yt,it,ut],Tt)=>{let Pt=D[Tt];Pt.position.set((et+Math.sign(et)*pt.nome*.6)*k.hw*.78-k.mx*.22,(yt+pt.frente*2.6*(.7+Tt*.25))*k.hh*.78-k.my*.14,2.6),Pt.scale.setScalar(it*(k.m?.6:1)),Pt.material.rotation=ut+pt.pos*.3,Pt.visible=pt.frente<.98})}function R(k){let K=pt.k>.5&&pt.iris<.4;o.forEach((et,yt)=>{if(!K){et.style.opacity=0;return}bt.set(sr.r+.02,at[yt],0),m.localToWorld(bt).project(l),et.style.transform=`translate(${Math.round((bt.x+1)/2*k.w)}px,${Math.round((1-bt.y)/2*k.h)}px)`,et.style.opacity=Ue((pt.sep-.55-yt*.1)*5,0,1)*Ue((6.32-pt.pos)*6,0,1)})}function T(k){let{u:K}=h,et=pt.xr>.5,yt=Vl(Ue(pt.iris*1.5,0,1)),it=k.w*(k.m?.5:.6),ut=k.h*.5,Tt=k.w*(k.m?.5:.68),Pt=k.h*(k.m?.4:.42);et||(bt.set(0,at[1],0),m.localToWorld(bt).project(l),Tt=(bt.x+1)/2*k.w,Pt=(bt.y+1)/2*k.h);let Ct=or(Tt,it,yt),Yt=or(Pt,ut,yt),Ht=Math.hypot(Math.max(it,k.w-it),Math.max(ut,k.h-ut))+50;K.tam.value.set(k.w,k.h),K.c.value.set(Ct,Yt),K.r.value=pt.iris*Ht,K.w.value=Math.min(k.m?20:34,pt.iris*220),O.fog.color.copy(At[0]).lerp(At[1],pt.noite),h.desenhar(),l.zoom=et?1:or(.42,1,Vl(pt.iris)),l.updateProjectionMatrix(),F.desenhar(k,Z.perto,l),l.zoom!==1&&(l.zoom=1,l.updateProjectionMatrix())}function X(k,K){let et=ct()&&!vt()&&pt.iris>.95&&QE[Z.perto==="celula"?e.campo:Z.perto];s.classList.toggle("visivel",!!et),et&&(s.textContent=et,s.style.transform=`translate(${Math.round(Ue((be.px??0)-K.left+18,8,k.w-130))}px,${Math.round((be.py??0)-K.top-42)}px)`)}let Q=0;function nt(k,K,et){let yt=n.getBoundingClientRect();if(!Al(yt,K,et)||pt.bicho>.99){Q++===30&&F.descansar();return}Q=0;let it=ln.matches?0:1,ut=Zx*Math.tan(13*Math.PI/180),Tt={w:yt.width,h:yt.height,hh:ut,hw:ut*yt.width/yt.height,m:ir(),dt:k,mov:it,mx:be.x*it,my:be.y*it,t:dt+=k*it};if(l.aspect=yt.width/yt.height,l.position.set(Tt.mx*.3,Tt.my*.16,Zx),l.lookAt(0,0,0),l.updateProjectionMatrix(),l.updateMatrixWorld(),pt.iris<.999){let Pt=d.u;Pt.tam.value.set(Tt.w,Tt.h),Pt.foco.value.set(pt.fila>.5?0:pt.tx,Tt.m?.05:.02),Pt.forca.value=1-pt.fila*.35,Pt.chao.value=1-pt.nome*.6,kt(Tt),wt(Tt),Xt.R.clearDepth(),Xt.R.render(f,l)}R(Tt),pt.iris>.001&&T(Tt),X(Tt,yt)}let j=[...En.map(k=>()=>Xt.R.initTexture(H(k))),...F.montar,()=>{Or(f,l,{refletida:!Xt.leve}),F.aquecer(l)}];return{desenhar:nt,trocar:lt,girarCao:k=>F.soltar(k*3.2),entrar:()=>dn.to(W,{entra:1,duration:2.1,ease:"expo.out"}),construir:()=>(j.shift()?.(),j.length),preparar:()=>Or(f,l,{refletida:!Xt.leve}),menos(){M.count=Math.floor(C*.55),F.menos()}}}var eA=[15,20,7,10];function Jx(){let r=Ee(".retratos a img").map((t,e)=>({el:t,d:eA[e],x:ki(2.4,1),y:ki(2.4,1)}));return t=>{if(!(ln.matches||pt.bicho<.02))for(let e of r)e.x.passo(-be.x*e.d,t),e.y.passo(be.y*e.d*.4,t),e.el.style.transform=`translate3d(${e.x.x.toFixed(2)}px,${e.y.x.toFixed(2)}px,0)`}}var nA=new Intl.DateTimeFormat("en-US",{timeZone:"America/Campo_Grande",weekday:"short",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),Kx,jx=-1;function um(){let r=Math.floor(Date.now()/1e3);if(r===jx)return Kx;jx=r;let t=Object.fromEntries(nA.formatToParts(new Date).map(e=>[e.type,e.value]));return Kx={d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(t.weekday),h:+t.hour,m:+t.minute,s:+t.second}}function iA(r,t,e){return t&&r<8?"Voltamos hoje \xE0s 8h.":t&&r<13?"Voltamos hoje \xE0s 13h.":e>=5?"Voltamos na segunda-feira \xE0s 8h.":e===0?"Voltamos amanh\xE3, segunda-feira, \xE0s 8h.":"Voltamos amanh\xE3 \xE0s 8h."}function fm(){let{d:r,h:t,m:e}=um(),n=t+e/60,i=r>0&&r<6,s=i&&(n>=8&&n<11||n>=13&&n<17),o=Zt("#situacao");Zt("#hora").textContent=`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`,o.textContent=s?"Hor\xE1rio de atendimento":"Fora do hor\xE1rio",o.dataset.aberto=s,Zt("#proxima").textContent=s?`Atendimento at\xE9 as ${n<11?11:17}h.`:iA(n,i,r)}function Qx(){let r=Zt("#exames"),t=Ee("#lista-exames li"),e=new kn,n=new en(24,1,.1,40),i={},s=-1,o=-1,a=0,l=0,c=0,h=0,f=0;e.environment=Xt.env,e.environmentIntensity=.75,js(e,[0,0,0],3,2.2,1024),Ks(e),n.position.set(0,.1,12),n.lookAt(0,0,0),t.forEach((u,p)=>{u.addEventListener("pointerenter",_=>{_.pointerType==="mouse"&&(s=p)}),u.addEventListener("pointerleave",()=>{s=-1}),u.addEventListener("focusin",()=>{s=p}),u.addEventListener("focusout",()=>{s=-1})});let d=(u,p)=>{let _=0;return u.forEach((m,g)=>{Math.abs(m.top+m.height/2-p/2)<Math.abs(u[_].top+u[_].height/2-p/2)&&(_=g)}),_};return(u,p,_)=>{var D;let m=r.getBoundingClientRect();if(m.bottom<0||m.top>_)return;let g=t.map(O=>O.getBoundingClientRect()),v=s>=0?s:d(g,_),y=ln.matches?1:0;v!==o&&(o=v,t.forEach((O,F)=>O.classList.toggle("ativa",F===v))),h!==o?(c=y?0:Tn(c,0,22,u),c<.08&&(h=o,f=-.7)):c=Tn(c,1,9,u);let x=g[h],E=ir(),b=E?Math.min(230,p*.52):Math.min(480,p*.34),w=x.top+x.height/2-m.top,C=E?p-b*.36:p*.6+(y?0:be.x*26);a=c<.1?w:Tn(a,w,14,u),l=Tn(l||C,C,7,u),f=Tn(f,0,5,u);let S=m.top+a-b/2;if(!Al({left:l-b/2,right:l+b/2,top:S,bottom:S+b,width:b,height:b},p,_))return;let M=En[h],P=i[D=M.id]??(i[D]=(()=>{let O=cm(M);return e.add(O),O})());for(let O in i)i[O].visible=O===M.id;P.rotation.set(.1,0,E?-.28:-.42),P.children[0].rotation.y=-.15+f+(y?0:be.x*.45),P.scale.setScalar(.86+c*.16),P.updateMatrixWorld(!0),P.tubo?.assentar(y?0:u),n.aspect=1,n.updateProjectionMatrix(),Xt.R.render(e,n)}}var rA=()=>new ha("equipe",{L:4.7,A:3.5,centro:[0,-.15,0],chao:null,rolagem:.12,alt:.02,sombra:139042,montar(r,t){t.itens=ga.map((n,i)=>{let s=zx(n),o=new fe;return s.position.y=-7+[0,-.42,.1][i%3],o.position.set((i-(ga.length-1)/2)*1.52,7.9,[0,.22,.05][i%3]),s.userData.id="c"+i,o.add(s),r.add(o),{eixo:o,c:s,a:0,v:0,b:0,bv:0,gira:0,alvo:0,k:1-i*.09}});let e=new se(new Je(40,40),new jr({color:139042,opacity:.32}));e.position.z=-.7,e.receiveShadow=!0,t.cena.add(e),t.mx=0,t.yy=null},animar(r,t){let e=t.el.getBoundingClientRect().top,n=ln.matches?0:1,i=t.yy===null?0:Ue(e-t.yy,-60,60),s=Ue(be.x-t.mx,-.08,.08);t.yy=e,t.mx=be.x,t.itens.forEach((o,a)=>{o.v+=(-26*o.k*o.a-1.7*o.v)*r+n*s*.9,o.a+=o.v*r,o.bv+=(-30*o.k*o.b-2*o.bv)*r+n*i*.004,o.b+=o.bv*r,o.gira=Tn(o.gira,o.alvo,4.5,r),o.eixo.rotation.z=Ue(o.a,-.5,.5)*.12,o.c.rotation.z=Ue(o.a,-.5,.5),o.c.placa.rotation.x=Ue(o.b,-.5,.5),o.c.placa.rotation.y=o.gira+n*be.x*.14+(t.perto==="c"+a?.18:0)})},clicar(r){let t=this.itens[+r.slice(1)];t.alvo+=Math.PI,t.v+=.5}}),sA=()=>new ha("horario",{L:2.95,A:3.05,centro:[0,0,0],alt:.03,az:-.2,chao:null,rolagem:.8,montar(r,t){t.r=Ox(),r.add(t.r);let e=new se(new Je(40,40),new jr({color:3806464,opacity:.2}));e.position.z=-.16,e.receiveShadow=!0,t.cena.add(e)},animar(r,t){let{h:e,m:n,s:i}=um(),{hora:s,minuto:o,seg:a}=t.r.ponteiros,l=Math.PI*2;s.rotation.z=-((e%12+n/60)/12)*l,o.rotation.z=-((n+i/60)/60)*l,a.rotation.z=-(i/60)*l}}),oA=()=>new ha("local",{L:3.3,A:2.7,centro:[0,0,0],alt:.05,az:-.34,chao:null,rolagem:.35,limite:.55,montar(r,t){r.add(Fx());let e=new se(new Je(40,40),new jr({color:4864546,opacity:.42}));e.position.z=-.1,e.receiveShadow=!0,t.cena.add(e)}}),tv=()=>[rA(),sA(),oA()];dn.registerPlugin(ae);var io=document.documentElement,su=Zt("#jornada"),aA=Ee("#pontos button"),Hl=null,ii=null,iv=r=>{Hl?Hl.scrollTo(r,{duration:1.6}):scrollTo({top:r,behavior:"auto"})};function rv(r){Ol()?iv(su.offsetTop+rm[r]/nm*(su.offsetHeight-innerHeight)):Ee(".cap")[r].scrollIntoView()}function lA(){Ee("[data-cap]").forEach(r=>r.addEventListener("click",t=>{t.preventDefault(),rv(+r.dataset.cap)})),Ee('a[href^="#"]:not([data-cap])').forEach(r=>r.addEventListener("click",t=>{let e=Zt(r.getAttribute("href"));!e||!Ol()||(t.preventDefault(),iv(e.getBoundingClientRect().top+scrollY-(e.id==="topo"?0:60)),e.tabIndex=-1,e.focus({preventScroll:!0}))}))}function ev(){ii?.scrollTrigger?.kill(),ii?.kill();let r=Ee(".cap"),t=i=>[...i.querySelectorAll(".sobe")];dn.set(r,{clearProps:"all"}),r.forEach(i=>dn.set(t(i),{clearProps:"opacity,transform,clipPath"})),ii=dn.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:su,start:"top top",end:"bottom bottom",scrub:ln.matches?!0:.35}}),px(ii,ir()&&innerHeight>520),ii.to({},{duration:.001},nm-.001),r.forEach((i,s)=>{let[o,a]=im[s],l=t(i),c=l.filter(f=>f.matches("h1, h2")),h=l.filter(f=>!f.matches("h1, h2"));o!==null&&(i.id!=="bichos"&&ii.fromTo(i,{autoAlpha:0},{autoAlpha:1,duration:.05},o),c.length&&ii.fromTo(c,{clipPath:"inset(0% -5% 100% -5%)",y:70},{clipPath:"inset(-12% -5% -25% -5%)",y:0,duration:.34,ease:"power3.out"},o),h.length&&ii.fromTo(h,{opacity:0,y:26},{opacity:1,y:0,duration:.24,stagger:.04,ease:"power3.out"},o+.12)),a!==null&&ii.to(l,{y:-46,opacity:0,duration:.24,stagger:.02,ease:"power2.in",overwrite:!1},a).to(i,{autoAlpha:0,duration:.05},a+.3)});let e=Zt(".retratos"),n=Ee(".retratos a");dn.set([e,n],{clearProps:"opacity,transform"}),ii.set("#bichos",{autoAlpha:1},9.8).fromTo(e,{opacity:0},{opacity:1,duration:.5},9.8),n.forEach((i,s)=>ii.fromTo(i,{opacity:0,y:ln.matches?0:36},{opacity:1,y:0,duration:.5,ease:"power2.out"},9.92+[.24,.3,0,.12][s])),ae.refresh()}var nv=-1;function cA(){pt.pos=ii?ii.time():0;let r=rm.length-1;for(;r>0&&pt.pos<(im[r][0]??0)-.15;)r--;r!==nv&&(nv=r,aA.forEach((e,n)=>n===r?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current")));let t=su.getBoundingClientRect().bottom;io.classList.toggle("fora",t<innerHeight-30),io.classList.toggle("desceu",pt.pos>.5),io.classList.toggle("retratando",pt.bicho>.3),io.classList.toggle("noite",pt.iris>.62&&t>40)}Xt.leve=ir()||(navigator.hardwareConcurrency??8)<=4||(navigator.deviceMemory??8)<=4;function hA(r){let t=0,e={corte:1.5},n=[()=>{e.corte=1.25},()=>r.menos(),()=>{e.corte=1},()=>{e.corte=.8}];return e.medir=i=>{t=i>.024?t+1:Math.max(0,t-.5),t>45&&n.length&&(t=0,n.shift()(),io.dataset.economia=4-n.length)},e}function uA(){let r=Xt.R=new Uc({canvas:Zt("#cena"),antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"});r.toneMapping=vd,r.toneMappingExposure=1.02,r.shadowMap.enabled=!0,r.shadowMap.type=gd,r.autoClear=!1;let t=new Bo(r);return Xt.env=t.fromScene(j_(),.008).texture,t.dispose(),r.domElement.addEventListener("webglcontextrestored",()=>{try{if(Date.now()-(+sessionStorage.recarga||0)<6e4)return;sessionStorage.recarga=Date.now()}catch{return}location.reload()}),r}async function fA(){if(!Ol())return;try{await Promise.race([Promise.all(["900","600","500"].map(m=>document.fonts.load(`${m} 60px "Gabarito Variable"`))),new Promise(m=>setTimeout(m,1500))])}catch{}let r=uA(),t=$x({estado:On,aoOrgao:Zh,aoArea:m=>Qs(m)}),e=Jx(),n=Qx(),i=tv(),s=hA(t),o=r.domElement;r.setScissorTest(!0),fs.trocar=t.trocar,fs.girar=t.girarCao,ev();let a=ir();addEventListener("resize",()=>{ir()!==a&&(a=ir(),ev())}),ln.matches||(Hl=new J_({lerp:.1}),Hl.on("scroll",ae.update));let l=0,c=0,h=0,f=performance.now(),d=0,u=0,p=-1,_=!1;t.preparar().then(()=>{_=!0,f=performance.now()}),r.setAnimationLoop(m=>{let g=Math.min(.05,Math.max(0,(m-f)/1e3));if(f=m,Hl?.raf(m),cA(),!_)return;++d>90&&s.medir(g);let v=o.clientWidth,y=o.clientHeight,x=Math.min(devicePixelRatio||1,s.corte);(v!==l||y!==c||x!==h)&&(l=v,c=y,h=x,r.setPixelRatio(x),r.setSize(v,y,!1)),u=Tn(u,m-be.quando<900?1:0,m-be.quando<900?6:1.3,g),be.x=Tn(be.x,(be.tx??0)*u,3.4,g),be.y=Tn(be.y,(be.ty??0)*u,3.4,g),r.setViewport(0,0,l,c),r.setScissor(0,0,l,c),r.clear(),t.desenhar(g,l,c),e(g),n(g,l,c);for(let E of i)E.desenhar(g,l,c);d===1&&(io.classList.add("pronto"),t.entrar()),d===40&&ix().then(()=>{p=99}).catch(E=>console.warn(E.message)),p>0&&d%3===0&&(p=t.construir())})}fs.irPara=rv;dx();lA();fm();setInterval(fm,5e3);fA().catch(r=>{console.warn("3D indispon\xEDvel neste navegador:",r.message),io.classList.remove("com3d"),fs.trocar=null,ii?.scrollTrigger?.kill(),Xt.R?.setAnimationLoop(null)});})();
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
