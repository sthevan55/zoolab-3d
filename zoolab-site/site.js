(()=>{var mv=Object.defineProperty;var gv=(r,e,t)=>e in r?mv(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var je=(r,e,t)=>gv(r,typeof e!="symbol"?e+"":e,t);var _v=0,Mm=1,xv=2;var I0=1,vd=2,yr=3,is=0,Ln=1,En=2,es=0,Oo=1,bm=2,Sm=3,wm=4,yd=5,Cs=100,vv=101,yv=102,Mv=103,bv=104,Md=200,bd=201,Sv=202,wv=203,qh=204,Yh=205,Tv=206,Ev=207,Av=208,Cv=209,Rv=210,Pv=211,Iv=212,Lv=213,Dv=214,$h=0,Zh=1,Jh=2,rs=3,Kh=4,jh=5,Qh=6,ef=7,L0=0,Uv=1,Nv=2,ts=0,Ov=1,Fv=2,zv=3,Bv=4,kv=5,Vv=6,Sd=7;var D0=300,ko=301,Vo=302,tf=303,nf=304,jc=306,ka=1e3,Ps=1001,rf=1002,pi=1003,Hv=1004;var $l=1005;var Si=1006,hh=1007;var ki=1008;var Tr=1009,U0=1010,N0=1011,Va=1012,wd=1013,Is=1014,wi=1015,Pr=1016,Td=1017,Ed=1018,Ho=1020,O0=35902,F0=1021,z0=1022,di=1023,B0=1024,k0=1025,Fo=1026,Go=1027,Ad=1028,Cd=1029,V0=1030,Rd=1031;var Pd=1033,Sc=33776,wc=33777,Tc=33778,Ec=33779,sf=35840,of=35841,af=35842,lf=35843,cf=36196,uf=37492,hf=37496,ff=37808,df=37809,pf=37810,mf=37811,gf=37812,_f=37813,xf=37814,vf=37815,yf=37816,Mf=37817,bf=37818,Sf=37819,wf=37820,Tf=37821,Ac=36492,Ef=36494,Af=36495,H0=36283,Cf=36284,Rf=36285,Pf=36286;var Cc=2300,If=2301,fh=2302,Tm=2400,Em=2401,Am=2402;var Gv=3200,Id=3201;var G0=0,Wv=1,jr="",Tn="srgb",Ko="srgb-linear",Qc="linear",zt="srgb";var mo=7680,W0=7681;var eu=514;var Rc=519,Xv=512,qv=513,Yv=514,X0=515,$v=516,Zv=517,Jv=518,Kv=519,Lf=35044;var Cm="300 es",br=2e3,Pc=2001,ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dh=Math.PI/180,Df=180/Math.PI;function Sr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Mn(r,e,t){return Math.max(e,Math.min(t,r))}function jv(r,e){return(r%e+e)%e}function ph(r,e,t){return(1-t)*r+t*e}function nr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Bt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ae=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],v=i[4],x=i[7],E=i[2],w=i[5],S=i[8];return s[0]=o*_+a*y+l*E,s[3]=o*p+a*v+l*w,s[6]=o*m+a*x+l*S,s[1]=c*_+u*y+d*E,s[4]=c*p+u*v+d*w,s[7]=c*m+u*x+d*S,s[2]=f*_+h*y+g*E,s[5]=f*p+h*v+g*w,s[8]=f*m+h*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,g=t*d+n*f+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mh.makeScale(e,t)),this}rotate(e){return this.premultiply(mh.makeRotation(-e)),this}translate(e,t){return this.premultiply(mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mh=new dt;function q0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ic(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Qv(){let r=Ic("canvas");return r.style.display="block",r}var Rm={};function Na(r){r in Rm||(Rm[r]=!0,console.warn(r))}function ey(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function ty(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function ny(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ct={enabled:!0,workingColorSpace:Ko,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===zt&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===zt&&(r.r=zo(r.r),r.g=zo(r.g),r.b=zo(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jr?Qc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function wr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function zo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Pm=[.64,.33,.3,.6,.15,.06],Im=[.2126,.7152,.0722],Lm=[.3127,.329],Dm=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Um=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ct.define({[Ko]:{primaries:Pm,whitePoint:Lm,transfer:Qc,toXYZ:Dm,fromXYZ:Um,luminanceCoefficients:Im,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:Pm,whitePoint:Lm,transfer:zt,toXYZ:Dm,fromXYZ:Um,luminanceCoefficients:Im,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}});var go,Uf=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{go===void 0&&(go=Ic("canvas")),go.width=e.width,go.height=e.height;let n=go.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=go}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ic("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=wr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wr(t[n]/255)*255):t[n]=wr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iy=0,Lc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(gh(i[o].image)):s.push(gh(i[o]))}else s=gh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function gh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Uf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ry=0,jn=class r extends ss{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Ps,i=Ps,s=Si,o=ki,a=di,l=Tr,c=r.DEFAULT_ANISOTROPY,u=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=Sr(),this.name="",this.source=new Lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==D0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ka:e.x=e.x-Math.floor(e.x);break;case Ps:e.x=e.x<0?0:1;break;case rf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ka:e.y=e.y-Math.floor(e.y);break;case Ps:e.y=e.y<0?0:1;break;case rf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=D0;jn.DEFAULT_ANISOTROPY=1;var en=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(h+1)/2,E=(m+1)/2,w=(u+f)/4,S=(d+_)/4,C=(g+p)/4;return v>x&&v>E?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=S/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=C/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=S/s,i=C/s),this.set(n,i,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nf=class extends ss{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new jn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Lc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Nf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dc=class extends jn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Of=class extends jn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pi,this.minFilter=pi,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=s[o+0],h=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==f||c!==h||u!==g){let p=1-a,m=l*f+c*h+u*g+d*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let E=Math.sqrt(v),w=Math.atan2(E,m*y);p=Math.sin(p*w)/E,a=Math.sin(a*w)/E}let x=a*y;if(l=l*p+f*x,c=c*p+h*x,u=u*p+g*x,d=d*p+_*x,p===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],f=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*d+l*h-c*f,e[t+1]=l*g+u*f+c*d-a*h,e[t+2]=c*g+u*h+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),f=l(n/2),h=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"YZX":this._x=f*u*d+c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d-f*h*g;break;case"XZY":this._x=f*u*d-c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*i+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new U,Nm=new ei,mi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(s,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zl.copy(n.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),Jl.subVectors(this.max,Ea),_o.subVectors(e.a,Ea),xo.subVectors(e.b,Ea),vo.subVectors(e.c,Ea),qr.subVectors(xo,_o),Yr.subVectors(vo,xo),Ms.subVectors(_o,vo);let t=[0,-qr.z,qr.y,0,-Yr.z,Yr.y,0,-Ms.z,Ms.y,qr.z,0,-qr.x,Yr.z,0,-Yr.x,Ms.z,0,-Ms.x,-qr.y,qr.x,0,-Yr.y,Yr.x,0,-Ms.y,Ms.x,0];return!xh(t,_o,xo,vo,Jl)||(t=[1,0,0,0,1,0,0,0,1],!xh(t,_o,xo,vo,Jl))?!1:(Kl.crossVectors(qr,Yr),t=[Kl.x,Kl.y,Kl.z],xh(t,_o,xo,vo,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mr=[new U,new U,new U,new U,new U,new U,new U,new U],Fi=new U,Zl=new mi,_o=new U,xo=new U,vo=new U,qr=new U,Yr=new U,Ms=new U,Ea=new U,Jl=new U,Kl=new U,bs=new U;function xh(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){bs.fromArray(r,s);let a=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var sy=new mi,Aa=new U,vh=new U,ti=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sy.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);let t=Aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Aa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(vh)),this.expandByPoint(Aa.copy(e.center).sub(vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gr=new U,yh=new U,jl=new U,$r=new U,Mh=new U,Ql=new U,bh=new U,Uc=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){yh.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(yh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(jl),a=$r.dot(this.direction),l=-$r.dot(jl),c=$r.lengthSq(),u=Math.abs(1-o*o),d,f,h,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){let _=1/u;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(yh).addScaledVector(jl,f),h}intersectSphere(e,t){gr.subVectors(e.center,this.origin);let n=gr.dot(this.direction),i=gr.dot(gr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,n,i,s){Mh.subVectors(t,e),Ql.subVectors(n,e),bh.crossVectors(Mh,Ql);let o=this.direction.dot(bh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$r.subVectors(this.origin,e);let l=a*this.direction.dot(Ql.crossVectors($r,Ql));if(l<0)return null;let c=a*this.direction.dot(Mh.cross($r));if(c<0||l+c>o)return null;let u=-a*$r.dot(bh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class r{constructor(e,t,n,i,s,o,a,l,c,u,d,f,h,g,_,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,d,f,h,g,_,p)}set(e,t,n,i,s,o,a,l,c,u,d,f,h,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=f,m[3]=h,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/yo.setFromMatrixColumn(e,0).length(),s=1/yo.setFromMatrixColumn(e,1).length(),o=1/yo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,h=o*d,g=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,g=c*u,_=c*d;t[0]=f+_*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,g=c*u,_=c*d;t[0]=f-_*a,t[4]=-o*d,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,g=a*u,_=a*d;t[0]=l*u,t[4]=g*c-h,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*d,t[8]=g*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+g,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*l,h=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=o*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(oy,e,ay)}lookAt(e,t,n){let i=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Zr.crossVectors(n,hi),Zr.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Zr.crossVectors(n,hi)),Zr.normalize(),ec.crossVectors(hi,Zr),i[0]=Zr.x,i[4]=ec.x,i[8]=hi.x,i[1]=Zr.y,i[5]=ec.y,i[9]=hi.y,i[2]=Zr.z,i[6]=ec.z,i[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],v=n[7],x=n[11],E=n[15],w=i[0],S=i[4],C=i[8],b=i[12],M=i[1],I=i[5],N=i[9],z=i[13],G=i[2],j=i[6],H=i[10],ee=i[14],$=i[3],ue=i[7],L=i[11],me=i[15];return s[0]=o*w+a*M+l*G+c*$,s[4]=o*S+a*I+l*j+c*ue,s[8]=o*C+a*N+l*H+c*L,s[12]=o*b+a*z+l*ee+c*me,s[1]=u*w+d*M+f*G+h*$,s[5]=u*S+d*I+f*j+h*ue,s[9]=u*C+d*N+f*H+h*L,s[13]=u*b+d*z+f*ee+h*me,s[2]=g*w+_*M+p*G+m*$,s[6]=g*S+_*I+p*j+m*ue,s[10]=g*C+_*N+p*H+m*L,s[14]=g*b+_*z+p*ee+m*me,s[3]=y*w+v*M+x*G+E*$,s[7]=y*S+v*I+x*j+E*ue,s[11]=y*C+v*N+x*H+E*L,s[15]=y*b+v*z+x*ee+E*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+s*l*d-i*c*d-s*a*f+n*c*f+i*a*h-n*l*h)+_*(+t*l*h-t*c*f+s*o*f-i*o*h+i*c*u-s*l*u)+p*(+t*c*d-t*a*h-s*o*d+n*o*h+s*a*u-n*c*u)+m*(-i*a*u-t*l*d+t*a*f+i*o*d-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=d*p*c-_*f*c+_*l*h-a*p*h-d*l*m+a*f*m,v=g*f*c-u*p*c-g*l*h+o*p*h+u*l*m-o*f*m,x=u*_*c-g*d*c+g*a*h-o*_*h-u*a*m+o*d*m,E=g*d*l-u*_*l-g*a*f+o*_*f+u*a*p-o*d*p,w=t*y+n*v+i*x+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return e[0]=y*S,e[1]=(_*f*s-d*p*s-_*i*h+n*p*h+d*i*m-n*f*m)*S,e[2]=(a*p*s-_*l*s+_*i*c-n*p*c-a*i*m+n*l*m)*S,e[3]=(d*l*s-a*f*s-d*i*c+n*f*c+a*i*h-n*l*h)*S,e[4]=v*S,e[5]=(u*p*s-g*f*s+g*i*h-t*p*h-u*i*m+t*f*m)*S,e[6]=(g*l*s-o*p*s-g*i*c+t*p*c+o*i*m-t*l*m)*S,e[7]=(o*f*s-u*l*s+u*i*c-t*f*c-o*i*h+t*l*h)*S,e[8]=x*S,e[9]=(g*d*s-u*_*s-g*n*h+t*_*h+u*n*m-t*d*m)*S,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*m+t*a*m)*S,e[11]=(u*a*s-o*d*s-u*n*c+t*d*c+o*n*h-t*a*h)*S,e[12]=E*S,e[13]=(u*_*i-g*d*i+g*n*f-t*_*f-u*n*p+t*d*p)*S,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*p-t*a*p)*S,e[15]=(o*d*i-u*a*i+u*n*l-t*d*l-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,g=s*d,_=o*u,p=o*d,m=a*d,y=l*c,v=l*u,x=l*d,E=n.x,w=n.y,S=n.z;return i[0]=(1-(_+m))*E,i[1]=(h+x)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(h-x)*w,i[5]=(1-(f+m))*w,i[6]=(p+y)*w,i[7]=0,i[8]=(g+v)*S,i[9]=(p-y)*S,i[10]=(1-(f+_))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=yo.set(i[0],i[1],i[2]).length(),o=yo.set(i[4],i[5],i[6]).length(),a=yo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],zi.copy(this);let c=1/s,u=1/o,d=1/a;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=d,zi.elements[9]*=d,zi.elements[10]*=d,t.setFromRotationMatrix(zi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=br){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),h,g;if(a===br)h=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Pc)h=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=br){let l=this.elements,c=1/(t-e),u=1/(n-i),d=1/(o-s),f=(t+e)*c,h=(n+i)*u,g,_;if(a===br)g=(o+s)*d,_=-2*d;else if(a===Pc)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yo=new U,zi=new Pt,oy=new U(0,0,0),ay=new U(1,1,1),Zr=new U,ec=new U,hi=new U,Om=new Pt,Fm=new ei,ir=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(Mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Om.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Om,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fm.setFromEuler(this),this.setFromQuaternion(Fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ir.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ly=0,zm=new U,Mo=new ei,_r=new Pt,tc=new U,Ca=new U,cy=new U,uy=new ei,Bm=new U(1,0,0),km=new U(0,1,0),Vm=new U(0,0,1),Hm={type:"added"},hy={type:"removed"},bo={type:"childadded",child:null},Sh={type:"childremoved",child:null},tn=class r extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new ir,n=new ei,i=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pt},normalMatrix:{value:new dt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.premultiply(Mo),this}rotateX(e){return this.rotateOnAxis(Bm,e)}rotateY(e){return this.rotateOnAxis(km,e)}rotateZ(e){return this.rotateOnAxis(Vm,e)}translateOnAxis(e,t){return zm.copy(e).applyQuaternion(this.quaternion),this.position.add(zm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bm,e)}translateY(e){return this.translateOnAxis(km,e)}translateZ(e){return this.translateOnAxis(Vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tc.copy(e):tc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(Ca,tc,this.up):_r.lookAt(tc,Ca,this.up),this.quaternion.setFromRotationMatrix(_r),i&&(_r.extractRotation(i.matrixWorld),Mo.setFromRotationMatrix(_r),this.quaternion.premultiply(Mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hm),bo.child=e,this.dispatchEvent(bo),bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hy),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hm),bo.child=e,this.dispatchEvent(bo),bo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,e,cy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,uy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};tn.DEFAULT_UP=new U(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bi=new U,xr=new U,wh=new U,vr=new U,So=new U,wo=new U,Gm=new U,Th=new U,Eh=new U,Ah=new U,Ch=new en,Rh=new en,Ph=new en,Qr=class r{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bi.subVectors(e,t),i.cross(Bi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Bi.subVectors(i,t),xr.subVectors(n,t),wh.subVectors(e,t);let o=Bi.dot(Bi),a=Bi.dot(xr),l=Bi.dot(wh),c=xr.dot(xr),u=xr.dot(wh),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vr)===null?!1:vr.x>=0&&vr.y>=0&&vr.x+vr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,vr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vr.x),l.addScaledVector(o,vr.y),l.addScaledVector(a,vr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Ch.setScalar(0),Rh.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,n),Ph.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ch,s.x),o.addScaledVector(Rh,s.y),o.addScaledVector(Ph,s.z),o}static isFrontFacing(e,t,n,i){return Bi.subVectors(n,t),xr.subVectors(e,t),Bi.cross(xr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Bi.cross(xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;So.subVectors(i,n),wo.subVectors(s,n),Th.subVectors(e,n);let l=So.dot(Th),c=wo.dot(Th);if(l<=0&&c<=0)return t.copy(n);Eh.subVectors(e,i);let u=So.dot(Eh),d=wo.dot(Eh);if(u>=0&&d<=u)return t.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(So,o);Ah.subVectors(e,s);let h=So.dot(Ah),g=wo.dot(Ah);if(g>=0&&h<=g)return t.copy(s);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(wo,a);let p=u*g-h*d;if(p<=0&&d-u>=0&&h-g>=0)return Gm.subVectors(s,i),a=(d-u)/(d-u+(h-g)),t.copy(i).addScaledVector(Gm,a);let m=1/(p+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(So,o).addScaledVector(wo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jr={h:0,s:0,l:0},nc={h:0,s:0,l:0};function Ih(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ct.workingColorSpace){if(e=jv(e,1),t=Mn(t,0,1),n=Mn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ih(o,s,e+1/3),this.g=Ih(o,s,e),this.b=Ih(o,s,e-1/3)}return Ct.toWorkingColorSpace(this,i),this}setStyle(e,t=Tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=Y0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=zo(e.r),this.g=zo(e.g),this.b=zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return Ct.fromWorkingColorSpace(In.copy(this),e),Math.round(Mn(In.r*255,0,255))*65536+Math.round(Mn(In.g*255,0,255))*256+Math.round(Mn(In.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(In.copy(this),t);let n=In.r,i=In.g,s=In.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Tn){Ct.fromWorkingColorSpace(In.copy(this),e);let t=In.r,n=In.g,i=In.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Jr),this.setHSL(Jr.h+e,Jr.s+t,Jr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jr),e.getHSL(nc);let n=ph(Jr.h,nc.h,t),i=ph(Jr.s,nc.s,t),s=ph(Jr.l,nc.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new He;He.NAMES=Y0;var fy=0,Er=class extends ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=Sr(),this.name="",this.blending=Oo,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qh,this.blendDst=Yh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oo&&(n.blending=this.blending),this.side!==is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qh&&(n.blendSrc=this.blendSrc),this.blendDst!==Yh&&(n.blendDst=this.blendDst),this.blendEquation!==Cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ni=class extends Er{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=L0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var hn=new U,ic=new ae,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXY(t,ic.x,ic.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=nr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=nr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=nr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=nr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=nr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lf&&(e.usage=this.usage),e}};var Nc=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oc=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dy=0,bi=new Pt,Lh=new tn,To=new U,fi=new mi,Ra=new mi,yn=new U,Vt=class r extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(q0(e)?Oc:Nc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new dt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ra.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(fi.min,Ra.min),fi.expandByPoint(yn),yn.addVectors(fi.max,Ra.max),fi.expandByPoint(yn)):(fi.expandByPoint(Ra.min),fi.expandByPoint(Ra.max))}fi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yn.fromBufferAttribute(a,c),l&&(To.fromBufferAttribute(e,c),yn.add(To)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let c=new U,u=new U,d=new U,f=new ae,h=new ae,g=new ae,_=new U,p=new U;function m(C,b,M){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),u.sub(c),d.sub(c),h.sub(f),g.sub(f);let I=1/(h.x*g.y-g.x*h.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(I),p.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(I),a[C].add(_),a[b].add(_),a[M].add(_),l[C].add(p),l[b].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,b=y.length;C<b;++C){let M=y[C],I=M.start,N=M.count;for(let z=I,G=I+N;z<G;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new U,x=new U,E=new U,w=new U;function S(C){E.fromBufferAttribute(i,C),w.copy(E);let b=a[C];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(w,b);let I=x.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,b=y.length;C<b;++C){let M=y[C],I=M.start,N=M.count;for(let z=I,G=I+N;z<G;z+=3)S(e.getX(z+0)),S(e.getX(z+1)),S(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[h++]}return new Nt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wm=new Pt,Ss=new Uc,rc=new ti,Xm=new U,sc=new U,oc=new U,ac=new U,Dh=new U,lc=new U,qm=new U,cc=new U,ut=class extends tn{constructor(e=new Vt,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){lc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Dh.fromBufferAttribute(d,e),o?lc.addScaledVector(Dh,u):lc.addScaledVector(Dh.sub(t),u))}t.add(lc)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),Ss.copy(e.ray).recast(e.near),!(rc.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(rc,Xm)===null||Ss.origin.distanceToSquared(Xm)>(e.far-e.near)**2))&&(Wm.copy(s).invert(),Ss.copy(e.ray).applyMatrix4(Wm),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,h.start),v=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let x=y,E=v;x<E;x+=3){let w=a.getX(x),S=a.getX(x+1),C=a.getX(x+2);i=uc(this,m,e,n,c,u,d,w,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let p=g,m=_;p<m;p+=3){let y=a.getX(p),v=a.getX(p+1),x=a.getX(p+2);i=uc(this,o,e,n,c,u,d,y,v,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,h.start),v=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let x=y,E=v;x<E;x+=3){let w=x,S=x+1,C=x+2;i=uc(this,m,e,n,c,u,d,w,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let p=g,m=_;p<m;p+=3){let y=p,v=p+1,x=p+2;i=uc(this,o,e,n,c,u,d,y,v,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function py(r,e,t,n,i,s,o,a){let l;if(e.side===Ln?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===is,a),l===null)return null;cc.copy(a),cc.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(cc);return c<t.near||c>t.far?null:{distance:c,point:cc.clone(),object:r}}function uc(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,sc),r.getVertexPosition(l,oc),r.getVertexPosition(c,ac);let u=py(r,e,t,n,sc,oc,ac,qm);if(u){let d=new U;Qr.getBarycoord(qm,sc,oc,ac,d),i&&(u.uv=Qr.getInterpolatedAttribute(i,a,l,c,d,new ae)),s&&(u.uv1=Qr.getInterpolatedAttribute(s,a,l,c,d,new ae)),o&&(u.normal=Qr.getInterpolatedAttribute(o,a,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Qr.getNormal(sc,oc,ac,f.normal),u.face=f,u.barycoord=d}return u}var Ls=class r extends Vt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function g(_,p,m,y,v,x,E,w,S,C,b){let M=x/S,I=E/C,N=x/2,z=E/2,G=w/2,j=S+1,H=C+1,ee=0,$=0,ue=new U;for(let L=0;L<H;L++){let me=L*I-z;for(let ke=0;ke<j;ke++){let rt=ke*M-N;ue[_]=rt*y,ue[p]=me*v,ue[m]=G,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[p]=0,ue[m]=w>0?1:-1,u.push(ue.x,ue.y,ue.z),d.push(ke/S),d.push(1-L/C),ee+=1}}for(let L=0;L<C;L++)for(let me=0;me<S;me++){let ke=f+me+j*L,rt=f+me+j*(L+1),te=f+(me+1)+j*(L+1),fe=f+(me+1)+j*L;l.push(ke,rt,fe),l.push(rt,te,fe),$+=6}a.addGroup(h,$,b),h+=$,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wo(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function kn(r){let e={};for(let t=0;t<r.length;t++){let n=Wo(r[t]);for(let i in n)e[i]=n[i]}return e}function my(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function $0(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var gy={clone:Wo,merge:kn},_y=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Er{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_y,this.fragmentShader=xy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wo(e.uniforms),this.uniformsGroups=my(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fc=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=br}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kr=new U,Ym=new ae,$m=new ae,an=class extends Fc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Df*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Df*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z),Kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kr.x,Kr.y).multiplyScalar(-e/Kr.z)}getViewSize(e,t){return this.getViewBounds(e,Ym,$m),t.subVectors($m,Ym)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dh*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eo=-90,Ao=1,Ff=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(Eo,Ao,e,t);i.layers=this.layers,this.add(i);let s=new an(Eo,Ao,e,t);s.layers=this.layers,this.add(s);let o=new an(Eo,Ao,e,t);o.layers=this.layers,this.add(o);let a=new an(Eo,Ao,e,t);a.layers=this.layers,this.add(a);let l=new an(Eo,Ao,e,t);l.layers=this.layers,this.add(l);let c=new an(Eo,Ao,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===br)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},zc=class extends jn{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ko,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zf=class extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new zc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ls(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:Wo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:es});s.uniforms.tEquirect.value=t;let o=new ut(i,s),a=t.minFilter;return t.minFilter===ki&&(t.minFilter=Si),new Ff(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Uh=new U,vy=new U,yy=new dt,Mr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Uh.subVectors(n,t).cross(vy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Uh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yy.getNormalMatrix(e),i=this.coplanarPoint(Uh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new ti,hc=new U,Ga=class{constructor(e=new Mr,t=new Mr,n=new Mr,i=new Mr,s=new Mr,o=new Mr){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=br){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],d=i[6],f=i[7],h=i[8],g=i[9],_=i[10],p=i[11],m=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,p-h,x-m).normalize(),n[1].setComponents(l+s,f+c,p+h,x+m).normalize(),n[2].setComponents(l+o,f+u,p+g,x+y).normalize(),n[3].setComponents(l-o,f-u,p-g,x-y).normalize(),n[4].setComponents(l-a,f-d,p-_,x-v).normalize(),t===br)n[5].setComponents(l+a,f+d,p+_,x+v).normalize();else if(t===Pc)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(hc.x=i.normal.x>0?e.max.x:e.min.x,hc.y=i.normal.y>0?e.max.y:e.min.y,hc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Z0(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function My(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],_=d[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let _=d[h];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Zt=class r extends Vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,f=t/l,h=[],g=[],_=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let v=0;v<c;v++){let x=v*d-s;g.push(x,-y,0),_.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let v=y+c*m,x=y+c*(m+1),E=y+1+c*(m+1),w=y+1+c*m;h.push(v,x,w),h.push(x,E,w)}this.setIndex(h),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},by=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sy=`#ifdef USE_ALPHAHASH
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
#endif`,wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ay=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cy=`#ifdef USE_AOMAP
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
#endif`,Ry=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Py=`#ifdef USE_BATCHING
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
#endif`,Iy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ny=`#ifdef USE_IRIDESCENCE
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
#endif`,Oy=`#ifdef USE_BUMPMAP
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
#endif`,Fy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xy=`#define PI 3.141592653589793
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
} // validated`,qy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yy=`vec3 transformedNormal = objectNormal;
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
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ky=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
	
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c1=`#ifdef USE_GRADIENTMAP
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
}`,u1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d1=`uniform bool receiveShadow;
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
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,y1=`struct PhysicalMaterial {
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
}`,M1=`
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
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
#endif`,z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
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
#endif`,X1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eM=`#ifdef DITHERING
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
#endif`,nM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oM=`float getShadowMask() {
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
}`,aM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,cM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uM=`#ifdef USE_SKINNING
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
#endif`,hM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#ifdef USE_TRANSMISSION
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,MM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bM=`uniform sampler2D t2D;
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`#include <common>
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
}`,CM=`#if DEPTH_PACKING == 3200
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
}`,RM=`#define DISTANCE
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
}`,PM=`#define DISTANCE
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
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`uniform float scale;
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
}`,UM=`uniform vec3 diffuse;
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
}`,NM=`#include <common>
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
}`,OM=`uniform vec3 diffuse;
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
}`,FM=`#define LAMBERT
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
}`,zM=`#define LAMBERT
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
}`,BM=`#define MATCAP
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
}`,kM=`#define MATCAP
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
}`,VM=`#define NORMAL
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
}`,HM=`#define NORMAL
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
}`,GM=`#define PHONG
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
}`,WM=`#define PHONG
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
}`,XM=`#define STANDARD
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
}`,qM=`#define STANDARD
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
}`,YM=`#define TOON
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
}`,$M=`#define TOON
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
}`,ZM=`uniform float size;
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
}`,JM=`uniform vec3 diffuse;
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
}`,KM=`#include <common>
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
}`,jM=`uniform vec3 color;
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
}`,QM=`uniform float rotation;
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
}`,eb=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:by,alphahash_pars_fragment:Sy,alphamap_fragment:wy,alphamap_pars_fragment:Ty,alphatest_fragment:Ey,alphatest_pars_fragment:Ay,aomap_fragment:Cy,aomap_pars_fragment:Ry,batching_pars_vertex:Py,batching_vertex:Iy,begin_vertex:Ly,beginnormal_vertex:Dy,bsdfs:Uy,iridescence_fragment:Ny,bumpmap_pars_fragment:Oy,clipping_planes_fragment:Fy,clipping_planes_pars_fragment:zy,clipping_planes_pars_vertex:By,clipping_planes_vertex:ky,color_fragment:Vy,color_pars_fragment:Hy,color_pars_vertex:Gy,color_vertex:Wy,common:Xy,cube_uv_reflection_fragment:qy,defaultnormal_vertex:Yy,displacementmap_pars_vertex:$y,displacementmap_vertex:Zy,emissivemap_fragment:Jy,emissivemap_pars_fragment:Ky,colorspace_fragment:jy,colorspace_pars_fragment:Qy,envmap_fragment:e1,envmap_common_pars_fragment:t1,envmap_pars_fragment:n1,envmap_pars_vertex:i1,envmap_physical_pars_fragment:p1,envmap_vertex:r1,fog_vertex:s1,fog_pars_vertex:o1,fog_fragment:a1,fog_pars_fragment:l1,gradientmap_pars_fragment:c1,lightmap_pars_fragment:u1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:f1,lights_pars_begin:d1,lights_toon_fragment:m1,lights_toon_pars_fragment:g1,lights_phong_fragment:_1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:y1,lights_fragment_begin:M1,lights_fragment_maps:b1,lights_fragment_end:S1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:E1,logdepthbuf_vertex:A1,map_fragment:C1,map_pars_fragment:R1,map_particle_fragment:P1,map_particle_pars_fragment:I1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:D1,morphinstance_vertex:U1,morphcolor_vertex:N1,morphnormal_vertex:O1,morphtarget_pars_vertex:F1,morphtarget_vertex:z1,normal_fragment_begin:B1,normal_fragment_maps:k1,normal_pars_fragment:V1,normal_pars_vertex:H1,normal_vertex:G1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:$1,opaque_fragment:Z1,packing:J1,premultiplied_alpha_fragment:K1,project_vertex:j1,dithering_fragment:Q1,dithering_pars_fragment:eM,roughnessmap_fragment:tM,roughnessmap_pars_fragment:nM,shadowmap_pars_fragment:iM,shadowmap_pars_vertex:rM,shadowmap_vertex:sM,shadowmask_pars_fragment:oM,skinbase_vertex:aM,skinning_pars_vertex:lM,skinning_vertex:cM,skinnormal_vertex:uM,specularmap_fragment:hM,specularmap_pars_fragment:fM,tonemapping_fragment:dM,tonemapping_pars_fragment:pM,transmission_fragment:mM,transmission_pars_fragment:gM,uv_pars_fragment:_M,uv_pars_vertex:xM,uv_vertex:vM,worldpos_vertex:yM,background_vert:MM,background_frag:bM,backgroundCube_vert:SM,backgroundCube_frag:wM,cube_vert:TM,cube_frag:EM,depth_vert:AM,depth_frag:CM,distanceRGBA_vert:RM,distanceRGBA_frag:PM,equirect_vert:IM,equirect_frag:LM,linedashed_vert:DM,linedashed_frag:UM,meshbasic_vert:NM,meshbasic_frag:OM,meshlambert_vert:FM,meshlambert_frag:zM,meshmatcap_vert:BM,meshmatcap_frag:kM,meshnormal_vert:VM,meshnormal_frag:HM,meshphong_vert:GM,meshphong_frag:WM,meshphysical_vert:XM,meshphysical_frag:qM,meshtoon_vert:YM,meshtoon_frag:$M,points_vert:ZM,points_frag:JM,shadow_vert:KM,shadow_frag:jM,sprite_vert:QM,sprite_frag:eb},Oe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},tr={basic:{uniforms:kn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:kn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:kn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:kn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:kn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new He(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:kn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:kn([Oe.points,Oe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:kn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:kn([Oe.common,Oe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:kn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:kn([Oe.sprite,Oe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:kn([Oe.common,Oe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:kn([Oe.lights,Oe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};tr.physical={uniforms:kn([tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var fc={r:0,b:0,g:0},Ts=new ir,tb=new Pt;function nb(r,e,t,n,i,s,o){let a=new He(0),l=s===!0?0:1,c,u,d=null,f=0,h=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1,x=g(y);x===null?m(a,l):x&&x.isColor&&(m(x,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(y,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===jc)?(u===void 0&&(u=new ut(new Ls(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Wo(tr.backgroundCube.uniforms),vertexShader:tr.backgroundCube.vertexShader,fragmentShader:tr.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ts.copy(v.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tb.makeRotationFromEuler(Ts)),u.material.toneMapped=Ct.getTransfer(x.colorSpace)!==zt,(d!==x||f!==x.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,d=x,f=x.version,h=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ut(new Zt(2,2),new mn({name:"BackgroundMaterial",uniforms:Wo(tr.background.uniforms),vertexShader:tr.background.vertexShader,fragmentShader:tr.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(x.colorSpace)!==zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,h=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(fc,$0(r)),n.buffers.color.setClear(fc.r,fc.g,fc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p}}function ib(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(M,I,N,z,G){let j=!1,H=d(z,N,I);s!==H&&(s=H,c(s.object)),j=h(M,z,N,G),j&&g(M,z,N,G),G!==null&&e.update(G,r.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,x(M,I,N,z),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function u(M){return r.deleteVertexArray(M)}function d(M,I,N){let z=N.wireframe===!0,G=n[M.id];G===void 0&&(G={},n[M.id]=G);let j=G[I.id];j===void 0&&(j={},G[I.id]=j);let H=j[z];return H===void 0&&(H=f(l()),j[z]=H),H}function f(M){let I=[],N=[],z=[];for(let G=0;G<t;G++)I[G]=0,N[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function h(M,I,N,z){let G=s.attributes,j=I.attributes,H=0,ee=N.getAttributes();for(let $ in ee)if(ee[$].location>=0){let L=G[$],me=j[$];if(me===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),L===void 0||L.attribute!==me||me&&L.data!==me.data)return!0;H++}return s.attributesNum!==H||s.index!==z}function g(M,I,N,z){let G={},j=I.attributes,H=0,ee=N.getAttributes();for(let $ in ee)if(ee[$].location>=0){let L=j[$];L===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(L=M.instanceColor));let me={};me.attribute=L,L&&L.data&&(me.data=L.data),G[$]=me,H++}s.attributes=G,s.attributesNum=H,s.index=z}function _(){let M=s.newAttributes;for(let I=0,N=M.length;I<N;I++)M[I]=0}function p(M){m(M,0)}function m(M,I){let N=s.newAttributes,z=s.enabledAttributes,G=s.attributeDivisors;N[M]=1,z[M]===0&&(r.enableVertexAttribArray(M),z[M]=1),G[M]!==I&&(r.vertexAttribDivisor(M,I),G[M]=I)}function y(){let M=s.newAttributes,I=s.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==M[N]&&(r.disableVertexAttribArray(N),I[N]=0)}function v(M,I,N,z,G,j,H){H===!0?r.vertexAttribIPointer(M,I,N,G,j):r.vertexAttribPointer(M,I,N,z,G,j)}function x(M,I,N,z){_();let G=z.attributes,j=N.getAttributes(),H=I.defaultAttributeValues;for(let ee in j){let $=j[ee];if($.location>=0){let ue=G[ee];if(ue===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ue!==void 0){let L=ue.normalized,me=ue.itemSize,ke=e.get(ue);if(ke===void 0)continue;let rt=ke.buffer,te=ke.type,fe=ke.bytesPerElement,ve=te===r.INT||te===r.UNSIGNED_INT||ue.gpuType===wd;if(ue.isInterleavedBufferAttribute){let he=ue.data,Ie=he.stride,Le=ue.offset;if(he.isInstancedInterleavedBuffer){for(let J=0;J<$.locationSize;J++)m($.location+J,he.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let J=0;J<$.locationSize;J++)p($.location+J);r.bindBuffer(r.ARRAY_BUFFER,rt);for(let J=0;J<$.locationSize;J++)v($.location+J,me/$.locationSize,te,L,Ie*fe,(Le+me/$.locationSize*J)*fe,ve)}else{if(ue.isInstancedBufferAttribute){for(let he=0;he<$.locationSize;he++)m($.location+he,ue.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let he=0;he<$.locationSize;he++)p($.location+he);r.bindBuffer(r.ARRAY_BUFFER,rt);for(let he=0;he<$.locationSize;he++)v($.location+he,me/$.locationSize,te,L,me*fe,me/$.locationSize*he*fe,ve)}}else if(H!==void 0){let L=H[ee];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv($.location,L);break;case 3:r.vertexAttrib3fv($.location,L);break;case 4:r.vertexAttrib4fv($.location,L);break;default:r.vertexAttrib1fv($.location,L)}}}}y()}function E(){C();for(let M in n){let I=n[M];for(let N in I){let z=I[N];for(let G in z)u(z[G].object),delete z[G];delete I[N]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let N in I){let z=I[N];for(let G in z)u(z[G].object),delete z[G];delete I[N]}delete n[M.id]}function S(M){for(let I in n){let N=n[I];if(N[M.id]===void 0)continue;let z=N[M.id];for(let G in z)u(z[G].object),delete z[G];delete N[M.id]}}function C(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function rb(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(r.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];t.update(h,n,1)}function l(c,u,d,f){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sb(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==di&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let C=S===Pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Tr&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==wi&&!C)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function ob(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Mr,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=r.get(d);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{let y=s?0:n,v=y*4,x=m.clippingState||null;l.value=x,x=u(g,f,v,h);for(let E=0;E!==v;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=h+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=h;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function ab(r){let e=new WeakMap;function t(o,a){return a===tf?o.mapping=ko:a===nf&&(o.mapping=Vo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===tf||a===nf)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new zf(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Xo=class extends Fc{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uo=4,Zm=[.125,.215,.35,.446,.526,.582],Rs=20,Nh=new Xo,Jm=new He,Oh=null,Fh=0,zh=0,Bh=!1,As=(1+Math.sqrt(5))/2,Co=1/As,Km=[new U(-As,Co,0),new U(As,Co,0),new U(-Co,0,As),new U(Co,0,As),new U(0,As,-Co),new U(0,As,Co),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],qo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Oh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oh,Fh,zh),this._renderer.xr.enabled=Bh,e.scissorTest=!1,dc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ko||e.mapping===Vo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:Pr,format:di,colorSpace:Ko,depthBuffer:!1},i=jm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lb(s)),this._blurMaterial=cb(s,e,t)}return i}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Nh)}_sceneToCubeUV(e,t,n,i){let a=new an(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Jm),u.toneMapping=ts,u.autoClear=!1;let h=new ni({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),g=new ut(new Ls,h),_=!1,p=e.background;p?p.isColor&&(h.color.copy(p),e.background=null,_=!0):(h.color.copy(Jm),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;dc(i,y*v,m>2?v:0,v,v),u.setRenderTarget(i),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ko||e.mapping===Vo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;dc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Nh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Km[(i-s-1)%Km.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ut(this._lodPlanes[i],c),f=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Rs-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):Rs;p>Rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rs}`);let m=[],y=0;for(let S=0;S<Rs;++S){let C=S/_,b=Math.exp(-C*C/2);m.push(b),S===0?y+=b:S<p&&(y+=2*b)}for(let S=0;S<m.length;S++)m[S]=m[S]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[i],E=3*x*(i>v-Uo?i-v+Uo:0),w=4*(this._cubeSize-x);dc(t,E,w,3*x,2*x),l.setRenderTarget(t),l.render(d,Nh)}};function lb(r){let e=[],t=[],n=[],i=r,s=r-Uo+1+Zm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-Uo?l=Zm[o-r+Uo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*h),v=new Float32Array(p*g*h),x=new Float32Array(m*g*h);for(let w=0;w<h;w++){let S=w%3*2/3-1,C=w>2?0:-1,b=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];y.set(b,_*g*w),v.set(f,p*g*w);let M=[w,w,w,w,w,w];x.set(M,m*g*w)}let E=new Vt;E.setAttribute("position",new Nt(y,_)),E.setAttribute("uv",new Nt(v,p)),E.setAttribute("faceIndex",new Nt(x,m)),e.push(E),i>Uo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jm(r,e,t){let n=new Qn(r,e,t);return n.texture.mapping=jc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function cb(r,e,t){let n=new Float32Array(Rs),i=new U(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function Qm(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function e0(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function Ld(){return`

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
	`}function ub(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===tf||l===nf,u=l===ko||l===Vo;if(c||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new qo(r)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&i(h)?(t===null&&(t=new qo(r)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hb(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Na("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function fb(r,e,t,n){let i={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}f.removeEventListener("dispose",o),delete i[f.id];let h=s.get(f);h&&(e.remove(h),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)e.update(f[g],r.ARRAY_BUFFER);let h=d.morphAttributes;for(let g in h){let _=h[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],r.ARRAY_BUFFER)}}function c(d){let f=[],h=d.index,g=d.attributes.position,_=0;if(h!==null){let y=h.array;_=h.version;for(let v=0,x=y.length;v<x;v+=3){let E=y[v+0],w=y[v+1],S=y[v+2];f.push(E,w,w,S,S,E)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let E=v+0,w=v+1,S=v+2;f.push(E,w,w,S,S,E)}}else return;let p=new(q0(f)?Oc:Nc)(f,1);p.version=_;let m=s.get(d);m&&e.remove(m),s.set(d,p)}function u(d){let f=s.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function db(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){r.drawElements(n,h,s,f*o),t.update(h,n,1)}function c(f,h,g){g!==0&&(r.drawElementsInstanced(n,h,s,f*o,g),t.update(h,n,g))}function u(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=h[m];t.update(p,n,1)}function d(f,h,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,h[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,h,0,s,f,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=h[y]*_[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function pb(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mb(r,e,t){let n=new WeakMap,i=new en;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let b=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;h===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*E*4*d),S=new Dc(w,x,E,d);S.type=wi,S.needsUpdate=!0;let C=v*4;for(let M=0;M<d;M++){let I=p[M],N=m[M],z=y[M],G=x*E*4*M;for(let j=0;j<I.count;j++){let H=j*C;h===!0&&(i.fromBufferAttribute(I,j),w[G+H+0]=i.x,w[G+H+1]=i.y,w[G+H+2]=i.z,w[G+H+3]=0),g===!0&&(i.fromBufferAttribute(N,j),w[G+H+4]=i.x,w[G+H+5]=i.y,w[G+H+6]=i.z,w[G+H+7]=0),_===!0&&(i.fromBufferAttribute(z,j),w[G+H+8]=i.x,w[G+H+9]=i.y,w[G+H+10]=i.z,w[G+H+11]=z.itemSize===4?i.w:1)}}f={count:d,texture:S,size:new ae(x,E)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function gb(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Yo=class extends jn{constructor(e,t,n,i,s,o,a,l,c,u=Fo){if(u!==Fo&&u!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Fo&&(n=Is),n===void 0&&u===Go&&(n=Ho),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:pi,this.minFilter=l!==void 0?l:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},J0=new jn,t0=new Yo(1,1),K0=new Dc,j0=new Of,Q0=new zc,n0=[],i0=[],r0=new Float32Array(16),s0=new Float32Array(9),o0=new Float32Array(4);function jo(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=n0[i];if(s===void 0&&(s=new Float32Array(i),n0[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function gn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function _n(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function tu(r,e){let t=i0[e];t===void 0&&(t=new Int32Array(e),i0[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function _b(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function xb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;r.uniform2fv(this.addr,e),_n(t,e)}}function vb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;r.uniform3fv(this.addr,e),_n(t,e)}}function yb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;r.uniform4fv(this.addr,e),_n(t,e)}}function Mb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;o0.set(n),r.uniformMatrix2fv(this.addr,!1,o0),_n(t,n)}}function bb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;s0.set(n),r.uniformMatrix3fv(this.addr,!1,s0),_n(t,n)}}function Sb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;r0.set(n),r.uniformMatrix4fv(this.addr,!1,r0),_n(t,n)}}function wb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Tb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;r.uniform2iv(this.addr,e),_n(t,e)}}function Eb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;r.uniform3iv(this.addr,e),_n(t,e)}}function Ab(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;r.uniform4iv(this.addr,e),_n(t,e)}}function Cb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Rb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;r.uniform2uiv(this.addr,e),_n(t,e)}}function Pb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;r.uniform3uiv(this.addr,e),_n(t,e)}}function Ib(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;r.uniform4uiv(this.addr,e),_n(t,e)}}function Lb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(t0.compareFunction=X0,s=t0):s=J0,t.setTexture2D(e||s,i)}function Db(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||j0,i)}function Ub(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Q0,i)}function Nb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||K0,i)}function Ob(r){switch(r){case 5126:return _b;case 35664:return xb;case 35665:return vb;case 35666:return yb;case 35674:return Mb;case 35675:return bb;case 35676:return Sb;case 5124:case 35670:return wb;case 35667:case 35671:return Tb;case 35668:case 35672:return Eb;case 35669:case 35673:return Ab;case 5125:return Cb;case 36294:return Rb;case 36295:return Pb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Nb}}function Fb(r,e){r.uniform1fv(this.addr,e)}function zb(r,e){let t=jo(e,this.size,2);r.uniform2fv(this.addr,t)}function Bb(r,e){let t=jo(e,this.size,3);r.uniform3fv(this.addr,t)}function kb(r,e){let t=jo(e,this.size,4);r.uniform4fv(this.addr,t)}function Vb(r,e){let t=jo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Hb(r,e){let t=jo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Gb(r,e){let t=jo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Wb(r,e){r.uniform1iv(this.addr,e)}function Xb(r,e){r.uniform2iv(this.addr,e)}function qb(r,e){r.uniform3iv(this.addr,e)}function Yb(r,e){r.uniform4iv(this.addr,e)}function $b(r,e){r.uniform1uiv(this.addr,e)}function Zb(r,e){r.uniform2uiv(this.addr,e)}function Jb(r,e){r.uniform3uiv(this.addr,e)}function Kb(r,e){r.uniform4uiv(this.addr,e)}function jb(r,e,t){let n=this.cache,i=e.length,s=tu(t,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||J0,s[o])}function Qb(r,e,t){let n=this.cache,i=e.length,s=tu(t,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||j0,s[o])}function eS(r,e,t){let n=this.cache,i=e.length,s=tu(t,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Q0,s[o])}function tS(r,e,t){let n=this.cache,i=e.length,s=tu(t,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||K0,s[o])}function nS(r){switch(r){case 5126:return Fb;case 35664:return zb;case 35665:return Bb;case 35666:return kb;case 35674:return Vb;case 35675:return Hb;case 35676:return Gb;case 5124:case 35670:return Wb;case 35667:case 35671:return Xb;case 35668:case 35672:return qb;case 35669:case 35673:return Yb;case 5125:return $b;case 36294:return Zb;case 36295:return Jb;case 36296:return Kb;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return Qb;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return tS}}var Bf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ob(t.type)}},kf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nS(t.type)}},Vf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function a0(r,e){r.seq.push(e),r.map[e.id]=e}function iS(r,e,t){let n=r.name,i=n.length;for(kh.lastIndex=0;;){let s=kh.exec(n),o=kh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){a0(t,c===void 0?new Bf(a,r,e):new kf(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new Vf(a),a0(t,d)),t=d}}}var Bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);iS(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function l0(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var rS=37297,sS=0;function oS(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var c0=new dt;function aS(r){Ct._getMatrix(c0,Ct.workingColorSpace,r);let e=`mat3( ${c0.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(r)){case Qc:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function u0(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+oS(r.getShaderSource(e),o)}else return i}function lS(r,e){let t=aS(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cS(r,e){let t;switch(e){case Ov:t="Linear";break;case Fv:t="Reinhard";break;case zv:t="Cineon";break;case Bv:t="ACESFilmic";break;case Vv:t="AgX";break;case Sd:t="Neutral";break;case kv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new U;function uS(){Ct.getLuminanceCoefficients(pc);let r=pc.x.toFixed(4),e=pc.y.toFixed(4),t=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function fS(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dS(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Oa(r){return r!==""}function h0(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function f0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hf(r){return r.replace(pS,gS)}var mS=new Map;function gS(r,e){let t=pt[e];if(t===void 0){let n=mS.get(e);if(n!==void 0)t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hf(t)}var _S=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d0(r){return r.replace(_S,xS)}function xS(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function p0(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function vS(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===I0?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===vd?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===yr&&(e="SHADOWMAP_TYPE_VSM"),e}function yS(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ko:case Vo:e="ENVMAP_TYPE_CUBE";break;case jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function MS(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Vo&&(e="ENVMAP_MODE_REFRACTION"),e}function bS(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case L0:e="ENVMAP_BLENDING_MULTIPLY";break;case Uv:e="ENVMAP_BLENDING_MIX";break;case Nv:e="ENVMAP_BLENDING_ADD";break}return e}function SS(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function wS(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=vS(t),c=yS(t),u=MS(t),d=bS(t),f=SS(t),h=hS(t),g=fS(s),_=i.createProgram(),p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(p=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?pt.tonemapping_pars_fragment:"",t.toneMapping!==ts?cS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,lS("linearToOutputTexel",t.outputColorSpace),uS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),o=Hf(o),o=h0(o,t),o=f0(o,t),a=Hf(a),a=h0(a,t),a=f0(a,t),o=d0(o),a=d0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+p+o,x=y+m+a,E=l0(i,i.VERTEX_SHADER,v),w=l0(i,i.FRAGMENT_SHADER,x);i.attachShader(_,E),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(I){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(_).trim(),z=i.getShaderInfoLog(E).trim(),G=i.getShaderInfoLog(w).trim(),j=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(j=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,E,w);else{let ee=u0(i,E,"vertex"),$=u0(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+ee+`
`+$)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||G==="")&&(H=!1);H&&(I.diagnostics={runnable:j,programLog:N,vertexShader:{log:z,prefix:p},fragmentShader:{log:G,prefix:m}})}i.deleteShader(E),i.deleteShader(w),C=new Bo(i,_),b=dS(i,_)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,rS)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var TS=0,Gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wf(e),t.set(e,n)),n}},Wf=class{constructor(e){this.id=TS++,this.code=e,this.usedTimes=0}};function ES(r,e,t,n,i,s,o){let a=new Ha,l=new Gf,c=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,M,I,N,z){let G=N.fog,j=z.geometry,H=b.isMeshStandardMaterial?N.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),$=ee&&ee.mapping===jc?ee.image.height:null,ue=g[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let L=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,me=L!==void 0?L.length:0,ke=0;j.morphAttributes.position!==void 0&&(ke=1),j.morphAttributes.normal!==void 0&&(ke=2),j.morphAttributes.color!==void 0&&(ke=3);let rt,te,fe,ve;if(ue){let Ue=tr[ue];rt=Ue.vertexShader,te=Ue.fragmentShader}else rt=b.vertexShader,te=b.fragmentShader,l.update(b),fe=l.getVertexShaderID(b),ve=l.getFragmentShaderID(b);let he=r.getRenderTarget(),Ie=r.state.buffers.depth.getReversed(),Le=z.isInstancedMesh===!0,J=z.isBatchedMesh===!0,ce=!!b.map,B=!!b.matcap,V=!!ee,P=!!b.aoMap,ge=!!b.lightMap,ie=!!b.bumpMap,F=!!b.normalMap,pe=!!b.displacementMap,Fe=!!b.emissiveMap,ye=!!b.metalnessMap,R=!!b.roughnessMap,T=b.anisotropy>0,X=b.clearcoat>0,Y=b.dispersion>0,q=b.iridescence>0,ne=b.sheen>0,Ee=b.transmission>0,Me=T&&!!b.anisotropyMap,Ae=X&&!!b.clearcoatMap,Je=X&&!!b.clearcoatNormalMap,de=X&&!!b.clearcoatRoughnessMap,be=q&&!!b.iridescenceMap,qe=q&&!!b.iridescenceThicknessMap,Ye=ne&&!!b.sheenColorMap,De=ne&&!!b.sheenRoughnessMap,et=!!b.specularMap,tt=!!b.specularColorMap,yt=!!b.specularIntensityMap,O=Ee&&!!b.transmissionMap,Re=Ee&&!!b.thicknessMap,Q=!!b.gradientMap,re=!!b.alphaMap,Se=b.alphaTest>0,Te=!!b.alphaHash,it=!!b.extensions,Tt=ts;b.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Tt=r.toneMapping);let Xt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:rt,fragmentShader:te,defines:b.defines,customVertexShaderID:fe,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:J,batchingColor:J&&z._colorsTexture!==null,instancing:Le,instancingColor:Le&&z.instanceColor!==null,instancingMorph:Le&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?r.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ko,alphaToCoverage:!!b.alphaToCoverage,map:ce,matcap:B,envMap:V,envMapMode:V&&ee.mapping,envMapCubeUVHeight:$,aoMap:P,lightMap:ge,bumpMap:ie,normalMap:F,displacementMap:f&&pe,emissiveMap:Fe,normalMapObjectSpace:F&&b.normalMapType===Wv,normalMapTangentSpace:F&&b.normalMapType===G0,metalnessMap:ye,roughnessMap:R,anisotropy:T,anisotropyMap:Me,clearcoat:X,clearcoatMap:Ae,clearcoatNormalMap:Je,clearcoatRoughnessMap:de,dispersion:Y,iridescence:q,iridescenceMap:be,iridescenceThicknessMap:qe,sheen:ne,sheenColorMap:Ye,sheenRoughnessMap:De,specularMap:et,specularColorMap:tt,specularIntensityMap:yt,transmission:Ee,transmissionMap:O,thicknessMap:Re,gradientMap:Q,opaque:b.transparent===!1&&b.blending===Oo&&b.alphaToCoverage===!1,alphaMap:re,alphaTest:Se,alphaHash:Te,combine:b.combine,mapUv:ce&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:ge&&_(b.lightMap.channel),bumpMapUv:ie&&_(b.bumpMap.channel),normalMapUv:F&&_(b.normalMap.channel),displacementMapUv:pe&&_(b.displacementMap.channel),emissiveMapUv:Fe&&_(b.emissiveMap.channel),metalnessMapUv:ye&&_(b.metalnessMap.channel),roughnessMapUv:R&&_(b.roughnessMap.channel),anisotropyMapUv:Me&&_(b.anisotropyMap.channel),clearcoatMapUv:Ae&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Je&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:qe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:De&&_(b.sheenRoughnessMap.channel),specularMapUv:et&&_(b.specularMap.channel),specularColorMapUv:tt&&_(b.specularColorMap.channel),specularIntensityMapUv:yt&&_(b.specularIntensityMap.channel),transmissionMapUv:O&&_(b.transmissionMap.channel),thicknessMapUv:Re&&_(b.thicknessMap.channel),alphaMapUv:re&&_(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(F||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(ce||re),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ie,skinning:z.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ke,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:Tt,decodeVideoTexture:ce&&b.map.isVideoTexture===!0&&Ct.getTransfer(b.map.colorSpace)===zt,decodeVideoTextureEmissive:Fe&&b.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(b.emissiveMap.colorSpace)===zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===En,flipSided:b.side===Ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:it&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&b.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],I;if(M){let N=tr[M];I=gy.clone(N.uniforms)}else I=b.uniforms;return I}function E(b,M){let I;for(let N=0,z=u.length;N<z;N++){let G=u[N];if(G.cacheKey===M){I=G,++I.usedTimes;break}}return I===void 0&&(I=new wS(r,M,b,s),u.push(I)),I}function w(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function S(b){l.remove(b)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:u,dispose:C}}function AS(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function CS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function m0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function g0(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d,f,h,g,_,p){let m=r[e];return m===void 0?(m={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},r[e]=m):(m.id=d.id,m.object=d,m.geometry=f,m.material=h,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),e++,m}function a(d,f,h,g,_,p){let m=o(d,f,h,g,_,p);h.transmission>0?n.push(m):h.transparent===!0?i.push(m):t.push(m)}function l(d,f,h,g,_,p){let m=o(d,f,h,g,_,p);h.transmission>0?n.unshift(m):h.transparent===!0?i.unshift(m):t.unshift(m)}function c(d,f){t.length>1&&t.sort(d||CS),n.length>1&&n.sort(f||m0),i.length>1&&i.sort(f||m0)}function u(){for(let d=e,f=r.length;d<f;d++){let h=r[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function RS(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new g0,r.set(n,[o])):i>=s.length?(o=new g0,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function PS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new He};break;case"SpotLight":t={position:new U,direction:new U,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new U,halfWidth:new U,halfHeight:new U};break}return r[e.id]=t,t}}}function IS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var LS=0;function DS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function US(r){let e=new PS,t=IS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,s=new Pt,o=new Pt;function a(c){let u=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,g=0,_=0,p=0,m=0,y=0,v=0,x=0,E=0,w=0,S=0;c.sort(DS);for(let b=0,M=c.length;b<M;b++){let I=c[b],N=I.color,z=I.intensity,G=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=N.r*z,d+=N.g*z,f+=N.b*z;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],z);S++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,$=t.get(I);$.shadowIntensity=ee.intensity,$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,n.directionalShadow[h]=$,n.directionalShadowMap[h]=j,n.directionalShadowMatrix[h]=I.shadow.matrix,y++}n.directional[h]=H,h++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(N).multiplyScalar(z),H.distance=G,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;let ee=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,ee.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=ee.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=ee.intensity,$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=j,x++}_++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(N).multiplyScalar(z),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=H,p++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let ee=I.shadow,$=t.get(I);$.shadowIntensity=ee.intensity,$.shadowBias=ee.bias,$.shadowNormalBias=ee.normalBias,$.shadowRadius=ee.radius,$.shadowMapSize=ee.mapSize,$.shadowCameraNear=ee.camera.near,$.shadowCameraFar=ee.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(z),H.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[m]=H,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==h||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==S)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,C.directionalLength=h,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=S,n.version=LS++)}function l(c,u){let d=0,f=0,h=0,g=0,_=0,p=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let v=c[m];if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(v.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(v.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function _0(r){let e=new US(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function NS(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new _0(r),e.set(i,[a])):s>=o.length?(a=new _0(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wa=class extends Er{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xf=class extends Er{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},OS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FS=`uniform sampler2D shadow_pass;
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
}`;function zS(r,e,t){let n=new Ga,i=new ae,s=new ae,o=new en,a=new Wa({depthPacking:Id}),l=new Xf,c={},u=t.maxTextureSize,d={[is]:Ln,[Ln]:is,[En]:En},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:OS,fragmentShader:FS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ut(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I0;let m=this.type;this.render=function(w,S,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let b=r.getRenderTarget(),M=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),N=r.state;N.setBlending(es),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=m!==yr&&this.type===yr,G=m===yr&&this.type!==yr;for(let j=0,H=w.length;j<H;j++){let ee=w[j],$=ee.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let ue=$.getFrameExtents();if(i.multiply(ue),s.copy($.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ue.x),i.x=s.x*ue.x,$.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ue.y),i.y=s.y*ue.y,$.mapSize.y=s.y)),$.map===null||z===!0||G===!0){let me=this.type!==yr?{minFilter:pi,magFilter:pi}:{};$.map!==null&&$.map.dispose(),$.map=new Qn(i.x,i.y,me),$.map.texture.name=ee.name+".shadowMap",$.camera.updateProjectionMatrix()}r.setRenderTarget($.map),r.clear();let L=$.getViewportCount();for(let me=0;me<L;me++){let ke=$.getViewport(me);o.set(s.x*ke.x,s.y*ke.y,s.x*ke.z,s.y*ke.w),N.viewport(o),$.updateMatrices(ee,me),n=$.getFrustum(),x(S,C,$.camera,ee,this.type)}$.isPointLightShadow!==!0&&this.type===yr&&y($,C),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(b,M,I)};function y(w,S){let C=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Qn(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(S,null,C,f,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(S,null,C,h,_,null)}function v(w,S,C,b){let M=null,I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=M.uuid,z=S.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let j=G[z];j===void 0&&(j=M.clone(),G[z]=j,S.addEventListener("dispose",E)),M=j}if(M.visible=S.visible,M.wireframe=S.wireframe,b===yr?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=r.properties.get(M);N.light=C}return M}function x(w,S,C,b,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===yr)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let z=e.update(w),G=w.material;if(Array.isArray(G)){let j=z.groups;for(let H=0,ee=j.length;H<ee;H++){let $=j[H],ue=G[$.materialIndex];if(ue&&ue.visible){let L=v(w,ue,b,M);w.onBeforeShadow(r,w,S,C,z,L,$),r.renderBufferDirect(C,null,z,L,w,$),w.onAfterShadow(r,w,S,C,z,L,$)}}}else if(G.visible){let j=v(w,G,b,M);w.onBeforeShadow(r,w,S,C,z,j,null),r.renderBufferDirect(C,null,z,j,w,null),w.onAfterShadow(r,w,S,C,z,j,null)}}let N=w.children;for(let z=0,G=N.length;z<G;z++)x(N[z],S,C,b,M)}function E(w){w.target.removeEventListener("dispose",E);for(let C in c){let b=c[C],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var BS={[$h]:Zh,[Jh]:Qh,[Kh]:ef,[rs]:jh,[Zh]:$h,[Qh]:Jh,[ef]:Kh,[jh]:rs};function kS(r,e){function t(){let O=!1,Re=new en,Q=null,re=new en(0,0,0,0);return{setMask:function(Se){Q!==Se&&!O&&(r.colorMask(Se,Se,Se,Se),Q=Se)},setLocked:function(Se){O=Se},setClear:function(Se,Te,it,Tt,Xt){Xt===!0&&(Se*=Tt,Te*=Tt,it*=Tt),Re.set(Se,Te,it,Tt),re.equals(Re)===!1&&(r.clearColor(Se,Te,it,Tt),re.copy(Re))},reset:function(){O=!1,Q=null,re.set(-1,0,0,0)}}}function n(){let O=!1,Re=!1,Q=null,re=null,Se=null;return{setReversed:function(Te){if(Re!==Te){let it=e.get("EXT_clip_control");Re?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT);let Tt=Se;Se=null,this.setClear(Tt)}Re=Te},getReversed:function(){return Re},setTest:function(Te){Te?he(r.DEPTH_TEST):Ie(r.DEPTH_TEST)},setMask:function(Te){Q!==Te&&!O&&(r.depthMask(Te),Q=Te)},setFunc:function(Te){if(Re&&(Te=BS[Te]),re!==Te){switch(Te){case $h:r.depthFunc(r.NEVER);break;case Zh:r.depthFunc(r.ALWAYS);break;case Jh:r.depthFunc(r.LESS);break;case rs:r.depthFunc(r.LEQUAL);break;case Kh:r.depthFunc(r.EQUAL);break;case jh:r.depthFunc(r.GEQUAL);break;case Qh:r.depthFunc(r.GREATER);break;case ef:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}re=Te}},setLocked:function(Te){O=Te},setClear:function(Te){Se!==Te&&(Re&&(Te=1-Te),r.clearDepth(Te),Se=Te)},reset:function(){O=!1,Q=null,re=null,Se=null,Re=!1}}}function i(){let O=!1,Re=null,Q=null,re=null,Se=null,Te=null,it=null,Tt=null,Xt=null;return{setTest:function(Ue){O||(Ue?he(r.STENCIL_TEST):Ie(r.STENCIL_TEST))},setMask:function(Ue){Re!==Ue&&!O&&(r.stencilMask(Ue),Re=Ue)},setFunc:function(Ue,We,ct){(Q!==Ue||re!==We||Se!==ct)&&(r.stencilFunc(Ue,We,ct),Q=Ue,re=We,Se=ct)},setOp:function(Ue,We,ct){(Te!==Ue||it!==We||Tt!==ct)&&(r.stencilOp(Ue,We,ct),Te=Ue,it=We,Tt=ct)},setLocked:function(Ue){O=Ue},setClear:function(Ue){Xt!==Ue&&(r.clearStencil(Ue),Xt=Ue)},reset:function(){O=!1,Re=null,Q=null,re=null,Se=null,Te=null,it=null,Tt=null,Xt=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,h=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,E=null,w=null,S=new He(0,0,0),C=0,b=!1,M=null,I=null,N=null,z=null,G=null,j=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,$=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec($)[1]),H=ee>=1):$.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=ee>=2);let ue=null,L={},me=r.getParameter(r.SCISSOR_BOX),ke=r.getParameter(r.VIEWPORT),rt=new en().fromArray(me),te=new en().fromArray(ke);function fe(O,Re,Q,re){let Se=new Uint8Array(4),Te=r.createTexture();r.bindTexture(O,Te),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let it=0;it<Q;it++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(Re,0,r.RGBA,1,1,re,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(Re+it,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return Te}let ve={};ve[r.TEXTURE_2D]=fe(r.TEXTURE_2D,r.TEXTURE_2D,1),ve[r.TEXTURE_CUBE_MAP]=fe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[r.TEXTURE_2D_ARRAY]=fe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ve[r.TEXTURE_3D]=fe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(r.DEPTH_TEST),o.setFunc(rs),ie(!1),F(Mm),he(r.CULL_FACE),P(es);function he(O){u[O]!==!0&&(r.enable(O),u[O]=!0)}function Ie(O){u[O]!==!1&&(r.disable(O),u[O]=!1)}function Le(O,Re){return d[O]!==Re?(r.bindFramebuffer(O,Re),d[O]=Re,O===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Re),O===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Re),!0):!1}function J(O,Re){let Q=h,re=!1;if(O){Q=f.get(Re),Q===void 0&&(Q=[],f.set(Re,Q));let Se=O.textures;if(Q.length!==Se.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let Te=0,it=Se.length;Te<it;Te++)Q[Te]=r.COLOR_ATTACHMENT0+Te;Q.length=Se.length,re=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,re=!0);re&&r.drawBuffers(Q)}function ce(O){return g!==O?(r.useProgram(O),g=O,!0):!1}let B={[Cs]:r.FUNC_ADD,[vv]:r.FUNC_SUBTRACT,[yv]:r.FUNC_REVERSE_SUBTRACT};B[Mv]=r.MIN,B[bv]=r.MAX;let V={[Md]:r.ZERO,[bd]:r.ONE,[Sv]:r.SRC_COLOR,[qh]:r.SRC_ALPHA,[Rv]:r.SRC_ALPHA_SATURATE,[Av]:r.DST_COLOR,[Tv]:r.DST_ALPHA,[wv]:r.ONE_MINUS_SRC_COLOR,[Yh]:r.ONE_MINUS_SRC_ALPHA,[Cv]:r.ONE_MINUS_DST_COLOR,[Ev]:r.ONE_MINUS_DST_ALPHA,[Pv]:r.CONSTANT_COLOR,[Iv]:r.ONE_MINUS_CONSTANT_COLOR,[Lv]:r.CONSTANT_ALPHA,[Dv]:r.ONE_MINUS_CONSTANT_ALPHA};function P(O,Re,Q,re,Se,Te,it,Tt,Xt,Ue){if(O===es){_===!0&&(Ie(r.BLEND),_=!1);return}if(_===!1&&(he(r.BLEND),_=!0),O!==yd){if(O!==p||Ue!==b){if((m!==Cs||x!==Cs)&&(r.blendEquation(r.FUNC_ADD),m=Cs,x=Cs),Ue)switch(O){case Oo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case bm:r.blendFunc(r.ONE,r.ONE);break;case Sm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wm:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Oo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case bm:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Sm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wm:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,v=null,E=null,w=null,S.set(0,0,0),C=0,p=O,b=Ue}return}Se=Se||Re,Te=Te||Q,it=it||re,(Re!==m||Se!==x)&&(r.blendEquationSeparate(B[Re],B[Se]),m=Re,x=Se),(Q!==y||re!==v||Te!==E||it!==w)&&(r.blendFuncSeparate(V[Q],V[re],V[Te],V[it]),y=Q,v=re,E=Te,w=it),(Tt.equals(S)===!1||Xt!==C)&&(r.blendColor(Tt.r,Tt.g,Tt.b,Xt),S.copy(Tt),C=Xt),p=O,b=!1}function ge(O,Re){O.side===En?Ie(r.CULL_FACE):he(r.CULL_FACE);let Q=O.side===Ln;Re&&(Q=!Q),ie(Q),O.blending===Oo&&O.transparent===!1?P(es):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let re=O.stencilWrite;a.setTest(re),re&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?he(r.SAMPLE_ALPHA_TO_COVERAGE):Ie(r.SAMPLE_ALPHA_TO_COVERAGE)}function ie(O){M!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),M=O)}function F(O){O!==_v?(he(r.CULL_FACE),O!==I&&(O===Mm?r.cullFace(r.BACK):O===xv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ie(r.CULL_FACE),I=O}function pe(O){O!==N&&(H&&r.lineWidth(O),N=O)}function Fe(O,Re,Q){O?(he(r.POLYGON_OFFSET_FILL),(z!==Re||G!==Q)&&(r.polygonOffset(Re,Q),z=Re,G=Q)):Ie(r.POLYGON_OFFSET_FILL)}function ye(O){O?he(r.SCISSOR_TEST):Ie(r.SCISSOR_TEST)}function R(O){O===void 0&&(O=r.TEXTURE0+j-1),ue!==O&&(r.activeTexture(O),ue=O)}function T(O,Re,Q){Q===void 0&&(ue===null?Q=r.TEXTURE0+j-1:Q=ue);let re=L[Q];re===void 0&&(re={type:void 0,texture:void 0},L[Q]=re),(re.type!==O||re.texture!==Re)&&(ue!==Q&&(r.activeTexture(Q),ue=Q),r.bindTexture(O,Re||ve[O]),re.type=O,re.texture=Re)}function X(){let O=L[ue];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Y(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Me(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Je(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qe(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ye(O){rt.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),rt.copy(O))}function De(O){te.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),te.copy(O))}function et(O,Re){let Q=c.get(Re);Q===void 0&&(Q=new WeakMap,c.set(Re,Q));let re=Q.get(O);re===void 0&&(re=r.getUniformBlockIndex(Re,O.name),Q.set(O,re))}function tt(O,Re){let re=c.get(Re).get(O);l.get(Re)!==re&&(r.uniformBlockBinding(Re,re,O.__bindingPointIndex),l.set(Re,re))}function yt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},ue=null,L={},d={},f=new WeakMap,h=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,E=null,w=null,S=new He(0,0,0),C=0,b=!1,M=null,I=null,N=null,z=null,G=null,rt.set(0,0,r.canvas.width,r.canvas.height),te.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:he,disable:Ie,bindFramebuffer:Le,drawBuffers:J,useProgram:ce,setBlending:P,setMaterial:ge,setFlipSided:ie,setCullFace:F,setLineWidth:pe,setPolygonOffset:Fe,setScissorTest:ye,activeTexture:R,bindTexture:T,unbindTexture:X,compressedTexImage2D:Y,compressedTexImage3D:q,texImage2D:be,texImage3D:qe,updateUBOMapping:et,uniformBlockBinding:tt,texStorage2D:Je,texStorage3D:de,texSubImage2D:ne,texSubImage3D:Ee,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ae,scissor:Ye,viewport:De,reset:yt}}function x0(r,e,t,n){let i=VS(n);switch(t){case F0:return r*e;case B0:return r*e;case k0:return r*e*2;case Ad:return r*e/i.components*i.byteLength;case Cd:return r*e/i.components*i.byteLength;case V0:return r*e*2/i.components*i.byteLength;case Rd:return r*e*2/i.components*i.byteLength;case z0:return r*e*3/i.components*i.byteLength;case di:return r*e*4/i.components*i.byteLength;case Pd:return r*e*4/i.components*i.byteLength;case Sc:case wc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ec:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case of:case lf:return Math.max(r,16)*Math.max(e,8)/4;case sf:case af:return Math.max(r,8)*Math.max(e,8)/2;case cf:case uf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case hf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ff:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case df:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case pf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case mf:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case gf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case _f:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case xf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case vf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case yf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Mf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case bf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Sf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case wf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Tf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Ef:case Af:return Math.ceil(r/4)*Math.ceil(e/4)*16;case H0:case Cf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Rf:case Pf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function VS(r){switch(r){case Tr:case U0:return{byteLength:1,components:1};case Va:case N0:case Pr:return{byteLength:2,components:1};case Td:case Ed:return{byteLength:2,components:4};case Is:case wd:case wi:return{byteLength:4,components:1};case O0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function HS(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return h?new OffscreenCanvas(R,T):Ic("canvas")}function _(R,T,X){let Y=1,q=ye(R);if((q.width>X||q.height>X)&&(Y=X/Math.max(q.width,q.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ne=Math.floor(Y*q.width),Ee=Math.floor(Y*q.height);d===void 0&&(d=g(ne,Ee));let Me=T?g(ne,Ee):d;return Me.width=ne,Me.height=Ee,Me.getContext("2d").drawImage(R,0,0,ne,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ne+"x"+Ee+")."),Me}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),R;return R}function p(R){return R.generateMipmaps}function m(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(R,T,X,Y,q=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ne=T;if(T===r.RED&&(X===r.FLOAT&&(ne=r.R32F),X===r.HALF_FLOAT&&(ne=r.R16F),X===r.UNSIGNED_BYTE&&(ne=r.R8)),T===r.RED_INTEGER&&(X===r.UNSIGNED_BYTE&&(ne=r.R8UI),X===r.UNSIGNED_SHORT&&(ne=r.R16UI),X===r.UNSIGNED_INT&&(ne=r.R32UI),X===r.BYTE&&(ne=r.R8I),X===r.SHORT&&(ne=r.R16I),X===r.INT&&(ne=r.R32I)),T===r.RG&&(X===r.FLOAT&&(ne=r.RG32F),X===r.HALF_FLOAT&&(ne=r.RG16F),X===r.UNSIGNED_BYTE&&(ne=r.RG8)),T===r.RG_INTEGER&&(X===r.UNSIGNED_BYTE&&(ne=r.RG8UI),X===r.UNSIGNED_SHORT&&(ne=r.RG16UI),X===r.UNSIGNED_INT&&(ne=r.RG32UI),X===r.BYTE&&(ne=r.RG8I),X===r.SHORT&&(ne=r.RG16I),X===r.INT&&(ne=r.RG32I)),T===r.RGB_INTEGER&&(X===r.UNSIGNED_BYTE&&(ne=r.RGB8UI),X===r.UNSIGNED_SHORT&&(ne=r.RGB16UI),X===r.UNSIGNED_INT&&(ne=r.RGB32UI),X===r.BYTE&&(ne=r.RGB8I),X===r.SHORT&&(ne=r.RGB16I),X===r.INT&&(ne=r.RGB32I)),T===r.RGBA_INTEGER&&(X===r.UNSIGNED_BYTE&&(ne=r.RGBA8UI),X===r.UNSIGNED_SHORT&&(ne=r.RGBA16UI),X===r.UNSIGNED_INT&&(ne=r.RGBA32UI),X===r.BYTE&&(ne=r.RGBA8I),X===r.SHORT&&(ne=r.RGBA16I),X===r.INT&&(ne=r.RGBA32I)),T===r.RGB&&X===r.UNSIGNED_INT_5_9_9_9_REV&&(ne=r.RGB9_E5),T===r.RGBA){let Ee=q?Qc:Ct.getTransfer(Y);X===r.FLOAT&&(ne=r.RGBA32F),X===r.HALF_FLOAT&&(ne=r.RGBA16F),X===r.UNSIGNED_BYTE&&(ne=Ee===zt?r.SRGB8_ALPHA8:r.RGBA8),X===r.UNSIGNED_SHORT_4_4_4_4&&(ne=r.RGBA4),X===r.UNSIGNED_SHORT_5_5_5_1&&(ne=r.RGB5_A1)}return(ne===r.R16F||ne===r.R32F||ne===r.RG16F||ne===r.RG32F||ne===r.RGBA16F||ne===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(R,T){let X;return R?T===null||T===Is||T===Ho?X=r.DEPTH24_STENCIL8:T===wi?X=r.DEPTH32F_STENCIL8:T===Va&&(X=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Is||T===Ho?X=r.DEPTH_COMPONENT24:T===wi?X=r.DEPTH_COMPONENT32F:T===Va&&(X=r.DEPTH_COMPONENT16),X}function E(R,T){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==pi&&R.minFilter!==Si?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function w(R){let T=R.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&u.delete(T)}function S(R){let T=R.target;T.removeEventListener("dispose",S),M(T)}function C(R){let T=n.get(R);if(T.__webglInit===void 0)return;let X=R.source,Y=f.get(X);if(Y){let q=Y[T.__cacheKey];q.usedTimes--,q.usedTimes===0&&b(R),Object.keys(Y).length===0&&f.delete(X)}n.remove(R)}function b(R){let T=n.get(R);r.deleteTexture(T.__webglTexture);let X=R.source,Y=f.get(X);delete Y[T.__cacheKey],o.memory.textures--}function M(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let q=0;q<T.__webglFramebuffer[Y].length;q++)r.deleteFramebuffer(T.__webglFramebuffer[Y][q]);else r.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)r.deleteFramebuffer(T.__webglFramebuffer[Y]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let X=R.textures;for(let Y=0,q=X.length;Y<q;Y++){let ne=n.get(X[Y]);ne.__webglTexture&&(r.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(X[Y])}n.remove(R)}let I=0;function N(){I=0}function z(){let R=I;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),I+=1,R}function G(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function j(R,T){let X=n.get(R);if(R.isVideoTexture&&pe(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){let Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(X,R,T);return}}t.bindTexture(r.TEXTURE_2D,X.__webglTexture,r.TEXTURE0+T)}function H(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){te(X,R,T);return}t.bindTexture(r.TEXTURE_2D_ARRAY,X.__webglTexture,r.TEXTURE0+T)}function ee(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){te(X,R,T);return}t.bindTexture(r.TEXTURE_3D,X.__webglTexture,r.TEXTURE0+T)}function $(R,T){let X=n.get(R);if(R.version>0&&X.__version!==R.version){fe(X,R,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,X.__webglTexture,r.TEXTURE0+T)}let ue={[ka]:r.REPEAT,[Ps]:r.CLAMP_TO_EDGE,[rf]:r.MIRRORED_REPEAT},L={[pi]:r.NEAREST,[Hv]:r.NEAREST_MIPMAP_NEAREST,[$l]:r.NEAREST_MIPMAP_LINEAR,[Si]:r.LINEAR,[hh]:r.LINEAR_MIPMAP_NEAREST,[ki]:r.LINEAR_MIPMAP_LINEAR},me={[Xv]:r.NEVER,[Kv]:r.ALWAYS,[qv]:r.LESS,[X0]:r.LEQUAL,[Yv]:r.EQUAL,[Jv]:r.GEQUAL,[$v]:r.GREATER,[Zv]:r.NOTEQUAL};function ke(R,T){if(T.type===wi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Si||T.magFilter===hh||T.magFilter===$l||T.magFilter===ki||T.minFilter===Si||T.minFilter===hh||T.minFilter===$l||T.minFilter===ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,ue[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,ue[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,ue[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,L[T.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pi||T.minFilter!==$l&&T.minFilter!==ki||T.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(R,T){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));let Y=T.source,q=f.get(Y);q===void 0&&(q={},f.set(Y,q));let ne=G(T);if(ne!==R.__cacheKey){q[ne]===void 0&&(q[ne]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,X=!0),q[ne].usedTimes++;let Ee=q[R.__cacheKey];Ee!==void 0&&(q[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&b(T)),R.__cacheKey=ne,R.__webglTexture=q[ne].texture}return X}function te(R,T,X){let Y=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=r.TEXTURE_3D);let q=rt(R,T),ne=T.source;t.bindTexture(Y,R.__webglTexture,r.TEXTURE0+X);let Ee=n.get(ne);if(ne.version!==Ee.__version||q===!0){t.activeTexture(r.TEXTURE0+X);let Me=Ct.getPrimaries(Ct.workingColorSpace),Ae=T.colorSpace===jr?null:Ct.getPrimaries(T.colorSpace),Je=T.colorSpace===jr||Me===Ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let de=_(T.image,!1,i.maxTextureSize);de=Fe(T,de);let be=s.convert(T.format,T.colorSpace),qe=s.convert(T.type),Ye=v(T.internalFormat,be,qe,T.colorSpace,T.isVideoTexture);ke(Y,T);let De,et=T.mipmaps,tt=T.isVideoTexture!==!0,yt=Ee.__version===void 0||q===!0,O=ne.dataReady,Re=E(T,de);if(T.isDepthTexture)Ye=x(T.format===Go,T.type),yt&&(tt?t.texStorage2D(r.TEXTURE_2D,1,Ye,de.width,de.height):t.texImage2D(r.TEXTURE_2D,0,Ye,de.width,de.height,0,be,qe,null));else if(T.isDataTexture)if(et.length>0){tt&&yt&&t.texStorage2D(r.TEXTURE_2D,Re,Ye,et[0].width,et[0].height);for(let Q=0,re=et.length;Q<re;Q++)De=et[Q],tt?O&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,De.width,De.height,be,qe,De.data):t.texImage2D(r.TEXTURE_2D,Q,Ye,De.width,De.height,0,be,qe,De.data);T.generateMipmaps=!1}else tt?(yt&&t.texStorage2D(r.TEXTURE_2D,Re,Ye,de.width,de.height),O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,de.width,de.height,be,qe,de.data)):t.texImage2D(r.TEXTURE_2D,0,Ye,de.width,de.height,0,be,qe,de.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){tt&&yt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Re,Ye,et[0].width,et[0].height,de.depth);for(let Q=0,re=et.length;Q<re;Q++)if(De=et[Q],T.format!==di)if(be!==null)if(tt){if(O)if(T.layerUpdates.size>0){let Se=x0(De.width,De.height,T.format,T.type);for(let Te of T.layerUpdates){let it=De.data.subarray(Te*Se/De.data.BYTES_PER_ELEMENT,(Te+1)*Se/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,Te,De.width,De.height,1,be,it)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,De.width,De.height,de.depth,be,De.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,Ye,De.width,De.height,de.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?O&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,De.width,De.height,de.depth,be,qe,De.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Q,Ye,De.width,De.height,de.depth,0,be,qe,De.data)}else{tt&&yt&&t.texStorage2D(r.TEXTURE_2D,Re,Ye,et[0].width,et[0].height);for(let Q=0,re=et.length;Q<re;Q++)De=et[Q],T.format!==di?be!==null?tt?O&&t.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,De.width,De.height,be,De.data):t.compressedTexImage2D(r.TEXTURE_2D,Q,Ye,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?O&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,De.width,De.height,be,qe,De.data):t.texImage2D(r.TEXTURE_2D,Q,Ye,De.width,De.height,0,be,qe,De.data)}else if(T.isDataArrayTexture)if(tt){if(yt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Re,Ye,de.width,de.height,de.depth),O)if(T.layerUpdates.size>0){let Q=x0(de.width,de.height,T.format,T.type);for(let re of T.layerUpdates){let Se=de.data.subarray(re*Q/de.data.BYTES_PER_ELEMENT,(re+1)*Q/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,be,qe,Se)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,be,qe,de.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ye,de.width,de.height,de.depth,0,be,qe,de.data);else if(T.isData3DTexture)tt?(yt&&t.texStorage3D(r.TEXTURE_3D,Re,Ye,de.width,de.height,de.depth),O&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,be,qe,de.data)):t.texImage3D(r.TEXTURE_3D,0,Ye,de.width,de.height,de.depth,0,be,qe,de.data);else if(T.isFramebufferTexture){if(yt)if(tt)t.texStorage2D(r.TEXTURE_2D,Re,Ye,de.width,de.height);else{let Q=de.width,re=de.height;for(let Se=0;Se<Re;Se++)t.texImage2D(r.TEXTURE_2D,Se,Ye,Q,re,0,be,qe,null),Q>>=1,re>>=1}}else if(et.length>0){if(tt&&yt){let Q=ye(et[0]);t.texStorage2D(r.TEXTURE_2D,Re,Ye,Q.width,Q.height)}for(let Q=0,re=et.length;Q<re;Q++)De=et[Q],tt?O&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,be,qe,De):t.texImage2D(r.TEXTURE_2D,Q,Ye,be,qe,De);T.generateMipmaps=!1}else if(tt){if(yt){let Q=ye(de);t.texStorage2D(r.TEXTURE_2D,Re,Ye,Q.width,Q.height)}O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,be,qe,de)}else t.texImage2D(r.TEXTURE_2D,0,Ye,be,qe,de);p(T)&&m(Y),Ee.__version=ne.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function fe(R,T,X){if(T.image.length!==6)return;let Y=rt(R,T),q=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+X);let ne=n.get(q);if(q.version!==ne.__version||Y===!0){t.activeTexture(r.TEXTURE0+X);let Ee=Ct.getPrimaries(Ct.workingColorSpace),Me=T.colorSpace===jr?null:Ct.getPrimaries(T.colorSpace),Ae=T.colorSpace===jr||Ee===Me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Je=T.isCompressedTexture||T.image[0].isCompressedTexture,de=T.image[0]&&T.image[0].isDataTexture,be=[];for(let re=0;re<6;re++)!Je&&!de?be[re]=_(T.image[re],!0,i.maxCubemapSize):be[re]=de?T.image[re].image:T.image[re],be[re]=Fe(T,be[re]);let qe=be[0],Ye=s.convert(T.format,T.colorSpace),De=s.convert(T.type),et=v(T.internalFormat,Ye,De,T.colorSpace),tt=T.isVideoTexture!==!0,yt=ne.__version===void 0||Y===!0,O=q.dataReady,Re=E(T,qe);ke(r.TEXTURE_CUBE_MAP,T);let Q;if(Je){tt&&yt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,et,qe.width,qe.height);for(let re=0;re<6;re++){Q=be[re].mipmaps;for(let Se=0;Se<Q.length;Se++){let Te=Q[Se];T.format!==di?Ye!==null?tt?O&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,Te.width,Te.height,Ye,Te.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,et,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,0,0,Te.width,Te.height,Ye,De,Te.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se,et,Te.width,Te.height,0,Ye,De,Te.data)}}}else{if(Q=T.mipmaps,tt&&yt){Q.length>0&&Re++;let re=ye(be[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Re,et,re.width,re.height)}for(let re=0;re<6;re++)if(de){tt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,be[re].width,be[re].height,Ye,De,be[re].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,be[re].width,be[re].height,0,Ye,De,be[re].data);for(let Se=0;Se<Q.length;Se++){let it=Q[Se].image[re].image;tt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,it.width,it.height,Ye,De,it.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,et,it.width,it.height,0,Ye,De,it.data)}}else{tt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ye,De,be[re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,Ye,De,be[re]);for(let Se=0;Se<Q.length;Se++){let Te=Q[Se];tt?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,0,0,Ye,De,Te.image[re]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+re,Se+1,et,Ye,De,Te.image[re])}}}p(T)&&m(r.TEXTURE_CUBE_MAP),ne.__version=q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ve(R,T,X,Y,q,ne){let Ee=s.convert(X.format,X.colorSpace),Me=s.convert(X.type),Ae=v(X.internalFormat,Ee,Me,X.colorSpace),Je=n.get(T),de=n.get(X);if(de.__renderTarget=T,!Je.__hasExternalTextures){let be=Math.max(1,T.width>>ne),qe=Math.max(1,T.height>>ne);q===r.TEXTURE_3D||q===r.TEXTURE_2D_ARRAY?t.texImage3D(q,ne,Ae,be,qe,T.depth,0,Ee,Me,null):t.texImage2D(q,ne,Ae,be,qe,0,Ee,Me,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,q,de.__webglTexture,0,ie(T)):(q===r.TEXTURE_2D||q>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,q,de.__webglTexture,ne),t.bindFramebuffer(r.FRAMEBUFFER,null)}function he(R,T,X){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let Y=T.depthTexture,q=Y&&Y.isDepthTexture?Y.type:null,ne=x(T.stencilBuffer,q),Ee=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Me=ie(T);F(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Me,ne,T.width,T.height):X?r.renderbufferStorageMultisample(r.RENDERBUFFER,Me,ne,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,ne,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ee,r.RENDERBUFFER,R)}else{let Y=T.textures;for(let q=0;q<Y.length;q++){let ne=Y[q],Ee=s.convert(ne.format,ne.colorSpace),Me=s.convert(ne.type),Ae=v(ne.internalFormat,Ee,Me,ne.colorSpace),Je=ie(T);X&&F(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Je,Ae,T.width,T.height):F(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Je,Ae,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Ae,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ie(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);let q=Y.__webglTexture,ne=ie(T);if(T.depthTexture.format===Fo)F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,q,0,ne):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,q,0);else if(T.depthTexture.format===Go)F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,q,0,ne):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Le(R){let T=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",q)};Y.addEventListener("dispose",q),T.__depthDisposeCallback=q}T.__boundDepthTexture=Y}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ie(T.__webglFramebuffer,R)}else if(X){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=r.createRenderbuffer(),he(T.__webglDepthbuffer[Y],R,!1);else{let q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,ne),r.framebufferRenderbuffer(r.FRAMEBUFFER,q,r.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),he(T.__webglDepthbuffer,R,!1);else{let Y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,q),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,q)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function J(R,T,X){let Y=n.get(R);T!==void 0&&ve(Y.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),X!==void 0&&Le(R)}function ce(R){let T=R.texture,X=n.get(R),Y=n.get(T);R.addEventListener("dispose",S);let q=R.textures,ne=R.isWebGLCubeRenderTarget===!0,Ee=q.length>1;if(Ee||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=T.version,o.memory.textures++),ne){X.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[Me]=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)X.__webglFramebuffer[Me][Ae]=r.createFramebuffer()}else X.__webglFramebuffer[Me]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)X.__webglFramebuffer[Me]=r.createFramebuffer()}else X.__webglFramebuffer=r.createFramebuffer();if(Ee)for(let Me=0,Ae=q.length;Me<Ae;Me++){let Je=n.get(q[Me]);Je.__webglTexture===void 0&&(Je.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&F(R)===!1){X.__webglMultisampledFramebuffer=r.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Me=0;Me<q.length;Me++){let Ae=q[Me];X.__webglColorRenderbuffer[Me]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,X.__webglColorRenderbuffer[Me]);let Je=s.convert(Ae.format,Ae.colorSpace),de=s.convert(Ae.type),be=v(Ae.internalFormat,Je,de,Ae.colorSpace,R.isXRRenderTarget===!0),qe=ie(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,qe,be,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Me,r.RENDERBUFFER,X.__webglColorRenderbuffer[Me])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=r.createRenderbuffer(),he(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ne){t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),ke(r.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)ve(X.__webglFramebuffer[Me][Ae],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ae);else ve(X.__webglFramebuffer[Me],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);p(T)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let Me=0,Ae=q.length;Me<Ae;Me++){let Je=q[Me],de=n.get(Je);t.bindTexture(r.TEXTURE_2D,de.__webglTexture),ke(r.TEXTURE_2D,Je),ve(X.__webglFramebuffer,R,Je,r.COLOR_ATTACHMENT0+Me,r.TEXTURE_2D,0),p(Je)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let Me=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Me=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Me,Y.__webglTexture),ke(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)ve(X.__webglFramebuffer[Ae],R,T,r.COLOR_ATTACHMENT0,Me,Ae);else ve(X.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,Me,0);p(T)&&m(Me),t.unbindTexture()}R.depthBuffer&&Le(R)}function B(R){let T=R.textures;for(let X=0,Y=T.length;X<Y;X++){let q=T[X];if(p(q)){let ne=y(R),Ee=n.get(q).__webglTexture;t.bindTexture(ne,Ee),m(ne),t.unbindTexture()}}}let V=[],P=[];function ge(R){if(R.samples>0){if(F(R)===!1){let T=R.textures,X=R.width,Y=R.height,q=r.COLOR_BUFFER_BIT,ne=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=n.get(R),Me=T.length>1;if(Me)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(q|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(q|=r.STENCIL_BUFFER_BIT)),Me){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let Je=n.get(T[Ae]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Je,0)}r.blitFramebuffer(0,0,X,Y,0,0,X,Y,q,r.NEAREST),l===!0&&(V.length=0,P.length=0,V.push(r.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.resolveDepthBuffer===!1&&(V.push(ne),P.push(ne),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,P)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,V))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Me)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let Je=n.get(T[Ae]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ee.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.TEXTURE_2D,Je,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function ie(R){return Math.min(i.maxSamples,R.samples)}function F(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Fe(R,T){let X=R.colorSpace,Y=R.format,q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Ko&&X!==jr&&(Ct.getTransfer(X)===zt?(Y!==di||q!==Tr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=H,this.setTexture3D=ee,this.setTextureCube=$,this.rebindTextures=J,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=F}function GS(r,e){function t(n,i=jr){let s,o=Ct.getTransfer(i);if(n===Tr)return r.UNSIGNED_BYTE;if(n===Td)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ed)return r.UNSIGNED_SHORT_5_5_5_1;if(n===O0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===U0)return r.BYTE;if(n===N0)return r.SHORT;if(n===Va)return r.UNSIGNED_SHORT;if(n===wd)return r.INT;if(n===Is)return r.UNSIGNED_INT;if(n===wi)return r.FLOAT;if(n===Pr)return r.HALF_FLOAT;if(n===F0)return r.ALPHA;if(n===z0)return r.RGB;if(n===di)return r.RGBA;if(n===B0)return r.LUMINANCE;if(n===k0)return r.LUMINANCE_ALPHA;if(n===Fo)return r.DEPTH_COMPONENT;if(n===Go)return r.DEPTH_STENCIL;if(n===Ad)return r.RED;if(n===Cd)return r.RED_INTEGER;if(n===V0)return r.RG;if(n===Rd)return r.RG_INTEGER;if(n===Pd)return r.RGBA_INTEGER;if(n===Sc||n===wc||n===Tc||n===Ec)if(o===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Sc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Sc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ec)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sf||n===of||n===af||n===lf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===sf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===of)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===af)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cf||n===uf||n===hf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===cf||n===uf)return o===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===hf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ff||n===df||n===pf||n===mf||n===gf||n===_f||n===xf||n===vf||n===yf||n===Mf||n===bf||n===Sf||n===wf||n===Tf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ff)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===df)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_f)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tf)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Ef||n===Af)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ac)return o===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ef)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Af)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===H0||n===Cf||n===Rf||n===Pf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ac)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Cf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ho?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var qf=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ht=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},WS={type:"move"},Fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(WS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},XS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qS=`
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

}`,Yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new jn,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:XS,fragmentShader:qS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends ss{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,g=null,_=new Yf,p=t.getContextAttributes(),m=null,y=null,v=[],x=[],E=new ae,w=null,S=new an;S.viewport=new en;let C=new an;C.viewport=new en;let b=[S,C],M=new qf,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=v[te];return fe===void 0&&(fe=new Fa,v[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=v[te];return fe===void 0&&(fe=new Fa,v[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=v[te];return fe===void 0&&(fe=new Fa,v[te]=fe),fe.getHandSpace()};function z(te){let fe=x.indexOf(te.inputSource);if(fe===-1)return;let ve=v[fe];ve!==void 0&&(ve.update(te.inputSource,te.frame,c||o),ve.dispatchEvent({type:te.type,data:te.inputSource}))}function G(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",j);for(let te=0;te<v.length;te++){let fe=x[te];fe!==null&&(x[te]=null,v[te].disconnect(fe))}I=null,N=null,_.reset(),e.setRenderTarget(m),h=null,f=null,d=null,i=null,y=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(te){if(i=te,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",G),i.addEventListener("inputsourceschange",j),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0){let fe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Qn(h.framebufferWidth,h.framebufferHeight,{format:di,type:Tr,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let fe=null,ve=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=p.stencil?Go:Fo,ve=p.stencil?Ho:Is);let Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};d=new XRWebGLBinding(i,t),f=d.createProjectionLayer(Ie),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Qn(f.textureWidth,f.textureHeight,{format:di,type:Tr,depthTexture:new Yo(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(te){for(let fe=0;fe<te.removed.length;fe++){let ve=te.removed[fe],he=x.indexOf(ve);he>=0&&(x[he]=null,v[he].disconnect(ve))}for(let fe=0;fe<te.added.length;fe++){let ve=te.added[fe],he=x.indexOf(ve);if(he===-1){for(let Le=0;Le<v.length;Le++)if(Le>=x.length){x.push(ve),he=Le;break}else if(x[Le]===null){x[Le]=ve,he=Le;break}if(he===-1)break}let Ie=v[he];Ie&&Ie.connect(ve)}}let H=new U,ee=new U;function $(te,fe,ve){H.setFromMatrixPosition(fe.matrixWorld),ee.setFromMatrixPosition(ve.matrixWorld);let he=H.distanceTo(ee),Ie=fe.projectionMatrix.elements,Le=ve.projectionMatrix.elements,J=Ie[14]/(Ie[10]-1),ce=Ie[14]/(Ie[10]+1),B=(Ie[9]+1)/Ie[5],V=(Ie[9]-1)/Ie[5],P=(Ie[8]-1)/Ie[0],ge=(Le[8]+1)/Le[0],ie=J*P,F=J*ge,pe=he/(-P+ge),Fe=pe*-P;if(fe.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(Fe),te.translateZ(pe),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Ie[10]===-1)te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{let ye=J+pe,R=ce+pe,T=ie-Fe,X=F+(he-Fe),Y=B*ce/R*ye,q=V*ce/R*ye;te.projectionMatrix.makePerspective(T,X,Y,q,ye,R),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function ue(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(i===null)return;let fe=te.near,ve=te.far;_.texture!==null&&(_.depthNear>0&&(fe=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),M.near=C.near=S.near=fe,M.far=C.far=S.far=ve,(I!==M.near||N!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,N=M.far),S.layers.mask=te.layers.mask|2,C.layers.mask=te.layers.mask|4,M.layers.mask=S.layers.mask|C.layers.mask;let he=te.parent,Ie=M.cameras;ue(M,he);for(let Le=0;Le<Ie.length;Le++)ue(Ie[Le],he);Ie.length===2?$(M,S,C):M.projectionMatrix.copy(S.projectionMatrix),L(te,M,he)};function L(te,fe,ve){ve===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(ve.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Df*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(te){l=te,f!==null&&(f.fixedFoveation=te),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=te)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let me=null;function ke(te,fe){if(u=fe.getViewerPose(c||o),g=fe,u!==null){let ve=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let he=!1;ve.length!==M.cameras.length&&(M.cameras.length=0,he=!0);for(let Le=0;Le<ve.length;Le++){let J=ve[Le],ce=null;if(h!==null)ce=h.getViewport(J);else{let V=d.getViewSubImage(f,J);ce=V.viewport,Le===0&&(e.setRenderTargetTextures(y,V.colorTexture,f.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(y))}let B=b[Le];B===void 0&&(B=new an,B.layers.enable(Le),B.viewport=new en,b[Le]=B),B.matrix.fromArray(J.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(J.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(ce.x,ce.y,ce.width,ce.height),Le===0&&(M.matrix.copy(B.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),he===!0&&M.cameras.push(B)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Le=d.getDepthInformation(ve[0]);Le&&Le.isValid&&Le.texture&&_.init(e,Le,i.renderState)}}for(let ve=0;ve<v.length;ve++){let he=x[ve],Ie=v[ve];he!==null&&Ie!==void 0&&Ie.update(he,fe,c||o)}me&&me(te,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}let rt=new Z0;rt.setAnimationLoop(ke),this.setAnimationLoop=function(te){me=te},this.dispose=function(){}}},Es=new ir,YS=new Pt;function $S(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,$0(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),d(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&h(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),v=y.envMap,x=y.envMapRotation;v&&(p.envMap.value=v,Es.copy(x),Es.x*=-1,Es.y*=-1,Es.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),p.envMapRotation.value.setFromMatrix4(YS.makeRotationFromEuler(Es)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ZS(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=i[y.id];x===void 0&&(g(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",p));let E=v.program;n.updateUBOMapping(y,E);let w=e.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function u(y){let v=d();y.__bindingPointIndex=v;let x=r.createBuffer(),E=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,E,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=i[y.id],x=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,S=x.length;w<S;w++){let C=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,M=C.length;b<M;b++){let I=C[b];if(h(I,w,b,E)===!0){let N=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],G=0;for(let j=0;j<z.length;j++){let H=z[j],ee=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,N+G,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,G),G+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,v,x,E){let w=y.value,S=v+"_"+x;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let C=E[S];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[S]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){let v=y.uniforms,x=0,E=16;for(let S=0,C=v.length;S<C;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,I=b.length;M<I;M++){let N=b[M],z=Array.isArray(N.value)?N.value:[N.value];for(let G=0,j=z.length;G<j;G++){let H=z[G],ee=_(H),$=x%E,ue=$%ee.boundary,L=$+ue;x+=ue,L!==0&&E-L<ee.storage&&(x+=E-L),N.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=ee.storage}}}let w=x%E;return w>0&&(x+=E-w),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Bc=class{constructor(e={}){let{canvas:t=Qv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=ts,this.toneMappingExposure=1;let x=this,E=!1,w=0,S=0,C=null,b=-1,M=null,I=new en,N=new en,z=null,G=new He(0),j=0,H=t.width,ee=t.height,$=1,ue=null,L=null,me=new en(0,0,H,ee),ke=new en(0,0,H,ee),rt=!1,te=new Ga,fe=!1,ve=!1,he=new Pt,Ie=new Pt,Le=new U,J=new en,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function V(){return C===null?$:1}let P=n;function ge(A,k){return t.getContext(A,k)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Te,!1),P===null){let k="webgl2";if(P=ge(k,A),P===null)throw ge(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ie,F,pe,Fe,ye,R,T,X,Y,q,ne,Ee,Me,Ae,Je,de,be,qe,Ye,De,et,tt,yt,O;function Re(){ie=new hb(P),ie.init(),tt=new GS(P,ie),F=new sb(P,ie,e,tt),pe=new kS(P,ie),F.reverseDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),Fe=new pb(P),ye=new AS,R=new HS(P,ie,pe,ye,F,tt,Fe),T=new ab(x),X=new ub(x),Y=new My(P),yt=new ib(P,Y),q=new fb(P,Y,Fe,yt),ne=new gb(P,q,Y,Fe),Ye=new mb(P,F,R),de=new ob(ye),Ee=new ES(x,T,X,ie,F,yt,de),Me=new $S(x,ye),Ae=new RS,Je=new NS(ie),qe=new nb(x,T,X,pe,ne,h,l),be=new zS(x,ne,F),O=new ZS(P,Fe,F,pe),De=new rb(P,ie,Fe),et=new db(P,ie,Fe),Fe.programs=Ee.programs,x.capabilities=F,x.extensions=ie,x.properties=ye,x.renderLists=Ae,x.shadowMap=be,x.state=pe,x.info=Fe}Re();let Q=new $f(x,P);this.xr=Q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=ie.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ie.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(A){A!==void 0&&($=A,this.setSize(H,ee,!1))},this.getSize=function(A){return A.set(H,ee)},this.setSize=function(A,k,Z=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,ee=k,t.width=Math.floor(A*$),t.height=Math.floor(k*$),Z===!0&&(t.style.width=A+"px",t.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(H*$,ee*$).floor()},this.setDrawingBufferSize=function(A,k,Z){H=A,ee=k,$=Z,t.width=Math.floor(A*Z),t.height=Math.floor(k*Z),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(me)},this.setViewport=function(A,k,Z,K){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,k,Z,K),pe.viewport(I.copy(me).multiplyScalar($).round())},this.getScissor=function(A){return A.copy(ke)},this.setScissor=function(A,k,Z,K){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,k,Z,K),pe.scissor(N.copy(ke).multiplyScalar($).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(A){pe.setScissorTest(rt=A)},this.setOpaqueSort=function(A){ue=A},this.setTransparentSort=function(A){L=A},this.getClearColor=function(A){return A.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor.apply(qe,arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha.apply(qe,arguments)},this.clear=function(A=!0,k=!0,Z=!0){let K=0;if(A){let W=!1;if(C!==null){let _e=C.texture.format;W=_e===Pd||_e===Rd||_e===Cd}if(W){let _e=C.texture.type,xe=_e===Tr||_e===Is||_e===Va||_e===Ho||_e===Td||_e===Ed,Pe=qe.getClearColor(),ze=qe.getClearAlpha(),Be=Pe.r,Qe=Pe.g,Ne=Pe.b;xe?(g[0]=Be,g[1]=Qe,g[2]=Ne,g[3]=ze,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Be,_[1]=Qe,_[2]=Ne,_[3]=ze,P.clearBufferiv(P.COLOR,0,_))}else K|=P.COLOR_BUFFER_BIT}k&&(K|=P.DEPTH_BUFFER_BIT),Z&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ae.dispose(),Je.dispose(),ye.dispose(),T.dispose(),X.dispose(),ne.dispose(),yt.dispose(),O.dispose(),Ee.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",D),Q.removeEventListener("sessionend",se),oe.stop()};function re(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Fe.autoReset,k=be.enabled,Z=be.autoUpdate,K=be.needsUpdate,W=be.type;Re(),Fe.autoReset=A,be.enabled=k,be.autoUpdate=Z,be.needsUpdate=K,be.type=W}function Te(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){let k=A.target;k.removeEventListener("dispose",it),Tt(k)}function Tt(A){Xt(A),ye.remove(A)}function Xt(A){let k=ye.get(A).programs;k!==void 0&&(k.forEach(function(Z){Ee.releaseProgram(Z)}),A.isShaderMaterial&&Ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,Z,K,W,_e){k===null&&(k=ce);let xe=W.isMesh&&W.matrixWorld.determinant()<0,Pe=on(A,k,Z,K,W);pe.setMaterial(K,xe);let ze=Z.index,Be=1;if(K.wireframe===!0){if(ze=q.getWireframeAttribute(Z),ze===void 0)return;Be=2}let Qe=Z.drawRange,Ne=Z.attributes.position,lt=Qe.start*Be,Mt=(Qe.start+Qe.count)*Be;_e!==null&&(lt=Math.max(lt,_e.start*Be),Mt=Math.min(Mt,(_e.start+_e.count)*Be)),ze!==null?(lt=Math.max(lt,0),Mt=Math.min(Mt,ze.count)):Ne!=null&&(lt=Math.max(lt,0),Mt=Math.min(Mt,Ne.count));let At=Mt-lt;if(At<0||At===1/0)return;yt.setup(W,K,Pe,Z,ze);let un,Lt=De;if(ze!==null&&(un=Y.get(ze),Lt=et,Lt.setIndex(un)),W.isMesh)K.wireframe===!0?(pe.setLineWidth(K.wireframeLinewidth*V()),Lt.setMode(P.LINES)):Lt.setMode(P.TRIANGLES);else if(W.isLine){let Ke=K.linewidth;Ke===void 0&&(Ke=1),pe.setLineWidth(Ke*V()),W.isLineSegments?Lt.setMode(P.LINES):W.isLineLoop?Lt.setMode(P.LINE_LOOP):Lt.setMode(P.LINE_STRIP)}else W.isPoints?Lt.setMode(P.POINTS):W.isSprite&&Lt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Lt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ke=W._multiDrawStarts,pr=W._multiDrawCounts,Dt=W._multiDrawCount,Oi=ze?Y.get(ze).bytesPerElement:1,po=ye.get(K).currentProgram.getUniforms();for(let ui=0;ui<Dt;ui++)po.setValue(P,"_gl_DrawID",ui),Lt.render(Ke[ui]/Oi,pr[ui])}else if(W.isInstancedMesh)Lt.renderInstances(lt,At,W.count);else if(Z.isInstancedBufferGeometry){let Ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,pr=Math.min(Z.instanceCount,Ke);Lt.renderInstances(lt,At,pr)}else Lt.render(lt,At)};function Ue(A,k,Z){A.transparent===!0&&A.side===En&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,at(A,k,Z),A.side=is,A.needsUpdate=!0,at(A,k,Z),A.side=En):at(A,k,Z)}this.compile=function(A,k,Z=null){Z===null&&(Z=A),m=Je.get(Z),m.init(k),v.push(m),Z.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),A!==Z&&A.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let K=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _e=W.material;if(_e)if(Array.isArray(_e))for(let xe=0;xe<_e.length;xe++){let Pe=_e[xe];Ue(Pe,Z,W),K.add(Pe)}else Ue(_e,Z,W),K.add(_e)}),v.pop(),m=null,K},this.compileAsync=function(A,k,Z=null){let K=this.compile(A,k,Z);return new Promise(W=>{function _e(){if(K.forEach(function(xe){ye.get(xe).currentProgram.isReady()&&K.delete(xe)}),K.size===0){W(A);return}setTimeout(_e,10)}ie.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let We=null;function ct(A){We&&We(A)}function D(){oe.stop()}function se(){oe.start()}let oe=new Z0;oe.setAnimationLoop(ct),typeof self<"u"&&oe.setContext(self),this.setAnimationLoop=function(A){We=A,Q.setAnimationLoop(A),A===null?oe.stop():oe.start()},Q.addEventListener("sessionstart",D),Q.addEventListener("sessionend",se),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(k),k=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,k,C),m=Je.get(A,v.length),m.init(k),v.push(m),Ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),te.setFromProjectionMatrix(Ie),ve=this.localClippingEnabled,fe=de.init(this.clippingPlanes,ve),p=Ae.get(A,y.length),p.init(),y.push(p),Q.enabled===!0&&Q.isPresenting===!0){let _e=x.xr.getDepthSensingMesh();_e!==null&&Ce(_e,k,-1/0,x.sortObjects)}Ce(A,k,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(ue,L),B=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,B&&qe.addToRenderList(p,A),this.info.render.frame++,fe===!0&&de.beginShadows();let Z=m.state.shadowsArray;be.render(Z,A,k),fe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=p.opaque,W=p.transmissive;if(m.setupLights(),k.isArrayCamera){let _e=k.cameras;if(W.length>0)for(let xe=0,Pe=_e.length;xe<Pe;xe++){let ze=_e[xe];Ve(K,W,A,ze)}B&&qe.render(A);for(let xe=0,Pe=_e.length;xe<Pe;xe++){let ze=_e[xe];$e(p,A,ze,ze.viewport)}}else W.length>0&&Ve(K,W,A,k),B&&qe.render(A),$e(p,A,k);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,k),yt.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],fe===!0&&de.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Ce(A,k,Z,K){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||te.intersectsSprite(A)){K&&J.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ie);let xe=ne.update(A),Pe=A.material;Pe.visible&&p.push(A,xe,Pe,Z,J.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||te.intersectsObject(A))){let xe=ne.update(A),Pe=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),J.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),J.copy(xe.boundingSphere.center)),J.applyMatrix4(A.matrixWorld).applyMatrix4(Ie)),Array.isArray(Pe)){let ze=xe.groups;for(let Be=0,Qe=ze.length;Be<Qe;Be++){let Ne=ze[Be],lt=Pe[Ne.materialIndex];lt&&lt.visible&&p.push(A,xe,lt,Z,J.z,Ne)}}else Pe.visible&&p.push(A,xe,Pe,Z,J.z,null)}}let _e=A.children;for(let xe=0,Pe=_e.length;xe<Pe;xe++)Ce(_e[xe],k,Z,K)}function $e(A,k,Z,K){let W=A.opaque,_e=A.transmissive,xe=A.transparent;m.setupLightsView(Z),fe===!0&&de.setGlobalState(x.clippingPlanes,Z),K&&pe.viewport(I.copy(K)),W.length>0&&Ze(W,k,Z),_e.length>0&&Ze(_e,k,Z),xe.length>0&&Ze(xe,k,Z),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ve(A,k,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new Qn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Pr:Tr,minFilter:ki,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));let _e=m.state.transmissionRenderTarget[K.id],xe=K.viewport||I;_e.setSize(xe.z,xe.w);let Pe=x.getRenderTarget();x.setRenderTarget(_e),x.getClearColor(G),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),B&&qe.render(Z);let ze=x.toneMapping;x.toneMapping=ts;let Be=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),fe===!0&&de.setGlobalState(x.clippingPlanes,K),Ze(A,Z,K),R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ne=0,lt=k.length;Ne<lt;Ne++){let Mt=k[Ne],At=Mt.object,un=Mt.geometry,Lt=Mt.material,Ke=Mt.group;if(Lt.side===En&&At.layers.test(K.layers)){let pr=Lt.side;Lt.side=Ln,Lt.needsUpdate=!0,ft(At,Z,K,un,Lt,Ke),Lt.side=pr,Lt.needsUpdate=!0,Qe=!0}}Qe===!0&&(R.updateMultisampleRenderTarget(_e),R.updateRenderTargetMipmap(_e))}x.setRenderTarget(Pe),x.setClearColor(G,j),Be!==void 0&&(K.viewport=Be),x.toneMapping=ze}function Ze(A,k,Z){let K=k.isScene===!0?k.overrideMaterial:null;for(let W=0,_e=A.length;W<_e;W++){let xe=A[W],Pe=xe.object,ze=xe.geometry,Be=K===null?xe.material:K,Qe=xe.group;Pe.layers.test(Z.layers)&&ft(Pe,k,Z,ze,Be,Qe)}}function ft(A,k,Z,K,W,_e){A.onBeforeRender(x,k,Z,K,W,_e),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(x,k,Z,K,A,_e),W.transparent===!0&&W.side===En&&W.forceSinglePass===!1?(W.side=Ln,W.needsUpdate=!0,x.renderBufferDirect(Z,k,K,W,A,_e),W.side=is,W.needsUpdate=!0,x.renderBufferDirect(Z,k,K,W,A,_e),W.side=En):x.renderBufferDirect(Z,k,K,W,A,_e),A.onAfterRender(x,k,Z,K,W,_e)}function at(A,k,Z){k.isScene!==!0&&(k=ce);let K=ye.get(A),W=m.state.lights,_e=m.state.shadowsArray,xe=W.state.version,Pe=Ee.getParameters(A,W.state,_e,k,Z),ze=Ee.getProgramCacheKey(Pe),Be=K.programs;K.environment=A.isMeshStandardMaterial?k.environment:null,K.fog=k.fog,K.envMap=(A.isMeshStandardMaterial?X:T).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",it),Be=new Map,K.programs=Be);let Qe=Be.get(ze);if(Qe!==void 0){if(K.currentProgram===Qe&&K.lightsStateVersion===xe)return st(A,Pe),Qe}else Pe.uniforms=Ee.getUniforms(A),A.onBeforeCompile(Pe,x),Qe=Ee.acquireProgram(Pe,ze),Be.set(ze,Qe),K.uniforms=Pe.uniforms;let Ne=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=de.uniform),st(A,Pe),K.needsLights=Qt(A),K.lightsStateVersion=xe,K.needsLights&&(Ne.ambientLightColor.value=W.state.ambient,Ne.lightProbe.value=W.state.probe,Ne.directionalLights.value=W.state.directional,Ne.directionalLightShadows.value=W.state.directionalShadow,Ne.spotLights.value=W.state.spot,Ne.spotLightShadows.value=W.state.spotShadow,Ne.rectAreaLights.value=W.state.rectArea,Ne.ltc_1.value=W.state.rectAreaLTC1,Ne.ltc_2.value=W.state.rectAreaLTC2,Ne.pointLights.value=W.state.point,Ne.pointLightShadows.value=W.state.pointShadow,Ne.hemisphereLights.value=W.state.hemi,Ne.directionalShadowMap.value=W.state.directionalShadowMap,Ne.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ne.spotShadowMap.value=W.state.spotShadowMap,Ne.spotLightMatrix.value=W.state.spotLightMatrix,Ne.spotLightMap.value=W.state.spotLightMap,Ne.pointShadowMap.value=W.state.pointShadowMap,Ne.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=Qe,K.uniformsList=null,Qe}function nt(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Bo.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function st(A,k){let Z=ye.get(A);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function on(A,k,Z,K,W){k.isScene!==!0&&(k=ce),R.resetTextureUnits();let _e=k.fog,xe=K.isMeshStandardMaterial?k.environment:null,Pe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ko,ze=(K.isMeshStandardMaterial?X:T).get(K.envMap||xe),Be=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Qe=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ne=!!Z.morphAttributes.position,lt=!!Z.morphAttributes.normal,Mt=!!Z.morphAttributes.color,At=ts;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(At=x.toneMapping);let un=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Lt=un!==void 0?un.length:0,Ke=ye.get(K),pr=m.state.lights;if(fe===!0&&(ve===!0||A!==M)){let Mi=A===M&&K.id===b;de.setState(K,A,Mi)}let Dt=!1;K.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==pr.state.version||Ke.outputColorSpace!==Pe||W.isBatchedMesh&&Ke.batching===!1||!W.isBatchedMesh&&Ke.batching===!0||W.isBatchedMesh&&Ke.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ke.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ke.instancing===!1||!W.isInstancedMesh&&Ke.instancing===!0||W.isSkinnedMesh&&Ke.skinning===!1||!W.isSkinnedMesh&&Ke.skinning===!0||W.isInstancedMesh&&Ke.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ke.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ke.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ke.instancingMorph===!1&&W.morphTexture!==null||Ke.envMap!==ze||K.fog===!0&&Ke.fog!==_e||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==de.numPlanes||Ke.numIntersection!==de.numIntersection)||Ke.vertexAlphas!==Be||Ke.vertexTangents!==Qe||Ke.morphTargets!==Ne||Ke.morphNormals!==lt||Ke.morphColors!==Mt||Ke.toneMapping!==At||Ke.morphTargetsCount!==Lt)&&(Dt=!0):(Dt=!0,Ke.__version=K.version);let Oi=Ke.currentProgram;Dt===!0&&(Oi=at(K,k,W));let po=!1,ui=!1,wa=!1,Gt=Oi.getUniforms(),er=Ke.uniforms;if(pe.useProgram(Oi.program)&&(po=!0,ui=!0,wa=!0),K.id!==b&&(b=K.id,ui=!0),po||M!==A){pe.buffers.depth.getReversed()?(he.copy(A.projectionMatrix),ty(he),ny(he),Gt.setValue(P,"projectionMatrix",he)):Gt.setValue(P,"projectionMatrix",A.projectionMatrix),Gt.setValue(P,"viewMatrix",A.matrixWorldInverse);let Wr=Gt.map.cameraPosition;Wr!==void 0&&Wr.setValue(P,Le.setFromMatrixPosition(A.matrixWorld)),F.logarithmicDepthBuffer&&Gt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Gt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,ui=!0,wa=!0)}if(W.isSkinnedMesh){Gt.setOptional(P,W,"bindMatrix"),Gt.setOptional(P,W,"bindMatrixInverse");let Mi=W.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),Gt.setValue(P,"boneTexture",Mi.boneTexture,R))}W.isBatchedMesh&&(Gt.setOptional(P,W,"batchingTexture"),Gt.setValue(P,"batchingTexture",W._matricesTexture,R),Gt.setOptional(P,W,"batchingIdTexture"),Gt.setValue(P,"batchingIdTexture",W._indirectTexture,R),Gt.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&Gt.setValue(P,"batchingColorTexture",W._colorsTexture,R));let Ta=Z.morphAttributes;if((Ta.position!==void 0||Ta.normal!==void 0||Ta.color!==void 0)&&Ye.update(W,Z,Oi),(ui||Ke.receiveShadow!==W.receiveShadow)&&(Ke.receiveShadow=W.receiveShadow,Gt.setValue(P,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(er.envMap.value=ze,er.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&k.environment!==null&&(er.envMapIntensity.value=k.environmentIntensity),ui&&(Gt.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ke.needsLights&&Et(er,wa),_e&&K.fog===!0&&Me.refreshFogUniforms(er,_e),Me.refreshMaterialUniforms(er,K,$,ee,m.state.transmissionRenderTarget[A.id]),Bo.upload(P,nt(Ke),er,R)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Bo.upload(P,nt(Ke),er,R),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Gt.setValue(P,"center",W.center),Gt.setValue(P,"modelViewMatrix",W.modelViewMatrix),Gt.setValue(P,"normalMatrix",W.normalMatrix),Gt.setValue(P,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Mi=K.uniformsGroups;for(let Wr=0,Xr=Mi.length;Wr<Xr;Wr++){let ym=Mi[Wr];O.update(ym,Oi),O.bind(ym,Oi)}}return Oi}function Et(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Qt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,k,Z){ye.get(A.texture).__webglTexture=k,ye.get(A.depthTexture).__webglTexture=Z;let K=ye.get(A);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){let Z=ye.get(A);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,Z=0){C=A,w=k,S=Z;let K=!0,W=null,_e=!1,xe=!1;if(A){let ze=ye.get(A);if(ze.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(ze.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(ze.__hasExternalTextures)R.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ne=A.depthTexture;if(ze.__boundDepthTexture!==Ne){if(Ne!==null&&ye.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(xe=!0);let Qe=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[k])?W=Qe[k][Z]:W=Qe[k],_e=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?W=ye.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?W=Qe[Z]:W=Qe,I.copy(A.viewport),N.copy(A.scissor),z=A.scissorTest}else I.copy(me).multiplyScalar($).floor(),N.copy(ke).multiplyScalar($).floor(),z=rt;if(pe.bindFramebuffer(P.FRAMEBUFFER,W)&&K&&pe.drawBuffers(A,W),pe.viewport(I),pe.scissor(N),pe.setScissorTest(z),_e){let ze=ye.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,ze.__webglTexture,Z)}else if(xe){let ze=ye.get(A.texture),Be=k||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ze.__webglTexture,Z||0,Be)}b=-1},this.readRenderTargetPixels=function(A,k,Z,K,W,_e,xe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){pe.bindFramebuffer(P.FRAMEBUFFER,Pe);try{let ze=A.texture,Be=ze.format,Qe=ze.type;if(!F.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-K&&Z>=0&&Z<=A.height-W&&P.readPixels(k,Z,K,W,tt.convert(Be),tt.convert(Qe),_e)}finally{let ze=C!==null?ye.get(C).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,k,Z,K,W,_e,xe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){let ze=A.texture,Be=ze.format,Qe=ze.type;if(!F.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=A.width-K&&Z>=0&&Z<=A.height-W){pe.bindFramebuffer(P.FRAMEBUFFER,Pe);let Ne=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ne),P.bufferData(P.PIXEL_PACK_BUFFER,_e.byteLength,P.STREAM_READ),P.readPixels(k,Z,K,W,tt.convert(Be),tt.convert(Qe),0);let lt=C!==null?ye.get(C).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,lt);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ey(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ne),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,_e),P.deleteBuffer(Ne),P.deleteSync(Mt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,k=null,Z=0){A.isTexture!==!0&&(Na("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,A=arguments[1]);let K=Math.pow(2,-Z),W=Math.floor(A.image.width*K),_e=Math.floor(A.image.height*K),xe=k!==null?k.x:0,Pe=k!==null?k.y:0;R.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,xe,Pe,W,_e),pe.unbindTexture()},this.copyTextureToTexture=function(A,k,Z=null,K=null,W=0){A.isTexture!==!0&&(Na("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,A=arguments[1],k=arguments[2],W=arguments[3]||0,Z=null);let _e,xe,Pe,ze,Be,Qe,Ne,lt,Mt,At=A.isCompressedTexture?A.mipmaps[W]:A.image;Z!==null?(_e=Z.max.x-Z.min.x,xe=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,ze=Z.min.x,Be=Z.min.y,Qe=Z.isBox3?Z.min.z:0):(_e=At.width,xe=At.height,Pe=At.depth||1,ze=0,Be=0,Qe=0),K!==null?(Ne=K.x,lt=K.y,Mt=K.z):(Ne=0,lt=0,Mt=0);let un=tt.convert(k.format),Lt=tt.convert(k.type),Ke;k.isData3DTexture?(R.setTexture3D(k,0),Ke=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),Ke=P.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),Ke=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);let pr=P.getParameter(P.UNPACK_ROW_LENGTH),Dt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Oi=P.getParameter(P.UNPACK_SKIP_PIXELS),po=P.getParameter(P.UNPACK_SKIP_ROWS),ui=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,At.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,Be),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Qe);let wa=A.isDataArrayTexture||A.isData3DTexture,Gt=k.isDataArrayTexture||k.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let er=ye.get(A),Ta=ye.get(k),Mi=ye.get(er.__renderTarget),Wr=ye.get(Ta.__renderTarget);pe.bindFramebuffer(P.READ_FRAMEBUFFER,Mi.__webglFramebuffer),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Wr.__webglFramebuffer);for(let Xr=0;Xr<Pe;Xr++)wa&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,W,Qe+Xr),A.isDepthTexture?(Gt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(k).__webglTexture,W,Mt+Xr),P.blitFramebuffer(ze,Be,_e,xe,Ne,lt,_e,xe,P.DEPTH_BUFFER_BIT,P.NEAREST)):Gt?P.copyTexSubImage3D(Ke,W,Ne,lt,Mt+Xr,ze,Be,_e,xe):P.copyTexSubImage2D(Ke,W,Ne,lt,Mt+Xr,ze,Be,_e,xe);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Gt?A.isDataTexture||A.isData3DTexture?P.texSubImage3D(Ke,W,Ne,lt,Mt,_e,xe,Pe,un,Lt,At.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(Ke,W,Ne,lt,Mt,_e,xe,Pe,un,At.data):P.texSubImage3D(Ke,W,Ne,lt,Mt,_e,xe,Pe,un,Lt,At):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,W,Ne,lt,_e,xe,un,Lt,At.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,W,Ne,lt,At.width,At.height,un,At.data):P.texSubImage2D(P.TEXTURE_2D,W,Ne,lt,_e,xe,un,Lt,At);P.pixelStorei(P.UNPACK_ROW_LENGTH,pr),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Dt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oi),P.pixelStorei(P.UNPACK_SKIP_ROWS,po),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ui),W===0&&k.generateMipmaps&&P.generateMipmap(Ke),pe.unbindTexture()},this.copyTextureToTexture3D=function(A,k,Z=null,K=null,W=0){return A.isTexture!==!0&&(Na("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,K=arguments[1]||null,A=arguments[2],k=arguments[3],W=arguments[4]||0),Na('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,Z,K,W)},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){w=0,S=0,C=null,pe.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var kc=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vn=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lf,this.updateRanges=[],this.version=0,this.uuid=Sr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new U,Xa=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=nr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=nr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=nr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=nr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=nr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),i=Bt(i,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qa=class extends Er{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ro,Pa=new U,Po=new U,Io=new U,Lo=new ae,Ia=new ae,eg=new Pt,mc=new U,La=new U,gc=new U,v0=new ae,Vh=new ae,y0=new ae,Hc=class extends tn{constructor(e=new qa){if(super(),this.isSprite=!0,this.type="Sprite",Ro===void 0){Ro=new Vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vc(t,5);Ro.setIndex([0,1,2,0,2,3]),Ro.setAttribute("position",new Xa(n,3,0,!1)),Ro.setAttribute("uv",new Xa(n,2,3,!1))}this.geometry=Ro,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Po.setFromMatrixScale(this.matrixWorld),eg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Io.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Po.multiplyScalar(-Io.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;_c(mc.set(-.5,-.5,0),Io,o,Po,i,s),_c(La.set(.5,-.5,0),Io,o,Po,i,s),_c(gc.set(.5,.5,0),Io,o,Po,i,s),v0.set(0,0),Vh.set(1,0),y0.set(1,1);let a=e.ray.intersectTriangle(mc,La,gc,!1,Pa);if(a===null&&(_c(La.set(-.5,.5,0),Io,o,Po,i,s),Vh.set(0,1),a=e.ray.intersectTriangle(mc,gc,La,!1,Pa),a===null))return;let l=e.ray.origin.distanceTo(Pa);l<e.near||l>e.far||t.push({distance:l,point:Pa.clone(),uv:Qr.getInterpolation(Pa,mc,La,gc,v0,Vh,y0,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _c(r,e,t,n,i,s){Lo.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ia.x=s*Lo.x-i*Lo.y,Ia.y=i*Lo.x+s*Lo.y):Ia.copy(Lo),r.copy(e),r.x+=Ia.x,r.y+=Ia.y,r.applyMatrix4(eg)}var os=class extends jn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=pi,u=pi,d,f){super(null,o,a,l,c,u,i,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ya=class extends Nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Do=new Pt,M0=new Pt,xc=[],b0=new mi,JS=new Pt,Da=new ut,Ua=new ti,Ar=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,JS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Do),b0.copy(e.boundingBox).applyMatrix4(Do),this.boundingBox.union(b0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Do),Ua.copy(e.boundingSphere).applyMatrix4(Do),this.boundingSphere.union(Ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),e.ray.intersectsSphere(Ua)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Do),M0.multiplyMatrices(n,Do),Da.matrixWorld=M0,Da.raycast(e,xc);for(let o=0,a=xc.length;o<a;o++){let l=xc[o];l.instanceId=s,l.object=this,t.push(l)}xc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(i*this.count),i,this.count,Ad,wi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cr=class extends jn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],f=n[i+1]-u,h=(o-u)/f;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new ae:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,i=[],s=[],o=[],a=new U,l=new Pt;for(let h=0;h<=e;h++){let g=h/e;i[h]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Mn(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(Mn(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],h*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},$a=class extends Ti{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zf=class extends $a{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dd(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,i(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var vc=new U,Hh=new Dd,Gh=new Dd,Wh=new Dd,Jf=class extends Ti{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(vc.subVectors(i[0],i[1]).add(i[0]),c=vc);let d=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(vc.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=vc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Hh.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,_,p),Gh.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,_,p),Wh.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Gh.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Wh.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Hh.calc(l),Gh.calc(l),Wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function S0(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function KS(r,e){let t=1-r;return t*t*e}function jS(r,e){return 2*(1-r)*r*e}function QS(r,e){return r*r*e}function za(r,e,t,n){return KS(r,e)+jS(r,t)+QS(r,n)}function ew(r,e){let t=1-r;return t*t*t*e}function tw(r,e){let t=1-r;return 3*t*t*r*e}function nw(r,e){return 3*(1-r)*r*r*e}function iw(r,e){return r*r*r*e}function Ba(r,e,t,n,i){return ew(r,e)+tw(r,t)+nw(r,n)+iw(r,i)}var Gc=class extends Ti{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ba(e,i.x,s.x,o.x,a.x),Ba(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kf=class extends Ti{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ba(e,i.x,s.x,o.x,a.x),Ba(e,i.y,s.y,o.y,a.y),Ba(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends Ti{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jf=class extends Ti{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends Ti{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(za(e,i.x,s.x,o.x),za(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qf=class extends Ti{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(za(e,i.x,s.x,o.x),za(e,i.y,s.y,o.y),za(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(S0(a,l.x,c.x,u.x,d.x),S0(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ae().fromArray(i))}return this}},ed=Object.freeze({__proto__:null,ArcCurve:Zf,CatmullRomCurve3:Jf,CubicBezierCurve:Gc,CubicBezierCurve3:Kf,EllipseCurve:$a,LineCurve:Wc,LineCurve3:jf,QuadraticBezierCurve:Xc,QuadraticBezierCurve3:Qf,SplineCurve:qc}),td=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ed[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ed[i.type]().fromJSON(i))}return this}},Yc=class extends td{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wc(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Xc(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Gc(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new $a(e,t,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$o=class r extends Vt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Mn(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,d=new U,f=new ae,h=new U,g=new U,_=new U,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,h.x=m*1,h.y=-p,h.z=m*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,h.x=m*1,h.y=-p,h.z=m*0,g.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(g)}for(let y=0;y<=t;y++){let v=n+y*u*i,x=Math.sin(v),E=Math.cos(v);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*x,d.y=e[w].y,d.z=e[w].x*E,o.push(d.x,d.y,d.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);let S=l[3*w+0]*x,C=l[3*w+1],b=l[3*w+0]*E;c.push(S,C,b)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let x=v+y*e.length,E=x,w=x+e.length,S=x+e.length+1,C=x+1;s.push(E,w,C),s.push(S,C,w)}this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var $c=class r extends Vt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new U,u=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=n+d/t*i;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ds=class r extends Vt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],d=[],f=[],h=[],g=0,_=[],p=n/2,m=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(h,2));function y(){let x=new U,E=new U,w=0,S=(t-e)/n;for(let C=0;C<=s;C++){let b=[],M=C/s,I=M*(t-e)+e;for(let N=0;N<=i;N++){let z=N/i,G=z*l+a,j=Math.sin(G),H=Math.cos(G);E.x=I*j,E.y=-M*n+p,E.z=I*H,d.push(E.x,E.y,E.z),x.set(j,S,H).normalize(),f.push(x.x,x.y,x.z),h.push(z,1-M),b.push(g++)}_.push(b)}for(let C=0;C<i;C++)for(let b=0;b<s;b++){let M=_[b][C],I=_[b+1][C],N=_[b+1][C+1],z=_[b][C+1];(e>0||b!==0)&&(u.push(M,I,z),w+=3),(t>0||b!==s-1)&&(u.push(I,N,z),w+=3)}c.addGroup(m,w,0),m+=w}function v(x){let E=g,w=new ae,S=new U,C=0,b=x===!0?e:t,M=x===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,p*M,0),f.push(0,M,0),h.push(.5,.5),g++;let I=g;for(let N=0;N<=i;N++){let G=N/i*l+a,j=Math.cos(G),H=Math.sin(G);S.x=b*H,S.y=p*M,S.z=b*j,d.push(S.x,S.y,S.z),f.push(0,M,0),w.x=j*.5+.5,w.y=H*.5*M+.5,h.push(w.x,w.y),g++}for(let N=0;N<i;N++){let z=E+N,G=I+N;x===!0?u.push(G,G+1,z):u.push(G+1,G,z),C+=3}c.addGroup(m,C,x===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nd=class r extends Vt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new U,x=new U,E=new U;for(let w=0;w<t.length;w+=3)h(t[w+0],v),h(t[w+1],x),h(t[w+2],E),l(v,x,E,y)}function l(y,v,x,E){let w=E+1,S=[];for(let C=0;C<=w;C++){S[C]=[];let b=y.clone().lerp(x,C/w),M=v.clone().lerp(x,C/w),I=w-C;for(let N=0;N<=I;N++)N===0&&C===w?S[C][N]=b:S[C][N]=b.clone().lerp(M,N/I)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(S[C][M+1]),f(S[C+1][M]),f(S[C][M])):(f(S[C][M+1]),f(S[C+1][M+1]),f(S[C+1][M]))}}function c(y){let v=new U;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(y),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function u(){let y=new U;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let x=p(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;o.push(x,1-E)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],x=o[y+2],E=o[y+4],w=Math.max(v,x,E),S=Math.min(v,x,E);w>.9&&S<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function h(y,v){let x=y*3;v.x=e[x+0],v.y=e[x+1],v.z=e[x+2]}function g(){let y=new U,v=new U,x=new U,E=new U,w=new ae,S=new ae,C=new ae;for(let b=0,M=0;b<s.length;b+=9,M+=6){y.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),w.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(y).add(v).add(x).divideScalar(3);let I=p(E);_(w,M+0,y,I),_(S,M+2,v,I),_(C,M+4,x,I)}}function _(y,v,x,E){E<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=E/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var Us=class extends Yc{constructor(e){super(e),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Yc().fromJSON(i))}return this}},rw={triangulate:function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=tg(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,d,f,h;if(n&&(s=cw(r,e,s,t)),r.length>80*t){a=c=r[0],l=u=r[1];for(let g=t;g<i;g+=t)d=r[g],f=r[g+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>u&&(u=f);h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return Za(s,o,t,a,l,h,0),o}};function tg(r,e,t,n,i){let s,o;if(i===yw(r,e,t,n)>0)for(s=e;s<t;s+=n)o=w0(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=w0(s,r[s],r[s+1],o);return o&&nu(o,o.next)&&(Ka(o),o=o.next),o}function Ns(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(nu(t,t.next)||$t(t.prev,t,t.next)===0)){if(Ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Za(r,e,t,n,i,s,o){if(!r)return;!o&&s&&pw(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?ow(r,n,i,s):sw(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Ka(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=aw(Ns(r),e,t),Za(r,e,t,n,i,s,2)):o===2&&lw(r,e,t,n,i,s):Za(Ns(r),e,t,n,i,s,1);break}}}function sw(r){let e=r.prev,t=r,n=r.next;if($t(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,h=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=h&&No(i,a,s,l,o,c,g.x,g.y)&&$t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ow(r,e,t,n){let i=r.prev,s=r,o=r.next;if($t(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,d=s.y,f=o.y,h=a<l?a<c?a:c:l<c?l:c,g=u<d?u<f?u:f:d<f?d:f,_=a>l?a>c?a:c:l>c?l:c,p=u>d?u>f?u:f:d>f?d:f,m=id(h,g,e,t,n),y=id(_,p,e,t,n),v=r.prevZ,x=r.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=h&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&No(a,u,l,d,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=h&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&No(a,u,l,d,c,f,x.x,x.y)&&$t(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=h&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&No(a,u,l,d,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=h&&x.x<=_&&x.y>=g&&x.y<=p&&x!==i&&x!==o&&No(a,u,l,d,c,f,x.x,x.y)&&$t(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function aw(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!nu(i,s)&&ng(i,n,n.next,s)&&Ja(i,s)&&Ja(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Ka(n),Ka(n.next),n=r=s),n=n.next}while(n!==r);return Ns(n)}function lw(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_w(o,a)){let l=ig(o,a);o=Ns(o,o.next),l=Ns(l,l.next),Za(o,e,t,n,i,s,0),Za(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function cw(r,e,t,n){let i=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=tg(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(gw(c));for(i.sort(uw),s=0;s<i.length;s++)t=hw(i[s],t);return t}function uw(r,e){return r.x-e.x}function hw(r,e){let t=fw(r,e);if(!t)return e;let n=ig(t,r);return Ns(n,n.next),Ns(t,t.next)}function fw(r,e){let t=e,n=-1/0,i,s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,i=t.x<t.next.x?t:t.next,f===s))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,d;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&No(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(s-t.x),Ja(t,r)&&(d<u||d===u&&(t.x>i.x||t.x===i.x&&dw(i,t)))&&(i=t,u=d)),t=t.next;while(t!==a);return i}function dw(r,e){return $t(r.prev,r,e.prev)<0&&$t(e.next,r,r.next)<0}function pw(r,e,t,n){let i=r;do i.z===0&&(i.z=id(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,mw(i)}function mw(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function id(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function gw(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function No(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function _w(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!xw(r,e)&&(Ja(r,e)&&Ja(e,r)&&vw(r,e)&&($t(r.prev,r,e.prev)||$t(r,e.prev,e))||nu(r,e)&&$t(r.prev,r,r.next)>0&&$t(e.prev,e,e.next)>0)}function $t(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function nu(r,e){return r.x===e.x&&r.y===e.y}function ng(r,e,t,n){let i=Mc($t(r,e,t)),s=Mc($t(r,e,n)),o=Mc($t(t,n,r)),a=Mc($t(t,n,e));return!!(i!==s&&o!==a||i===0&&yc(r,t,e)||s===0&&yc(r,n,e)||o===0&&yc(t,r,n)||a===0&&yc(t,e,n))}function yc(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Mc(r){return r>0?1:r<0?-1:0}function xw(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&ng(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ja(r,e){return $t(r.prev,r,r.next)<0?$t(r,e,r.next)>=0&&$t(r,r.prev,e)>=0:$t(r,e,r.prev)<0||$t(r,r.next,e)<0}function vw(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function ig(r,e){let t=new rd(r.i,r.x,r.y),n=new rd(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function w0(r,e,t,n){let i=new rd(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ka(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function rd(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yw(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var ns=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];T0(e),E0(n,e);let o=e.length;t.forEach(T0);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,E0(n,t[l]);let a=rw.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function T0(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function E0(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ja=class r extends Vt{constructor(e=new Us([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new mt(i,3)),this.setAttribute("uv",new mt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Mw,v,x=!1,E,w,S,C;m&&(v=m.getSpacedPoints(u),x=!0,f=!1,E=m.computeFrenetFrames(u,!1),w=new U,S=new U,C=new U),f||(p=0,h=0,g=0,_=0);let b=a.extractPoints(c),M=b.shape,I=b.holes;if(!ns.isClockWise(M)){M=M.reverse();for(let B=0,V=I.length;B<V;B++){let P=I[B];ns.isClockWise(P)&&(I[B]=P.reverse())}}let z=ns.triangulateShape(M,I),G=M;for(let B=0,V=I.length;B<V;B++){let P=I[B];M=M.concat(P)}function j(B,V,P){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(V,P)}let H=M.length,ee=z.length;function $(B,V,P){let ge,ie,F,pe=B.x-V.x,Fe=B.y-V.y,ye=P.x-B.x,R=P.y-B.y,T=pe*pe+Fe*Fe,X=pe*R-Fe*ye;if(Math.abs(X)>Number.EPSILON){let Y=Math.sqrt(T),q=Math.sqrt(ye*ye+R*R),ne=V.x-Fe/Y,Ee=V.y+pe/Y,Me=P.x-R/q,Ae=P.y+ye/q,Je=((Me-ne)*R-(Ae-Ee)*ye)/(pe*R-Fe*ye);ge=ne+pe*Je-B.x,ie=Ee+Fe*Je-B.y;let de=ge*ge+ie*ie;if(de<=2)return new ae(ge,ie);F=Math.sqrt(de/2)}else{let Y=!1;pe>Number.EPSILON?ye>Number.EPSILON&&(Y=!0):pe<-Number.EPSILON?ye<-Number.EPSILON&&(Y=!0):Math.sign(Fe)===Math.sign(R)&&(Y=!0),Y?(ge=-Fe,ie=pe,F=Math.sqrt(T)):(ge=pe,ie=Fe,F=Math.sqrt(T/2))}return new ae(ge/F,ie/F)}let ue=[];for(let B=0,V=G.length,P=V-1,ge=B+1;B<V;B++,P++,ge++)P===V&&(P=0),ge===V&&(ge=0),ue[B]=$(G[B],G[P],G[ge]);let L=[],me,ke=ue.concat();for(let B=0,V=I.length;B<V;B++){let P=I[B];me=[];for(let ge=0,ie=P.length,F=ie-1,pe=ge+1;ge<ie;ge++,F++,pe++)F===ie&&(F=0),pe===ie&&(pe=0),me[ge]=$(P[ge],P[F],P[pe]);L.push(me),ke=ke.concat(me)}for(let B=0;B<p;B++){let V=B/p,P=h*Math.cos(V*Math.PI/2),ge=g*Math.sin(V*Math.PI/2)+_;for(let ie=0,F=G.length;ie<F;ie++){let pe=j(G[ie],ue[ie],ge);he(pe.x,pe.y,-P)}for(let ie=0,F=I.length;ie<F;ie++){let pe=I[ie];me=L[ie];for(let Fe=0,ye=pe.length;Fe<ye;Fe++){let R=j(pe[Fe],me[Fe],ge);he(R.x,R.y,-P)}}}let rt=g+_;for(let B=0;B<H;B++){let V=f?j(M[B],ke[B],rt):M[B];x?(S.copy(E.normals[0]).multiplyScalar(V.x),w.copy(E.binormals[0]).multiplyScalar(V.y),C.copy(v[0]).add(S).add(w),he(C.x,C.y,C.z)):he(V.x,V.y,0)}for(let B=1;B<=u;B++)for(let V=0;V<H;V++){let P=f?j(M[V],ke[V],rt):M[V];x?(S.copy(E.normals[B]).multiplyScalar(P.x),w.copy(E.binormals[B]).multiplyScalar(P.y),C.copy(v[B]).add(S).add(w),he(C.x,C.y,C.z)):he(P.x,P.y,d/u*B)}for(let B=p-1;B>=0;B--){let V=B/p,P=h*Math.cos(V*Math.PI/2),ge=g*Math.sin(V*Math.PI/2)+_;for(let ie=0,F=G.length;ie<F;ie++){let pe=j(G[ie],ue[ie],ge);he(pe.x,pe.y,d+P)}for(let ie=0,F=I.length;ie<F;ie++){let pe=I[ie];me=L[ie];for(let Fe=0,ye=pe.length;Fe<ye;Fe++){let R=j(pe[Fe],me[Fe],ge);x?he(R.x,R.y+v[u-1].y,v[u-1].x+P):he(R.x,R.y,d+P)}}}te(),fe();function te(){let B=i.length/3;if(f){let V=0,P=H*V;for(let ge=0;ge<ee;ge++){let ie=z[ge];Ie(ie[2]+P,ie[1]+P,ie[0]+P)}V=u+p*2,P=H*V;for(let ge=0;ge<ee;ge++){let ie=z[ge];Ie(ie[0]+P,ie[1]+P,ie[2]+P)}}else{for(let V=0;V<ee;V++){let P=z[V];Ie(P[2],P[1],P[0])}for(let V=0;V<ee;V++){let P=z[V];Ie(P[0]+H*u,P[1]+H*u,P[2]+H*u)}}n.addGroup(B,i.length/3-B,0)}function fe(){let B=i.length/3,V=0;ve(G,V),V+=G.length;for(let P=0,ge=I.length;P<ge;P++){let ie=I[P];ve(ie,V),V+=ie.length}n.addGroup(B,i.length/3-B,1)}function ve(B,V){let P=B.length;for(;--P>=0;){let ge=P,ie=P-1;ie<0&&(ie=B.length-1);for(let F=0,pe=u+p*2;F<pe;F++){let Fe=H*F,ye=H*(F+1),R=V+ge+Fe,T=V+ie+Fe,X=V+ie+ye,Y=V+ge+ye;Le(R,T,X,Y)}}}function he(B,V,P){l.push(B),l.push(V),l.push(P)}function Ie(B,V,P){J(B),J(V),J(P);let ge=i.length/3,ie=y.generateTopUV(n,i,ge-3,ge-2,ge-1);ce(ie[0]),ce(ie[1]),ce(ie[2])}function Le(B,V,P,ge){J(B),J(V),J(ge),J(V),J(P),J(ge);let ie=i.length/3,F=y.generateSideWallUV(n,i,ie-6,ie-3,ie-2,ie-1);ce(F[0]),ce(F[1]),ce(F[3]),ce(F[1]),ce(F[2]),ce(F[3])}function J(B){i.push(l[B*3+0]),i.push(l[B*3+1]),i.push(l[B*3+2])}function ce(B){s.push(B.x),s.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bw(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ed[i.type]().fromJSON(i)),new r(n,e.options)}},Mw={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new ae(s,o),new ae(a,l),new ae(c,u)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[i*3],h=e[i*3+1],g=e[i*3+2],_=e[s*3],p=e[s*3+1],m=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-d),new ae(f,1-g),new ae(_,1-m)]:[new ae(a,1-l),new ae(u,1-d),new ae(h,1-g),new ae(p,1-m)]}};function bw(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zc=class r extends nd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Jc=class r extends Vt{constructor(e=new Us([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new mt(i,3)),this.setAttribute("normal",new mt(s,3)),this.setAttribute("uv",new mt(o,2));function c(u){let d=i.length/3,f=u.extractPoints(t),h=f.shape,g=f.holes;ns.isClockWise(h)===!1&&(h=h.reverse());for(let p=0,m=g.length;p<m;p++){let y=g[p];ns.isClockWise(y)===!0&&(g[p]=y.reverse())}let _=ns.triangulateShape(h,g);for(let p=0,m=g.length;p<m;p++){let y=g[p];h=h.concat(y)}for(let p=0,m=h.length;p<m;p++){let y=h[p];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){let y=_[p],v=y[0]+d,x=y[1]+d,E=y[2]+d;n.push(v,x,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Sw(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function Sw(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var as=class r extends Vt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new U,f=new U,h=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],v=m/n,x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let w=E/t;d.x=-e*Math.cos(i+w*s)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(i+w*s)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),p.push(w+x,1-v),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let v=u[m][y+1],x=u[m][y],E=u[m+1][y],w=u[m+1][y+1];(m!==0||o>0)&&h.push(v,x,w),(m!==n-1||l<Math.PI)&&h.push(x,E,w)}this.setIndex(h),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Os=class r extends Vt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new U,d=new U,f=new U;for(let h=0;h<=n;h++)for(let g=0;g<=i;g++){let _=g/i*s,p=h/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(_),d.y=(e+t*Math.cos(p))*Math.sin(_),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=i;g++){let _=(i+1)*h+g-1,p=(i+1)*(h-1)+g-1,m=(i+1)*(h-1)+g,y=(i+1)*h+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rr=class extends Er{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new He(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var Qa=class extends Er{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=G0,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vi=class extends Qa{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function bc(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function ww(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Zo=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sd=class extends Zo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tm,endingEnd:Tm}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Em:s=e,a=2*t-n;break;case Am:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Em:o=e,l=2*n-t;break;case Am:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-f*p+2*f*_-f*g,y=(1+f)*p+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-h)*p+(1.5+h)*_+.5*g,x=h*p-h*_;for(let E=0;E!==a;++E)s[E]=m*o[u+E]+y*o[c+E]+v*o[l+E]+x*o[d+E];return s}},od=class extends Zo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},ad=class extends Zo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Hi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bc(t,this.TimeBufferType),this.values=bc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bc(e.times,Array),values:bc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new od(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cc:t=this.InterpolantFactoryMethodDiscrete;break;case If:t=this.InterpolantFactoryMethodLinear;break;case fh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cc;case this.InterpolantFactoryMethodLinear:return If;case this.InterpolantFactoryMethodSmooth:return fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&ww(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===fh,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,f=d-n,h=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[f+g]||_!==t[h+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=If;var Fs=class extends Hi{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Cc;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var ld=class extends Hi{};ld.prototype.ValueTypeName="color";var cd=class extends Hi{};cd.prototype.ValueTypeName="number";var ud=class extends Zo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)ei.slerpFlat(s,0,o,c-a,o,c,l);return s}},Kc=class extends Hi{InterpolantFactoryMethodLinear(e){return new ud(this.times,this.values,this.getValueSize(),e)}};Kc.prototype.ValueTypeName="quaternion";Kc.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Hi{constructor(e,t,n){super(e,t,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Cc;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends Hi{};hd.prototype.ValueTypeName="vector";var fd=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],g=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},Tw=new fd,dd=class{constructor(e){this.manager=e!==void 0?e:Tw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dd.DEFAULT_MATERIAL_NAME="__DEFAULT";var pd=class extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Xh=new Pt,A0=new U,C0=new U,md=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;A0.setFromMatrixPosition(e.matrixWorld),t.position.copy(A0),C0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(C0),t.updateMatrixWorld(),Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var gd=class extends md{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends pd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new gd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ud="\\[\\]\\.:\\/",Ew=new RegExp("["+Ud+"]","g"),Nd="[^"+Ud+"]",Aw="[^"+Ud.replace("\\.","")+"]",Cw=/((?:WC+[\/:])*)/.source.replace("WC",Nd),Rw=/(WCOD+)?/.source.replace("WCOD",Aw),Pw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd),Iw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd),Lw=new RegExp("^"+Cw+Rw+Pw+Iw+"$"),Dw=["material","materials","bones","map"],_d=class{constructor(e,t,n){let i=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ew,"")}static parseTrackName(e){let t=Lw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Dw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=_d;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NA=new Float32Array(1);var R0=new Pt,Jo=class{constructor(e,t,n=0,i=1/0){this.ray=new Uc(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return R0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R0),this}intersectObject(e,t=!0,n=[]){return xd(e,this,n,t),n.sort(P0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)xd(e[i],this,n,t);return n.sort(P0),n}};function P0(r,e){return r.distance-e.distance}function xd(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)xd(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Ir(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function hg(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var oi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ea={duration:.5,overwrite:!1,delay:0},ep,Dn,Yt,Ai=1e8,Ht=1/Ai,Gd=Math.PI*2,Uw=Gd/4,Nw=0,fg=Math.sqrt,Ow=Math.cos,Fw=Math.sin,xn=function(e){return typeof e=="string"},nn=function(e){return typeof e=="function"},Dr=function(e){return typeof e=="number"},fu=function(e){return typeof e>"u"},or=function(e){return typeof e=="object"},si=function(e){return e!==!1},tp=function(){return typeof window<"u"},iu=function(e){return nn(e)||xn(e)},dg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Un=Array.isArray,Wd=/(?:-?\.?\d|\.)+/gi,np=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Gs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Od=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ip=/[+-]=-?[.\d]+/,pg=/[^,'"\[\]\s]+/gi,zw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Jt,rr,Xd,rp,_i={},au={},mg,gg=function(e){return(au=Hs(e,_i))&&Nn},du=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},sl=function(e,t){return!t&&console.warn(e)},_g=function(e,t){return e&&(_i[e]=t)&&au&&(au[e]=t)||_i},ol=function(){return 0},Bw={suppressEvents:!0,isStart:!0,kill:!1},ru={suppressEvents:!0,kill:!1},kw={suppressEvents:!0},sp={},cs=[],qd={},xg,ii={},Fd={},rg=30,su=[],op="",ap=function(e){var t=e[0],n,i;if(or(t)||nn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=su.length;i--&&!su[i].targetTest(t););n=su[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new up(e[i],n)))||e.splice(i,1);return e},us=function(e){return e._gsap||ap(Ci(e))[0]._gsap},lp=function(e,t,n){return(n=e[t])&&nn(n)?e[t]():fu(n)&&e.getAttribute&&e.getAttribute(t)||n},Hn=function(e,t){return(e=e.split(",")).forEach(t)||e},rn=function(e){return Math.round(e*1e5)/1e5||0},bn=function(e){return Math.round(e*1e7)/1e7||0},Ws=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Vw=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},lu=function(){var e=cs.length,t=cs.slice(0),n,i;for(qd={},cs.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},vg=function(e,t,n,i){cs.length&&!Dn&&lu(),e.render(t,n,i||Dn&&t<0&&(e._initted||e._startAt)),cs.length&&!Dn&&lu()},yg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(pg).length<2?t:xn(e)?e.trim():e},Mg=function(e){return e},Ri=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Hw=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Hs=function(e,t){for(var n in t)e[n]=t[n];return e},sg=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=or(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},cu=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},nl=function(e){var t=e.parent||Jt,n=e.keyframes?Hw(Un(e.keyframes)):Ri;if(si(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Gw=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},bg=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},pu=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},hs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Bs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Ww=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Yd=function(e,t,n,i){return e._startAt&&(Dn?e._startAt.revert(ru):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Xw=function r(e){return!e||e._ts&&r(e.parent)},og=function(e){return e._repeat?ta(e._tTime,e=e.duration()+e._rDelay)*e:0},ta=function(e,t){var n=Math.floor(e/=t);return e&&n===e?n-1:n},uu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},mu=function(e){return e._end=bn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ht)||0))},gu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=bn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),mu(e),n._dirty||Bs(n,e)),e},Sg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=uu(e.rawTime(),t),(!t._dur||cl(0,t.totalDuration(),n)-t._tTime>Ht)&&t.render(n,!0)),Bs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ht}},sr=function(e,t,n,i){return t.parent&&hs(t),t._start=bn((Dr(n)?n:n||e!==Jt?Ei(e,n,t):e._time)+t._delay),t._end=bn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),bg(e,t,"_first","_last",e._sort?"_start":0),$d(t)||(e._recent=t),i||Sg(e,t),e._ts<0&&gu(e,e._tTime),e},wg=function(e,t){return(_i.ScrollTrigger||du("scrollTrigger",t))&&_i.ScrollTrigger.create(t,e)},Tg=function(e,t,n,i,s){if(dp(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Dn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&xg!==ri.frame)return cs.push(e),e._lazy=[s,i],1},qw=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},$d=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Yw=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&qw(e)&&!(!e._initted&&$d(e))||(e._ts<0||e._dp._ts<0)&&!$d(e))?0:1,a=e._rDelay,l=0,c,u,d;if(a&&e._repeat&&(l=cl(0,e._tDur,t),u=ta(l,a),e._yoyo&&u&1&&(o=1-o),u!==ta(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Dn||i||e._zTime===Ht||!t&&e._zTime){if(!e._initted&&Tg(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Ht:0),n||(n=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Yd(e,t,n,!0),e._onUpdate&&!n&&gi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&gi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&hs(e,1),!n&&!Dn&&(gi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},$w=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},na=function(e,t,n,i){var s=e._repeat,o=bn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:bn(o*(s+1)+e._rDelay*s):o,a>0&&!i&&gu(e,e._tTime=e._tDur*a),e.parent&&mu(e),n||Bs(e.parent,e),e},ag=function(e){return e instanceof An?Bs(e):na(e,e._dur)},Zw={_start:0,endTime:ol,totalDuration:ol},Ei=function r(e,t,n){var i=e.labels,s=e._recent||Zw,o=e.duration()>=Ai?s.endTime(!1):e._dur,a,l,c;return xn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Un(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},il=function(e,t,n){var i=Dr(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=si(l.vars.inherit)&&l.parent;o.immediateRender=si(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new ln(t[0],o,t[s+1])},fs=function(e,t){return e||e===0?t(e):t},cl=function(e,t,n){return n<e?e:n>t?t:n},Cn=function(e,t){return!xn(e)||!(t=zw.exec(e))?"":t[1]},Jw=function(e,t,n){return fs(n,function(i){return cl(e,t,i)})},Zd=[].slice,Eg=function(e,t){return e&&or(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&or(e[0]))&&!e.nodeType&&e!==rr},Kw=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return xn(i)&&!t||Eg(i,1)?(s=n).push.apply(s,Ci(i)):n.push(i)})||n},Ci=function(e,t,n){return Yt&&!t&&Yt.selector?Yt.selector(e):xn(e)&&!n&&(Xd||!ia())?Zd.call((t||rp).querySelectorAll(e),0):Un(e)?Kw(e,n):Eg(e)?Zd.call(e,0):e?[e]:[]},Jd=function(e){return e=Ci(e)[0]||sl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ci(t,n.querySelectorAll?n:n===e?sl("Invalid scope")||rp.createElement("div"):e)}},Ag=function(e){return e.sort(function(){return .5-Math.random()})},Cg=function(e){if(nn(e))return e;var t=or(e)?e:{each:e},n=ks(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,d=i;return xn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(f,h,g){var _=(g||t).length,p=o[_],m,y,v,x,E,w,S,C,b;if(!p){if(b=t.grid==="auto"?0:(t.grid||[1,Ai])[1],!b){for(S=-Ai;S<(S=g[b++].getBoundingClientRect().left)&&b<_;);b<_&&b--}for(p=o[_]=[],m=l?Math.min(b,_)*u-.5:i%b,y=b===Ai?0:l?_*d/b-.5:i/b|0,S=0,C=Ai,w=0;w<_;w++)v=w%b-m,x=y-(w/b|0),p[w]=E=c?Math.abs(c==="y"?x:v):fg(v*v+x*x),E>S&&(S=E),E<C&&(C=E);i==="random"&&Ag(p),p.max=S-C,p.min=C,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(b>_?_-1:c?c==="y"?_/b:b:Math.max(b,_/b))||0)*(i==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Cn(t.amount||t.each)||0,n=n&&_<0?Fg(n):n}return _=(p[f]-p.min)/p.max||0,bn(p.b+(n?n(_):_)*p.v)+p.u}},Kd=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=bn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Dr(n)?0:Cn(n))}},Rg=function(e,t){var n=Un(e),i,s;return!n&&or(e)&&(i=n=e.radius||Ai,e.values?(e=Ci(e.values),(s=!Dr(e[0]))&&(i*=i)):e=Kd(e.increment)),fs(t,n?nn(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ai,u=0,d=e.length,f,h;d--;)s?(f=e[d].x-a,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-a),f<c&&(c=f,u=d);return u=!i||c<=i?e[u]:o,s||u===o||Dr(o)?u:u+Cn(o)}:Kd(e))},Pg=function(e,t,n,i){return fs(Un(e)?!t:n===!0?!!(n=0):!i,function(){return Un(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},jw=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},Qw=function(e,t){return function(n){return e(parseFloat(n))+(t||Cn(n))}},eT=function(e,t,n){return Lg(e,t,0,1,n)},Ig=function(e,t,n){return fs(n,function(i){return e[~~t(i)]})},tT=function r(e,t,n){var i=t-e;return Un(e)?Ig(e,r(0,e.length),t):fs(n,function(s){return(i+(s-e)%i)%i+e})},nT=function r(e,t,n){var i=t-e,s=i*2;return Un(e)?Ig(e,r(0,e.length-1),t):fs(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},ra=function(e){for(var t=0,n="",i,s,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",s=e.substr(i+7,o-i-7).match(a?pg:Wd),n+=e.substr(t,i-t)+Pg(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},Lg=function(e,t,n,i,s){var o=t-e,a=i-n;return fs(s,function(l){return n+((l-e)/o*a||0)})},iT=function r(e,t,n,i){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=xn(e),a={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Un(e)&&!Un(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(r(e[c-1],e[c]));d--,s=function(g){g*=d;var _=Math.min(f,~~g);return u[_](g-_)},n=t}else i||(e=Hs(Un(e)?[]:{},e));if(!u){for(l in t)hp.call(a,e,l,"get",t[l]);s=function(g){return gp(g,a)||(o?e.p:e)}}}return fs(n,s)},lg=function(e,t,n){var i=e.labels,s=Ai,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},gi=function(e,t,n){var i=e.vars,s=i[t],o=Yt,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&cs.length&&lu(),a&&(Yt=a),u=l?s.apply(c,l):s.call(c),Yt=o,u},el=function(e){return hs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Dn),e.progress()<1&&gi(e,"onInterrupt"),e},Qo,Dg=[],Ug=function(e){if(e)if(e=!e.name&&e.default||e,tp()||e.headless){var t=e.name,n=nn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:ol,render:gp,add:hp,kill:vT,modifier:xT,rawVars:0},o={targetTest:0,get:0,getSetter:_u,aliases:{},register:0};if(ia(),e!==i){if(ii[t])return;Ri(i,Ri(cu(e,s),o)),Hs(i.prototype,Hs(s,cu(e,o))),ii[i.prop=t]=i,e.targetTest&&(su.push(i),sp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}_g(t,i),e.register&&e.register(Nn,i,Gn)}else Dg.push(e)},kt=255,tl={aqua:[0,kt,kt],lime:[0,kt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,kt],navy:[0,0,128],white:[kt,kt,kt],olive:[128,128,0],yellow:[kt,kt,0],orange:[kt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[kt,0,0],pink:[kt,192,203],cyan:[0,kt,kt],transparent:[kt,kt,kt,0]},zd=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*kt+.5|0},Ng=function(e,t,n){var i=e?Dr(e)?[e>>16,e>>8&kt,e&kt]:0:tl.black,s,o,a,l,c,u,d,f,h,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),tl[e])i=tl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&kt,i&kt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&kt,e&kt]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(Wd),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=zd(l+1/3,s,o),i[1]=zd(l,s,o),i[2]=zd(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(np),n&&i.length<4&&(i[3]=1),i}else i=e.match(Wd)||tl.transparent;i=i.map(Number)}return t&&!g&&(s=i[0]/kt,o=i[1]/kt,a=i[2]/kt,d=Math.max(s,o,a),f=Math.min(s,o,a),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(o-a)/h+(o<a?6:0):d===o?(a-s)/h+2:(s-o)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Og=function(e){var t=[],n=[],i=-1;return e.split(Lr).forEach(function(s){var o=s.match(Gs)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},cg=function(e,t,n){var i="",s=(e+i).match(Lr),o=t?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return e;if(s=s.map(function(f){return(f=Ng(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Og(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Lr,"1").split(Gs),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Lr),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},Lr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in tl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),rT=/hsl[a]?\(/,cp=function(e){var t=e.join(" "),n;if(Lr.lastIndex=0,Lr.test(t))return n=rT.test(t),e[1]=cg(e[1],n),e[0]=cg(e[0],n,Og(e[1])),!0},al,ri=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,f,h,g=function _(p){var m=r()-i,y=p===!0,v,x,E,w;if((m>e||m<0)&&(n+=m-t),i+=m,E=i-n,v=E-o,(v>0||y)&&(w=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,o+=v+(v>=s?4:s-v),x=1),y||(l=c(_)),x)for(h=0;h<a.length;h++)a[h](E,f,w,p)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){mg&&(!Xd&&tp()&&(rr=Xd=window,rp=rr.document||{},_i.gsap=Nn,(rr.gsapVersions||(rr.gsapVersions=[])).push(Nn.version),gg(au||rr.GreenSockGlobals||!rr.gsap&&rr||{}),Dg.forEach(Ug)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,o-d.time*1e3+1|0)},al=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),al=0,c=ol},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),o=d.time*1e3+s},add:function(p,m,y){var v=m?function(x,E,w,S){p(x,E,w,S),d.remove(v)}:p;return d.remove(p),a[y?"unshift":"push"](v),ia(),v},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&h>=m&&h--},_listeners:a},d})(),ia=function(){return!al&&ri.wake()},bt={},sT=/^[\d.\-M][\d.\-,\s]/,oT=/["']/g,aT=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(oT,"").trim():+c,i=l.substr(a+1).trim();return t},lT=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},cT=function(e){var t=(e+"").split("("),n=bt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[aT(t[1])]:lT(e).split(",").map(yg)):bt._CE&&sT.test(e)?bt._CE("",e):n},Fg=function(e){return function(t){return 1-e(1-t)}},zg=function r(e,t){for(var n=e._first,i;n;)n instanceof An?r(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?r(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},ks=function(e,t){return e&&(nn(e)?e:bt[e]||cT(e))||t},Xs=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Hn(e,function(a){bt[a]=_i[a]=s,bt[o=a.toLowerCase()]=n;for(var l in s)bt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=bt[a+"."+l]=s[l]}),s},Bg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Bd=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Gd*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Fw((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Bg(a);return s=Gd/s,l.config=function(c,u){return r(e,c,u)},l},kd=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Bg(n);return i.config=function(s){return r(e,s)},i};Hn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Xs(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});bt.Linear.easeNone=bt.none=bt.Linear.easeIn;Xs("Elastic",Bd("in"),Bd("out"),Bd());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Xs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Xs("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});Xs("Circ",function(r){return-(fg(1-r*r)-1)});Xs("Sine",function(r){return r===1?1:-Ow(r*Uw)+1});Xs("Back",kd("in"),kd("out"),kd());bt.SteppedEase=bt.steps=_i.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Ht;return function(a){return((i*cl(0,o,a)|0)+s)*n}}};ea.ease=bt["quad.out"];Hn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return op+=r+","+r+"Params,"});var up=function(e,t){this.id=Nw++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:lp,this.set=t?t.getSetter:_u},ll=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,na(this,+t.duration,1,1),this.data=t.data,Yt&&(this._ctx=Yt,Yt.data.push(this)),al||ri.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,na(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(ia(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(gu(this,n),!s._dp||s.parent||Sg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&sr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ht||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),vg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+og(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+og(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ta(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ht?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?uu(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ht?0:this._rts,this.totalTime(cl(-Math.abs(this._delay),this._tDur,s),i!==!1),mu(this),Ww(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(ia(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ht&&(this._tTime-=Ht)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&sr(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?uu(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=kw);var i=Dn;return Dn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Dn=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,ag(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,ag(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Ei(this,n),si(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,si(i))},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ht:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ht,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ht)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(s){var o=nn(n)?n:Mg,a=function(){var c=i.then;i.then=null,nn(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){el(this)},r})();Ri(ll.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ht,_prom:0,_ps:!1,_rts:1});var An=(function(r){hg(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=si(n.sortChildren),Jt&&sr(n.parent||Jt,Ir(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&wg(Ir(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return il(0,arguments,this),this},t.from=function(i,s,o){return il(1,arguments,this),this},t.fromTo=function(i,s,o,a){return il(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,nl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new ln(i,s,Ei(this,o),1),this},t.call=function(i,s,o){return sr(this,ln.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new ln(i,o,Ei(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,nl(o).immediateRender=si(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,nl(a).immediateRender=si(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:bn(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,g,_,p,m,y,v,x,E,w,S;if(this!==Jt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,x=this._start,v=this._ts,m=!v,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(f=bn(u%p),u===l?(_=this._repeat,f=c):(_=~~(u/p),_&&_===u/p&&(f=c,_--),f>c&&(f=c)),E=ta(this._tTime,p),!a&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),w&&_&1&&(f=c-f,S=1),_!==E&&!this._lock){var C=w&&E&1,b=C===(w&&_&1);if(_<E&&(C=!C),a=C?0:u%c?c:u,this._lock=1,this.render(a||(S?0:bn(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&gi(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;zg(this,S)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=$w(this,bn(a),bn(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&f&&!s&&!_&&(gi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(h=this._first;h;){if(g=h._next,(h._act||f>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,o),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=-Ht);break}}h=g}else{h=this._last;for(var M=i<0?i:f;h;){if(g=h._prev,(h._act||M<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(M-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(M-h._start)*h._ts,s,o||Dn&&(h._initted||h._startAt)),f!==this._time||!this._ts&&!m){y=0,g&&(u+=this._zTime=M?-Ht:Ht);break}}h=g}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-Ht)._zTime=f>=a?1:-1,this._ts))return this._start=x,mu(this),this.render(i,s,o);this._onUpdate&&!s&&gi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&hs(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(gi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(Dr(s)||(s=Ei(this,s,i)),!(i instanceof ll)){if(Un(i))return i.forEach(function(a){return o.add(a,s)}),this;if(xn(i))return this.addLabel(i,s);if(nn(i))i=ln.delayedCall(0,i);else return this}return this!==i?sr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ai);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof ln?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return xn(i)?this.removeLabel(i):nn(i)?this.killTweensOf(i):(pu(this,i),i===this._recent&&(this._recent=this._last),Bs(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=bn(ri.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Ei(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=ln.delayedCall(0,s||ol,o);return a.data="isPause",this._hasPause=1,sr(this,a,Ei(this,i))},t.removePause=function(i){var s=this._first;for(i=Ei(this,i);s;)s._start===i&&s.data==="isPause"&&hs(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)ls!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Ci(i),l=this._first,c=Dr(s),u;l;)l instanceof ln?Vw(l._targets,a)&&(c?(!ls||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Ei(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,g=ln.to(o,Ri({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ht,onStart:function(){if(o.pause(),!h){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&na(g,p,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,d||[])}},s));return f?g.render(0):g},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,Ri({startAt:{time:Ei(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),lg(this,Ei(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),lg(this,Ei(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ht)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Bs(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Bs(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ai,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,sr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;na(o,o===Jt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Jt._ts&&(vg(Jt,uu(i,Jt)),xg=ri.frame),ri.frame>=rg){rg+=oi.autoSleep||120;var s=Jt._first;if((!s||!s._ts)&&oi.autoSleep&&ri._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ri.sleep()}}},e})(ll);Ri(An.prototype,{_lock:0,_hasPause:0,_forcing:0});var uT=function(e,t,n,i,s,o,a){var l=new Gn(this._pt,e,t,0,1,mp,null,s),c=0,u=0,d,f,h,g,_,p,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=ra(i)),o&&(y=[n,i],o(y,e,t),n=y[0],i=y[1]),f=n.match(Od)||[];d=Od.exec(i);)g=d[0],_=i.substring(c,d.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),g!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:g.charAt(1)==="="?Ws(p,g)-p:parseFloat(g)-p,m:h&&h<4?Math.round:0},c=Od.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(ip.test(i)||m)&&(l.e=0),this._pt=l,l},hp=function(e,t,n,i,s,o,a,l,c,u){nn(i)&&(i=i(s||0,e,o));var d=e[t],f=n!=="get"?n:nn(d)?c?e[t.indexOf("set")||!nn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,h=nn(d)?c?mT:Hg:pp,g;if(xn(i)&&(~i.indexOf("random(")&&(i=ra(i)),i.charAt(1)==="="&&(g=Ws(f,i)+(Cn(f)||0),(g||g===0)&&(i=g))),!u||f!==i||jd)return!isNaN(f*i)&&i!==""?(g=new Gn(this._pt,e,t,+f||0,i-(f||0),typeof d=="boolean"?_T:Gg,0,h),c&&(g.fp=c),a&&g.modifier(a,this,e),this._pt=g):(!d&&!(t in e)&&du(t,i),uT.call(this,e,t,f,i,h,l||oi.stringFilter,c))},hT=function(e,t,n,i,s){if(nn(e)&&(e=rl(e,s,t,n,i)),!or(e)||e.style&&e.nodeType||Un(e)||dg(e))return xn(e)?rl(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=rl(e[a],s,t,n,i);return o},fp=function(e,t,n,i,s,o){var a,l,c,u;if(ii[e]&&(a=new ii[e]).init(s,a.rawVars?t[e]:hT(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Gn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==Qo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ls,jd,dp=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,g=e._dur,_=e._startAt,p=e._targets,m=e.parent,y=m&&m.data==="nested"?m.vars.targets:p,v=e._overwrite==="auto"&&!ep,x=e.timeline,E,w,S,C,b,M,I,N,z,G,j,H,ee;if(x&&(!f||!s)&&(s="none"),e._ease=ks(s,ea.ease),e._yEase=d?Fg(ks(d===!0?s:d,ea.ease)):0,d&&e._yoyo&&!e._repeat&&(d=e._yEase,e._yEase=e._ease,e._ease=d),e._from=!x&&!!i.runBackwards,!x||f&&!i.stagger){if(N=p[0]?us(p[0]).harness:0,H=N&&i[N.prop],E=cu(i,sp),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&g?ru:Bw),_._lazy=0),o){if(hs(e._startAt=ln.set(p,Ri({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&si(l),startAt:null,delay:0,onUpdate:c&&function(){return gi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Dn||!a&&!h)&&e._startAt.revert(ru),a&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&g&&!_){if(t&&(a=!1),S=Ri({overwrite:!1,data:"isFromStart",lazy:a&&!_&&si(l),immediateRender:a,stagger:0,parent:m},E),H&&(S[N.prop]=H),hs(e._startAt=ln.set(p,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Dn?e._startAt.revert(ru):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Ht,Ht);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&si(l)||l&&!g,w=0;w<p.length;w++){if(b=p[w],I=b._gsap||ap(p)[w]._gsap,e._ptLookup[w]=G={},qd[I.id]&&cs.length&&lu(),j=y===p?w:y.indexOf(b),N&&(z=new N).init(b,H||E,e,j,y)!==!1&&(e._pt=C=new Gn(e._pt,b,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function($){G[$]=C}),z.priority&&(M=1)),!N||H)for(S in E)ii[S]&&(z=fp(S,E,e,j,b,y))?z.priority&&(M=1):G[S]=C=hp.call(e,b,S,"get",E[S],j,y,0,i.stringFilter);e._op&&e._op[w]&&e.kill(b,e._op[w]),v&&e._pt&&(ls=e,Jt.killTweensOf(b,G,e.globalTime(t)),ee=!e.parent,ls=0),e._pt&&l&&(qd[I.id]=1)}M&&_p(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ee,f&&t<=0&&x.render(Ai,!0,!0)},fT=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,h;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(u=f[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return jd=1,e.vars[t]="+=0",dp(e,a),jd=0,l?sl(t+" not eligible for reset"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=rn(n)+Cn(d.e)),d.b&&(d.b=u.s+Cn(d.b))},dT=function(e,t){var n=e[0]?us(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=Hs({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},pT=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Un(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},rl=function(e,t,n,i,s){return nn(e)?e.call(t,n,i,s):xn(e)&&~e.indexOf("random(")?ra(e):e},kg=op+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Vg={};Hn(kg+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Vg[r]=1});var ln=(function(r){hg(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:nl(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,g=l.keyframes,_=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,y=i.parent||Jt,v=(Un(n)||dg(n)?Dr(n[0]):"length"in i)?[n]:Ci(n),x,E,w,S,C,b,M,I;if(a._targets=v.length?ap(v):sl("GSAP target "+n+" not found. https://gsap.com",!oi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,g||f||iu(c)||iu(u)){if(i=a.vars,x=a.timeline=new An({data:"nested",defaults:_||{},targets:y&&y.data==="nested"?y.vars.targets:v}),x.kill(),x.parent=x._dp=Ir(a),x._start=0,f||iu(c)||iu(u)){if(S=v.length,M=f&&Cg(f),or(f))for(C in f)~kg.indexOf(C)&&(I||(I={}),I[C]=f[C]);for(E=0;E<S;E++)w=cu(i,Vg),w.stagger=0,m&&(w.yoyoEase=m),I&&Hs(w,I),b=v[E],w.duration=+rl(c,Ir(a),E,b,v),w.delay=(+rl(u,Ir(a),E,b,v)||0)-a._delay,!f&&S===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),x.to(b,w,M?M(E,b,v):0),x._ease=bt.none;x.duration()?c=u=0:a.timeline=0}else if(g){nl(Ri(x.vars.defaults,{ease:"none"})),x._ease=ks(g.ease||i.ease||"none");var N=0,z,G,j;if(Un(g))g.forEach(function(H){return x.to(v,H,">")}),x.duration();else{w={};for(C in g)C==="ease"||C==="easeEach"||pT(C,g[C],w,g.easeEach);for(C in w)for(z=w[C].sort(function(H,ee){return H.t-ee.t}),N=0,E=0;E<z.length;E++)G=z[E],j={ease:G.e,duration:(G.t-(E?z[E-1].t:0))/100*c},j[C]=G.v,x.to(v,j,N),N+=j.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return h===!0&&!ep&&(ls=Ir(a),Jt.killTweensOf(v),ls=0),sr(y,Ir(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!g&&a._start===bn(y._time)&&si(d)&&Xw(Ir(a))&&y.data!=="nested")&&(a._tTime=-Ht,a.render(Math.max(0,-u)||0)),p&&wg(Ir(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Ht&&!u?l:i<Ht?0:i,f,h,g,_,p,m,y,v,x;if(!c)Yw(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(f=d,v=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(f=bn(d%_),d===l?(g=this._repeat,f=c):(g=~~(d/_),g&&g===bn(d/_)&&(f=c,g--),f>c&&(f=c)),m=this._yoyo&&g&1,m&&(x=this._yEase,f=c-f),p=ta(this._tTime,_),f===a&&!o&&this._initted&&g===p)return this._tTime=d,this;g!==p&&(v&&this._yEase&&zg(v,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==_&&this._initted&&(this._lock=o=1,this.render(bn(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(Tg(this,u?i:f,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(x||this._ease)(f/c),this._from&&(this.ratio=y=1-y),f&&!a&&!s&&!g&&(gi(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;v&&v.render(i<0?i:v._dur*v._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Yd(this,i,s,o),gi(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&gi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Yd(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&hs(this,1),!s&&!(u&&!a)&&(d||a||m)&&(gi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){al||ri.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||dp(this,c),u=this._ease(c/this._dur),fT(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(gu(this,0),this.parent||bg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?el(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ls&&ls.vars.overwrite!==!0)._first||el(this),this.parent&&o!==this.timeline.totalDuration()&&na(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ci(i):a,c=this._ptLookup,u=this._pt,d,f,h,g,_,p,m;if((!s||s==="all")&&Gw(a,l))return s==="all"&&(this._pt=0),el(this);for(d=this._op=this._op||[],s!=="all"&&(xn(s)&&(_={},Hn(s,function(y){return _[y]=1}),s=_),s=dT(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){f=c[m],s==="all"?(d[m]=s,g=f,h={}):(h=d[m]=d[m]||{},g=s);for(_ in g)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&pu(this,p,"_pt"),delete f[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&el(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return il(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return il(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return Jt.killTweensOf(i,s,o)},e})(ll);Ri(ln.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Hn("staggerTo,staggerFrom,staggerFromTo",function(r){ln[r]=function(){var e=new An,t=Zd.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var pp=function(e,t,n){return e[t]=n},Hg=function(e,t,n){return e[t](n)},mT=function(e,t,n,i){return e[t](i.fp,n)},gT=function(e,t,n){return e.setAttribute(t,n)},_u=function(e,t){return nn(e[t])?Hg:fu(e[t])&&e.setAttribute?gT:pp},Gg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},_T=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},mp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},gp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},xT=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},vT=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?pu(this,t,"_pt"):t.dep||(n=1),t=i;return!n},yT=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},_p=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Gn=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Gg,this.d=l||this,this.set=c||pp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=yT,this.m=n,this.mt=s,this.tween=i},r})();Hn(op+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return sp[r]=1});_i.TweenMax=_i.TweenLite=ln;_i.TimelineLite=_i.TimelineMax=An;Jt=new An({sortChildren:!1,defaults:ea,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});oi.stringFilter=cp;var Vs=[],ou={},MT=[],ug=0,bT=0,Vd=function(e){return(ou[e]||MT).map(function(t){return t()})},Qd=function(){var e=Date.now(),t=[];e-ug>2&&(Vd("matchMediaInit"),Vs.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=rr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Vd("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),ug=e,Vd("matchMedia"))},Wg=(function(){function r(t,n){this.selector=n&&Jd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=bT++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){nn(n)&&(s=i,i=n,n=nn);var o=this,a=function(){var c=Yt,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Jd(s)),Yt=o,d=i.apply(o,arguments),nn(d)&&o._r.push(d),Yt=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===nn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Yt;Yt=null,n(this),Yt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof ln&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof An?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof ln)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Vs.length;o--;)Vs[o].id===this.id&&Vs.splice(o,1)},e.revert=function(n){this.kill(n||{})},r})(),ST=(function(){function r(t){this.contexts=[],this.scope=t,Yt&&Yt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){or(n)||(n={matches:n});var o=new Wg(0,s||this.scope),a=o.conditions={},l,c,u;Yt&&!o.selector&&(o.selector=Yt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=rr.matchMedia(n[c]),l&&(Vs.indexOf(o)<0&&Vs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Qd):l.addEventListener("change",Qd)));return u&&i(o,function(d){return o.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),hu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Ug(i)})},timeline:function(e){return new An(e)},getTweensOf:function(e,t){return Jt.getTweensOf(e,t)},getProperty:function(e,t,n,i){xn(e)&&(e=Ci(e)[0]);var s=us(e||{}).get,o=n?Mg:yg;return n==="native"&&(n=""),e&&(t?o((ii[t]&&ii[t].get||s)(e,t,n,i)):function(a,l,c){return o((ii[a]&&ii[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Ci(e),e.length>1){var i=e.map(function(u){return Nn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}e=e[0]||{};var o=ii[t],a=us(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var d=new o;Qo._pt=0,d.init(e,n?u+n:u,Qo,0,[e]),d.render(1,d),Qo._pt&&gp(1,Qo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Nn.to(e,Hs((i={},i[t]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Jt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ks(e.ease,ea.ease)),sg(ea,e||{})},config:function(e){return sg(oi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ii[a]&&!_i[a]&&sl(t+" effect requires "+a+" plugin.")}),Fd[t]=function(a,l,c){return n(Ci(a),Ri(l||{},s),c)},o&&(An.prototype[t]=function(a,l,c){return this.add(Fd[t](a,or(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){bt[e]=ks(t)},parseEase:function(e,t){return arguments.length?ks(e,t):bt},getById:function(e){return Jt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new An(e),i,s;for(n.smoothChildTiming=si(e.smoothChildTiming),Jt.remove(n),n._dp=0,n._time=n._tTime=Jt._time,i=Jt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof ln&&i.vars.onComplete===i._targets[0]))&&sr(n,i,i._start-i._delay),i=s;return sr(Jt,n,0),n},context:function(e,t){return e?new Wg(e,t):Yt},matchMedia:function(e){return new ST(e)},matchMediaRefresh:function(){return Vs.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Qd()},addEventListener:function(e,t){var n=ou[e]||(ou[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ou[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:tT,wrapYoyo:nT,distribute:Cg,random:Pg,snap:Rg,normalize:eT,getUnit:Cn,clamp:Jw,splitColor:Ng,toArray:Ci,selector:Jd,mapRange:Lg,pipe:jw,unitize:Qw,interpolate:iT,shuffle:Ag},install:gg,effects:Fd,ticker:ri,updateRoot:An.updateRoot,plugins:ii,globalTimeline:Jt,core:{PropTween:Gn,globals:_g,Tween:ln,Timeline:An,Animation:ll,getCache:us,_removeLinkedListItem:pu,reverting:function(){return Dn},context:function(e){return e&&Yt&&(Yt.data.push(e),e._ctx=Yt),Yt},suppressOverwrites:function(e){return ep=e}}};Hn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return hu[r]=ln[r]});ri.add(An.updateRoot);Qo=hu.to({},{duration:0});var wT=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},TT=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=wT(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Hd=function(e,t){return{name:e,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(xn(s)&&(l={},Hn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}TT(a,s)}}}},Nn=hu.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Dn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Hd("roundProps",Kd),Hd("modifiers"),Hd("snap",Rg))||hu;ln.version=An.version=Nn.version="3.12.5";mg=1;tp()&&ia();var ET=bt.Power0,AT=bt.Power1,CT=bt.Power2,RT=bt.Power3,PT=bt.Power4,IT=bt.Linear,LT=bt.Quad,DT=bt.Cubic,UT=bt.Quart,NT=bt.Quint,OT=bt.Strong,FT=bt.Elastic,zT=bt.Back,BT=bt.SteppedEase,kT=bt.Bounce,VT=bt.Sine,HT=bt.Expo,GT=bt.Circ;var Xg,ds,oa,wp,Zs,WT,qg,Tp,XT=function(){return typeof window<"u"},Nr={},$s=180/Math.PI,aa=Math.PI/180,sa=Math.atan2,Yg=1e8,Ep=/([A-Z])/g,qT=/(left|right|width|margin|padding|x)/i,YT=/[\s,\(]\S/,ar={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},yp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},$T=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ZT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},JT=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},e_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},t_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},KT=function(e,t,n){return e.style[t]=n},jT=function(e,t,n){return e.style.setProperty(t,n)},QT=function(e,t,n){return e._gsap[t]=n},eE=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},tE=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},nE=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Kt="transform",ai=Kt+"Origin",iE=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in Nr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=ar[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Ur(i,a)}):this.tfm[e]=o.x?o[e]:Ur(i,e),e===ai&&(this.tfm.zOrigin=o.zOrigin);else return ar.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Kt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ai,t,"")),e=Kt}(s||t)&&this.props.push(e,t,s[e])},n_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},rE=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Ep,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Tp(),(!s||!s.isStart)&&!n[Kt]&&(n_(n),i.zOrigin&&n[ai]&&(n[ai]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},i_=function(e,t){var n={target:e,props:[],revert:rE,save:iE};return e._gsap||Nn.core.getCache(e),t&&t.split(",").forEach(function(i){return n.save(i)}),n},r_,Mp=function(e,t){var n=ds.createElementNS?ds.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ds.createElement(e);return n&&n.style?n:ds.createElement(e)},lr=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Ep,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,la(t)||t,1)||""},$g="O,Moz,ms,Ms,Webkit".split(","),la=function(e,t,n){var i=t||Zs,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!($g[o]+e in s););return o<0?null:(o===3?"ms":o>=0?$g[o]:"")+e},bp=function(){XT()&&window.document&&(Xg=window,ds=Xg.document,oa=ds.documentElement,Zs=Mp("div")||{style:{}},WT=Mp("div"),Kt=la(Kt),ai=Kt+"Origin",Zs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",r_=!!la("perspective"),Tp=Nn.core.reverting,wp=1)},xp=function r(e){var t=Mp("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(oa.appendChild(t),t.appendChild(this),this.style.display="block",e)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),oa.removeChild(t),this.style.cssText=s,o},Zg=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},s_=function(e){var t;try{t=e.getBBox()}catch{t=xp.call(e,!0)}return t&&(t.width||t.height)||e.getBBox===xp||(t=xp.call(e,!0)),t&&!t.width&&!t.x&&!t.y?{x:+Zg(e,["x","cx","x1"])||0,y:+Zg(e,["y","cy","y1"])||0,width:0,height:0}:t},o_=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&s_(e))},Js=function(e,t){if(t){var n=e.style,i;t in Nr&&t!==ai&&(t=Kt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Ep,"-$1").toLowerCase())):n.removeAttribute(t)}},ps=function(e,t,n,i,s,o){var a=new Gn(e._pt,t,n,0,1,o?t_:e_);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},Jg={deg:1,rad:1,turn:1},sE={grid:1,flex:1},ms=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Zs.style,l=qT.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",g,_,p,m;if(i===o||!s||Jg[i]||Jg[o])return s;if(o!=="px"&&!f&&(s=r(e,t,n,"px")),m=e.getCTM&&o_(e),(h||o==="%")&&(Nr[t]||~t.indexOf("adius")))return g=m?e.getBBox()[l?"width":"height"]:e[u],rn(h?s/g*d:s/100*g);if(a[l?"width":"height"]=d+(f?o:i),_=~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===ds||!_.appendChild)&&(_=ds.body),p=_._gsap,p&&h&&p.width&&l&&p.time===ri.time&&!p.uncache)return rn(s/p.width*d);if(h&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=d+i,g=e[u],y?e.style[t]=y:Js(e,t)}else(h||o==="%")&&!sE[lr(_,"display")]&&(a.position=lr(e,"position")),_===e&&(a.position="static"),_.appendChild(Zs),g=Zs[u],_.removeChild(Zs),a.position="absolute";return l&&h&&(p=us(_),p.time=ri.time,p.width=_[u]),rn(f?g*s/d:g&&s?d/g*s:0)},Ur=function(e,t,n,i){var s;return wp||bp(),t in ar&&t!=="transform"&&(t=ar[t],~t.indexOf(",")&&(t=t.split(",")[0])),Nr[t]&&t!=="transform"?(s=fl(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:vu(lr(e,ai))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=xu[t]&&xu[t](e,t,n)||lr(e,t)||lp(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ms(e,t,s,n)+n:s},oE=function(e,t,n,i){if(!n||n==="none"){var s=la(t,e,1),o=s&&lr(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=lr(e,"borderTopColor"))}var a=new Gn(this._pt,e.style,t,0,1,mp),l=0,c=0,u,d,f,h,g,_,p,m,y,v,x,E;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(_=e.style[t],e.style[t]=i,i=lr(e,t)||i,_?e.style[t]=_:Js(e,t)),u=[n,i],cp(u),n=u[0],i=u[1],f=n.match(Gs)||[],E=i.match(Gs)||[],E.length){for(;d=Gs.exec(i);)p=d[0],y=i.substring(l,d.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),p!==(_=f[c++]||"")&&(h=parseFloat(_)||0,x=_.substr((h+"").length),p.charAt(1)==="="&&(p=Ws(h,p)+x),m=parseFloat(p),v=p.substr((m+"").length),l=Gs.lastIndex-v.length,v||(v=v||oi.units[t]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(h=ms(e,t,_,v)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:h,c:m-h,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?t_:e_;return ip.test(i)&&(a.e=0),this._pt=a,a},Kg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},aE=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Kg[n]||n,t[1]=Kg[i]||i,t.join(" ")},lE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Nr[a]&&(l=1,a=a==="transformOrigin"?ai:Kt),Js(n,a);l&&(Js(n,Kt),o&&(o.svg&&n.removeAttribute("transform"),fl(n,1),o.uncache=1,n_(i)))}},xu={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Gn(e._pt,t,n,0,0,lE);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},hl=[1,0,0,1,0,0],a_={},l_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},jg=function(e){var t=lr(e,Kt);return l_(t)?hl:t.substr(7).match(np).map(rn)},Ap=function(e,t){var n=e._gsap||us(e),i=e.style,s=jg(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?hl:s):(s===hl&&!e.offsetParent&&e!==oa&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent)&&(c=1,a=e.nextElementSibling,oa.appendChild(e)),s=jg(e),l?i.display=l:Js(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):oa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Sp=function(e,t,n,i,s,o){var a=e._gsap,l=s||Ap(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,h=l[0],g=l[1],_=l[2],p=l[3],m=l[4],y=l[5],v=t.split(" "),x=parseFloat(v[0])||0,E=parseFloat(v[1])||0,w,S,C,b;n?l!==hl&&(S=h*p-g*_)&&(C=x*(p/S)+E*(-_/S)+(_*y-p*m)/S,b=x*(-g/S)+E*(h/S)-(h*y-g*m)/S,x=C,E=b):(w=s_(e),x=w.x+(~v[0].indexOf("%")?x/100*w.width:x),E=w.y+(~(v[1]||v[0]).indexOf("%")?E/100*w.height:E)),i||i!==!1&&a.smooth?(m=x-c,y=E-u,a.xOffset=d+(m*h+y*_)-m,a.yOffset=f+(m*g+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=E,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[ai]="0px 0px",o&&(ps(o,a,"xOrigin",c,x),ps(o,a,"yOrigin",u,E),ps(o,a,"xOffset",d,a.xOffset),ps(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+E)},fl=function(e,t){var n=e._gsap||new up(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=lr(e,ai)||"0",u,d,f,h,g,_,p,m,y,v,x,E,w,S,C,b,M,I,N,z,G,j,H,ee,$,ue,L,me,ke,rt,te,fe;return u=d=f=_=p=m=y=v=x=0,h=g=1,n.svg=!!(e.getCTM&&o_(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Kt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Kt]!=="none"?l[Kt]:"")),i.scale=i.rotate=i.translate="none"),S=Ap(e,n.svg),n.svg&&(n.uncache?($=e.getBBox(),c=n.xOrigin-$.x+"px "+(n.yOrigin-$.y)+"px",ee=""):ee=!t&&e.getAttribute("data-svg-origin"),Sp(e,ee||c,!!ee||n.originIsAbsolute,n.smooth!==!1,S)),E=n.xOrigin||0,w=n.yOrigin||0,S!==hl&&(I=S[0],N=S[1],z=S[2],G=S[3],u=j=S[4],d=H=S[5],S.length===6?(h=Math.sqrt(I*I+N*N),g=Math.sqrt(G*G+z*z),_=I||N?sa(N,I)*$s:0,y=z||G?sa(z,G)*$s+_:0,y&&(g*=Math.abs(Math.cos(y*aa))),n.svg&&(u-=E-(E*I+w*z),d-=w-(E*N+w*G))):(fe=S[6],rt=S[7],L=S[8],me=S[9],ke=S[10],te=S[11],u=S[12],d=S[13],f=S[14],C=sa(fe,ke),p=C*$s,C&&(b=Math.cos(-C),M=Math.sin(-C),ee=j*b+L*M,$=H*b+me*M,ue=fe*b+ke*M,L=j*-M+L*b,me=H*-M+me*b,ke=fe*-M+ke*b,te=rt*-M+te*b,j=ee,H=$,fe=ue),C=sa(-z,ke),m=C*$s,C&&(b=Math.cos(-C),M=Math.sin(-C),ee=I*b-L*M,$=N*b-me*M,ue=z*b-ke*M,te=G*M+te*b,I=ee,N=$,z=ue),C=sa(N,I),_=C*$s,C&&(b=Math.cos(C),M=Math.sin(C),ee=I*b+N*M,$=j*b+H*M,N=N*b-I*M,H=H*b-j*M,I=ee,j=$),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,m=180-m),h=rn(Math.sqrt(I*I+N*N+z*z)),g=rn(Math.sqrt(H*H+fe*fe)),C=sa(j,H),y=Math.abs(C)>2e-4?C*$s:0,x=te?1/(te<0?-te:te):0),n.svg&&(ee=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!l_(lr(e,Kt)),ee&&e.setAttribute("transform",ee))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(h*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=rn(h),n.scaleY=rn(g),n.rotation=rn(_)+a,n.rotationX=rn(p)+a,n.rotationY=rn(m)+a,n.skewX=y+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ai]=vu(c)),n.xOffset=n.yOffset=0,n.force3D=oi.force3D,n.renderTransform=n.svg?uE:r_?c_:cE,n.uncache=0,n},vu=function(e){return(e=e.split(" "))[0]+" "+e[1]},vp=function(e,t,n){var i=Cn(t);return rn(parseFloat(t)+parseFloat(ms(e,"x",n+"px",i)))+i},cE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,c_(e,t)},qs="0deg",ul="0px",Ys=") ",c_=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,g=n.scaleX,_=n.scaleY,p=n.transformPerspective,m=n.force3D,y=n.target,v=n.zOrigin,x="",E=m==="auto"&&e&&e!==1||m===!0;if(v&&(d!==qs||u!==qs)){var w=parseFloat(u)*aa,S=Math.sin(w),C=Math.cos(w),b;w=parseFloat(d)*aa,b=Math.cos(w),o=vp(y,o,S*b*-v),a=vp(y,a,-Math.sin(w)*-v),l=vp(y,l,C*b*-v+v)}p!==ul&&(x+="perspective("+p+Ys),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(E||o!==ul||a!==ul||l!==ul)&&(x+=l!==ul||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ys),c!==qs&&(x+="rotate("+c+Ys),u!==qs&&(x+="rotateY("+u+Ys),d!==qs&&(x+="rotateX("+d+Ys),(f!==qs||h!==qs)&&(x+="skew("+f+", "+h+Ys),(g!==1||_!==1)&&(x+="scale("+g+", "+_+Ys),y.style[Kt]=x||"translate(0, 0)"},uE=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,g=n.xOrigin,_=n.yOrigin,p=n.xOffset,m=n.yOffset,y=n.forceCSS,v=parseFloat(o),x=parseFloat(a),E,w,S,C,b;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=aa,c*=aa,E=Math.cos(l)*d,w=Math.sin(l)*d,S=Math.sin(l-c)*-f,C=Math.cos(l-c)*f,c&&(u*=aa,b=Math.tan(c-u),b=Math.sqrt(1+b*b),S*=b,C*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),E*=b,w*=b)),E=rn(E),w=rn(w),S=rn(S),C=rn(C)):(E=d,C=f,w=S=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=ms(h,"x",o,"px"),x=ms(h,"y",a,"px")),(g||_||p||m)&&(v=rn(v+g-(g*E+_*S)+p),x=rn(x+_-(g*w+_*C)+m)),(i||s)&&(b=h.getBBox(),v=rn(v+i/100*b.width),x=rn(x+s/100*b.height)),b="matrix("+E+","+w+","+S+","+C+","+v+","+x+")",h.setAttribute("transform",b),y&&(h.style[Kt]=b)},hE=function(e,t,n,i,s){var o=360,a=xn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?$s:1),c=l-i,u=i+c+"deg",d,f;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Yg)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Yg)%o-~~(c/o)*o)),e._pt=f=new Gn(e._pt,t,n,i,c,$T),f.e=u,f.u="deg",e._props.push(n),f},Qg=function(e,t){for(var n in t)e[n]=t[n];return e},fE=function(e,t,n){var i=Qg({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,f,h,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Kt]=t,a=fl(n,1),Js(n,Kt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Kt],o[Kt]=t,a=fl(n,1),o[Kt]=c);for(l in Nr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=Cn(c),g=Cn(u),d=h!==g?ms(n,l,c,g):parseFloat(c),f=parseFloat(u),e._pt=new Gn(e._pt,a,l,d,f-d,yp),e._pt.u=g||0,e._props.push(l));Qg(a,i)};Hn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});xu[e>1?"border"+r:r]=function(a,l,c,u,d){var f,h;if(arguments.length<4)return f=o.map(function(g){return Ur(a,g,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},o.forEach(function(g,_){return h[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,h,d)}});var Cp={name:"css",register:bp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,d,f,h,g,_,p,m,y,v,x,E,w,S,C;wp||bp(),this.styles=this.styles||i_(e),C=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(ii[_]&&fp(_,t,n,i,e,s)))){if(h=typeof u,g=xu[_],h==="function"&&(u=u.call(n,i,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=ra(u)),g)g(this,e,_,u,n)&&(S=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Lr.lastIndex=0,Lr.test(c)||(p=Cn(c),m=Cn(u)),m?p!==m&&(c=ms(e,_,c,m)+m):p&&(u+=p),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),C.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,s):l[_],xn(c)&&~c.indexOf("random(")&&(c=ra(c)),Cn(c+"")||c==="auto"||(c+=oi.units[_]||Cn(Ur(e,_))||""),(c+"").charAt(1)==="="&&(c=Ur(e,_))):c=Ur(e,_),f=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),d=parseFloat(u),_ in ar&&(_==="autoAlpha"&&(f===1&&Ur(e,"visibility")==="hidden"&&d&&(f=0),C.push("visibility",0,a.visibility),ps(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=ar[_],~_.indexOf(",")&&(_=_.split(",")[0]))),v=_ in Nr,v){if(this.styles.save(_),x||(E=e._gsap,E.renderTransform&&!t.parseTransform||fl(e,t.parseTransform),w=t.smoothOrigin!==!1&&E.smooth,x=this._pt=new Gn(this._pt,a,Kt,0,1,E.renderTransform,E,0,-1),x.dep=1),_==="scale")this._pt=new Gn(this._pt,E,"scaleY",E.scaleY,(y?Ws(E.scaleY,y+d):d)-E.scaleY||0,yp),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){C.push(ai,0,a[ai]),u=aE(u),E.svg?Sp(e,u,0,w,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&ps(this,E,"zOrigin",E.zOrigin,m),ps(this,a,_,vu(c),vu(u)));continue}else if(_==="svgOrigin"){Sp(e,u,1,w,0,this);continue}else if(_ in a_){hE(this,E,_,f,y?Ws(f,y+u):u);continue}else if(_==="smoothOrigin"){ps(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){fE(this,u,e);continue}}else _ in a||(_=la(_)||_);if(v||(d||d===0)&&(f||f===0)&&!YT.test(u)&&_ in a)p=(c+"").substr((f+"").length),d||(d=0),m=Cn(u)||(_ in oi.units?oi.units[_]:p),p!==m&&(f=ms(e,_,c,m)),this._pt=new Gn(this._pt,v?E:a,_,f,(y?Ws(f,y+d):d)-f,!v&&(m==="px"||_==="zIndex")&&t.autoRound!==!1?JT:yp),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=ZT);else if(_ in a)oE.call(this,e,_,c,y?y+u:u);else if(_ in e)this.add(e,_,c||e[_],y?y+u:u,i,s);else if(_!=="parseTransform"){du(_,u);continue}v||(_ in a?C.push(_,0,a[_]):C.push(_,1,c||e[_])),o.push(_)}}S&&_p(this)},render:function(e,t){if(t.tween._time||!Tp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ur,aliases:ar,getSetter:function(e,t,n){var i=ar[t];return i&&i.indexOf(",")<0&&(t=i),t in Nr&&t!==ai&&(e._gsap.x||Ur(e,"x"))?n&&qg===n?t==="scale"?eE:QT:(qg=n||{})&&(t==="scale"?tE:nE):e.style&&!fu(e.style[t])?KT:~t.indexOf("-")?jT:_u(e,t)},core:{_removeProperty:Js,_getMatrix:Ap}};Nn.utils.checkPrefix=la;Nn.core.getStyleSaver=i_;(function(r,e,t,n){var i=Hn(r+","+e+","+t,function(s){Nr[s]=1});Hn(e,function(s){oi.units[s]="deg",a_[s]=1}),ar[i[13]]=r+","+e,Hn(n,function(s){var o=s.split(":");ar[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Hn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){oi.units[r]="px"});Nn.registerPlugin(Cp);var Ut=Nn.registerPlugin(Cp)||Nn,GA=Ut.core.Tween;function u_(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function dE(r,e,t){return e&&u_(r.prototype,e),t&&u_(r,t),r}var Rn,bu,pE,xi,gs,_s,ua,f_,Ks,pl,d_,Or,Xi,p_,m_=function(){return Rn||typeof window<"u"&&(Rn=window.gsap)&&Rn.registerPlugin&&Rn},g_=1,ca=[],xt=[],qi=[],ml=Date.now,Rp=function(e,t){return t},mE=function(){var e=pl.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,xt),i.push.apply(i,qi),xt=n,qi=i,Rp=function(o,a){return t[o](a)}},zr=function(e,t){return~qi.indexOf(e)&&qi[qi.indexOf(e)+1][t]},gl=function(e){return!!~d_.indexOf(e)},Xn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},Wn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},yu="scrollLeft",Mu="scrollTop",Pp=function(){return Or&&Or.isPressed||xt.cache++},Su=function(e,t){var n=function i(s){if(s||s===0){g_&&(xi.history.scrollRestoration="manual");var o=Or&&Or.isPressed;s=i.v=Math.round(s)||(Or&&Or.iOS?1:0),e(s),i.cacheID=xt.cache,o&&Rp("ss",s)}else(t||xt.cache!==i.cacheID||Rp("ref"))&&(i.cacheID=xt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},On={s:yu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Su(function(r){return arguments.length?xi.scrollTo(r,fn.sc()):xi.pageXOffset||gs[yu]||_s[yu]||ua[yu]||0})},fn={s:Mu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:On,sc:Su(function(r){return arguments.length?xi.scrollTo(On.sc(),r):xi.pageYOffset||gs[Mu]||_s[Mu]||ua[Mu]||0})},qn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Rn.utils.toArray)(e)[0]||(typeof e=="string"&&Rn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Fr=function(e,t){var n=t.s,i=t.sc;gl(e)&&(e=gs.scrollingElement||_s);var s=xt.indexOf(e),o=i===fn.sc?1:2;!~s&&(s=xt.push(e)-1),xt[s+o]||Xn(e,"scroll",Pp);var a=xt[s+o],l=a||(xt[s+o]=Su(zr(e,n),!0)||(gl(e)?i:Su(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Rn.getProperty(e,"scrollBehavior")==="smooth"),l},wu=function(e,t,n){var i=e,s=e,o=ml(),a=o,l=t||50,c=Math.max(500,l*3),u=function(g,_){var p=ml();_||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},f=function(g){var _=a,p=s,m=ml();return(g||g===0)&&g!==i&&u(g),o===a||m-a>c?0:(i+(n?p:-p))/((n?m:o)-_)*1e3};return{update:u,reset:d,getVelocity:f}},dl=function(e,t){return t&&!e._gsapAllow&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},h_=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},__=function(){pl=Rn.core.globals().ScrollTrigger,pl&&pl.core&&mE()},x_=function(e){return Rn=e||m_(),!bu&&Rn&&typeof document<"u"&&document.body&&(xi=window,gs=document,_s=gs.documentElement,ua=gs.body,d_=[xi,gs,_s,ua],pE=Rn.utils.clamp,p_=Rn.core.context||function(){},Ks="onpointerenter"in ua?"pointer":"mouse",f_=sn.isTouch=xi.matchMedia&&xi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in xi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Xi=sn.eventTypes=("ontouchstart"in _s?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in _s?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return g_=0},500),__(),bu=1),bu};On.op=fn;xt.cache=0;var sn=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){bu||x_(Rn)||console.warn("Please gsap.registerPlugin(Observer)"),pl||__();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,g=n.wheelSpeed,_=n.event,p=n.onDragStart,m=n.onDragEnd,y=n.onDrag,v=n.onPress,x=n.onRelease,E=n.onRight,w=n.onLeft,S=n.onUp,C=n.onDown,b=n.onChangeX,M=n.onChangeY,I=n.onChange,N=n.onToggleX,z=n.onToggleY,G=n.onHover,j=n.onHoverEnd,H=n.onMove,ee=n.ignoreCheck,$=n.isNormalizer,ue=n.onGestureStart,L=n.onGestureEnd,me=n.onWheel,ke=n.onEnable,rt=n.onDisable,te=n.onClick,fe=n.scrollSpeed,ve=n.capture,he=n.allowClicks,Ie=n.lockAxis,Le=n.onLockAxis;this.target=a=qn(a)||_s,this.vars=n,h&&(h=Rn.utils.toArray(h)),i=i||1e-9,s=s||0,g=g||1,fe=fe||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(xi.getComputedStyle(ua).lineHeight)||22);var J,ce,B,V,P,ge,ie,F=this,pe=0,Fe=0,ye=n.passive||!u,R=Fr(a,On),T=Fr(a,fn),X=R(),Y=T(),q=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Xi[0]==="pointerdown",ne=gl(a),Ee=a.ownerDocument||gs,Me=[0,0,0],Ae=[0,0,0],Je=0,de=function(){return Je=ml()},be=function(We,ct){return(F.event=We)&&h&&~h.indexOf(We.target)||ct&&q&&We.pointerType!=="touch"||ee&&ee(We,ct)},qe=function(){F._vx.reset(),F._vy.reset(),ce.pause(),d&&d(F)},Ye=function(){var We=F.deltaX=h_(Me),ct=F.deltaY=h_(Ae),D=Math.abs(We)>=i,se=Math.abs(ct)>=i;I&&(D||se)&&I(F,We,ct,Me,Ae),D&&(E&&F.deltaX>0&&E(F),w&&F.deltaX<0&&w(F),b&&b(F),N&&F.deltaX<0!=pe<0&&N(F),pe=F.deltaX,Me[0]=Me[1]=Me[2]=0),se&&(C&&F.deltaY>0&&C(F),S&&F.deltaY<0&&S(F),M&&M(F),z&&F.deltaY<0!=Fe<0&&z(F),Fe=F.deltaY,Ae[0]=Ae[1]=Ae[2]=0),(V||B)&&(H&&H(F),B&&(y(F),B=!1),V=!1),ge&&!(ge=!1)&&Le&&Le(F),P&&(me(F),P=!1),J=0},De=function(We,ct,D){Me[D]+=We,Ae[D]+=ct,F._vx.update(We),F._vy.update(ct),c?J||(J=requestAnimationFrame(Ye)):Ye()},et=function(We,ct){Ie&&!ie&&(F.axis=ie=Math.abs(We)>Math.abs(ct)?"x":"y",ge=!0),ie!=="y"&&(Me[2]+=We,F._vx.update(We,!0)),ie!=="x"&&(Ae[2]+=ct,F._vy.update(ct,!0)),c?J||(J=requestAnimationFrame(Ye)):Ye()},tt=function(We){if(!be(We,1)){We=dl(We,u);var ct=We.clientX,D=We.clientY,se=ct-F.x,oe=D-F.y,Ce=F.isDragging;F.x=ct,F.y=D,(Ce||Math.abs(F.startX-ct)>=s||Math.abs(F.startY-D)>=s)&&(y&&(B=!0),Ce||(F.isDragging=!0),et(se,oe),Ce||p&&p(F))}},yt=F.onPress=function(Ue){be(Ue,1)||Ue&&Ue.button||(F.axis=ie=null,ce.pause(),F.isPressed=!0,Ue=dl(Ue),pe=Fe=0,F.startX=F.x=Ue.clientX,F.startY=F.y=Ue.clientY,F._vx.reset(),F._vy.reset(),Xn($?a:Ee,Xi[1],tt,ye,!0),F.deltaX=F.deltaY=0,v&&v(F))},O=F.onRelease=function(Ue){if(!be(Ue,1)){Wn($?a:Ee,Xi[1],tt,!0);var We=!isNaN(F.y-F.startY),ct=F.isDragging,D=ct&&(Math.abs(F.x-F.startX)>3||Math.abs(F.y-F.startY)>3),se=dl(Ue);!D&&We&&(F._vx.reset(),F._vy.reset(),u&&he&&Rn.delayedCall(.08,function(){if(ml()-Je>300&&!Ue.defaultPrevented){if(Ue.target.click)Ue.target.click();else if(Ee.createEvent){var oe=Ee.createEvent("MouseEvents");oe.initMouseEvent("click",!0,!0,xi,1,se.screenX,se.screenY,se.clientX,se.clientY,!1,!1,!1,!1,0,null),Ue.target.dispatchEvent(oe)}}})),F.isDragging=F.isGesturing=F.isPressed=!1,d&&ct&&!$&&ce.restart(!0),m&&ct&&m(F),x&&x(F,D)}},Re=function(We){return We.touches&&We.touches.length>1&&(F.isGesturing=!0)&&ue(We,F.isDragging)},Q=function(){return(F.isGesturing=!1)||L(F)},re=function(We){if(!be(We)){var ct=R(),D=T();De((ct-X)*fe,(D-Y)*fe,1),X=ct,Y=D,d&&ce.restart(!0)}},Se=function(We){if(!be(We)){We=dl(We,u),me&&(P=!0);var ct=(We.deltaMode===1?l:We.deltaMode===2?xi.innerHeight:1)*g;De(We.deltaX*ct,We.deltaY*ct,0),d&&!$&&ce.restart(!0)}},Te=function(We){if(!be(We)){var ct=We.clientX,D=We.clientY,se=ct-F.x,oe=D-F.y;F.x=ct,F.y=D,V=!0,d&&ce.restart(!0),(se||oe)&&et(se,oe)}},it=function(We){F.event=We,G(F)},Tt=function(We){F.event=We,j(F)},Xt=function(We){return be(We)||dl(We,u)&&te(F)};ce=F._dc=Rn.delayedCall(f||.25,qe).pause(),F.deltaX=F.deltaY=0,F._vx=wu(0,50,!0),F._vy=wu(0,50,!0),F.scrollX=R,F.scrollY=T,F.isDragging=F.isGesturing=F.isPressed=!1,p_(this),F.enable=function(Ue){return F.isEnabled||(Xn(ne?Ee:a,"scroll",Pp),o.indexOf("scroll")>=0&&Xn(ne?Ee:a,"scroll",re,ye,ve),o.indexOf("wheel")>=0&&Xn(a,"wheel",Se,ye,ve),(o.indexOf("touch")>=0&&f_||o.indexOf("pointer")>=0)&&(Xn(a,Xi[0],yt,ye,ve),Xn(Ee,Xi[2],O),Xn(Ee,Xi[3],O),he&&Xn(a,"click",de,!0,!0),te&&Xn(a,"click",Xt),ue&&Xn(Ee,"gesturestart",Re),L&&Xn(Ee,"gestureend",Q),G&&Xn(a,Ks+"enter",it),j&&Xn(a,Ks+"leave",Tt),H&&Xn(a,Ks+"move",Te)),F.isEnabled=!0,Ue&&Ue.type&&yt(Ue),ke&&ke(F)),F},F.disable=function(){F.isEnabled&&(ca.filter(function(Ue){return Ue!==F&&gl(Ue.target)}).length||Wn(ne?Ee:a,"scroll",Pp),F.isPressed&&(F._vx.reset(),F._vy.reset(),Wn($?a:Ee,Xi[1],tt,!0)),Wn(ne?Ee:a,"scroll",re,ve),Wn(a,"wheel",Se,ve),Wn(a,Xi[0],yt,ve),Wn(Ee,Xi[2],O),Wn(Ee,Xi[3],O),Wn(a,"click",de,!0),Wn(a,"click",Xt),Wn(Ee,"gesturestart",Re),Wn(Ee,"gestureend",Q),Wn(a,Ks+"enter",it),Wn(a,Ks+"leave",Tt),Wn(a,Ks+"move",Te),F.isEnabled=F.isPressed=F.isDragging=!1,rt&&rt(F))},F.kill=F.revert=function(){F.disable();var Ue=ca.indexOf(F);Ue>=0&&ca.splice(Ue,1),Or===F&&(Or=0)},ca.push(F),$&&gl(a)&&(Or=F),F.enable(_)},dE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();sn.version="3.12.5";sn.create=function(r){return new sn(r)};sn.register=x_;sn.getAll=function(){return ca.slice()};sn.getById=function(r){return ca.filter(function(e){return e.vars.id===r})[0]};m_()&&Rn.registerPlugin(sn);var Ge,da,St,jt,Yi,Wt,O_,ku,Rl,Sl,xl,Tu,Fn,Wu,zp,$n,v_,y_,pa,F_,Ip,z_,Yn,Bp,B_,k_,xs,kp,Xp,ma,qp,Vu,Vp,Lp,Eu=1,zn=Date.now,Dp=zn(),Li=0,vl=0,M_=function(e,t,n){var i=yi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},b_=function(e,t){return t&&(!yi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},gE=function r(){return vl&&requestAnimationFrame(r)},S_=function(){return Wu=1},w_=function(){return Wu=0},cr=function(e){return e},yl=function(e){return Math.round(e*1e5)/1e5||0},V_=function(){return typeof window<"u"},H_=function(){return Ge||V_()&&(Ge=window.gsap)&&Ge.registerPlugin&&Ge},io=function(e){return!!~O_.indexOf(e)},G_=function(e){return(e==="Height"?qp:St["inner"+e])||Yi["client"+e]||Wt["client"+e]},W_=function(e){return zr(e,"getBoundingClientRect")||(io(e)?function(){return Bu.width=St.innerWidth,Bu.height=qp,Bu}:function(){return Br(e)})},_E=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=zr(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?G_(s):e["client"+s])||0}},xE=function(e,t){return!t||~qi.indexOf(e)?W_(e):function(){return Bu}},ur=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=zr(e,n))?o()-W_(e)()[s]:io(e)?(Yi[n]||Wt[n])-G_(i):e[n]-e["offset"+i])},Au=function(e,t){for(var n=0;n<pa.length;n+=3)(!t||~t.indexOf(pa[n+1]))&&e(pa[n],pa[n+1],pa[n+2])},yi=function(e){return typeof e=="string"},Jn=function(e){return typeof e=="function"},Ml=function(e){return typeof e=="number"},js=function(e){return typeof e=="object"},_l=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Up=function(e,t){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e)}):t(e);n&&n.totalTime&&(e.callbackAnimation=n)}},ha=Math.abs,X_="left",q_="top",Yp="right",$p="bottom",eo="width",to="height",wl="Right",Tl="Left",El="Top",Al="Bottom",dn="padding",Pi="margin",_a="Width",Zp="Height",vn="px",Ii=function(e){return St.getComputedStyle(e)},vE=function(e){var t=Ii(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},T_=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Br=function(e,t){var n=t&&Ii(e)[zp]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ge.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect();return n&&n.progress(0).kill(),i},Hu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Y_=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},yE=function(e){return function(t){return Ge.utils.snap(Y_(e),t)}},Jp=function(e){var t=Ge.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},ME=function(e){return function(t,n){return Jp(Y_(e))(t,n.direction)}},Cu=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},wn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},Sn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Ru=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},E_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Pu={toggleActions:"play",anticipatePin:0},Gu={top:0,left:0,center:.5,bottom:1,right:1},Nu=function(e,t){if(yi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Gu?Gu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Iu=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,g=jt.createElement("div"),_=io(n)||zr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=_?Wt:n,y=e.indexOf("start")!==-1,v=y?c:u,x="border-color:"+v+";font-size:"+d+";color:"+v+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(x+=(i===fn?Yp:$p)+":"+(o+parseFloat(f))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=x,g.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(g,m.children[0]):m.appendChild(g),g._offset=g["offset"+i.op.d2],Ou(g,0,i,y),g},Ou=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+_a]=1,s["border"+a+_a]=0,s[n.p]=t+"px",Ge.set(e,s)},vt=[],Hp={},Pl,A_=function(){return zn()-Li>34&&(Pl||(Pl=requestAnimationFrame(kr)))},fa=function(){(!Yn||!Yn.isPressed||Yn.startX>Wt.clientWidth)&&(xt.cache++,Yn?Pl||(Pl=requestAnimationFrame(kr)):kr(),Li||so("scrollStart"),Li=zn())},Np=function(){k_=St.innerWidth,B_=St.innerHeight},bl=function(){xt.cache++,!Fn&&!z_&&!jt.fullscreenElement&&!jt.webkitFullscreenElement&&(!Bp||k_!==St.innerWidth||Math.abs(St.innerHeight-B_)>St.innerHeight*.25)&&ku.restart(!0)},ro={},bE=[],$_=function r(){return Sn(gt,"scrollEnd",r)||Qs(!0)},so=function(e){return ro[e]&&ro[e].map(function(t){return t()})||bE},vi=[],Z_=function(e){for(var t=0;t<vi.length;t+=5)(!e||vi[t+4]&&vi[t+4].query===e)&&(vi[t].style.cssText=vi[t+1],vi[t].getBBox&&vi[t].setAttribute("transform",vi[t+2]||""),vi[t+3].uncache=1)},Kp=function(e,t){var n;for($n=0;$n<vt.length;$n++)n=vt[$n],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Vu=!0,t&&Z_(t),t||so("revert")},J_=function(e,t){xt.cache++,(t||!Zn)&&xt.forEach(function(n){return Jn(n)&&n.cacheID++&&(n.rec=0)}),yi(e)&&(St.history.scrollRestoration=Xp=e)},Zn,no=0,C_,SE=function(){if(C_!==no){var e=C_=no;requestAnimationFrame(function(){return e===no&&Qs(!0)})}},K_=function(){Wt.appendChild(ma),qp=!Yn&&ma.offsetHeight||St.innerHeight,Wt.removeChild(ma)},R_=function(e){return Rl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Qs=function(e,t){if(Li&&!e&&!Vu){wn(gt,"scrollEnd",$_);return}K_(),Zn=gt.isRefreshing=!0,xt.forEach(function(i){return Jn(i)&&++i.cacheID&&(i.rec=i())});var n=so("refreshInit");F_&&gt.sort(),t||Kp(),xt.forEach(function(i){Jn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),vt.slice(0).forEach(function(i){return i.refresh()}),Vu=!1,vt.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Vp=1,R_(!0),vt.forEach(function(i){var s=ur(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),R_(!1),Vp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),xt.forEach(function(i){Jn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),J_(Xp,1),ku.pause(),no++,Zn=2,kr(2),vt.forEach(function(i){return Jn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Zn=gt.isRefreshing=!1,so("refresh")},Gp=0,Fu=1,Cl,kr=function(e){if(e===2||!Zn&&!Vu){gt.isUpdating=!0,Cl&&Cl.update(0);var t=vt.length,n=zn(),i=n-Dp>=50,s=t&&vt[0].scroll();if(Fu=Gp>s?-1:1,Zn||(Gp=s),i&&(Li&&!Wu&&n-Li>200&&(Li=0,so("scrollEnd")),xl=Dp,Dp=n),Fu<0){for($n=t;$n-- >0;)vt[$n]&&vt[$n].update(0,i);Fu=1}else for($n=0;$n<t;$n++)vt[$n]&&vt[$n].update(0,i);gt.isUpdating=!1}Pl=0},Wp=[X_,q_,$p,Yp,Pi+Al,Pi+wl,Pi+El,Pi+Tl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],zu=Wp.concat([eo,to,"boxSizing","max"+_a,"max"+Zp,"position",Pi,dn,dn+El,dn+wl,dn+Al,dn+Tl]),wE=function(e,t,n){ga(n);var i=e._gsap;if(i.spacerIsNative)ga(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Op=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Wp.length,o=t.style,a=e.style,l;s--;)l=Wp[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[$p]=a[Yp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[eo]=Hu(e,On)+vn,o[to]=Hu(e,fn)+vn,o[dn]=a[Pi]=a[q_]=a[X_]="0",ga(i),a[eo]=a["max"+_a]=n[eo],a[to]=a["max"+Zp]=n[to],a[dn]=n[dn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},TE=/([A-Z])/g,ga=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||Ge.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(TE,"-$1").toLowerCase())}},Lu=function(e){for(var t=zu.length,n=e.style,i=[],s=0;s<t;s++)i.push(zu[s],n[zu[s]]);return i.t=e,i},EE=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Bu={left:0,top:0},P_=function(e,t,n,i,s,o,a,l,c,u,d,f,h,g){Jn(e)&&(e=e(l)),yi(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Nu("0"+e.substr(3),n):0));var _=h?h.time():0,p,m,y;if(h&&h.seek(0),isNaN(e)||(e=+e),Ml(e))h&&(e=Ge.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),a&&Ou(a,n,i,!0);else{Jn(t)&&(t=t(l));var v=(e||"0").split(" "),x,E,w,S;y=qn(t,l)||Wt,x=Br(y)||{},(!x||!x.left&&!x.top)&&Ii(y).display==="none"&&(S=y.style.display,y.style.display="block",x=Br(y),S?y.style.display=S:y.style.removeProperty("display")),E=Nu(v[0],x[i.d]),w=Nu(v[1]||"0",n),e=x[i.p]-c[i.p]-u+E+s-w,a&&Ou(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(g&&(l[g]=e||-.001,e<0&&(e=0)),o){var C=e+n,b=o._isStart;p="scroll"+i.d2,Ou(o,C,i,b&&C>20||!b&&(d?Math.max(Wt[p],Yi[p]):o.parentNode[p])<=C+1),d&&(c=Br(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+vn))}return h&&y&&(p=Br(y),h.seek(f),m=Br(y),h._caScrollDist=p[i.p]-m[i.p],e=e/h._caScrollDist*f),h&&h.seek(_),h?e:Math.round(e)},AE=/(webkit|moz|length|cssText|inset)/i,I_=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Wt){e._stOrig=s.cssText,a=Ii(e);for(o in a)!+o&&!AE.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;Ge.core.getCache(e).uncache=1,t.appendChild(e)}},j_=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},Du=function(e,t,n){var i={};i[t.p]="+="+n,Ge.set(e,i)},L_=function(e,t){var n=Fr(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,d){var f=o.tween,h=l.onComplete,g={};c=c||n();var _=j_(n,c,function(){f.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){xt.cache++,o.tween&&kr()},l.onComplete=function(){o.tween=0,h&&h.call(f)},f=o.tween=Ge.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},wn(e,"wheel",n.wheelHandler),gt.isTouch&&wn(e,"touchmove",n.wheelHandler),s},gt=(function(){function r(t,n){da||r.register(Ge)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),kp(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!vl){this.update=this.refresh=this.kill=cr;return}n=T_(yi(n)||Ml(n)||n.nodeType?{trigger:n}:n,Pu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,v=s.once,x=s.snap,E=s.pinReparent,w=s.pinSpacer,S=s.containerAnimation,C=s.fastScrollEnd,b=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?On:fn,I=!d&&d!==0,N=qn(n.scroller||St),z=Ge.core.getCache(N),G=io(N),j=("pinType"in n?n.pinType:zr(N,"pinType")||G&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],ee=I&&n.toggleActions.split(" "),$="markers"in n?n.markers:Pu.markers,ue=G?0:parseFloat(Ii(N)["border"+M.p2+_a])||0,L=this,me=n.onRefreshInit&&function(){return n.onRefreshInit(L)},ke=_E(N,G,M),rt=xE(N,G),te=0,fe=0,ve=0,he=Fr(N,M),Ie,Le,J,ce,B,V,P,ge,ie,F,pe,Fe,ye,R,T,X,Y,q,ne,Ee,Me,Ae,Je,de,be,qe,Ye,De,et,tt,yt,O,Re,Q,re,Se,Te,it,Tt;if(L._startClamp=L._endClamp=!1,L._dir=M,p*=45,L.scroller=N,L.scroll=S?S.time.bind(S):he,ce=he(),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(F_=1,n.refreshPriority===-9999&&(Cl=L)),z.tweenScroll=z.tweenScroll||{top:L_(N,fn),left:L_(N,On)},L.tweenTo=Ie=z.tweenScroll[M.p],L.scrubDuration=function(D){Re=Ml(D)&&D,Re?O?O.duration(D):O=Ge.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Re,paused:!0,onComplete:function(){return m&&m(L)}}):(O&&O.progress(1).kill(),O=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(d),tt=0,l||(l=i.vars.id)),x&&((!js(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Wt.style&&Ge.set(G?[Wt,Yi]:N,{scrollBehavior:"auto"}),xt.forEach(function(D){return Jn(D)&&D.target===(G?jt.scrollingElement||Yi:N)&&(D.smooth=!1)}),J=Jn(x.snapTo)?x.snapTo:x.snapTo==="labels"?yE(i):x.snapTo==="labelsDirectional"?ME(i):x.directional!==!1?function(D,se){return Jp(x.snapTo)(D,zn()-fe<500?0:se.direction)}:Ge.utils.snap(x.snapTo),Q=x.duration||{min:.1,max:2},Q=js(Q)?Sl(Q.min,Q.max):Sl(Q,Q),re=Ge.delayedCall(x.delay||Re/2||.1,function(){var D=he(),se=zn()-fe<500,oe=Ie.tween;if((se||Math.abs(L.getVelocity())<10)&&!oe&&!Wu&&te!==D){var Ce=(D-V)/R,$e=i&&!I?i.totalProgress():Ce,Ve=se?0:($e-yt)/(zn()-xl)*1e3||0,Ze=Ge.utils.clamp(-Ce,1-Ce,ha(Ve/2)*Ve/.185),ft=Ce+(x.inertia===!1?0:Ze),at,nt,st=x,on=st.onStart,Et=st.onInterrupt,Qt=st.onComplete;if(at=J(ft,L),Ml(at)||(at=ft),nt=Math.round(V+at*R),D<=P&&D>=V&&nt!==D){if(oe&&!oe._initted&&oe.data<=ha(nt-D))return;x.inertia===!1&&(Ze=at-Ce),Ie(nt,{duration:Q(ha(Math.max(ha(ft-$e),ha(at-$e))*.185/Ve/.05||0)),ease:x.ease||"power3",data:ha(nt-D),onInterrupt:function(){return re.restart(!0)&&Et&&Et(L)},onComplete:function(){L.update(),te=he(),i&&(O?O.resetTo("totalProgress",at,i._tTime/i._tDur):i.progress(at)),tt=yt=i&&!I?i.totalProgress():L.progress,y&&y(L),Qt&&Qt(L)}},D,Ze*R,nt-D-Ze*R),on&&on(L,Ie.tween)}}else L.isActive&&te!==D&&re.restart(!0)}).pause()),l&&(Hp[l]=L),f=L.trigger=qn(f||h!==!0&&h),Tt=f&&f._gsap&&f._gsap.stRevert,Tt&&(Tt=Tt(L)),h=h===!0?f:qn(h),yi(a)&&(a={targets:f,className:a}),h&&(g===!1||g===Pi||(g=!g&&h.parentNode&&h.parentNode.style&&Ii(h.parentNode).display==="flex"?!1:dn),L.pin=h,Le=Ge.core.getCache(h),Le.spacer?T=Le.pinState:(w&&(w=qn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Le.spacerIsNative=!!w,w&&(Le.spacerState=Lu(w))),Le.spacer=q=w||jt.createElement("div"),q.classList.add("pin-spacer"),l&&q.classList.add("pin-spacer-"+l),Le.pinState=T=Lu(h)),n.force3D!==!1&&Ge.set(h,{force3D:!0}),L.spacer=q=Le.spacer,et=Ii(h),de=et[g+M.os2],Ee=Ge.getProperty(h),Me=Ge.quickSetter(h,M.a,vn),Op(h,q,et),Y=Lu(h)),$){Fe=js($)?T_($,E_):E_,F=Iu("scroller-start",l,N,M,Fe,0),pe=Iu("scroller-end",l,N,M,Fe,0,F),ne=F["offset"+M.op.d2];var Xt=qn(zr(N,"content")||N);ge=this.markerStart=Iu("start",l,Xt,M,Fe,ne,0,S),ie=this.markerEnd=Iu("end",l,Xt,M,Fe,ne,0,S),S&&(it=Ge.quickSetter([ge,ie],M.a,vn)),!j&&!(qi.length&&zr(N,"fixedMarkers")===!0)&&(vE(G?Wt:N),Ge.set([F,pe],{force3D:!0}),qe=Ge.quickSetter(F,M.a,vn),De=Ge.quickSetter(pe,M.a,vn))}if(S){var Ue=S.vars.onUpdate,We=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){L.update(0,0,1),Ue&&Ue.apply(S,We||[])})}if(L.previous=function(){return vt[vt.indexOf(L)-1]},L.next=function(){return vt[vt.indexOf(L)+1]},L.revert=function(D,se){if(!se)return L.kill(!0);var oe=D!==!1||!L.enabled,Ce=Fn;oe!==L.isReverted&&(oe&&(Se=Math.max(he(),L.scroll.rec||0),ve=L.progress,Te=i&&i.progress()),ge&&[ge,ie,F,pe].forEach(function($e){return $e.style.display=oe?"none":"block"}),oe&&(Fn=L,L.update(oe)),h&&(!E||!L.isActive)&&(oe?wE(h,q,T):Op(h,q,Ii(h),be)),oe||L.update(oe),Fn=Ce,L.isReverted=oe)},L.refresh=function(D,se,oe,Ce){if(!((Fn||!L.enabled)&&!se)){if(h&&D&&Li){wn(r,"scrollEnd",$_);return}!Zn&&me&&me(L),Fn=L,Ie.tween&&!oe&&(Ie.tween.kill(),Ie.tween=0),O&&O.pause(),_&&i&&i.revert({kill:!1}).invalidate(),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var $e=ke(),Ve=rt(),Ze=S?S.duration():ur(N,M),ft=R<=.01,at=0,nt=Ce||0,st=js(oe)?oe.end:n.end,on=n.endTrigger||f,Et=js(oe)?oe.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),Qt=L.pinnedContainer=n.pinnedContainer&&qn(n.pinnedContainer,L),A=f&&Math.max(0,vt.indexOf(L))||0,k=A,Z,K,W,_e,xe,Pe,ze,Be,Qe,Ne,lt,Mt,At;for($&&js(oe)&&(Mt=Ge.getProperty(F,M.p),At=Ge.getProperty(pe,M.p));k--;)Pe=vt[k],Pe.end||Pe.refresh(0,1)||(Fn=L),ze=Pe.pin,ze&&(ze===f||ze===h||ze===Qt)&&!Pe.isReverted&&(Ne||(Ne=[]),Ne.unshift(Pe),Pe.revert(!0,!0)),Pe!==vt[k]&&(A--,k--);for(Jn(Et)&&(Et=Et(L)),Et=M_(Et,"start",L),V=P_(Et,f,$e,M,he(),ge,F,L,Ve,ue,j,Ze,S,L._startClamp&&"_startClamp")||(h?-.001:0),Jn(st)&&(st=st(L)),yi(st)&&!st.indexOf("+=")&&(~st.indexOf(" ")?st=(yi(Et)?Et.split(" ")[0]:"")+st:(at=Nu(st.substr(2),$e),st=yi(Et)?Et:(S?Ge.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,V):V)+at,on=f)),st=M_(st,"end",L),P=Math.max(V,P_(st||(on?"100% 0":Ze),on,$e,M,he()+at,ie,pe,L,Ve,ue,j,Ze,S,L._endClamp&&"_endClamp"))||-.001,at=0,k=A;k--;)Pe=vt[k],ze=Pe.pin,ze&&Pe.start-Pe._pinPush<=V&&!S&&Pe.end>0&&(Z=Pe.end-(L._startClamp?Math.max(0,Pe.start):Pe.start),(ze===f&&Pe.start-Pe._pinPush<V||ze===Qt)&&isNaN(Et)&&(at+=Z*(1-Pe.progress)),ze===h&&(nt+=Z));if(V+=at,P+=at,L._startClamp&&(L._startClamp+=at),L._endClamp&&!Zn&&(L._endClamp=P||-.001,P=Math.min(P,ur(N,M))),R=P-V||(V-=.01)&&.001,ft&&(ve=Ge.utils.clamp(0,1,Ge.utils.normalize(V,P,Se))),L._pinPush=nt,ge&&at&&(Z={},Z[M.a]="+="+at,Qt&&(Z[M.p]="-="+he()),Ge.set([ge,ie],Z)),h&&!(Vp&&L.end>=ur(N,M)))Z=Ii(h),_e=M===fn,W=he(),Ae=parseFloat(Ee(M.a))+nt,!Ze&&P>1&&(lt=(G?jt.scrollingElement||Yi:N).style,lt={style:lt,value:lt["overflow"+M.a.toUpperCase()]},G&&Ii(Wt)["overflow"+M.a.toUpperCase()]!=="scroll"&&(lt.style["overflow"+M.a.toUpperCase()]="scroll")),Op(h,q,Z),Y=Lu(h),K=Br(h,!0),Be=j&&Fr(N,_e?On:fn)(),g?(be=[g+M.os2,R+nt+vn],be.t=q,k=g===dn?Hu(h,M)+R+nt:0,k&&(be.push(M.d,k+vn),q.style.flexBasis!=="auto"&&(q.style.flexBasis=k+vn)),ga(be),Qt&&vt.forEach(function(un){un.pin===Qt&&un.vars.pinSpacing!==!1&&(un._subPinOffset=!0)}),j&&he(Se)):(k=Hu(h,M),k&&q.style.flexBasis!=="auto"&&(q.style.flexBasis=k+vn)),j&&(xe={top:K.top+(_e?W-V:Be)+vn,left:K.left+(_e?Be:W-V)+vn,boxSizing:"border-box",position:"fixed"},xe[eo]=xe["max"+_a]=Math.ceil(K.width)+vn,xe[to]=xe["max"+Zp]=Math.ceil(K.height)+vn,xe[Pi]=xe[Pi+El]=xe[Pi+wl]=xe[Pi+Al]=xe[Pi+Tl]="0",xe[dn]=Z[dn],xe[dn+El]=Z[dn+El],xe[dn+wl]=Z[dn+wl],xe[dn+Al]=Z[dn+Al],xe[dn+Tl]=Z[dn+Tl],X=EE(T,xe,E),Zn&&he(0)),i?(Qe=i._initted,Ip(1),i.render(i.duration(),!0,!0),Je=Ee(M.a)-Ae+R+nt,Ye=Math.abs(R-Je)>1,j&&Ye&&X.splice(X.length-2,2),i.render(0,!0,!0),Qe||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Ip(0)):Je=R,lt&&(lt.value?lt.style["overflow"+M.a.toUpperCase()]=lt.value:lt.style.removeProperty("overflow-"+M.a));else if(f&&he()&&!S)for(K=f.parentNode;K&&K!==Wt;)K._pinOffset&&(V-=K._pinOffset,P-=K._pinOffset),K=K.parentNode;Ne&&Ne.forEach(function(un){return un.revert(!1,!0)}),L.start=V,L.end=P,ce=B=Zn?Se:he(),!S&&!Zn&&(ce<Se&&he(Se),L.scroll.rec=0),L.revert(!1,!0),fe=zn(),re&&(te=-1,re.restart(!0)),Fn=0,i&&I&&(i._initted||Te)&&i.progress()!==Te&&i.progress(Te||0,!0).render(i.time(),!0,!0),(ft||ve!==L.progress||S||_)&&(i&&!I&&i.totalProgress(S&&V<-.001&&!ve?Ge.utils.normalize(V,P,0):ve,!0),L.progress=ft||(ce-V)/R===ve?0:ve),h&&g&&(q._pinOffset=Math.round(L.progress*Je)),O&&O.invalidate(),isNaN(Mt)||(Mt-=Ge.getProperty(F,M.p),At-=Ge.getProperty(pe,M.p),Du(F,M,Mt),Du(ge,M,Mt-(Ce||0)),Du(pe,M,At),Du(ie,M,At-(Ce||0))),ft&&!Zn&&L.update(),u&&!Zn&&!ye&&(ye=!0,u(L),ye=!1)}},L.getVelocity=function(){return(he()-B)/(zn()-xl)*1e3||0},L.endAnimation=function(){_l(L.callbackAnimation),i&&(O?O.progress(1):i.paused()?I||_l(i,L.direction<0,1):_l(i,i.reversed()))},L.labelToScroll=function(D){return i&&i.labels&&(V||L.refresh()||V)+i.labels[D]/i.duration()*R||0},L.getTrailing=function(D){var se=vt.indexOf(L),oe=L.direction>0?vt.slice(0,se).reverse():vt.slice(se+1);return(yi(D)?oe.filter(function(Ce){return Ce.vars.preventOverlaps===D}):oe).filter(function(Ce){return L.direction>0?Ce.end<=V:Ce.start>=P})},L.update=function(D,se,oe){if(!(S&&!oe&&!D)){var Ce=Zn===!0?Se:L.scroll(),$e=D?0:(Ce-V)/R,Ve=$e<0?0:$e>1?1:$e||0,Ze=L.progress,ft,at,nt,st,on,Et,Qt,A;if(se&&(B=ce,ce=S?he():Ce,x&&(yt=tt,tt=i&&!I?i.totalProgress():Ve)),p&&h&&!Fn&&!Eu&&Li&&(!Ve&&V<Ce+(Ce-B)/(zn()-xl)*p?Ve=1e-4:Ve===1&&P>Ce+(Ce-B)/(zn()-xl)*p&&(Ve=.9999)),Ve!==Ze&&L.enabled){if(ft=L.isActive=!!Ve&&Ve<1,at=!!Ze&&Ze<1,Et=ft!==at,on=Et||!!Ve!=!!Ze,L.direction=Ve>Ze?1:-1,L.progress=Ve,on&&!Fn&&(nt=Ve&&!Ze?0:Ve===1?1:Ze===1?2:3,I&&(st=!Et&&ee[nt+1]!=="none"&&ee[nt+1]||ee[nt],A=i&&(st==="complete"||st==="reset"||st in i))),b&&(Et||A)&&(A||d||!i)&&(Jn(b)?b(L):L.getTrailing(b).forEach(function(W){return W.endAnimation()})),I||(O&&!Fn&&!Eu?(O._dp._time-O._start!==O._time&&O.render(O._dp._time-O._start),O.resetTo?O.resetTo("totalProgress",Ve,i._tTime/i._tDur):(O.vars.totalProgress=Ve,O.invalidate().restart())):i&&i.totalProgress(Ve,!!(Fn&&(fe||D)))),h){if(D&&g&&(q.style[g+M.os2]=de),!j)Me(yl(Ae+Je*Ve));else if(on){if(Qt=!D&&Ve>Ze&&P+1>Ce&&Ce+1>=ur(N,M),E)if(!D&&(ft||Qt)){var k=Br(h,!0),Z=Ce-V;I_(h,Wt,k.top+(M===fn?Z:0)+vn,k.left+(M===fn?0:Z)+vn)}else I_(h,q);ga(ft||Qt?X:Y),Ye&&Ve<1&&ft||Me(Ae+(Ve===1&&!Qt?Je:0))}}x&&!Ie.tween&&!Fn&&!Eu&&re.restart(!0),a&&(Et||v&&Ve&&(Ve<1||!Lp))&&Rl(a.targets).forEach(function(W){return W.classList[ft||v?"add":"remove"](a.className)}),o&&!I&&!D&&o(L),on&&!Fn?(I&&(A&&(st==="complete"?i.pause().totalProgress(1):st==="reset"?i.restart(!0).pause():st==="restart"?i.restart(!0):i[st]()),o&&o(L)),(Et||!Lp)&&(c&&Et&&Up(L,c),H[nt]&&Up(L,H[nt]),v&&(Ve===1?L.kill(!1,1):H[nt]=0),Et||(nt=Ve===1?1:3,H[nt]&&Up(L,H[nt]))),C&&!ft&&Math.abs(L.getVelocity())>(Ml(C)?C:2500)&&(_l(L.callbackAnimation),O?O.progress(1):_l(i,st==="reverse"?1:!Ve,1))):I&&o&&!Fn&&o(L)}if(De){var K=S?Ce/S.duration()*(S._caScrollDist||0):Ce;qe(K+(F._isFlipped?1:0)),De(K)}it&&it(-Ce/S.duration()*(S._caScrollDist||0))}},L.enable=function(D,se){L.enabled||(L.enabled=!0,wn(N,"resize",bl),G||wn(N,"scroll",fa),me&&wn(r,"refreshInit",me),D!==!1&&(L.progress=ve=0,ce=B=te=he()),se!==!1&&L.refresh())},L.getTween=function(D){return D&&Ie?Ie.tween:O},L.setPositions=function(D,se,oe,Ce){if(S){var $e=S.scrollTrigger,Ve=S.duration(),Ze=$e.end-$e.start;D=$e.start+Ze*D/Ve,se=$e.start+Ze*se/Ve}L.refresh(!1,!1,{start:b_(D,oe&&!!L._startClamp),end:b_(se,oe&&!!L._endClamp)},Ce),L.update()},L.adjustPinSpacing=function(D){if(be&&D){var se=be.indexOf(M.d)+1;be[se]=parseFloat(be[se])+D+vn,be[1]=parseFloat(be[1])+D+vn,ga(be)}},L.disable=function(D,se){if(L.enabled&&(D!==!1&&L.revert(!0,!0),L.enabled=L.isActive=!1,se||O&&O.pause(),Se=0,Le&&(Le.uncache=1),me&&Sn(r,"refreshInit",me),re&&(re.pause(),Ie.tween&&Ie.tween.kill()&&(Ie.tween=0)),!G)){for(var oe=vt.length;oe--;)if(vt[oe].scroller===N&&vt[oe]!==L)return;Sn(N,"resize",bl),G||Sn(N,"scroll",fa)}},L.kill=function(D,se){L.disable(D,se),O&&!se&&O.kill(),l&&delete Hp[l];var oe=vt.indexOf(L);oe>=0&&vt.splice(oe,1),oe===$n&&Fu>0&&$n--,oe=0,vt.forEach(function(Ce){return Ce.scroller===L.scroller&&(oe=1)}),oe||Zn||(L.scroll.rec=0),i&&(i.scrollTrigger=null,D&&i.revert({kill:!1}),se||i.kill()),ge&&[ge,ie,F,pe].forEach(function(Ce){return Ce.parentNode&&Ce.parentNode.removeChild(Ce)}),Cl===L&&(Cl=0),h&&(Le&&(Le.uncache=1),oe=0,vt.forEach(function(Ce){return Ce.pin===h&&oe++}),oe||(Le.spacer=0)),n.onKill&&n.onKill(L)},vt.push(L),L.enable(!1,!1),Tt&&Tt(L),i&&i.add&&!R){var ct=L.update;L.update=function(){L.update=ct,V||P||L.refresh()},Ge.delayedCall(.01,L.update),R=.01,V=P=0}else L.refresh();h&&SE()},r.register=function(n){return da||(Ge=n||H_(),V_()&&window.document&&r.enable(),da=vl),da},r.defaults=function(n){if(n)for(var i in n)Pu[i]=n[i];return Pu},r.disable=function(n,i){vl=0,vt.forEach(function(o){return o[i?"kill":"disable"](n)}),Sn(St,"wheel",fa),Sn(jt,"scroll",fa),clearInterval(Tu),Sn(jt,"touchcancel",cr),Sn(Wt,"touchstart",cr),Cu(Sn,jt,"pointerdown,touchstart,mousedown",S_),Cu(Sn,jt,"pointerup,touchend,mouseup",w_),ku.kill(),Au(Sn);for(var s=0;s<xt.length;s+=3)Ru(Sn,xt[s],xt[s+1]),Ru(Sn,xt[s],xt[s+2])},r.enable=function(){if(St=window,jt=document,Yi=jt.documentElement,Wt=jt.body,Ge&&(Rl=Ge.utils.toArray,Sl=Ge.utils.clamp,kp=Ge.core.context||cr,Ip=Ge.core.suppressOverwrites||cr,Xp=St.history.scrollRestoration||"auto",Gp=St.pageYOffset,Ge.core.globals("ScrollTrigger",r),Wt)){vl=1,ma=document.createElement("div"),ma.style.height="100vh",ma.style.position="absolute",K_(),gE(),sn.register(Ge),r.isTouch=sn.isTouch,xs=sn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Bp=sn.isTouch===1,wn(St,"wheel",fa),O_=[St,jt,Yi,Wt],Ge.matchMedia?(r.matchMedia=function(l){var c=Ge.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},Ge.addEventListener("matchMediaInit",function(){return Kp()}),Ge.addEventListener("matchMediaRevert",function(){return Z_()}),Ge.addEventListener("matchMedia",function(){Qs(0,1),so("matchMedia")}),Ge.matchMedia("(orientation: portrait)",function(){return Np(),Np})):console.warn("Requires GSAP 3.11.0 or later"),Np(),wn(jt,"scroll",fa);var n=Wt.style,i=n.borderTopStyle,s=Ge.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=Br(Wt),fn.m=Math.round(o.top+fn.sc())||0,On.m=Math.round(o.left+On.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),Tu=setInterval(A_,250),Ge.delayedCall(.5,function(){return Eu=0}),wn(jt,"touchcancel",cr),wn(Wt,"touchstart",cr),Cu(wn,jt,"pointerdown,touchstart,mousedown",S_),Cu(wn,jt,"pointerup,touchend,mouseup",w_),zp=Ge.utils.checkPrefix("transform"),zu.push(zp),da=zn(),ku=Ge.delayedCall(.2,Qs).pause(),pa=[jt,"visibilitychange",function(){var l=St.innerWidth,c=St.innerHeight;jt.hidden?(v_=l,y_=c):(v_!==l||y_!==c)&&bl()},jt,"DOMContentLoaded",Qs,St,"load",Qs,St,"resize",bl],Au(wn),vt.forEach(function(l){return l.enable(0,1)}),a=0;a<xt.length;a+=3)Ru(Sn,xt[a],xt[a+1]),Ru(Sn,xt[a],xt[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Lp=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Tu)||(Tu=i)&&setInterval(A_,i),"ignoreMobileResize"in n&&(Bp=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Au(Sn)||Au(wn,n.autoRefreshEvents||"none"),z_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=qn(n),o=xt.indexOf(s),a=io(s);~o&&xt.splice(o,a?6:2),i&&(a?qi.unshift(St,i,Wt,i,Yi,i):qi.unshift(s,i))},r.clearMatchMedia=function(n){vt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(yi(n)?qn(n):n).getBoundingClientRect(),a=o[s?eo:to]*i||0;return s?o.right-a>0&&o.left+a<St.innerWidth:o.bottom-a>0&&o.top+a<St.innerHeight},r.positionInViewport=function(n,i,s){yi(n)&&(n=qn(n));var o=n.getBoundingClientRect(),a=o[s?eo:to],l=i==null?a/2:i in Gu?Gu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/St.innerWidth:(o.top+l)/St.innerHeight},r.killAll=function(n){if(vt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ro.killAll||[];ro={},i.forEach(function(s){return s()})}},r})();gt.version="3.12.5";gt.saveStyles=function(r){return r?Rl(r).forEach(function(e){if(e&&e.style){var t=vi.indexOf(e);t>=0&&vi.splice(t,5),vi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ge.core.getCache(e),kp())}}):vi};gt.revert=function(r,e){return Kp(!r,e)};gt.create=function(r,e){return new gt(r,e)};gt.refresh=function(r){return r?bl():(da||gt.register())&&Qs(!0)};gt.update=function(r){return++xt.cache&&kr(r===!0?2:0)};gt.clearScrollMemory=J_;gt.maxScroll=function(r,e){return ur(r,e?On:fn)};gt.getScrollFunc=function(r,e){return Fr(qn(r),e?On:fn)};gt.getById=function(r){return Hp[r]};gt.getAll=function(){return vt.filter(function(r){return r.vars.id!=="ScrollSmoother"})};gt.isScrolling=function(){return!!Li};gt.snapDirectional=Jp;gt.addEventListener=function(r,e){var t=ro[r]||(ro[r]=[]);~t.indexOf(e)||t.push(e)};gt.removeEventListener=function(r,e){var t=ro[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};gt.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var d=[],f=[],h=Ge.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(g){d.length||h.restart(!0),d.push(g.trigger),f.push(g),s<=d.length&&h.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Jn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Jn(s)&&(s=s(),wn(gt,"refresh",function(){return s=e.batchMax()})),Rl(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(gt.create(c))}),t};var D_=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Fp=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(sn.isTouch?" pinch-zoom":""):"none",e===Yi&&r(Wt,t)},Uu={auto:1,scroll:1},CE=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ge.core.getCache(s),a=zn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Wt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Uu[(l=Ii(s)).overflowY]||Uu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!io(s)&&(Uu[(l=Ii(s)).overflowY]||Uu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Q_=function(e,t,n,i){return sn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&CE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&wn(jt,sn.eventTypes[0],N_,!1,!0)},onDisable:function(){return Sn(jt,sn.eventTypes[0],N_,!0)}})},RE=/(input|label|select|textarea)/i,U_,N_=function(e){var t=RE.test(e.target.tagName);(t||U_)&&(e._gsapAllow=!0,U_=t)},PE=function(e){js(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=qn(e.target)||Yi,u=Ge.core.globals().ScrollSmoother,d=u&&u.get(),f=xs&&(e.content&&qn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=Fr(c,fn),g=Fr(c,On),_=1,p=(sn.isTouch&&St.visualViewport?St.visualViewport.scale*St.visualViewport.width:St.outerWidth)/St.innerWidth,m=0,y=Jn(i)?function(){return i(a)}:function(){return i||2.8},v,x,E=Q_(c,e.type,!0,s),w=function(){return x=!1},S=cr,C=cr,b=function(){l=ur(c,fn),C=Sl(xs?1:0,l),n&&(S=Sl(0,ur(c,On))),v=no},M=function(){f._gsap.y=yl(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},I=function(){if(x){requestAnimationFrame(w);var $=yl(a.deltaY/2),ue=C(h.v-$);if(f&&ue!==h.v+h.offset){h.offset=ue-h.v;var L=yl((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",f._gsap.y=L+"px",h.cacheID=xt.cache,kr()}return!0}h.offset&&M(),x=!0},N,z,G,j,H=function(){b(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return f&&Ge.set(f,{y:"+=0"}),e.ignoreCheck=function(ee){return xs&&ee.type==="touchmove"&&I(ee)||_>1.05&&ee.type!=="touchstart"||a.isGesturing||ee.touches&&ee.touches.length>1},e.onPress=function(){x=!1;var ee=_;_=yl((St.visualViewport&&St.visualViewport.scale||1)/p),N.pause(),ee!==_&&Fp(c,_>1.01?!0:n?!1:"x"),z=g(),G=h(),b(),v=no},e.onRelease=e.onGestureStart=function(ee,$){if(h.offset&&M(),!$)j.restart(!0);else{xt.cache++;var ue=y(),L,me;n&&(L=g(),me=L+ue*.05*-ee.velocityX/.227,ue*=D_(g,L,me,ur(c,On)),N.vars.scrollX=S(me)),L=h(),me=L+ue*.05*-ee.velocityY/.227,ue*=D_(h,L,me,ur(c,fn)),N.vars.scrollY=C(me),N.invalidate().duration(ue).play(.01),(xs&&N.vars.scrollY>=l||L>=l-1)&&Ge.to({},{onUpdate:H,duration:ue})}o&&o(ee)},e.onWheel=function(){N._ts&&N.pause(),zn()-m>1e3&&(v=0,m=zn())},e.onChange=function(ee,$,ue,L,me){if(no!==v&&b(),$&&n&&g(S(L[2]===$?z+(ee.startX-ee.x):g()+$-L[1])),ue){h.offset&&M();var ke=me[2]===ue,rt=ke?G+ee.startY-ee.y:h()+ue-me[1],te=C(rt);ke&&rt!==te&&(G+=te-rt),h(te)}(ue||$)&&kr()},e.onEnable=function(){Fp(c,n?!1:"x"),gt.addEventListener("refresh",H),wn(St,"resize",H),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),E.enable()},e.onDisable=function(){Fp(c,!0),Sn(St,"resize",H),gt.removeEventListener("refresh",H),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new sn(e),a.iOS=xs,xs&&!h()&&h(1),xs&&Ge.ticker.add(cr),j=a._dc,N=Ge.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:j_(h,h(),function(){return N.pause()})},onUpdate:kr,onComplete:j.vars.onComplete}),a};gt.sort=function(r){return vt.sort(r||function(e,t){return(e.vars.refreshPriority||0)*-1e6+e.start-(t.start+(t.vars.refreshPriority||0)*-1e6)})};gt.observe=function(r){return new sn(r)};gt.normalizeScroll=function(r){if(typeof r>"u")return Yn;if(r===!0&&Yn)return Yn.enable();if(r===!1){Yn&&Yn.kill(),Yn=r;return}var e=r instanceof sn?r:PE(r);return Yn&&Yn.target===e.target&&Yn.kill(),io(e.target)&&(Yn=e),e};gt.core={_getVelocityProp:wu,_inputObserver:Q_,_scrollers:xt,_proxies:qi,bridge:{ss:function(){Li||so("scrollStart"),Li=zn()},ref:function(){return Fn}}};H_()&&Ge.registerPlugin(gt);var IE="1.1.20";function tx(r,e,t){return Math.max(r,Math.min(e,t))}function LE(r,e,t){return(1-t)*r+t*e}function DE(r,e,t,n){return LE(r,e,1-Math.exp(-t*n))}function UE(r,e){return(r%e+e)%e}var NE=class{constructor(){je(this,"isRunning",!1);je(this,"value",0);je(this,"from",0);je(this,"to",0);je(this,"currentTime",0);je(this,"lerp");je(this,"duration");je(this,"easing");je(this,"onUpdate")}advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;let t=tx(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=DE(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function OE(r,e){let t;return function(...n){let i=this;clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(i,n)},e)}}var FE=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){je(this,"width",0);je(this,"height",0);je(this,"scrollHeight",0);je(this,"scrollWidth",0);je(this,"debouncedResize");je(this,"wrapperResizeObserver");je(this,"contentResizeObserver");je(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});je(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});je(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=OE(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},nx=class{constructor(){je(this,"events",{})}emit(r,...e){let t=this.events[r]||[];for(let n=0,i=t.length;n<i;n++)t[n]?.(...e)}on(r,e){return this.events[r]?.push(e)||(this.events[r]=[e]),()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}},ex=100/6,vs={passive:!1},zE=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){je(this,"touchStart",{x:0,y:0});je(this,"lastDelta",{x:0,y:0});je(this,"window",{width:0,height:0});je(this,"emitter",new nx);je(this,"onTouchStart",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});je(this,"onTouchMove",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});je(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});je(this,"onWheel",r=>{let{deltaX:e,deltaY:t,deltaMode:n}=r,i=n===1?ex:n===2?this.window.width:1,s=n===1?ex:n===2?this.window.height:1;e*=i,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})});je(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,vs),this.element.addEventListener("touchstart",this.onTouchStart,vs),this.element.addEventListener("touchmove",this.onTouchMove,vs),this.element.addEventListener("touchend",this.onTouchEnd,vs)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,vs),this.element.removeEventListener("touchstart",this.onTouchStart,vs),this.element.removeEventListener("touchmove",this.onTouchMove,vs),this.element.removeEventListener("touchend",this.onTouchEnd,vs)}},ix=class{constructor({wrapper:r=window,content:e=document.documentElement,eventsTarget:t=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=w=>Math.min(1,1.001-Math.pow(2,-10*w)),lerp:c=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f="vertical",touchMultiplier:h=1,wheelMultiplier:g=1,autoResize:_=!0,prevent:p,virtualScroll:m,overscroll:y=!0,autoRaf:v=!1,anchors:x=!1,__experimental__naiveDimensions:E=!1}={}){je(this,"_isScrolling",!1);je(this,"_isStopped",!1);je(this,"_isLocked",!1);je(this,"_preventNextNativeScrollEvent",!1);je(this,"_resetVelocityTimeout",null);je(this,"__rafID",null);je(this,"isTouching");je(this,"time",0);je(this,"userData",{});je(this,"lastVelocity",0);je(this,"velocity",0);je(this,"direction",0);je(this,"options");je(this,"targetScroll");je(this,"animatedScroll");je(this,"animate",new NE);je(this,"emitter",new nx);je(this,"dimensions");je(this,"virtualScroll");je(this,"onScrollEnd",r=>{r instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&r.stopPropagation()});je(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});je(this,"onClick",r=>{let t=r.composedPath().find(n=>n instanceof HTMLAnchorElement&&n.getAttribute("href")?.startsWith("#"));if(t){let n=t.getAttribute("href");if(n){let i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0;this.scrollTo(n,i)}}});je(this,"onPointerDown",r=>{r.button===1&&this.reset()});je(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;let{deltaX:e,deltaY:t,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:t,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";let o=e===0&&t===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let l=this.options.gestureOrientation==="vertical"&&t===0||this.options.gestureOrientation==="horizontal"&&e===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let u=this.options.prevent;if(c.find(p=>p instanceof HTMLElement&&(typeof u=="function"&&u?.(p)||p.hasAttribute?.("data-lenis-prevent")||i&&p.hasAttribute?.("data-lenis-prevent-touch")||s&&p.hasAttribute?.("data-lenis-prevent-wheel"))))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let f=t;this.options.gestureOrientation==="both"?f=Math.abs(t)>Math.abs(e)?t:e:this.options.gestureOrientation==="horizontal"&&(f=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&t>0||this.animatedScroll===this.limit&&t<0))&&(n.lenisStopPropagation=!0),n.preventDefault();let h=i&&this.options.syncTouch,_=i&&n.type==="touchend"&&Math.abs(f)>5;_&&(f=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+f,{programmatic:!1,...h?{lerp:_?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});je(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});je(this,"raf",r=>{let e=r-(this.time||r);this.time=r,this.animate.advance(e*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=IE,(!r||r===document.documentElement)&&(r=window),this.options={wrapper:r,content:e,eventsTarget:t,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:h,wheelMultiplier:g,autoResize:_,prevent:p,virtualScroll:m,overscroll:y,autoRaf:v,anchors:x,__experimental__naiveDimensions:E},this.dimensions=new FE(r,e,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.addEventListener("click",this.onClick,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new zE(t,{touchMultiplier:h,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.removeEventListener("click",this.onClick,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,e){return this.emitter.on(r,e)}off(r,e){return this.emitter.off(r,e)}setScroll(r){this.isHorizontal?this.options.wrapper.scrollTo({left:r,behavior:"instant"}):this.options.wrapper.scrollTo({top:r,behavior:"instant"})}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(r,{offset:e=0,immediate:t=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:u=!0,userData:d}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let f;if(typeof r=="string"?f=document.querySelector(r):r instanceof HTMLElement&&r?.nodeType&&(f=r),f){if(this.options.wrapper!==window){let g=this.rootElement.getBoundingClientRect();e-=this.isHorizontal?g.left:g.top}let h=f.getBoundingClientRect();r=(this.isHorizontal?h.left:h.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=e,r=Math.round(r),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):r=tx(0,r,this.limit),r===this.targetScroll){a?.(this),l?.(this);return}if(this.userData=d??{},t){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=r),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a?.(this)},onUpdate:(f,h)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=f-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=f,this.setScroll(this.scroll),u&&(this.targetScroll=f),h||this.emit(),h&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let r=this.options.wrapper;return this.isHorizontal?r.scrollX??r.scrollLeft:r.scrollY??r.scrollTop}get scroll(){return this.options.infinite?UE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var we=(r,e=document)=>e.querySelector(r),Ot=(r,e=document)=>[...e.querySelectorAll(r)],wt=matchMedia("(prefers-reduced-motion: reduce)"),li=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),_t=(r,e,t)=>Math.min(t,Math.max(e,r)),Di=(r=6,e=1)=>({x:0,v:0,passo(t,n){for(let i=Math.ceil(n/.008),s=n/i;i-- >0;)this.v+=(r*r*(t-this.x)-2*e*r*this.v)*s,this.x+=this.v*s;return this.x}}),It={x:0,y:0,quando:-1e9},Xe={R:null,env:null,leve:!1};addEventListener("pointermove",r=>{It.quando=performance.now(),It.px=r.clientX,It.py=r.clientY,It.tx=r.clientX/innerWidth*2-1,It.ty=1-r.clientY/innerHeight*2},{passive:!0});function Ll(r,e,t){let n=Math.max(0,r.top),i=Math.min(t,r.bottom);return i-n<2||r.width<2?!1:(Xe.pintou=!0,Xe.R.setViewport(r.left,t-r.bottom,r.width,r.height),Xe.R.setScissor(Math.max(0,r.left),t-i,Math.min(e,r.right)-Math.max(0,r.left),i-n),!0)}var Xu=(r,e,t)=>{let n=Math.sign(e)===Math.sign(r.x)?Math.max(.06,1-(Math.abs(r.x)/t)**2):1;r.x+=e*n,r.v=0};function oo(r,e=[0,0,0],t=1.7){let n=new Gi(14937599,t);n.position.set(e[0]+4.5,e[1]+3.2,e[2]-5),n.target.position.set(...e);let i=new Gi(16773340,t*.22);i.position.set(e[0]+5,e[1]+.5,e[2]+5),i.target.position.set(...e),r.add(n,n.target,i,i.target)}var jp;async function $i(r,e,{refletida:t=!1,direta:n=!0}={}){let i=Xe.R,s=[];t&&(jp??(jp=new Qn(1,1,{type:Pr})),r.traverse(a=>{a.material?.transmission>0&&(s.push([a,a.material]),a.material=null)}),i.setRenderTarget(jp),i.compile(r,e),i.setRenderTarget(null),s.forEach(([a,l])=>{a.material=l})),n&&i.compile(r,e);let o=performance.now()+15e3;await new Promise(a=>{let l=()=>performance.now()>o||i.info.programs.every(c=>c.isReady())?a():setTimeout(l,16);l()})}function Dl(r,e,t,n=2.5,i=1024){let s=new Gi(16774370,n);return s.position.set(e[0]-3.2,e[1]+6,e[2]+5.4),s.target.position.set(...e),s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=5,s.shadow.normalBias=.025,s.shadow.bias=-4e-4,Object.assign(s.shadow.camera,{left:-t,right:t,top:t,bottom:-t,near:.5,far:24}),r.add(s,s.target),s}function Ul(r,{arrastar:e,soltar:t,clicar:n,passar:i}){let s=!1,o,a=0,l=0,c=0,u=0,d=0,f=0,h=0,g=0;r.addEventListener("pointerdown",p=>{if(s)return h=g=0,_(p,!1);p.button||(s=!0,o=p.pointerId,a=c=p.clientX,l=u=p.clientY,d=h=g=0,f=p.timeStamp,r.setPointerCapture(p.pointerId))}),r.addEventListener("pointermove",p=>{if(!(s&&p.pointerId!==o))if(s){let m=p.clientX-a,y=p.clientY-l,v=Math.max(8,p.timeStamp-f);a=p.clientX,l=p.clientY,d=Math.max(d,Math.hypot(p.clientX-c,p.clientY-u)),d>6&&(h=_t(h*.4+.6*(m*7/v),-6,6),g=_t(g*.4+.6*(y*7/v),-6,6),e(m*.007,y*.007),r.classList.add("girando")),f=p.timeStamp}else p.pointerType==="mouse"&&p.timeStamp-f>60&&(f=p.timeStamp,r.classList.toggle("clicavel",!!i?.(p)))});let _=(p,m)=>{s&&(s=!1,r.classList.remove("girando"),p.timeStamp-f>90&&(h=g=0),t?.(h,g),m&&d<=6&&n?.(p))};r.addEventListener("pointerup",p=>p.pointerId===o&&_(p,!0)),r.addEventListener("pointercancel",p=>p.pointerId===o&&_(p,!1)),r.addEventListener("pointerleave",()=>i?.(null))}var rx=new Jo;function Qp(r,e,t,n){let i=e.getBoundingClientRect();rx.setFromCamera(new ae((r.clientX-i.left)/i.width*2-1,1-(r.clientY-i.top)/i.height*2),t);for(let s of rx.intersectObject(n,!0))for(let o=s.object;o;o=o.parent)if(o.userData.id)return o.userData.id;return null}var Il=class{constructor(e,t){Object.assign(this,{giroM:Di(3.4,.9),fov:28,alt:.14,az:0,sombra:276027,chao:0,forca:.3,...t}),this.secao=we("#"+e),this.el=we(".palco",this.secao),this.t=0,Ul(this.el,{arrastar:n=>{this.solto=!1,Xu(this.giroM,n,this.limite??1.3)},soltar:n=>{this.solto=!0,this.giroM.v=n},clicar:n=>{let i=this.alvo(n);i&&this.clicar?.(i)},passar:n=>this.perto=n&&this.clicar?this.alvo(n):null}),this.solto=!0}alvo(e){return this.pronto?(this.cam.clearViewOffset(),this.cam.updateMatrixWorld(),Qp(e,this.el,this.cam,this.raiz)):null}iniciar(){let e=this.cena=new Vn;if(e.environment=Xe.env,e.environmentIntensity=.72,this.cam=new an(this.fov,1,.1,80),Dl(e,this.centro,this.L*.62,2.3,Xe.leve?512:1024),oo(e,this.centro),this.chao!==null){let t=new ut(new Zt(60,60),new Rr({color:this.sombra,opacity:this.forca}));t.rotation.x=-Math.PI/2,t.position.y=this.chao,t.receiveShadow=!0,e.add(t)}this.raiz=new ht,e.add(this.raiz),this.montar(this.raiz,this),this.pronto=!0,$i(e,this.cam).then(()=>{this.pode=!0})}guardar(){this.guardado=!0,this.cena.traverse(e=>{e.geometry?.dispose(),e.isLight&&e.shadow?.map&&(e.shadow.map.dispose(),e.shadow.map=null)})}desenhar(e,t,n){let i=this.secao.getBoundingClientRect();if(!this.pronto)if(i.top<n*1.4&&i.bottom>0&&(!this.precisa||this.precisa()))this.iniciar();else return;if(i.top>n*3||i.bottom<-n*2){this.guardado||this.guardar();return}if(!this.pode||!Ll(i,t,n))return;this.guardado=!1;let s=this.el.getBoundingClientRect(),o=s.width/s.height;this.t+=e,this.solto&&this.giroM.passo(0,e);let a=_t((s.top+s.height/2-n/2)/n,-1,1);this.raiz.rotation.y=this.giroM.x+(wt.matches?0:a*(this.rolagem??.35)),this.animar?.(e,this);let l=Math.tan(this.fov*Math.PI/360),c=Math.max(this.A/2/l,this.L/2/(l*o)),u=wt.matches?0:1,d=this.az+It.x*.07*u,f=Math.max(.01,this.alt+It.y*.035*u),h=this.centro;this.cam.position.set(h[0]+Math.sin(d)*Math.cos(f)*c,h[1]+Math.sin(f)*c,h[2]+Math.cos(d)*Math.cos(f)*c),this.cam.lookAt(...h),this.cam.aspect=o,this.cam.setViewOffset(s.width,s.height,i.left-s.left,i.top-s.top,i.width,i.height),Xe.R.render(this.cena,this.cam)}};var Yu=`
float hz(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rz(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbz(vec3 p){ return .5*rz(p)+.27*rz(p*2.1+7.)+.15*rz(p*4.3+3.)+.08*rz(p*8.7); }
`;function sx(){let r=new Vn,e=(t,n,i,s,o,a,l=[1,1,1])=>{let c=new ut(new Zt(t,n),new ni({color:new He(...l).multiplyScalar(a),side:En}));c.position.set(i,s,o),c.lookAt(0,0,0),r.add(c)};return r.add(new ut(new as(20,32,24),new mn({side:Ln,vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; void main(){ float a=p.y; vec3 q=mix(vec3(.62,.58,.53),vec3(.5,.5,.51),smoothstep(-.15,.15,a)); q=mix(q,vec3(.72,.72,.74),smoothstep(.2,1.,a)); gl_FragColor=vec4(q,1.); }"}))),e(3.4,8,-7,2.4,4.2,6.2,[1,.975,.94]),e(.9,9,7.4,1.2,2.4,8.5,[.95,.98,1]),e(1.3,9,5.2,1.5,-6.2,7),e(1.3,9,-6,1.5,-5.8,5),e(7,4,0,9,1.5,4.2),e(1.7,9,-4.1,1,6.6,.03),e(2.2,9,6.3,.5,5,.05),e(5,5,1.6,.5,9.5,.3),r}var em={};function tm(r,e,t,n){if(em[r])return em[r];let i=new Float32Array(e*e);t(i,e);let s=new Uint8Array(e*e*4),o=(l,c)=>i[(c+e)%e*e+(l+e)%e];for(let l=0;l<e;l++)for(let c=0;c<e;c++){let u=(o(c-1,l)-o(c+1,l))*n,d=(o(c,l-1)-o(c,l+1))*n,f=Math.hypot(u,d,1),h=(l*e+c)*4;s[h]=u/f*127+128,s[h+1]=d/f*127+128,s[h+2]=1/f*127+128,s[h+3]=255}let a=new os(s,e,e);return a.wrapS=a.wrapT=ka,a.magFilter=Si,a.minFilter=ki,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,em[r]=a}var nm=r=>()=>(r=r*16807%2147483647)/2147483647,qu=(r,e,t)=>{let n=new Float32Array(r.length);for(let[i,s]of[[1,0],[0,1]]){for(let o=0;o<e;o++)for(let a=0;a<e;a++){let l=0;for(let c=-t;c<=t;c++)l+=r[(o+c*s+e)%e*e+(a+c*i+e)%e];n[o*e+a]=l/(2*t+1)}r.set(n)}},BE=()=>tm("plastico",256,(r,e)=>{let t=nm(7);for(let n=0;n<r.length;n++)r[n]=t();qu(r,e,2),qu(r,e,2)},1.6),kE=()=>tm("papel",256,(r,e)=>{let t=nm(19),n=new Float32Array(r.length);for(let i=0;i<r.length;i++)r[i]=t(),n[i]=t();qu(r,e,1),qu(n,e,5);for(let i=0;i<r.length;i++)r[i]=r[i]*.5+n[i]*3},.9),ox=()=>tm("tecido",128,(r,e)=>{let t=nm(5);for(let n=0;n<e;n++)for(let i=0;i<e;i++)r[n*e+i]=Math.sin((i+n)*Math.PI/4)*.25+Math.sin((i-n)*Math.PI/4)*.25+t()*.2},1.2),VE=(r,e,t=e)=>{let n=r.clone();return n.repeat.set(e,t),n.needsUpdate=!0,n},Ft=(r,e={})=>new Vi({color:r,roughness:.5,...e}),ao=(r,e={})=>Ft(r,{roughness:.4,clearcoat:.12,clearcoatRoughness:.3,normalMap:BE(),normalScale:new ae(.1,.1),...e}),Nl=(r={})=>new Vi({roughness:.62,normalMap:VE(kE(),3,6),normalScale:new ae(.16,.16),clearcoat:.12,clearcoatRoughness:.45,...r}),xa=(r,e,t)=>(r.onBeforeCompile=t,r.customProgramCacheKey=()=>e,r),va=(r={},e=.02,t=.42)=>xa(Ft(16055290,{transparent:!0,roughness:.03,depthWrite:!1,envMapIntensity:1.15,...r}),"fino"+e+t,n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); vec3 esp=totalSpecular; float br=max(esp.r,max(esp.g,esp.b)); float bd=smoothstep(.55,1.,fr); vec3 vd=mix(vec3(.93,.97,.96),vec3(.36,.43,.43),bd); diffuseColor.a=clamp(${e.toFixed(3)}+bd*${t.toFixed(3)}+br*1.1,0.,1.); outgoingLight=mix(vd,esp/max(br,.001)*min(br,1.6),clamp(br*1.5,0.,1.));
#include <opaque_fragment>`)}),im=()=>Xe.leve?va({},.03,.5):xa(Ft(16777215,{transmission:1,thickness:.1,ior:1.47,roughness:.015,specularIntensity:1,envMapIntensity:1.1,attenuationColor:new He(14479337),attenuationDistance:1.6}),"vidro",r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); outgoingLight=mix(outgoingLight,vec3(.2,.27,.26)+totalSpecular,smoothstep(.6,1.,fr)*.62);
#include <opaque_fragment>`)});function ax(){let r={alt:{value:new U(1,1,1)},incl:{value:new ae},ca:{value:new He},cb:{value:new He},cc:{value:new He},raio:{value:.4},luzT:{value:1},espuma:{value:1}},e=Ft(16777215,{roughness:.1,specularIntensity:.7,envMapIntensity:.55});return xa(e,"liquido",t=>{Object.assign(t.uniforms,r),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float parte; uniform vec3 alt; uniform vec2 incl; uniform float raio; varying vec3 vq; varying float topo;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal; if(parte>1.5) objectNormal=normalize(vec3(-incl.x,1.,-incl.y)+vec3(position.x,0.,position.z)/raio*-.9*smoothstep(raio*.8,raio,length(position.xz)));").replace("#include <begin_vertex>","vec3 transformed=position; float nv=alt.z+dot(position.xz,incl); if(parte>1.5){ float b=length(position.xz)/raio; transformed.y=nv+.032*pow(b,9.); } else if(parte>.5) transformed.y=mix(raio,nv+.032,position.y); vq=transformed; topo=nv; "),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 alt,ca,cb,cc; uniform float raio,luzT,espuma; varying vec3 vq; varying float topo;`+Yu+`
      float bolhas(vec3 p,float e){ vec3 i=floor(p*e),f=fract(p*e); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z),o=vec3(hz(i+g),hz(i+g+17.),hz(i+g+41.))*.8+.1; d=min(d,length(g+o-f)/(.35+.5*hz(i+g+5.))); } return d; }`).replace("#include <color_fragment>",`
      float n1=(fbz(vq*vec3(7.,3.,7.))-.5)*.05, n2=(fbz(vq*vec3(16.,11.,16.)+9.)-.5)*.03; float y=vq.y;
      float a1=smoothstep(-.012,.02,y-alt.x-n1*step(.001,alt.y-alt.x)), a2=smoothstep(-.018,.018,y-alt.y-n2);
      vec3 corL=mix(mix(ca,cb,a1),cc,a2); float veu=(fbz(vq*vec3(3.,1.2,3.))-.5); corL*=1.+veu*.22;
      float faixaB=a1*(1.-a2); corL*=1.-faixaB*.2*(1.-fbz(vq*34.)); 
      float fio=exp(-pow((topo+.018-y)/.024,2.)), bl=bolhas(vq,24.); vec3 esp2=mix(corL,vec3(.97,.94,.88),.55); corL=mix(corL,mix(esp2*.8,esp2*1.12,smoothstep(.62,.95,bl)),fio*espuma*.75);
      diffuseColor.rgb=corL;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { vec3 N=normalize(normal),V=normalize(vViewPosition); float corda=abs(dot(N,V)); vec3 passa=pow(max(corL,vec3(.002)),vec3(mix(.75,1.55,corda))); float beira=smoothstep(0.,.55,corda); float claro=smoothstep(.02,.5,dot(corL,vec3(.33))); 
        diffuseColor.rgb*=mix(.72,.4,claro)*mix(.5,1.,beira); float lente=mix(1.,.6+.62*exp(-pow((N.x-.3)/.26,2.))+.3*exp(-pow((N.x+.5)/.16,2.)),claro); passa=mix(passa,passa*passa*1.25,claro*smoothstep(.45,1.,abs(N.x))*.8); totalEmissiveRadiance+=passa*lente*luzT*(.16+.62*claro)*mix(.42,1.,beira)*(1.-.35*exp(-pow((N.x-.12)/.42,2.))*(1.-claro)); }`)}),Object.assign(e,{u:r})}function Ol(r,{escala:e=5,relevo:t=.5,borda:n=16759208,fb:i=.9,dentro:s=.25,...o}={}){return xa(Ft(r,{roughness:.42,clearcoat:.25,clearcoatRoughness:.35,envMapIntensity:.5,...o}),"org"+e+"_"+t+"_"+i+"_"+s+!!o.transparent,a=>{a.uniforms.corB={value:new He(n)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vo; varying float vs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vs=0.;
#ifdef USE_INSTANCING
 vs=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453)*40.; transformed*=1.+.16*sin(position.x*7.+vs)*sin(position.z*6.+vs*1.7); transformed.y+=.05*sin(position.x*8.+vs*2.);
#endif
 vo=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 corB; varying vec3 vo; varying float vs;`+Yu).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float man=.5; { vec3 p=vo*${e.toFixed(2)}+vs; float ap=clamp(1.2-length(fwidth(p))*9.,0.,1.); float a=(.62*rz(p)+.32*rz(p*2.3+7.)+.17*rz(p*5.1+3.)*ap)*ap; man=a/max(ap,.3); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); float hx=dFdx(a),hy=dFdy(a); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2); normal=normalize(abs(dt)*normal-gr*${(t*.28).toFixed(3)}); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float f=1.-abs(dot(normal,normalize(vViewPosition))); totalEmissiveRadiance+=corB*pow(f,3.)*${i.toFixed(2)}+diffuseColor.rgb*${s.toFixed(2)}*(1.-f); diffuseColor.rgb*=.72+.56*man; ${o.transparent?"diffuseColor.a=clamp(diffuseColor.a*(.35+1.7*pow(f,1.5))+.25*man*diffuseColor.a,0.,1.);":""} }`)})}var Fl=r=>Uint8Array.from(atob(r),e=>e.charCodeAt(0)).buffer,rm={},sm=null,lx=()=>sm??(sm=new Promise((r,e)=>{if(window.ZOO_MALHAS)return r();let t=document.createElement("script");t.src="celulas.js",t.onload=()=>r(),t.onerror=()=>{sm=null,t.remove(),e(new Error("celulas.js n\xE3o carregou"))},document.head.append(t)}));function cx(r){if(rm[r])return rm[r];let e=window.ZOO_MALHAS[r],t=new Vt;return t.setAttribute("position",new Nt(Float32Array.from(new Int16Array(Fl(e.p)),n=>n/32767*e.esc),3)),t.setAttribute("normal",new Nt(new Int8Array(Fl(e.n)),3,!0)),t.setAttribute("color",new Nt(Float32Array.from(new Uint8Array(Fl(e.c)),n=>(n/255)**2.2),3)),t.setAttribute("ao",new Nt(new Uint8Array(Fl(e.a)),1,!0)),t.setIndex(new Nt(new Uint16Array(Fl(e.i)),1)),t.computeBoundingSphere(),e.p=e.n=e.c=e.a=e.i=null,rm[r]=t}var ux={ponto:"Centr\xEDfuga",titulo:"Girar separa o sangue",texto:"Na centr\xEDfuga, as c\xE9lulas pesadas descem e a parte l\xEDquida sobe. Role a p\xE1gina para girar.",rotulos:[["Plasma","a parte l\xEDquida"],["C\xE9lulas de defesa","e plaquetas"],["Hem\xE1cias","levam oxig\xEAnio"]]},$u={cor:"#0b6e75",claro:"#ffe2a3",escuro:"#07474c",fundo:"#fdf8f1"},Kn=[{id:"bioquimica",nome:"Bioqu\xEDmica",titulo:["Os \xF3rg\xE3os","d\xE3o sinais"],amostra:"Soro",cor:"#d6263c",claro:"#ff9d8f",escuro:"#8f1128",fundo:"#fff1ec",liquido:[[.26,.03,.46],[8195360,16181976,16042333]],curto:"Como rins, f\xEDgado e metabolismo est\xE3o trabalhando.",dica:"Rins, f\xEDgado e glicose",texto:"Mede subst\xE2ncias no soro para mostrar como os \xF3rg\xE3os est\xE3o trabalhando, com destaque para rins e f\xEDgado.",itens:["Fun\xE7\xE3o renal","Fun\xE7\xE3o hep\xE1tica","Glicose e prote\xEDnas"]},{id:"hematologia",nome:"Hematologia",titulo:["Cada c\xE9lula","conta"],amostra:"Sangue total",cor:"#7b3fa0",claro:"#cfa6ea",escuro:"#4a2168",fundo:"#f8f0fb",liquido:[[.4,0,.36],[10687018,10687018,10687018]],curto:"As c\xE9lulas do sangue, contadas e observadas.",dica:"C\xE9lulas do sangue",texto:"Conta e observa as c\xE9lulas do sangue. \xC9 por aqui que aparecem sinais de anemia, inflama\xE7\xE3o e queda de plaquetas.",itens:["Hemograma","Contagem de plaquetas","Hemoparasitas"]},{id:"hemostasia",nome:"Hemostasia",titulo:["Coagular na","hora certa"],amostra:"Plasma",cor:"#1f86c7",claro:"#9fd6f5",escuro:"#0d4f7d",fundo:"#eef7fc",liquido:[[.34,.02,.4],[10687018,16181976,15908677]],curto:"Se o sangue coagula no tempo certo.",dica:"Coagula\xE7\xE3o",texto:"Avalia se o sangue coagula no tempo certo. Ajuda a planejar cirurgias e a investigar sangramentos.",itens:["TP","TTPa","Pr\xE9-cir\xFArgico"]},{id:"sorologia",nome:"Sorologia",titulo:["O rastro da","infec\xE7\xE3o"],amostra:"Soro",cor:"#f0ac1c",claro:"#ffe08f",escuro:"#9c5c00",fundo:"#fff8e6",textoEtiqueta:"#2b1a00",liquido:[[.24,.07,.44],[8195360,16116946,16042333]],curto:"Sinais de contato com agentes infecciosos.",dica:"Anticorpos e ant\xEDgenos",texto:"Procura anticorpos e ant\xEDgenos que indicam contato com agentes infecciosos.",itens:["Leishmaniose","Erliquiose"]},{id:"hormonios",nome:"Horm\xF4nios",completo:"Horm\xF4nios e imunologia",titulo:["O ritmo","do corpo"],amostra:"Soro",cor:"#1f8f5a",claro:"#a4e0bf",escuro:"#0b5432",fundo:"#eff9f2",liquido:[[.3,.02,.42],[15781754,15781754,15781754]],curto:"Tireoide, adrenais, reprodu\xE7\xE3o e defesa do corpo.",dica:"Tireoide e cortisol",texto:"Dosa horm\xF4nios e marcadores imunol\xF3gicos para investigar tireoide, adrenais e reprodu\xE7\xE3o.",itens:["Tireoide","Cortisol","Reprodutivos"]},{id:"molecular",nome:"Molecular",completo:"Biologia molecular",titulo:["O DNA entrega","a infec\xE7\xE3o"],amostra:"Sangue total",cor:"#0b8a92",claro:"#9be0df",escuro:"#07525a",fundo:"#edf8f7",tampa:"#f4f2ea",liquido:[[.36,0,.34],[9311536,9311536,9311536]],curto:"O material gen\xE9tico do agente, direto na amostra.",dica:"DNA do agente",texto:"Busca o material gen\xE9tico do agente na amostra. Pode encontrar a infec\xE7\xE3o mesmo quando h\xE1 poucos parasitas.",itens:["PCR leishmaniose","PCR hemoparasitas"]},{id:"citologia",nome:"Citologia",titulo:["A resposta","na l\xE2mina"],amostra:"C\xE9lulas em l\xE2mina",cor:"#ee7326",claro:"#ffc397",escuro:"#9c3f08",fundo:"#fff3ea",lamina:!0,liquido:[[.4,0,.36],[10687018,10687018,10687018]],curto:"C\xE9lulas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, vistas de perto.",dica:"C\xE9lulas na l\xE2mina",texto:"Analisa c\xE9lulas colhidas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, j\xE1 espalhadas em uma l\xE2mina.",itens:["N\xF3dulos e massas","L\xEDquidos cavit\xE1rios","Pele e ouvido"],campo:"leishmaniose",etapa:{ponto:"L\xE2mina no microsc\xF3pio",titulo:"A l\xE2mina vai ao microsc\xF3pio",texto:"A luz atravessa o vidro e a lente aumenta as c\xE9lulas. Role a p\xE1gina para aproximar.",rotulos:[["Lente","aumenta a imagem"],["L\xE2mina","leva as c\xE9lulas"],["Luz","ilumina por baixo"]]}}],zl={saudavel:{cel:"neutrofilo",nome:"Sangue sem altera\xE7\xF5es",texto:"As hem\xE1cias t\xEAm o centro mais claro e tamanho parecido. Em destaque est\xE1 um neutr\xF3filo, c\xE9lula de defesa com o n\xFAcleo dividido em l\xF3bulos."},erliquiose:{cel:"monocito",nome:"Erliquiose",texto:"A bact\xE9ria Ehrlichia vive dentro das c\xE9lulas de defesa e forma um aglomerado chamado m\xF3rula: \xE9 a bolinha escura no canto do mon\xF3cito."},leishmaniose:{cel:"macrofago",nome:"Leishmaniose",texto:"O macr\xF3fago aparece cheio de amastigotas, a forma arredondada da Leishmania. Costumam ser vistas em amostras de linfonodo ou de medula \xF3ssea."}},ya=[{nome:"",funcao:"",cor:"#15191c"},{nome:"",funcao:"",cor:"#ffc83d",corTexto:"#15191c"},{nome:"",funcao:"",cor:"#f3e7d3",corTexto:"#15191c"}],hx="5567991416405",Zi=r=>r.completo??r.nome;var px=document.documentElement,lo=r=>Kn.find(e=>e.id===r),co=()=>px.classList.contains("com3d"),mx=r=>`https://wa.me/${hx}?text=${encodeURIComponent(r)}`,fx=()=>{try{return lo(new URLSearchParams(location.search).get("area"))?.id}catch{return null}},pn={area:fx()??"hematologia",marca:!fx(),campo:"saudavel",pedido:{quem:"vet",animal:"cao",area:""}},Vr={trocar:null,irPara:null,irSecao:null},gx=(r,e)=>Ot(r).forEach(t=>t.setAttribute("aria-pressed",t.value===e));function HE(){let r=(i,s,o="")=>`<button type="button" value="${i.id}" style="--c:${i.tampa??i.cor}" ${o}>${s}</button>`;we("#escala").innerHTML=Kn.map(i=>r(i,"<i></i>",`aria-label="${Zi(i)}"`)).join(""),we("#menu-areas").innerHTML=Kn.map(i=>r(i,`<i></i>${Zi(i)}`)).join("")+`<nav aria-label="Se\xE7\xF5es">${we("header>nav").innerHTML}</nav>`,we("#menu-areas nav").addEventListener("click",()=>Ku()),we("#nomes-fila").innerHTML=Kn.map(i=>r(i,i.nome,`data-tubo="${i.id}"`)).join("");let e=(i,s)=>`<img src="exames/${i.id}.webp" srcset="exames/${i.id}-p.webp 560w, exames/${i.id}.webp 960w" sizes="${s}" width="960" height="720" alt="" loading="lazy" decoding="async">`,t=i=>`--c:${i.cor};--e:${i.escuro};--f:${i.fundo};--l:${i.claro}`;we("#pedido-areas").insertAdjacentHTML("beforeend",Kn.map(i=>`<label style="${t(i)}"><input type="radio" name="area" value="${i.id}"><span>${e(i,"48px")}<b>${i.nome}</b><small>${i.dica}</small></span></label>`).join("")+'<label><input type="radio" name="area" value="" checked><span><i aria-hidden="true">?</i><b>N\xE3o sei</b><small>O laborat\xF3rio orienta</small></span></label>'),we("#lista-exames").innerHTML=Kn.map(i=>`<li class="cartao" data-area="${i.id}" style="${t(i)}"><div class="foto">${e(i,"(max-width:860px) 43vw, 21vw")}</div><div class="corpo"><h3><button type="button" value="${i.id}" aria-expanded="false" aria-controls="detalhe">${Zi(i)}</button></h3><p>${i.curto}</p><p class="exemplos">${i.itens.join(" \xB7 ")}</p><span class="ver" aria-hidden="true"><span>Ver exames</span><svg width="12" height="8" viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div></li>`).join("")+'<li id="detalhe" role="region" aria-label="Exames da \xE1rea" inert><div><div class="dentro"></div></div></li>';let n=ya.some(i=>!i.nome);we("#equipe-aviso").hidden=!n,we("#equipe-lista").innerHTML=ya.map(i=>`<li>${i.nome||"Nome a confirmar"}, ${i.funcao||"fun\xE7\xE3o a confirmar"}</li>`).join("")}function om(r){let e=Ot("#titulo .l > span");e[0].textContent=r.titulo[0],e[1].firstChild.textContent=r.titulo[1],we("#area-atual").textContent=Zi(r),we("#ir-area").firstChild.textContent=`Conhecer ${r.nome.toLowerCase()}`,Ot(".area-texto").forEach(n=>{n.textContent=r.texto}),Ot(".area-nome").forEach(n=>{n.textContent=Zi(r).replace(" e "," e\xA0")}),we("#ficha").innerHTML=`<div><dt>Amostra</dt><dd>${r.amostra}</dd></div><div><dt>Exemplos</dt>${r.itens.map(n=>`<dd>${n}</dd>`).join("")}</div>`,we("#pedir-topo").lastElementChild.textContent=r.nome;let t=r.etapa??ux;we("#separa h2").firstChild.textContent=t.titulo,we("#separa p").textContent=t.texto,we('#pontos [data-cap="4"]').setAttribute("aria-label",t.ponto),Ot(".camada").forEach((n,i)=>{n.firstElementChild.textContent=t.rotulos[i][0],n.lastChild.textContent=" "+t.rotulos[i][1]})}var dx=null,Zu=[];function GE(r){if(wt.matches||!co())return om(r);let e=Ot("#titulo .l > span"),t=Ot(".area-nome, .area-texto, #ficha");dx?.kill(),Zu.forEach(n=>n.cancel()),Zu=[...t].map(n=>n.animate({opacity:0},{duration:180,fill:"forwards"})),dx=Ut.timeline().to(e,{yPercent:-112,duration:.26,ease:"power3.in",stagger:.04}).add(()=>{om(r),Zu.forEach(n=>n.cancel()),Zu=[...t].map(n=>n.animate([{opacity:0,offset:0}],{duration:350,easing:"ease-out"}))}).set(e,{yPercent:112}).to(e,{yPercent:0,duration:.65,ease:"power4.out",stagger:.07})}function Ji(r,e){let t=r!==pn.area||pn.marca;pn.marca=!1,_x(r,t),um(r);try{history.replaceState(null,"",`?area=${r}${location.hash}`)}catch{}e!==void 0&&Vr.irPara?.(e)}function _x(r,e){let t=lo(r),n=pn.marca?$u:t,i=lo(pn.area);pn.area=r,gx("#escala button, #menu-areas button, #nomes-fila button",r),we("#escala").style.setProperty("--i",Kn.indexOf(t));for(let[s,o]of[["--cor",n.cor],["--corescura",n.escuro],["--tinte",n.fundo],["--clara",n.claro]])px.style.setProperty(s,o);Ku(),e&&(t.campo!==i.campo&&am(t.campo??"saudavel"),Vr.trocar?.(t),GE(t))}function am(r){pn.campo=r,gx("#lista-campos button",r),we("#campo-nome").textContent=zl[r].nome,we("#campo-texto").textContent=zl[r].texto}function Ju(){let r=pn.pedido,e=lo(r.area),t={vet:"Sou m\xE9dico(a) veterin\xE1rio(a)",tutor:"Sou tutor(a)"}[r.quem],n={cao:"um c\xE3o",gato:"um gato",cavalo:"um cavalo",boi:"um bovino",outro:"outro animal"}[r.animal],i=`Ol\xE1, ZooLab! ${t} e preciso de exame para ${n}. ${e?`\xC1rea: ${Zi(e).toLowerCase()}. `:"Ainda n\xE3o sei qual exame pedir. "}Pode me orientar sobre preparo, coleta e valores?`;we("#previa").textContent=i,we("#area-resumo").innerHTML=e?`<b>${Zi(e)}:</b> ${e.itens.map((s,o)=>o&&/^.[a-zà-ú]/.test(s)?s[0].toLowerCase()+s.slice(1):s).join(", ")}. <button type="button" class="ligacao" value="${e.id}">Ver exames</button>`:"Tudo bem n\xE3o saber. O laborat\xF3rio indica o exame pelo WhatsApp.",we("#pedido-zap").href=mx(i),we("#contato").dataset.animal=r.animal}var Bl=()=>we("#menu-areas"),kl=()=>we("#abre-menu");function Ku(r){Bl().hidden||(Bl().hidden=!0,kl().setAttribute("aria-expanded","false"),r&&kl().focus())}function WE(){kl().addEventListener("click",()=>{let r=Bl().hidden;Bl().hidden=!r,kl().setAttribute("aria-expanded",String(r)),r&&we("[aria-pressed=true]",Bl())?.focus()}),addEventListener("keydown",r=>{r.key==="Escape"&&Ku(!0)}),document.addEventListener("click",r=>{r.target.closest(".troca")||Ku()})}async function XE(r){let e=r.currentTarget;try{await navigator.clipboard.writeText(we("#endereco").innerText.replace(/\s*\n\s*/g,", ")),e.textContent="Endere\xE7o copiado"}catch{e.textContent="Selecione o texto acima"}setTimeout(()=>{e.textContent="Copiar endere\xE7o"},2500)}function xx(){HE(),om(lo(pn.area)),_x(pn.area),WE();for(let[t,n]of new FormData(we("#form-pedido")))pn.pedido[t]=n;pn.marca?Ju():um(pn.area),am(lo(pn.area).campo??"saudavel");let r=(t,n)=>we(t).addEventListener("click",i=>{let s=i.target.closest("button");s&&n(s.value)});r("#escala",t=>Ji(t)),r("#nomes-fila",t=>Ji(t)),r("#menu-areas",t=>{Ji(t),kl().focus()}),YE(),r("#area-resumo",cm),r("#lista-campos",am),we("#pedir-topo").addEventListener("click",()=>Ji(pn.area));let e=we("#form-pedido");Ot(".retratos a").forEach(t=>t.addEventListener("click",()=>{let n=we(`[name=animal][value=${t.dataset.animal}]`);n.checked=!0,pn.pedido.animal=n.value,Ju()})),e.addEventListener("change",t=>{let{name:n,value:i}=t.target;if(n==="area")if(i)Ji(i);else try{history.replaceState(null,"",location.pathname+location.hash)}catch{}pn.pedido[n]=i,Ju()}),e.addEventListener("submit",t=>t.preventDefault()),we("#copiar").addEventListener("click",XE)}var ys=null;function vx(){let r=we("#detalhe"),e=Ot(".cartao"),t=e.find(i=>i.dataset.area===ys);if(!t)return;let n=e.filter(i=>Math.abs(i.offsetTop-t.offsetTop)<8).at(-1);n.nextElementSibling!==r&&n.after(r),r.style.setProperty("--x",`${t.offsetLeft+t.offsetWidth/2-r.offsetLeft}px`)}function lm(r){let e=we("#detalhe"),t=lo(r),n=ys;if(ys=r,Ot(".cartao").forEach(s=>{let o=s.dataset.area===r;s.classList.toggle("aberto",o),we("button",s).setAttribute("aria-expanded",o),we(".ver span",s).textContent=o?"Fechar":"Ver exames"}),e.inert=!r,!r){e.classList.remove("aberto");return}let i=e.previousElementSibling;e.style.cssText=`--c:${t.cor};--e:${t.escuro};--f:${t.fundo};--l:${t.claro}`,we(".dentro",e).innerHTML=`<div><h3>${Zi(t)}</h3><p>${t.texto}</p><p class="amostra">Amostra: <b>${t.amostra}</b></p></div><div><h4>Exemplos de exames</h4><ul>${t.itens.map(s=>`<li>${s}</li>`).join("")}</ul></div><div class="acoes"><a class="botao" href="#contato" data-ir="pedir">Pedir exame</a><a class="botao claro" href="${mx(`Ol\xE1! Gostaria de saber sobre os exames de ${Zi(t).toLowerCase()} do ZooLab.`)}" target="_blank" rel="noopener">Perguntar<span class="so-leitor"> sobre ${Zi(t)}</span></a>${co()?'<button type="button" class="ligacao" data-ir="amostra">Ver a amostra em 3D</button>':""}</div>`,vx(),(!n||i!==e.previousElementSibling)&&(e.classList.remove("aberto"),e.offsetHeight),e.classList.add("aberto")}function qE(r){if(ys===r)return lm(null);Ji(r),lm(r)}function cm(r){Ji(r),ys!==r&&lm(r),Vr.irSecao?.(we(`.cartao[data-area=${r}]`)),we(`.cartao[data-area=${r}] button`).focus({preventScroll:!0})}function YE(){we("#lista-exames").addEventListener("click",r=>{let e=r.target.closest(".cartao"),t=r.target.closest("[data-ir]")?.dataset.ir;e?qE(e.dataset.area):t==="amostra"?Ji(ys,3):t==="pedir"&&(r.preventDefault(),Ji(ys),um(ys),Vr.irSecao?.(we("#contato .texto")),we("#pedido-areas input:checked").focus({preventScroll:!0}))}),addEventListener("resize",vx)}function um(r){pn.pedido.area=r,we(`#pedido-areas [value="${r}"]`).checked=!0,Ju()}var ju=9.75,$E=860,hr=()=>innerWidth<=$E,hm=[[null,.32],[.9,1.72],[2.3,3.05],[3.55,4.35],[4.77,6.13],[6.78,7.95],[8.5,null]],fm=[0,1.4,2.78,3.97,6.03,7.4,9.45],le={pos:0},ZE=r=>({tx:r?.1:.4,ty:r?-.1:-.09,ts:r?innerHeight<720?.54:.62:1.08,rx:.16,ry:-.42,rz:r?-.26:-.3,jato:1,nome:0,vaga:0,fila:0,k:0,sep:0,giro:0,rotor:0,iris:0,zc:0,bicho:0,frente:0});function yx(r,e){let t=(i,s,o,a="power2.inOut")=>r.to(le,{...o,duration:s,ease:a},i),n=innerHeight<700;Object.assign(le,ZE(e)),t(0,2,{frente:1},"none"),t(.4,.8,{tx:e?.27:.26,ty:e?.55:.35,ts:e?.42:.78,rx:.1,ry:0,rz:1.42,jato:.3,nome:1}),t(1.2,.8,{rz:1.34},"none"),t(1.8,.45,{nome:0,jato:0}),t(1.75,.45,{vaga:1},"none"),t(2.18,.56,{fila:1},"none"),r.set(le,{tx:e?0:.03,ty:e?-.03:-.08,ts:e?.55:1,rx:.06,ry:-.2,rz:0},2.75),t(3.02,.3,{fila:0},"none"),t(3.32,.26,{vaga:0},"none"),t(4.35,.6,{tx:e?innerWidth<480?-.11:0:.26,ty:e?n?-.2:-.12:-.05,ts:e?n?.47:.55:1,rx:.1,rz:hr()?0:.04,k:1}),t(hr()?4.62:4.3,hr()?.55:.75,{rotor:1},"power3.out"),t(4.7,1.3,{giro:wt.matches?0:Math.PI*3.5},"power2.inOut"),t(4.85,1.15,{sep:1},"power1.inOut"),t(6.15,.95,{ts:e?1.5:2.2,ty:e?.2:.3,tx:e?0:.2},"power2.in"),t(6.3,.85,{iris:1},"power2.inOut"),t(6.3,2.4,{zc:1},"none"),r.set(le,{ts:.001,k:0,sep:0,rz:0,rotor:0},8.1),t(8.15,.55,{bicho:1},"none")}var Vl=new U;function Ui(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Vl.copy(e),Vl[n]=0,Vl.normalize();let c=.5*o/(o+a),u=1-Vl.angleTo(r)/l;return Math.sign(Vl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Qu=class extends Ls{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,h=u.length/6,g=new U,_=.5/i;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(a.fromArray(u,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[p+0]=c.x*Math.sign(a.x)+l.x*s,u[p+1]=c.y*Math.sign(a.y)+l.y*s,u[p+2]=c.z*Math.sign(a.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/h)){case 0:g.set(1,0,0),f[m+0]=Ui(g,l,"z","y",s,n),f[m+1]=1-Ui(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[m+0]=1-Ui(g,l,"z","y",s,n),f[m+1]=1-Ui(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[m+0]=1-Ui(g,l,"x","z",s,e),f[m+1]=Ui(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[m+0]=1-Ui(g,l,"x","z",s,e),f[m+1]=1-Ui(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[m+0]=1-Ui(g,l,"x","y",s,e),f[m+1]=1-Ui(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[m+0]=Ui(g,l,"x","y",s,e),f[m+1]=1-Ui(g,l,"y","x",s,t);break}}};function bx(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Vt,c=0;for(let u=0;u<r.length;++u){let d=r[u],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.morphAttributes[h])}if(e){let h;if(t)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(t){let u=0,d=[];for(let f=0;f<r.length;++f){let h=r[f].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+u);u+=r[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=Mx(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][f]);let g=Mx(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Mx(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Nt(o,t,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let f=0,h=u.count;f<h;f++)for(let g=0;g<t;g++){let _=u.getComponent(f,g);a.setComponent(f+d,g,_)}}else o.set(u.array,l);l+=u.count*t}return i!==void 0&&(a.gpuType=i),a}var JE="#14185c",KE="#0f8a25",jE="#afd021",QE="M23 161H82.500L28 248.800H72C78.5 248.8 80.8 245.5 81.8 238H83L82.5 252.500H15L68.8 164.700H34C28 164.7 25.5 167 24.4 173.500H22.800ZM162.4 205.4C163.2 231.3 147.1 252.9 126.6 253.5C106.1 254.1 88.8 233.6 88.0 207.6C87.2 181.7 103.3 160.1 123.8 159.5C144.3 158.9 161.6 179.4 162.4 205.4ZM155.4 200.8C159.5 225.2 149.4 247.3 132.8 250.2C116.1 253.0 99.2 235.6 95.0 211.2C90.9 186.8 101.0 164.7 117.6 161.8C134.3 159.0 151.2 176.4 155.4 200.8ZM243.8 205.4C244.6 231.3 228.5 252.9 208.0 253.5C187.5 254.1 170.2 233.6 169.4 207.6C168.6 181.7 184.7 160.1 205.2 159.5C225.7 158.9 243.0 179.4 243.8 205.4ZM236.8 200.8C240.9 225.2 230.8 247.3 214.2 250.2C197.5 253.0 180.6 235.6 176.4 211.2C172.3 186.8 182.4 164.7 199.0 161.8C215.7 159.0 232.6 176.4 236.8 200.8ZM258 219.900H276V223.700H258ZM305.5 191H321.500V192.600C318 193 317 194 317 197.500V244C317 248 318.5 249.3 323 249.300H333C341 249.3 344.5 246.5 346 238.500H347.300L346 252.500H304.500V251C308 250.6 309.3 249.6 309.3 246V197.500C309.3 194 308.5 193 305.5 192.600ZM380 189.500L402.5 245C404.5 249.6 405.5 250.7 408.5 251V252.500H389V251C394 250.6 394.8 249.3 393 245L386.3 228H366.600L360.5 244C358.8 249 359.6 250.6 364 251V252.500H351.500V251C354.5 250.6 356 249 358 244L378.8 189.500ZM376.5 201.500L367.6 225.400H385.300ZM412 191H430C443 191 450 196.5 450 205C450 212.5 445.5 217 438 218.800C449 220 457 226 457 235C457 246 448 252.5 432 252.500H412V251C415.6 250.6 416.7 249.6 416.7 246V197.500C416.7 194 415.6 193 412 192.600ZM424.4 194.500V217.800H429C437.5 217.8 442.3 213.6 442.3 206C442.3 198.5 437.5 194 429 194C427 194 425 194.2 424.4 194.500ZM424.4 221V246C424.4 248.6 425 249.6 431 249.600C442 249.6 448.6 244.5 448.6 235.500C448.6 226.5 442 221 431 221Z",eA=[[jE,"M-3 95.500C24 99 36 71 66 71C80 71 88 78 91.500 87.500C68 83 55 91 45.500 101C34 112 14 113 5 103.500C2 100.500 -1 98 -3 95.500ZM25.500 119C44 131 61 128 71.500 116.500C86 102 124 98 130.500 129C114 114 96 120 86 131.500C68 157 42 154 33.500 140.500C28 132 26 126 25.500 119Z"],[KE,"M5.500 102.500C20 112 38 112 50 101C64 88 99 77 109.500 106.500C90 101 74 107 64 118.500C53 131 38 129 25 118L27.500 131C14 125 8 114 5.500 102.500Z"]],Sx=(r,e,t,n,[i,s,o],a)=>{let l=n/o;r.save(),r.translate(e,t),r.scale(l,l),r.translate(-i,-s);for(let[c,u]of a)r.fillStyle=c,r.fill(new Path2D(u),"evenodd");r.restore()},Hl=(r,e,t,n,i=JE)=>Sx(r,e,t,n,[15,159,442],[[i,QE]]),wx=(r,e,t,n)=>Sx(r,e,t,n,[-3,71,133.5],eA);var th="#15191c";var tA="#ffc83d",dm={},Rt=(r,e)=>dm[r]??(dm[r]=e());function ot(r,e,t=0,n=0,i=0,s){let o=new ut(r,e);return o.position.set(t,n,i),o.castShadow=o.receiveShadow=!0,s?.add(o),o}var Ki=(r,e,t,n=40)=>new Ds(r,e,t,n),Ni=(r,e,t,n=.05)=>new Qu(r,e,t,4,n),ji=(r,e=72)=>new $o(r.map(t=>new ae(...t)),e),Ax=r=>()=>(r=r*16807%2147483647)/2147483647,ho=(r,e,t,n=1)=>{let i=document.createElement("canvas");i.width=r*n,i.height=e*n;let s=i.getContext("2d");s.scale(n,n),t(s,r,e);let o=new Cr(i);return o.colorSpace=Tn,o.anisotropy=8,o},Qi=(r,e)=>`${r} ${e}px "Instrument Sans Variable", sans-serif`,Hr=()=>Rt("escovado",()=>Ft(12172994,{metalness:1,roughness:.3})),Cx=()=>Rt("escuro",()=>Ft(3422268,{metalness:.85,roughness:.36,clearcoat:.2,clearcoatRoughness:.4})),Rx=()=>Rt("borracha",()=>Ft(8751756,{roughness:.8})),dr={r:.46,h:3.5},fr=dr.r*.895,Px=(r,e,t,n,i)=>{for(let s=0;e<n;s++){let o=3+s*7%5*2.4;s%2===0&&r.fillRect(e,t,o,i),e+=o}},pm={};function nh(r,e,t="#ffffff"){return pm[r]??(pm[r]=ho(720,1600,(n,i,s)=>{n.translate(i,0),n.rotate(Math.PI/2),n.beginPath(),n.roundRect(3,3,s-6,i-6,30),n.clip(),n.fillStyle="#fbf8f1",n.fillRect(0,0,s,i),n.fillStyle=e,n.fillRect(0,0,s,420),n.fillStyle=t;let o=300;n.font=Qi(700,o);let a=n.measureText(r).width;a>s-130&&(o=Math.floor(o*(s-130)/a),n.font=Qi(700,o)),n.fillText(r,60,218+o*.34),Hl(n,60,470,372),n.fillStyle=th,n.font=Qi(700,37),n.fillText("Laborat\xF3rio veterin\xE1rio",60,614),n.fillText("Tr\xEAs Lagoas, MS",60,658),n.font=Qi(700,36),n.strokeStyle="rgba(21,25,28,.7)",n.lineWidth=3.5,["Paciente","Esp\xE9cie","Coleta"].forEach((l,c)=>{let u=508+c*66;n.fillText(l,520,u),n.beginPath(),n.moveTo(680,u+6),n.lineTo(1010,u+6),n.stroke()}),Px(n,1080,468,1525,150),n.strokeStyle="rgba(21,25,28,.18)",n.lineWidth=2,n.strokeRect(28,446,s-56,i-474)},Xe.leve?.6:1))}function nA(){let r=Nl({alphaTest:.5}),e={mapB:{value:null},troca:{value:0}};return xa(r,"rotulo",t=>{Object.assign(t.uniforms,e),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mapB; uniform float troca;`).replace("#include <map_fragment>","vec4 ea=texture2D(map,vMapUv), eb=texture2D(mapB,vMapUv); diffuseColor*=mix(ea,eb,smoothstep(0.,.12,troca*1.12-(1.-vMapUv.y)));")}),Object.assign(r,{u:e,estampa(t){this.map=e.mapB.value=t,e.troca.value=0},proxima(t){e.troca.value>.5&&(this.map=e.mapB.value),e.mapB.value=t,e.troca.value=0}})}function Ix(r,e){let t=[[1.02,-.37],[1.16,-.37],[1.19,-.362],[1.2,-.345],[1.2,-.275],[1.19,-.258],[1.165,-.25],[1.13,-.245],[1.122,-.23,1],[1.12,-.2,1],[1.116,0,1],[1.112,.2,1],[1.108,.31,1],[1.108,.335,.6],[1.112,.35],[1.14,.356],[1.148,.368],[1.146,.455],[1.13,.49],[1.1,.51],[1.06,.516],[.68,.516],[.63,.512],[.595,.495],[.58,.465],[.57,.3],[.565,.16]],n=48,i=n*(Xe.leve?5:8),s=[],o=[];for(let[l,c,u=0]of t)for(let d=0;d<i;d++){let f=d/i*Math.PI*2,h=.5+.5*Math.cos(f*n),g=r*(l+u*.045*Math.min(1,h*1.7));s.push(Math.cos(f)*g,e+c,Math.sin(f)*g)}for(let l=0;l<t.length-1;l++)for(let c=0;c<i;c++){let u=l*i+c,d=l*i+(c+1)%i;o.push(u,u+i,d,d,u+i,d+i)}let a=new Vt;return a.setAttribute("position",new mt(s,3)),a.setAttribute("uv",new mt(s.flatMap((l,c)=>c%3===0?[l*3+s[c+1],s[c+1]*2]:[]),2)),a.setIndex(o),a.computeVertexNormals(),a}var Lx=(r,e)=>ji([[0,e-.5],[r*.7,e-.5],[r*.86,e-.47],[r*.885,e-.42],[r*.885,e+.1],[r*.56,e+.12],[r*.55,e+.36],[r*.5,e+.385],[r*.42,e+.36],[r*.3,e+.27],[0,e+.24]],48);function iA(){let r=Xe.leve?40:64,e=[],t=[],n=[],i=[],s=(l,c,u,d,f)=>{for(let h=0;h<=r;h++){let g=h/r*Math.PI*2;e.push(Math.cos(g)*l,c,Math.sin(g)*l),t.push(Math.cos(g)*u,d,Math.sin(g)*u),n.push(f)}},o=(l,c)=>{for(let u=l;u<c;u++)for(let d=0;d<r;d++){let f=u*(r+1)+d,h=f+r+1;i.push(f,h,f+1,f+1,h,h+1)}};for(let l=0;l<=14;l++){let c=l/14*Math.PI/2;s(Math.sin(c)*fr,fr-Math.cos(c)*fr,Math.sin(c),-Math.cos(c),0)}for(let l=0;l<=24;l++)s(fr,l/24,1,0,1);for(let l=0;l<=18;l++)s(fr*(1-(l/18)**1.8),0,0,1,2);o(0,14),o(15,39),o(40,58);let a=new Vt;return a.setAttribute("position",new mt(e,3)),a.setAttribute("normal",new mt(t,3)),a.setAttribute("parte",new mt(n,1)),a.setIndex(i),a.boundingSphere=new ti(new U(0,dr.h/2,0),dr.h),a}var Dx=(r,e,t=14)=>[...Array.from({length:t+1},(n,i)=>{let s=i/t*Math.PI/2;return[Math.sin(s)*r,r-Math.cos(s)*r]}),[r,e*.35],[r,e*.7],[r,e-.02],[r*.985,e],[r*.93,e],[r*.915,e-.02],[r*.915,e-.6]],Tx=new ei,eh=new U;function ih({refrata:r=!1}={}){let e=new ht,{r:t,h:n}=dr,i=new ht;i.position.y=-n*.56,e.add(i);let s=r&&!Xe.leve,o=ot(Rt("vidro",()=>ji(Dx(t,n),96)),Rt("mv"+s,()=>s?im():va({},.035,.5)),0,0,0,i);o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=3;let a=ax(),l=ot(Rt("liquido",iA),a,0,t-fr,0,i);a.u.raio.value=fr,l.receiveShadow=!1;let c=ao(16777215),u=ot(Rt("tampa",()=>Ix(t,n)),c,0,0,0,i);ot(Rt("rolha",()=>Lx(t,n)),Rx(),0,0,0,i);let d=nA(),f=ot(Rt("rotulo",()=>new Ds(t*1.014,t*1.014,2,64,1,!0,-.95,1.9)),d,0,n*.545,0,i);f.castShadow=!1;let h=a.u.incl.value,g=new ae,_=new ae,p=!1;return Object.assign(e,{eixo:i,tampa:c,papel:d,etiquetaMalha:f,tampaMalha:u,liquido:a,nivel(m,y,v,x,E,w){let S=t-fr;a.u.alt.value.set(m-S,m+y-S,m+y+v-S),a.u.ca.value.copy(x),a.u.cb.value.copy(E),a.u.cc.value.copy(w)},assentar(m){l.getWorldQuaternion(Tx).invert(),eh.set(0,1,0).applyQuaternion(Tx);let y=Math.max(.3,Math.abs(eh.y));if(_.set(-eh.x/y,-eh.z/y),!p||!m){h.copy(_),g.set(0,0),p=!0;return}for(let v of["x","y"])g[v]+=(-95*(h[v]-_[v])-7.5*g[v])*m,h[v]+=g[v]*m,h[v]=Math.min(3.2,Math.max(-3.2,h[v]))}})}var rA=()=>Rt("esfregaco",()=>ho(420,900,(r,e,t)=>{let n=Ax(23),i=r.createLinearGradient(0,t*.94,0,t*.08);i.addColorStop(0,"rgba(146,62,128,.78)"),i.addColorStop(.45,"rgba(176,86,150,.55)"),i.addColorStop(.85,"rgba(196,120,172,.22)"),i.addColorStop(1,"rgba(200,130,180,0)"),r.beginPath(),r.moveTo(74,t-60),r.bezierCurveTo(40,t*.6,60,t*.28,120,130),r.bezierCurveTo(180,40,260,60,306,140),r.bezierCurveTo(364,t*.3,380,t*.62,344,t-56),r.bezierCurveTo(260,t-30,150,t-34,74,t-60),r.fillStyle=i,r.fill(),r.save(),r.clip();for(let s=0;s<2600;s++){let o=t*(.06+.9*n()**.8),a=.1+n()*.35;r.fillStyle=n()<.12?`rgba(72,28,110,${a+.2})`:`rgba(150,50,100,${a*.6})`,r.beginPath(),r.arc(n()*e,o,.8+n()*2.1,0,7),r.fill()}r.restore()}));function rh(r,{refrata:e=!1}={}){let t=new ht,n=e&&!Xe.leve,i=ot(Rt("laminaG",()=>Ni(.42,1.36,.024,.008)),Rt("ml"+n,()=>n?im():va({},.12,.4)),0,.69,0,t);i.castShadow=!1,i.renderOrder=3,ot(Rt("fosco",()=>Ni(.4215,.33,.0252,.008)),Rt("foscoM",()=>Nl({color:15627046})),0,1.206,0,t);let s=new ut(new Zt(.39,.165),Nl({map:ho(512,216,a=>{a.fillStyle="#fbf8f1",a.beginPath(),a.roundRect(4,4,504,208,18),a.fill(),a.fillStyle=th,a.font=Qi(700,88),a.textBaseline="middle",a.fillText(r,30,72,452),Px(a,32,132,480,52)}),alphaTest:.5}));s.position.set(0,1.2,.0131),t.add(s);let o=new ut(new Zt(.38,.92),Ft(16777215,{map:rA(),transparent:!0,roughness:.55,depthWrite:!1}));return o.position.set(0,.52,.0135),o.renderOrder=4,t.add(o),t}function Ux(r=8){let e=new ht,t=new ht;e.add(t);let n=ot(ji([[0,.34],[.2,.34],[.3,.31],[.34,.24],[.4,.2],[.75,.16],[.82,.12],[1.62,-.18],[1.74,-.2],[1.8,-.24],[1.82,-.32],[1.82,-.62],[1.78,-.7],[1.66,-.74],[0,-.74]].reverse(),128),Cx(),0,0,0,t);ot(new Os(1.79,.022,14,128).rotateX(Math.PI/2),Hr(),0,-.25,0,t),ot(Ki(.15,.17,.2,6),Hr(),0,.42,0,t),ot(new Os(.25,.02,12,48).rotateX(Math.PI/2),Hr(),0,.335,0,t);let i=.27,{r:s,h:o}=dr,a=new tn,l=new U,c=(d,f)=>Ki(fr,fr,(f-d)*o,28).translate(0,(d+f)/2*o,0),u=[[new Os(s*1.3,s*.16,12,40).rotateX(Math.PI/2).translate(0,o*.62,0),Hr()],[Rt("vidro",()=>ji(Dx(s,o),96)),va({},.05,.4)],[c(.3,.6),Ft(5900824,{roughness:.2})],[c(.6,.625),Ft(15786699,{roughness:.5})],[c(.625,.86),Ft(14721070,{roughness:.12,emissive:9064960,emissiveIntensity:.35})],[Rt("tampa",()=>Ix(s,o)),ao(13115438)],[Rt("rolha",()=>Lx(s,o)),Rx()]];for(let[d,f]of u){let h=new Ar(d,f,r);h.castShadow=h.receiveShadow=!f.transparent,f.transparent&&(h.renderOrder=3);for(let g=0;g<r;g++){let _=g/r*Math.PI*2;l.set(-Math.cos(_)*.52,1,-Math.sin(_)*.52).normalize(),a.quaternion.setFromUnitVectors(a.up,l),a.position.set(Math.cos(_)*1.5,-.62,Math.sin(_)*1.5),a.scale.setScalar(i),a.updateMatrix(),h.setMatrixAt(g,a.matrix)}t.add(h)}return n.castShadow=!1,Object.assign(e,{gira:t})}function Nx(){let r=new ht,e=Ft(15985887,{roughness:.34,clearcoat:.45,clearcoatRoughness:.25}),t=Cx(),n=Hr(),i=ao(15627046),s=new Us;s.moveTo(-.55,-1.7),s.lineTo(-1.25,-1.7),s.bezierCurveTo(-1.62,-1.2,-1.7,.2,-1.35,1.15),s.bezierCurveTo(-1.2,1.55,-.8,1.8,-.3,1.85),s.lineTo(.35,1.85),s.quadraticCurveTo(.5,1.85,.5,1.7),s.lineTo(.5,1.5),s.quadraticCurveTo(.5,1.36,.35,1.36),s.lineTo(-.35,1.36),s.bezierCurveTo(-.8,1.3,-1,1,-1.1,.4),s.bezierCurveTo(-1.2,-.3,-1.12,-1.1,-.55,-1.45),s.closePath(),ot(new ja(s,{depth:.4,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:5,curveSegments:28}).translate(0,0,-.2).rotateY(-Math.PI/2),e,0,0,0,r),ot(Ni(1.6,.3,2.2,.12),e,0,-1.8,-.25,r),ot(Ni(1.62,.07,2.22,.03),t,0,-1.97,-.25,r),ot(ji([[0,-1.66],[.4,-1.66],[.4,-1.52],[.33,-1.4],[.27,-1.38],[.25,-1.4],[0,-1.4]],48),t,0,0,0,r);let o=Ft(16774095,{roughness:.3,emissive:16767370,emissiveIntensity:0}),a=new ni({color:16765527,transparent:!0,opacity:0,depthWrite:!1,side:En,toneMapped:!1});ot(Ki(.245,.245,.03),o,0,-1.385,0,r).castShadow=!1;let l=ot(new Ds(.17,.24,.8,40,1,!0),a,0,-.97,0,r);l.castShadow=l.receiveShadow=!1,l.renderOrder=2,ot(ji([[0,-.6],[.2,-.6],[.26,-.5],[.26,-.3],[.32,-.26],[.32,-.12],[0,-.12]],48),t,0,0,0,r),ot(Ni(1.9,.11,1.5,.04),t,0,-.087,-.05,r),ot(Ni(.46,.34,.5,.05),t,0,-.3,-.95,r);for(let f of[-.72,.42]){let h=ot(Ni(.07,.022,.62,.01),n,f,.012,-.24,r);h.rotation.y=f<0?.22:-.22,ot(Ki(.055,.055,.07,24),n,f,0,-.52,r)}for(let f of[-1,1])ot(Ki(.25,.25,.16,48).rotateZ(Math.PI/2),t,f*.36,-.98,-1.28,r),ot(Ki(.14,.14,.12,36).rotateZ(Math.PI/2),n,f*.49,-.98,-1.28,r);ot(ji([[0,1.86],[.34,1.86],[.37,1.92],[.37,2.02],[.3,2.12],[0,2.14]],48),e,0,0,0,r);for(let f of[-1,1]){let h=new ht;h.position.set(f*.17,1.98,0),h.rotation.x=.8,r.add(h),ot(Ki(.12,.13,.5),e,0,.25,0,h),ot(Ki(.145,.135,.24),t,0,.6,0,h),ot(Ki(.09,.09,.012),Ft(1912630,{roughness:.05,clearcoat:1}),0,.722,0,h)}let c=new ht,u=new ht,d=.42;return c.rotation.x=d,c.add(u),r.add(c),ot(ji([[0,-.14],[.24,-.14],[.36,-.04],[.38,.06],[.34,.16],[0,.2]],56),n,0,0,0,u),[[i,0],[ao(16762941),.16],[ao(749173),.3]].forEach(([f,h],g)=>{let _=new ht,p=new ht;_.rotation.y=g/3*Math.PI*2,p.rotation.x=-d,_.add(p),u.add(_),ot(ji([[0,-.99+h],[.055,-.99+h],[.07,-.97+h],[.13,-.74+h],[.165,-.68+h],[.165,-.2],[.19,-.18],[.19,-.08],[0,-.08]],40),n,0,0,0,p),ot(Ki(.169,.169,.07),f,0,-.52+h*.5,0,p)}),Object.assign(r,{ajustar(f,h,g){u.rotation.y=(f-1)*(Math.PI*2)/3,c.position.y=1.34-h*.27,o.emissiveIntensity=g*2.2,a.opacity=g*.42}})}var Ox=()=>ot(Rt("pote",()=>ji([[0,0],[.66,0],[.69,.015],[.7,.05],[.7,.4],[.69,.435],[.66,.45],[.54,.45],[.515,.435],[.51,.4],[.51,.08],[0,.08]],72)),Rt("matPote",()=>Ft(14277852,{metalness:.9,roughness:.34}))),Fx=10227746,zx=15579986,Ma=(r=26,e=40)=>{let t=[],i=s=>{let o=(s/.3)**2;return .15*Math.sqrt(Math.max(0,1-o))*(.2+2*o-1.12*o*o)};for(let s=0;s<=r;s++){let o=.3*Math.sin(s/r*Math.PI/2);t.push(new ae(o,-i(o)))}for(let s=r-1;s>=0;s--){let o=.3*Math.sin(s/r*Math.PI/2);t.push(new ae(o,i(o)))}return new $o(t,e)},Gl=()=>Ol(9833498,{escala:7,relevo:.2,borda:16745576,fb:.7,dentro:.3,roughness:.38,clearcoat:0}),Bx=()=>{let r=new Zc(.1,6),e=r.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),i=e.getY(t),s=e.getZ(t),o=1+.24*Math.sin(n*34+1)*Math.cos(i*29)+.13*Math.sin(s*52+n*20)+.07*Math.sin(i*80);e.setXYZ(t,n*o*1.25,i*o*.95,s*o*.55)}return r.computeVertexNormals(),r},kx=()=>Ol(11897542,{escala:26,relevo:.4,borda:16769776,fb:.5,dentro:.22});function sA(r,e,t,n,i=.05){let s=new as(r,Xe.leve?56:96,Xe.leve?40:68),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)/r,c=o.getY(a)/r,u=o.getZ(a)/r,d=1+i*(Math.sin(l*3.1+c*2.3+1)+.6*Math.sin(c*5.7-u*4.1+2)+.35*Math.sin(l*11+u*9.3)*Math.cos(c*10.1))+i*.22*Math.sin(l*23)*Math.sin(c*21+1)*Math.sin(u*22);o.setXYZ(a,l*r*d*e,c*r*d*t,u*r*d*n)}return s.computeVertexNormals(),s}var oA=()=>Rt("cromatina",()=>Ol(4857204,{escala:10,relevo:.5,borda:13081599,fb:.42,dentro:.3,roughness:.5})),aA=(r,e)=>Ol(r,{escala:6,relevo:.26,borda:e,fb:.75,dentro:.18,transparent:!0,opacity:.62,roughness:.3});function uo(r,e,t,n){let i=new Ar(e,t,n.length),s=new tn;return i.frustumCulled=!1,n.forEach(([o,a,l,c,u=0,d=1],f)=>{s.position.set(o,a,l),s.rotation.set(0,0,u),s.scale.set(c*d,c,c),s.updateMatrix(),i.setMatrixAt(f,s.matrix)}),r.add(i),i}function Vx(r){let e=new ht,t=Ax(r.length*97),n=(a,l,c,u,d,f=0)=>{let h=ot(cx(a),oA(),l,c,u,e);return h.scale.setScalar(d),h.rotation.z=f,h},i=(a,l,c,u,d,f,h)=>{let g=ot(sA(a,l,c,u,h),aA(d,f),0,0,0,e);return g.castShadow=!1,g.renderOrder=6,g},s=(a,l,c,u,d=1)=>Array.from({length:a},()=>{let f=t()*6.283,h=t()*2-1,g=Math.cbrt(.25+t()*.75)*l,_=Math.sqrt(1-h*h);return[Math.cos(f)*_*g,h*g,Math.sin(f)*_*g*d,c+t()*(u-c)]}),o=()=>Rt("grao",()=>new as(1,12,9));if(r==="neutrofilo")i(.54,1.02,.98,.96,15182276,16769262,.026),n("nucleoN",0,0,0,.98),uo(e,o(),Rt("gran",()=>Ft(12614306,{roughness:.4})),s(Xe.leve?110:220,.47,.006,.013));else if(r==="monocito"){i(.74,1.05,.95,.9,11118294,15131903,.04),n("nucleoM",-.08,.06,0,1),uo(e,o(),Rt("vac",()=>Ft(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(34,.62,.014,.036,.85));let a=new ht;a.position.set(.33,-.27,.4),e.add(a);let l=[],c=30;for(let u=0;u<c;u++){let d=1-u/(c-1)*2,f=Math.sqrt(1-d*d),h=u*2.399,g=.092+t()*.018;l.push([Math.cos(h)*f*g,d*g,Math.sin(h)*f*g,.026+t()*.012])}uo(a,o(),Rt("morula",()=>Ft(2757720,{roughness:.42,clearcoat:.3})),l),e.alvo=a}else{i(.88,1.12,.94,.78,12035546,15524607,.075),n("rim",-.42,.24,.02,3.3,.7),uo(e,o(),Rt("vac",()=>Ft(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(40,.72,.02,.06,.7));let a=[];for(let l=0;l<26;l++){let c=l*2.399,u=.1+.105*Math.sqrt(l);a.push([.2+Math.cos(c)*u,-.12+Math.sin(c)*u*.85,.44-u*.42+t()*.05,.055+t()*.012,c*1.7])}uo(e,o(),Rt("amast",()=>Ft(14467306,{roughness:.35,clearcoat:.3})),a.map(l=>[...l,1.45])),uo(e,o(),Rt("amastN",()=>Ft(4528752)),a.map(([l,c,u,d,f])=>[l-Math.cos(f)*d*.45,c-Math.sin(f)*d*.45,u+d*.72,d*.46,f])),uo(e,o(),Rt("amastK",()=>Ft(2427717)),a.map(([l,c,u,d,f])=>[l+Math.cos(f)*d*.6,c+Math.sin(f)*d*.6,u+d*.72,d*.15,f+1.4,2.4]))}return e}function Hx(){let r=new ht,e=ot(ji([[1.2,-.12],[1.36,-.12],[1.4,-.09],[1.4,.06],[1.375,.115],[1.33,.135],[1.29,.125],[1.265,.09],[1.258,.03],[1.258,-.02]],128),ao(749173,{roughness:.28,clearcoat:.5}),0,0,0,r);e.rotation.x=Math.PI/2;let t=ho(1024,1024,c=>{c.fillStyle="#fbf8f1",c.fillRect(0,0,1024,1024),c.translate(512,512);let u=(d,f)=>{c.beginPath(),c.arc(0,0,470,d/12*6.2832-1.5708,f/12*6.2832-1.5708),c.arc(0,0,432,f/12*6.2832-1.5708,d/12*6.2832-1.5708,!0),c.fill()};c.fillStyle=tA,u(8,11),u(1,5),c.fillStyle=th;for(let d=0;d<60;d++){c.save(),c.rotate(d/60*6.2832);let f=d%5===0;c.fillRect(f?-5:-1.8,-424,f?10:3.6,f?34:18),c.restore()}c.textAlign="center",c.textBaseline="middle",c.font=Qi(700,84);for(let d=1;d<=12;d++){let f=d/12*6.2832;c.fillText(d,Math.sin(f)*336,6-Math.cos(f)*336)}Hl(c,-84,118,168)}),n=ot(new $c(1.262,96),Nl({map:t}),0,0,0,r);n.castShadow=!1;let i=(c,u,d,f)=>{let h=new ht;return ot(Ni(u,c,.016,.007),Ft(f,{roughness:.35}),0,c/2-.12,d,h),r.add(h),h},s=i(.74,.07,.05,1382684),o=i(1.08,.045,.075,1382684),a=i(1.14,.014,.098,14034492);ot(Ki(.05,.05,.11),Hr(),0,0,.055,r).rotation.x=Math.PI/2;let l=ot(new as(3.4,64,24,0,Math.PI*2,0,.379),va({},0,.25),0,0,-3.045,r);return l.rotation.x=Math.PI/2,l.castShadow=l.receiveShadow=!1,l.renderOrder=4,Object.assign(r,{ponteiros:{hora:s,minuto:o,seg:a}})}function Gx(){let r=new ht,e=2.7,t=1.75,n=.16,i=(y,v,x)=>{let E=new Us,w=y/2,S=v/2;return E.moveTo(-w+x,-S),E.lineTo(w-x,-S),E.absarc(w-x,-S+x,x,-Math.PI/2,0),E.lineTo(w,S-x),E.absarc(w-x,S-x,x,0,Math.PI/2),E.lineTo(-w+x,S),E.absarc(-w+x,S-x,x,Math.PI/2,Math.PI),E.lineTo(-w,-S+x),E.absarc(-w+x,-S+x,x,Math.PI,Math.PI*1.5),E},s=(y,v)=>(x,E,w)=>{let S=E/e;x.fillStyle=y,x.fillRect(0,0,E,w),x.strokeStyle=x.fillStyle=v,x.lineWidth=.022*S,x.beginPath(),x.roundRect(.085*S,.085*S,E-.17*S,w-.17*S,.1*S),x.stroke(),x.textAlign="center",x.font=Qi(600,.128*S),x.fillText("Rua Capit\xE3o Bernardo Ant\xF4nio Leite",E/2,.36*S),x.font=Qi(700,1.12*S),x.fillText("436",E/2,1.33*S),x.font=Qi(500,.105*S),x.fillText("Jardim Primaveril",E/2,1.555*S)},o=1620,a=1050,l=new Vi({map:ho(o,a,s("#07525a","#f4eee1")),bumpMap:ho(o,a,s("#000","#fff")),bumpScale:.9,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5}),c=new ja(i(e,t,n),{depth:.03,bevelThickness:.018,bevelSize:.018,bevelSegments:5,curveSegments:20});ot(c,Ft(479834,{roughness:.3,clearcoat:1,clearcoatRoughness:.08}),0,0,-.052,r);let u=new Jc(i(e-.01,t-.01,n),20),d=new Zt(e-.01,t-.01,72,46),f=d.attributes.position,h=d.attributes.normal,g=new U;u.dispose();for(let y=0;y<f.count;y++){let v=f.getX(y),x=f.getY(y),E=Math.abs(v)-(e/2-.005-n),w=Math.abs(x)-(t/2-.005-n);if(E>0&&w>0){let b=Math.max(E,w)/Math.hypot(E,w);v=Math.sign(v)*(Math.abs(v)-E+E*b),x=Math.sign(x)*(Math.abs(x)-w+w*b)}let S=2*v/e,C=2*x/t;f.setXYZ(y,v,x,5e-4+.028*(1-S*S)*(1-C*C)),g.set(.2*S*S*S+.05*S,.24*C*C*C+.05*C,1).normalize(),h.setXYZ(y,g.x,g.y,g.z)}for(let y=0;y<f.count;y++)d.attributes.uv.setXY(y,f.getX(y)/(e-.01)+.5,f.getY(y)/(t-.01)+.5);ot(d,l,0,0,0,r);let _=new $o([[.05,0],[.05,.008],[.041,.021],[.023,.029],[0,.031]].map(y=>new ae(...y)),40).rotateX(Math.PI/2),p=Ni(.066,.011,.012,.002),m=Ft(1315086,{roughness:.7});return[[-1,1,.5],[1,1,-.7],[-1,-1,1.2],[1,-1,.1]].forEach(([y,v,x])=>{let E=new ht;E.position.set(y*(e/2-.19),v*(t/2-.19),.004),E.rotation.z=x,r.add(E),ot(_,Hr(),0,0,0,E),ot(p,m,0,0,.0262,E)}),r}function Wx(r,e){let t=document.createElement("canvas"),n=t.getContext("2d"),i=new Cr(t);i.anisotropy=8,i.colorSpace=Tn;let s="";document.fonts.ready.then(()=>{s=""});let o=new ut(new Zt(1,1),new ni({map:i,blending:yd,blendSrcAlpha:Md,blendDstAlpha:bd,depthWrite:!1,toneMapped:!1}));return o.medir=(a,l)=>{if(s===a+"x"+l)return o.caixa;s=a+"x"+l;let c=e.getBoundingClientRect(),u=r.getBoundingClientRect(),d=getComputedStyle(r),f=parseFloat(d.fontSize),h=u.left-c.left,g=u.top-c.top,_=G=>`${d.fontWeight} ${f*G}px ${d.fontFamily}`,p=Math.min(Math.min(devicePixelRatio||1,2)*1.15,3600/u.width),m=f*.06,y=f*1.02;n.font=_(1);let v=n.measureText("Z"),x=g+(u.height+v.fontBoundingBoxAscent-v.fontBoundingBoxDescent)/2,E=x-f*.7,w=h-m,S=E-y*.6-f*.09,C=u.width+m*2,b=x+f*.08-S;t.width=Math.ceil(C*p),t.height=Math.ceil(b*p),n.fillStyle=d.color,n.font=_(p);let M=document.createRange(),I=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),N=[],z;for(;z=I.nextNode();)for(let G=0;G<z.length;G++){M.setStart(z,G),M.setEnd(z,G+1);let j=M.getBoundingClientRect();N.push(j.top),n.fillText(z.data[G],(j.left-c.left-w)*p,(x-S+j.top-N[0])*p)}return wx(n,f*.02*p+m*p,0,y*p),i.dispose(),i.needsUpdate=!0,o.caixa={x:w+C/2,y:S+b/2,w:C,h:b,letras:[h,E,h+u.width,x]}},o}function Ex(r,e,t,n,i){r.fillStyle=i;for(let[s,o,a,l]of[[0,.32,.62,.5],[-.72,-.2,.24,.32],[-.27,-.62,.25,.35],[.27,-.62,.25,.35],[.72,-.2,.24,.32]])r.beginPath(),r.ellipse(e+s*n,t+o*n,a*n,l*n,s*.4,0,7),r.fill()}function Xx({nome:r,funcao:e,cor:t,corTexto:n="#ffffff"}){let i=c=>new Vi({roughness:.38,clearcoat:.7,clearcoatRoughness:.12,map:ho(640,880,(u,d,f)=>{if(u.textAlign="center",u.fillStyle=c?t:"#fbf8f1",u.fillRect(0,0,d,f),c){Ex(u,d/2,f/2,170,n),Hl(u,130,f-190,d-260,n);return}u.fillStyle=t,u.fillRect(0,0,d,235),Hl(u,85,90,d-170,n),u.fillStyle=t,u.beginPath(),u.arc(d/2,425,135,0,7),u.fill(),Ex(u,d/2,432,78,n),u.fillStyle=th;let h=r?r.split(" "):["Nome","a confirmar"],g=Math.ceil(h.length/2),_=r?[h.slice(0,g).join(" "),h.slice(g).join(" ")]:h;u.font=Qi(700,72),u.fillText(_[0],d/2,655),u.fillText(_[1],d/2,727),u.font=Qi(500,42),u.fillText(e||"Fun\xE7\xE3o a confirmar",d/2,800)})}),s=new ht,o=new ht;s.add(o),ot(Rt("cartao",()=>Ni(1.2,1.64,.034,.015)),Rt("pvc",()=>Ft(16052714,{roughness:.3,clearcoat:.6})),0,-.98,0,o);for(let c of[1,-1]){let u=new ut(Rt("facec",()=>new Zt(1.14,1.568)),i(c<0));u.position.set(0,-.98,c*.0182),u.rotation.y=c<0?Math.PI:0,u.receiveShadow=!0,o.add(u)}ot(Rt("presilha",()=>bx([Ni(.17,.2,.05,.015),new Ds(.035,.035,.075,20).rotateX(Math.PI/2).translate(0,-.03,0).toNonIndexed()].map(c=>c.index?c.toNonIndexed():c))),Hr(),0,-.1,0,o),ot(Rt("argola",()=>new Os(.075,.014,14,40)),Hr(),0,.06,0,s);let a=ox().clone();a.repeat.set(4,220),a.needsUpdate=!0;let l=Ft(t,{roughness:.75,normalMap:a,normalScale:new ae(.5,.5),sheen:.3});for(let c of[1,-1]){let u=ot(Ni(.12,7,.014,.005),l,c*.24,3.55,-.01*c,s);u.rotation.z=-c*.066}return Object.assign(s,{placa:o})}var oh=new Zt(2,2),mm=new Xo(-1,1,1,-1,0,1),ah="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }",qx="vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }",Wl=r=>{let e=parseInt(r.slice(1),16);return new U((e>>16)/255,(e>>8&255)/255,(e&255)/255)};function Yx(r){let e={tam:{value:new ae(1,1)},foco:{value:new ae},forca:{value:1},chao:{value:1},fundo:{value:Wl(r.fundo)},c1:{value:Wl(r.cor)},c3:{value:Wl(r.claro)}},t=new ut(oh,new mn({uniforms:e,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:ah,fragmentShader:`uniform vec2 tam,foco; uniform float forca,chao; uniform vec3 fundo,c1,c3; varying vec2 u; ${qx}
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), f=p-foco*vec2(e,1.); vec3 creme=mix(vec3(.992,.973,.945),fundo,.25), q=creme;
      q*=1.-.055*smoothstep(.1,1.3,p.y)-.04*smoothstep(.2,1.5,abs(p.x)/max(e,.6));
      q=mix(q,c3,(.24*exp(-dot(f,f)*1.1)+.05*exp(-dot(f,f)*.3))*forca); q=mix(q,vec3(1.,.995,.985),.42*exp(-dot(f-vec2(-.1,.16),f-vec2(-.1,.16))*2.6)*forca);
      float y=p.y+.62; q*=1.-.06*chao*exp(-y*y/.03); q=mix(q,creme*1.012,.55*chao*smoothstep(.0,-.42,y)); q=mix(q,mix(q,c1,.1),chao*forca*exp(-pow((p.y+.86)/.16,2.)-pow(f.x/.7,2.)));
      float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(lin(min(q,1.))+g*.006,1.);
      #include <colorspace_fragment>
    }`}));return t.frustumCulled=!1,t.renderOrder=-10,t.raycast=()=>{},Object.assign(t,{u:e})}function $x(){let r={tam:{value:new ae(1,1)},c:{value:new ae},r:{value:0},w:{value:0}},e=new Vn,t=(n,i)=>{let s=new ut(oh,new mn({uniforms:r,vertexShader:ah,depthTest:!1,depthWrite:!1,transparent:!0,colorWrite:n,stencilWrite:!n,stencilRef:1,stencilFunc:Rc,stencilZPass:W0,fragmentShader:"uniform vec2 tam,c; uniform float r,w; varying vec2 u; void main(){ vec2 p=u*tam-c; float d=length(p); "+i+" }"}));s.renderOrder=n?0:1,e.add(s)};return t(!0,"float a=smoothstep(r+w,r+w-1.5,d), s=.34*exp(-pow((d-r-w*1.1)/(w*1.1),2.)); float k=clamp((d-r)/max(w,.001),0.,1.), an=atan(p.y,p.x); float usin=.5+.5*sin(an*220.); vec3 q=mix(vec3(.03,.034,.038),vec3(.2,.215,.225),sin(k*3.1416)); float br=pow(max(cos(an-2.3),0.),6.)+.6*pow(max(cos(an+.7),0.),10.)+.3*pow(max(cos(an-.6),0.),14.); q+=vec3(.95,.97,1.)*br*(exp(-pow((k-.78)/.07,2.))+.55*exp(-pow((k-.34)/.12,2.))*(.7+.3*usin)); q*=1.-.75*exp(-pow((k-.56)/.035,2.)); gl_FragColor=vec4(mix(vec3(.05,.03,.04),q,a),max(a,s*smoothstep(r+w*3.2,r+w,d)));"),t(!1,"if(d>r) discard; gl_FragColor=vec4(1.);"),{u:r,desenhar:()=>{Xe.R.clearStencil(),Xe.R.render(e,mm),Xe.R.clearDepth()}}}function Zx(){let r={tam:{value:new ae(1,1)},foco:{value:new ae(.4,0)},f:{value:0}},e=new ut(oh,new mn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:ah,fragmentShader:`uniform vec2 tam,foco; uniform float f; varying vec2 u; ${qx}${Yu}
    float disco(vec2 p,float e,float s){ vec2 i=floor(p*e),q=fract(p*e)-.5; float h=hz(vec3(i,s)); vec2 o=vec2(hz(vec3(i,s+3.)),hz(vec3(i,s+7.)))-.5; float R=.12+.2*h; return smoothstep(R,R*.72,length(q-o*.5))*step(.62,h)*(.35+.65*h); }
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), g=p-foco*vec2(e,1.); vec2 w=mat2(.92,.39,-.39,.92)*p;
      float n=fbz(vec3(w.x*.55-f*1.1,w.y*2.1,f*.5)), n2=fbz(vec3(w.x*1.1-f*1.9,w.y*3.6+4.,2.)); float luz=exp(-dot(g,g)*.55);
      vec3 v=mix(vec3(.13,.012,.024),vec3(.43,.035,.06),luz*.9+.35*(n-.4)); v+=vec3(.42,.07,.06)*pow(max(n2-.42,0.)*2.2,2.)*(.35+luz); v+=vec3(.5,.13,.1)*(disco(w+vec2(-f*.6,0.),1.5,1.)+.6*disco(w*1.7+vec2(-f*.9,3.),1.7,5.))*.16; v*=1.-.45*smoothstep(.6,2.,length(p/vec2(max(e,.8),1.)));
      gl_FragColor=vec4(lin(clamp(v,0.,1.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e.raycast=()=>{},Object.assign(e,{u:r})}function Jx(){let r=new Yo(1,1),e=new Qn(1,1,{type:Pr,samples:2,depthTexture:r,generateMipmaps:!0,minFilter:ki}),t=30,n={cor:{value:e.texture},prof:{value:r},px:{value:new ae},np:{value:new ae},foco:{value:12},raio:{value:14}},i=new Vn;return i.add(new ut(oh,new mn({uniforms:n,vertexShader:ah,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:eu,fragmentShader:`uniform sampler2D cor,prof; uniform vec2 px,np; uniform float foco,raio; varying vec2 u;
    float circ(vec2 q,out float z){ float d=texture2D(prof,q).x; if(d>.99999){ z=1e3; return 0.; } z=np.x*np.y/(np.y-d*(np.y-np.x)); return clamp((abs(z-foco)-.7)/z*3.4,0.,1.)*raio; }
    void main(){ float z0; float c0=circ(u,z0); vec3 s=texture2D(cor,u).rgb; float w=1., nivel=log2(max(1.,raio*.26));
      for(int i=1;i<${t};i++){ float a=float(i)*2.39996, r=sqrt(float(i)/${t}.)*raio; vec2 q=u+vec2(cos(a),sin(a))*r*px; float z; float k=circ(q,z); if(z>z0) k=min(k,c0*2.); float p=smoothstep(r-1.5,r+1.5,k); if(k<.01&&c0<.01) p=0.; vec3 m=textureLod(cor,q,nivel).rgb; p*=1.+.8*max(max(m.r,m.g),m.b); s+=m*p; w+=p; }
      gl_FragColor=vec4(s/w,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}))),{u:n,desenhar(s,o,a,l,c){let u=Xe.R,d=Math.min(u.getPixelRatio(),1),f=Math.round(a*d),h=Math.round(l*d);(e.width!==f||e.height!==h)&&e.setSize(f,h),n.px.value.set(1/f,1/h),n.np.value.set(o.near,o.far),n.raio.value=11*d*c*Math.min(1,l/820+.2),u.setRenderTarget(e),u.clear(),u.render(s,o),u.setRenderTarget(null),u.render(i,mm)},aquecer:(s,o)=>Promise.all([$i(s,o,{refletida:!0,direta:!1}),$i(i,mm)]),soltar(){e.width>1&&(e.dispose(),e.setSize(1,1))}}}function Kx(r,e,t){let n=new Qn(256,256,{samples:4}),i=new Vn,s=new an(30,1,.1,10),o=[];i.environment=Xe.env,s.position.z=1.75;let a=new Gi(16777215,2.4),l=new Gi(16763320,3),c=new ut(e,t);return a.position.set(-1,2,2),l.position.set(2,1,-2),i.add(a,l,c),[[1.1,.2,.3],[.7,0,-.6],[1.35,.3,0]].forEach((u,d)=>{c.rotation.set(...u),Xe.R.setRenderTarget(n),Xe.R.setClearColor(0,0),Xe.R.clear(),Xe.R.render(i,s);let f=new Uint8Array(256*256*4);Xe.R.readRenderTargetPixels(n,0,0,256,256,f),Xe.R.setRenderTarget(null);let h=document.createElement("canvas");h.width=h.height=256;let g=new ImageData(new Uint8ClampedArray(f),256,256);for(let y=0;y<g.data.length;y+=4){let v=g.data[y+3]/255||1;for(let x=0;x<3;x++)g.data[y+x]=255*Math.pow(Math.min(1,g.data[y+x]/255/v),1/2.2)}h.getContext("2d").putImageData(g,0,0);let _=h;for(let y of[96,40,20,40,80,160]){let v=document.createElement("canvas");v.width=v.height=y;let x=v.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(_,0,0,y,y),_=v}let p=new Cr(_);p.colorSpace=Tn;let m=new Hc(new qa({map:p,depthTest:!1,depthWrite:!1,toneMapped:!1}));m.renderOrder=20+d,m.raycast=()=>{},r.add(m),o.push(m)}),n.dispose(),o}var lA=new He,cA=new He,uA=new He;function hA(r,e){let t=new ht;if(r.lamina){let a=rh("Citologia",e);return a.scale.setScalar(2.7),a.position.y=-1.92,t.add(a),t}let n=ih(e),i=dr.h,[s,o]=r.liquido;return n.papel.estampa(nh(r.nome,r.cor,r.textoEtiqueta)),n.tampa.color.set(r.tampa??r.cor),n.nivel(s[0]*i,s[1]*i,s[2]*i,lA.set(o[0]),cA.set(o[1]),uA.set(o[2])),t.add(n),t.tubo=n,t}function jx(r,e,t){let n=Kn.map(f=>{let h=new ht,g=hA(f,{refrata:!0}),_=Ox().clone();return _.position.y=-2.1,h.add(g,_),h.userData.id="f-"+f.id,r.add(h),{g:h,am:g,sombra:e(.7),sobe:0}}),i=Ot("[data-tubo]"),s=new U,o=we("#fila h2"),a=f=>f.m&&f.h>=520,l=0,c=0,u=(f,h)=>{if(!a(h))return{x:-.78+f*.26,y:h.m?-.24:-.2,s:h.m?.5:Math.min(.66,.26*h.hw/1.5)};let g=2.65,_=2.3,p=36,m=28,y=h.h/(2*h.hh),v=c+12,x=h.h-12-v-2*p-m,E=Math.min(.56,.44*h.hw/1.4,x/(2*(g+_)*y)),w=x-2*(g+_)*E*y,S=f<4,C=v+w*.4+(S?0:(g+_)*E*y+p+m+w*.35);return{x:S?-.76+f*.46:-.53+(f-4)*.46,y:1-(C/y+g*E)/h.hh,s:E}},d=(f,h,g)=>{let _=a(g),p=f<4;return _&&p&&h>3?{lado:f<2?-1:1,perto:f<2?1:2,ordem:f===1||f===2?0:1}:_?{lado:0,ordem:p?Math.max(h,3-h)-Math.abs(f-h):5+(h>3?2-Math.abs(f-h):f-4)}:{lado:0,ordem:Math.max(h,6-h)-Math.abs(f-h)}};return function(h,g,_){let p=le.vaga>.002||le.fila>.002,m=Kn.findIndex(v=>v.id===t.area),y=null;return p&&l++%12===0&&(c=o.offsetTop+o.offsetHeight),n.forEach((v,x)=>{if(v.g.visible=v.sombra.visible=p,i[x].style.visibility="",!p){v.g.position.y=-99;return}let E=u(x,h),w=E.y*h.hh,S=x===m?_t(le.vaga*4-3,0,1):1,C=E.x*h.hw,b=w,M=1,I=0;if(x!==m&&wt.matches){if(le.fila<.5){v.g.visible=v.sombra.visible=!1,v.g.position.y=-99,i[x].style.visibility="hidden";return}}else if(x!==m){let N=d(x,m,h);I=N.lado,M=1-(1-_t(le.fila*1.8-N.ordem*.11,0,1))**3,I?C+=I*(1-M)*(h.hw*(1-I*u(N.perto,h).x)+E.s):b-=(1-M)*(w+h.hh+2.9*E.s)}v.sobe=li(v.sobe,x===m?1:g==="f-"+Kn[x].id||i[x].matches(":hover, :focus-visible")?.55:0,9,h.dt),v.g.position.set(C,b,0),v.g.scale.setScalar(E.s),v.am.visible=x!==m,v.am.position.y=v.sobe*.5,v.am.rotation.y=-.2-E.x*.35+h.mx*.22+v.sobe*.2+I*(1-M)*1.6,v.g.children[1].scale.setScalar(Math.max(.001,S)),v.sombra.position.set(C,b-2.12*E.s,-.4),v.sombra.scale.set(2.5*E.s,.6*E.s,1),v.sombra.material.opacity=.7*S,x===m&&(y={x:C,y:w+v.sobe*.5*E.s,s:E.s,ry:v.am.rotation.y}),s.set(C,b-2.3*E.s,0).project(_),i[x].style.transform=`translate(${(s.x+1)/2*h.w}px,${(1-s.y)/2*h.h}px) translateX(-50%)`}),y}}function Qx(r,e,t){r.environment=Xe.env,r.environmentIntensity=.42,r.fog=new kc(2819081,12,24),Dl(r,[.6,0,0],4.4,1.9,Xe.leve?512:1024),oo(r,[.6,0,0],4.2);let n=Zx(),i=Xe.leve?null:Jx(),s=new ht,o=new ht;r.add(n,s),s.add(o);let a=(_,p,m,y,v)=>{let x=new Ar(_,p,m);return x.frustumCulled=!1,x.userData.id=v,x.boundingSphere=new ti(new U,99),s.add(x),{o:x,n:m,c:Array.from({length:m},()=>({x:(t()-.5)*15,y:(t()-.5)*9,z:t()*17,a:t()*6.3,b:t()*6.3,v:.4+t()*.6,s:y*(.84+t()*.34)}))}},l=a(Xe.leve?Ma(12,28):Ma(20,56),Gl(),Xe.leve?60:104,1.55,"hemacia"),c=a(Bx(),kx(),Xe.leve?26:46,1.35,"plaqueta"),u=_=>_.traverse(p=>{p.material&&(p.material.stencilWrite=!0,p.material.stencilRef=1,p.material.stencilFunc=eu)});i||u(r);let d={},f=new tn,h={soco:0,muitas:1};function g(_,p){let m=!_.m||_.h<520,y=(m?.42:0)*_.hw,v=m?0:.02*_.hh;h.soco=Math.max(0,h.soco-_.dt*.9);let x=(m?2.05:1.55)+Math.sin(h.soco*Math.PI)*.22;h.muitas=li(h.muitas,e.campo==="erliquiose"?.25:1,3,_.dt);for(let[E,w]of[[l,1],[c,h.muitas]])E.c.forEach((S,C)=>{let b=(S.z+le.zc*13+_.t*.045)%17-11,M=S.x-y,I=S.y-v,N=Math.hypot(M,I)||1,z=x+Math.max(0,b)*.12,{x:G,y:j}=S;N<z&&(G=y+M/N*(z+N*.25),j=v+I/N*(z+N*.25)),f.position.set(G,j,b),f.rotation.set(1.5+Math.sin(S.a)*.75+le.zc*S.v*.8,Math.sin(S.b)*.6,S.b+le.zc*S.v),f.scale.setScalar(S.s*_t((b+11)/2,0,1)*p*_t(w*E.n-C,0,1)),f.updateMatrix(),E.o.setMatrixAt(C,f.matrix)}),E.o.instanceMatrix.needsUpdate=!0;o.position.set(y,v,0),o.scale.setScalar((m?1.75:1.15)*p*(1+Math.sin(h.soco*Math.PI)*.03));for(let E in d){let w=d[E],S=E===e.campo;w.scale.setScalar(li(w.scale.x,S?1:.001,S?4:11,_.dt)),w.visible=w.scale.x>.02,w.rotation.set(-_.my*.16,_.mx*.22+(le.zc-.5)*.7,0)}}return{campo:s,montar:[...Object.entries(zl).map(([_,p])=>()=>{let m=Vx(p.cel);m.userData.id="celula",m.scale.setScalar(_===e.campo?1:.001),i||u(m),o.add(m),d[_]=m})],socar(){h.soco=1},menos(){l.o.count=Math.floor(l.n*.6),c.o.count=Math.floor(c.n*.6),i&&(i.fraco=!0)},desenhar(_,p,m){let y=n.material.uniforms;y.tam.value.set(_.w,_.h),y.foco.value.set(_.m&&_.h>520?0:.4,0),y.f.value=le.zc*1.6,g(_,1),i?i.desenhar(r,m,_.w,_.h,i.fraco?0:1):Xe.R.render(r,m)},descansar(){i?.soltar()},aquecer:_=>i?i.aquecer(r,_):$i(r,_)}}var Xl=12,lh=dr.h,Gr=r=>r*r*(3-2*r),cn=(r,e,t)=>r+(e-r)*t,fA=r=>()=>(r=r*16807%2147483647)/2147483647,dA={hemacia:"Hem\xE1cia",plaqueta:"Plaqueta",saudavel:"Neutr\xF3filo",erliquiose:"Mon\xF3cito",leishmaniose:"Macr\xF3fago"};function pA(){let r=document.createElement("canvas");r.width=r.height=128;let e=r.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(44,32,22,.6)"),t.addColorStop(.35,"rgba(44,32,22,.3)"),t.addColorStop(.7,"rgba(44,32,22,.08)"),t.addColorStop(1,"rgba(44,32,22,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Cr(r)}function ev({aoArea:r,estado:e}){let t=we("#fixo"),n=we("#pega"),i=we("#dica"),s=Ot(".camada",t),o=fA(11),a=new an(26,1,.1,60),l=Kn.find(D=>D.id===e.area),c=$x(),u=new Vn,d=Yx(e.marca?$u:l);u.add(d),u.environment=Xe.env,u.environmentIntensity=.82,Dl(u,[.4,0,0],5.6,2.2,Xe.leve?1024:1536),oo(u);let f=pA(),h=new Zt(1,1),g=(D=.8)=>{let se=new ut(h,new ni({map:f,transparent:!0,depthWrite:!1,opacity:D,toneMapped:!1}));return se.raycast=()=>{},u.add(se),se},_=new ht,p=ih({refrata:!0}),m=rh("Citologia",{refrata:!0}),y=new ht;m.scale.setScalar(2.7),m.position.y=-1.92,y.add(m);let v=Nx();v.visible=!1,v.traverse(D=>{D.isMesh&&(D.raycast=function(se,oe){v.visible&&ut.prototype.raycast.call(this,se,oe)})}),_.add(p,y,v),_.userData.id="tubo",u.add(_);let x=Wx(we("#nome"),t),E=we("header");x.renderOrder=-1,u.add(x);let w=jx(u,g,e),S=g(),C=Ux();C.visible=!1,C.traverse(D=>{D.raycast=()=>{}}),u.add(C);let b=Xe.leve?20:34,M=Xe.leve?Ma(12,28):Ma(20,56),I=new Ar(M,Gl(),b);I.frustumCulled=!1,I.castShadow=!1,I.raycast=()=>{},u.add(I);let N=Array.from({length:b},(D,se)=>{let oe=se*2.399+o()*.5,Ce=1+Math.sqrt(o())*1.7,$e=-2.4+o()*3.6;return{x:Math.cos(oe)*Ce*(Math.cos(oe)<0?.62:.95),y:Math.sin(oe)*Ce*1.05,z:$e,s:.3+o()**2*.55,a:o()*6.3,b:o()*6.3,v:.4+o()}}),z=Kx(u,M,Gl()),G=new Vn,j=Qx(G,e,o),H={a:0,b:0,c:0,ca:new He,cb:new He,cc:new He,lam:0,entra:wt.matches?1:0},ee=null,$=D=>nh(D.nome,D.cor,D.textoEtiqueta),ue=D=>({a:D.liquido[0][0],b:D.liquido[0][1],c:D.liquido[0][2],lam:D.lamina?1:0}),L=(D,se)=>[[p.tampa.color,D.tampa??D.cor],[H.ca,D.liquido[1][0]],[H.cb,D.liquido[1][1]],[H.cc,D.liquido[1][2]]].forEach(([oe,Ce])=>{let $e=new He(Ce);Ut.killTweensOf(oe),se?Ut.to(oe,{r:$e.r,g:$e.g,b:$e.b,duration:se,ease:"power2.inOut"}):oe.copy($e)});Object.assign(H,ue(l)),L(l,0),p.papel.estampa($(l));function me(D){let se=wt.matches?0:1.1,oe=d.u,Ce=p.papel.u.troca;for(let[$e,Ve]of[[oe.fundo,D.fundo],[oe.c1,D.cor],[oe.c3,D.claro]]){let Ze=Wl(Ve);Ut.to($e.value,{x:Ze.x,y:Ze.y,z:Ze.z,duration:se,ease:"power2.inOut",overwrite:!0})}if(Ut.killTweensOf(H,"a,b,c,lam"),Ut.killTweensOf(Ce),le.vaga>.6||!se){Object.assign(H,ue(D)),L(D,0),p.papel.estampa($(D));return}L(D,se*.8),ee=Ut.to(H,{...ue(D),duration:se,ease:"power2.inOut"}),p.papel.proxima($(D)),Ut.to(Ce,{value:1,duration:se*.9,ease:"power2.inOut",onComplete:()=>p.papel.estampa($(D))})}let ke=Di(2.6,.86),rt=Di(3.2,.86),te=Di(4.2,1),fe=Di(4.2,1),ve={solto:!0,perto:null},he=()=>le.iris>.5,Ie=D=>(a.updateMatrixWorld(),Qp(D,t,a,he()?j.campo:u));Ul(n,{arrastar:(D,se)=>{ve.solto=!1,Xu(ke,D,1.9),Xu(rt,se,.55)},soltar:(D,se)=>{ve.solto=!0,ke.v=D,rt.v=se*.6},passar:D=>ve.perto=D&&Ie(D),clicar:D=>{let se=Ie(D);ve.perto=se,se&&(se==="tubo"?ke.v+=1.6:se==="celula"?j.socar():se.startsWith("f-")?r(se.slice(2)):se.startsWith("par-")&&par[se.slice(4)].v.chamar())}});let Le=new U,J=new tn,ce={v:new He,b:new He,s:new He},B=new He(Fx),V=new He(6162196),P=new He(15852493),ge=new He(zx),ie=new ei().setFromRotationMatrix(new Pt().makeBasis(new U(0,0,-1),new U(-1,0,0),new U(0,1,0))),F=.44,pe=new ei,Fe=new ei,ye=new U,R=(D,se,oe)=>Gr(_t((D-se)/(oe-se),0,1)),T=0,X=[[.17,.42,.1],[.62,.02,.2],[.33,-1.42,.2]];function Y(D,se){let oe=le.rotor*se,Ce=D.m&&D.h>700?1.04:.88;if(v.scale.setScalar(Ce),v.visible=oe>.01&&le.k>.01,le.k<.001){y.scale.setScalar(1);return}v.position.set(0,-.28-(1-le.rotor)*5.5+(se-1)*6.5,0),v.rotation.set(.24,-.62+(ke.x+te.x*.3)*.8,0),v.updateMatrix(),v.ajustar(wt.matches?1:R(le.sep,.3,.62),R(le.sep,.6,.88),R(le.sep,.42,.7));let $e=Gr(le.k),Ve=R(le.sep,.02,.32),Ze=-.28+(se-1)*6.5;ye.set(-.516*F,.004+(1-Ve)*.5,(1-Ve)*(D.m?1.35:1.75)).multiplyScalar(Ce).applyQuaternion(v.quaternion),ye.y+=Ze,pe.copy(y.quaternion),Fe.copy(v.quaternion).multiply(ie),y.quaternion.copy(pe.slerp(Fe,$e)),y.position.lerp(ye,$e),y.scale.setScalar(cn(1,F*Ce,$e))}let q=[0,0,0],ne=-lh*.56,Ee=0;function Me(D){ee&&le.vaga>.6&&(ee.progress(1),ee=null);let se=w(D,ve.perto,a),oe=wt.matches?+(le.vaga>.5):Gr(le.vaga),Ce=wt.matches?1-oe:1-Gr(_t(le.vaga/.6,0,1)),$e=H.entra,Ve=1-oe,Ze=le.tx*D.hw,ft=le.ty*D.hh+(1-$e)*1.1;ve.solto&&(ke.passo(0,D.dt),rt.passo(0,D.dt)),te.passo(D.mx,D.dt),fe.passo(D.my,D.dt);let at=le.ts,nt=ft,st=le.nome>.01?x.medir(D.w,D.h).letras:null,on=Be=>.3*Be*D.h,Et=st?st[1]-D.topo-22:0;st&&(at=cn(le.ts,le.ts*Math.min(1,Et/on(le.ts)),le.nome),nt=cn(ft,(1-(st[1]-12-on(at)/2)/D.h*2)*D.hh,le.nome));let Qt=D.h<=520;if((D.m||Qt)&&le.pos<1.2&&et[4]){let Be=Qt?D.topo+2:et[3]+6,Qe=Qt?D.h-32:et[4]-10,Ne=1-_t((le.pos-.4)/.8,0,1);at=cn(at,Math.min(at,(Qe-Be)/(.72*D.h)),Ne),nt=cn(nt,(1-(Be+Qe)/D.h)*D.hh+(1-$e)*1.1,Ne)}if(D.m&&!Qt&&le.pos>3&&le.pos<4.9){if(qe++%12===0){let Mt=be(Ae)+Ae.offsetHeight+12,At=be(Je)-14;de[0]=qe===1?Mt:cn(de[0],Mt,.6),de[1]=qe===1?At:cn(de[1],At,.6)}let Be=_t((le.pos-3.3)*4,0,1)*(1-_t((le.pos-4.4)*2.5,0,1)),Qe=Math.min(at,(de[1]-de[0])/(.76*D.h)),Ne=.38*Qe*D.h,lt=(1-nt/D.hh)*D.h/2;at=cn(at,Qe,Be),nt=cn(nt,(1-_t(lt,de[0]+Ne,de[1]-Ne)/D.h*2)*D.hh,Be)}_.position.set(se?cn(Ze,se.x,oe):Ze,se?cn(nt,se.y,oe):nt,.8*Math.sin(Math.PI*oe)),_.scale.setScalar(se?cn(at,se.s,oe):at),_.visible=le.ts>.01,_.rotation.set((le.rx+rt.x-fe.x*.13)*Ce,0,(le.rz-(D.m?0:te.x*.07)-(1-$e)*.22)*Ce);let A=T=Gr(H.lam),k=le.ry+le.giro*.09+ke.x+te.x*.3-(1-$e)*.9;p.rotation.y=se?cn(k,se.ry,oe):k,y.rotation.set(0,p.rotation.y,0),p.position.y=A*6.5,y.position.set(0,(A-1)*6.5,0),Y(D,A),p.visible=A<.98,y.visible=A>.02;let Z=Gr(le.sep),K=cn(H.a,.74-.4*Z,le.k)*lh,W=cn(H.b,.03*Z,le.k)*lh,_e=cn(H.c,.02+.35*Z,le.k)*lh;ce.v.copy(H.ca).lerp(ce.b.copy(B).lerp(V,Z),le.k),ce.s.copy(H.cc).lerp(ce.b.copy(B).lerp(ge,Z),le.k),ce.b.copy(H.cb).lerp(P,le.k),p.nivel(K,W,_e,ce.v,ce.b,ce.s),q[0]=ne+K+W+_e*.5,q[1]=ne+K+W*.5,q[2]=ne+K*.55;let xe=1-_t((le.k-.2)*2,0,1);p.etiquetaMalha.visible=xe>.01,p.papel.transparent=xe<.99,p.papel.opacity=xe,p.papel.alphaTest=.5*xe,_.updateMatrixWorld(!0),p.assentar(wt.matches?0:D.dt);let Pe=Math.abs(Math.sin(le.rz));if(S.position.set(_.position.x-le.rz*1.1,_.position.y-2.35*(le.vaga>.01?le.ts:_.scale.x),-1.4),S.scale.set((2.6+Pe*2)*le.ts,.5*le.ts,1),S.material.opacity=.75*Ve*$e*(1-le.nome)*cn(1-le.rotor,_t(1-le.rotor*2,0,1),A),v.visible&&le.rotor>.5){let Be=_.scale.x;S.position.set(_.position.x+.12*Be,_.position.y-2.05*v.scale.x*Be-.28*Be,-1.4),S.scale.set(3.9*Be*v.scale.x,1.25*Be*v.scale.x,1),S.material.opacity=.8*_t(le.rotor*2-1,0,1)*A}if(x.visible=le.nome>.01,x.visible){let Be=x.medir(D.w,D.h),Qe=-1.6,Ne=2*D.hh/D.h*(1-Qe/Xl);x.scale.set(Be.w*Ne,Be.h*Ne,1),x.position.set((Be.x-D.w/2)*Ne-D.mx*.12,(D.h/2-Be.y)*Ne+(1-le.nome)*-.5,Qe),x.material.opacity=le.nome}let ze=le.rotor*(1-A);if(C.visible=ze>.01,C.visible){let Be=D.m?1.15:2.05;C.scale.setScalar(Be),C.position.set((D.m?le.tx*(1+3.4/Xl):.34)*D.hw,-D.hh*(D.m?.86:.98)-(1-ze)*3.2,-3.4),C.rotation.x=.5,C.gira.rotation.y=le.giro}}let Ae=we("#amostra .area-texto"),Je=we("#ficha"),de=[0,0],be=D=>{let se=0;for(;D&&D!==t;D=D.offsetParent)se+=D.offsetTop;return se},qe=0,Ye=we("#titulo"),De=we(".baixo"),et=[0,0,0,0,0],tt=0;function yt(){if(le.pos>1.2||tt++%12)return;let D=Ye;[D.offsetLeft,D.offsetTop,D.offsetLeft+D.offsetWidth,D.offsetTop+D.offsetHeight,De.offsetTop].forEach((se,oe)=>{et[oe]=tt<2?se:cn(et[oe],se,.5)})}function O(D,se,oe){let Ce=D.h/2/(D.hh*(1-se.z/Xl)),$e=D.w/2+se.x*Ce,Ve=D.h/2-se.y*Ce,Ze=oe*Ce,ft=_t((Ve-Ze-D.topo)/36,0,1),at=([nt,st,on,Et],Qt)=>{let A=Math.max(nt-$e,$e-on,st-Ve,Ve-Et)-Ze;ft*=1-Qt*(1-_t(A/30,0,1))};return le.nome>.01&&x.caixa&&at(x.caixa.letras,le.nome),le.pos<.6&&at(et,1-le.pos/.6),ft}function Re(D){let se=le.jato*H.entra;I.visible=se>.01,yt(),I.visible&&(N.forEach((oe,Ce)=>{let $e=(.8+.2*se)*(D.m?.72:1),Ve=(oe.z+2.4)/3.6;J.position.set(_.position.x+oe.x*$e*1.25-D.mx*(.05+Ve*.16),le.ty*D.hh+oe.y*$e+le.pos*(.4+Ve)-D.my*(.03+Ve*.1),oe.z),J.rotation.set(oe.a+le.pos*oe.v,oe.b+le.pos*.5*oe.v,0),J.scale.setScalar(oe.s*O(D,J.position,oe.s)*Math.min(1,se*1.6)*(D.m?_t((J.position.y/D.hh+.42)*8,0,1):1)),J.updateMatrix(),I.setMatrixAt(Ce,J.matrix)}),I.instanceMatrix.needsUpdate=!0),[[-1,-.98,1.6,.5],[1.12,D.m?.52:.78,1.7,.9],[.5,1.2,1.1,-.5]].forEach(([oe,Ce,$e,Ve],Ze)=>{let ft=z[Ze];ft.position.set((oe+Math.sign(oe)*le.nome*.6)*D.hw*.78-D.mx*.22,(Ce+le.frente*2.6*(.7+Ze*.25))*D.hh*.78-D.my*.14,2.6),ft.scale.setScalar($e*(D.m?.6:1)),ft.material.rotation=Ve+le.pos*.3,ft.visible=le.frente<.98})}let Q={tela:"",h:[0,0,0],linha:0},re=[0,0,0],Se=[0,0,0],Te=[0,0,0];function it(D){if(!(le.k>.5&&le.iris<.4)){s.forEach(nt=>{nt.style.opacity=0});return}let oe=D.w+"x"+D.h+e.area,Ce=T>.5;Q.tela!==oe&&(Q.tela=oe,Q.h=s.map(nt=>nt.offsetHeight),Q.linha=parseFloat(getComputedStyle(s[0]).getPropertyValue("--linha"))||70),s.forEach((nt,st)=>{Ce?v.localToWorld(Le.set(...X[st])):_.localToWorld(Le.set(dr.r+.02,q[st],0)),Le.project(a),re[st]=(Le.x+1)/2*D.w,Se[st]=(1-Le.y)/2*D.h});let[$e,Ve,Ze]=Q.h,ft=D.h<=520?17:D.m?18:24;Te[1]=Se[1],Te[0]=Math.min(Se[0],Te[1]-($e+Ve)/2-ft),Te[2]=Math.max(Se[2],Te[1]+(Ve+Ze)/2+ft);let at=Math.max(0,Te[2]+Ze/2-(D.h-14));s.forEach((nt,st)=>{let on=Te[st]-at,Et=on-Se[st];nt.style.transform=`translate(${Math.round(re[st])}px,${Math.round(on)}px) translateY(-50%)`,nt.style.setProperty("--dy",Et.toFixed(1)+"px"),nt.style.setProperty("--comp",Math.hypot(Q.linha,Et).toFixed(1)+"px"),nt.style.setProperty("--incl",Math.atan2(Et,Q.linha).toFixed(3)+"rad"),nt.style.opacity=_t((le.sep-.55-st*.1)*5,0,1)*_t((6.32-le.pos)*6,0,1)})}function Tt(D){let{u:se}=c,oe=le.pos>8,Ce=Gr(_t(le.iris*1.5,0,1)),$e=D.w*(D.m?.5:.6),Ve=D.h*.5,Ze=D.w*(D.m?.5:.68),ft=D.h*(D.m?.4:.42);oe||(T>.5?v.localToWorld(Le.set(0,.02,0)):_.localToWorld(Le.set(0,q[1],0)),Le.project(a),Ze=(Le.x+1)/2*D.w,ft=(Le.y+1)/2*D.h);let at=cn(Ze,$e,Ce),nt=cn(ft,Ve,Ce),st=Math.hypot(Math.max($e,D.w-$e),Math.max(Ve,D.h-Ve))+50;se.tam.value.set(D.w,D.h),se.c.value.set(at,nt),se.r.value=le.iris*st,se.w.value=Math.min(D.m?20:34,le.iris*220),c.desenhar(),a.zoom=oe?1:cn(.42,1,Gr(le.iris)),a.updateProjectionMatrix(),j.desenhar(D,ve.perto,a),a.zoom!==1&&(a.zoom=1,a.updateProjectionMatrix())}function Xt(D,se){let oe=he()&&le.iris>.95&&dA[ve.perto==="celula"?e.campo:ve.perto];i.classList.toggle("visivel",!!oe),oe&&(i.textContent=oe,i.style.transform=`translate(${Math.round(_t((It.px??0)-se.left+18,8,D.w-130))}px,${Math.round((It.py??0)-se.top-42)}px)`)}let Ue=0;function We(D,se,oe){let Ce=t.getBoundingClientRect();if(!Ll(Ce,se,oe)||le.bicho>.99){Ue++===30&&j.descansar();return}Ue=0;let $e=wt.matches?0:1,Ve=Xl*Math.tan(13*Math.PI/180),Ze={w:Ce.width,h:Ce.height,hh:Ve,hw:Ve*Ce.width/Ce.height,m:hr(),topo:E.offsetHeight,dt:D,mov:$e,mx:It.x*$e,my:It.y*$e,t:Ee+=D*$e};if(a.aspect=Ce.width/Ce.height,a.position.set(Ze.mx*.3,Ze.my*.16,Xl),a.lookAt(0,0,0),a.updateProjectionMatrix(),a.updateMatrixWorld(),le.iris<.999){let ft=d.u;ft.tam.value.set(Ze.w,Ze.h),ft.foco.value.set(le.tx*(1-Gr(le.vaga)),Ze.m?.05:.02),ft.forca.value=1-le.fila*.35,ft.chao.value=1-le.nome*.6,Me(Ze),Re(Ze),Xe.R.clearDepth(),Xe.R.render(u,a)}it(Ze),le.iris>.001&&Tt(Ze),Xt(Ze,Ce)}let ct=[...Kn.map(D=>()=>Xe.R.initTexture($(D))),...j.montar,()=>{$i(u,a,{refletida:!Xe.leve}),j.aquecer(a)}];return{desenhar:We,trocar:me,entrar:()=>Ut.to(H,{entra:1,duration:2.1,ease:"expo.out"}),construir:()=>(ct.shift()?.(),ct.length),preparar:()=>$i(u,a,{refletida:!Xe.leve}),menos(){I.count=Math.floor(b*.55),j.menos()}}}var mA=[15,20,7,10];function tv(){let r=Ot(".retratos a img").map((e,t)=>({el:e,d:mA[t],x:Di(2.4,1),y:Di(2.4,1)}));return e=>{if(!(wt.matches||le.bicho<.02))for(let t of r)t.x.passo(-It.x*t.d,e),t.y.passo(It.y*t.d*.4,e),t.el.style.transform=`translate3d(${t.x.x.toFixed(2)}px,${t.y.x.toFixed(2)}px,0)`}}var gA=new Intl.DateTimeFormat("en-US",{timeZone:"America/Campo_Grande",weekday:"short",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),nv,iv=-1;function gm(){let r=Math.floor(Date.now()/1e3);if(r===iv)return nv;iv=r;let e=Object.fromEntries(gA.formatToParts(new Date).map(t=>[t.type,t.value]));return nv={d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(e.weekday),h:+e.hour,m:+e.minute,s:+e.second}}function _A(r,e,t){return e&&r<8?"Voltamos hoje \xE0s 8h.":e&&r<13?"Voltamos hoje \xE0s 13h.":t>=5?"Voltamos na segunda-feira \xE0s 8h.":t===0?"Voltamos amanh\xE3, segunda-feira, \xE0s 8h.":"Voltamos amanh\xE3 \xE0s 8h."}function _m(){let{d:r,h:e,m:t}=gm(),n=e+t/60,i=r>0&&r<6,s=i&&(n>=8&&n<11||n>=13&&n<17),o=we("#situacao");we("#hora").textContent=`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`,o.textContent=s?"Hor\xE1rio de atendimento":"Fora do hor\xE1rio",o.dataset.aberto=s,we("#proxima").textContent=s?`Atendimento at\xE9 as ${n<11?11:17}h.`:_A(n,i,r)}var xA=()=>new Il("equipe",{L:4.7,A:3.5,centro:[0,-.15,0],chao:null,rolagem:.12,alt:.02,sombra:139042,montar(r,e){e.itens=ya.map((n,i)=>{let s=Xx(n),o=new ht;return s.position.y=-7+[0,-.42,.1][i%3],o.position.set((i-(ya.length-1)/2)*1.52,7.9,[0,.22,.05][i%3]),s.userData.id="c"+i,o.add(s),r.add(o),{eixo:o,c:s,a:0,v:0,b:0,bv:0,gira:0,alvo:0,k:1-i*.09}});let t=new ut(new Zt(40,40),new Rr({color:139042,opacity:.32}));t.position.z=-.7,t.receiveShadow=!0,e.cena.add(t),e.mx=0,e.yy=null},animar(r,e){let t=e.el.getBoundingClientRect().top,n=wt.matches?0:1,i=e.yy===null?0:_t(t-e.yy,-60,60),s=_t(It.x-e.mx,-.08,.08);e.yy=t,e.mx=It.x,e.itens.forEach((o,a)=>{o.v+=(-26*o.k*o.a-1.7*o.v)*r+n*s*.9,o.a+=o.v*r,o.bv+=(-30*o.k*o.b-2*o.bv)*r+n*i*.004,o.b+=o.bv*r,o.gira=li(o.gira,o.alvo,4.5,r),o.eixo.rotation.z=_t(o.a,-.5,.5)*.12,o.c.rotation.z=_t(o.a,-.5,.5),o.c.placa.rotation.x=_t(o.b,-.5,.5),o.c.placa.rotation.y=o.gira+n*It.x*.14+(e.perto==="c"+a?.18:0)})},clicar(r){let e=this.itens[+r.slice(1)];e.alvo+=Math.PI,e.v+=.5}}),vA=()=>new Il("horario",{L:5.2,A:4.9,centro:[0,0,0],alt:.03,az:-.2,chao:null,rolagem:.8,montar(r,e){e.r=Hx(),e.placa=Gx(),r.add(e.r,e.placa);let t=new ut(new Zt(40,40),new Rr({color:3806464,opacity:.2}));t.position.z=-.16,t.receiveShadow=!0,e.cena.add(t)},animar(r,e){let t=e.el.clientWidth>e.el.clientHeight*1.5;e.L=t?5.95:2.95,e.A=t?3.05:4.9,e.rolagem=t?.35:.8,e.limite=t?.55:.9,e.r.position.set(t?-1.45:0,t?0:.94,0),e.placa.position.set(t?1.45:0,t?0:-1.44,0);let{h:n,m:i,s}=gm(),{hora:o,minuto:a,seg:l}=e.r.ponteiros,c=Math.PI*2;o.rotation.z=-((n%12+i/60)/12)*c,a.rotation.z=-((i+s/60)/60)*c,l.rotation.z=-(s/60)*c}}),rv=()=>[xA(),vA()];var ba={gato:{nome:"Gato",camadas:["ossos","musculos","orgaos"],fato:"13 pares de costelas, clav\xEDculas pequenas e uma coluna muito flex\xEDvel."},cao:{nome:"C\xE3o",camadas:["ossos","orgaos"],fato:"13 pares de costelas e peito profundo. O cr\xE2nio varia bastante de uma ra\xE7a para outra.",nota:"Por causa da licen\xE7a dos modelos, faltam ossos da perna (t\xEDbia e f\xEDbula), do antebra\xE7o (r\xE1dio), do pesco\xE7o (atlas) e da ponta das patas da frente. Tamb\xE9m faltam os m\xFAsculos e o enc\xE9falo.",ossos:"Faltam alguns ossos",nomes:{radio:"Ulna"},sobre:{cervicais:["S\xE3o sete na maioria dos mam\xEDferos. Aqui aparecem seis: falta a primeira, o atlas, que sustenta a cabe\xE7a."],radio:["Forma o antebra\xE7o junto com o r\xE1dio, que ainda n\xE3o aparece neste modelo."]}},cavalo:{nome:"Cavalo",camadas:["ossos","orgaos"],fato:"18 pares de costelas, um s\xF3 dedo em cada pata e um intestino grosso muito volumoso.",nota:"Ainda faltam os m\xFAsculos, a traqueia, o es\xF4fago e a tireoide. Entram assim que houver um modelo realista com licen\xE7a de uso."},boi:{nome:"Boi",camadas:["ossos","orgaos"],fato:"13 pares de costelas, dois dedos principais em cada pata e est\xF4mago com quatro c\xE2maras.",nota:"Ainda faltam os m\xFAsculos, o enc\xE9falo, a traqueia, o es\xF4fago e a tireoide. Entram assim que houver um modelo realista com licen\xE7a de uso."}};var Sa={ossos:[[/^skull/,"cranio","Cr\xE2nio"],[/^mandible/,"mandibula","Mand\xEDbula"],[/^hyoid/,"hioide","Hioide"],[/^(atlas|axis|vertebra-c|vertebrae-cervical)/,"cervicais","V\xE9rtebras do pesco\xE7o"],[/^vertebrae-thoracic/,"toracicas","V\xE9rtebras tor\xE1cicas"],[/^(vertebra-l|vertebrae-lumbar)/,"lombares","V\xE9rtebras lombares"],[/^sacrum/,"sacro","Sacro"],[/^vertebrae-caudal/,"cauda","V\xE9rtebras da cauda"],[/^ribs/,"costelas","Costelas"],[/^(sternum|manubrium)/,"esterno","Esterno"],[/^clavicle/,"clavicula","Clav\xEDcula"],[/^scapula/,"escapula","Esc\xE1pula"],[/^humerus/,"umero","\xDAmero"],[/^(radius|ulna)/,"radio","R\xE1dio e ulna"],[/^(carpus|metacarpus|phalanges-thoracic)/,"mao","Ossos da pata da frente"],[/^os-coxae/,"pelve","Pelve"],[/^femur/,"femur","F\xEAmur"],[/^patella/,"patela","Patela"],[/^(tibia|fibula)/,"tibia","T\xEDbia e f\xEDbula"],[/^(tarsus|metatarsus|phalanges-pelvic)/,"pe","Ossos da pata de tr\xE1s"]],orgaos:[[/^brain/,"cerebro","Enc\xE9falo",13215384],[/^heart/,"coracao","Cora\xE7\xE3o",9383977],[/^(great-vessels|aorta|pulmonary-trunk|pulmonary-veins)/,"vasos","Grandes vasos",10105904],[/^venae-cavae/,"vasos","Grandes vasos",4935792],[/^lungs/,"pulmoes","Pulm\xF5es",12882056],[/^trachea/,"traqueia","Traqueia",13877416],[/^esophagus/,"esofago","Es\xF4fago",10512990],[/^stomach/,"estomago","Est\xF4mago",12158068],[/^rumen/,"rumen","R\xFAmen",11109224],[/^reticulum/,"reticulo","Ret\xEDculo",11370345],[/^omasum/,"omaso","Omaso",10252381],[/^abomasum/,"abomaso","Abomaso",12159091],[/^liver/,"figado","F\xEDgado",7219744],[/^pancreas/,"pancreas","P\xE2ncreas",13082751],[/^spleen/,"baco","Ba\xE7o",5843002],[/^small-intestine/,"delgado","Intestino delgado",12618362],[/^(large-intestine|large-colon|small-colon|cecum)/,"grosso","Intestino grosso",11040612],[/^kidneys/,"rins","Rins",8205352],[/^urinary-bladder/,"bexiga","Bexiga",13216655],[/^thyroid/,"tireoide","Tireoide",10109752]],musculos:[[/^temporalis/,"temporal","Temporal"],[/^masseter/,"masseter","Masseter"],[/^digastricus/,"digastrico","Dig\xE1strico"],[/^(rectus-capitis|obliquus-capitis)/,"nuca","M\xFAsculos da nuca"],[/^mylohyoideus/,"milo","Milo-hi\xF3ideo"],[/^sternohyoideus/,"esternohioideo","Esterno-hi\xF3ideo"],[/^sternocephalicus/,"esternocefalico","Esternocef\xE1lico"],[/^brachiocephalicus/,"braquiocefalico","Braquiocef\xE1lico"],[/^omotransversarius/,"omotransverso","Omotransverso"],[/^trapezius/,"trapezio","Trap\xE9zio"],[/^rhomboideus/,"romboide","Romboide"],[/^latissimus/,"grandedorsal","Grande dorsal"],[/^epaxial/,"eretores","Eretores da coluna"],[/^serratus/,"serratil","Serr\xE1til ventral"],[/^pectorales/,"peitorais","Peitorais"],[/^obliquus-(in|ex)ternus-ab/,"obliquos","Obl\xEDquos do abdome"],[/^rectus-abdominis/,"reto","Reto do abdome"],[/^diaphragm/,"diafragma","Diafragma"],[/^sacrocaudales/,"caudais","M\xFAsculos da cauda"],[/^supraspinatus/,"supraespinhal","Supraespinhal"],[/^infraspinatus/,"infraespinhal","Infraespinhal"],[/^teres/,"redondo","Redondo maior"],[/^deltoideus/,"deltoide","Deltoide"],[/^(brachialis|biceps-brachii)/,"biceps","B\xEDceps braquial e braquial"],[/^(triceps|anconeus)/,"triceps","Tr\xEDceps braquial"],[/^(pronator|flexor-carpi|flexor-digitorum-superficialis-thoracic)/,"flexoresfrente","Flexores do antebra\xE7o"],[/^(extensor-carpi|extensor-digitorum-(communis|lateralis)|brachioradialis)/,"extensoresfrente","Extensores do antebra\xE7o"],[/^gluteus/,"gluteos","Gl\xFAteos"],[/^tensor/,"tensor","Tensor da f\xE1scia lata"],[/^sartorius/,"sartorio","Sart\xF3rio"],[/^quadriceps/,"quadriceps","Quadr\xEDceps femoral"],[/^biceps-femoris/,"bicepsfemoral","B\xEDceps femoral"],[/^(semi|caudofemoralis)/,"posteriores","Posteriores da coxa"],[/^(adductor|gracilis)/,"adutores","Adutores e gr\xE1cil"],[/^(gastrocnemius|soleus|flexor-digitorum-superficialis-pelvic)/,"panturrilha","Panturrilha"],[/^(tibialis|extensor-digitorum-longus|fibularis)/,"perna","Extensores da perna"]]},xm={ossos:["cranio","cervicais","costelas","escapula","pelve","femur"],musculos:["masseter","trapezio","triceps","grandedorsal","gluteos","quadriceps"],orgaos:["coracao","pulmoes","figado","estomago","rumen","abomaso","baco","rins","delgado","tireoide"]},sv={rins:["Filtram o sangue e controlam a \xE1gua do corpo. A bioqu\xEDmica acompanha a fun\xE7\xE3o renal com dosagens como ureia e creatinina.","bioquimica"],figado:["Processa nutrientes, rem\xE9dios e toxinas. Enzimas como ALT e fosfatase alcalina ajudam a perceber les\xF5es hep\xE1ticas.","bioquimica"],tireoide:["Regula o ritmo do metabolismo. As dosagens hormonais ajudam a investigar cansa\xE7o, ganho de peso e queda de pelo.","hormonios"],femur:["Dentro dos ossos fica a medula, que fabrica as c\xE9lulas do sangue. Leishmaniose e erliquiose podem afetar essa produ\xE7\xE3o, e o hemograma costuma dar o primeiro sinal.","hematologia"],coracao:["Bombeia o sangue para todo o corpo. Altera\xE7\xF5es no pot\xE1ssio, medidas no sangue, podem afetar o ritmo dos batimentos.","bioquimica"],pulmoes:["Levam oxig\xEAnio ao sangue e retiram o g\xE1s carb\xF4nico. O hemograma ajuda a investigar infec\xE7\xF5es respirat\xF3rias.","hematologia"],vasos:["Levam e trazem o sangue de todo o corpo. \xC9 do sangue que sai a amostra da maioria dos exames.","hematologia"],baco:["Filtra o sangue e participa da defesa do corpo. Pode aumentar em doen\xE7as como erliquiose e leishmaniose.","sorologia"],pancreas:["Produz insulina e enzimas digestivas. A glicose no sangue ajuda a acompanhar o seu funcionamento.","bioquimica"],delgado:["Absorve a maior parte dos nutrientes. A perda de prote\xEDnas pelo intestino pode aparecer na bioqu\xEDmica.","bioquimica"],grosso:["Absorve \xE1gua e abriga a fermenta\xE7\xE3o dos alimentos. No cavalo, ocupa grande parte do abdome."],estomago:["Come\xE7a a digest\xE3o das prote\xEDnas e libera o alimento aos poucos para o intestino."],rumen:["A maior das quatro c\xE2maras. Micr\xF3bios fermentam o capim antes de o alimento seguir adiante."],reticulo:["Trabalha junto com o r\xFAmen e ret\xE9m objetos pesados engolidos com o pasto."],omaso:["Tem dobras em forma de folhas que absorvem \xE1gua."],abomaso:["\xC9 o est\xF4mago que produz \xE1cido, parecido com o do c\xE3o e do gato."],bexiga:["Guarda a urina antes da elimina\xE7\xE3o."],cerebro:["Comanda os movimentos, os sentidos e o funcionamento dos \xF3rg\xE3os."],traqueia:["Leva o ar at\xE9 os pulm\xF5es."],esofago:["Leva o alimento da boca ao est\xF4mago."],quadriceps:["Estende o joelho. Uma les\xE3o muscular pode elevar a enzima CK, dosada na bioqu\xEDmica.","bioquimica"],gluteos:["Estendem o quadril e d\xE3o impulso ao andar."],triceps:["Estende o cotovelo e sustenta o peso na pata da frente."],trapezio:["Une o pesco\xE7o e o dorso \xE0 esc\xE1pula."],grandedorsal:["Puxa a pata da frente para tr\xE1s durante o passo."],masseter:["Fecha a boca e d\xE1 for\xE7a \xE0 mordida."],diafragma:["Separa o t\xF3rax do abdome e comanda a respira\xE7\xE3o."],cranio:["Protege o enc\xE9falo e abriga os olhos, as cavidades nasais e os dentes de cima."],cervicais:["S\xE3o sete na maioria dos mam\xEDferos, do pesco\xE7o curto do gato ao longo do cavalo."],costelas:["Protegem cora\xE7\xE3o e pulm\xF5es e abrem espa\xE7o a cada respira\xE7\xE3o."],escapula:["Prende a pata da frente ao tronco por m\xFAsculos, sem articula\xE7\xE3o \xF3ssea direta."],pelve:["Liga as patas de tr\xE1s \xE0 coluna e transmite o impulso do passo."]};var ch=3.6,ql={},yA=r=>ql[r]??(ql[r]=new Promise((e,t)=>{if(window.ZOO_ANAT?.[r])return e(window.ZOO_ANAT[r]);let n=document.createElement("script");n.src=`anatomia/${r}.js`,n.onload=()=>e(window.ZOO_ANAT[r]),n.onerror=()=>{delete ql[r],n.remove(),t(new Error(r+" n\xE3o carregou"))},document.head.append(n)})),ov=(r,e,t,n)=>{let i=r/127,s=e/127,o=1-Math.abs(i)-Math.abs(s);if(o<0){let l=i;i=(1-Math.abs(s))*(l<0?-1:1),s=(1-Math.abs(l))*(s<0?-1:1)}let a=Math.hypot(i,s,o)||1;t[n]=i/a*127,t[n+1]=s/a*127,t[n+2]=o/a*127};async function MA(r){let e=await yA(r),t=await fetch("data:application/octet-stream;base64,"+e.d),n=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());e.d=null;let{nv:i,ni:s,planos:o}=e,a=new Uint16Array(i*3),l=new Int8Array(i*3),c=n.slice(i*8,i*9),u=n.slice(i*9,i*10),d=v=>v>>>1^-(v&1),f=[0,0,0],h=0,g=0;for(let v=0;v<i;v++){for(let x=0;x<3;x++)f[x]=f[x]+d(n[v+i*x*2]|n[v+i*(x*2+1)]<<8)&65535,a[v*3+x]=f[x];h=h+n[v+i*6]<<24>>24,g=g+n[v+i*7]<<24>>24,ov(h,g,l,v*3)}let _=new Vt;if(_.setAttribute("position",new Nt(a,3,!0)),_.setAttribute("normal",new Nt(l,3,!0)),_.setAttribute("ao",new Nt(c,1,!0)),_.setAttribute("peca",new Nt(u,1)),o===13){let v=new Int8Array(i*4),x=0,E=0;for(let w=0;w<i;w++)x=x+n[w+i*10]<<24>>24,E=E+n[w+i*11]<<24>>24,ov(x,E,v,w*4),v[w*4+3]=n[w+i*12]>>1;_.setAttribute("fibra",new Nt(v,4,!0))}let p=new Uint32Array(s),m=i*o,y=0;for(let v=0;v<s;v++){let x=y-d(n[m+v]|n[m+v+s]<<8|n[m+v+s*2]<<16);p[v]=x,x>=y&&(y=x+1)}return _.setIndex(new Nt(p,1)),_.boundingSphere=new ti(new U(.5,.5,.5),.87),delete window.ZOO_ANAT[r],delete ql[r],{g:_,m:e}}var bA=`float azar(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ruido(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(azar(i),azar(i+vec3(1,0,0)),f.x),mix(azar(i+vec3(0,1,0)),azar(i+vec3(1,1,0)),f.x),f.y),mix(mix(azar(i+vec3(0,0,1)),azar(i+vec3(1,0,1)),f.x),mix(azar(i+vec3(0,1,1)),azar(i+vec3(1,1,1)),f.x),f.y),f.z);}`,SA=`attribute float ao;attribute float peca;uniform vec3 uEsc,uMin;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
attribute vec4 fibra;varying vec4 vF;
#endif
void main(){vAo=ao;vId=int(peca+.5);vP=position*uEsc+uMin;
#ifdef FIBRA
vF=fibra;
#endif`,wA=`uniform sampler2D uTab,uMeio;uniform float uVer,uSel,uCorte,uSome,uPulmao;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
varying vec4 vF;
#endif
${bA}
float grao(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
vec4 ficha(){return texelFetch(uTab,ivec2(vId,0),0);}
void recorte(){float g=grao();if((vP.z/${ch.toFixed(1)}+.5)*.86+.14*g>uVer*1.01)discard;if(vP.x<uCorte)discard;
if(uSel>-.5&&abs(ficha().a*255.-uSel)>.5&&g<uSome)discard;}`,TA={ossos:`float m=ruido(vP*9.)*.6+ruido(vP*34.)*.4;vec3 osso=mix(vec3(.80,.71,.55),vec3(.93,.88,.77),smoothstep(.25,.75,m));diffuseColor.rgb=osso*mix(vec3(.50,.37,.24),vec3(1.),smoothstep(.12,.95,vAo));
float poro=ruido(vP*120.);diffuseColor.rgb*=.95+.05*poro;roughnessFactor=mix(.72,.5,m);`,orgaos:`float px=length(fwidth(vP)),fi=1.-smoothstep(.005,.016,px),m=ruido(vP*7.),v=ruido(vP*26.+3.),n=ruido(vP*64.);vec4 fc=ficha();vec3 c=fc.rgb*fc.rgb;altura=(v*.5+n*.12*fi)*.55;c*=mix(.74,1.18,m)*mix(.88,1.09,v)*mix(1.,mix(.92,1.06,n),fi);
if(uPulmao>-.5&&abs(fc.a*255.-uPulmao)<.5){vec3 g=vP*26.+ruido(vP*40.)*.35,ig=floor(g);float d1=9.,d2=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 o=vec3(x,y,z),q=o+vec3(azar(ig+o),azar(ig+o+7.),azar(ig+o+13.))-fract(g);float d=dot(q,q);if(d<d1){d2=d1;d1=d;}else d2=min(d2,d);}float borda=1.-smoothstep(.0,.14,sqrt(d2)-sqrt(d1));c*=mix(.9,1.08,azar(ig+floor(d1*3.)));c=mix(c,c*vec3(.70,.55,.58),borda*.42*(.35+.65*fi));c=mix(c,vec3(.42,.17,.17),smoothstep(.5,.85,ruido(vP*3.3+5.))*.3);}
float veia=1.-smoothstep(.0,.03,abs(ruido(vP*11.+7.)-.5));c=mix(c,c*vec3(.66,.36,.40),veia*.26);diffuseColor.rgb=c*mix(vec3(.36,.2,.19),vec3(1.),smoothstep(.1,1.,vAo));roughnessFactor=mix(.36,.54,v);`,musculos:`vec3 f=vF.xyz;float comp=length(f),tendao=smoothstep(.2,.9,vF.w);vec3 carne=mix(vec3(.25,.030,.027),vec3(.40,.082,.062),ruido(vP*5.));if(comp>.3){f/=comp;vec3 r=vP-texelFetch(uMeio,ivec2(vId,0),0).xyz,a=normalize(cross(f,abs(f.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.))),b=cross(f,a);vec3 q=vec3(dot(r,a),dot(r,b),dot(r,f)*.06);float px=length(fwidth(vP));
float grosso=ruido(q*30.+vec3(vId)),fino=ruido(q*92.+vec3(vId)*3.),kg=1.-smoothstep(.012,.035,px),kf=1.-smoothstep(.0035,.010,px);float h=mix(.5,grosso,kg)*.6+mix(.5,fino,kf)*.4;altura=h*(1.-.7*tendao)*.55;carne*=mix(.66,1.28,h);carne=mix(carne,vec3(.60,.33,.27),smoothstep(.60,.85,mix(.5,fino,kf))*.30);}
vec3 perola=mix(vec3(.74,.66,.54),vec3(.86,.80,.70),ruido(vP*18.));float fascia=smoothstep(.55,.8,ruido(vP*3.1+9.))*.16;diffuseColor.rgb=mix(carne,perola,max(tendao*.88,fascia))*mix(vec3(.30,.14,.12),vec3(1.),smoothstep(.1,.95,vAo));roughnessFactor=mix(.5,.4,tendao);`};function EA(r,e){let t={ossos:[Qa,{roughness:.62}],orgaos:[Vi,{roughness:.46,clearcoat:.45,clearcoatRoughness:.3}],musculos:[Vi,{roughness:.5,clearcoat:.22,clearcoatRoughness:.42}]}[r],n=(o,a)=>{Object.assign(o.uniforms,e),o.vertexShader=o.vertexShader.replace("void main() {",SA),o.fragmentShader=o.fragmentShader.replace("void main() {",`${wA}
void main() {
recorte();
${a?"":"float altura=0.;"}`)},i=new t[0]({side:En,...t[1]}),s=new Wa({depthPacking:Id,side:En});return r==="musculos"&&(i.defines={...i.defines,FIBRA:""}),i.onBeforeCompile=o=>{n(o),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{${TA[r]}}`).replace("#include <normal_fragment_maps>",r!=="ossos"?`#include <normal_fragment_maps>
{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(dFdx(altura)*r1+dFdy(altura)*r2)*.012;normal=normalize(abs(det)*normal-gr);}`:"#include <normal_fragment_maps>").replace("#include <opaque_fragment>",`if(uSel>-.5&&abs(ficha().a*255.-uSel)<.5){float b=1.-abs(dot(normalize(normal),normalize(vViewPosition)));outgoingLight+=vec3(1.,.58,.05)*pow(b,3.)*.5;}
#include <opaque_fragment>`)},s.onBeforeCompile=o=>n(o,!0),i.customProgramCacheKey=()=>"anat-"+r,s.customProgramCacheKey=()=>"anat-s",{m:i,d:s}}var av=(r,e,t,n)=>new mn({transparent:!0,depthWrite:!1,uniforms:{...e,cor:{value:new He(r)},forca:{value:0}},vertexShader:"attribute float peca;uniform vec3 uEsc,uMin;varying vec3 vN,vV,vP;flat varying int vId;void main(){vId=int(peca+.5);vP=position*uEsc+uMin;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 cor;uniform float forca,uVer,uSel;uniform sampler2D uTab;varying vec3 vN,vV,vP;flat varying int vId;void main(){if(uSel>-.5&&abs(texelFetch(uTab,ivec2(vId,0),0).a*255.-uSel)<.5)discard;float b=1.-abs(dot(normalize(vN),normalize(vV)));float a=(${t.toFixed(3)}+${n.toFixed(2)}*pow(b,2.6))*forca*smoothstep(0.,.12,uVer*1.12-(vP.z/${ch.toFixed(1)}+.5));gl_FragColor=vec4(mix(cor,cor*.62,pow(b,3.)),a);
#include <colorspace_fragment>
}`});function AA(r,e){let t=[],n=new Uint8Array(1024),i=new Float32Array(256*4),s=new He;e.forEach(([l,c,u,...d],f)=>{let[,h,g,_]=Sa[r]?.find(([m])=>m.test(l))??[0,l,l],p=t.findIndex(m=>m.id===h);p<0&&(p=t.length,t.push({id:h,nome:g,partes:[],caixa:new mi})),t[p].partes.push(f),t[p].caixa.union(new mi(new U(...d.slice(0,3)),new U(...d.slice(3)))),s.set(_??16777215),i.set(d.slice(0,3).map((m,y)=>(m+d[y+3])/2),f*4),n.set([s.getHex()>>16,s.getHex()>>8&255,s.getHex()&255,p],f*4)});let o=new os(n,256,1);o.needsUpdate=!0;let a=new os(i,256,1,di,wi);return a.needsUpdate=!0,{grupos:t,t:o,t2:a,meios:i}}function lv({aoArea:r}){let e=we("#anatomia"),t=we(".palco",e),n=we("#anat-rotulo"),i=we("#anat-aviso"),s={esp:"gato",on:new Set(["ossos","musculos","orgaos"]),sel:null},o={},a=new Vn,l=new an(24,1,.1,60),c=new ht;a.add(c);let u,d=!1,f=!0,h=!1,g={x:0,v:0},_=Di(5,1),p=Di(7,1),m=new U,y=new U,v={solto:!0,y:0,z:1,vy:null};p.x=1;function x(){d=!0,a.environment=Xe.env,a.environmentIntensity=.62,u=new Gi(16773855,2.9),u.position.set(-3.4,6.4,5.2),a.add(u,u.target),oo(a,[0,0,0],2.1),Xe.leve||(u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=4,u.shadow.bias=-6e-4,u.shadow.normalBias=.012,Object.assign(u.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:16}),u.shadow.autoUpdate=!1);let J=new ut(new Zt(30,30),new Rr({color:4864546,opacity:.26}));J.rotation.x=-Math.PI/2,J.receiveShadow=!0,J.renderOrder=-1,a.add(J),a.userData.chao=J,M(s.esp)}async function E(J,ce){let B=o[J]??(o[J]={grupo:new ht,c:{},pedindo:{}});return B.c[ce]||B.pedindo[ce]?B.pedindo[ce]:B.pedindo[ce]=(async()=>{let{g:V,m:P}=await MA(`${J}-${ce}${Xe.leve&&ce!=="pele"?"-leve":""}`),ge=B.esc??(B.esc=ch/P.lado),ie=B.centro??(B.centro=[0,P.min[1],P.min[2]+P.lado/2]),F=ce==="pele",{grupos:pe,t:Fe,t2:ye,meios:R}=AA(ce,P.pecas);for(let q=0;q<R.length;q++)q%4<3&&(R[q]=(R[q]-ie[q%4])*ge);let T={uTab:{value:Fe},uMeio:{value:ye},uEsc:{value:new U().setScalar(P.lado*ge)},uMin:{value:new U(...P.min.map((q,ne)=>(q-ie[ne])*ge))},uVer:{value:0},uSel:{value:-1},uCorte:{value:-9},uSome:{value:0},uPulmao:{value:ce==="orgaos"?pe.findIndex(q=>q.id==="pulmoes"):-1}},X=q=>(q.position.copy(T.uMin.value),q.scale.copy(T.uEsc.value),q.frustumCulled=!1,B.grupo.add(q),q),Y={u:T,grupos:pe,m:P,geo:V,ver:!1};if(F){Y.malha=X(new ut(V,av(11112312,T,.045,.6))),Y.malha.material.uniforms.forca.value=1,Y.malha.renderOrder=6,Y.malha.material.depthFunc=rs;let q=X(new ut(V,new ni({colorWrite:!1,transparent:!0})));q.renderOrder=5,Y.prof=q}else{let{m:q,d:ne}=EA(ce,T);Y.malha=X(new ut(V,q)),Y.malha.customDepthMaterial=ne,Y.malha.castShadow=Y.malha.receiveShadow=!Xe.leve,Y.fantasma=X(new ut(V,av(ce==="ossos"?12165758:12618364,T,.03,.34))),Y.fantasma.visible=!1,Y.fantasma.renderOrder=4,Y.sondas=P.pecas.map(([,Ee,Me],Ae)=>{let Je=new Vt;Je.setAttribute("position",V.attributes.position),Je.setIndex(V.index),Je.setDrawRange(Ee,Me);let de=P.pecas[Ae].slice(3),be=new U(...de.slice(0,3)),qe=new U(...de.slice(3)),Ye=et=>et.sub(new U(...P.min)).divideScalar(P.lado);Je.boundingBox=new mi(Ye(be),Ye(qe)),Je.boundingSphere=Je.boundingBox.getBoundingSphere(new ti);let De=new ut(Je,new ni({side:En}));return De.userData.grupo=pe.findIndex(et=>et.partes.includes(Ae)),De})}Y.malha.visible=!1;for(let q of pe)q.meio=q.caixa.getCenter(new U).sub(new U(...ie)).multiplyScalar(ge);B.grupo.parent||c.add(B.grupo),B.grupo.visible=!1,Y.malha.visible=!0,await $i(a,l),Y.malha.visible=!1,B.c[ce]=Y,S()})()}let w=()=>s.on.has("musculos")&&s.on.size>1;function S(){let J=o[s.esp],ce=wt.matches?0:1;for(let B in o)o[B].grupo.visible=B===s.esp;if(J){for(let[B,V]of Object.entries(J.c)){let P=s.on.size===1&&s.on.has("musculos"),ge=B==="pele"||s.on.has(B)||B==="ossos"&&P;ge!==V.ver&&(V.ver=ge,ge&&(V.malha.visible=!0),Ut.to(V.u.uVer,{value:ge?1:0,duration:(ge?.95:.55)*ce,ease:"power2.inOut",overwrite:!0,onUpdate:b,onComplete:()=>{V.malha.visible=V.ver,V.fantasma&&(V.fantasma.visible=V.ver&&V.u.uSel.value>-.5),C()}})),B==="musculos"&&Ut.to(V.u.uCorte,{value:w()?0:-1.2,duration:.9*ce,ease:"power2.inOut",overwrite:!0,onUpdate:b});let ie=s.sel?V.grupos.findIndex(F=>F.id===s.sel):-1;if(V.fantasma){let F=V.u.uSel.value>-.5;V.alvoSel=ie,s.sel&&(V.u.uSel.value=ie<0?254:ie,V.fantasma.visible=V.ver),Ut.to(V.u.uSome,{value:s.sel?1.01:0,duration:.35*ce,ease:"power2.out",overwrite:!0,onUpdate:C,onComplete:()=>{s.sel||(V.u.uSel.value=-1,V.fantasma.visible=!1),C()}}),Ut.to(V.fantasma.material.uniforms.forca,{value:s.sel?1:0,duration:.35*ce,overwrite:!0}),!F&&!s.sel&&(V.u.uSel.value=-1)}}C()}}let C=()=>{f=!0},b=C;function M(J){let ce=ba[J],B=s.on.size===ba[s.esp].camadas.length;s.esp=J,s.sel=null;for(let V of[...s.on])ce.camadas.includes(V)||s.on.delete(V);(!s.on.size||B)&&ce.camadas.forEach(V=>s.on.add(V)),g.v=0,v.z=1,v.y=0,me(),S();for(let V in o)V!==J&&o[V].usado<performance.now()-6e4&&N(V);I()}async function I(){let J=s.esp,ce=["ossos","orgaos","musculos","pele"].filter(B=>B==="pele"||B==="ossos"||s.on.has(B));if((o[J]??(o[J]={grupo:new ht,c:{},pedindo:{}})).usado=performance.now(),ce.every(B=>o[J].c[B]))return me();i.hidden=!1,i.textContent="Carregando o modelo\u2026";try{for(let B of ce){if(s.esp!==J)return;await E(J,B)}}catch(B){console.warn(B.message),o[J]&&(o[J].pedindo={}),s.esp===J&&(i.textContent="O modelo n\xE3o carregou. Escolha o animal de novo para tentar outra vez.");return}s.esp===J&&(i.hidden=!0,me())}function N(J){let ce=o[J];c.remove(ce.grupo),Object.values(ce.c).forEach(B=>{B.geo.dispose(),B.malha.material.dispose(),B.malha.customDepthMaterial?.dispose(),B.fantasma?.material.dispose(),B.prof?.material.dispose(),B.u.uTab.value.dispose(),B.u.uMeio.value.dispose()}),delete o[J]}function z(J){let ce=ba[s.esp];J==="tudo"?ce.camadas.forEach(B=>s.on.add(B)):s.on.size===ce.camadas.length&&ce.camadas.length>1?s.on=new Set([J]):s.on.has(J)?s.on.size>1&&s.on.delete(J):s.on.add(J),s.sel&&![...s.on].some(B=>Sa[B].some(([,V])=>V===s.sel))&&(s.sel=null),me(),S(),I()}function G(J){s.sel=s.sel===J?null:J,me(),S()}let j=J=>{for(let ce of Object.values(o[s.esp]?.c??{})){let B=ce.grupos?.find(V=>V.id===J);if(B&&ce.ver)return B}return null},H=J=>{let ce=ba[s.esp].nomes?.[J];if(ce)return ce;for(let B in Sa){let V=Sa[B].find(P=>P[1]===J);if(V)return V[2]}return""},ee=we("#anat-camadas [value=ossos] span").textContent,$=we("#anat-camadas [value=tudo] b").textContent,ue=we(".sobre",e),L=innerWidth;addEventListener("resize",()=>{innerWidth!==L&&(L=innerWidth,ue.style.minHeight="")});function me(){s.sel?ue.style.minHeight||(ue.style.minHeight=ue.offsetHeight+"px"):ue.style.minHeight="";let J=ba[s.esp],ce=s.on.size===J.camadas.length,B=s.sel;e.dataset.especie=s.esp,Ot("#anat-especies button").forEach(Y=>Y.setAttribute("aria-pressed",Y.value===s.esp)),Ot("#anat-camadas button").forEach(Y=>{Y.hidden=Y.value!=="tudo"&&!J.camadas.includes(Y.value),Y.setAttribute("aria-pressed",Y.value==="tudo"?ce:!ce&&s.on.has(Y.value))});let V=["orgaos","musculos","ossos"].filter(Y=>s.on.has(Y)),P=o[s.esp]?.c,ge=[];for(let Y of V)for(let q of xm[Y].slice(0,9))(P?.[Y]?P[Y].grupos.some(ne=>ne.id===q):!/rumen|abomaso/.test(q)||s.esp==="boi")&&ge.push(q);let ie=V.length>1?Math.ceil(9/V.length):9,F=V.flatMap(Y=>ge.filter(q=>xm[Y].includes(q)).slice(0,ie));B&&!F.includes(B)&&F.push(B);let pe=F.join()+s.esp,Fe=we("#anat-partes");if(Fe.dataset.chave!==pe){let Y=Fe.contains(document.activeElement)&&document.activeElement.value;Fe.dataset.chave=pe,Fe.innerHTML=F.map(q=>`<button type="button" value="${q}">${H(q)}</button>`).join(""),Y&&(Ot("button",Fe).find(q=>q.value===Y)??we("button",Fe))?.focus({preventScroll:!0})}Ot("button",Fe).forEach(Y=>Y.setAttribute("aria-pressed",Y.value===B));let[ye,R]=B?J.sobre?.[B]??sv[B]??["Faz parte do "+(Sa.musculos.some(Y=>Y[1]===B)?"sistema muscular":"esqueleto")+"."]:[J.fato];we("#anat-camadas [value=ossos] span").textContent=J.ossos??ee,we("#anat-camadas [value=tudo] b").textContent=J.nota?"Todas as camadas":$,we("#anat-conjunto").textContent=J.camadas.length>2?"Esqueleto, m\xFAsculos e \xF3rg\xE3os juntos":"Esqueleto e \xF3rg\xE3os juntos",we("#anat-nome").textContent=B?H(B):J.nome,we("#anat-texto").textContent=ye;let T=we("#anat-area");T.hidden=!R,R&&(T.value=R,T.textContent="Ver os exames desta \xE1rea");let X=we("#anat-nota");X.textContent=B?"":J.nota??"",X.hidden=!X.textContent,C()}let ke=new Jo,rt=new ae;function te(J){let ce=o[s.esp];if(!ce)return null;let B=t.getBoundingClientRect();l.clearViewOffset(),l.updateMatrixWorld(),ke.setFromCamera(rt.set((J.clientX-B.left)/B.width*2-1,1-(J.clientY-B.top)/B.height*2),l);let V=null;for(let P of Object.values(ce.c))if(!(!P.sondas||!P.ver))for(let ge of P.sondas){ge.matrixWorld.copy(P.malha.matrixWorld);for(let ie of ke.intersectObject(ge,!1))(!V||ie.distance<V.d)&&(P.u.uCorte.value<-1||ce.grupo.worldToLocal(ie.point.clone()).x>P.u.uCorte.value)&&(V={d:ie.distance,id:P.grupos[ge.userData.grupo].id})}return V?.id??null}Ul(t,{arrastar:(J,ce)=>{v.solto=!1,g.x+=J,g.v=0,v.y=_t(v.y+ce*.7,-.28,.85),h=!0},soltar:J=>{v.solto=!0,g.v=wt.matches?0:J},clicar:J=>{let ce=te(J);ce&&ce!==s.sel?G(ce):s.sel&&G(s.sel)}});let fe=J=>{v.z=_t(v.z*J,1,3.4),h=!0},ve=0;t.addEventListener("touchstart",J=>{J.touches.length===2&&(ve=Math.hypot(J.touches[0].clientX-J.touches[1].clientX,J.touches[0].clientY-J.touches[1].clientY))},{passive:!0}),t.addEventListener("touchmove",J=>{if(J.touches.length===2&&ve){J.preventDefault();let ce=Math.hypot(J.touches[0].clientX-J.touches[1].clientX,J.touches[0].clientY-J.touches[1].clientY);fe(ce/ve),ve=ce}},{passive:!1}),t.addEventListener("wheel",J=>{J.ctrlKey&&(J.preventDefault(),fe(Math.exp(-J.deltaY*.01)))},{passive:!1});let he=(J,ce)=>we(J).addEventListener("click",B=>{let V=B.target.closest("button");V&&ce(V.value)});he("#anat-especies",M),he("#anat-camadas",z),he("#anat-partes",G),he("#anat-area",r),he("#anat-controles",J=>{J==="+"||J==="-"?fe(J==="+"?1.4:1/1.4):J==="0"?(v.z=1,v.y=0,v.volta=!0):(v.solto=!0,g.v=+J*(wt.matches?0:2.6),wt.matches&&(g.x+=+J*.8))}),me();let Ie=new U,Le=new Pt;return{estado:s,get pronto(){return d&&i.hidden},selecionar:G,camada:z,escolher:M,desenhar(J,ce,B){if(document.documentElement.classList.contains("sem-modelo"))return;let V=e.getBoundingClientRect();if(!d){V.top<B*1.6&&V.bottom>0&&x();return}if(V.top>B*4||V.bottom<-B*3){for(let q in o)o[q].c.ossos&&!Object.keys(o[q].pedindo).some(ne=>!o[q].c[ne])&&(N(q),d="guardado");return}if(d==="guardado"&&(d=!0,I()),!Ll(V,ce,B))return;let P=t.getBoundingClientRect(),ge=P.width/P.height,ie=wt.matches?0:1,F=o[s.esp];if(v.solto){if(g.x+=g.v*J,g.v*=Math.exp(-2.4*J),v.volta){let q=Math.round(g.x/(Math.PI*2))*Math.PI*2;g.x=ie?li(g.x,q,6,J):q,g.v=0,Math.abs(g.x-q)<.002&&(v.volta=!1)}}else v.volta=!1;_.passo(v.y,J),p.passo(v.z,J);let pe=h||!ie?0:_t((P.top+P.height/2-B/2)/B,-1,1)*.5;c.rotation.y=Math.PI/2+.42+g.x+(v.prog=li(v.prog??0,pe,5,J)),c.updateMatrixWorld(!0);let Fe=F?.c.ossos?F.alt??(F.alt=F.c.ossos.m.pecas.reduce((q,ne)=>Math.max(q,ne[7]),0)*F.esc-F.centro[1]*F.esc):2,ye=s.sel&&j(s.sel);y.set(0,Fe*.49,0),ye&&(Ie.copy(ye.meio),c.localToWorld(Ie),y.lerp(Ie,_t((p.x-1)*.8,0,1))),m.lerp(y,ie?1-Math.exp(-7*J):1);let R=Math.tan(l.fov*Math.PI/360),T=Math.max(Fe*1.16/2/R,ch*1.06/2/(R*ge))/p.x+.4,X=It.x*.05*ie*(v.solto?1:0),Y=.1+_.x+It.y*.025*ie;if(l.position.set(m.x+Math.sin(X)*Math.cos(Y)*T,Math.max(.06,m.y+Math.sin(Y)*T),m.z+Math.cos(X)*Math.cos(Y)*T),l.lookAt(m),l.aspect=ge,l.near=.1,l.setViewOffset(P.width,P.height,V.left-P.left,V.top-P.top,V.width,V.height),u.castShadow&&(f||!Le.equals(c.matrixWorld))&&(u.shadow.needsUpdate=!0,Le.copy(c.matrixWorld),f=!1),Xe.R.clearDepth(),Xe.R.render(a,l),ye){Ie.copy(ye.meio),c.localToWorld(Ie).project(l);let q=(Ie.x+1)/2*V.width+V.left-P.left,ne=(1-Ie.y)/2*V.height+V.top-P.top;n.textContent!==H(ye.id)&&(n.textContent=H(ye.id)),n.style.transform=`translate(${Math.round(_t(q,10,P.width-150))}px,${Math.round(_t(ne,40,P.height-70))}px)`}n.classList.toggle("visivel",!!ye)}}}function cv(){let r=!1,e=!1,t=null,n=null,i=0;return({zona:s,y:o,t:a})=>{(n===null||Math.abs(o-n)>.5)&&(n=o,i=a);let l=a-i;return s?e?r?t===null?l>250&&(t=o):o-t>24?r=!1:t=Math.min(t,o):l>1600&&(r=!0,t=o):(r=e=!0,t=null):(r=e=!1,t=null),r}}function uv(r){let e=r.querySelector("strong"),t=r.querySelector("span"),n=r.querySelector("svg"),i=[e,t,n],s=cv(),o=null,a=!1,l=()=>Ut.set(i,{opacity:0,y:wt.matches?0:12});l();function c(){if(o?.kill(),wt.matches){Ut.set(i,{y:0}),o=Ut.timeline().to(i,{opacity:1,duration:.3,ease:"none"});return}let d=Ut.timeline({repeat:-1,repeatDelay:.35,defaults:{ease:"sine.inOut"}}).to(n,{y:6,duration:1.1},0).to(t,{opacity:.68,duration:1.1},0).to(n,{y:0,duration:1.6},1.1).to(t,{opacity:1,duration:1.6},1.1);o=Ut.timeline({defaults:{opacity:1,y:0,ease:"power2.out"}}).to(e,{duration:1.2},0).to(t,{duration:1},.25).to(n,{duration:1},.4).add(d,1.6)}function u(){o?.kill(),o=Ut.timeline({onComplete:l}).to(i,{opacity:0,duration:wt.matches?.2:.5,ease:"power1.out"})}return wt.addEventListener("change",()=>{a?c():(o?.kill(),l())}),(d,f)=>{let h=s({zona:d,y:scrollY,t:f})||r.matches(":focus-visible");h!==a&&(a=h,r.classList.toggle("vista",h),h?c():u())}}Ut.registerPlugin(gt);var fo=document.documentElement,uh=we("#jornada"),CA=Ot("#pontos button"),Yl=null,ci=null,vm=r=>{Yl?Yl.scrollTo(r,{duration:1.6}):scrollTo({top:r,behavior:"auto"})};function dv(r){co()?vm(uh.offsetTop+fm[r]/ju*(uh.offsetHeight-innerHeight)):Ot(".cap")[r].scrollIntoView()}function RA(){Ot("[data-cap]").forEach(r=>r.addEventListener("click",e=>{e.preventDefault(),dv(+r.dataset.cap)})),Ot('a[href^="#"]:not([data-cap])').forEach(r=>r.addEventListener("click",e=>{let t=we(r.getAttribute("href"));!t||!co()||(e.preventDefault(),vm(t.getBoundingClientRect().top+scrollY-(t.id==="topo"?0:60)),t.tabIndex=-1,t.focus({preventScroll:!0}))}))}function hv(){ci?.scrollTrigger?.kill(),ci?.kill();let r=Ot(".cap"),e=s=>[...s.querySelectorAll(".sobe")];Ut.set(r,{clearProps:"all"}),r.forEach(s=>Ut.set(e(s),{clearProps:"opacity,transform,clipPath"})),ci=Ut.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:uh,start:"top top",end:"bottom bottom",scrub:wt.matches?!0:.35}}),yx(ci,hr()&&innerHeight>520),ci.to({},{duration:.001},ju-.001),r.forEach((s,o)=>{let[a,l]=hm[o],c=e(s),u=c.filter(f=>f.matches("h1, h2")),d=c.filter(f=>!f.matches("h1, h2"));a!==null&&(s.id!=="bichos"&&ci.fromTo(s,{autoAlpha:0},{autoAlpha:1,duration:.05},a),u.length&&ci.fromTo(u,{clipPath:"inset(0% -5% 100% -5%)",y:70},{clipPath:"inset(-12% -5% -25% -5%)",y:0,duration:.34,ease:"power3.out"},a),d.length&&ci.fromTo(d,{opacity:0,y:26},{opacity:1,y:0,duration:.24,stagger:.04,ease:"power3.out"},a+.12)),l!==null&&ci.to(c,{y:(f,h)=>h.id==="nomes-fila"?0:-46,opacity:0,duration:.24,stagger:.02,ease:"power2.in",overwrite:!1},l).to(s,{autoAlpha:0,duration:.05},l+.3)});let t=we(".retratos"),n=Ot(".retratos a");Ut.set([t,n],{clearProps:"opacity,transform"}),ci.set("#bichos",{autoAlpha:1},8.15).fromTo(t,{opacity:0},{opacity:1,duration:.5},8.15);let i=wt.matches?0:1;n.forEach((s,o)=>{let a=8.27+[.24,.3,0,.12][o];ci.fromTo(s,{opacity:0,x:[-50,-30,0,60][o]*i*(hr()&&o<2?-1:1),y:[30,40,56,34][o]*i,scale:1+.06*i},{opacity:1,x:0,y:[0,4,14,20][o]*i,scale:1,duration:.5,ease:"power2.out"},a).to(s,{y:0,duration:ju-a-.5},a+.5)}),gt.refresh()}var fv=-1,pv=null;function PA(r){le.pos=ci?ci.time():0;let e=fm.length-1;for(;e>0&&le.pos<(hm[e][0]??0)-.15;)e--;e!==fv&&(fv=e,CA.forEach((i,s)=>s===e?i.setAttribute("aria-current","true"):i.removeAttribute("aria-current")));let t=uh.getBoundingClientRect().bottom,n=t<innerHeight-30;fo.classList.toggle("fora",n),fo.classList.toggle("retratando",le.bicho>.3),fo.classList.toggle("noite",le.iris>.62&&!n),pv(le.pos>=8.8&&!n,r)}Xe.leve=hr()||(navigator.hardwareConcurrency??8)<=4||(navigator.deviceMemory??8)<=4;function IA(r){let e=0,t={corte:1.5},n=[()=>{t.corte=1.25},()=>r.menos(),()=>{t.corte=1},()=>{t.corte=.8}];return t.medir=i=>{e=i>.024?e+1:Math.max(0,e-.5),e>45&&n.length&&(e=0,n.shift()(),fo.dataset.economia=4-n.length)},t}function LA(){let r=Xe.R=new Bc({canvas:we("#cena"),antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"});r.toneMapping=Sd,r.toneMappingExposure=1.02,r.shadowMap.enabled=!0,r.shadowMap.type=vd,r.autoClear=!1;let e=new qo(r);return Xe.env=e.fromScene(sx(),.008).texture,e.dispose(),r.domElement.addEventListener("webglcontextrestored",()=>{try{if(Date.now()-(+sessionStorage.recarga||0)<6e4)return;sessionStorage.recarga=Date.now()}catch{return}location.reload()}),r}async function DA(){if(!co())return;try{await Promise.race([Promise.all(['700 60px "Instrument Sans Variable"','450 60px "Newsreader Variable"'].map(y=>document.fonts.load(y))),new Promise(y=>setTimeout(y,1500))])}catch{}let r=LA(),e=ev({estado:pn,aoArea:y=>Ji(y)}),t=tv(),n=rv(),i=lv({aoArea:y=>cm(y)}),s=IA(e),o=r.domElement;r.setScissorTest(!0),Vr.trocar=e.trocar;let a=()=>hr()?innerHeight>520?"em p\xE9":"deitado":"computador";pv=uv(we("#continua")),hv();let l=a();addEventListener("resize",()=>{a()!==l&&(l=a(),hv())}),wt.matches||(Yl=new ix({lerp:.1}),Yl.on("scroll",gt.update));let c=0,u=0,d=0,f=performance.now(),h=0,g=0,_=-1,p=!1;e.preparar().then(()=>{p=!0,f=performance.now()});let m=(y=4)=>lx().then(()=>{_=99}).catch(v=>{console.warn(v.message),y>1&&setTimeout(m,5e3,y-1)});r.setAnimationLoop(y=>{let v=Math.min(.05,Math.max(0,(y-f)/1e3));if(f=y,Yl?.raf(y),PA(y),!p)return;++h>90&&s.medir(v);let x=o.clientWidth,E=o.clientHeight,w=Math.min(devicePixelRatio||1,s.corte);(x!==c||E!==u||w!==d)&&(c=x,u=E,d=w,r.setPixelRatio(w),r.setSize(x,E,!1)),g=li(g,y-It.quando<900?1:0,y-It.quando<900?6:1.3,v),It.x=li(It.x,(It.tx??0)*g,3.4,v),It.y=li(It.y,(It.ty??0)*g,3.4,v),Xe.pintou&&(Xe.pintou=!1,r.setViewport(0,0,c,u),r.setScissor(0,0,c,u),r.clear()),e.desenhar(v,c,u),fo.classList.contains("fora")||t(v),i.desenhar(v,c,u);for(let S of n)S.desenhar(v,c,u);h===1&&(fo.classList.add("pronto"),e.entrar()),h===40&&m(),_>0&&h%3===0&&(_=e.construir())})}Vr.irPara=dv;Vr.irSecao=r=>{co()?vm(r.getBoundingClientRect().top+scrollY-76):r.scrollIntoView()};xx();RA();_m();setInterval(_m,5e3);DA().catch(r=>{console.warn("3D indispon\xEDvel neste navegador:",r.message),fo.classList.remove("com3d"),Vr.trocar=null,ci?.scrollTrigger?.kill(),Xe.R?.setAnimationLoop(null)});})();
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
