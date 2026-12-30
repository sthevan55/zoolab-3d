(()=>{var mv=Object.defineProperty;var gv=(r,t,e)=>t in r?mv(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var Yt=(r,t,e)=>gv(r,typeof t!="symbol"?t+"":t,e);var _v=0,Tm=1,xv=2;var N0=1,Md=2,gr=3,jr=0,Pn=1,Kn=2,Jr=0,Lo=1,Em=2,Am=3,Cm=4,el=5,xr=100,vv=101,yv=102,Mv=103,Sv=104,Sd=200,nl=201,bv=202,bd=203,Ju=204,Ku=205,wv=206,Tv=207,Ev=208,Av=209,Cv=210,Rv=211,Pv=212,Iv=213,Lv=214,ju=0,Qu=1,tf=2,Oo=3,ef=4,nf=5,rf=6,sf=7,O0=0,Dv=1,Uv=2,Kr=0,Nv=1,Ov=2,Fv=3,Bv=4,zv=5,kv=6,wd=7;var F0=300,Fo=301,Bo=302,of=303,af=304,oh=306,za=1e3,Ts=1001,lf=1002,ci=1003,Vv=1004;var jl=1005;var xi=1006,mu=1007;var Ni=1008;var Sr=1009,B0=1010,z0=1011,ka=1012,Td=1013,Es=1014,qi=1015,Ar=1016,Ed=1017,Ad=1018,zo=1020,k0=35902,V0=1021,G0=1022,Oi=1023,H0=1024,W0=1025,Do=1026,ko=1027,Cd=1028,Rd=1029,X0=1030,Pd=1031;var Id=1033,Ac=33776,Cc=33777,Rc=33778,Pc=33779,cf=35840,hf=35841,uf=35842,ff=35843,df=36196,pf=37492,mf=37496,gf=37808,_f=37809,xf=37810,vf=37811,yf=37812,Mf=37813,Sf=37814,bf=37815,wf=37816,Tf=37817,Ef=37818,Af=37819,Cf=37820,Rf=37821,Ic=36492,Pf=36494,If=36495,q0=36283,Lf=36284,Df=36285,Uf=36286;var Lc=2300,Nf=2301,gu=2302,Rm=2400,Pm=2401,Im=2402;var Gv=3200,Hv=3201;var Y0=0,Wv=1,Zr="",fn="srgb",Zo="srgb-linear",ah="linear",Ae="srgb";var ho=7680,Z0=7681;var lh=514;var Dc=519,Xv=512,qv=513,Yv=514,$0=515,Zv=516,$v=517,Jv=518,Kv=519,Of=35044;var Lm="300 es",vr=2e3,Uc=2001,Qr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _u=Math.PI/180,Ff=180/Math.PI;function yr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function xn(r,t,e){return Math.max(t,Math.min(e,r))}function jv(r,t){return(r%t+t)%t}function xu(r,t,e){return(1-e)*r+e*t}function Xi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ce(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var st=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],p=n[8],_=i[0],g=i[3],m=i[6],y=i[1],v=i[4],x=i[7],C=i[2],b=i[5],w=i[8];return s[0]=o*_+a*y+l*C,s[3]=o*g+a*v+l*b,s[6]=o*m+a*x+l*w,s[1]=c*_+h*y+f*C,s[4]=c*g+h*v+f*b,s[7]=c*m+h*x+f*w,s[2]=d*_+u*y+p*C,s[5]=d*g+u*v+p*b,s[8]=d*m+u*x+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*s,u=c*s-o*l,p=e*f+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vu.makeScale(t,e)),this}rotate(t){return this.premultiply(vu.makeRotation(-t)),this}translate(t,e){return this.premultiply(vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vu=new oe;function J0(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Nc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Qv(){let r=Nc("canvas");return r.style.display="block",r}var Dm={};function Da(r){r in Dm||(Dm[r]=!0,console.warn(r))}function ty(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function ey(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ny(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var _e={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ae&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ae&&(r.r=Uo(r.r),r.g=Uo(r.g),r.b=Uo(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zr?ah:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Mr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Uo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Um=[.64,.33,.3,.6,.15,.06],Nm=[.2126,.7152,.0722],Om=[.3127,.329],Fm=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bm=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e.define({[Zo]:{primaries:Um,whitePoint:Om,transfer:ah,toXYZ:Fm,fromXYZ:Bm,luminanceCoefficients:Nm,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:Um,whitePoint:Om,transfer:Ae,toXYZ:Fm,fromXYZ:Bm,luminanceCoefficients:Nm,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}});var uo,Bf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{uo===void 0&&(uo=Nc("canvas")),uo.width=t.width,uo.height=t.height;let n=uo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=uo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Mr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mr(e[n]/255)*255):e[n]=Mr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},iy=0,Oc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=yr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(yu(i[o].image)):s.push(yu(i[o]))}else s=yu(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function yu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Bf.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ry=0,jn=class r extends Qr{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ts,i=Ts,s=xi,o=Ni,a=Oi,l=Sr,c=r.DEFAULT_ANISOTROPY,h=Zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=yr(),this.name="",this.source=new Oc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==F0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case lf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case lf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=F0;jn.DEFAULT_ANISOTROPY=1;var ke=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(u+1)/2,C=(m+1)/2,b=(h+d)/4,w=(f+_)/4,A=(p+g)/4;return v>x&&v>C?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=b/n,s=w/n):x>C?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=b/i,s=A/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=w/s,i=A/s),this.set(n,i,s,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zf=class extends Qr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new jn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends zf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fc=class extends jn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kf=class extends jn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ci,this.minFilter=ci,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],d=s[o+0],u=s[o+1],p=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=_;return}if(f!==_||l!==d||c!==u||h!==p){let g=1-a,m=l*d+c*u+h*p+f*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let C=Math.sqrt(v),b=Math.atan2(C,m*y);g=Math.sin(g*b)/C,a=Math.sin(a*b)/C}let x=a*y;if(l=l*g+d*x,c=c*g+u*x,h=h*g+p*x,f=f*g+_*x,g===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=C,c*=C,h*=C,f*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[o],d=s[o+1],u=s[o+2],p=s[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(s/2),d=l(n/2),u=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(s+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(s-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-s*f,this.z=i+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mu.copy(this).projectOnVector(t),this.sub(Mu)}reflect(t){return this.sub(Mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mu=new U,zm=new Yi,br=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(s,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ql.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ql.copy(n.boundingBox)),Ql.applyMatrix4(t.matrixWorld),this.union(Ql)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wa),tc.subVectors(this.max,wa),fo.subVectors(t.a,wa),po.subVectors(t.b,wa),mo.subVectors(t.c,wa),Gr.subVectors(po,fo),Hr.subVectors(mo,po),_s.subVectors(fo,mo);let e=[0,-Gr.z,Gr.y,0,-Hr.z,Hr.y,0,-_s.z,_s.y,Gr.z,0,-Gr.x,Hr.z,0,-Hr.x,_s.z,0,-_s.x,-Gr.y,Gr.x,0,-Hr.y,Hr.x,0,-_s.y,_s.x,0];return!Su(e,fo,po,mo,tc)||(e=[1,0,0,0,1,0,0,0,1],!Su(e,fo,po,mo,tc))?!1:(ec.crossVectors(Gr,Hr),e=[ec.x,ec.y,ec.z],Su(e,fo,po,mo,tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ur),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ur=[new U,new U,new U,new U,new U,new U,new U,new U],Li=new U,Ql=new br,fo=new U,po=new U,mo=new U,Gr=new U,Hr=new U,_s=new U,wa=new U,tc=new U,ec=new U,xs=new U;function Su(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){xs.fromArray(r,s);let a=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sy=new br,Ta=new U,bu=new U,Fi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sy.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ta,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(bu)),this.expandByPoint(Ta.copy(t.center).sub(bu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fr=new U,wu=new U,nc=new U,Wr=new U,Tu=new U,ic=new U,Eu=new U,Bc=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fr.copy(this.origin).addScaledVector(this.direction,e),fr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){wu.copy(t).add(e).multiplyScalar(.5),nc.copy(e).sub(t).normalize(),Wr.copy(this.origin).sub(wu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(nc),a=Wr.dot(this.direction),l=-Wr.dot(nc),c=Wr.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=s*h,f>=0)if(d>=-p)if(d<=p){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(wu).addScaledVector(nc,d),u}intersectSphere(t,e){fr.subVectors(t.center,this.origin);let n=fr.dot(this.direction),i=fr.dot(fr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fr)!==null}intersectTriangle(t,e,n,i,s){Tu.subVectors(e,t),ic.subVectors(n,t),Eu.crossVectors(Tu,ic);let o=this.direction.dot(Eu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wr.subVectors(this.origin,t);let l=a*this.direction.dot(ic.crossVectors(Wr,ic));if(l<0)return null;let c=a*this.direction.dot(Tu.cross(Wr));if(c<0||l+c>o)return null;let h=-a*Wr.dot(Eu);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class r{constructor(t,e,n,i,s,o,a,l,c,h,f,d,u,p,_,g){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,f,d,u,p,_,g)}set(t,e,n,i,s,o,a,l,c,h,f,d,u,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/go.setFromMatrixColumn(t,0).length(),s=1/go.setFromMatrixColumn(t,1).length(),o=1/go.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d+_*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(oy,t,ay)}lookAt(t,e,n){let i=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Xr.crossVectors(n,ai),Xr.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Xr.crossVectors(n,ai)),Xr.normalize(),rc.crossVectors(ai,Xr),i[0]=Xr.x,i[4]=rc.x,i[8]=ai.x,i[1]=Xr.y,i[5]=rc.y,i[9]=ai.y,i[2]=Xr.z,i[6]=rc.z,i[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],v=n[7],x=n[11],C=n[15],b=i[0],w=i[4],A=i[8],S=i[12],M=i[1],P=i[5],N=i[9],O=i[13],z=i[2],q=i[6],V=i[10],$=i[14],H=i[3],at=i[7],L=i[11],ft=i[15];return s[0]=o*b+a*M+l*z+c*H,s[4]=o*w+a*P+l*q+c*at,s[8]=o*A+a*N+l*V+c*L,s[12]=o*S+a*O+l*$+c*ft,s[1]=h*b+f*M+d*z+u*H,s[5]=h*w+f*P+d*q+u*at,s[9]=h*A+f*N+d*V+u*L,s[13]=h*S+f*O+d*$+u*ft,s[2]=p*b+_*M+g*z+m*H,s[6]=p*w+_*P+g*q+m*at,s[10]=p*A+_*N+g*V+m*L,s[14]=p*S+_*O+g*$+m*ft,s[3]=y*b+v*M+x*z+C*H,s[7]=y*w+v*P+x*q+C*at,s[11]=y*A+v*N+x*V+C*L,s[15]=y*S+v*O+x*$+C*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],_=t[7],g=t[11],m=t[15];return p*(+s*l*f-i*c*f-s*a*d+n*c*d+i*a*u-n*l*u)+_*(+e*l*u-e*c*d+s*o*d-i*o*u+i*c*h-s*l*h)+g*(+e*c*f-e*a*u-s*o*f+n*o*u+s*a*h-n*c*h)+m*(-i*a*h-e*l*f+e*a*d+i*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],_=t[13],g=t[14],m=t[15],y=f*g*c-_*d*c+_*l*u-a*g*u-f*l*m+a*d*m,v=p*d*c-h*g*c-p*l*u+o*g*u+h*l*m-o*d*m,x=h*_*c-p*f*c+p*a*u-o*_*u-h*a*m+o*f*m,C=p*f*l-h*_*l-p*a*d+o*_*d+h*a*g-o*f*g,b=e*y+n*v+i*x+s*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=y*w,t[1]=(_*d*s-f*g*s-_*i*u+n*g*u+f*i*m-n*d*m)*w,t[2]=(a*g*s-_*l*s+_*i*c-n*g*c-a*i*m+n*l*m)*w,t[3]=(f*l*s-a*d*s-f*i*c+n*d*c+a*i*u-n*l*u)*w,t[4]=v*w,t[5]=(h*g*s-p*d*s+p*i*u-e*g*u-h*i*m+e*d*m)*w,t[6]=(p*l*s-o*g*s-p*i*c+e*g*c+o*i*m-e*l*m)*w,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*u+e*l*u)*w,t[8]=x*w,t[9]=(p*f*s-h*_*s-p*n*u+e*_*u+h*n*m-e*f*m)*w,t[10]=(o*_*s-p*a*s+p*n*c-e*_*c-o*n*m+e*a*m)*w,t[11]=(h*a*s-o*f*s-h*n*c+e*f*c+o*n*u-e*a*u)*w,t[12]=C*w,t[13]=(h*_*i-p*f*i+p*n*d-e*_*d-h*n*g+e*f*g)*w,t[14]=(p*a*i-o*_*i-p*n*l+e*_*l+o*n*g-e*a*g)*w,t[15]=(o*f*i-h*a*i+h*n*l-e*f*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,d=s*c,u=s*h,p=s*f,_=o*h,g=o*f,m=a*f,y=l*c,v=l*h,x=l*f,C=n.x,b=n.y,w=n.z;return i[0]=(1-(_+m))*C,i[1]=(u+x)*C,i[2]=(p-v)*C,i[3]=0,i[4]=(u-x)*b,i[5]=(1-(d+m))*b,i[6]=(g+y)*b,i[7]=0,i[8]=(p+v)*w,i[9]=(g-y)*w,i[10]=(1-(d+_))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=go.set(i[0],i[1],i[2]).length(),o=go.set(i[4],i[5],i[6]).length(),a=go.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Di.copy(this);let c=1/s,h=1/o,f=1/a;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,e.setFromRotationMatrix(Di),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=vr){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),u,p;if(a===vr)u=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===Uc)u=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=vr){let l=this.elements,c=1/(e-t),h=1/(n-i),f=1/(o-s),d=(e+t)*c,u=(n+i)*h,p,_;if(a===vr)p=(o+s)*f,_=-2*f;else if(a===Uc)p=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},go=new U,Di=new Ie,oy=new U(0,0,0),ay=new U(1,1,1),Xr=new U,rc=new U,ai=new U,km=new Ie,Vm=new Yi,Zi=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(xn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return km.makeRotationFromQuaternion(t),this.setFromRotationMatrix(km,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vm.setFromEuler(this),this.setFromQuaternion(Vm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var Va=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ly=0,Gm=new U,_o=new Yi,dr=new Ie,sc=new U,Ea=new U,cy=new U,hy=new Yi,Hm=new U(1,0,0),Wm=new U(0,1,0),Xm=new U(0,0,1),qm={type:"added"},uy={type:"removed"},xo={type:"childadded",child:null},Au={type:"childremoved",child:null},Je=class r extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new Zi,n=new Yi,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new oe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.multiply(_o),this}rotateOnWorldAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.premultiply(_o),this}rotateX(t){return this.rotateOnAxis(Hm,t)}rotateY(t){return this.rotateOnAxis(Wm,t)}rotateZ(t){return this.rotateOnAxis(Xm,t)}translateOnAxis(t,e){return Gm.copy(t).applyQuaternion(this.quaternion),this.position.add(Gm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hm,t)}translateY(t){return this.translateOnAxis(Wm,t)}translateZ(t){return this.translateOnAxis(Xm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sc.copy(t):sc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt(Ea,sc,this.up):dr.lookAt(sc,Ea,this.up),this.quaternion.setFromRotationMatrix(dr),i&&(dr.extractRotation(i.matrixWorld),_o.setFromRotationMatrix(dr),this.quaternion.premultiply(_o.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qm),xo.child=t,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uy),Au.child=t,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dr.multiply(t.parent.matrixWorld)),t.applyMatrix4(dr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qm),xo.child=t,this.dispatchEvent(xo),xo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,cy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,hy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Je.DEFAULT_UP=new U(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new U,pr=new U,Cu=new U,mr=new U,vo=new U,yo=new U,Ym=new U,Ru=new U,Pu=new U,Iu=new U,Lu=new ke,Du=new ke,Uu=new ke,$r=class r{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ui.subVectors(t,e),i.cross(Ui);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ui.subVectors(i,e),pr.subVectors(n,e),Cu.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(pr),l=Ui.dot(Cu),c=pr.dot(pr),h=pr.dot(Cu),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-u-p,p,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mr)===null?!1:mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mr.x),l.addScaledVector(o,mr.y),l.addScaledVector(a,mr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Lu.setScalar(0),Du.setScalar(0),Uu.setScalar(0),Lu.fromBufferAttribute(t,e),Du.fromBufferAttribute(t,n),Uu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Lu,s.x),o.addScaledVector(Du,s.y),o.addScaledVector(Uu,s.z),o}static isFrontFacing(t,e,n,i){return Ui.subVectors(n,e),pr.subVectors(t,e),Ui.cross(pr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),pr.subVectors(this.a,this.b),Ui.cross(pr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;vo.subVectors(i,n),yo.subVectors(s,n),Ru.subVectors(t,n);let l=vo.dot(Ru),c=yo.dot(Ru);if(l<=0&&c<=0)return e.copy(n);Pu.subVectors(t,i);let h=vo.dot(Pu),f=yo.dot(Pu);if(h>=0&&f<=h)return e.copy(i);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(vo,o);Iu.subVectors(t,s);let u=vo.dot(Iu),p=yo.dot(Iu);if(p>=0&&u<=p)return e.copy(s);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(yo,a);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return Ym.subVectors(s,i),a=(f-h)/(f-h+(u-p)),e.copy(i).addScaledVector(Ym,a);let m=1/(g+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(vo,o).addScaledVector(yo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},K0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},oc={h:0,s:0,l:0};function Nu(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=_e.workingColorSpace){if(t=jv(t,1),e=xn(e,0,1),n=xn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Nu(o,s,t+1/3),this.g=Nu(o,s,t),this.b=Nu(o,s,t-1/3)}return _e.toWorkingColorSpace(this,i),this}setStyle(t,e=fn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=K0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}copyLinearToSRGB(t){return this.r=Uo(t.r),this.g=Uo(t.g),this.b=Uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return _e.fromWorkingColorSpace(Rn.copy(this),t),Math.round(xn(Rn.r*255,0,255))*65536+Math.round(xn(Rn.g*255,0,255))*256+Math.round(xn(Rn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(Rn.copy(this),e);let n=Rn.r,i=Rn.g,s=Rn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=fn){_e.fromWorkingColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,i=Rn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qr),this.setHSL(qr.h+t,qr.s+e,qr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qr),t.getHSL(oc);let n=xu(qr.h,oc.h,e),i=xu(qr.s,oc.s,e),s=xu(qr.l,oc.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Nt;Nt.NAMES=K0;var fy=0,wr=class extends Qr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=yr(),this.name="",this.blending=Lo,this.side=jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=Ku,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Lo&&(n.blending=this.blending),this.side!==jr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ju&&(n.blendSrc=this.blendSrc),this.blendDst!==Ku&&(n.blendDst=this.blendDst),this.blendEquation!==xr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ho&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ho&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ho&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},vi=class extends wr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=O0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var an=new U,ac=new st,Ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Of,this.updateRanges=[],this.gpuType=qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Of&&(t.usage=this.usage),t}};var zc=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var kc=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},dy=0,_i=new Ie,Ou=new Je,Mo=new U,li=new br,Aa=new br,_n=new U,Ge=class r extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(J0(t)?kc:zc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new oe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _i.makeRotationFromQuaternion(t),this.applyMatrix4(_i),this}rotateX(t){return _i.makeRotationX(t),this.applyMatrix4(_i),this}rotateY(t){return _i.makeRotationY(t),this.applyMatrix4(_i),this}rotateZ(t){return _i.makeRotationZ(t),this.applyMatrix4(_i),this}translate(t,e,n){return _i.makeTranslation(t,e,n),this.applyMatrix4(_i),this}scale(t,e,n){return _i.makeScale(t,e,n),this.applyMatrix4(_i),this}lookAt(t){return Ou.lookAt(t),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new br);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];li.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Aa.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(li.min,Aa.min),li.expandByPoint(_n),_n.addVectors(li.max,Aa.max),li.expandByPoint(_n)):(li.expandByPoint(Aa.min),li.expandByPoint(Aa.max))}li.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)_n.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(_n));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_n.fromBufferAttribute(a,c),l&&(Mo.fromBufferAttribute(t,c),_n.add(Mo)),i=Math.max(i,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new U,l[A]=new U;let c=new U,h=new U,f=new U,d=new st,u=new st,p=new st,_=new U,g=new U;function m(A,S,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(s,A),u.fromBufferAttribute(s,S),p.fromBufferAttribute(s,M),h.sub(c),f.sub(c),u.sub(d),p.sub(d);let P=1/(u.x*p.y-p.x*u.y);isFinite(P)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(P),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(P),a[A].add(_),a[S].add(_),a[M].add(_),l[A].add(g),l[S].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,S=y.length;A<S;++A){let M=y[A],P=M.start,N=M.count;for(let O=P,z=P+N;O<z;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let v=new U,x=new U,C=new U,b=new U;function w(A){C.fromBufferAttribute(i,A),b.copy(C);let S=a[A];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),x.crossVectors(b,S);let P=x.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,P)}for(let A=0,S=y.length;A<S;++A){let M=y[A],P=M.start,N=M.count;for(let O=P,z=P+N;O<z;O+=3)w(t.getX(O+0)),w(t.getX(O+1)),w(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new Ve(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zm=new Ie,vs=new Bc,lc=new Fi,$m=new U,cc=new U,hc=new U,uc=new U,Fu=new U,fc=new U,Jm=new U,dc=new U,ne=class extends Je{constructor(t=new Ge,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){fc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(Fu.fromBufferAttribute(f,t),o?fc.addScaledVector(Fu,h):fc.addScaledVector(Fu.sub(e),h))}e.add(fc)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),vs.copy(t.ray).recast(t.near),!(lc.containsPoint(vs.origin)===!1&&(vs.intersectSphere(lc,$m)===null||vs.origin.distanceToSquared($m)>(t.far-t.near)**2))&&(Zm.copy(s).invert(),vs.copy(t.ray).applyMatrix4(Zm),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,C=v;x<C;x+=3){let b=a.getX(x),w=a.getX(x+1),A=a.getX(x+2);i=pc(this,m,t,n,c,h,f,b,w,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let y=a.getX(g),v=a.getX(g+1),x=a.getX(g+2);i=pc(this,o,t,n,c,h,f,y,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=y,C=v;x<C;x+=3){let b=x,w=x+1,A=x+2;i=pc(this,m,t,n,c,h,f,b,w,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let y=g,v=g+1,x=g+2;i=pc(this,o,t,n,c,h,f,y,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function py(r,t,e,n,i,s,o,a){let l;if(t.side===Pn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===jr,a),l===null)return null;dc.copy(a),dc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(dc);return c<e.near||c>e.far?null:{distance:c,point:dc.clone(),object:r}}function pc(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,cc),r.getVertexPosition(l,hc),r.getVertexPosition(c,uc);let h=py(r,t,e,n,cc,hc,uc,Jm);if(h){let f=new U;$r.getBarycoord(Jm,cc,hc,uc,f),i&&(h.uv=$r.getInterpolatedAttribute(i,a,l,c,f,new st)),s&&(h.uv1=$r.getInterpolatedAttribute(s,a,l,c,f,new st)),o&&(h.normal=$r.getInterpolatedAttribute(o,a,l,c,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};$r.getNormal(cc,hc,uc,d.normal),h.face=d,h.barycoord=f}return h}var $i=class r extends Ge{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(f,2));function p(_,g,m,y,v,x,C,b,w,A,S){let M=x/w,P=C/A,N=x/2,O=C/2,z=b/2,q=w+1,V=A+1,$=0,H=0,at=new U;for(let L=0;L<V;L++){let ft=L*P-O;for(let Ut=0;Ut<q;Ut++){let Kt=Ut*M-N;at[_]=Kt*y,at[g]=ft*v,at[m]=z,c.push(at.x,at.y,at.z),at[_]=0,at[g]=0,at[m]=b>0?1:-1,h.push(at.x,at.y,at.z),f.push(Ut/w),f.push(1-L/A),$+=1}}for(let L=0;L<A;L++)for(let ft=0;ft<w;ft++){let Ut=d+ft+q*L,Kt=d+ft+q*(L+1),K=d+(ft+1)+q*(L+1),ot=d+(ft+1)+q*L;l.push(Ut,Kt,ot),l.push(Kt,K,ot),H+=6}a.addGroup(u,H,S),u+=H,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vo(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function kn(r){let t={};for(let e=0;e<r.length;e++){let n=Vo(r[e]);for(let i in n)t[i]=n[i]}return t}function my(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function j0(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var gy={clone:Vo,merge:kn},_y=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends wr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_y,this.fragmentShader=xy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vo(t.uniforms),this.uniformsGroups=my(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vc=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=vr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yr=new U,Km=new st,jm=new st,en=class extends Vc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ff*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_u*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ff*2*Math.atan(Math.tan(_u*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yr.x,Yr.y).multiplyScalar(-t/Yr.z),Yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yr.x,Yr.y).multiplyScalar(-t/Yr.z)}getViewSize(t,e){return this.getViewBounds(t,Km,jm),e.subVectors(jm,Km)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_u*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},So=-90,bo=1,Vf=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(So,bo,t,e);i.layers=this.layers,this.add(i);let s=new en(So,bo,t,e);s.layers=this.layers,this.add(s);let o=new en(So,bo,t,e);o.layers=this.layers,this.add(o);let a=new en(So,bo,t,e);a.layers=this.layers,this.add(a);let l=new en(So,bo,t,e);l.layers=this.layers,this.add(l);let c=new en(So,bo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===vr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Gc=class extends jn{constructor(t,e,n,i,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Fo,super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gf=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Gc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $i(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:Vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Jr});s.uniforms.tEquirect.value=e;let o=new ne(i,s),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=xi),new Vf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Bu=new U,vy=new U,yy=new oe,_r=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Bu.subVectors(n,e).cross(vy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Bu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||yy.getNormalMatrix(t),i=this.coplanarPoint(Bu).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Fi,mc=new U,Ga=class{constructor(t=new _r,e=new _r,n=new _r,i=new _r,s=new _r,o=new _r){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vr){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],f=i[6],d=i[7],u=i[8],p=i[9],_=i[10],g=i[11],m=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,g-u,x-m).normalize(),n[1].setComponents(l+s,d+c,g+u,x+m).normalize(),n[2].setComponents(l+o,d+h,g+p,x+y).normalize(),n[3].setComponents(l-o,d-h,g-p,x-y).normalize(),n[4].setComponents(l-a,d-f,g-_,x-v).normalize(),e===vr)n[5].setComponents(l+a,d+f,g+_,x+v).normalize();else if(e===Uc)n[5].setComponents(a,f,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(mc.x=i.normal.x>0?t.max.x:t.min.x,mc.y=i.normal.y>0?t.max.y:t.min.y,mc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Q0(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function My(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=r.SHORT;else if(c instanceof Uint32Array)u=r.UNSIGNED_INT;else if(c instanceof Int32Array)u=r.INT;else if(c instanceof Int8Array)u=r.BYTE;else if(c instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(r.bindBuffer(c,a),f.length===0)r.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],_=f[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let _=f[u];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var ln=class r extends Ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*d-o;for(let v=0;v<c;v++){let x=v*f-s;p.push(x,-y,0),_.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let v=y+c*m,x=y+c*(m+1),C=y+1+c*(m+1),b=y+1+c*m;u.push(v,x,b),u.push(x,C,b)}this.setIndex(u),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Sy=`#ifdef USE_ALPHAHASH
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
#endif`,By=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ky=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$y=`#ifdef USE_DISPLACEMENTMAP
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
}`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_ENVMAP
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
}`,h1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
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
#endif`,G1=`#ifndef FLAT_SHADED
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
#endif`,Z1=`#ifdef USE_IRIDESCENCEMAP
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
#endif`,tM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eM=`float roughnessFactor = roughness;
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
#endif`,hM=`#ifdef USE_SKINNING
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
}`,SM=`uniform sampler2D t2D;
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
}`,BM=`#define LAMBERT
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
}`,GM=`#define NORMAL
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
}`,ZM=`#define TOON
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
}`,tS=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Sy,alphahash_pars_fragment:by,alphamap_fragment:wy,alphamap_pars_fragment:Ty,alphatest_fragment:Ey,alphatest_pars_fragment:Ay,aomap_fragment:Cy,aomap_pars_fragment:Ry,batching_pars_vertex:Py,batching_vertex:Iy,begin_vertex:Ly,beginnormal_vertex:Dy,bsdfs:Uy,iridescence_fragment:Ny,bumpmap_pars_fragment:Oy,clipping_planes_fragment:Fy,clipping_planes_pars_fragment:By,clipping_planes_pars_vertex:zy,clipping_planes_vertex:ky,color_fragment:Vy,color_pars_fragment:Gy,color_pars_vertex:Hy,color_vertex:Wy,common:Xy,cube_uv_reflection_fragment:qy,defaultnormal_vertex:Yy,displacementmap_pars_vertex:Zy,displacementmap_vertex:$y,emissivemap_fragment:Jy,emissivemap_pars_fragment:Ky,colorspace_fragment:jy,colorspace_pars_fragment:Qy,envmap_fragment:t1,envmap_common_pars_fragment:e1,envmap_pars_fragment:n1,envmap_pars_vertex:i1,envmap_physical_pars_fragment:p1,envmap_vertex:r1,fog_vertex:s1,fog_pars_vertex:o1,fog_fragment:a1,fog_pars_fragment:l1,gradientmap_pars_fragment:c1,lightmap_pars_fragment:h1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:f1,lights_pars_begin:d1,lights_toon_fragment:m1,lights_toon_pars_fragment:g1,lights_phong_fragment:_1,lights_phong_pars_fragment:x1,lights_physical_fragment:v1,lights_physical_pars_fragment:y1,lights_fragment_begin:M1,lights_fragment_maps:S1,lights_fragment_end:b1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:E1,logdepthbuf_vertex:A1,map_fragment:C1,map_pars_fragment:R1,map_particle_fragment:P1,map_particle_pars_fragment:I1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:D1,morphinstance_vertex:U1,morphcolor_vertex:N1,morphnormal_vertex:O1,morphtarget_pars_vertex:F1,morphtarget_vertex:B1,normal_fragment_begin:z1,normal_fragment_maps:k1,normal_pars_fragment:V1,normal_pars_vertex:G1,normal_vertex:H1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:X1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:Y1,iridescence_pars_fragment:Z1,opaque_fragment:$1,packing:J1,premultiplied_alpha_fragment:K1,project_vertex:j1,dithering_fragment:Q1,dithering_pars_fragment:tM,roughnessmap_fragment:eM,roughnessmap_pars_fragment:nM,shadowmap_pars_fragment:iM,shadowmap_pars_vertex:rM,shadowmap_vertex:sM,shadowmask_pars_fragment:oM,skinbase_vertex:aM,skinning_pars_vertex:lM,skinning_vertex:cM,skinnormal_vertex:hM,specularmap_fragment:uM,specularmap_pars_fragment:fM,tonemapping_fragment:dM,tonemapping_pars_fragment:pM,transmission_fragment:mM,transmission_pars_fragment:gM,uv_pars_fragment:_M,uv_pars_vertex:xM,uv_vertex:vM,worldpos_vertex:yM,background_vert:MM,background_frag:SM,backgroundCube_vert:bM,backgroundCube_frag:wM,cube_vert:TM,cube_frag:EM,depth_vert:AM,depth_frag:CM,distanceRGBA_vert:RM,distanceRGBA_frag:PM,equirect_vert:IM,equirect_frag:LM,linedashed_vert:DM,linedashed_frag:UM,meshbasic_vert:NM,meshbasic_frag:OM,meshlambert_vert:FM,meshlambert_frag:BM,meshmatcap_vert:zM,meshmatcap_frag:kM,meshnormal_vert:VM,meshnormal_frag:GM,meshphong_vert:HM,meshphong_frag:WM,meshphysical_vert:XM,meshphysical_frag:qM,meshtoon_vert:YM,meshtoon_frag:ZM,points_vert:$M,points_frag:JM,shadow_vert:KM,shadow_frag:jM,sprite_vert:QM,sprite_frag:tS},Ct={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Wi={basic:{uniforms:kn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:kn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:kn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:kn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:kn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:kn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:kn([Ct.points,Ct.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:kn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:kn([Ct.common,Ct.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:kn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:kn([Ct.sprite,Ct.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:kn([Ct.common,Ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:kn([Ct.lights,Ct.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Wi.physical={uniforms:kn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var gc={r:0,b:0,g:0},Ms=new Zi,eS=new Ie;function nS(r,t,e,n,i,s,o){let a=new Nt(0),l=s===!0?0:1,c,h,f=null,d=0,u=null;function p(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1,x=p(y);x===null?m(a,l):x&&x.isColor&&(m(x,1),v=!0);let C=r.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(y,v){let x=p(v);x&&(x.isCubeTexture||x.mapping===oh)?(h===void 0&&(h=new ne(new $i(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Vo(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ms.copy(v.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(eS.makeRotationFromEuler(Ms)),h.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ae,(f!==x||d!==x.version||u!==r.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,u=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ne(new ln(2,2),new vn({name:"BackgroundMaterial",uniforms:Vo(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:jr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,u=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(gc,j0(r)),n.buffers.color.setClear(gc.r,gc.g,gc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:g}}function iS(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(M,P,N,O,z){let q=!1,V=f(O,N,P);s!==V&&(s=V,c(s.object)),q=u(M,O,N,z),q&&p(M,O,N,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(M,P,N,O),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function f(M,P,N){let O=N.wireframe===!0,z=n[M.id];z===void 0&&(z={},n[M.id]=z);let q=z[P.id];q===void 0&&(q={},z[P.id]=q);let V=q[O];return V===void 0&&(V=d(l()),q[O]=V),V}function d(M){let P=[],N=[],O=[];for(let z=0;z<e;z++)P[z]=0,N[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:O,object:M,attributes:{},index:null}}function u(M,P,N,O){let z=s.attributes,q=P.attributes,V=0,$=N.getAttributes();for(let H in $)if($[H].location>=0){let L=z[H],ft=q[H];if(ft===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),L===void 0||L.attribute!==ft||ft&&L.data!==ft.data)return!0;V++}return s.attributesNum!==V||s.index!==O}function p(M,P,N,O){let z={},q=P.attributes,V=0,$=N.getAttributes();for(let H in $)if($[H].location>=0){let L=q[H];L===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(L=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(L=M.instanceColor));let ft={};ft.attribute=L,L&&L.data&&(ft.data=L.data),z[H]=ft,V++}s.attributes=z,s.attributesNum=V,s.index=O}function _(){let M=s.newAttributes;for(let P=0,N=M.length;P<N;P++)M[P]=0}function g(M){m(M,0)}function m(M,P){let N=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;N[M]=1,O[M]===0&&(r.enableVertexAttribArray(M),O[M]=1),z[M]!==P&&(r.vertexAttribDivisor(M,P),z[M]=P)}function y(){let M=s.newAttributes,P=s.enabledAttributes;for(let N=0,O=P.length;N<O;N++)P[N]!==M[N]&&(r.disableVertexAttribArray(N),P[N]=0)}function v(M,P,N,O,z,q,V){V===!0?r.vertexAttribIPointer(M,P,N,z,q):r.vertexAttribPointer(M,P,N,O,z,q)}function x(M,P,N,O){_();let z=O.attributes,q=N.getAttributes(),V=P.defaultAttributeValues;for(let $ in q){let H=q[$];if(H.location>=0){let at=z[$];if(at===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){let L=at.normalized,ft=at.itemSize,Ut=t.get(at);if(Ut===void 0)continue;let Kt=Ut.buffer,K=Ut.type,ot=Ut.bytesPerElement,bt=K===r.INT||K===r.UNSIGNED_INT||at.gpuType===Td;if(at.isInterleavedBufferAttribute){let ct=at.data,It=ct.stride,Lt=at.offset;if(ct.isInstancedInterleavedBuffer){for(let Bt=0;Bt<H.locationSize;Bt++)m(H.location+Bt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Bt=0;Bt<H.locationSize;Bt++)g(H.location+Bt);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let Bt=0;Bt<H.locationSize;Bt++)v(H.location+Bt,ft/H.locationSize,K,L,It*ot,(Lt+ft/H.locationSize*Bt)*ot,bt)}else{if(at.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)m(H.location+ct,at.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ct=0;ct<H.locationSize;ct++)g(H.location+ct);r.bindBuffer(r.ARRAY_BUFFER,Kt);for(let ct=0;ct<H.locationSize;ct++)v(H.location+ct,ft/H.locationSize,K,L,ft*ot,ft/H.locationSize*ct*ot,bt)}}else if(V!==void 0){let L=V[$];if(L!==void 0)switch(L.length){case 2:r.vertexAttrib2fv(H.location,L);break;case 3:r.vertexAttrib3fv(H.location,L);break;case 4:r.vertexAttrib4fv(H.location,L);break;default:r.vertexAttrib1fv(H.location,L)}}}}y()}function C(){A();for(let M in n){let P=n[M];for(let N in P){let O=P[N];for(let z in O)h(O[z].object),delete O[z];delete P[N]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let N in P){let O=P[N];for(let z in O)h(O[z].object),delete O[z];delete P[N]}delete n[M.id]}function w(M){for(let P in n){let N=n[P];if(N[M.id]===void 0)continue;let O=N[M.id];for(let z in O)h(O[z].object),delete O[z];delete N[M.id]}}function A(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function rS(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(r.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)o(c[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_]*d[_];e.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sS(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Oi&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Sr&&n.convert(w)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==qi&&!A)}function l(w){if(w==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:C,maxSamples:b}}function oS(r){let t=this,e=null,n=0,i=!1,s=!1,o=new _r,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=r.get(f);if(!i||p===null||p.length===0||s&&!g)s?h(null):c();else{let y=s?0:n,v=y*4,x=m.clippingState||null;l.value=x,x=h(p,d,v,u);for(let C=0;C!==v;++C)x[C]=e[C];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=u+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,x=u;v!==_;++v,x+=4)o.copy(f[v]).applyMatrix4(y,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function aS(r){let t=new WeakMap;function e(o,a){return a===of?o.mapping=Fo:a===af&&(o.mapping=Bo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===of||a===af)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gf(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Go=class extends Vc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Po=4,Qm=[.125,.215,.35,.446,.526,.582],ws=20,zu=new Go,t0=new Nt,ku=null,Vu=0,Gu=0,Hu=!1,bs=(1+Math.sqrt(5))/2,wo=1/bs,e0=[new U(-bs,wo,0),new U(bs,wo,0),new U(-wo,0,bs),new U(wo,0,bs),new U(0,bs,-wo),new U(0,bs,wo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ku=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ku,Vu,Gu),this._renderer.xr.enabled=Hu,t.scissorTest=!1,_c(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fo||t.mapping===Bo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ku=this._renderer.getRenderTarget(),Vu=this._renderer.getActiveCubeFace(),Gu=this._renderer.getActiveMipmapLevel(),Hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Ar,format:Oi,colorSpace:Zo,depthBuffer:!1},i=n0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=n0(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lS(s)),this._blurMaterial=cS(s,t,e)}return i}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,zu)}_sceneToCubeUV(t,e,n,i){let a=new en(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(t0),h.toneMapping=Kr,h.autoClear=!1;let u=new vi({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),p=new ne(new $i,u),_=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,_=!0):(u.color.copy(t0),_=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;_c(i,y*v,m>2?v:0,v,v),h.setRenderTarget(i),_&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Fo||t.mapping===Bo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=i0());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;_c(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,zu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=e0[(i-s-1)%e0.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ne(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*ws-1),_=s/p,g=isFinite(s)?1+Math.floor(h*_):ws;g>ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let m=[],y=0;for(let w=0;w<ws;++w){let A=w/_,S=Math.exp(-A*A/2);m.push(S),w===0?y+=S:w<g&&(y+=2*S)}for(let w=0;w<m.length;w++)m[w]=m[w]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-n;let x=this._sizeLods[i],C=3*x*(i>v-Po?i-v+Po:0),b=4*(this._cubeSize-x);_c(e,C,b,3*x,2*x),l.setRenderTarget(e),l.render(f,zu)}};function lS(r){let t=[],e=[],n=[],i=r,s=r-Po+1+Qm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Po?l=Qm[o-r+Po-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,_=3,g=2,m=1,y=new Float32Array(_*p*u),v=new Float32Array(g*p*u),x=new Float32Array(m*p*u);for(let b=0;b<u;b++){let w=b%3*2/3-1,A=b>2?0:-1,S=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(S,_*p*b),v.set(d,g*p*b);let M=[b,b,b,b,b,b];x.set(M,m*p*b)}let C=new Ge;C.setAttribute("position",new Ve(y,_)),C.setAttribute("uv",new Ve(v,g)),C.setAttribute("faceIndex",new Ve(x,m)),t.push(C),i>Po&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function n0(r,t,e){let n=new Qn(r,t,e);return n.texture.mapping=oh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _c(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function cS(r,t,e){let n=new Float32Array(ws),i=new U(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:Jr,depthTest:!1,depthWrite:!1})}function i0(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:Jr,depthTest:!1,depthWrite:!1})}function r0(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jr,depthTest:!1,depthWrite:!1})}function Ld(){return`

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
	`}function hS(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===of||l===af,h=l===Fo||l===Bo;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Ho(r)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Ho(r)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function uS(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Da("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function fS(r,t,e,n){let i={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let _=d.morphAttributes[p];for(let g=0,m=_.length;g<m;g++)t.remove(_[g])}d.removeEventListener("dispose",o),delete i[d.id];let u=s.get(d);u&&(t.remove(u),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)t.update(d[p],r.ARRAY_BUFFER);let u=f.morphAttributes;for(let p in u){let _=u[p];for(let g=0,m=_.length;g<m;g++)t.update(_[g],r.ARRAY_BUFFER)}}function c(f){let d=[],u=f.index,p=f.attributes.position,_=0;if(u!==null){let y=u.array;_=u.version;for(let v=0,x=y.length;v<x;v+=3){let C=y[v+0],b=y[v+1],w=y[v+2];d.push(C,b,b,w,w,C)}}else if(p!==void 0){let y=p.array;_=p.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let C=v+0,b=v+1,w=v+2;d.push(C,b,b,w,w,C)}}else return;let g=new(J0(d)?kc:zc)(d,1);g.version=_;let m=s.get(f);m&&t.remove(m),s.set(f,g)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function dS(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){r.drawElements(n,u,s,d*o),e.update(u,n,1)}function c(d,u,p){p!==0&&(r.drawElementsInstanced(n,u,s,d*o,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,n,1)}function f(d,u,p,_){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,u[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,s,d,0,_,0,p);let m=0;for(let y=0;y<p;y++)m+=u[y]*_[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function pS(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function mS(r,t,e){let n=new WeakMap,i=new ke;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*C*4*f),w=new Fc(b,x,C,f);w.type=qi,w.needsUpdate=!0;let A=v*4;for(let M=0;M<f;M++){let P=g[M],N=m[M],O=y[M],z=x*C*4*M;for(let q=0;q<P.count;q++){let V=q*A;u===!0&&(i.fromBufferAttribute(P,q),b[z+V+0]=i.x,b[z+V+1]=i.y,b[z+V+2]=i.z,b[z+V+3]=0),p===!0&&(i.fromBufferAttribute(N,q),b[z+V+4]=i.x,b[z+V+5]=i.y,b[z+V+6]=i.z,b[z+V+7]=0),_===!0&&(i.fromBufferAttribute(O,q),b[z+V+8]=i.x,b[z+V+9]=i.y,b[z+V+10]=i.z,b[z+V+11]=O.itemSize===4?i.w:1)}}d={count:f,texture:w,size:new st(x,C)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function gS(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Wo=class extends jn{constructor(t,e,n,i,s,o,a,l,c,h=Do){if(h!==Do&&h!==ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Do&&(n=Es),n===void 0&&h===ko&&(n=zo),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ci,this.minFilter=l!==void 0?l:ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tg=new jn,s0=new Wo(1,1),eg=new Fc,ng=new kf,ig=new Gc,o0=[],a0=[],l0=new Float32Array(16),c0=new Float32Array(9),h0=new Float32Array(4);function $o(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=o0[i];if(s===void 0&&(s=new Float32Array(i),o0[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function dn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function pn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function ch(r,t){let e=a0[t];e===void 0&&(e=new Int32Array(t),a0[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function _S(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function xS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2fv(this.addr,t),pn(e,t)}}function vS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;r.uniform3fv(this.addr,t),pn(e,t)}}function yS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4fv(this.addr,t),pn(e,t)}}function MS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;h0.set(n),r.uniformMatrix2fv(this.addr,!1,h0),pn(e,n)}}function SS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;c0.set(n),r.uniformMatrix3fv(this.addr,!1,c0),pn(e,n)}}function bS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;l0.set(n),r.uniformMatrix4fv(this.addr,!1,l0),pn(e,n)}}function wS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function TS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2iv(this.addr,t),pn(e,t)}}function ES(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;r.uniform3iv(this.addr,t),pn(e,t)}}function AS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4iv(this.addr,t),pn(e,t)}}function CS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function RS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2uiv(this.addr,t),pn(e,t)}}function PS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;r.uniform3uiv(this.addr,t),pn(e,t)}}function IS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4uiv(this.addr,t),pn(e,t)}}function LS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(s0.compareFunction=$0,s=s0):s=tg,e.setTexture2D(t||s,i)}function DS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ng,i)}function US(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ig,i)}function NS(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||eg,i)}function OS(r){switch(r){case 5126:return _S;case 35664:return xS;case 35665:return vS;case 35666:return yS;case 35674:return MS;case 35675:return SS;case 35676:return bS;case 5124:case 35670:return wS;case 35667:case 35671:return TS;case 35668:case 35672:return ES;case 35669:case 35673:return AS;case 5125:return CS;case 36294:return RS;case 36295:return PS;case 36296:return IS;case 35678:case 36198:case 36298:case 36306:case 35682:return LS;case 35679:case 36299:case 36307:return DS;case 35680:case 36300:case 36308:case 36293:return US;case 36289:case 36303:case 36311:case 36292:return NS}}function FS(r,t){r.uniform1fv(this.addr,t)}function BS(r,t){let e=$o(t,this.size,2);r.uniform2fv(this.addr,e)}function zS(r,t){let e=$o(t,this.size,3);r.uniform3fv(this.addr,e)}function kS(r,t){let e=$o(t,this.size,4);r.uniform4fv(this.addr,e)}function VS(r,t){let e=$o(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function GS(r,t){let e=$o(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function HS(r,t){let e=$o(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function WS(r,t){r.uniform1iv(this.addr,t)}function XS(r,t){r.uniform2iv(this.addr,t)}function qS(r,t){r.uniform3iv(this.addr,t)}function YS(r,t){r.uniform4iv(this.addr,t)}function ZS(r,t){r.uniform1uiv(this.addr,t)}function $S(r,t){r.uniform2uiv(this.addr,t)}function JS(r,t){r.uniform3uiv(this.addr,t)}function KS(r,t){r.uniform4uiv(this.addr,t)}function jS(r,t,e){let n=this.cache,i=t.length,s=ch(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||tg,s[o])}function QS(r,t,e){let n=this.cache,i=t.length,s=ch(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ng,s[o])}function tb(r,t,e){let n=this.cache,i=t.length,s=ch(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||ig,s[o])}function eb(r,t,e){let n=this.cache,i=t.length,s=ch(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||eg,s[o])}function nb(r){switch(r){case 5126:return FS;case 35664:return BS;case 35665:return zS;case 35666:return kS;case 35674:return VS;case 35675:return GS;case 35676:return HS;case 5124:case 35670:return WS;case 35667:case 35671:return XS;case 35668:case 35672:return qS;case 35669:case 35673:return YS;case 5125:return ZS;case 36294:return $S;case 36295:return JS;case 36296:return KS;case 35678:case 36198:case 36298:case 36306:case 35682:return jS;case 35679:case 36299:case 36307:return QS;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return eb}}var Hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=OS(e.type)}},Wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nb(e.type)}},Xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Wu=/(\w+)(\])?(\[|\.)?/g;function u0(r,t){r.seq.push(t),r.map[t.id]=t}function ib(r,t,e){let n=r.name,i=n.length;for(Wu.lastIndex=0;;){let s=Wu.exec(n),o=Wu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){u0(e,c===void 0?new Hf(a,r,t):new Wf(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Xf(a),u0(e,f)),e=f}}}var No=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);ib(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function f0(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var rb=37297,sb=0;function ob(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var d0=new oe;function ab(r){_e._getMatrix(d0,_e.workingColorSpace,r);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(r)){case ah:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function p0(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+ob(r.getShaderSource(t),o)}else return i}function lb(r,t){let e=ab(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function cb(r,t){let e;switch(t){case Nv:e="Linear";break;case Ov:e="Reinhard";break;case Fv:e="Cineon";break;case Bv:e="ACESFilmic";break;case kv:e="AgX";break;case wd:e="Neutral";break;case zv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xc=new U;function hb(){_e.getLuminanceCoefficients(xc);let r=xc.x.toFixed(4),t=xc.y.toFixed(4),e=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function fb(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function db(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ua(r){return r!==""}function m0(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function g0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(r){return r.replace(pb,gb)}var mb=new Map;function gb(r,t){let e=ae[t];if(e===void 0){let n=mb.get(t);if(n!==void 0)e=ae[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qf(e)}var _b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(r){return r.replace(_b,xb)}function xb(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function x0(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function vb(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===N0?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===gr&&(t="SHADOWMAP_TYPE_VSM"),t}function yb(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Fo:case Bo:t="ENVMAP_TYPE_CUBE";break;case oh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mb(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===Bo&&(t="ENVMAP_MODE_REFRACTION"),t}function Sb(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case O0:t="ENVMAP_BLENDING_MULTIPLY";break;case Dv:t="ENVMAP_BLENDING_MIX";break;case Uv:t="ENVMAP_BLENDING_ADD";break}return t}function bb(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wb(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=vb(e),c=yb(e),h=Mb(e),f=Sb(e),d=bb(e),u=ub(e),p=fb(s),_=i.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ua).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ua).join(`
`),m.length>0&&(m+=`
`)):(g=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),m=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kr?"#define TONE_MAPPING":"",e.toneMapping!==Kr?ae.tonemapping_pars_fragment:"",e.toneMapping!==Kr?cb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,lb("linearToOutputTexel",e.outputColorSpace),hb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),o=qf(o),o=m0(o,e),o=g0(o,e),a=qf(a),a=m0(a,e),a=g0(a,e),o=_0(o),a=_0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Lm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+g+o,x=y+m+a,C=f0(i,i.VERTEX_SHADER,v),b=f0(i,i.FRAGMENT_SHADER,x);i.attachShader(_,C),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(P){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(C).trim(),z=i.getShaderInfoLog(b).trim(),q=!0,V=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,C,b);else{let $=p0(i,C,"vertex"),H=p0(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+$+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||z==="")&&(V=!1);V&&(P.diagnostics={runnable:q,programLog:N,vertexShader:{log:O,prefix:g},fragmentShader:{log:z,prefix:m}})}i.deleteShader(C),i.deleteShader(b),A=new No(i,_),S=db(i,_)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,rb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sb++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=b,this}var Tb=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zf(t),e.set(t,n)),n}},Zf=class{constructor(t){this.id=Tb++,this.code=t,this.usedTimes=0}};function Eb(r,t,e,n,i,s,o){let a=new Va,l=new Yf,c=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,P,N,O){let z=N.fog,q=O.geometry,V=S.isMeshStandardMaterial?N.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),H=$&&$.mapping===oh?$.image.height:null,at=p[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let L=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ft=L!==void 0?L.length:0,Ut=0;q.morphAttributes.position!==void 0&&(Ut=1),q.morphAttributes.normal!==void 0&&(Ut=2),q.morphAttributes.color!==void 0&&(Ut=3);let Kt,K,ot,bt;if(at){let Pt=Wi[at];Kt=Pt.vertexShader,K=Pt.fragmentShader}else Kt=S.vertexShader,K=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),bt=l.getFragmentShaderID(S);let ct=r.getRenderTarget(),It=r.state.buffers.depth.getReversed(),Lt=O.isInstancedMesh===!0,Bt=O.isBatchedMesh===!0,Ht=!!S.map,rt=!!S.matcap,it=!!$,I=!!S.aoMap,Rt=!!S.lightMap,lt=!!S.bumpMap,B=!!S.normalMap,dt=!!S.displacementMap,Vt=!!S.emissiveMap,Tt=!!S.metalnessMap,R=!!S.roughnessMap,T=S.anisotropy>0,W=S.clearcoat>0,Q=S.dispersion>0,nt=S.iridescence>0,j=S.sheen>0,Mt=S.transmission>0,gt=T&&!!S.anisotropyMap,F=W&&!!S.clearcoatMap,ht=W&&!!S.clearcoatNormalMap,Z=W&&!!S.clearcoatRoughnessMap,tt=nt&&!!S.iridescenceMap,_t=nt&&!!S.iridescenceThicknessMap,Et=j&&!!S.sheenColorMap,ut=j&&!!S.sheenRoughnessMap,zt=!!S.specularMap,Xt=!!S.specularColorMap,Qt=!!S.specularIntensityMap,D=Mt&&!!S.transmissionMap,vt=Mt&&!!S.thicknessMap,J=!!S.gradientMap,et=!!S.alphaMap,St=S.alphaTest>0,yt=!!S.alphaHash,Zt=!!S.extensions,ve=Kr;S.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ve=r.toneMapping);let $e={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:K,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:bt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Bt,batchingColor:Bt&&O._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&O.instanceColor!==null,instancingMorph:Lt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?r.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Zo,alphaToCoverage:!!S.alphaToCoverage,map:Ht,matcap:rt,envMap:it,envMapMode:it&&$.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:Rt,bumpMap:lt,normalMap:B,displacementMap:d&&dt,emissiveMap:Vt,normalMapObjectSpace:B&&S.normalMapType===Wv,normalMapTangentSpace:B&&S.normalMapType===Y0,metalnessMap:Tt,roughnessMap:R,anisotropy:T,anisotropyMap:gt,clearcoat:W,clearcoatMap:F,clearcoatNormalMap:ht,clearcoatRoughnessMap:Z,dispersion:Q,iridescence:nt,iridescenceMap:tt,iridescenceThicknessMap:_t,sheen:j,sheenColorMap:Et,sheenRoughnessMap:ut,specularMap:zt,specularColorMap:Xt,specularIntensityMap:Qt,transmission:Mt,transmissionMap:D,thicknessMap:vt,gradientMap:J,opaque:S.transparent===!1&&S.blending===Lo&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:yt,combine:S.combine,mapUv:Ht&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:Rt&&_(S.lightMap.channel),bumpMapUv:lt&&_(S.bumpMap.channel),normalMapUv:B&&_(S.normalMap.channel),displacementMapUv:dt&&_(S.displacementMap.channel),emissiveMapUv:Vt&&_(S.emissiveMap.channel),metalnessMapUv:Tt&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:gt&&_(S.anisotropyMap.channel),clearcoatMapUv:F&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ut&&_(S.sheenRoughnessMap.channel),specularMapUv:zt&&_(S.specularMap.channel),specularColorMapUv:Xt&&_(S.specularColorMap.channel),specularIntensityMapUv:Qt&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:vt&&_(S.thicknessMap.channel),alphaMapUv:et&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(B||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(Ht||et),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:It,skinning:O.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:ve,decodeVideoTexture:Ht&&S.map.isVideoTexture===!0&&_e.getTransfer(S.map.colorSpace)===Ae,decodeVideoTextureEmissive:Vt&&S.emissiveMap.isVideoTexture===!0&&_e.getTransfer(S.emissiveMap.colorSpace)===Ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Kn,flipSided:S.side===Pn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&S.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function m(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=p[S.type],P;if(M){let N=Wi[M];P=gy.clone(N.uniforms)}else P=S.uniforms;return P}function C(S,M){let P;for(let N=0,O=h.length;N<O;N++){let z=h[N];if(z.cacheKey===M){P=z,++P.usedTimes;break}}return P===void 0&&(P=new wb(r,M,S,s),h.push(P)),P}function b(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:C,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:A}}function Ab(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Cb(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function v0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function y0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,u,p,_,g){let m=r[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:_,group:g},r[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=_,m.group=g),t++,m}function a(f,d,u,p,_,g){let m=o(f,d,u,p,_,g);u.transmission>0?n.push(m):u.transparent===!0?i.push(m):e.push(m)}function l(f,d,u,p,_,g){let m=o(f,d,u,p,_,g);u.transmission>0?n.unshift(m):u.transparent===!0?i.unshift(m):e.unshift(m)}function c(f,d){e.length>1&&e.sort(f||Cb),n.length>1&&n.sort(d||v0),i.length>1&&i.sort(d||v0)}function h(){for(let f=t,d=r.length;f<d;f++){let u=r[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function Rb(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new y0,r.set(n,[o])):i>=s.length?(o=new y0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Pb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Nt};break;case"SpotLight":e={position:new U,direction:new U,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function Ib(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Lb=0;function Db(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ub(r){let t=new Pb,e=Ib(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,s=new Ie,o=new Ie;function a(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,p=0,_=0,g=0,m=0,y=0,v=0,x=0,C=0,b=0,w=0;c.sort(Db);for(let S=0,M=c.length;S<M;S++){let P=c[S],N=P.color,O=P.intensity,z=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*O,f+=N.g*O,d+=N.b*O;else if(P.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(P.sh.coefficients[V],O);w++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,H=e.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.directionalShadow[u]=H,n.directionalShadowMap[u]=q,n.directionalShadowMatrix[u]=P.shadow.matrix,y++}n.directional[u]=V,u++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(N).multiplyScalar(O),V.distance=z,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,n.spot[_]=V;let $=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,$.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[_]=$.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=q,x++}_++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(N).multiplyScalar(O),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=V,g++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let $=P.shadow,H=e.get(P);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=P.shadow.matrix,v++}n.point[p]=V,p++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(O),V.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[m]=V,m++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==u||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==x||A.numSpotMaps!==C||A.numLightProbes!==w)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+C-b,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,A.directionalLength=u,A.pointLength=p,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=x,A.numSpotMaps=C,A.numLightProbes=w,n.version=Lb++)}function l(c,h){let f=0,d=0,u=0,p=0,_=0,g=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let v=c[m];if(v.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(v.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function M0(r){let t=new Ub(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Nb(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new M0(r),t.set(i,[a])):s>=o.length?(a=new M0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var $f=class extends wr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jf=class extends wr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fb=`uniform sampler2D shadow_pass;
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
}`;function Bb(r,t,e){let n=new Ga,i=new st,s=new st,o=new ke,a=new $f({depthPacking:Hv}),l=new Jf,c={},h=e.maxTextureSize,f={[jr]:Pn,[Pn]:jr,[Kn]:Kn},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Ob,fragmentShader:Fb}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ne(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=N0;let m=this.type;this.render=function(b,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let S=r.getRenderTarget(),M=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Jr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==gr&&this.type===gr,z=m===gr&&this.type!==gr;for(let q=0,V=b.length;q<V;q++){let $=b[q],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let at=H.getFrameExtents();if(i.multiply(at),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/at.x),i.x=s.x*at.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/at.y),i.y=s.y*at.y,H.mapSize.y=s.y)),H.map===null||O===!0||z===!0){let ft=this.type!==gr?{minFilter:ci,magFilter:ci}:{};H.map!==null&&H.map.dispose(),H.map=new Qn(i.x,i.y,ft),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let L=H.getViewportCount();for(let ft=0;ft<L;ft++){let Ut=H.getViewport(ft);o.set(s.x*Ut.x,s.y*Ut.y,s.x*Ut.z,s.y*Ut.w),N.viewport(o),H.updateMatrices($,ft),n=H.getFrustum(),x(w,A,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===gr&&y(H,A),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(S,M,P)};function y(b,w){let A=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Qn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(w,null,A,d,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(w,null,A,u,_,null)}function v(b,w,A,S){let M=null,P=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)M=P;else if(M=A.isPointLight===!0?l:a,r.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let N=M.uuid,O=w.uuid,z=c[N];z===void 0&&(z={},c[N]=z);let q=z[O];q===void 0&&(q=M.clone(),z[O]=q,w.addEventListener("dispose",C)),M=q}if(M.visible=w.visible,M.wireframe=w.wireframe,S===gr?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=r.properties.get(M);N.light=A}return M}function x(b,w,A,S,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===gr)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let O=t.update(b),z=b.material;if(Array.isArray(z)){let q=O.groups;for(let V=0,$=q.length;V<$;V++){let H=q[V],at=z[H.materialIndex];if(at&&at.visible){let L=v(b,at,S,M);b.onBeforeShadow(r,b,w,A,O,L,H),r.renderBufferDirect(A,null,O,L,b,H),b.onAfterShadow(r,b,w,A,O,L,H)}}}else if(z.visible){let q=v(b,z,S,M);b.onBeforeShadow(r,b,w,A,O,q,null),r.renderBufferDirect(A,null,O,q,b,null),b.onAfterShadow(r,b,w,A,O,q,null)}}let N=b.children;for(let O=0,z=N.length;O<z;O++)x(N[O],w,A,S,M)}function C(b){b.target.removeEventListener("dispose",C);for(let A in c){let S=c[A],M=b.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var zb={[ju]:Qu,[tf]:rf,[ef]:sf,[Oo]:nf,[Qu]:ju,[rf]:tf,[sf]:ef,[nf]:Oo};function kb(r,t){function e(){let D=!1,vt=new ke,J=null,et=new ke(0,0,0,0);return{setMask:function(St){J!==St&&!D&&(r.colorMask(St,St,St,St),J=St)},setLocked:function(St){D=St},setClear:function(St,yt,Zt,ve,$e){$e===!0&&(St*=ve,yt*=ve,Zt*=ve),vt.set(St,yt,Zt,ve),et.equals(vt)===!1&&(r.clearColor(St,yt,Zt,ve),et.copy(vt))},reset:function(){D=!1,J=null,et.set(-1,0,0,0)}}}function n(){let D=!1,vt=!1,J=null,et=null,St=null;return{setReversed:function(yt){if(vt!==yt){let Zt=t.get("EXT_clip_control");vt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);let ve=St;St=null,this.setClear(ve)}vt=yt},getReversed:function(){return vt},setTest:function(yt){yt?ct(r.DEPTH_TEST):It(r.DEPTH_TEST)},setMask:function(yt){J!==yt&&!D&&(r.depthMask(yt),J=yt)},setFunc:function(yt){if(vt&&(yt=zb[yt]),et!==yt){switch(yt){case ju:r.depthFunc(r.NEVER);break;case Qu:r.depthFunc(r.ALWAYS);break;case tf:r.depthFunc(r.LESS);break;case Oo:r.depthFunc(r.LEQUAL);break;case ef:r.depthFunc(r.EQUAL);break;case nf:r.depthFunc(r.GEQUAL);break;case rf:r.depthFunc(r.GREATER);break;case sf:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}et=yt}},setLocked:function(yt){D=yt},setClear:function(yt){St!==yt&&(vt&&(yt=1-yt),r.clearDepth(yt),St=yt)},reset:function(){D=!1,J=null,et=null,St=null,vt=!1}}}function i(){let D=!1,vt=null,J=null,et=null,St=null,yt=null,Zt=null,ve=null,$e=null;return{setTest:function(Pt){D||(Pt?ct(r.STENCIL_TEST):It(r.STENCIL_TEST))},setMask:function(Pt){vt!==Pt&&!D&&(r.stencilMask(Pt),vt=Pt)},setFunc:function(Pt,kt,se){(J!==Pt||et!==kt||St!==se)&&(r.stencilFunc(Pt,kt,se),J=Pt,et=kt,St=se)},setOp:function(Pt,kt,se){(yt!==Pt||Zt!==kt||ve!==se)&&(r.stencilOp(Pt,kt,se),yt=Pt,Zt=kt,ve=se)},setLocked:function(Pt){D=Pt},setClear:function(Pt){$e!==Pt&&(r.clearStencil(Pt),$e=Pt)},reset:function(){D=!1,vt=null,J=null,et=null,St=null,yt=null,Zt=null,ve=null,$e=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],p=null,_=!1,g=null,m=null,y=null,v=null,x=null,C=null,b=null,w=new Nt(0,0,0),A=0,S=!1,M=null,P=null,N=null,O=null,z=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,$=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=$>=2);let at=null,L={},ft=r.getParameter(r.SCISSOR_BOX),Ut=r.getParameter(r.VIEWPORT),Kt=new ke().fromArray(ft),K=new ke().fromArray(Ut);function ot(D,vt,J,et){let St=new Uint8Array(4),yt=r.createTexture();r.bindTexture(D,yt),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Zt=0;Zt<J;Zt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(vt,0,r.RGBA,1,1,et,0,r.RGBA,r.UNSIGNED_BYTE,St):r.texImage2D(vt+Zt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,St);return yt}let bt={};bt[r.TEXTURE_2D]=ot(r.TEXTURE_2D,r.TEXTURE_2D,1),bt[r.TEXTURE_CUBE_MAP]=ot(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[r.TEXTURE_2D_ARRAY]=ot(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),bt[r.TEXTURE_3D]=ot(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(r.DEPTH_TEST),o.setFunc(Oo),lt(!1),B(Tm),ct(r.CULL_FACE),I(Jr);function ct(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function It(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function Lt(D,vt){return f[D]!==vt?(r.bindFramebuffer(D,vt),f[D]=vt,D===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=vt),D===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=vt),!0):!1}function Bt(D,vt){let J=u,et=!1;if(D){J=d.get(vt),J===void 0&&(J=[],d.set(vt,J));let St=D.textures;if(J.length!==St.length||J[0]!==r.COLOR_ATTACHMENT0){for(let yt=0,Zt=St.length;yt<Zt;yt++)J[yt]=r.COLOR_ATTACHMENT0+yt;J.length=St.length,et=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,et=!0);et&&r.drawBuffers(J)}function Ht(D){return p!==D?(r.useProgram(D),p=D,!0):!1}let rt={[xr]:r.FUNC_ADD,[vv]:r.FUNC_SUBTRACT,[yv]:r.FUNC_REVERSE_SUBTRACT};rt[Mv]=r.MIN,rt[Sv]=r.MAX;let it={[Sd]:r.ZERO,[nl]:r.ONE,[bv]:r.SRC_COLOR,[Ju]:r.SRC_ALPHA,[Cv]:r.SRC_ALPHA_SATURATE,[Ev]:r.DST_COLOR,[wv]:r.DST_ALPHA,[bd]:r.ONE_MINUS_SRC_COLOR,[Ku]:r.ONE_MINUS_SRC_ALPHA,[Av]:r.ONE_MINUS_DST_COLOR,[Tv]:r.ONE_MINUS_DST_ALPHA,[Rv]:r.CONSTANT_COLOR,[Pv]:r.ONE_MINUS_CONSTANT_COLOR,[Iv]:r.CONSTANT_ALPHA,[Lv]:r.ONE_MINUS_CONSTANT_ALPHA};function I(D,vt,J,et,St,yt,Zt,ve,$e,Pt){if(D===Jr){_===!0&&(It(r.BLEND),_=!1);return}if(_===!1&&(ct(r.BLEND),_=!0),D!==el){if(D!==g||Pt!==S){if((m!==xr||x!==xr)&&(r.blendEquation(r.FUNC_ADD),m=xr,x=xr),Pt)switch(D){case Lo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Em:r.blendFunc(r.ONE,r.ONE);break;case Am:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Cm:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Lo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Em:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Am:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Cm:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,C=null,b=null,w.set(0,0,0),A=0,g=D,S=Pt}return}St=St||vt,yt=yt||J,Zt=Zt||et,(vt!==m||St!==x)&&(r.blendEquationSeparate(rt[vt],rt[St]),m=vt,x=St),(J!==y||et!==v||yt!==C||Zt!==b)&&(r.blendFuncSeparate(it[J],it[et],it[yt],it[Zt]),y=J,v=et,C=yt,b=Zt),(ve.equals(w)===!1||$e!==A)&&(r.blendColor(ve.r,ve.g,ve.b,$e),w.copy(ve),A=$e),g=D,S=!1}function Rt(D,vt){D.side===Kn?It(r.CULL_FACE):ct(r.CULL_FACE);let J=D.side===Pn;vt&&(J=!J),lt(J),D.blending===Lo&&D.transparent===!1?I(Jr):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let et=D.stencilWrite;a.setTest(et),et&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Vt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(r.SAMPLE_ALPHA_TO_COVERAGE):It(r.SAMPLE_ALPHA_TO_COVERAGE)}function lt(D){M!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),M=D)}function B(D){D!==_v?(ct(r.CULL_FACE),D!==P&&(D===Tm?r.cullFace(r.BACK):D===xv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):It(r.CULL_FACE),P=D}function dt(D){D!==N&&(V&&r.lineWidth(D),N=D)}function Vt(D,vt,J){D?(ct(r.POLYGON_OFFSET_FILL),(O!==vt||z!==J)&&(r.polygonOffset(vt,J),O=vt,z=J)):It(r.POLYGON_OFFSET_FILL)}function Tt(D){D?ct(r.SCISSOR_TEST):It(r.SCISSOR_TEST)}function R(D){D===void 0&&(D=r.TEXTURE0+q-1),at!==D&&(r.activeTexture(D),at=D)}function T(D,vt,J){J===void 0&&(at===null?J=r.TEXTURE0+q-1:J=at);let et=L[J];et===void 0&&(et={type:void 0,texture:void 0},L[J]=et),(et.type!==D||et.texture!==vt)&&(at!==J&&(r.activeTexture(J),at=J),r.bindTexture(D,vt||bt[D]),et.type=D,et.texture=vt)}function W(){let D=L[at];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Q(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(D){Kt.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),Kt.copy(D))}function ut(D){K.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),K.copy(D))}function zt(D,vt){let J=c.get(vt);J===void 0&&(J=new WeakMap,c.set(vt,J));let et=J.get(D);et===void 0&&(et=r.getUniformBlockIndex(vt,D.name),J.set(D,et))}function Xt(D,vt){let et=c.get(vt).get(D);l.get(vt)!==et&&(r.uniformBlockBinding(vt,et,D.__bindingPointIndex),l.set(vt,et))}function Qt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},at=null,L={},f={},d=new WeakMap,u=[],p=null,_=!1,g=null,m=null,y=null,v=null,x=null,C=null,b=null,w=new Nt(0,0,0),A=0,S=!1,M=null,P=null,N=null,O=null,z=null,Kt.set(0,0,r.canvas.width,r.canvas.height),K.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ct,disable:It,bindFramebuffer:Lt,drawBuffers:Bt,useProgram:Ht,setBlending:I,setMaterial:Rt,setFlipSided:lt,setCullFace:B,setLineWidth:dt,setPolygonOffset:Vt,setScissorTest:Tt,activeTexture:R,bindTexture:T,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:tt,texImage3D:_t,updateUBOMapping:zt,uniformBlockBinding:Xt,texStorage2D:ht,texStorage3D:Z,texSubImage2D:j,texSubImage3D:Mt,compressedTexSubImage2D:gt,compressedTexSubImage3D:F,scissor:Et,viewport:ut,reset:Qt}}function S0(r,t,e,n){let i=Vb(n);switch(e){case V0:return r*t;case H0:return r*t;case W0:return r*t*2;case Cd:return r*t/i.components*i.byteLength;case Rd:return r*t/i.components*i.byteLength;case X0:return r*t*2/i.components*i.byteLength;case Pd:return r*t*2/i.components*i.byteLength;case G0:return r*t*3/i.components*i.byteLength;case Oi:return r*t*4/i.components*i.byteLength;case Id:return r*t*4/i.components*i.byteLength;case Ac:case Cc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Pc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hf:case ff:return Math.max(r,16)*Math.max(t,8)/4;case cf:case uf:return Math.max(r,8)*Math.max(t,8)/2;case df:case pf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case mf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case gf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case _f:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case xf:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case vf:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case yf:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Mf:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Sf:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case bf:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case wf:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Tf:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ef:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Af:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Cf:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Rf:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Pf:case If:return Math.ceil(r/4)*Math.ceil(t/4)*16;case q0:case Lf:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Df:case Uf:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vb(r){switch(r){case Sr:case B0:return{byteLength:1,components:1};case ka:case z0:case Ar:return{byteLength:2,components:1};case Ed:case Ad:return{byteLength:2,components:4};case Es:case Td:case qi:return{byteLength:4,components:1};case k0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Gb(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return u?new OffscreenCanvas(R,T):Nc("canvas")}function _(R,T,W){let Q=1,nt=Tt(R);if((nt.width>W||nt.height>W)&&(Q=W/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(Q*nt.width),Mt=Math.floor(Q*nt.height);f===void 0&&(f=p(j,Mt));let gt=T?p(j,Mt):f;return gt.width=j,gt.height=Mt,gt.getContext("2d").drawImage(R,0,0,j,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+Mt+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(R,T,W,Q,nt=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=T;if(T===r.RED&&(W===r.FLOAT&&(j=r.R32F),W===r.HALF_FLOAT&&(j=r.R16F),W===r.UNSIGNED_BYTE&&(j=r.R8)),T===r.RED_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.R8UI),W===r.UNSIGNED_SHORT&&(j=r.R16UI),W===r.UNSIGNED_INT&&(j=r.R32UI),W===r.BYTE&&(j=r.R8I),W===r.SHORT&&(j=r.R16I),W===r.INT&&(j=r.R32I)),T===r.RG&&(W===r.FLOAT&&(j=r.RG32F),W===r.HALF_FLOAT&&(j=r.RG16F),W===r.UNSIGNED_BYTE&&(j=r.RG8)),T===r.RG_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RG8UI),W===r.UNSIGNED_SHORT&&(j=r.RG16UI),W===r.UNSIGNED_INT&&(j=r.RG32UI),W===r.BYTE&&(j=r.RG8I),W===r.SHORT&&(j=r.RG16I),W===r.INT&&(j=r.RG32I)),T===r.RGB_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGB8UI),W===r.UNSIGNED_SHORT&&(j=r.RGB16UI),W===r.UNSIGNED_INT&&(j=r.RGB32UI),W===r.BYTE&&(j=r.RGB8I),W===r.SHORT&&(j=r.RGB16I),W===r.INT&&(j=r.RGB32I)),T===r.RGBA_INTEGER&&(W===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),W===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),W===r.UNSIGNED_INT&&(j=r.RGBA32UI),W===r.BYTE&&(j=r.RGBA8I),W===r.SHORT&&(j=r.RGBA16I),W===r.INT&&(j=r.RGBA32I)),T===r.RGB&&W===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),T===r.RGBA){let Mt=nt?ah:_e.getTransfer(Q);W===r.FLOAT&&(j=r.RGBA32F),W===r.HALF_FLOAT&&(j=r.RGBA16F),W===r.UNSIGNED_BYTE&&(j=Mt===Ae?r.SRGB8_ALPHA8:r.RGBA8),W===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),W===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,T){let W;return R?T===null||T===Es||T===zo?W=r.DEPTH24_STENCIL8:T===qi?W=r.DEPTH32F_STENCIL8:T===ka&&(W=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Es||T===zo?W=r.DEPTH_COMPONENT24:T===qi?W=r.DEPTH_COMPONENT32F:T===ka&&(W=r.DEPTH_COMPONENT16),W}function C(R,T){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==ci&&R.minFilter!==xi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function b(R){let T=R.target;T.removeEventListener("dispose",b),A(T),T.isVideoTexture&&h.delete(T)}function w(R){let T=R.target;T.removeEventListener("dispose",w),M(T)}function A(R){let T=n.get(R);if(T.__webglInit===void 0)return;let W=R.source,Q=d.get(W);if(Q){let nt=Q[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(R),Object.keys(Q).length===0&&d.delete(W)}n.remove(R)}function S(R){let T=n.get(R);r.deleteTexture(T.__webglTexture);let W=R.source,Q=d.get(W);delete Q[T.__cacheKey],o.memory.textures--}function M(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let nt=0;nt<T.__webglFramebuffer[Q].length;nt++)r.deleteFramebuffer(T.__webglFramebuffer[Q][nt]);else r.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)r.deleteFramebuffer(T.__webglFramebuffer[Q]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let W=R.textures;for(let Q=0,nt=W.length;Q<nt;Q++){let j=n.get(W[Q]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[Q])}n.remove(R)}let P=0;function N(){P=0}function O(){let R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function q(R,T){let W=n.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(W,R,T);return}}e.bindTexture(r.TEXTURE_2D,W.__webglTexture,r.TEXTURE0+T)}function V(R,T){let W=n.get(R);if(R.version>0&&W.__version!==R.version){K(W,R,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,W.__webglTexture,r.TEXTURE0+T)}function $(R,T){let W=n.get(R);if(R.version>0&&W.__version!==R.version){K(W,R,T);return}e.bindTexture(r.TEXTURE_3D,W.__webglTexture,r.TEXTURE0+T)}function H(R,T){let W=n.get(R);if(R.version>0&&W.__version!==R.version){ot(W,R,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,W.__webglTexture,r.TEXTURE0+T)}let at={[za]:r.REPEAT,[Ts]:r.CLAMP_TO_EDGE,[lf]:r.MIRRORED_REPEAT},L={[ci]:r.NEAREST,[Vv]:r.NEAREST_MIPMAP_NEAREST,[jl]:r.NEAREST_MIPMAP_LINEAR,[xi]:r.LINEAR,[mu]:r.LINEAR_MIPMAP_NEAREST,[Ni]:r.LINEAR_MIPMAP_LINEAR},ft={[Xv]:r.NEVER,[Kv]:r.ALWAYS,[qv]:r.LESS,[$0]:r.LEQUAL,[Yv]:r.EQUAL,[Jv]:r.GEQUAL,[Zv]:r.GREATER,[$v]:r.NOTEQUAL};function Ut(R,T){if(T.type===qi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===xi||T.magFilter===mu||T.magFilter===jl||T.magFilter===Ni||T.minFilter===xi||T.minFilter===mu||T.minFilter===jl||T.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,at[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,at[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,at[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,L[T.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ci||T.minFilter!==jl&&T.minFilter!==Ni||T.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Kt(R,T){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",b));let Q=T.source,nt=d.get(Q);nt===void 0&&(nt={},d.set(Q,nt));let j=z(T);if(j!==R.__cacheKey){nt[j]===void 0&&(nt[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,W=!0),nt[j].usedTimes++;let Mt=nt[R.__cacheKey];Mt!==void 0&&(nt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(T)),R.__cacheKey=j,R.__webglTexture=nt[j].texture}return W}function K(R,T,W){let Q=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=r.TEXTURE_3D);let nt=Kt(R,T),j=T.source;e.bindTexture(Q,R.__webglTexture,r.TEXTURE0+W);let Mt=n.get(j);if(j.version!==Mt.__version||nt===!0){e.activeTexture(r.TEXTURE0+W);let gt=_e.getPrimaries(_e.workingColorSpace),F=T.colorSpace===Zr?null:_e.getPrimaries(T.colorSpace),ht=T.colorSpace===Zr||gt===F?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Z=_(T.image,!1,i.maxTextureSize);Z=Vt(T,Z);let tt=s.convert(T.format,T.colorSpace),_t=s.convert(T.type),Et=v(T.internalFormat,tt,_t,T.colorSpace,T.isVideoTexture);Ut(Q,T);let ut,zt=T.mipmaps,Xt=T.isVideoTexture!==!0,Qt=Mt.__version===void 0||nt===!0,D=j.dataReady,vt=C(T,Z);if(T.isDepthTexture)Et=x(T.format===ko,T.type),Qt&&(Xt?e.texStorage2D(r.TEXTURE_2D,1,Et,Z.width,Z.height):e.texImage2D(r.TEXTURE_2D,0,Et,Z.width,Z.height,0,tt,_t,null));else if(T.isDataTexture)if(zt.length>0){Xt&&Qt&&e.texStorage2D(r.TEXTURE_2D,vt,Et,zt[0].width,zt[0].height);for(let J=0,et=zt.length;J<et;J++)ut=zt[J],Xt?D&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,ut.width,ut.height,tt,_t,ut.data):e.texImage2D(r.TEXTURE_2D,J,Et,ut.width,ut.height,0,tt,_t,ut.data);T.generateMipmaps=!1}else Xt?(Qt&&e.texStorage2D(r.TEXTURE_2D,vt,Et,Z.width,Z.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Z.width,Z.height,tt,_t,Z.data)):e.texImage2D(r.TEXTURE_2D,0,Et,Z.width,Z.height,0,tt,_t,Z.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Xt&&Qt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,vt,Et,zt[0].width,zt[0].height,Z.depth);for(let J=0,et=zt.length;J<et;J++)if(ut=zt[J],T.format!==Oi)if(tt!==null)if(Xt){if(D)if(T.layerUpdates.size>0){let St=S0(ut.width,ut.height,T.format,T.type);for(let yt of T.layerUpdates){let Zt=ut.data.subarray(yt*St/ut.data.BYTES_PER_ELEMENT,(yt+1)*St/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,yt,ut.width,ut.height,1,tt,Zt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,ut.width,ut.height,Z.depth,tt,ut.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,Et,ut.width,ut.height,Z.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,ut.width,ut.height,Z.depth,tt,_t,ut.data):e.texImage3D(r.TEXTURE_2D_ARRAY,J,Et,ut.width,ut.height,Z.depth,0,tt,_t,ut.data)}else{Xt&&Qt&&e.texStorage2D(r.TEXTURE_2D,vt,Et,zt[0].width,zt[0].height);for(let J=0,et=zt.length;J<et;J++)ut=zt[J],T.format!==Oi?tt!==null?Xt?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,ut.width,ut.height,tt,ut.data):e.compressedTexImage2D(r.TEXTURE_2D,J,Et,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?D&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,ut.width,ut.height,tt,_t,ut.data):e.texImage2D(r.TEXTURE_2D,J,Et,ut.width,ut.height,0,tt,_t,ut.data)}else if(T.isDataArrayTexture)if(Xt){if(Qt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,vt,Et,Z.width,Z.height,Z.depth),D)if(T.layerUpdates.size>0){let J=S0(Z.width,Z.height,T.format,T.type);for(let et of T.layerUpdates){let St=Z.data.subarray(et*J/Z.data.BYTES_PER_ELEMENT,(et+1)*J/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,Z.width,Z.height,1,tt,_t,St)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,tt,_t,Z.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Et,Z.width,Z.height,Z.depth,0,tt,_t,Z.data);else if(T.isData3DTexture)Xt?(Qt&&e.texStorage3D(r.TEXTURE_3D,vt,Et,Z.width,Z.height,Z.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,tt,_t,Z.data)):e.texImage3D(r.TEXTURE_3D,0,Et,Z.width,Z.height,Z.depth,0,tt,_t,Z.data);else if(T.isFramebufferTexture){if(Qt)if(Xt)e.texStorage2D(r.TEXTURE_2D,vt,Et,Z.width,Z.height);else{let J=Z.width,et=Z.height;for(let St=0;St<vt;St++)e.texImage2D(r.TEXTURE_2D,St,Et,J,et,0,tt,_t,null),J>>=1,et>>=1}}else if(zt.length>0){if(Xt&&Qt){let J=Tt(zt[0]);e.texStorage2D(r.TEXTURE_2D,vt,Et,J.width,J.height)}for(let J=0,et=zt.length;J<et;J++)ut=zt[J],Xt?D&&e.texSubImage2D(r.TEXTURE_2D,J,0,0,tt,_t,ut):e.texImage2D(r.TEXTURE_2D,J,Et,tt,_t,ut);T.generateMipmaps=!1}else if(Xt){if(Qt){let J=Tt(Z);e.texStorage2D(r.TEXTURE_2D,vt,Et,J.width,J.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,tt,_t,Z)}else e.texImage2D(r.TEXTURE_2D,0,Et,tt,_t,Z);g(T)&&m(Q),Mt.__version=j.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ot(R,T,W){if(T.image.length!==6)return;let Q=Kt(R,T),nt=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+W);let j=n.get(nt);if(nt.version!==j.__version||Q===!0){e.activeTexture(r.TEXTURE0+W);let Mt=_e.getPrimaries(_e.workingColorSpace),gt=T.colorSpace===Zr?null:_e.getPrimaries(T.colorSpace),F=T.colorSpace===Zr||Mt===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,Z=T.image[0]&&T.image[0].isDataTexture,tt=[];for(let et=0;et<6;et++)!ht&&!Z?tt[et]=_(T.image[et],!0,i.maxCubemapSize):tt[et]=Z?T.image[et].image:T.image[et],tt[et]=Vt(T,tt[et]);let _t=tt[0],Et=s.convert(T.format,T.colorSpace),ut=s.convert(T.type),zt=v(T.internalFormat,Et,ut,T.colorSpace),Xt=T.isVideoTexture!==!0,Qt=j.__version===void 0||Q===!0,D=nt.dataReady,vt=C(T,_t);Ut(r.TEXTURE_CUBE_MAP,T);let J;if(ht){Xt&&Qt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,vt,zt,_t.width,_t.height);for(let et=0;et<6;et++){J=tt[et].mipmaps;for(let St=0;St<J.length;St++){let yt=J[St];T.format!==Oi?Et!==null?Xt?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,yt.width,yt.height,Et,yt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,zt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,yt.width,yt.height,Et,ut,yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,zt,yt.width,yt.height,0,Et,ut,yt.data)}}}else{if(J=T.mipmaps,Xt&&Qt){J.length>0&&vt++;let et=Tt(tt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,vt,zt,et.width,et.height)}for(let et=0;et<6;et++)if(Z){Xt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,tt[et].width,tt[et].height,Et,ut,tt[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,zt,tt[et].width,tt[et].height,0,Et,ut,tt[et].data);for(let St=0;St<J.length;St++){let Zt=J[St].image[et].image;Xt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Zt.width,Zt.height,Et,ut,Zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,zt,Zt.width,Zt.height,0,Et,ut,Zt.data)}}else{Xt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Et,ut,tt[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,zt,Et,ut,tt[et]);for(let St=0;St<J.length;St++){let yt=J[St];Xt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Et,ut,yt.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,zt,Et,ut,yt.image[et])}}}g(T)&&m(r.TEXTURE_CUBE_MAP),j.__version=nt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function bt(R,T,W,Q,nt,j){let Mt=s.convert(W.format,W.colorSpace),gt=s.convert(W.type),F=v(W.internalFormat,Mt,gt,W.colorSpace),ht=n.get(T),Z=n.get(W);if(Z.__renderTarget=T,!ht.__hasExternalTextures){let tt=Math.max(1,T.width>>j),_t=Math.max(1,T.height>>j);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,F,tt,_t,T.depth,0,Mt,gt,null):e.texImage2D(nt,j,F,tt,_t,0,Mt,gt,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),B(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,nt,Z.__webglTexture,0,lt(T)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,nt,Z.__webglTexture,j),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(R,T,W){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let Q=T.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,j=x(T.stencilBuffer,nt),Mt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,gt=lt(T);B(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt,j,T.width,T.height):W?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt,j,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,j,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Mt,r.RENDERBUFFER,R)}else{let Q=T.textures;for(let nt=0;nt<Q.length;nt++){let j=Q[nt],Mt=s.convert(j.format,j.colorSpace),gt=s.convert(j.type),F=v(j.internalFormat,Mt,gt,j.colorSpace),ht=lt(T);W&&B(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,F,T.width,T.height):B(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht,F,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,F,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function It(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);let nt=Q.__webglTexture,j=lt(T);if(T.depthTexture.format===Do)B(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,nt,0);else if(T.depthTexture.format===ko)B(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0,j):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Lt(R){let T=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Q=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=Q}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");It(T.__webglFramebuffer,R)}else if(W){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=r.createRenderbuffer(),ct(T.__webglDepthbuffer[Q],R,!1);else{let nt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,j)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),ct(T.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,nt),r.framebufferRenderbuffer(r.FRAMEBUFFER,Q,r.RENDERBUFFER,nt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Bt(R,T,W){let Q=n.get(R);T!==void 0&&bt(Q.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),W!==void 0&&Lt(R)}function Ht(R){let T=R.texture,W=n.get(R),Q=n.get(T);R.addEventListener("dispose",w);let nt=R.textures,j=R.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=T.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[gt]=[];for(let F=0;F<T.mipmaps.length;F++)W.__webglFramebuffer[gt][F]=r.createFramebuffer()}else W.__webglFramebuffer[gt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)W.__webglFramebuffer[gt]=r.createFramebuffer()}else W.__webglFramebuffer=r.createFramebuffer();if(Mt)for(let gt=0,F=nt.length;gt<F;gt++){let ht=n.get(nt[gt]);ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&B(R)===!1){W.__webglMultisampledFramebuffer=r.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let gt=0;gt<nt.length;gt++){let F=nt[gt];W.__webglColorRenderbuffer[gt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,W.__webglColorRenderbuffer[gt]);let ht=s.convert(F.format,F.colorSpace),Z=s.convert(F.type),tt=v(F.internalFormat,ht,Z,F.colorSpace,R.isXRRenderTarget===!0),_t=lt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,_t,tt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+gt,r.RENDERBUFFER,W.__webglColorRenderbuffer[gt])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=r.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(j){e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),Ut(r.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let F=0;F<T.mipmaps.length;F++)bt(W.__webglFramebuffer[gt][F],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,F);else bt(W.__webglFramebuffer[gt],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(T)&&m(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let gt=0,F=nt.length;gt<F;gt++){let ht=nt[gt],Z=n.get(ht);e.bindTexture(r.TEXTURE_2D,Z.__webglTexture),Ut(r.TEXTURE_2D,ht),bt(W.__webglFramebuffer,R,ht,r.COLOR_ATTACHMENT0+gt,r.TEXTURE_2D,0),g(ht)&&m(r.TEXTURE_2D)}e.unbindTexture()}else{let gt=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(gt,Q.__webglTexture),Ut(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let F=0;F<T.mipmaps.length;F++)bt(W.__webglFramebuffer[F],R,T,r.COLOR_ATTACHMENT0,gt,F);else bt(W.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,gt,0);g(T)&&m(gt),e.unbindTexture()}R.depthBuffer&&Lt(R)}function rt(R){let T=R.textures;for(let W=0,Q=T.length;W<Q;W++){let nt=T[W];if(g(nt)){let j=y(R),Mt=n.get(nt).__webglTexture;e.bindTexture(j,Mt),m(j),e.unbindTexture()}}}let it=[],I=[];function Rt(R){if(R.samples>0){if(B(R)===!1){let T=R.textures,W=R.width,Q=R.height,nt=r.COLOR_BUFFER_BIT,j=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=n.get(R),gt=T.length>1;if(gt)for(let F=0;F<T.length;F++)e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let F=0;F<T.length;F++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),gt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[F]);let ht=n.get(T[F]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ht,0)}r.blitFramebuffer(0,0,W,Q,0,0,W,Q,nt,r.NEAREST),l===!0&&(it.length=0,I.length=0,it.push(r.COLOR_ATTACHMENT0+F),R.depthBuffer&&R.resolveDepthBuffer===!1&&(it.push(j),I.push(j),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),gt)for(let F=0;F<T.length;F++){e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,Mt.__webglColorRenderbuffer[F]);let ht=n.get(T[F]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.TEXTURE_2D,ht,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function lt(R){return Math.min(i.maxSamples,R.samples)}function B(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function dt(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Vt(R,T){let W=R.colorSpace,Q=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Zo&&W!==Zr&&(_e.getTransfer(W)===Ae?(Q!==Oi||nt!==Sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Bt,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=B}function Hb(r,t){function e(n,i=Zr){let s,o=_e.getTransfer(i);if(n===Sr)return r.UNSIGNED_BYTE;if(n===Ed)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ad)return r.UNSIGNED_SHORT_5_5_5_1;if(n===k0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===B0)return r.BYTE;if(n===z0)return r.SHORT;if(n===ka)return r.UNSIGNED_SHORT;if(n===Td)return r.INT;if(n===Es)return r.UNSIGNED_INT;if(n===qi)return r.FLOAT;if(n===Ar)return r.HALF_FLOAT;if(n===V0)return r.ALPHA;if(n===G0)return r.RGB;if(n===Oi)return r.RGBA;if(n===H0)return r.LUMINANCE;if(n===W0)return r.LUMINANCE_ALPHA;if(n===Do)return r.DEPTH_COMPONENT;if(n===ko)return r.DEPTH_STENCIL;if(n===Cd)return r.RED;if(n===Rd)return r.RED_INTEGER;if(n===X0)return r.RG;if(n===Pd)return r.RG_INTEGER;if(n===Id)return r.RGBA_INTEGER;if(n===Ac||n===Cc||n===Rc||n===Pc)if(o===Ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ac)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ac)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cf||n===hf||n===uf||n===ff)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===cf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ff)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===df||n===pf||n===mf)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===df||n===pf)return o===Ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===mf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gf||n===_f||n===xf||n===vf||n===yf||n===Mf||n===Sf||n===bf||n===wf||n===Tf||n===Ef||n===Af||n===Cf||n===Rf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_f)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ef)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Af)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rf)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Pf||n===If)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ic)return o===Ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===If)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===q0||n===Lf||n===Df||n===Uf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ic)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Lf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Df)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Kf=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},re=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wb={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wb)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qb=`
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

}`,jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new jn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:Xb,fragmentShader:qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qf=class extends Qr{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,_=new jf,g=e.getContextAttributes(),m=null,y=null,v=[],x=[],C=new st,b=null,w=new en;w.viewport=new ke;let A=new en;A.viewport=new ke;let S=[w,A],M=new Kf,P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ot=v[K];return ot===void 0&&(ot=new Na,v[K]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(K){let ot=v[K];return ot===void 0&&(ot=new Na,v[K]=ot),ot.getGripSpace()},this.getHand=function(K){let ot=v[K];return ot===void 0&&(ot=new Na,v[K]=ot),ot.getHandSpace()};function O(K){let ot=x.indexOf(K.inputSource);if(ot===-1)return;let bt=v[ot];bt!==void 0&&(bt.update(K.inputSource,K.frame,c||o),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",q);for(let K=0;K<v.length;K++){let ot=x[K];ot!==null&&(x[K]=null,v[K].disconnect(ot))}P=null,N=null,_.reset(),t.setRenderTarget(m),u=null,d=null,f=null,i=null,y=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){let ot={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,ot),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Qn(u.framebufferWidth,u.framebufferHeight,{format:Oi,type:Sr,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,bt=null,ct=null;g.depth&&(ct=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?ko:Do,bt=g.stencil?zo:Es);let It={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:s};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(It),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Qn(d.textureWidth,d.textureHeight,{format:Oi,type:Sr,depthTexture:new Wo(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(K){for(let ot=0;ot<K.removed.length;ot++){let bt=K.removed[ot],ct=x.indexOf(bt);ct>=0&&(x[ct]=null,v[ct].disconnect(bt))}for(let ot=0;ot<K.added.length;ot++){let bt=K.added[ot],ct=x.indexOf(bt);if(ct===-1){for(let Lt=0;Lt<v.length;Lt++)if(Lt>=x.length){x.push(bt),ct=Lt;break}else if(x[Lt]===null){x[Lt]=bt,ct=Lt;break}if(ct===-1)break}let It=v[ct];It&&It.connect(bt)}}let V=new U,$=new U;function H(K,ot,bt){V.setFromMatrixPosition(ot.matrixWorld),$.setFromMatrixPosition(bt.matrixWorld);let ct=V.distanceTo($),It=ot.projectionMatrix.elements,Lt=bt.projectionMatrix.elements,Bt=It[14]/(It[10]-1),Ht=It[14]/(It[10]+1),rt=(It[9]+1)/It[5],it=(It[9]-1)/It[5],I=(It[8]-1)/It[0],Rt=(Lt[8]+1)/Lt[0],lt=Bt*I,B=Bt*Rt,dt=ct/(-I+Rt),Vt=dt*-I;if(ot.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Vt),K.translateZ(dt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),It[10]===-1)K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let Tt=Bt+dt,R=Ht+dt,T=lt-Vt,W=B+(ct-Vt),Q=rt*Ht/R*Tt,nt=it*Ht/R*Tt;K.projectionMatrix.makePerspective(T,W,Q,nt,Tt,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function at(K,ot){ot===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ot.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ot=K.near,bt=K.far;_.texture!==null&&(_.depthNear>0&&(ot=_.depthNear),_.depthFar>0&&(bt=_.depthFar)),M.near=A.near=w.near=ot,M.far=A.far=w.far=bt,(P!==M.near||N!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,N=M.far),w.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,M.layers.mask=w.layers.mask|A.layers.mask;let ct=K.parent,It=M.cameras;at(M,ct);for(let Lt=0;Lt<It.length;Lt++)at(It[Lt],ct);It.length===2?H(M,w,A):M.projectionMatrix.copy(w.projectionMatrix),L(K,M,ct)};function L(K,ot,bt){bt===null?K.matrix.copy(ot.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ot.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ot.projectionMatrix),K.projectionMatrixInverse.copy(ot.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ff*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ft=null;function Ut(K,ot){if(h=ot.getViewerPose(c||o),p=ot,h!==null){let bt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let ct=!1;bt.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Lt=0;Lt<bt.length;Lt++){let Bt=bt[Lt],Ht=null;if(u!==null)Ht=u.getViewport(Bt);else{let it=f.getViewSubImage(d,Bt);Ht=it.viewport,Lt===0&&(t.setRenderTargetTextures(y,it.colorTexture,d.ignoreDepthValues?void 0:it.depthStencilTexture),t.setRenderTarget(y))}let rt=S[Lt];rt===void 0&&(rt=new en,rt.layers.enable(Lt),rt.viewport=new ke,S[Lt]=rt),rt.matrix.fromArray(Bt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Bt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Lt===0&&(M.matrix.copy(rt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(rt)}let It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){let Lt=f.getDepthInformation(bt[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,i.renderState)}}for(let bt=0;bt<v.length;bt++){let ct=x[bt],It=v[bt];ct!==null&&It!==void 0&&It.update(ct,ot,c||o)}ft&&ft(K,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),p=null}let Kt=new Q0;Kt.setAnimationLoop(Ut),this.setAnimationLoop=function(K){ft=K},this.dispose=function(){}}},Ss=new Zi,Yb=new Ie;function Zb(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,j0(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,x)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),_(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,x=y.envMapRotation;v&&(g.envMap.value=v,Ss.copy(x),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),g.envMapRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(Ss)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $b(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=i[y.id];x===void 0&&(p(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",g));let C=v.program;n.updateUBOMapping(y,C);let b=t.render.frame;s[y.id]!==b&&(d(y),s[y.id]=b)}function h(y){let v=f();y.__bindingPointIndex=v;let x=r.createBuffer(),C=y.__size,b=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,C,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],x=y.uniforms,C=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let b=0,w=x.length;b<w;b++){let A=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,M=A.length;S<M;S++){let P=A[S];if(u(P,b,S,C)===!0){let N=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],z=0;for(let q=0;q<O.length;q++){let V=O[q],$=_(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,N+z,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,z),z+=$.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,v,x,C){let b=y.value,w=v+"_"+x;if(C[w]===void 0)return typeof b=="number"||typeof b=="boolean"?C[w]=b:C[w]=b.clone(),!0;{let A=C[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return C[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function p(y){let v=y.uniforms,x=0,C=16;for(let w=0,A=v.length;w<A;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,P=S.length;M<P;M++){let N=S[M],O=Array.isArray(N.value)?N.value:[N.value];for(let z=0,q=O.length;z<q;z++){let V=O[z],$=_(V),H=x%C,at=H%$.boundary,L=H+at;x+=at,L!==0&&C-L<$.storage&&(x+=C-L),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=$.storage}}}let b=x%C;return b>0&&(x+=C-b),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Hc=class{constructor(t={}){let{canvas:e=Qv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let p=new Uint32Array(4),_=new Int32Array(4),g=null,m=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=Kr,this.toneMappingExposure=1;let x=this,C=!1,b=0,w=0,A=null,S=-1,M=null,P=new ke,N=new ke,O=null,z=new Nt(0),q=0,V=e.width,$=e.height,H=1,at=null,L=null,ft=new ke(0,0,V,$),Ut=new ke(0,0,V,$),Kt=!1,K=new Ga,ot=!1,bt=!1,ct=new Ie,It=new Ie,Lt=new U,Bt=new ke,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return A===null?H:1}let I=n;function Rt(E,k){return e.getContext(E,k)}try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",yt,!1),I===null){let k="webgl2";if(I=Rt(k,E),I===null)throw Rt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let lt,B,dt,Vt,Tt,R,T,W,Q,nt,j,Mt,gt,F,ht,Z,tt,_t,Et,ut,zt,Xt,Qt,D;function vt(){lt=new uS(I),lt.init(),Xt=new Hb(I,lt),B=new sS(I,lt,t,Xt),dt=new kb(I,lt),B.reverseDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),Vt=new pS(I),Tt=new Ab,R=new Gb(I,lt,dt,Tt,B,Xt,Vt),T=new aS(x),W=new hS(x),Q=new My(I),Qt=new iS(I,Q),nt=new fS(I,Q,Vt,Qt),j=new gS(I,nt,Q,Vt),Et=new mS(I,B,R),Z=new oS(Tt),Mt=new Eb(x,T,W,lt,B,Qt,Z),gt=new Zb(x,Tt),F=new Rb,ht=new Nb(lt),_t=new nS(x,T,W,dt,j,u,l),tt=new Bb(x,j,B),D=new $b(I,Vt,B,dt),ut=new rS(I,lt,Vt),zt=new dS(I,lt,Vt),Vt.programs=Mt.programs,x.capabilities=B,x.extensions=lt,x.properties=Tt,x.renderLists=F,x.shadowMap=tt,x.state=dt,x.info=Vt}vt();let J=new Qf(x,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=lt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=lt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(V,$,!1))},this.getSize=function(E){return E.set(V,$)},this.setSize=function(E,k,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,$=k,e.width=Math.floor(E*H),e.height=Math.floor(k*H),X===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(V*H,$*H).floor()},this.setDrawingBufferSize=function(E,k,X){V=E,$=k,H=X,e.width=Math.floor(E*X),e.height=Math.floor(k*X),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,k,X,Y){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,k,X,Y),dt.viewport(P.copy(ft).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Ut)},this.setScissor=function(E,k,X,Y){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,k,X,Y),dt.scissor(N.copy(Ut).multiplyScalar(H).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(E){dt.setScissorTest(Kt=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){L=E},this.getClearColor=function(E){return E.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(E=!0,k=!0,X=!0){let Y=0;if(E){let G=!1;if(A!==null){let mt=A.texture.format;G=mt===Id||mt===Pd||mt===Rd}if(G){let mt=A.texture.type,xt=mt===Sr||mt===Es||mt===ka||mt===zo||mt===Ed||mt===Ad,wt=_t.getClearColor(),Dt=_t.getClearAlpha(),$t=wt.r,ee=wt.g,Ft=wt.b;xt?(p[0]=$t,p[1]=ee,p[2]=Ft,p[3]=Dt,I.clearBufferuiv(I.COLOR,0,p)):(_[0]=$t,_[1]=ee,_[2]=Ft,_[3]=Dt,I.clearBufferiv(I.COLOR,0,_))}else Y|=I.COLOR_BUFFER_BIT}k&&(Y|=I.DEPTH_BUFFER_BIT),X&&(Y|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),F.dispose(),ht.dispose(),Tt.dispose(),T.dispose(),W.dispose(),j.dispose(),Qt.dispose(),D.dispose(),Mt.dispose(),J.dispose(),J.removeEventListener("sessionstart",At),J.removeEventListener("sessionend",te),Gt.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let E=Vt.autoReset,k=tt.enabled,X=tt.autoUpdate,Y=tt.needsUpdate,G=tt.type;vt(),Vt.autoReset=E,tt.enabled=k,tt.autoUpdate=X,tt.needsUpdate=Y,tt.type=G}function yt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Zt(E){let k=E.target;k.removeEventListener("dispose",Zt),ve(k)}function ve(E){$e(E),Tt.remove(E)}function $e(E){let k=Tt.get(E).programs;k!==void 0&&(k.forEach(function(X){Mt.releaseProgram(X)}),E.isShaderMaterial&&Mt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,X,Y,G,mt){k===null&&(k=Ht);let xt=G.isMesh&&G.matrixWorld.determinant()<0,wt=si(E,k,X,Y,G);dt.setMaterial(Y,xt);let Dt=X.index,$t=1;if(Y.wireframe===!0){if(Dt=nt.getWireframeAttribute(X),Dt===void 0)return;$t=2}let ee=X.drawRange,Ft=X.attributes.position,ie=ee.start*$t,ye=(ee.start+ee.count)*$t;mt!==null&&(ie=Math.max(ie,mt.start*$t),ye=Math.min(ye,(mt.start+mt.count)*$t)),Dt!==null?(ie=Math.max(ie,0),ye=Math.min(ye,Dt.count)):Ft!=null&&(ie=Math.max(ie,0),ye=Math.min(ye,Ft.count));let Se=ye-ie;if(Se<0||Se===1/0)return;Qt.setup(G,Y,wt,X,Dt);let on,be=ut;if(Dt!==null&&(on=Q.get(Dt),be=zt,be.setIndex(on)),G.isMesh)Y.wireframe===!0?(dt.setLineWidth(Y.wireframeLinewidth*it()),be.setMode(I.LINES)):be.setMode(I.TRIANGLES);else if(G.isLine){let qt=Y.linewidth;qt===void 0&&(qt=1),dt.setLineWidth(qt*it()),G.isLineSegments?be.setMode(I.LINES):G.isLineLoop?be.setMode(I.LINE_LOOP):be.setMode(I.LINE_STRIP)}else G.isPoints?be.setMode(I.POINTS):G.isSprite&&be.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)be.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qt=G._multiDrawStarts,hr=G._multiDrawCounts,we=G._multiDrawCount,Ii=Dt?Q.get(Dt).bytesPerElement:1,co=Tt.get(Y).currentProgram.getUniforms();for(let oi=0;oi<we;oi++)co.setValue(I,"_gl_DrawID",oi),be.render(qt[oi]/Ii,hr[oi])}else if(G.isInstancedMesh)be.renderInstances(ie,Se,G.count);else if(X.isInstancedBufferGeometry){let qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,hr=Math.min(X.instanceCount,qt);be.renderInstances(ie,Se,hr)}else be.render(ie,Se)};function Pt(E,k,X){E.transparent===!0&&E.side===Kn&&E.forceSinglePass===!1?(E.side=Pn,E.needsUpdate=!0,Re(E,k,X),E.side=jr,E.needsUpdate=!0,Re(E,k,X),E.side=Kn):Re(E,k,X)}this.compile=function(E,k,X=null){X===null&&(X=E),m=ht.get(X),m.init(k),v.push(m),X.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),E!==X&&E.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let Y=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let xt=0;xt<mt.length;xt++){let wt=mt[xt];Pt(wt,X,G),Y.add(wt)}else Pt(mt,X,G),Y.add(mt)}),v.pop(),m=null,Y},this.compileAsync=function(E,k,X=null){let Y=this.compile(E,k,X);return new Promise(G=>{function mt(){if(Y.forEach(function(xt){Tt.get(xt).currentProgram.isReady()&&Y.delete(xt)}),Y.size===0){G(E);return}setTimeout(mt,10)}lt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let kt=null;function se(E){kt&&kt(E)}function At(){Gt.stop()}function te(){Gt.start()}let Gt=new Q0;Gt.setAnimationLoop(se),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(E){kt=E,J.setAnimationLoop(E),E===null?Gt.stop():Gt.start()},J.addEventListener("sessionstart",At),J.addEventListener("sessionend",te),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(k),k=J.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,k,A),m=ht.get(E,v.length),m.init(k),v.push(m),It.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(It),bt=this.localClippingEnabled,ot=Z.init(this.clippingPlanes,bt),g=F.get(E,y.length),g.init(),y.push(g),J.enabled===!0&&J.isPresenting===!0){let mt=x.xr.getDepthSensingMesh();mt!==null&&Jt(mt,k,-1/0,x.sortObjects)}Jt(E,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(at,L),rt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,rt&&_t.addToRenderList(g,E),this.info.render.frame++,ot===!0&&Z.beginShadows();let X=m.state.shadowsArray;tt.render(X,E,k),ot===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,G=g.transmissive;if(m.setupLights(),k.isArrayCamera){let mt=k.cameras;if(G.length>0)for(let xt=0,wt=mt.length;xt<wt;xt++){let Dt=mt[xt];he(Y,G,E,Dt)}rt&&_t.render(E);for(let xt=0,wt=mt.length;xt<wt;xt++){let Dt=mt[xt];tn(g,E,Dt,Dt.viewport)}}else G.length>0&&he(Y,G,E,k),rt&&_t.render(E),tn(g,E,k);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(x,E,k),Qt.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],ot===!0&&Z.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Jt(E,k,X,Y){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){Y&&Bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(It);let xt=j.update(E),wt=E.material;wt.visible&&g.push(E,xt,wt,X,Bt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let xt=j.update(E),wt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Bt.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Bt.copy(xt.boundingSphere.center)),Bt.applyMatrix4(E.matrixWorld).applyMatrix4(It)),Array.isArray(wt)){let Dt=xt.groups;for(let $t=0,ee=Dt.length;$t<ee;$t++){let Ft=Dt[$t],ie=wt[Ft.materialIndex];ie&&ie.visible&&g.push(E,xt,ie,X,Bt.z,Ft)}}else wt.visible&&g.push(E,xt,wt,X,Bt.z,null)}}let mt=E.children;for(let xt=0,wt=mt.length;xt<wt;xt++)Jt(mt[xt],k,X,Y)}function tn(E,k,X,Y){let G=E.opaque,mt=E.transmissive,xt=E.transparent;m.setupLightsView(X),ot===!0&&Z.setGlobalState(x.clippingPlanes,X),Y&&dt.viewport(P.copy(Y)),G.length>0&&De(G,k,X),mt.length>0&&De(mt,k,X),xt.length>0&&De(xt,k,X),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function he(E,k,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Qn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Ar:Sr,minFilter:Ni,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let mt=m.state.transmissionRenderTarget[Y.id],xt=Y.viewport||P;mt.setSize(xt.z,xt.w);let wt=x.getRenderTarget();x.setRenderTarget(mt),x.getClearColor(z),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),rt&&_t.render(X);let Dt=x.toneMapping;x.toneMapping=Kr;let $t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),ot===!0&&Z.setGlobalState(x.clippingPlanes,Y),De(E,X,Y),R.updateMultisampleRenderTarget(mt),R.updateRenderTargetMipmap(mt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Ft=0,ie=k.length;Ft<ie;Ft++){let ye=k[Ft],Se=ye.object,on=ye.geometry,be=ye.material,qt=ye.group;if(be.side===Kn&&Se.layers.test(Y.layers)){let hr=be.side;be.side=Pn,be.needsUpdate=!0,un(Se,X,Y,on,be,qt),be.side=hr,be.needsUpdate=!0,ee=!0}}ee===!0&&(R.updateMultisampleRenderTarget(mt),R.updateRenderTargetMipmap(mt))}x.setRenderTarget(wt),x.setClearColor(z,q),$t!==void 0&&(Y.viewport=$t),x.toneMapping=Dt}function De(E,k,X){let Y=k.isScene===!0?k.overrideMaterial:null;for(let G=0,mt=E.length;G<mt;G++){let xt=E[G],wt=xt.object,Dt=xt.geometry,$t=Y===null?xt.material:Y,ee=xt.group;wt.layers.test(X.layers)&&un(wt,k,X,Dt,$t,ee)}}function un(E,k,X,Y,G,mt){E.onBeforeRender(x,k,X,Y,G,mt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(x,k,X,Y,E,mt),G.transparent===!0&&G.side===Kn&&G.forceSinglePass===!1?(G.side=Pn,G.needsUpdate=!0,x.renderBufferDirect(X,k,Y,G,E,mt),G.side=jr,G.needsUpdate=!0,x.renderBufferDirect(X,k,Y,G,E,mt),G.side=Kn):x.renderBufferDirect(X,k,Y,G,E,mt),E.onAfterRender(x,k,X,Y,G,mt)}function Re(E,k,X){k.isScene!==!0&&(k=Ht);let Y=Tt.get(E),G=m.state.lights,mt=m.state.shadowsArray,xt=G.state.version,wt=Mt.getParameters(E,G.state,mt,k,X),Dt=Mt.getProgramCacheKey(wt),$t=Y.programs;Y.environment=E.isMeshStandardMaterial?k.environment:null,Y.fog=k.fog,Y.envMap=(E.isMeshStandardMaterial?W:T).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,$t===void 0&&(E.addEventListener("dispose",Zt),$t=new Map,Y.programs=$t);let ee=$t.get(Dt);if(ee!==void 0){if(Y.currentProgram===ee&&Y.lightsStateVersion===xt)return Me(E,wt),ee}else wt.uniforms=Mt.getUniforms(E),E.onBeforeCompile(wt,x),ee=Mt.acquireProgram(wt,Dt),$t.set(Dt,ee),Y.uniforms=wt.uniforms;let Ft=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=Z.uniform),Me(E,wt),Y.needsLights=Bn(E),Y.lightsStateVersion=xt,Y.needsLights&&(Ft.ambientLightColor.value=G.state.ambient,Ft.lightProbe.value=G.state.probe,Ft.directionalLights.value=G.state.directional,Ft.directionalLightShadows.value=G.state.directionalShadow,Ft.spotLights.value=G.state.spot,Ft.spotLightShadows.value=G.state.spotShadow,Ft.rectAreaLights.value=G.state.rectArea,Ft.ltc_1.value=G.state.rectAreaLTC1,Ft.ltc_2.value=G.state.rectAreaLTC2,Ft.pointLights.value=G.state.point,Ft.pointLightShadows.value=G.state.pointShadow,Ft.hemisphereLights.value=G.state.hemi,Ft.directionalShadowMap.value=G.state.directionalShadowMap,Ft.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ft.spotShadowMap.value=G.state.spotShadowMap,Ft.spotLightMatrix.value=G.state.spotLightMatrix,Ft.spotLightMap.value=G.state.spotLightMap,Ft.pointShadowMap.value=G.state.pointShadowMap,Ft.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=ee,Y.uniformsList=null,ee}function Pe(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=No.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Me(E,k){let X=Tt.get(E);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function si(E,k,X,Y,G){k.isScene!==!0&&(k=Ht),R.resetTextureUnits();let mt=k.fog,xt=Y.isMeshStandardMaterial?k.environment:null,wt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Zo,Dt=(Y.isMeshStandardMaterial?W:T).get(Y.envMap||xt),$t=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,ye=!!X.morphAttributes.color,Se=Kr;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=x.toneMapping);let on=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,be=on!==void 0?on.length:0,qt=Tt.get(Y),hr=m.state.lights;if(ot===!0&&(bt===!0||E!==M)){let gi=E===M&&Y.id===S;Z.setState(Y,E,gi)}let we=!1;Y.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==hr.state.version||qt.outputColorSpace!==wt||G.isBatchedMesh&&qt.batching===!1||!G.isBatchedMesh&&qt.batching===!0||G.isBatchedMesh&&qt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qt.instancing===!1||!G.isInstancedMesh&&qt.instancing===!0||G.isSkinnedMesh&&qt.skinning===!1||!G.isSkinnedMesh&&qt.skinning===!0||G.isInstancedMesh&&qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qt.instancingMorph===!1&&G.morphTexture!==null||qt.envMap!==Dt||Y.fog===!0&&qt.fog!==mt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==Z.numPlanes||qt.numIntersection!==Z.numIntersection)||qt.vertexAlphas!==$t||qt.vertexTangents!==ee||qt.morphTargets!==Ft||qt.morphNormals!==ie||qt.morphColors!==ye||qt.toneMapping!==Se||qt.morphTargetsCount!==be)&&(we=!0):(we=!0,qt.__version=Y.version);let Ii=qt.currentProgram;we===!0&&(Ii=Re(Y,k,G));let co=!1,oi=!1,Sa=!1,Oe=Ii.getUniforms(),Hi=qt.uniforms;if(dt.useProgram(Ii.program)&&(co=!0,oi=!0,Sa=!0),Y.id!==S&&(S=Y.id,oi=!0),co||M!==E){dt.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),ey(ct),ny(ct),Oe.setValue(I,"projectionMatrix",ct)):Oe.setValue(I,"projectionMatrix",E.projectionMatrix),Oe.setValue(I,"viewMatrix",E.matrixWorldInverse);let kr=Oe.map.cameraPosition;kr!==void 0&&kr.setValue(I,Lt.setFromMatrixPosition(E.matrixWorld)),B.logarithmicDepthBuffer&&Oe.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Oe.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,oi=!0,Sa=!0)}if(G.isSkinnedMesh){Oe.setOptional(I,G,"bindMatrix"),Oe.setOptional(I,G,"bindMatrixInverse");let gi=G.skeleton;gi&&(gi.boneTexture===null&&gi.computeBoneTexture(),Oe.setValue(I,"boneTexture",gi.boneTexture,R))}G.isBatchedMesh&&(Oe.setOptional(I,G,"batchingTexture"),Oe.setValue(I,"batchingTexture",G._matricesTexture,R),Oe.setOptional(I,G,"batchingIdTexture"),Oe.setValue(I,"batchingIdTexture",G._indirectTexture,R),Oe.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&Oe.setValue(I,"batchingColorTexture",G._colorsTexture,R));let ba=X.morphAttributes;if((ba.position!==void 0||ba.normal!==void 0||ba.color!==void 0)&&Et.update(G,X,Ii),(oi||qt.receiveShadow!==G.receiveShadow)&&(qt.receiveShadow=G.receiveShadow,Oe.setValue(I,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Hi.envMap.value=Dt,Hi.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&k.environment!==null&&(Hi.envMapIntensity.value=k.environmentIntensity),oi&&(Oe.setValue(I,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&Ne(Hi,Sa),mt&&Y.fog===!0&&gt.refreshFogUniforms(Hi,mt),gt.refreshMaterialUniforms(Hi,Y,H,$,m.state.transmissionRenderTarget[E.id]),No.upload(I,Pe(qt),Hi,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(No.upload(I,Pe(qt),Hi,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Oe.setValue(I,"center",G.center),Oe.setValue(I,"modelViewMatrix",G.modelViewMatrix),Oe.setValue(I,"normalMatrix",G.normalMatrix),Oe.setValue(I,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let gi=Y.uniformsGroups;for(let kr=0,Vr=gi.length;kr<Vr;kr++){let wm=gi[kr];D.update(wm,Ii),D.bind(wm,Ii)}}return Ii}function Ne(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Bn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,k,X){Tt.get(E.texture).__webglTexture=k,Tt.get(E.depthTexture).__webglTexture=X;let Y=Tt.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){let X=Tt.get(E);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,X=0){A=E,b=k,w=X;let Y=!0,G=null,mt=!1,xt=!1;if(E){let Dt=Tt.get(E);if(Dt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(I.FRAMEBUFFER,null),Y=!1;else if(Dt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Dt.__hasExternalTextures)R.rebindTextures(E,Tt.get(E.texture).__webglTexture,Tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ft=E.depthTexture;if(Dt.__boundDepthTexture!==Ft){if(Ft!==null&&Tt.has(Ft)&&(E.width!==Ft.image.width||E.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let $t=E.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(xt=!0);let ee=Tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ee[k])?G=ee[k][X]:G=ee[k],mt=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?G=Tt.get(E).__webglMultisampledFramebuffer:Array.isArray(ee)?G=ee[X]:G=ee,P.copy(E.viewport),N.copy(E.scissor),O=E.scissorTest}else P.copy(ft).multiplyScalar(H).floor(),N.copy(Ut).multiplyScalar(H).floor(),O=Kt;if(dt.bindFramebuffer(I.FRAMEBUFFER,G)&&Y&&dt.drawBuffers(E,G),dt.viewport(P),dt.scissor(N),dt.setScissorTest(O),mt){let Dt=Tt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Dt.__webglTexture,X)}else if(xt){let Dt=Tt.get(E.texture),$t=k||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.__webglTexture,X||0,$t)}S=-1},this.readRenderTargetPixels=function(E,k,X,Y,G,mt,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt){dt.bindFramebuffer(I.FRAMEBUFFER,wt);try{let Dt=E.texture,$t=Dt.format,ee=Dt.type;if(!B.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Y&&X>=0&&X<=E.height-G&&I.readPixels(k,X,Y,G,Xt.convert($t),Xt.convert(ee),mt)}finally{let Dt=A!==null?Tt.get(A).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,k,X,Y,G,mt,xt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(wt=wt[xt]),wt){let Dt=E.texture,$t=Dt.format,ee=Dt.type;if(!B.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-Y&&X>=0&&X<=E.height-G){dt.bindFramebuffer(I.FRAMEBUFFER,wt);let Ft=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.bufferData(I.PIXEL_PACK_BUFFER,mt.byteLength,I.STREAM_READ),I.readPixels(k,X,Y,G,Xt.convert($t),Xt.convert(ee),0);let ie=A!==null?Tt.get(A).__webglFramebuffer:null;dt.bindFramebuffer(I.FRAMEBUFFER,ie);let ye=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ty(I,ye,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ft),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,mt),I.deleteBuffer(Ft),I.deleteSync(ye),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,X=0){E.isTexture!==!0&&(Da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-X),G=Math.floor(E.image.width*Y),mt=Math.floor(E.image.height*Y),xt=k!==null?k.x:0,wt=k!==null?k.y:0;R.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,xt,wt,G,mt),dt.unbindTexture()},this.copyTextureToTexture=function(E,k,X=null,Y=null,G=0){E.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],k=arguments[2],G=arguments[3]||0,X=null);let mt,xt,wt,Dt,$t,ee,Ft,ie,ye,Se=E.isCompressedTexture?E.mipmaps[G]:E.image;X!==null?(mt=X.max.x-X.min.x,xt=X.max.y-X.min.y,wt=X.isBox3?X.max.z-X.min.z:1,Dt=X.min.x,$t=X.min.y,ee=X.isBox3?X.min.z:0):(mt=Se.width,xt=Se.height,wt=Se.depth||1,Dt=0,$t=0,ee=0),Y!==null?(Ft=Y.x,ie=Y.y,ye=Y.z):(Ft=0,ie=0,ye=0);let on=Xt.convert(k.format),be=Xt.convert(k.type),qt;k.isData3DTexture?(R.setTexture3D(k,0),qt=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(R.setTexture2DArray(k,0),qt=I.TEXTURE_2D_ARRAY):(R.setTexture2D(k,0),qt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);let hr=I.getParameter(I.UNPACK_ROW_LENGTH),we=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ii=I.getParameter(I.UNPACK_SKIP_PIXELS),co=I.getParameter(I.UNPACK_SKIP_ROWS),oi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Se.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Se.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),I.pixelStorei(I.UNPACK_SKIP_ROWS,$t),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);let Sa=E.isDataArrayTexture||E.isData3DTexture,Oe=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Hi=Tt.get(E),ba=Tt.get(k),gi=Tt.get(Hi.__renderTarget),kr=Tt.get(ba.__renderTarget);dt.bindFramebuffer(I.READ_FRAMEBUFFER,gi.__webglFramebuffer),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,kr.__webglFramebuffer);for(let Vr=0;Vr<wt;Vr++)Sa&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(E).__webglTexture,G,ee+Vr),E.isDepthTexture?(Oe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(k).__webglTexture,G,ye+Vr),I.blitFramebuffer(Dt,$t,mt,xt,Ft,ie,mt,xt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Oe?I.copyTexSubImage3D(qt,G,Ft,ie,ye+Vr,Dt,$t,mt,xt):I.copyTexSubImage2D(qt,G,Ft,ie,ye+Vr,Dt,$t,mt,xt);dt.bindFramebuffer(I.READ_FRAMEBUFFER,null),dt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Oe?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(qt,G,Ft,ie,ye,mt,xt,wt,on,be,Se.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(qt,G,Ft,ie,ye,mt,xt,wt,on,Se.data):I.texSubImage3D(qt,G,Ft,ie,ye,mt,xt,wt,on,be,Se):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,G,Ft,ie,mt,xt,on,be,Se.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,G,Ft,ie,Se.width,Se.height,on,Se.data):I.texSubImage2D(I.TEXTURE_2D,G,Ft,ie,mt,xt,on,be,Se);I.pixelStorei(I.UNPACK_ROW_LENGTH,hr),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,we),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ii),I.pixelStorei(I.UNPACK_SKIP_ROWS,co),I.pixelStorei(I.UNPACK_SKIP_IMAGES,oi),G===0&&k.generateMipmaps&&I.generateMipmap(qt),dt.unbindTexture()},this.copyTextureToTexture3D=function(E,k,X=null,Y=null,G=0){return E.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],k=arguments[3],G=arguments[4]||0),Da('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,X,Y,G)},this.initRenderTarget=function(E){Tt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){b=0,w=0,A=null,dt.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Wc=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vn=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Of,this.updateRanges=[],this.version=0,this.uuid=yr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new U,Ha=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ce(e,this.array),n=Ce(n,this.array),i=Ce(i,this.array),s=Ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wa=class extends wr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},To,Ca=new U,Eo=new U,Ao=new U,Co=new st,Ra=new st,rg=new Ie,vc=new U,Pa=new U,yc=new U,b0=new st,Xu=new st,w0=new st,qc=class extends Je{constructor(t=new Wa){if(super(),this.isSprite=!0,this.type="Sprite",To===void 0){To=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xc(e,5);To.setIndex([0,1,2,0,2,3]),To.setAttribute("position",new Ha(n,3,0,!1)),To.setAttribute("uv",new Ha(n,2,3,!1))}this.geometry=To,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Eo.setFromMatrixScale(this.matrixWorld),rg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ao.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Eo.multiplyScalar(-Ao.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Mc(vc.set(-.5,-.5,0),Ao,o,Eo,i,s),Mc(Pa.set(.5,-.5,0),Ao,o,Eo,i,s),Mc(yc.set(.5,.5,0),Ao,o,Eo,i,s),b0.set(0,0),Xu.set(1,0),w0.set(1,1);let a=t.ray.intersectTriangle(vc,Pa,yc,!1,Ca);if(a===null&&(Mc(Pa.set(-.5,.5,0),Ao,o,Eo,i,s),Xu.set(0,1),a=t.ray.intersectTriangle(vc,yc,Pa,!1,Ca),a===null))return;let l=t.ray.origin.distanceTo(Ca);l<t.near||l>t.far||e.push({distance:l,point:Ca.clone(),uv:$r.getInterpolation(Ca,vc,Pa,yc,b0,Xu,w0,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Mc(r,t,e,n,i,s){Co.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Ra.x=s*Co.x-i*Co.y,Ra.y=i*Co.x+s*Co.y):Ra.copy(Co),r.copy(t),r.x+=Ra.x,r.y+=Ra.y,r.applyMatrix4(rg)}var Xa=class extends jn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=ci,h=ci,f,d){super(null,o,a,l,c,h,i,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends Ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ro=new Ie,T0=new Ie,Sc=[],E0=new br,Jb=new Ie,Ia=new ne,La=new Fi,Tr=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new br),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ro),E0.copy(t.boundingBox).applyMatrix4(Ro),this.boundingBox.union(E0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ro),La.copy(t.boundingSphere).applyMatrix4(Ro),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(n),t.ray.intersectsSphere(La)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ro),T0.multiplyMatrices(n,Ro),Ia.matrixWorld=T0,Ia.raycast(t,Sc);for(let o=0,a=Sc.length;o<a;o++){let l=Sc[o];l.instanceId=s,l.object=this,e.push(l)}Sc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xa(new Float32Array(i*this.count),i,this.count,Cd,qi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Bi=class extends jn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,u=(o-h)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new st:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,i=[],s=[],o=[],a=new U,l=new Ie;for(let u=0;u<=t;u++){let p=u/t;i[u]=this.getTangentAt(p,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xn(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(xn(s[0].dot(s[t]),-1,1));u/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qa=class extends yi{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},td=class extends qa{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dd(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,i(o,a,d,u)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var bc=new U,qu=new Dd,Yu=new Dd,Zu=new Dd,Ya=class extends yi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(bc.subVectors(i[0],i[1]).add(i[0]),c=bc);let f=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(bc.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=bc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),qu.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,_,g),Yu.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,_,g),Zu.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(qu.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Yu.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Zu.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(qu.calc(l),Yu.calc(l),Zu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function A0(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Kb(r,t){let e=1-r;return e*e*t}function jb(r,t){return 2*(1-r)*r*t}function Qb(r,t){return r*r*t}function Oa(r,t,e,n){return Kb(r,t)+jb(r,e)+Qb(r,n)}function tw(r,t){let e=1-r;return e*e*e*t}function ew(r,t){let e=1-r;return 3*e*e*r*t}function nw(r,t){return 3*(1-r)*r*r*t}function iw(r,t){return r*r*r*t}function Fa(r,t,e,n,i){return tw(r,t)+ew(r,e)+nw(r,n)+iw(r,i)}var Yc=class extends yi{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Fa(t,i.x,s.x,o.x,a.x),Fa(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ed=class extends yi{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Fa(t,i.x,s.x,o.x,a.x),Fa(t,i.y,s.y,o.y,a.y),Fa(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zc=class extends yi{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nd=class extends yi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends yi{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Oa(t,i.x,s.x,o.x),Oa(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends yi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Oa(t,i.x,s.x,o.x),Oa(t,i.y,s.y,o.y),Oa(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(A0(a,l.x,c.x,h.x,f.x),A0(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:td,CatmullRomCurve3:Ya,CubicBezierCurve:Yc,CubicBezierCurve3:ed,EllipseCurve:qa,LineCurve:Zc,LineCurve3:nd,QuadraticBezierCurve:$c,QuadraticBezierCurve3:Jc,SplineCurve:Kc}),id=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new jc[i.type]().fromJSON(i))}return this}},Za=class extends id{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zc(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new $c(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Yc(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Kc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new qa(t,e,n,i,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xo=class r extends Ge{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=xn(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,f=new U,d=new st,u=new U,p=new U,_=new U,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-g,u.z=m*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(p)}for(let y=0;y<=e;y++){let v=n+y*h*i,x=Math.sin(v),C=Math.cos(v);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*x,f.y=t[b].y,f.z=t[b].x*C,o.push(f.x,f.y,f.z),d.x=y/e,d.y=b/(t.length-1),a.push(d.x,d.y);let w=l[3*b+0]*x,A=l[3*b+1],S=l[3*b+0]*C;c.push(w,A,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let x=v+y*t.length,C=x,b=x+t.length,w=x+t.length+1,A=x+1;s.push(C,b,A),s.push(w,A,b)}this.setIndex(s),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},Qc=class r extends Xo{constructor(t=1,e=1,n=4,i=8){let s=new Za;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},th=class r extends Ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new U,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qo=class r extends Ge{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],d=[],u=[],p=0,_=[],g=n/2,m=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(u,2));function y(){let x=new U,C=new U,b=0,w=(e-t)/n;for(let A=0;A<=s;A++){let S=[],M=A/s,P=M*(e-t)+t;for(let N=0;N<=i;N++){let O=N/i,z=O*l+a,q=Math.sin(z),V=Math.cos(z);C.x=P*q,C.y=-M*n+g,C.z=P*V,f.push(C.x,C.y,C.z),x.set(q,w,V).normalize(),d.push(x.x,x.y,x.z),u.push(O,1-M),S.push(p++)}_.push(S)}for(let A=0;A<i;A++)for(let S=0;S<s;S++){let M=_[S][A],P=_[S+1][A],N=_[S+1][A+1],O=_[S][A+1];(t>0||S!==0)&&(h.push(M,P,O),b+=3),(e>0||S!==s-1)&&(h.push(P,N,O),b+=3)}c.addGroup(m,b,0),m+=b}function v(x){let C=p,b=new st,w=new U,A=0,S=x===!0?t:e,M=x===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),p++;let P=p;for(let N=0;N<=i;N++){let z=N/i*l+a,q=Math.cos(z),V=Math.sin(z);w.x=S*V,w.y=g*M,w.z=S*q,f.push(w.x,w.y,w.z),d.push(0,M,0),b.x=q*.5+.5,b.y=V*.5*M+.5,u.push(b.x,b.y),p++}for(let N=0;N<i;N++){let O=C+N,z=P+N;x===!0?h.push(z,z+1,O):h.push(z+1,z,O),A+=3}c.addGroup(m,A,x===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rd=class r extends Ge{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(s.slice(),3)),this.setAttribute("uv",new le(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new U,x=new U,C=new U;for(let b=0;b<e.length;b+=3)u(e[b+0],v),u(e[b+1],x),u(e[b+2],C),l(v,x,C,y)}function l(y,v,x,C){let b=C+1,w=[];for(let A=0;A<=b;A++){w[A]=[];let S=y.clone().lerp(x,A/b),M=v.clone().lerp(x,A/b),P=b-A;for(let N=0;N<=P;N++)N===0&&A===b?w[A][N]=S:w[A][N]=S.clone().lerp(M,N/P)}for(let A=0;A<b;A++)for(let S=0;S<2*(b-A)-1;S++){let M=Math.floor(S/2);S%2===0?(d(w[A][M+1]),d(w[A+1][M]),d(w[A][M])):(d(w[A][M+1]),d(w[A+1][M+1]),d(w[A+1][M]))}}function c(y){let v=new U;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(y),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function h(){let y=new U;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let x=g(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;o.push(x,1-C)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let v=o[y+0],x=o[y+2],C=o[y+4],b=Math.max(v,x,C),w=Math.min(v,x,C);b>.9&&w<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function u(y,v){let x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function p(){let y=new U,v=new U,x=new U,C=new U,b=new st,w=new st,A=new st;for(let S=0,M=0;S<s.length;S+=9,M+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),C.copy(y).add(v).add(x).divideScalar(3);let P=g(C);_(b,M+0,y,P),_(w,M+2,v,P),_(A,M+4,x,P)}}function _(y,v,x,C){C<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=C/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var $a=class extends Za{constructor(t){super(t),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Za().fromJSON(i))}return this}},rw={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=sg(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,f,d,u;if(n&&(s=cw(r,t,s,e)),r.length>80*e){a=c=r[0],l=h=r[1];for(let p=e;p<i;p+=e)f=r[p],d=r[p+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>h&&(h=d);u=Math.max(c-a,h-l),u=u!==0?32767/u:0}return Ja(s,o,e,a,l,u,0),o}};function sg(r,t,e,n,i){let s,o;if(i===yw(r,t,e,n)>0)for(s=t;s<e;s+=n)o=C0(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=C0(s,r[s],r[s+1],o);return o&&hh(o,o.next)&&(ja(o),o=o.next),o}function Cs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(hh(e,e.next)||Xe(e.prev,e,e.next)===0)){if(ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ja(r,t,e,n,i,s,o){if(!r)return;!o&&s&&pw(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?ow(r,n,i,s):sw(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),ja(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=aw(Cs(r),t,e),Ja(r,t,e,n,i,s,2)):o===2&&lw(r,t,e,n,i,s):Ja(Cs(r),t,e,n,i,s,1);break}}}function sw(r){let t=r.prev,e=r,n=r.next;if(Xe(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,f=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,u=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Io(i,a,s,l,o,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ow(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Xe(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,f=s.y,d=o.y,u=a<l?a<c?a:c:l<c?l:c,p=h<f?h<d?h:d:f<d?f:d,_=a>l?a>c?a:c:l>c?l:c,g=h>f?h>d?h:d:f>d?f:d,m=sd(u,p,t,e,n),y=sd(_,g,t,e,n),v=r.prevZ,x=r.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=u&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Io(a,h,l,f,c,d,v.x,v.y)&&Xe(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=u&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Io(a,h,l,f,c,d,x.x,x.y)&&Xe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=u&&v.x<=_&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Io(a,h,l,f,c,d,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=u&&x.x<=_&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Io(a,h,l,f,c,d,x.x,x.y)&&Xe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function aw(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!hh(i,s)&&og(i,n,n.next,s)&&Ka(i,s)&&Ka(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),ja(n),ja(n.next),n=r=s),n=n.next}while(n!==r);return Cs(n)}function lw(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_w(o,a)){let l=ag(o,a);o=Cs(o,o.next),l=Cs(l,l.next),Ja(o,t,e,n,i,s,0),Ja(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function cw(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=sg(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(gw(c));for(i.sort(hw),s=0;s<i.length;s++)e=uw(i[s],e);return e}function hw(r,t){return r.x-t.x}function uw(r,t){let e=fw(r,t);if(!e)return t;let n=ag(e,r);return Cs(n,n.next),Cs(e,e.next)}function fw(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=s&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,f;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Io(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(s-e.x),Ka(e,r)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&dw(i,e)))&&(i=e,h=f)),e=e.next;while(e!==a);return i}function dw(r,t){return Xe(r.prev,r,t.prev)<0&&Xe(t.next,r,r.next)<0}function pw(r,t,e,n){let i=r;do i.z===0&&(i.z=sd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,mw(i)}function mw(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function sd(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function gw(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Io(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function _w(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!xw(r,t)&&(Ka(r,t)&&Ka(t,r)&&vw(r,t)&&(Xe(r.prev,r,t.prev)||Xe(r,t.prev,t))||hh(r,t)&&Xe(r.prev,r,r.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function hh(r,t){return r.x===t.x&&r.y===t.y}function og(r,t,e,n){let i=Tc(Xe(r,t,e)),s=Tc(Xe(r,t,n)),o=Tc(Xe(e,n,r)),a=Tc(Xe(e,n,t));return!!(i!==s&&o!==a||i===0&&wc(r,e,t)||s===0&&wc(r,n,t)||o===0&&wc(e,r,n)||a===0&&wc(e,t,n))}function wc(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Tc(r){return r>0?1:r<0?-1:0}function xw(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&og(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Ka(r,t){return Xe(r.prev,r,r.next)<0?Xe(r,t,r.next)>=0&&Xe(r,r.prev,t)>=0:Xe(r,t,r.prev)<0||Xe(r,r.next,t)<0}function vw(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function ag(r,t){let e=new od(r.i,r.x,r.y),n=new od(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function C0(r,t,e,n){let i=new od(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ja(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function od(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function yw(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Ba=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];R0(t),P0(n,t);let o=t.length;e.forEach(R0);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,P0(n,e[l]);let a=rw.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function R0(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function P0(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var eh=class r extends Ge{constructor(t=new $a([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new le(i,3)),this.setAttribute("uv",new le(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Mw,v,x=!1,C,b,w,A;m&&(v=m.getSpacedPoints(h),x=!0,d=!1,C=m.computeFrenetFrames(h,!1),b=new U,w=new U,A=new U),d||(g=0,u=0,p=0,_=0);let S=a.extractPoints(c),M=S.shape,P=S.holes;if(!Ba.isClockWise(M)){M=M.reverse();for(let rt=0,it=P.length;rt<it;rt++){let I=P[rt];Ba.isClockWise(I)&&(P[rt]=I.reverse())}}let O=Ba.triangulateShape(M,P),z=M;for(let rt=0,it=P.length;rt<it;rt++){let I=P[rt];M=M.concat(I)}function q(rt,it,I){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(it,I)}let V=M.length,$=O.length;function H(rt,it,I){let Rt,lt,B,dt=rt.x-it.x,Vt=rt.y-it.y,Tt=I.x-rt.x,R=I.y-rt.y,T=dt*dt+Vt*Vt,W=dt*R-Vt*Tt;if(Math.abs(W)>Number.EPSILON){let Q=Math.sqrt(T),nt=Math.sqrt(Tt*Tt+R*R),j=it.x-Vt/Q,Mt=it.y+dt/Q,gt=I.x-R/nt,F=I.y+Tt/nt,ht=((gt-j)*R-(F-Mt)*Tt)/(dt*R-Vt*Tt);Rt=j+dt*ht-rt.x,lt=Mt+Vt*ht-rt.y;let Z=Rt*Rt+lt*lt;if(Z<=2)return new st(Rt,lt);B=Math.sqrt(Z/2)}else{let Q=!1;dt>Number.EPSILON?Tt>Number.EPSILON&&(Q=!0):dt<-Number.EPSILON?Tt<-Number.EPSILON&&(Q=!0):Math.sign(Vt)===Math.sign(R)&&(Q=!0),Q?(Rt=-Vt,lt=dt,B=Math.sqrt(T)):(Rt=dt,lt=Vt,B=Math.sqrt(T/2))}return new st(Rt/B,lt/B)}let at=[];for(let rt=0,it=z.length,I=it-1,Rt=rt+1;rt<it;rt++,I++,Rt++)I===it&&(I=0),Rt===it&&(Rt=0),at[rt]=H(z[rt],z[I],z[Rt]);let L=[],ft,Ut=at.concat();for(let rt=0,it=P.length;rt<it;rt++){let I=P[rt];ft=[];for(let Rt=0,lt=I.length,B=lt-1,dt=Rt+1;Rt<lt;Rt++,B++,dt++)B===lt&&(B=0),dt===lt&&(dt=0),ft[Rt]=H(I[Rt],I[B],I[dt]);L.push(ft),Ut=Ut.concat(ft)}for(let rt=0;rt<g;rt++){let it=rt/g,I=u*Math.cos(it*Math.PI/2),Rt=p*Math.sin(it*Math.PI/2)+_;for(let lt=0,B=z.length;lt<B;lt++){let dt=q(z[lt],at[lt],Rt);ct(dt.x,dt.y,-I)}for(let lt=0,B=P.length;lt<B;lt++){let dt=P[lt];ft=L[lt];for(let Vt=0,Tt=dt.length;Vt<Tt;Vt++){let R=q(dt[Vt],ft[Vt],Rt);ct(R.x,R.y,-I)}}}let Kt=p+_;for(let rt=0;rt<V;rt++){let it=d?q(M[rt],Ut[rt],Kt):M[rt];x?(w.copy(C.normals[0]).multiplyScalar(it.x),b.copy(C.binormals[0]).multiplyScalar(it.y),A.copy(v[0]).add(w).add(b),ct(A.x,A.y,A.z)):ct(it.x,it.y,0)}for(let rt=1;rt<=h;rt++)for(let it=0;it<V;it++){let I=d?q(M[it],Ut[it],Kt):M[it];x?(w.copy(C.normals[rt]).multiplyScalar(I.x),b.copy(C.binormals[rt]).multiplyScalar(I.y),A.copy(v[rt]).add(w).add(b),ct(A.x,A.y,A.z)):ct(I.x,I.y,f/h*rt)}for(let rt=g-1;rt>=0;rt--){let it=rt/g,I=u*Math.cos(it*Math.PI/2),Rt=p*Math.sin(it*Math.PI/2)+_;for(let lt=0,B=z.length;lt<B;lt++){let dt=q(z[lt],at[lt],Rt);ct(dt.x,dt.y,f+I)}for(let lt=0,B=P.length;lt<B;lt++){let dt=P[lt];ft=L[lt];for(let Vt=0,Tt=dt.length;Vt<Tt;Vt++){let R=q(dt[Vt],ft[Vt],Rt);x?ct(R.x,R.y+v[h-1].y,v[h-1].x+I):ct(R.x,R.y,f+I)}}}K(),ot();function K(){let rt=i.length/3;if(d){let it=0,I=V*it;for(let Rt=0;Rt<$;Rt++){let lt=O[Rt];It(lt[2]+I,lt[1]+I,lt[0]+I)}it=h+g*2,I=V*it;for(let Rt=0;Rt<$;Rt++){let lt=O[Rt];It(lt[0]+I,lt[1]+I,lt[2]+I)}}else{for(let it=0;it<$;it++){let I=O[it];It(I[2],I[1],I[0])}for(let it=0;it<$;it++){let I=O[it];It(I[0]+V*h,I[1]+V*h,I[2]+V*h)}}n.addGroup(rt,i.length/3-rt,0)}function ot(){let rt=i.length/3,it=0;bt(z,it),it+=z.length;for(let I=0,Rt=P.length;I<Rt;I++){let lt=P[I];bt(lt,it),it+=lt.length}n.addGroup(rt,i.length/3-rt,1)}function bt(rt,it){let I=rt.length;for(;--I>=0;){let Rt=I,lt=I-1;lt<0&&(lt=rt.length-1);for(let B=0,dt=h+g*2;B<dt;B++){let Vt=V*B,Tt=V*(B+1),R=it+Rt+Vt,T=it+lt+Vt,W=it+lt+Tt,Q=it+Rt+Tt;Lt(R,T,W,Q)}}}function ct(rt,it,I){l.push(rt),l.push(it),l.push(I)}function It(rt,it,I){Bt(rt),Bt(it),Bt(I);let Rt=i.length/3,lt=y.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);Ht(lt[0]),Ht(lt[1]),Ht(lt[2])}function Lt(rt,it,I,Rt){Bt(rt),Bt(it),Bt(Rt),Bt(it),Bt(I),Bt(Rt);let lt=i.length/3,B=y.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);Ht(B[0]),Ht(B[1]),Ht(B[3]),Ht(B[1]),Ht(B[2]),Ht(B[3])}function Bt(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function Ht(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sw(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new jc[i.type]().fromJSON(i)),new r(n,t.options)}},Mw={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new st(s,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],p=t[i*3+2],_=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-f),new st(d,1-p),new st(_,1-m)]:[new st(a,1-l),new st(h,1-f),new st(u,1-p),new st(g,1-m)]}};function Sw(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qa=class r extends rd{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var hi=class r extends Ge{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new U,d=new U,u=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],v=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){let b=C/e;f.x=-t*Math.cos(i+b*s)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(i+b*s)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(b+x,1-v),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let v=h[m][y+1],x=h[m][y],C=h[m+1][y],b=h[m+1][y+1];(m!==0||o>0)&&u.push(v,x,b),(m!==n-1||l<Math.PI)&&u.push(x,C,b)}this.setIndex(u),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rs=class r extends Ge{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new U,f=new U,d=new U;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){let _=p/i*s,g=u/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){let _=(i+1)*u+p-1,g=(i+1)*(u-1)+p-1,m=(i+1)*(u-1)+p,y=(i+1)*u+p;o.push(_,g,y),o.push(g,m,y)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var nh=class r extends Ge{constructor(t=new Jc(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new st,h=new U,f=[],d=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(u,2));function _(){for(let v=0;v<e;v++)g(v);g(s===!1?e:0),y(),m()}function g(v){h=t.getPointAt(v/e,h);let x=o.normals[v],C=o.binormals[v];for(let b=0;b<=i;b++){let w=b/i*Math.PI*2,A=Math.sin(w),S=-Math.cos(w);l.x=S*x.x+A*C.x,l.y=S*x.y+A*C.y,l.z=S*x.z+A*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=i;x++){let C=(i+1)*(v-1)+(x-1),b=(i+1)*v+(x-1),w=(i+1)*v+x,A=(i+1)*(v-1)+x;p.push(C,b,A),p.push(b,w,A)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=i;x++)c.x=v/e,c.y=x/i,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new jc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ps=class extends wr{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Nt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var tl=class extends wr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Y0,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Is=class extends tl{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ec(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function bw(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Yo=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ad=class extends Yo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rm,endingEnd:Rm}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pm:s=t,a=2*e-n;break;case Im:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pm:o=t,l=2*n-e;break;case Im:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,v=(-1-u)*g+(1.5+u)*_+.5*p,x=u*g-u*_;for(let C=0;C!==a;++C)s[C]=m*o[h+C]+y*o[c+C]+v*o[l+C]+x*o[f+C];return s}},ld=class extends Yo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},cd=class extends Yo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},zi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ec(e,this.TimeBufferType),this.values=Ec(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ec(t.times,Array),values:Ec(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ld(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ad(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lc:e=this.InterpolantFactoryMethodDiscrete;break;case Nf:e=this.InterpolantFactoryMethodLinear;break;case gu:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lc;case this.InterpolantFactoryMethodLinear:return Nf;case this.InterpolantFactoryMethodSmooth:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&bw(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gu,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Nf;var Ls=class extends zi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Lc;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends zi{};hd.prototype.ValueTypeName="color";var ud=class extends zi{};ud.prototype.ValueTypeName="number";var fd=class extends Yo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Yi.slerpFlat(s,0,o,c-a,o,c,l);return s}},ih=class extends zi{InterpolantFactoryMethodLinear(t){return new fd(this.times,this.values,this.getValueSize(),t)}};ih.prototype.ValueTypeName="quaternion";ih.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends zi{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Lc;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends zi{};dd.prototype.ValueTypeName="vector";var pd=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null}}},ww=new pd,md=class{constructor(t){this.manager=t!==void 0?t:ww,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};md.DEFAULT_MATERIAL_NAME="__DEFAULT";var gd=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var $u=new Ie,I0=new U,L0=new U,_d=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;I0.setFromMatrixPosition(t.matrixWorld),e.position.copy(I0),L0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(L0),e.updateMatrixWorld(),$u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($u)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xd=class extends _d{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends gd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new xd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rh=class extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ud="\\[\\]\\.:\\/",Tw=new RegExp("["+Ud+"]","g"),Nd="[^"+Ud+"]",Ew="[^"+Ud.replace("\\.","")+"]",Aw=/((?:WC+[\/:])*)/.source.replace("WC",Nd),Cw=/(WCOD+)?/.source.replace("WCOD",Ew),Rw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd),Pw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd),Iw=new RegExp("^"+Aw+Cw+Rw+Pw+"$"),Lw=["material","materials","bones","map"],vd=class{constructor(t,e,n){let i=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tw,"")}static parseTrackName(t){let e=Iw.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Lw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=vd;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RA=new Float32Array(1);var D0=new Ie,sh=class{constructor(t,e,n=0,i=1/0){this.ray=new Bc(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return D0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(D0),this}intersectObject(t,e=!0,n=[]){return yd(t,this,n,e),n.sort(U0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)yd(t[i],this,n,e);return n.sort(U0),n}};function U0(r,t){return r.distance-t.distance}function yd(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)yd(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Cr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function mg(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var ii={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ko={duration:.5,overwrite:!1,delay:0},tp,In,He,Si=1e8,Ue=1/Si,Hd=Math.PI*2,Dw=Hd/4,Uw=0,gg=Math.sqrt,Nw=Math.cos,Ow=Math.sin,mn=function(t){return typeof t=="string"},Ke=function(t){return typeof t=="function"},Pr=function(t){return typeof t=="number"},yh=function(t){return typeof t>"u"},Qi=function(t){return typeof t=="object"},ni=function(t){return t!==!1},ep=function(){return typeof window<"u"},uh=function(t){return Ke(t)||mn(t)},_g=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ln=Array.isArray,Wd=/(?:-?\.?\d|\.)+/gi,np=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Bs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Od=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ip=/[+-]=-?[.\d]+/,xg=/[^,'"\[\]\s]+/gi,Fw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,qe,Ki,Xd,rp,fi={},mh={},vg,yg=function(t){return(mh=Fs(t,fi))&&Dn},Mh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},ll=function(t,e){return!e&&console.warn(t)},Mg=function(t,e){return t&&(fi[t]=e)&&mh&&(mh[t]=e)||fi},cl=function(){return 0},Bw={suppressEvents:!0,isStart:!0,kill:!1},fh={suppressEvents:!0,kill:!1},zw={suppressEvents:!0},sp={},es=[],qd={},Sg,ti={},Fd={},lg=30,dh=[],op="",ap=function(t){var e=t[0],n,i;if(Qi(e)||Ke(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=dh.length;i--&&!dh[i].targetTest(e););n=dh[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new hp(t[i],n)))||t.splice(i,1);return t},ns=function(t){return t._gsap||ap(bi(t))[0]._gsap},lp=function(t,e,n){return(n=t[e])&&Ke(n)?t[e]():yh(n)&&t.getAttribute&&t.getAttribute(e)||n},Gn=function(t,e){return(t=t.split(",")).forEach(e)||t},je=function(t){return Math.round(t*1e5)/1e5||0},yn=function(t){return Math.round(t*1e7)/1e7||0},zs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},kw=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},gh=function(){var t=es.length,e=es.slice(0),n,i;for(qd={},es.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},bg=function(t,e,n,i){es.length&&!In&&gh(),t.render(e,n,i||In&&e<0&&(t._initted||t._startAt)),es.length&&!In&&gh()},wg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(xg).length<2?e:mn(t)?t.trim():t},Tg=function(t){return t},wi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Vw=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Fs=function(t,e){for(var n in e)t[n]=e[n];return t},cg=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Qi(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},_h=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},sl=function(t){var e=t.parent||qe,n=t.keyframes?Vw(Ln(t.keyframes)):wi;if(ni(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Gw=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Eg=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Sh=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},is=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Us=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Hw=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Yd=function(t,e,n,i){return t._startAt&&(In?t._startAt.revert(fh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Ww=function r(t){return!t||t._ts&&r(t.parent)},hg=function(t){return t._repeat?jo(t._tTime,t=t.duration()+t._rDelay)*t:0},jo=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},xh=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},bh=function(t){return t._end=yn(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ue)||0))},wh=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=yn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),bh(t),n._dirty||Us(n,t)),t},Ag=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=xh(t.rawTime(),e),(!e._dur||fl(0,e.totalDuration(),n)-e._tTime>Ue)&&e.render(n,!0)),Us(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ue}},ji=function(t,e,n,i){return e.parent&&is(e),e._start=yn((Pr(n)?n:n||t!==qe?Mi(t,n,e):t._time)+e._delay),e._end=yn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Eg(t,e,"_first","_last",t._sort?"_start":0),Zd(e)||(t._recent=e),i||Ag(t,e),t._ts<0&&wh(t,t._tTime),t},Cg=function(t,e){return(fi.ScrollTrigger||Mh("scrollTrigger",e))&&fi.ScrollTrigger.create(e,t)},Rg=function(t,e,n,i,s){if(dp(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!In&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Sg!==ei.frame)return es.push(t),t._lazy=[s,i],1},Xw=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Zd=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},qw=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&Xw(t)&&!(!t._initted&&Zd(t))||(t._ts<0||t._dp._ts<0)&&!Zd(t))?0:1,a=t._rDelay,l=0,c,h,f;if(a&&t._repeat&&(l=fl(0,t._tDur,e),h=jo(l,a),t._yoyo&&h&1&&(o=1-o),h!==jo(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||In||i||t._zTime===Ue||!e&&t._zTime){if(!t._initted&&Rg(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?Ue:0),n||(n=e&&!f),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Yd(t,e,n,!0),t._onUpdate&&!n&&ui(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&ui(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&is(t,1),!n&&!In&&(ui(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Yw=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Qo=function(t,e,n,i){var s=t._repeat,o=yn(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:yn(o*(s+1)+t._rDelay*s):o,a>0&&!i&&wh(t,t._tTime=t._tDur*a),t.parent&&bh(t),n||Us(t.parent,t),t},ug=function(t){return t instanceof wn?Us(t):Qo(t,t._dur)},Zw={_start:0,endTime:cl,totalDuration:cl},Mi=function r(t,e,n){var i=t.labels,s=t._recent||Zw,o=t.duration()>=Si?s.endTime(!1):t._dur,a,l,c;return mn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Ln(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},ol=function(t,e,n){var i=Pr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ni(l.vars.inherit)&&l.parent;o.immediateRender=ni(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new nn(e[0],o,e[s+1])},rs=function(t,e){return t||t===0?e(t):e},fl=function(t,e,n){return n<t?t:n>e?e:n},Tn=function(t,e){return!mn(t)||!(e=Fw.exec(t))?"":e[1]},$w=function(t,e,n){return rs(n,function(i){return fl(t,e,i)})},$d=[].slice,Pg=function(t,e){return t&&Qi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Qi(t[0]))&&!t.nodeType&&t!==Ki},Jw=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return mn(i)&&!e||Pg(i,1)?(s=n).push.apply(s,bi(i)):n.push(i)})||n},bi=function(t,e,n){return He&&!e&&He.selector?He.selector(t):mn(t)&&!n&&(Xd||!ta())?$d.call((e||rp).querySelectorAll(t),0):Ln(t)?Jw(t,n):Pg(t)?$d.call(t,0):t?[t]:[]},Jd=function(t){return t=bi(t)[0]||ll("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return bi(e,n.querySelectorAll?n:n===t?ll("Invalid scope")||rp.createElement("div"):t)}},Ig=function(t){return t.sort(function(){return .5-Math.random()})},Lg=function(t){if(Ke(t))return t;var e=Qi(t)?t:{each:t},n=Ns(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,h=i,f=i;return mn(i)?h=f={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],f=i[1]),function(d,u,p){var _=(p||e).length,g=o[_],m,y,v,x,C,b,w,A,S;if(!g){if(S=e.grid==="auto"?0:(e.grid||[1,Si])[1],!S){for(w=-Si;w<(w=p[S++].getBoundingClientRect().left)&&S<_;);S<_&&S--}for(g=o[_]=[],m=l?Math.min(S,_)*h-.5:i%S,y=S===Si?0:l?_*f/S-.5:i/S|0,w=0,A=Si,b=0;b<_;b++)v=b%S-m,x=y-(b/S|0),g[b]=C=c?Math.abs(c==="y"?x:v):gg(v*v+x*x),C>w&&(w=C),C<A&&(A=C);i==="random"&&Ig(g),g.max=w-A,g.min=A,g.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(S>_?_-1:c?c==="y"?_/S:S:Math.max(S,_/S))||0)*(i==="edges"?-1:1),g.b=_<0?s-_:s,g.u=Tn(e.amount||e.each)||0,n=n&&_<0?Vg(n):n}return _=(g[d]-g.min)/g.max||0,yn(g.b+(n?n(_):_)*g.v)+g.u}},Kd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=yn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Pr(n)?0:Tn(n))}},Dg=function(t,e){var n=Ln(t),i,s;return!n&&Qi(t)&&(i=n=t.radius||Si,t.values?(t=bi(t.values),(s=!Pr(t[0]))&&(i*=i)):t=Kd(t.increment)),rs(e,n?Ke(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Si,h=0,f=t.length,d,u;f--;)s?(d=t[f].x-a,u=t[f].y-l,d=d*d+u*u):d=Math.abs(t[f]-a),d<c&&(c=d,h=f);return h=!i||c<=i?t[h]:o,s||h===o||Pr(o)?h:h+Tn(o)}:Kd(t))},Ug=function(t,e,n,i){return rs(Ln(t)?!e:n===!0?!!(n=0):!i,function(){return Ln(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},Kw=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},jw=function(t,e){return function(n){return t(parseFloat(n))+(e||Tn(n))}},Qw=function(t,e,n){return Og(t,e,0,1,n)},Ng=function(t,e,n){return rs(n,function(i){return t[~~e(i)]})},tT=function r(t,e,n){var i=e-t;return Ln(t)?Ng(t,r(0,t.length),e):rs(n,function(s){return(i+(s-t)%i)%i+t})},eT=function r(t,e,n){var i=e-t,s=i*2;return Ln(t)?Ng(t,r(0,t.length-1),e):rs(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},ea=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?xg:Wd),n+=t.substr(e,i-e)+Ug(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},Og=function(t,e,n,i,s){var o=e-t,a=i-n;return rs(s,function(l){return n+((l-t)/o*a||0)})},nT=function r(t,e,n,i){var s=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!s){var o=mn(t),a={},l,c,h,f,d;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Ln(t)&&!Ln(e)){for(h=[],f=t.length,d=f-2,c=1;c<f;c++)h.push(r(t[c-1],t[c]));f--,s=function(p){p*=f;var _=Math.min(d,~~p);return h[_](p-_)},n=e}else i||(t=Fs(Ln(t)?[]:{},t));if(!h){for(l in e)up.call(a,t,l,"get",e[l]);s=function(p){return gp(p,a)||(o?t.p:t)}}}return rs(n,s)},fg=function(t,e,n){var i=t.labels,s=Si,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},ui=function(t,e,n){var i=t.vars,s=i[e],o=He,a=t._ctx,l,c,h;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&es.length&&gh(),a&&(He=a),h=l?s.apply(c,l):s.call(c),He=o,h},il=function(t){return is(t),t.scrollTrigger&&t.scrollTrigger.kill(!!In),t.progress()<1&&ui(t,"onInterrupt"),t},Jo,Fg=[],Bg=function(t){if(t)if(t=!t.name&&t.default||t,ep()||t.headless){var e=t.name,n=Ke(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:cl,render:gp,add:up,kill:xT,modifier:_T,rawVars:0},o={targetTest:0,get:0,getSetter:Th,aliases:{},register:0};if(ta(),t!==i){if(ti[e])return;wi(i,wi(_h(t,s),o)),Fs(i.prototype,Fs(s,_h(t,o))),ti[i.prop=e]=i,t.targetTest&&(dh.push(i),sp[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Mg(e,i),t.register&&t.register(Dn,i,Hn)}else Fg.push(t)},Le=255,rl={aqua:[0,Le,Le],lime:[0,Le,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Le],navy:[0,0,128],white:[Le,Le,Le],olive:[128,128,0],yellow:[Le,Le,0],orange:[Le,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Le,0,0],pink:[Le,192,203],cyan:[0,Le,Le],transparent:[Le,Le,Le,0]},Bd=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Le+.5|0},zg=function(t,e,n){var i=t?Pr(t)?[t>>16,t>>8&Le,t&Le]:0:rl.black,s,o,a,l,c,h,f,d,u,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),rl[t])i=rl[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Le,i&Le,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Le,t&Le]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(Wd),!e)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,i.length>3&&(i[3]*=1),i[0]=Bd(l+1/3,s,o),i[1]=Bd(l,s,o),i[2]=Bd(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(np),n&&i.length<4&&(i[3]=1),i}else i=t.match(Wd)||rl.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Le,o=i[1]/Le,a=i[2]/Le,f=Math.max(s,o,a),d=Math.min(s,o,a),h=(f+d)/2,f===d?l=c=0:(u=f-d,c=h>.5?u/(2-f-d):u/(f+d),l=f===s?(o-a)/u+(o<a?6:0):f===o?(a-s)/u+2:(s-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},kg=function(t){var e=[],n=[],i=-1;return t.split(Rr).forEach(function(s){var o=s.match(Bs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},dg=function(t,e,n){var i="",s=(t+i).match(Rr),o=e?"hsla(":"rgba(",a=0,l,c,h,f;if(!s)return t;if(s=s.map(function(d){return(d=zg(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(h=kg(t),l=n.c,l.join(i)!==h.c.join(i)))for(c=t.replace(Rr,"1").split(Bs),f=c.length-1;a<f;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:n).shift());if(!c)for(c=t.split(Rr),f=c.length-1;a<f;a++)i+=c[a]+s[a];return i+c[f]},Rr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in rl)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),iT=/hsl[a]?\(/,cp=function(t){var e=t.join(" "),n;if(Rr.lastIndex=0,Rr.test(e))return n=iT.test(e),t[1]=dg(t[1],n),t[0]=dg(t[0],n,kg(t[1])),!0},hl,ei=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,h,f,d,u,p=function _(g){var m=r()-i,y=g===!0,v,x,C,b;if((m>t||m<0)&&(n+=m-e),i+=m,C=i-n,v=C-o,(v>0||y)&&(b=++f.frame,d=C-f.time*1e3,f.time=C=C/1e3,o+=v+(v>=s?4:s-v),x=1),y||(l=c(_)),x)for(u=0;u<a.length;u++)a[u](C,d,b,g)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(g){return d/(1e3/(g||60))},wake:function(){vg&&(!Xd&&ep()&&(Ki=Xd=window,rp=Ki.document||{},fi.gsap=Dn,(Ki.gsapVersions||(Ki.gsapVersions=[])).push(Dn.version),yg(mh||Ki.GreenSockGlobals||!Ki.gsap&&Ki||{}),Fg.forEach(Bg)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(g){return setTimeout(g,o-f.time*1e3+1|0)},hl=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),hl=0,c=cl},lagSmoothing:function(g,m){t=g||1/0,e=Math.min(m||33,t)},fps:function(g){s=1e3/(g||240),o=f.time*1e3+s},add:function(g,m,y){var v=m?function(x,C,b,w){g(x,C,b,w),f.remove(v)}:g;return f.remove(g),a[y?"unshift":"push"](v),ta(),v},remove:function(g,m){~(m=a.indexOf(g))&&a.splice(m,1)&&u>=m&&u--},_listeners:a},f})(),ta=function(){return!hl&&ei.wake()},pe={},rT=/^[\d.\-M][\d.\-,\s]/,sT=/["']/g,oT=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(sT,"").trim():+c,i=l.substr(a+1).trim();return e},aT=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},lT=function(t){var e=(t+"").split("("),n=pe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[oT(e[1])]:aT(t).split(",").map(wg)):pe._CE&&rT.test(t)?pe._CE("",t):n},Vg=function(t){return function(e){return 1-t(1-e)}},Gg=function r(t,e){for(var n=t._first,i;n;)n instanceof wn?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},Ns=function(t,e){return t&&(Ke(t)?t:pe[t]||lT(t))||e},ks=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Gn(t,function(a){pe[a]=fi[a]=s,pe[o=a.toLowerCase()]=n;for(var l in s)pe[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=pe[a+"."+l]=s[l]}),s},Hg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},zd=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Hd*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Ow((h-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Hg(a);return s=Hd/s,l.config=function(c,h){return r(t,c,h)},l},kd=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Hg(n);return i.config=function(s){return r(t,s)},i};Gn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;ks(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});pe.Linear.easeNone=pe.none=pe.Linear.easeIn;ks("Elastic",zd("in"),zd("out"),zd());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};ks("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);ks("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});ks("Circ",function(r){return-(gg(1-r*r)-1)});ks("Sine",function(r){return r===1?1:-Nw(r*Dw)+1});ks("Back",kd("in"),kd("out"),kd());pe.SteppedEase=pe.steps=fi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ue;return function(a){return((i*fl(0,o,a)|0)+s)*n}}};Ko.ease=pe["quad.out"];Gn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return op+=r+","+r+"Params,"});var hp=function(t,e){this.id=Uw++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:lp,this.set=e?e.getSetter:Th},ul=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Qo(this,+e.duration,1,1),this.data=e.data,He&&(this._ctx=He,He.data.push(this)),hl||ei.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,Qo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(ta(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(wh(this,n),!s._dp||s.parent||Ag(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ji(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ue||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),bg(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+hg(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+hg(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?jo(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ue?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?xh(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Ue?0:this._rts,this.totalTime(fl(-Math.abs(this._delay),this._tDur,s),i!==!1),bh(this),Hw(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(ta(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ue&&(this._tTime-=Ue)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ji(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ni(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?xh(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=zw);var i=In;return In=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),In=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,ug(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,ug(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Mi(this,n),ni(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ni(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ue:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ue,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ue)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=Ke(n)?n:Tg,a=function(){var c=i.then;i.then=null,Ke(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){il(this)},r})();wi(ul.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ue,_prom:0,_ps:!1,_rts:1});var wn=(function(r){mg(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ni(n.sortChildren),qe&&ji(n.parent||qe,Cr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Cg(Cr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return ol(0,arguments,this),this},e.from=function(i,s,o){return ol(1,arguments,this),this},e.fromTo=function(i,s,o,a){return ol(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,sl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new nn(i,s,Mi(this,o),1),this},e.call=function(i,s,o){return ji(this,nn.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new nn(i,o,Mi(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,h){return o.runBackwards=1,sl(o).immediateRender=ni(o.immediateRender),this.staggerTo(i,s,o,a,l,c,h)},e.staggerFromTo=function(i,s,o,a,l,c,h,f){return a.startAt=o,sl(a).immediateRender=ni(a.immediateRender),this.staggerTo(i,s,a,l,c,h,f)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:yn(i),f=this._zTime<0!=i<0&&(this._initted||!c),d,u,p,_,g,m,y,v,x,C,b,w;if(this!==qe&&h>l&&i>=0&&(h=l),h!==this._tTime||o||f){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),d=h,x=this._start,v=this._ts,m=!v,f&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,o);if(d=yn(h%g),h===l?(_=this._repeat,d=c):(_=~~(h/g),_&&_===h/g&&(d=c,_--),d>c&&(d=c)),C=jo(this._tTime,g),!a&&this._tTime&&C!==_&&this._tTime-C*g-this._dur<=0&&(C=_),b&&_&1&&(d=c-d,w=1),_!==C&&!this._lock){var A=b&&C&1,S=A===(b&&_&1);if(_<C&&(A=!A),a=A?0:h%c?c:h,this._lock=1,this.render(a||(w?0:yn(_*g)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&ui(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=A?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;Gg(this,w)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Yw(this,yn(a),yn(d)),y&&(h-=d-(d=y._start))),this._tTime=h,this._time=d,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&d&&!s&&!_&&(ui(this,"onStart"),this._tTime!==h))return this;if(d>=a&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||d>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,s,o);if(u.render(u._ts>0?(d-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(d-u._start)*u._ts,s,o),d!==this._time||!this._ts&&!m){y=0,p&&(h+=this._zTime=-Ue);break}}u=p}else{u=this._last;for(var M=i<0?i:d;u;){if(p=u._prev,(u._act||M<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(i,s,o);if(u.render(u._ts>0?(M-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(M-u._start)*u._ts,s,o||In&&(u._initted||u._startAt)),d!==this._time||!this._ts&&!m){y=0,p&&(h+=this._zTime=M?-Ue:Ue);break}}u=p}}if(y&&!s&&(this.pause(),y.render(d>=a?0:-Ue)._zTime=d>=a?1:-1,this._ts))return this._start=x,bh(this),this.render(i,s,o);this._onUpdate&&!s&&ui(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&is(this,1),!s&&!(i<0&&!a)&&(h||a||!l)&&(ui(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Pr(s)||(s=Mi(this,s,i)),!(i instanceof ul)){if(Ln(i))return i.forEach(function(a){return o.add(a,s)}),this;if(mn(i))return this.addLabel(i,s);if(Ke(i))i=nn.delayedCall(0,i);else return this}return this!==i?ji(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Si);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof nn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return mn(i)?this.removeLabel(i):Ke(i)?this.killTweensOf(i):(Sh(this,i),i===this._recent&&(this._recent=this._last),Us(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=yn(ei.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Mi(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=nn.delayedCall(0,s||cl,o);return a.data="isPause",this._hasPause=1,ji(this,a,Mi(this,i))},e.removePause=function(i){var s=this._first;for(i=Mi(this,i);s;)s._start===i&&s.data==="isPause"&&is(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)ts!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=bi(i),l=this._first,c=Pr(s),h;l;)l instanceof nn?kw(l._targets,a)&&(c?(!ts||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Mi(o,i),l=s,c=l.startAt,h=l.onStart,f=l.onStartParams,d=l.immediateRender,u,p=nn.to(o,wi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ue,onStart:function(){if(o.pause(),!u){var g=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==g&&Qo(p,g,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,f||[])}},s));return d?p.render(0):p},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,wi({startAt:{time:Mi(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),fg(this,Mi(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),fg(this,Mi(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ue)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Us(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Us(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Si,c,h,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ji(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=h/o._ts,o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Qo(o,o===qe&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(qe._ts&&(bg(qe,xh(i,qe)),Sg=ei.frame),ei.frame>=lg){lg+=ii.autoSleep||120;var s=qe._first;if((!s||!s._ts)&&ii.autoSleep&&ei._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ei.sleep()}}},t})(ul);wi(wn.prototype,{_lock:0,_hasPause:0,_forcing:0});var cT=function(t,e,n,i,s,o,a){var l=new Hn(this._pt,t,e,0,1,mp,null,s),c=0,h=0,f,d,u,p,_,g,m,y;for(l.b=n,l.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=ea(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),d=n.match(Od)||[];f=Od.exec(i);)p=f[0],_=i.substring(c,f.index),u?u=(u+1)%5:_.substr(-5)==="rgba("&&(u=1),p!==d[h++]&&(g=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:g,c:p.charAt(1)==="="?zs(g,p)-g:parseFloat(p)-g,m:u&&u<4?Math.round:0},c=Od.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(ip.test(i)||m)&&(l.e=0),this._pt=l,l},up=function(t,e,n,i,s,o,a,l,c,h){Ke(i)&&(i=i(s||0,t,o));var f=t[e],d=n!=="get"?n:Ke(f)?c?t[e.indexOf("set")||!Ke(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,u=Ke(f)?c?pT:qg:pp,p;if(mn(i)&&(~i.indexOf("random(")&&(i=ea(i)),i.charAt(1)==="="&&(p=zs(d,i)+(Tn(d)||0),(p||p===0)&&(i=p))),!h||d!==i||jd)return!isNaN(d*i)&&i!==""?(p=new Hn(this._pt,t,e,+d||0,i-(d||0),typeof f=="boolean"?gT:Yg,0,u),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!f&&!(e in t)&&Mh(e,i),cT.call(this,t,e,d,i,u,l||ii.stringFilter,c))},hT=function(t,e,n,i,s){if(Ke(t)&&(t=al(t,s,e,n,i)),!Qi(t)||t.style&&t.nodeType||Ln(t)||_g(t))return mn(t)?al(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=al(t[a],s,e,n,i);return o},fp=function(t,e,n,i,s,o){var a,l,c,h;if(ti[t]&&(a=new ti[t]).init(s,a.rawVars?e[t]:hT(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Hn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Jo))for(c=n._ptLookup[n._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},ts,jd,dp=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,f=i.yoyoEase,d=i.keyframes,u=i.autoRevert,p=t._dur,_=t._startAt,g=t._targets,m=t.parent,y=m&&m.data==="nested"?m.vars.targets:g,v=t._overwrite==="auto"&&!tp,x=t.timeline,C,b,w,A,S,M,P,N,O,z,q,V,$;if(x&&(!d||!s)&&(s="none"),t._ease=Ns(s,Ko.ease),t._yEase=f?Vg(Ns(f===!0?s:f,Ko.ease)):0,f&&t._yoyo&&!t._repeat&&(f=t._yEase,t._yEase=t._ease,t._ease=f),t._from=!x&&!!i.runBackwards,!x||d&&!i.stagger){if(N=g[0]?ns(g[0]).harness:0,V=N&&i[N.prop],C=_h(i,sp),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!u?_.render(-1,!0):_.revert(h&&p?fh:Bw),_._lazy=0),o){if(is(t._startAt=nn.set(g,wi({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!_&&ni(l),startAt:null,delay:0,onUpdate:c&&function(){return ui(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(In||!a&&!u)&&t._startAt.revert(fh),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(h&&p&&!_){if(e&&(a=!1),w=wi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ni(l),immediateRender:a,stagger:0,parent:m},C),V&&(w[N.prop]=V),is(t._startAt=nn.set(g,w)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(In?t._startAt.revert(fh):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ue,Ue);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&ni(l)||l&&!p,b=0;b<g.length;b++){if(S=g[b],P=S._gsap||ap(g)[b]._gsap,t._ptLookup[b]=z={},qd[P.id]&&es.length&&gh(),q=y===g?b:y.indexOf(S),N&&(O=new N).init(S,V||C,t,q,y)!==!1&&(t._pt=A=new Hn(t._pt,S,O.name,0,1,O.render,O,0,O.priority),O._props.forEach(function(H){z[H]=A}),O.priority&&(M=1)),!N||V)for(w in C)ti[w]&&(O=fp(w,C,t,q,S,y))?O.priority&&(M=1):z[w]=A=up.call(t,S,w,"get",C[w],q,y,0,i.stringFilter);t._op&&t._op[b]&&t.kill(S,t._op[b]),v&&t._pt&&(ts=t,qe.killTweensOf(S,z,t.globalTime(e)),$=!t.parent,ts=0),t._pt&&l&&(qd[P.id]=1)}M&&_p(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!$,d&&e<=0&&x.render(Si,!0,!0)},uT=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,d,u;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,u=t._targets.length;u--;){if(h=d[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return jd=1,t.vars[e]="+=0",dp(t,a),jd=0,l?ll(e+" not eligible for reset"):1;c.push(h)}for(u=c.length;u--;)f=c[u],h=f._pt||f,h.s=(i||i===0)&&!s?i:h.s+(i||0)+o*h.c,h.c=n-h.s,f.e&&(f.e=je(n)+Tn(f.e)),f.b&&(f.b=h.s+Tn(f.b))},fT=function(t,e){var n=t[0]?ns(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Fs({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},dT=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Ln(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},al=function(t,e,n,i,s){return Ke(t)?t.call(e,n,i,s):mn(t)&&~t.indexOf("random(")?ea(t):t},Wg=op+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Xg={};Gn(Wg+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Xg[r]=1});var nn=(function(r){mg(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:sl(i))||this;var l=a.vars,c=l.duration,h=l.delay,f=l.immediateRender,d=l.stagger,u=l.overwrite,p=l.keyframes,_=l.defaults,g=l.scrollTrigger,m=l.yoyoEase,y=i.parent||qe,v=(Ln(n)||_g(n)?Pr(n[0]):"length"in i)?[n]:bi(n),x,C,b,w,A,S,M,P;if(a._targets=v.length?ap(v):ll("GSAP target "+n+" not found. https://gsap.com",!ii.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,p||d||uh(c)||uh(h)){if(i=a.vars,x=a.timeline=new wn({data:"nested",defaults:_||{},targets:y&&y.data==="nested"?y.vars.targets:v}),x.kill(),x.parent=x._dp=Cr(a),x._start=0,d||uh(c)||uh(h)){if(w=v.length,M=d&&Lg(d),Qi(d))for(A in d)~Wg.indexOf(A)&&(P||(P={}),P[A]=d[A]);for(C=0;C<w;C++)b=_h(i,Xg),b.stagger=0,m&&(b.yoyoEase=m),P&&Fs(b,P),S=v[C],b.duration=+al(c,Cr(a),C,S,v),b.delay=(+al(h,Cr(a),C,S,v)||0)-a._delay,!d&&w===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),x.to(S,b,M?M(C,S,v):0),x._ease=pe.none;x.duration()?c=h=0:a.timeline=0}else if(p){sl(wi(x.vars.defaults,{ease:"none"})),x._ease=Ns(p.ease||i.ease||"none");var N=0,O,z,q;if(Ln(p))p.forEach(function(V){return x.to(v,V,">")}),x.duration();else{b={};for(A in p)A==="ease"||A==="easeEach"||dT(A,p[A],b,p.easeEach);for(A in b)for(O=b[A].sort(function(V,$){return V.t-$.t}),N=0,C=0;C<O.length;C++)z=O[C],q={ease:z.e,duration:(z.t-(C?O[C-1].t:0))/100*c},q[A]=z.v,x.to(v,q,N),N+=q.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return u===!0&&!tp&&(ts=Cr(a),qe.killTweensOf(v),ts=0),ji(y,Cr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(f||!c&&!p&&a._start===yn(y._time)&&ni(f)&&Ww(Cr(a))&&y.data!=="nested")&&(a._tTime=-Ue,a.render(Math.max(0,-h)||0)),g&&Cg(Cr(a),g),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,f=i>l-Ue&&!h?l:i<Ue?0:i,d,u,p,_,g,m,y,v,x;if(!c)qw(this,i,s,o);else if(f!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h){if(d=f,v=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+i,s,o);if(d=yn(f%_),f===l?(p=this._repeat,d=c):(p=~~(f/_),p&&p===yn(f/_)&&(d=c,p--),d>c&&(d=c)),m=this._yoyo&&p&1,m&&(x=this._yEase,d=c-d),g=jo(this._tTime,_),d===a&&!o&&this._initted&&p===g)return this._tTime=f,this;p!==g&&(v&&this._yEase&&Gg(v,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==_&&this._initted&&(this._lock=o=1,this.render(yn(_*p),!0).invalidate()._lock=0))}if(!this._initted){if(Rg(this,h?i:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==g))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(x||this._ease)(d/c),this._from&&(this.ratio=y=1-y),d&&!a&&!s&&!p&&(ui(this,"onStart"),this._tTime!==f))return this;for(u=this._pt;u;)u.r(y,u.d),u=u._next;v&&v.render(i<0?i:v._dur*v._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(h&&Yd(this,i,s,o),ui(this,"onUpdate")),this._repeat&&p!==g&&this.vars.onRepeat&&!s&&this.parent&&ui(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&Yd(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&is(this,1),!s&&!(h&&!a)&&(f||a||m)&&(ui(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){hl||ei.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||dp(this,c),h=this._ease(c/this._dur),uT(this,i,s,o,a,h,c,l)?this.resetTo(i,s,o,a,1):(wh(this,0),this.parent||Eg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?il(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ts&&ts.vars.overwrite!==!0)._first||il(this),this.parent&&o!==this.timeline.totalDuration()&&Qo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?bi(i):a,c=this._ptLookup,h=this._pt,f,d,u,p,_,g,m;if((!s||s==="all")&&Gw(a,l))return s==="all"&&(this._pt=0),il(this);for(f=this._op=this._op||[],s!=="all"&&(mn(s)&&(_={},Gn(s,function(y){return _[y]=1}),s=_),s=fT(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){d=c[m],s==="all"?(f[m]=s,p=d,u={}):(u=f[m]=f[m]||{},p=s);for(_ in p)g=d&&d[_],g&&((!("kill"in g.d)||g.d.kill(_)===!0)&&Sh(this,g,"_pt"),delete d[_]),u!=="all"&&(u[_]=1)}return this._initted&&!this._pt&&h&&il(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return ol(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return ol(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return qe.killTweensOf(i,s,o)},t})(ul);wi(nn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Gn("staggerTo,staggerFrom,staggerFromTo",function(r){nn[r]=function(){var t=new wn,e=$d.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var pp=function(t,e,n){return t[e]=n},qg=function(t,e,n){return t[e](n)},pT=function(t,e,n,i){return t[e](i.fp,n)},mT=function(t,e,n){return t.setAttribute(e,n)},Th=function(t,e){return Ke(t[e])?qg:yh(t[e])&&t.setAttribute?mT:pp},Yg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},gT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},mp=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},gp=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},_T=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},xT=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Sh(this,e,"_pt"):e.dep||(n=1),e=i;return!n},vT=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},_p=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Hn=(function(){function r(e,n,i,s,o,a,l,c,h){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Yg,this.d=l||this,this.set=c||pp,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=vT,this.m=n,this.mt=s,this.tween=i},r})();Gn(op+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return sp[r]=1});fi.TweenMax=fi.TweenLite=nn;fi.TimelineLite=fi.TimelineMax=wn;qe=new wn({sortChildren:!1,defaults:Ko,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ii.stringFilter=cp;var Os=[],ph={},yT=[],pg=0,MT=0,Vd=function(t){return(ph[t]||yT).map(function(e){return e()})},Qd=function(){var t=Date.now(),e=[];t-pg>2&&(Vd("matchMediaInit"),Os.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Ki.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),Vd("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),pg=t,Vd("matchMedia"))},Zg=(function(){function r(e,n){this.selector=n&&Jd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=MT++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){Ke(n)&&(s=i,i=n,n=Ke);var o=this,a=function(){var c=He,h=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Jd(s)),He=o,f=i.apply(o,arguments),Ke(f)&&o._r.push(f),He=c,o.selector=h,o.isReverted=!1,f};return o.last=a,n===Ke?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=He;He=null,n(this),He=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof nn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof wn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof nn)&&c.revert&&c.revert(n);s._r.forEach(function(h){return h(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Os.length;o--;)Os[o].id===this.id&&Os.splice(o,1)},t.revert=function(n){this.kill(n||{})},r})(),ST=(function(){function r(e){this.contexts=[],this.scope=e,He&&He.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){Qi(n)||(n={matches:n});var o=new Zg(0,s||this.scope),a=o.conditions={},l,c,h;He&&!o.selector&&(o.selector=He.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=Ki.matchMedia(n[c]),l&&(Os.indexOf(o)<0&&Os.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Qd):l.addEventListener("change",Qd)));return h&&i(o,function(f){return o.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),vh={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Bg(i)})},timeline:function(t){return new wn(t)},getTweensOf:function(t,e){return qe.getTweensOf(t,e)},getProperty:function(t,e,n,i){mn(t)&&(t=bi(t)[0]);var s=ns(t||{}).get,o=n?Tg:wg;return n==="native"&&(n=""),t&&(e?o((ti[e]&&ti[e].get||s)(t,e,n,i)):function(a,l,c){return o((ti[a]&&ti[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=bi(t),t.length>1){var i=t.map(function(h){return Dn.quickSetter(h,e,n)}),s=i.length;return function(h){for(var f=s;f--;)i[f](h)}}t=t[0]||{};var o=ti[e],a=ns(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var f=new o;Jo._pt=0,f.init(t,n?h+n:h,Jo,0,[t]),f.render(1,f),Jo._pt&&gp(1,Jo)}:a.set(t,l);return o?c:function(h){return c(t,l,n?h+n:h,a,1)}},quickTo:function(t,e,n){var i,s=Dn.to(t,Fs((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,h){return s.resetTo(e,l,c,h)};return o.tween=s,o},isTweening:function(t){return qe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ns(t.ease,Ko.ease)),cg(Ko,t||{})},config:function(t){return cg(ii,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ti[a]&&!fi[a]&&ll(e+" effect requires "+a+" plugin.")}),Fd[e]=function(a,l,c){return n(bi(a),wi(l||{},s),c)},o&&(wn.prototype[e]=function(a,l,c){return this.add(Fd[e](a,Qi(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){pe[t]=Ns(e)},parseEase:function(t,e){return arguments.length?Ns(t,e):pe},getById:function(t){return qe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new wn(t),i,s;for(n.smoothChildTiming=ni(t.smoothChildTiming),qe.remove(n),n._dp=0,n._time=n._tTime=qe._time,i=qe._first;i;)s=i._next,(e||!(!i._dur&&i instanceof nn&&i.vars.onComplete===i._targets[0]))&&ji(n,i,i._start-i._delay),i=s;return ji(qe,n,0),n},context:function(t,e){return t?new Zg(t,e):He},matchMedia:function(t){return new ST(t)},matchMediaRefresh:function(){return Os.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||Qd()},addEventListener:function(t,e){var n=ph[t]||(ph[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=ph[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:tT,wrapYoyo:eT,distribute:Lg,random:Ug,snap:Dg,normalize:Qw,getUnit:Tn,clamp:$w,splitColor:zg,toArray:bi,selector:Jd,mapRange:Og,pipe:Kw,unitize:jw,interpolate:nT,shuffle:Ig},install:yg,effects:Fd,ticker:ei,updateRoot:wn.updateRoot,plugins:ti,globalTimeline:qe,core:{PropTween:Hn,globals:Mg,Tween:nn,Timeline:wn,Animation:ul,getCache:ns,_removeLinkedListItem:Sh,reverting:function(){return In},context:function(t){return t&&He&&(He.data.push(t),t._ctx=He),He},suppressOverwrites:function(t){return tp=t}}};Gn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return vh[r]=nn[r]});ei.add(wn.updateRoot);Jo=vh.to({},{duration:0});var bT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},wT=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=bT(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Gd=function(t,e){return{name:t,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(mn(s)&&(l={},Gn(s,function(h){return l[h]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}wT(a,s)}}}},Dn=vh.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)In?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Gd("roundProps",Kd),Gd("modifiers"),Gd("snap",Dg))||vh;nn.version=wn.version=Dn.version="3.12.5";vg=1;ep()&&ta();var TT=pe.Power0,ET=pe.Power1,AT=pe.Power2,CT=pe.Power3,RT=pe.Power4,PT=pe.Linear,IT=pe.Quad,LT=pe.Cubic,DT=pe.Quart,UT=pe.Quint,NT=pe.Strong,OT=pe.Elastic,FT=pe.Back,BT=pe.SteppedEase,zT=pe.Bounce,kT=pe.Sine,VT=pe.Expo,GT=pe.Circ;var $g,ss,ia,wp,Ws,HT,Jg,Tp,WT=function(){return typeof window<"u"},Lr={},Hs=180/Math.PI,ra=Math.PI/180,na=Math.atan2,Kg=1e8,Ep=/([A-Z])/g,XT=/(left|right|width|margin|padding|x)/i,qT=/[\s,\(]\S/,tr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},yp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},YT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},ZT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},$T=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},r_=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},s_=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},JT=function(t,e,n){return t.style[e]=n},KT=function(t,e,n){return t.style.setProperty(e,n)},jT=function(t,e,n){return t._gsap[e]=n},QT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},tE=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},eE=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Ye="transform",ri=Ye+"Origin",nE=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Lr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=tr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Ir(i,a)}):this.tfm[t]=o.x?o[t]:Ir(i,t),t===ri&&(this.tfm.zOrigin=o.zOrigin);else return tr.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(Ye)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ri,e,"")),t=Ye}(s||e)&&this.props.push(t,e,s[t])},o_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},iE=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Ep,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Tp(),(!s||!s.isStart)&&!n[Ye]&&(o_(n),i.zOrigin&&n[ri]&&(n[ri]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},a_=function(t,e){var n={target:t,props:[],revert:iE,save:nE};return t._gsap||Dn.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},l_,Mp=function(t,e){var n=ss.createElementNS?ss.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ss.createElement(t);return n&&n.style?n:ss.createElement(t)},er=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Ep,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,sa(e)||e,1)||""},jg="O,Moz,ms,Ms,Webkit".split(","),sa=function(t,e,n){var i=e||Ws,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(jg[o]+t in s););return o<0?null:(o===3?"ms":o>=0?jg[o]:"")+t},Sp=function(){WT()&&window.document&&($g=window,ss=$g.document,ia=ss.documentElement,Ws=Mp("div")||{style:{}},HT=Mp("div"),Ye=sa(Ye),ri=Ye+"Origin",Ws.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",l_=!!sa("perspective"),Tp=Dn.core.reverting,wp=1)},xp=function r(t){var e=Mp("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(ia.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),ia.removeChild(e),this.style.cssText=s,o},Qg=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},c_=function(t){var e;try{e=t.getBBox()}catch{e=xp.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===xp||(e=xp.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Qg(t,["x","cx","x1"])||0,y:+Qg(t,["y","cy","y1"])||0,width:0,height:0}:e},h_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&c_(t))},Xs=function(t,e){if(e){var n=t.style,i;e in Lr&&e!==ri&&(e=Ye),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Ep,"-$1").toLowerCase())):n.removeAttribute(e)}},os=function(t,e,n,i,s,o){var a=new Hn(t._pt,e,n,0,1,o?s_:r_);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},t_={deg:1,rad:1,turn:1},rE={grid:1,flex:1},as=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Ws.style,l=XT.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=i==="px",u=i==="%",p,_,g,m;if(i===o||!s||t_[i]||t_[o])return s;if(o!=="px"&&!d&&(s=r(t,e,n,"px")),m=t.getCTM&&h_(t),(u||o==="%")&&(Lr[e]||~e.indexOf("adius")))return p=m?t.getBBox()[l?"width":"height"]:t[h],je(u?s/p*f:s/100*p);if(a[l?"width":"height"]=f+(d?o:i),_=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===ss||!_.appendChild)&&(_=ss.body),g=_._gsap,g&&u&&g.width&&l&&g.time===ei.time&&!g.uncache)return je(s/g.width*f);if(u&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=f+i,p=t[h],y?t.style[e]=y:Xs(t,e)}else(u||o==="%")&&!rE[er(_,"display")]&&(a.position=er(t,"position")),_===t&&(a.position="static"),_.appendChild(Ws),p=Ws[h],_.removeChild(Ws),a.position="absolute";return l&&u&&(g=ns(_),g.time=ei.time,g.width=_[h]),je(d?p*s/f:p&&s?f/p*s:0)},Ir=function(t,e,n,i){var s;return wp||Sp(),e in tr&&e!=="transform"&&(e=tr[e],~e.indexOf(",")&&(e=e.split(",")[0])),Lr[e]&&e!=="transform"?(s=ml(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Ah(er(t,ri))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Eh[e]&&Eh[e](t,e,n)||er(t,e)||lp(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?as(t,e,s,n)+n:s},sE=function(t,e,n,i){if(!n||n==="none"){var s=sa(e,t,1),o=s&&er(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=er(t,"borderTopColor"))}var a=new Hn(this._pt,t.style,e,0,1,mp),l=0,c=0,h,f,d,u,p,_,g,m,y,v,x,C;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(_=t.style[e],t.style[e]=i,i=er(t,e)||i,_?t.style[e]=_:Xs(t,e)),h=[n,i],cp(h),n=h[0],i=h[1],d=n.match(Bs)||[],C=i.match(Bs)||[],C.length){for(;f=Bs.exec(i);)g=f[0],y=i.substring(l,f.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),g!==(_=d[c++]||"")&&(u=parseFloat(_)||0,x=_.substr((u+"").length),g.charAt(1)==="="&&(g=zs(u,g)+x),m=parseFloat(g),v=g.substr((m+"").length),l=Bs.lastIndex-v.length,v||(v=v||ii.units[e]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(u=as(t,e,_,v)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:u,c:m-u,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?s_:r_;return ip.test(i)&&(a.e=0),this._pt=a,a},e_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},oE=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=e_[n]||n,e[1]=e_[i]||i,e.join(" ")},aE=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Lr[a]&&(l=1,a=a==="transformOrigin"?ri:Ye),Xs(n,a);l&&(Xs(n,Ye),o&&(o.svg&&n.removeAttribute("transform"),ml(n,1),o.uncache=1,o_(i)))}},Eh={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Hn(t._pt,e,n,0,0,aE);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},pl=[1,0,0,1,0,0],u_={},f_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},n_=function(t){var e=er(t,Ye);return f_(e)?pl:e.substr(7).match(np).map(je)},Ap=function(t,e){var n=t._gsap||ns(t),i=t.style,s=n_(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?pl:s):(s===pl&&!t.offsetParent&&t!==ia&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,ia.appendChild(t)),s=n_(t),l?i.display=l:Xs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):ia.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},bp=function(t,e,n,i,s,o){var a=t._gsap,l=s||Ap(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,u=l[0],p=l[1],_=l[2],g=l[3],m=l[4],y=l[5],v=e.split(" "),x=parseFloat(v[0])||0,C=parseFloat(v[1])||0,b,w,A,S;n?l!==pl&&(w=u*g-p*_)&&(A=x*(g/w)+C*(-_/w)+(_*y-g*m)/w,S=x*(-p/w)+C*(u/w)-(u*y-p*m)/w,x=A,C=S):(b=c_(t),x=b.x+(~v[0].indexOf("%")?x/100*b.width:x),C=b.y+(~(v[1]||v[0]).indexOf("%")?C/100*b.height:C)),i||i!==!1&&a.smooth?(m=x-c,y=C-h,a.xOffset=f+(m*u+y*_)-m,a.yOffset=d+(m*p+y*g)-y):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=C,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[ri]="0px 0px",o&&(os(o,a,"xOrigin",c,x),os(o,a,"yOrigin",h,C),os(o,a,"xOffset",f,a.xOffset),os(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+C)},ml=function(t,e){var n=t._gsap||new hp(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=er(t,ri)||"0",h,f,d,u,p,_,g,m,y,v,x,C,b,w,A,S,M,P,N,O,z,q,V,$,H,at,L,ft,Ut,Kt,K,ot;return h=f=d=_=g=m=y=v=x=0,u=p=1,n.svg=!!(t.getCTM&&h_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Ye]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ye]!=="none"?l[Ye]:"")),i.scale=i.rotate=i.translate="none"),w=Ap(t,n.svg),n.svg&&(n.uncache?(H=t.getBBox(),c=n.xOrigin-H.x+"px "+(n.yOrigin-H.y)+"px",$=""):$=!e&&t.getAttribute("data-svg-origin"),bp(t,$||c,!!$||n.originIsAbsolute,n.smooth!==!1,w)),C=n.xOrigin||0,b=n.yOrigin||0,w!==pl&&(P=w[0],N=w[1],O=w[2],z=w[3],h=q=w[4],f=V=w[5],w.length===6?(u=Math.sqrt(P*P+N*N),p=Math.sqrt(z*z+O*O),_=P||N?na(N,P)*Hs:0,y=O||z?na(O,z)*Hs+_:0,y&&(p*=Math.abs(Math.cos(y*ra))),n.svg&&(h-=C-(C*P+b*O),f-=b-(C*N+b*z))):(ot=w[6],Kt=w[7],L=w[8],ft=w[9],Ut=w[10],K=w[11],h=w[12],f=w[13],d=w[14],A=na(ot,Ut),g=A*Hs,A&&(S=Math.cos(-A),M=Math.sin(-A),$=q*S+L*M,H=V*S+ft*M,at=ot*S+Ut*M,L=q*-M+L*S,ft=V*-M+ft*S,Ut=ot*-M+Ut*S,K=Kt*-M+K*S,q=$,V=H,ot=at),A=na(-O,Ut),m=A*Hs,A&&(S=Math.cos(-A),M=Math.sin(-A),$=P*S-L*M,H=N*S-ft*M,at=O*S-Ut*M,K=z*M+K*S,P=$,N=H,O=at),A=na(N,P),_=A*Hs,A&&(S=Math.cos(A),M=Math.sin(A),$=P*S+N*M,H=q*S+V*M,N=N*S-P*M,V=V*S-q*M,P=$,q=H),g&&Math.abs(g)+Math.abs(_)>359.9&&(g=_=0,m=180-m),u=je(Math.sqrt(P*P+N*N+O*O)),p=je(Math.sqrt(V*V+ot*ot)),A=na(q,V),y=Math.abs(A)>2e-4?A*Hs:0,x=K?1/(K<0?-K:K):0),n.svg&&($=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!f_(er(t,Ye)),$&&t.setAttribute("transform",$))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(u*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=h-((n.xPercent=h&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=je(u),n.scaleY=je(p),n.rotation=je(_)+a,n.rotationX=je(g)+a,n.rotationY=je(m)+a,n.skewX=y+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[ri]=Ah(c)),n.xOffset=n.yOffset=0,n.force3D=ii.force3D,n.renderTransform=n.svg?cE:l_?d_:lE,n.uncache=0,n},Ah=function(t){return(t=t.split(" "))[0]+" "+t[1]},vp=function(t,e,n){var i=Tn(e);return je(parseFloat(e)+parseFloat(as(t,"x",n+"px",i)))+i},lE=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,d_(t,e)},Vs="0deg",dl="0px",Gs=") ",d_=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,f=n.rotationX,d=n.skewX,u=n.skewY,p=n.scaleX,_=n.scaleY,g=n.transformPerspective,m=n.force3D,y=n.target,v=n.zOrigin,x="",C=m==="auto"&&t&&t!==1||m===!0;if(v&&(f!==Vs||h!==Vs)){var b=parseFloat(h)*ra,w=Math.sin(b),A=Math.cos(b),S;b=parseFloat(f)*ra,S=Math.cos(b),o=vp(y,o,w*S*-v),a=vp(y,a,-Math.sin(b)*-v),l=vp(y,l,A*S*-v+v)}g!==dl&&(x+="perspective("+g+Gs),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(C||o!==dl||a!==dl||l!==dl)&&(x+=l!==dl||C?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Gs),c!==Vs&&(x+="rotate("+c+Gs),h!==Vs&&(x+="rotateY("+h+Gs),f!==Vs&&(x+="rotateX("+f+Gs),(d!==Vs||u!==Vs)&&(x+="skew("+d+", "+u+Gs),(p!==1||_!==1)&&(x+="scale("+p+", "+_+Gs),y.style[Ye]=x||"translate(0, 0)"},cE=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,f=n.scaleX,d=n.scaleY,u=n.target,p=n.xOrigin,_=n.yOrigin,g=n.xOffset,m=n.yOffset,y=n.forceCSS,v=parseFloat(o),x=parseFloat(a),C,b,w,A,S;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=ra,c*=ra,C=Math.cos(l)*f,b=Math.sin(l)*f,w=Math.sin(l-c)*-d,A=Math.cos(l-c)*d,c&&(h*=ra,S=Math.tan(c-h),S=Math.sqrt(1+S*S),w*=S,A*=S,h&&(S=Math.tan(h),S=Math.sqrt(1+S*S),C*=S,b*=S)),C=je(C),b=je(b),w=je(w),A=je(A)):(C=f,A=d,b=w=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=as(u,"x",o,"px"),x=as(u,"y",a,"px")),(p||_||g||m)&&(v=je(v+p-(p*C+_*w)+g),x=je(x+_-(p*b+_*A)+m)),(i||s)&&(S=u.getBBox(),v=je(v+i/100*S.width),x=je(x+s/100*S.height)),S="matrix("+C+","+b+","+w+","+A+","+v+","+x+")",u.setAttribute("transform",S),y&&(u.style[Ye]=S)},hE=function(t,e,n,i,s){var o=360,a=mn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Hs:1),c=l-i,h=i+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*Kg)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*Kg)%o-~~(c/o)*o)),t._pt=d=new Hn(t._pt,e,n,i,c,YT),d.e=h,d.u="deg",t._props.push(n),d},i_=function(t,e){for(var n in e)t[n]=e[n];return t},uE=function(t,e,n){var i=i_({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,f,d,u,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Ye]=e,a=ml(n,1),Xs(n,Ye),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Ye],o[Ye]=e,a=ml(n,1),o[Ye]=c);for(l in Lr)c=i[l],h=a[l],c!==h&&s.indexOf(l)<0&&(u=Tn(c),p=Tn(h),f=u!==p?as(n,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new Hn(t._pt,a,l,f,d-f,yp),t._pt.u=p||0,t._props.push(l));i_(a,i)};Gn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});Eh[t>1?"border"+r:r]=function(a,l,c,h,f){var d,u;if(arguments.length<4)return d=o.map(function(p){return Ir(a,p,c)}),u=d.join(" "),u.split(d[0]).length===5?d[0]:u;d=(h+"").split(" "),u={},o.forEach(function(p,_){return u[p]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,u,f)}});var Cp={name:"css",register:Sp,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,h,f,d,u,p,_,g,m,y,v,x,C,b,w,A;wp||Sp(),this.styles=this.styles||a_(t),A=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(ti[_]&&fp(_,e,n,i,t,s)))){if(u=typeof h,p=Eh[_],u==="function"&&(h=h.call(n,i,t,s),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=ea(h)),p)p(this,t,_,h,n)&&(w=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",Rr.lastIndex=0,Rr.test(c)||(g=Tn(c),m=Tn(h)),m?g!==m&&(c=as(t,_,c,m)+m):g&&(h+=g),this.add(a,"setProperty",c,h,i,s,0,0,_),o.push(_),A.push(_,0,a[_]);else if(u!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],mn(c)&&~c.indexOf("random(")&&(c=ea(c)),Tn(c+"")||c==="auto"||(c+=ii.units[_]||Tn(Ir(t,_))||""),(c+"").charAt(1)==="="&&(c=Ir(t,_))):c=Ir(t,_),d=parseFloat(c),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),f=parseFloat(h),_ in tr&&(_==="autoAlpha"&&(d===1&&Ir(t,"visibility")==="hidden"&&f&&(d=0),A.push("visibility",0,a.visibility),os(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=tr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),v=_ in Lr,v){if(this.styles.save(_),x||(C=t._gsap,C.renderTransform&&!e.parseTransform||ml(t,e.parseTransform),b=e.smoothOrigin!==!1&&C.smooth,x=this._pt=new Hn(this._pt,a,Ye,0,1,C.renderTransform,C,0,-1),x.dep=1),_==="scale")this._pt=new Hn(this._pt,C,"scaleY",C.scaleY,(y?zs(C.scaleY,y+f):f)-C.scaleY||0,yp),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){A.push(ri,0,a[ri]),h=oE(h),C.svg?bp(t,h,0,b,0,this):(m=parseFloat(h.split(" ")[2])||0,m!==C.zOrigin&&os(this,C,"zOrigin",C.zOrigin,m),os(this,a,_,Ah(c),Ah(h)));continue}else if(_==="svgOrigin"){bp(t,h,1,b,0,this);continue}else if(_ in u_){hE(this,C,_,d,y?zs(d,y+h):h);continue}else if(_==="smoothOrigin"){os(this,C,"smooth",C.smooth,h);continue}else if(_==="force3D"){C[_]=h;continue}else if(_==="transform"){uE(this,h,t);continue}}else _ in a||(_=sa(_)||_);if(v||(f||f===0)&&(d||d===0)&&!qT.test(h)&&_ in a)g=(c+"").substr((d+"").length),f||(f=0),m=Tn(h)||(_ in ii.units?ii.units[_]:g),g!==m&&(d=as(t,_,c,m)),this._pt=new Hn(this._pt,v?C:a,_,d,(y?zs(d,y+f):f)-d,!v&&(m==="px"||_==="zIndex")&&e.autoRound!==!1?$T:yp),this._pt.u=m||0,g!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=ZT);else if(_ in a)sE.call(this,t,_,c,y?y+h:h);else if(_ in t)this.add(t,_,c||t[_],y?y+h:h,i,s);else if(_!=="parseTransform"){Mh(_,h);continue}v||(_ in a?A.push(_,0,a[_]):A.push(_,1,c||t[_])),o.push(_)}}w&&_p(this)},render:function(t,e){if(e.tween._time||!Tp())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Ir,aliases:tr,getSetter:function(t,e,n){var i=tr[e];return i&&i.indexOf(",")<0&&(e=i),e in Lr&&e!==ri&&(t._gsap.x||Ir(t,"x"))?n&&Jg===n?e==="scale"?QT:jT:(Jg=n||{})&&(e==="scale"?tE:eE):t.style&&!yh(t.style[e])?JT:~e.indexOf("-")?KT:Th(t,e)},core:{_removeProperty:Xs,_getMatrix:Ap}};Dn.utils.checkPrefix=sa;Dn.core.getStyleSaver=a_;(function(r,t,e,n){var i=Gn(r+","+t+","+e,function(s){Lr[s]=1});Gn(t,function(s){ii.units[s]="deg",u_[s]=1}),tr[i[13]]=r+","+t,Gn(n,function(s){var o=s.split(":");tr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Gn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ii.units[r]="px"});Dn.registerPlugin(Cp);var Mn=Dn.registerPlugin(Cp)||Dn,FA=Mn.core.Tween;function p_(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function fE(r,t,e){return t&&p_(r.prototype,t),e&&p_(r,e),r}var En,Ph,dE,di,ls,cs,aa,g_,qs,_l,__,Dr,ki,x_,v_=function(){return En||typeof window<"u"&&(En=window.gsap)&&En.registerPlugin&&En},y_=1,oa=[],ue=[],Vi=[],xl=Date.now,Rp=function(t,e){return e},pE=function(){var t=_l.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ue),i.push.apply(i,Vi),ue=n,Vi=i,Rp=function(o,a){return e[o](a)}},Nr=function(t,e){return~Vi.indexOf(t)&&Vi[Vi.indexOf(t)+1][e]},vl=function(t){return!!~__.indexOf(t)},Xn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Wn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Ch="scrollLeft",Rh="scrollTop",Pp=function(){return Dr&&Dr.isPressed||ue.cache++},Ih=function(t,e){var n=function i(s){if(s||s===0){y_&&(di.history.scrollRestoration="manual");var o=Dr&&Dr.isPressed;s=i.v=Math.round(s)||(Dr&&Dr.iOS?1:0),t(s),i.cacheID=ue.cache,o&&Rp("ss",s)}else(e||ue.cache!==i.cacheID||Rp("ref"))&&(i.cacheID=ue.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Un={s:Ch,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ih(function(r){return arguments.length?di.scrollTo(r,cn.sc()):di.pageXOffset||ls[Ch]||cs[Ch]||aa[Ch]||0})},cn={s:Rh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Un,sc:Ih(function(r){return arguments.length?di.scrollTo(Un.sc(),r):di.pageYOffset||ls[Rh]||cs[Rh]||aa[Rh]||0})},qn=function(t,e){return(e&&e._ctx&&e._ctx.selector||En.utils.toArray)(t)[0]||(typeof t=="string"&&En.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Ur=function(t,e){var n=e.s,i=e.sc;vl(t)&&(t=ls.scrollingElement||cs);var s=ue.indexOf(t),o=i===cn.sc?1:2;!~s&&(s=ue.push(t)-1),ue[s+o]||Xn(t,"scroll",Pp);var a=ue[s+o],l=a||(ue[s+o]=Ih(Nr(t,n),!0)||(vl(t)?i:Ih(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=En.getProperty(t,"scrollBehavior")==="smooth"),l},Lh=function(t,e,n){var i=t,s=t,o=xl(),a=o,l=e||50,c=Math.max(500,l*3),h=function(p,_){var g=xl();_||g-o>l?(s=i,i=p,a=o,o=g):n?i+=p:i=s+(p-s)/(g-a)*(o-a)},f=function(){s=i=n?0:i,a=o=0},d=function(p){var _=a,g=s,m=xl();return(p||p===0)&&p!==i&&h(p),o===a||m-a>c?0:(i+(n?g:-g))/((n?m:o)-_)*1e3};return{update:h,reset:f,getVelocity:d}},gl=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},m_=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},M_=function(){_l=En.core.globals().ScrollTrigger,_l&&_l.core&&pE()},S_=function(t){return En=t||v_(),!Ph&&En&&typeof document<"u"&&document.body&&(di=window,ls=document,cs=ls.documentElement,aa=ls.body,__=[di,ls,cs,aa],dE=En.utils.clamp,x_=En.core.context||function(){},qs="onpointerenter"in aa?"pointer":"mouse",g_=Qe.isTouch=di.matchMedia&&di.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in di||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,ki=Qe.eventTypes=("ontouchstart"in cs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in cs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return y_=0},500),M_(),Ph=1),Ph};Un.op=cn;ue.cache=0;var Qe=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Ph||S_(En)||console.warn("Please gsap.registerPlugin(Observer)"),_l||M_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,f=n.onStop,d=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,_=n.event,g=n.onDragStart,m=n.onDragEnd,y=n.onDrag,v=n.onPress,x=n.onRelease,C=n.onRight,b=n.onLeft,w=n.onUp,A=n.onDown,S=n.onChangeX,M=n.onChangeY,P=n.onChange,N=n.onToggleX,O=n.onToggleY,z=n.onHover,q=n.onHoverEnd,V=n.onMove,$=n.ignoreCheck,H=n.isNormalizer,at=n.onGestureStart,L=n.onGestureEnd,ft=n.onWheel,Ut=n.onEnable,Kt=n.onDisable,K=n.onClick,ot=n.scrollSpeed,bt=n.capture,ct=n.allowClicks,It=n.lockAxis,Lt=n.onLockAxis;this.target=a=qn(a)||cs,this.vars=n,u&&(u=En.utils.toArray(u)),i=i||1e-9,s=s||0,p=p||1,ot=ot||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(di.getComputedStyle(aa).lineHeight)||22);var Bt,Ht,rt,it,I,Rt,lt,B=this,dt=0,Vt=0,Tt=n.passive||!h,R=Ur(a,Un),T=Ur(a,cn),W=R(),Q=T(),nt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&ki[0]==="pointerdown",j=vl(a),Mt=a.ownerDocument||ls,gt=[0,0,0],F=[0,0,0],ht=0,Z=function(){return ht=xl()},tt=function(kt,se){return(B.event=kt)&&u&&~u.indexOf(kt.target)||se&&nt&&kt.pointerType!=="touch"||$&&$(kt,se)},_t=function(){B._vx.reset(),B._vy.reset(),Ht.pause(),f&&f(B)},Et=function(){var kt=B.deltaX=m_(gt),se=B.deltaY=m_(F),At=Math.abs(kt)>=i,te=Math.abs(se)>=i;P&&(At||te)&&P(B,kt,se,gt,F),At&&(C&&B.deltaX>0&&C(B),b&&B.deltaX<0&&b(B),S&&S(B),N&&B.deltaX<0!=dt<0&&N(B),dt=B.deltaX,gt[0]=gt[1]=gt[2]=0),te&&(A&&B.deltaY>0&&A(B),w&&B.deltaY<0&&w(B),M&&M(B),O&&B.deltaY<0!=Vt<0&&O(B),Vt=B.deltaY,F[0]=F[1]=F[2]=0),(it||rt)&&(V&&V(B),rt&&(y(B),rt=!1),it=!1),Rt&&!(Rt=!1)&&Lt&&Lt(B),I&&(ft(B),I=!1),Bt=0},ut=function(kt,se,At){gt[At]+=kt,F[At]+=se,B._vx.update(kt),B._vy.update(se),c?Bt||(Bt=requestAnimationFrame(Et)):Et()},zt=function(kt,se){It&&!lt&&(B.axis=lt=Math.abs(kt)>Math.abs(se)?"x":"y",Rt=!0),lt!=="y"&&(gt[2]+=kt,B._vx.update(kt,!0)),lt!=="x"&&(F[2]+=se,B._vy.update(se,!0)),c?Bt||(Bt=requestAnimationFrame(Et)):Et()},Xt=function(kt){if(!tt(kt,1)){kt=gl(kt,h);var se=kt.clientX,At=kt.clientY,te=se-B.x,Gt=At-B.y,Jt=B.isDragging;B.x=se,B.y=At,(Jt||Math.abs(B.startX-se)>=s||Math.abs(B.startY-At)>=s)&&(y&&(rt=!0),Jt||(B.isDragging=!0),zt(te,Gt),Jt||g&&g(B))}},Qt=B.onPress=function(Pt){tt(Pt,1)||Pt&&Pt.button||(B.axis=lt=null,Ht.pause(),B.isPressed=!0,Pt=gl(Pt),dt=Vt=0,B.startX=B.x=Pt.clientX,B.startY=B.y=Pt.clientY,B._vx.reset(),B._vy.reset(),Xn(H?a:Mt,ki[1],Xt,Tt,!0),B.deltaX=B.deltaY=0,v&&v(B))},D=B.onRelease=function(Pt){if(!tt(Pt,1)){Wn(H?a:Mt,ki[1],Xt,!0);var kt=!isNaN(B.y-B.startY),se=B.isDragging,At=se&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),te=gl(Pt);!At&&kt&&(B._vx.reset(),B._vy.reset(),h&&ct&&En.delayedCall(.08,function(){if(xl()-ht>300&&!Pt.defaultPrevented){if(Pt.target.click)Pt.target.click();else if(Mt.createEvent){var Gt=Mt.createEvent("MouseEvents");Gt.initMouseEvent("click",!0,!0,di,1,te.screenX,te.screenY,te.clientX,te.clientY,!1,!1,!1,!1,0,null),Pt.target.dispatchEvent(Gt)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,f&&se&&!H&&Ht.restart(!0),m&&se&&m(B),x&&x(B,At)}},vt=function(kt){return kt.touches&&kt.touches.length>1&&(B.isGesturing=!0)&&at(kt,B.isDragging)},J=function(){return(B.isGesturing=!1)||L(B)},et=function(kt){if(!tt(kt)){var se=R(),At=T();ut((se-W)*ot,(At-Q)*ot,1),W=se,Q=At,f&&Ht.restart(!0)}},St=function(kt){if(!tt(kt)){kt=gl(kt,h),ft&&(I=!0);var se=(kt.deltaMode===1?l:kt.deltaMode===2?di.innerHeight:1)*p;ut(kt.deltaX*se,kt.deltaY*se,0),f&&!H&&Ht.restart(!0)}},yt=function(kt){if(!tt(kt)){var se=kt.clientX,At=kt.clientY,te=se-B.x,Gt=At-B.y;B.x=se,B.y=At,it=!0,f&&Ht.restart(!0),(te||Gt)&&zt(te,Gt)}},Zt=function(kt){B.event=kt,z(B)},ve=function(kt){B.event=kt,q(B)},$e=function(kt){return tt(kt)||gl(kt,h)&&K(B)};Ht=B._dc=En.delayedCall(d||.25,_t).pause(),B.deltaX=B.deltaY=0,B._vx=Lh(0,50,!0),B._vy=Lh(0,50,!0),B.scrollX=R,B.scrollY=T,B.isDragging=B.isGesturing=B.isPressed=!1,x_(this),B.enable=function(Pt){return B.isEnabled||(Xn(j?Mt:a,"scroll",Pp),o.indexOf("scroll")>=0&&Xn(j?Mt:a,"scroll",et,Tt,bt),o.indexOf("wheel")>=0&&Xn(a,"wheel",St,Tt,bt),(o.indexOf("touch")>=0&&g_||o.indexOf("pointer")>=0)&&(Xn(a,ki[0],Qt,Tt,bt),Xn(Mt,ki[2],D),Xn(Mt,ki[3],D),ct&&Xn(a,"click",Z,!0,!0),K&&Xn(a,"click",$e),at&&Xn(Mt,"gesturestart",vt),L&&Xn(Mt,"gestureend",J),z&&Xn(a,qs+"enter",Zt),q&&Xn(a,qs+"leave",ve),V&&Xn(a,qs+"move",yt)),B.isEnabled=!0,Pt&&Pt.type&&Qt(Pt),Ut&&Ut(B)),B},B.disable=function(){B.isEnabled&&(oa.filter(function(Pt){return Pt!==B&&vl(Pt.target)}).length||Wn(j?Mt:a,"scroll",Pp),B.isPressed&&(B._vx.reset(),B._vy.reset(),Wn(H?a:Mt,ki[1],Xt,!0)),Wn(j?Mt:a,"scroll",et,bt),Wn(a,"wheel",St,bt),Wn(a,ki[0],Qt,bt),Wn(Mt,ki[2],D),Wn(Mt,ki[3],D),Wn(a,"click",Z,!0),Wn(a,"click",$e),Wn(Mt,"gesturestart",vt),Wn(Mt,"gestureend",J),Wn(a,qs+"enter",Zt),Wn(a,qs+"leave",ve),Wn(a,qs+"move",yt),B.isEnabled=B.isPressed=B.isDragging=!1,Kt&&Kt(B))},B.kill=B.revert=function(){B.disable();var Pt=oa.indexOf(B);Pt>=0&&oa.splice(Pt,1),Dr===B&&(Dr=0)},oa.push(B),H&&vl(a)&&(Dr=B),B.enable(_)},fE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Qe.version="3.12.5";Qe.create=function(r){return new Qe(r)};Qe.register=S_;Qe.getAll=function(){return oa.slice()};Qe.getById=function(r){return oa.filter(function(t){return t.vars.id===r})[0]};v_()&&En.registerPlugin(Qe);var Ot,ha,me,Ze,Gi,Fe,k_,Zh,Ll,El,Ml,Dh,Nn,jh,Bp,Zn,b_,w_,ua,V_,Ip,G_,Yn,zp,H_,W_,hs,kp,Xp,fa,qp,$h,Vp,Lp,Uh=1,On=Date.now,Dp=On(),Ai=0,Sl=0,T_=function(t,e,n){var i=mi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},E_=function(t,e){return e&&(!mi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},mE=function r(){return Sl&&requestAnimationFrame(r)},A_=function(){return jh=1},C_=function(){return jh=0},nr=function(t){return t},bl=function(t){return Math.round(t*1e5)/1e5||0},X_=function(){return typeof window<"u"},q_=function(){return Ot||X_()&&(Ot=window.gsap)&&Ot.registerPlugin&&Ot},js=function(t){return!!~k_.indexOf(t)},Y_=function(t){return(t==="Height"?qp:me["inner"+t])||Gi["client"+t]||Fe["client"+t]},Z_=function(t){return Nr(t,"getBoundingClientRect")||(js(t)?function(){return Yh.width=me.innerWidth,Yh.height=qp,Yh}:function(){return Or(t)})},gE=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Nr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?Y_(s):t["client"+s])||0}},_E=function(t,e){return!e||~Vi.indexOf(t)?Z_(t):function(){return Yh}},ir=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Nr(t,n))?o()-Z_(t)()[s]:js(t)?(Gi[n]||Fe[n])-Y_(i):t[n]-t["offset"+i])},Nh=function(t,e){for(var n=0;n<ua.length;n+=3)(!e||~e.indexOf(ua[n+1]))&&t(ua[n],ua[n+1],ua[n+2])},mi=function(t){return typeof t=="string"},Jn=function(t){return typeof t=="function"},wl=function(t){return typeof t=="number"},Ys=function(t){return typeof t=="object"},yl=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Up=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},la=Math.abs,$_="left",J_="top",Yp="right",Zp="bottom",$s="width",Js="height",Al="Right",Cl="Left",Rl="Top",Pl="Bottom",hn="padding",Ti="margin",pa="Width",$p="Height",gn="px",Ei=function(t){return me.getComputedStyle(t)},xE=function(t){var e=Ei(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},R_=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Or=function(t,e){var n=e&&Ei(t)[Bp]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ot.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},Jh=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},K_=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},vE=function(t){return function(e){return Ot.utils.snap(K_(t),e)}},Jp=function(t){var e=Ot.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},yE=function(t){return function(e,n){return Jp(K_(t))(e,n.direction)}},Oh=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},bn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},Sn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Fh=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},P_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Bh={toggleActions:"play",anticipatePin:0},Kh={top:0,left:0,center:.5,bottom:1,right:1},Hh=function(t,e){if(mi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Kh?Kh[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},zh=function(t,e,n,i,s,o,a,l){var c=s.startColor,h=s.endColor,f=s.fontSize,d=s.indent,u=s.fontWeight,p=Ze.createElement("div"),_=js(n)||Nr(n,"pinType")==="fixed",g=t.indexOf("scroller")!==-1,m=_?Fe:n,y=t.indexOf("start")!==-1,v=y?c:h,x="border-color:"+v+";font-size:"+f+";color:"+v+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((g||l)&&_?"fixed;":"absolute;"),(g||l||!_)&&(x+=(i===cn?Yp:Zp)+":"+(o+parseFloat(d))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=x,p.innerText=e||e===0?t+"-"+e:t,m.children[0]?m.insertBefore(p,m.children[0]):m.appendChild(p),p._offset=p["offset"+i.op.d2],Wh(p,0,i,y),p},Wh=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+pa]=1,s["border"+a+pa]=0,s[n.p]=e+"px",Ot.set(t,s)},fe=[],Gp={},Dl,I_=function(){return On()-Ai>34&&(Dl||(Dl=requestAnimationFrame(Fr)))},ca=function(){(!Yn||!Yn.isPressed||Yn.startX>Fe.clientWidth)&&(ue.cache++,Yn?Dl||(Dl=requestAnimationFrame(Fr)):Fr(),Ai||to("scrollStart"),Ai=On())},Np=function(){W_=me.innerWidth,H_=me.innerHeight},Tl=function(){ue.cache++,!Nn&&!G_&&!Ze.fullscreenElement&&!Ze.webkitFullscreenElement&&(!zp||W_!==me.innerWidth||Math.abs(me.innerHeight-H_)>me.innerHeight*.25)&&Zh.restart(!0)},Qs={},ME=[],j_=function r(){return Sn(ce,"scrollEnd",r)||Zs(!0)},to=function(t){return Qs[t]&&Qs[t].map(function(e){return e()})||ME},pi=[],Q_=function(t){for(var e=0;e<pi.length;e+=5)(!t||pi[e+4]&&pi[e+4].query===t)&&(pi[e].style.cssText=pi[e+1],pi[e].getBBox&&pi[e].setAttribute("transform",pi[e+2]||""),pi[e+3].uncache=1)},Kp=function(t,e){var n;for(Zn=0;Zn<fe.length;Zn++)n=fe[Zn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));$h=!0,e&&Q_(e),e||to("revert")},tx=function(t,e){ue.cache++,(e||!$n)&&ue.forEach(function(n){return Jn(n)&&n.cacheID++&&(n.rec=0)}),mi(t)&&(me.history.scrollRestoration=Xp=t)},$n,Ks=0,L_,SE=function(){if(L_!==Ks){var t=L_=Ks;requestAnimationFrame(function(){return t===Ks&&Zs(!0)})}},ex=function(){Fe.appendChild(fa),qp=!Yn&&fa.offsetHeight||me.innerHeight,Fe.removeChild(fa)},D_=function(t){return Ll(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Zs=function(t,e){if(Ai&&!t&&!$h){bn(ce,"scrollEnd",j_);return}ex(),$n=ce.isRefreshing=!0,ue.forEach(function(i){return Jn(i)&&++i.cacheID&&(i.rec=i())});var n=to("refreshInit");V_&&ce.sort(),e||Kp(),ue.forEach(function(i){Jn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),fe.slice(0).forEach(function(i){return i.refresh()}),$h=!1,fe.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Vp=1,D_(!0),fe.forEach(function(i){var s=ir(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),D_(!1),Vp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ue.forEach(function(i){Jn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),tx(Xp,1),Zh.pause(),Ks++,$n=2,Fr(2),fe.forEach(function(i){return Jn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),$n=ce.isRefreshing=!1,to("refresh")},Hp=0,Xh=1,Il,Fr=function(t){if(t===2||!$n&&!$h){ce.isUpdating=!0,Il&&Il.update(0);var e=fe.length,n=On(),i=n-Dp>=50,s=e&&fe[0].scroll();if(Xh=Hp>s?-1:1,$n||(Hp=s),i&&(Ai&&!jh&&n-Ai>200&&(Ai=0,to("scrollEnd")),Ml=Dp,Dp=n),Xh<0){for(Zn=e;Zn-- >0;)fe[Zn]&&fe[Zn].update(0,i);Xh=1}else for(Zn=0;Zn<e;Zn++)fe[Zn]&&fe[Zn].update(0,i);ce.isUpdating=!1}Dl=0},Wp=[$_,J_,Zp,Yp,Ti+Pl,Ti+Al,Ti+Rl,Ti+Cl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],qh=Wp.concat([$s,Js,"boxSizing","max"+pa,"max"+$p,"position",Ti,hn,hn+Rl,hn+Al,hn+Pl,hn+Cl]),bE=function(t,e,n){da(n);var i=t._gsap;if(i.spacerIsNative)da(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Op=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Wp.length,o=e.style,a=t.style,l;s--;)l=Wp[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Zp]=a[Yp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[$s]=Jh(t,Un)+gn,o[Js]=Jh(t,cn)+gn,o[hn]=a[Ti]=a[J_]=a[$_]="0",da(i),a[$s]=a["max"+pa]=n[$s],a[Js]=a["max"+$p]=n[Js],a[hn]=n[hn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},wE=/([A-Z])/g,da=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Ot.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(wE,"-$1").toLowerCase())}},kh=function(t){for(var e=qh.length,n=t.style,i=[],s=0;s<e;s++)i.push(qh[s],n[qh[s]]);return i.t=t,i},TE=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Yh={left:0,top:0},U_=function(t,e,n,i,s,o,a,l,c,h,f,d,u,p){Jn(t)&&(t=t(l)),mi(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?Hh("0"+t.substr(3),n):0));var _=u?u.time():0,g,m,y;if(u&&u.seek(0),isNaN(t)||(t=+t),wl(t))u&&(t=Ot.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,d,t)),a&&Wh(a,n,i,!0);else{Jn(e)&&(e=e(l));var v=(t||"0").split(" "),x,C,b,w;y=qn(e,l)||Fe,x=Or(y)||{},(!x||!x.left&&!x.top)&&Ei(y).display==="none"&&(w=y.style.display,y.style.display="block",x=Or(y),w?y.style.display=w:y.style.removeProperty("display")),C=Hh(v[0],x[i.d]),b=Hh(v[1]||"0",n),t=x[i.p]-c[i.p]-h+C+s-b,a&&Wh(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var A=t+n,S=o._isStart;g="scroll"+i.d2,Wh(o,A,i,S&&A>20||!S&&(f?Math.max(Fe[g],Gi[g]):o.parentNode[g])<=A+1),f&&(c=Or(a),f&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+gn))}return u&&y&&(g=Or(y),u.seek(d),m=Or(y),u._caScrollDist=g[i.p]-m[i.p],t=t/u._caScrollDist*d),u&&u.seek(_),u?t:Math.round(t)},EE=/(webkit|moz|length|cssText|inset)/i,N_=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Fe){t._stOrig=s.cssText,a=Ei(t);for(o in a)!+o&&!EE.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Ot.core.getCache(t).uncache=1,e.appendChild(t)}},nx=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},Vh=function(t,e,n){var i={};i[e.p]="+="+n,Ot.set(t,i)},O_=function(t,e){var n=Ur(t,e),i="_scroll"+e.p2,s=function o(a,l,c,h,f){var d=o.tween,u=l.onComplete,p={};c=c||n();var _=nx(n,c,function(){d.kill(),o.tween=0});return f=h&&f||0,h=h||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+h*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){ue.cache++,o.tween&&Fr()},l.onComplete=function(){o.tween=0,u&&u.call(d)},d=o.tween=Ot.to(t,l),d};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},bn(t,"wheel",n.wheelHandler),ce.isTouch&&bn(t,"touchmove",n.wheelHandler),s},ce=(function(){function r(e,n){ha||r.register(Ot)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),kp(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Sl){this.update=this.refresh=this.kill=nr;return}n=R_(mi(n)||wl(n)||n.nodeType?{trigger:n}:n,Bh);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,f=s.scrub,d=s.trigger,u=s.pin,p=s.pinSpacing,_=s.invalidateOnRefresh,g=s.anticipatePin,m=s.onScrubComplete,y=s.onSnapComplete,v=s.once,x=s.snap,C=s.pinReparent,b=s.pinSpacer,w=s.containerAnimation,A=s.fastScrollEnd,S=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Un:cn,P=!f&&f!==0,N=qn(n.scroller||me),O=Ot.core.getCache(N),z=js(N),q=("pinType"in n?n.pinType:Nr(N,"pinType")||z&&"fixed")==="fixed",V=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],$=P&&n.toggleActions.split(" "),H="markers"in n?n.markers:Bh.markers,at=z?0:parseFloat(Ei(N)["border"+M.p2+pa])||0,L=this,ft=n.onRefreshInit&&function(){return n.onRefreshInit(L)},Ut=gE(N,z,M),Kt=_E(N,z),K=0,ot=0,bt=0,ct=Ur(N,M),It,Lt,Bt,Ht,rt,it,I,Rt,lt,B,dt,Vt,Tt,R,T,W,Q,nt,j,Mt,gt,F,ht,Z,tt,_t,Et,ut,zt,Xt,Qt,D,vt,J,et,St,yt,Zt,ve;if(L._startClamp=L._endClamp=!1,L._dir=M,g*=45,L.scroller=N,L.scroll=w?w.time.bind(w):ct,Ht=ct(),L.vars=n,i=i||n.animation,"refreshPriority"in n&&(V_=1,n.refreshPriority===-9999&&(Il=L)),O.tweenScroll=O.tweenScroll||{top:O_(N,cn),left:O_(N,Un)},L.tweenTo=It=O.tweenScroll[M.p],L.scrubDuration=function(At){vt=wl(At)&&At,vt?D?D.duration(At):D=Ot.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:vt,paused:!0,onComplete:function(){return m&&m(L)}}):(D&&D.progress(1).kill(),D=0)},i&&(i.vars.lazy=!1,i._initted&&!L.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),L.animation=i.pause(),i.scrollTrigger=L,L.scrubDuration(f),Xt=0,l||(l=i.vars.id)),x&&((!Ys(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Fe.style&&Ot.set(z?[Fe,Gi]:N,{scrollBehavior:"auto"}),ue.forEach(function(At){return Jn(At)&&At.target===(z?Ze.scrollingElement||Gi:N)&&(At.smooth=!1)}),Bt=Jn(x.snapTo)?x.snapTo:x.snapTo==="labels"?vE(i):x.snapTo==="labelsDirectional"?yE(i):x.directional!==!1?function(At,te){return Jp(x.snapTo)(At,On()-ot<500?0:te.direction)}:Ot.utils.snap(x.snapTo),J=x.duration||{min:.1,max:2},J=Ys(J)?El(J.min,J.max):El(J,J),et=Ot.delayedCall(x.delay||vt/2||.1,function(){var At=ct(),te=On()-ot<500,Gt=It.tween;if((te||Math.abs(L.getVelocity())<10)&&!Gt&&!jh&&K!==At){var Jt=(At-it)/R,tn=i&&!P?i.totalProgress():Jt,he=te?0:(tn-Qt)/(On()-Ml)*1e3||0,De=Ot.utils.clamp(-Jt,1-Jt,la(he/2)*he/.185),un=Jt+(x.inertia===!1?0:De),Re,Pe,Me=x,si=Me.onStart,Ne=Me.onInterrupt,Bn=Me.onComplete;if(Re=Bt(un,L),wl(Re)||(Re=un),Pe=Math.round(it+Re*R),At<=I&&At>=it&&Pe!==At){if(Gt&&!Gt._initted&&Gt.data<=la(Pe-At))return;x.inertia===!1&&(De=Re-Jt),It(Pe,{duration:J(la(Math.max(la(un-tn),la(Re-tn))*.185/he/.05||0)),ease:x.ease||"power3",data:la(Pe-At),onInterrupt:function(){return et.restart(!0)&&Ne&&Ne(L)},onComplete:function(){L.update(),K=ct(),i&&(D?D.resetTo("totalProgress",Re,i._tTime/i._tDur):i.progress(Re)),Xt=Qt=i&&!P?i.totalProgress():L.progress,y&&y(L),Bn&&Bn(L)}},At,De*R,Pe-At-De*R),si&&si(L,It.tween)}}else L.isActive&&K!==At&&et.restart(!0)}).pause()),l&&(Gp[l]=L),d=L.trigger=qn(d||u!==!0&&u),ve=d&&d._gsap&&d._gsap.stRevert,ve&&(ve=ve(L)),u=u===!0?d:qn(u),mi(a)&&(a={targets:d,className:a}),u&&(p===!1||p===Ti||(p=!p&&u.parentNode&&u.parentNode.style&&Ei(u.parentNode).display==="flex"?!1:hn),L.pin=u,Lt=Ot.core.getCache(u),Lt.spacer?T=Lt.pinState:(b&&(b=qn(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Lt.spacerIsNative=!!b,b&&(Lt.spacerState=kh(b))),Lt.spacer=nt=b||Ze.createElement("div"),nt.classList.add("pin-spacer"),l&&nt.classList.add("pin-spacer-"+l),Lt.pinState=T=kh(u)),n.force3D!==!1&&Ot.set(u,{force3D:!0}),L.spacer=nt=Lt.spacer,zt=Ei(u),Z=zt[p+M.os2],Mt=Ot.getProperty(u),gt=Ot.quickSetter(u,M.a,gn),Op(u,nt,zt),Q=kh(u)),H){Vt=Ys(H)?R_(H,P_):P_,B=zh("scroller-start",l,N,M,Vt,0),dt=zh("scroller-end",l,N,M,Vt,0,B),j=B["offset"+M.op.d2];var $e=qn(Nr(N,"content")||N);Rt=this.markerStart=zh("start",l,$e,M,Vt,j,0,w),lt=this.markerEnd=zh("end",l,$e,M,Vt,j,0,w),w&&(Zt=Ot.quickSetter([Rt,lt],M.a,gn)),!q&&!(Vi.length&&Nr(N,"fixedMarkers")===!0)&&(xE(z?Fe:N),Ot.set([B,dt],{force3D:!0}),_t=Ot.quickSetter(B,M.a,gn),ut=Ot.quickSetter(dt,M.a,gn))}if(w){var Pt=w.vars.onUpdate,kt=w.vars.onUpdateParams;w.eventCallback("onUpdate",function(){L.update(0,0,1),Pt&&Pt.apply(w,kt||[])})}if(L.previous=function(){return fe[fe.indexOf(L)-1]},L.next=function(){return fe[fe.indexOf(L)+1]},L.revert=function(At,te){if(!te)return L.kill(!0);var Gt=At!==!1||!L.enabled,Jt=Nn;Gt!==L.isReverted&&(Gt&&(St=Math.max(ct(),L.scroll.rec||0),bt=L.progress,yt=i&&i.progress()),Rt&&[Rt,lt,B,dt].forEach(function(tn){return tn.style.display=Gt?"none":"block"}),Gt&&(Nn=L,L.update(Gt)),u&&(!C||!L.isActive)&&(Gt?bE(u,nt,T):Op(u,nt,Ei(u),tt)),Gt||L.update(Gt),Nn=Jt,L.isReverted=Gt)},L.refresh=function(At,te,Gt,Jt){if(!((Nn||!L.enabled)&&!te)){if(u&&At&&Ai){bn(r,"scrollEnd",j_);return}!$n&&ft&&ft(L),Nn=L,It.tween&&!Gt&&(It.tween.kill(),It.tween=0),D&&D.pause(),_&&i&&i.revert({kill:!1}).invalidate(),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var tn=Ut(),he=Kt(),De=w?w.duration():ir(N,M),un=R<=.01,Re=0,Pe=Jt||0,Me=Ys(Gt)?Gt.end:n.end,si=n.endTrigger||d,Ne=Ys(Gt)?Gt.start:n.start||(n.start===0||!d?0:u?"0 0":"0 100%"),Bn=L.pinnedContainer=n.pinnedContainer&&qn(n.pinnedContainer,L),E=d&&Math.max(0,fe.indexOf(L))||0,k=E,X,Y,G,mt,xt,wt,Dt,$t,ee,Ft,ie,ye,Se;for(H&&Ys(Gt)&&(ye=Ot.getProperty(B,M.p),Se=Ot.getProperty(dt,M.p));k--;)wt=fe[k],wt.end||wt.refresh(0,1)||(Nn=L),Dt=wt.pin,Dt&&(Dt===d||Dt===u||Dt===Bn)&&!wt.isReverted&&(Ft||(Ft=[]),Ft.unshift(wt),wt.revert(!0,!0)),wt!==fe[k]&&(E--,k--);for(Jn(Ne)&&(Ne=Ne(L)),Ne=T_(Ne,"start",L),it=U_(Ne,d,tn,M,ct(),Rt,B,L,he,at,q,De,w,L._startClamp&&"_startClamp")||(u?-.001:0),Jn(Me)&&(Me=Me(L)),mi(Me)&&!Me.indexOf("+=")&&(~Me.indexOf(" ")?Me=(mi(Ne)?Ne.split(" ")[0]:"")+Me:(Re=Hh(Me.substr(2),tn),Me=mi(Ne)?Ne:(w?Ot.utils.mapRange(0,w.duration(),w.scrollTrigger.start,w.scrollTrigger.end,it):it)+Re,si=d)),Me=T_(Me,"end",L),I=Math.max(it,U_(Me||(si?"100% 0":De),si,tn,M,ct()+Re,lt,dt,L,he,at,q,De,w,L._endClamp&&"_endClamp"))||-.001,Re=0,k=E;k--;)wt=fe[k],Dt=wt.pin,Dt&&wt.start-wt._pinPush<=it&&!w&&wt.end>0&&(X=wt.end-(L._startClamp?Math.max(0,wt.start):wt.start),(Dt===d&&wt.start-wt._pinPush<it||Dt===Bn)&&isNaN(Ne)&&(Re+=X*(1-wt.progress)),Dt===u&&(Pe+=X));if(it+=Re,I+=Re,L._startClamp&&(L._startClamp+=Re),L._endClamp&&!$n&&(L._endClamp=I||-.001,I=Math.min(I,ir(N,M))),R=I-it||(it-=.01)&&.001,un&&(bt=Ot.utils.clamp(0,1,Ot.utils.normalize(it,I,St))),L._pinPush=Pe,Rt&&Re&&(X={},X[M.a]="+="+Re,Bn&&(X[M.p]="-="+ct()),Ot.set([Rt,lt],X)),u&&!(Vp&&L.end>=ir(N,M)))X=Ei(u),mt=M===cn,G=ct(),F=parseFloat(Mt(M.a))+Pe,!De&&I>1&&(ie=(z?Ze.scrollingElement||Gi:N).style,ie={style:ie,value:ie["overflow"+M.a.toUpperCase()]},z&&Ei(Fe)["overflow"+M.a.toUpperCase()]!=="scroll"&&(ie.style["overflow"+M.a.toUpperCase()]="scroll")),Op(u,nt,X),Q=kh(u),Y=Or(u,!0),$t=q&&Ur(N,mt?Un:cn)(),p?(tt=[p+M.os2,R+Pe+gn],tt.t=nt,k=p===hn?Jh(u,M)+R+Pe:0,k&&(tt.push(M.d,k+gn),nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=k+gn)),da(tt),Bn&&fe.forEach(function(on){on.pin===Bn&&on.vars.pinSpacing!==!1&&(on._subPinOffset=!0)}),q&&ct(St)):(k=Jh(u,M),k&&nt.style.flexBasis!=="auto"&&(nt.style.flexBasis=k+gn)),q&&(xt={top:Y.top+(mt?G-it:$t)+gn,left:Y.left+(mt?$t:G-it)+gn,boxSizing:"border-box",position:"fixed"},xt[$s]=xt["max"+pa]=Math.ceil(Y.width)+gn,xt[Js]=xt["max"+$p]=Math.ceil(Y.height)+gn,xt[Ti]=xt[Ti+Rl]=xt[Ti+Al]=xt[Ti+Pl]=xt[Ti+Cl]="0",xt[hn]=X[hn],xt[hn+Rl]=X[hn+Rl],xt[hn+Al]=X[hn+Al],xt[hn+Pl]=X[hn+Pl],xt[hn+Cl]=X[hn+Cl],W=TE(T,xt,C),$n&&ct(0)),i?(ee=i._initted,Ip(1),i.render(i.duration(),!0,!0),ht=Mt(M.a)-F+R+Pe,Et=Math.abs(R-ht)>1,q&&Et&&W.splice(W.length-2,2),i.render(0,!0,!0),ee||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Ip(0)):ht=R,ie&&(ie.value?ie.style["overflow"+M.a.toUpperCase()]=ie.value:ie.style.removeProperty("overflow-"+M.a));else if(d&&ct()&&!w)for(Y=d.parentNode;Y&&Y!==Fe;)Y._pinOffset&&(it-=Y._pinOffset,I-=Y._pinOffset),Y=Y.parentNode;Ft&&Ft.forEach(function(on){return on.revert(!1,!0)}),L.start=it,L.end=I,Ht=rt=$n?St:ct(),!w&&!$n&&(Ht<St&&ct(St),L.scroll.rec=0),L.revert(!1,!0),ot=On(),et&&(K=-1,et.restart(!0)),Nn=0,i&&P&&(i._initted||yt)&&i.progress()!==yt&&i.progress(yt||0,!0).render(i.time(),!0,!0),(un||bt!==L.progress||w||_)&&(i&&!P&&i.totalProgress(w&&it<-.001&&!bt?Ot.utils.normalize(it,I,0):bt,!0),L.progress=un||(Ht-it)/R===bt?0:bt),u&&p&&(nt._pinOffset=Math.round(L.progress*ht)),D&&D.invalidate(),isNaN(ye)||(ye-=Ot.getProperty(B,M.p),Se-=Ot.getProperty(dt,M.p),Vh(B,M,ye),Vh(Rt,M,ye-(Jt||0)),Vh(dt,M,Se),Vh(lt,M,Se-(Jt||0))),un&&!$n&&L.update(),h&&!$n&&!Tt&&(Tt=!0,h(L),Tt=!1)}},L.getVelocity=function(){return(ct()-rt)/(On()-Ml)*1e3||0},L.endAnimation=function(){yl(L.callbackAnimation),i&&(D?D.progress(1):i.paused()?P||yl(i,L.direction<0,1):yl(i,i.reversed()))},L.labelToScroll=function(At){return i&&i.labels&&(it||L.refresh()||it)+i.labels[At]/i.duration()*R||0},L.getTrailing=function(At){var te=fe.indexOf(L),Gt=L.direction>0?fe.slice(0,te).reverse():fe.slice(te+1);return(mi(At)?Gt.filter(function(Jt){return Jt.vars.preventOverlaps===At}):Gt).filter(function(Jt){return L.direction>0?Jt.end<=it:Jt.start>=I})},L.update=function(At,te,Gt){if(!(w&&!Gt&&!At)){var Jt=$n===!0?St:L.scroll(),tn=At?0:(Jt-it)/R,he=tn<0?0:tn>1?1:tn||0,De=L.progress,un,Re,Pe,Me,si,Ne,Bn,E;if(te&&(rt=Ht,Ht=w?ct():Jt,x&&(Qt=Xt,Xt=i&&!P?i.totalProgress():he)),g&&u&&!Nn&&!Uh&&Ai&&(!he&&it<Jt+(Jt-rt)/(On()-Ml)*g?he=1e-4:he===1&&I>Jt+(Jt-rt)/(On()-Ml)*g&&(he=.9999)),he!==De&&L.enabled){if(un=L.isActive=!!he&&he<1,Re=!!De&&De<1,Ne=un!==Re,si=Ne||!!he!=!!De,L.direction=he>De?1:-1,L.progress=he,si&&!Nn&&(Pe=he&&!De?0:he===1?1:De===1?2:3,P&&(Me=!Ne&&$[Pe+1]!=="none"&&$[Pe+1]||$[Pe],E=i&&(Me==="complete"||Me==="reset"||Me in i))),S&&(Ne||E)&&(E||f||!i)&&(Jn(S)?S(L):L.getTrailing(S).forEach(function(G){return G.endAnimation()})),P||(D&&!Nn&&!Uh?(D._dp._time-D._start!==D._time&&D.render(D._dp._time-D._start),D.resetTo?D.resetTo("totalProgress",he,i._tTime/i._tDur):(D.vars.totalProgress=he,D.invalidate().restart())):i&&i.totalProgress(he,!!(Nn&&(ot||At)))),u){if(At&&p&&(nt.style[p+M.os2]=Z),!q)gt(bl(F+ht*he));else if(si){if(Bn=!At&&he>De&&I+1>Jt&&Jt+1>=ir(N,M),C)if(!At&&(un||Bn)){var k=Or(u,!0),X=Jt-it;N_(u,Fe,k.top+(M===cn?X:0)+gn,k.left+(M===cn?0:X)+gn)}else N_(u,nt);da(un||Bn?W:Q),Et&&he<1&&un||gt(F+(he===1&&!Bn?ht:0))}}x&&!It.tween&&!Nn&&!Uh&&et.restart(!0),a&&(Ne||v&&he&&(he<1||!Lp))&&Ll(a.targets).forEach(function(G){return G.classList[un||v?"add":"remove"](a.className)}),o&&!P&&!At&&o(L),si&&!Nn?(P&&(E&&(Me==="complete"?i.pause().totalProgress(1):Me==="reset"?i.restart(!0).pause():Me==="restart"?i.restart(!0):i[Me]()),o&&o(L)),(Ne||!Lp)&&(c&&Ne&&Up(L,c),V[Pe]&&Up(L,V[Pe]),v&&(he===1?L.kill(!1,1):V[Pe]=0),Ne||(Pe=he===1?1:3,V[Pe]&&Up(L,V[Pe]))),A&&!un&&Math.abs(L.getVelocity())>(wl(A)?A:2500)&&(yl(L.callbackAnimation),D?D.progress(1):yl(i,Me==="reverse"?1:!he,1))):P&&o&&!Nn&&o(L)}if(ut){var Y=w?Jt/w.duration()*(w._caScrollDist||0):Jt;_t(Y+(B._isFlipped?1:0)),ut(Y)}Zt&&Zt(-Jt/w.duration()*(w._caScrollDist||0))}},L.enable=function(At,te){L.enabled||(L.enabled=!0,bn(N,"resize",Tl),z||bn(N,"scroll",ca),ft&&bn(r,"refreshInit",ft),At!==!1&&(L.progress=bt=0,Ht=rt=K=ct()),te!==!1&&L.refresh())},L.getTween=function(At){return At&&It?It.tween:D},L.setPositions=function(At,te,Gt,Jt){if(w){var tn=w.scrollTrigger,he=w.duration(),De=tn.end-tn.start;At=tn.start+De*At/he,te=tn.start+De*te/he}L.refresh(!1,!1,{start:E_(At,Gt&&!!L._startClamp),end:E_(te,Gt&&!!L._endClamp)},Jt),L.update()},L.adjustPinSpacing=function(At){if(tt&&At){var te=tt.indexOf(M.d)+1;tt[te]=parseFloat(tt[te])+At+gn,tt[1]=parseFloat(tt[1])+At+gn,da(tt)}},L.disable=function(At,te){if(L.enabled&&(At!==!1&&L.revert(!0,!0),L.enabled=L.isActive=!1,te||D&&D.pause(),St=0,Lt&&(Lt.uncache=1),ft&&Sn(r,"refreshInit",ft),et&&(et.pause(),It.tween&&It.tween.kill()&&(It.tween=0)),!z)){for(var Gt=fe.length;Gt--;)if(fe[Gt].scroller===N&&fe[Gt]!==L)return;Sn(N,"resize",Tl),z||Sn(N,"scroll",ca)}},L.kill=function(At,te){L.disable(At,te),D&&!te&&D.kill(),l&&delete Gp[l];var Gt=fe.indexOf(L);Gt>=0&&fe.splice(Gt,1),Gt===Zn&&Xh>0&&Zn--,Gt=0,fe.forEach(function(Jt){return Jt.scroller===L.scroller&&(Gt=1)}),Gt||$n||(L.scroll.rec=0),i&&(i.scrollTrigger=null,At&&i.revert({kill:!1}),te||i.kill()),Rt&&[Rt,lt,B,dt].forEach(function(Jt){return Jt.parentNode&&Jt.parentNode.removeChild(Jt)}),Il===L&&(Il=0),u&&(Lt&&(Lt.uncache=1),Gt=0,fe.forEach(function(Jt){return Jt.pin===u&&Gt++}),Gt||(Lt.spacer=0)),n.onKill&&n.onKill(L)},fe.push(L),L.enable(!1,!1),ve&&ve(L),i&&i.add&&!R){var se=L.update;L.update=function(){L.update=se,it||I||L.refresh()},Ot.delayedCall(.01,L.update),R=.01,it=I=0}else L.refresh();u&&SE()},r.register=function(n){return ha||(Ot=n||q_(),X_()&&window.document&&r.enable(),ha=Sl),ha},r.defaults=function(n){if(n)for(var i in n)Bh[i]=n[i];return Bh},r.disable=function(n,i){Sl=0,fe.forEach(function(o){return o[i?"kill":"disable"](n)}),Sn(me,"wheel",ca),Sn(Ze,"scroll",ca),clearInterval(Dh),Sn(Ze,"touchcancel",nr),Sn(Fe,"touchstart",nr),Oh(Sn,Ze,"pointerdown,touchstart,mousedown",A_),Oh(Sn,Ze,"pointerup,touchend,mouseup",C_),Zh.kill(),Nh(Sn);for(var s=0;s<ue.length;s+=3)Fh(Sn,ue[s],ue[s+1]),Fh(Sn,ue[s],ue[s+2])},r.enable=function(){if(me=window,Ze=document,Gi=Ze.documentElement,Fe=Ze.body,Ot&&(Ll=Ot.utils.toArray,El=Ot.utils.clamp,kp=Ot.core.context||nr,Ip=Ot.core.suppressOverwrites||nr,Xp=me.history.scrollRestoration||"auto",Hp=me.pageYOffset,Ot.core.globals("ScrollTrigger",r),Fe)){Sl=1,fa=document.createElement("div"),fa.style.height="100vh",fa.style.position="absolute",ex(),mE(),Qe.register(Ot),r.isTouch=Qe.isTouch,hs=Qe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),zp=Qe.isTouch===1,bn(me,"wheel",ca),k_=[me,Ze,Gi,Fe],Ot.matchMedia?(r.matchMedia=function(l){var c=Ot.matchMedia(),h;for(h in l)c.add(h,l[h]);return c},Ot.addEventListener("matchMediaInit",function(){return Kp()}),Ot.addEventListener("matchMediaRevert",function(){return Q_()}),Ot.addEventListener("matchMedia",function(){Zs(0,1),to("matchMedia")}),Ot.matchMedia("(orientation: portrait)",function(){return Np(),Np})):console.warn("Requires GSAP 3.11.0 or later"),Np(),bn(Ze,"scroll",ca);var n=Fe.style,i=n.borderTopStyle,s=Ot.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=Or(Fe),cn.m=Math.round(o.top+cn.sc())||0,Un.m=Math.round(o.left+Un.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),Dh=setInterval(I_,250),Ot.delayedCall(.5,function(){return Uh=0}),bn(Ze,"touchcancel",nr),bn(Fe,"touchstart",nr),Oh(bn,Ze,"pointerdown,touchstart,mousedown",A_),Oh(bn,Ze,"pointerup,touchend,mouseup",C_),Bp=Ot.utils.checkPrefix("transform"),qh.push(Bp),ha=On(),Zh=Ot.delayedCall(.2,Zs).pause(),ua=[Ze,"visibilitychange",function(){var l=me.innerWidth,c=me.innerHeight;Ze.hidden?(b_=l,w_=c):(b_!==l||w_!==c)&&Tl()},Ze,"DOMContentLoaded",Zs,me,"load",Zs,me,"resize",Tl],Nh(bn),fe.forEach(function(l){return l.enable(0,1)}),a=0;a<ue.length;a+=3)Fh(Sn,ue[a],ue[a+1]),Fh(Sn,ue[a],ue[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Lp=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Dh)||(Dh=i)&&setInterval(I_,i),"ignoreMobileResize"in n&&(zp=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Nh(Sn)||Nh(bn,n.autoRefreshEvents||"none"),G_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=qn(n),o=ue.indexOf(s),a=js(s);~o&&ue.splice(o,a?6:2),i&&(a?Vi.unshift(me,i,Fe,i,Gi,i):Vi.unshift(s,i))},r.clearMatchMedia=function(n){fe.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(mi(n)?qn(n):n).getBoundingClientRect(),a=o[s?$s:Js]*i||0;return s?o.right-a>0&&o.left+a<me.innerWidth:o.bottom-a>0&&o.top+a<me.innerHeight},r.positionInViewport=function(n,i,s){mi(n)&&(n=qn(n));var o=n.getBoundingClientRect(),a=o[s?$s:Js],l=i==null?a/2:i in Kh?Kh[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/me.innerWidth:(o.top+l)/me.innerHeight},r.killAll=function(n){if(fe.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Qs.killAll||[];Qs={},i.forEach(function(s){return s()})}},r})();ce.version="3.12.5";ce.saveStyles=function(r){return r?Ll(r).forEach(function(t){if(t&&t.style){var e=pi.indexOf(t);e>=0&&pi.splice(e,5),pi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Ot.core.getCache(t),kp())}}):pi};ce.revert=function(r,t){return Kp(!r,t)};ce.create=function(r,t){return new ce(r,t)};ce.refresh=function(r){return r?Tl():(ha||ce.register())&&Zs(!0)};ce.update=function(r){return++ue.cache&&Fr(r===!0?2:0)};ce.clearScrollMemory=tx;ce.maxScroll=function(r,t){return ir(r,t?Un:cn)};ce.getScrollFunc=function(r,t){return Ur(qn(r),t?Un:cn)};ce.getById=function(r){return Gp[r]};ce.getAll=function(){return fe.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ce.isScrolling=function(){return!!Ai};ce.snapDirectional=Jp;ce.addEventListener=function(r,t){var e=Qs[r]||(Qs[r]=[]);~e.indexOf(t)||e.push(t)};ce.removeEventListener=function(r,t){var e=Qs[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ce.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,h){var f=[],d=[],u=Ot.delayedCall(i,function(){h(f,d),f=[],d=[]}).pause();return function(p){f.length||u.restart(!0),f.push(p.trigger),d.push(p),s<=f.length&&u.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Jn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Jn(s)&&(s=s(),bn(ce,"refresh",function(){return s=t.batchMax()})),Ll(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ce.create(c))}),e};var F_=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Fp=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Qe.isTouch?" pinch-zoom":""):"none",t===Gi&&r(Fe,e)},Gh={auto:1,scroll:1},AE=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Ot.core.getCache(s),a=On(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Fe&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Gh[(l=Ei(s)).overflowY]||Gh[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!js(s)&&(Gh[(l=Ei(s)).overflowY]||Gh[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},ix=function(t,e,n,i){return Qe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&AE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&bn(Ze,Qe.eventTypes[0],z_,!1,!0)},onDisable:function(){return Sn(Ze,Qe.eventTypes[0],z_,!0)}})},CE=/(input|label|select|textarea)/i,B_,z_=function(t){var e=CE.test(t.target.tagName);(e||B_)&&(t._gsapAllow=!0,B_=e)},RE=function(t){Ys(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=qn(t.target)||Gi,h=Ot.core.globals().ScrollSmoother,f=h&&h.get(),d=hs&&(t.content&&qn(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),u=Ur(c,cn),p=Ur(c,Un),_=1,g=(Qe.isTouch&&me.visualViewport?me.visualViewport.scale*me.visualViewport.width:me.outerWidth)/me.innerWidth,m=0,y=Jn(i)?function(){return i(a)}:function(){return i||2.8},v,x,C=ix(c,t.type,!0,s),b=function(){return x=!1},w=nr,A=nr,S=function(){l=ir(c,cn),A=El(hs?1:0,l),n&&(w=El(0,ir(c,Un))),v=Ks},M=function(){d._gsap.y=bl(parseFloat(d._gsap.y)+u.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},P=function(){if(x){requestAnimationFrame(b);var H=bl(a.deltaY/2),at=A(u.v-H);if(d&&at!==u.v+u.offset){u.offset=at-u.v;var L=bl((parseFloat(d&&d._gsap.y)||0)-u.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",d._gsap.y=L+"px",u.cacheID=ue.cache,Fr()}return!0}u.offset&&M(),x=!0},N,O,z,q,V=function(){S(),N.isActive()&&N.vars.scrollY>l&&(u()>l?N.progress(1)&&u(l):N.resetTo("scrollY",l))};return d&&Ot.set(d,{y:"+=0"}),t.ignoreCheck=function($){return hs&&$.type==="touchmove"&&P($)||_>1.05&&$.type!=="touchstart"||a.isGesturing||$.touches&&$.touches.length>1},t.onPress=function(){x=!1;var $=_;_=bl((me.visualViewport&&me.visualViewport.scale||1)/g),N.pause(),$!==_&&Fp(c,_>1.01?!0:n?!1:"x"),O=p(),z=u(),S(),v=Ks},t.onRelease=t.onGestureStart=function($,H){if(u.offset&&M(),!H)q.restart(!0);else{ue.cache++;var at=y(),L,ft;n&&(L=p(),ft=L+at*.05*-$.velocityX/.227,at*=F_(p,L,ft,ir(c,Un)),N.vars.scrollX=w(ft)),L=u(),ft=L+at*.05*-$.velocityY/.227,at*=F_(u,L,ft,ir(c,cn)),N.vars.scrollY=A(ft),N.invalidate().duration(at).play(.01),(hs&&N.vars.scrollY>=l||L>=l-1)&&Ot.to({},{onUpdate:V,duration:at})}o&&o($)},t.onWheel=function(){N._ts&&N.pause(),On()-m>1e3&&(v=0,m=On())},t.onChange=function($,H,at,L,ft){if(Ks!==v&&S(),H&&n&&p(w(L[2]===H?O+($.startX-$.x):p()+H-L[1])),at){u.offset&&M();var Ut=ft[2]===at,Kt=Ut?z+$.startY-$.y:u()+at-ft[1],K=A(Kt);Ut&&Kt!==K&&(z+=K-Kt),u(K)}(at||H)&&Fr()},t.onEnable=function(){Fp(c,n?!1:"x"),ce.addEventListener("refresh",V),bn(me,"resize",V),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),C.enable()},t.onDisable=function(){Fp(c,!0),Sn(me,"resize",V),ce.removeEventListener("refresh",V),C.kill()},t.lockAxis=t.lockAxis!==!1,a=new Qe(t),a.iOS=hs,hs&&!u()&&u(1),hs&&Ot.ticker.add(nr),q=a._dc,N=Ot.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:nx(u,u(),function(){return N.pause()})},onUpdate:Fr,onComplete:q.vars.onComplete}),a};ce.sort=function(r){return fe.sort(r||function(t,e){return(t.vars.refreshPriority||0)*-1e6+t.start-(e.start+(e.vars.refreshPriority||0)*-1e6)})};ce.observe=function(r){return new Qe(r)};ce.normalizeScroll=function(r){if(typeof r>"u")return Yn;if(r===!0&&Yn)return Yn.enable();if(r===!1){Yn&&Yn.kill(),Yn=r;return}var t=r instanceof Qe?r:RE(r);return Yn&&Yn.target===t.target&&Yn.kill(),js(t.target)&&(Yn=t),t};ce.core={_getVelocityProp:Lh,_inputObserver:ix,_scrollers:ue,_proxies:Vi,bridge:{ss:function(){Ai||to("scrollStart"),Ai=On()},ref:function(){return Nn}}};q_()&&Ot.registerPlugin(ce);var PE="1.1.20";function sx(r,t,e){return Math.max(r,Math.min(t,e))}function IE(r,t,e){return(1-e)*r+e*t}function LE(r,t,e,n){return IE(r,t,1-Math.exp(-e*n))}function DE(r,t){return(r%t+t)%t}var UE=class{constructor(){Yt(this,"isRunning",!1);Yt(this,"value",0);Yt(this,"from",0);Yt(this,"to",0);Yt(this,"currentTime",0);Yt(this,"lerp");Yt(this,"duration");Yt(this,"easing");Yt(this,"onUpdate")}advance(r){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=r;let e=sx(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=LE(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(r,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function NE(r,t){let e;return function(...n){let i=this;clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(i,n)},t)}}var OE=class{constructor(r,t,{autoResize:e=!0,debounce:n=250}={}){Yt(this,"width",0);Yt(this,"height",0);Yt(this,"scrollHeight",0);Yt(this,"scrollWidth",0);Yt(this,"debouncedResize");Yt(this,"wrapperResizeObserver");Yt(this,"contentResizeObserver");Yt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Yt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Yt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=t,e&&(this.debouncedResize=NE(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},ox=class{constructor(){Yt(this,"events",{})}emit(r,...t){let e=this.events[r]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(r,t){return this.events[r]?.push(t)||(this.events[r]=[t]),()=>{this.events[r]=this.events[r]?.filter(e=>t!==e)}}off(r,t){this.events[r]=this.events[r]?.filter(e=>t!==e)}destroy(){this.events={}}},rx=100/6,us={passive:!1},FE=class{constructor(r,t={wheelMultiplier:1,touchMultiplier:1}){Yt(this,"touchStart",{x:0,y:0});Yt(this,"lastDelta",{x:0,y:0});Yt(this,"window",{width:0,height:0});Yt(this,"emitter",new ox);Yt(this,"onTouchStart",r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Yt(this,"onTouchMove",r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Yt(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Yt(this,"onWheel",r=>{let{deltaX:t,deltaY:e,deltaMode:n}=r,i=n===1?rx:n===2?this.window.width:1,s=n===1?rx:n===2?this.window.height:1;t*=i,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:r})});Yt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=t,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,us),this.element.addEventListener("touchstart",this.onTouchStart,us),this.element.addEventListener("touchmove",this.onTouchMove,us),this.element.addEventListener("touchend",this.onTouchEnd,us)}on(r,t){return this.emitter.on(r,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,us),this.element.removeEventListener("touchstart",this.onTouchStart,us),this.element.removeEventListener("touchmove",this.onTouchMove,us),this.element.removeEventListener("touchend",this.onTouchEnd,us)}},ax=class{constructor({wrapper:r=window,content:t=document.documentElement,eventsTarget:e=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=b=>Math.min(1,1.001-Math.pow(2,-10*b)),lerp:c=.1,infinite:h=!1,orientation:f="vertical",gestureOrientation:d="vertical",touchMultiplier:u=1,wheelMultiplier:p=1,autoResize:_=!0,prevent:g,virtualScroll:m,overscroll:y=!0,autoRaf:v=!1,anchors:x=!1,__experimental__naiveDimensions:C=!1}={}){Yt(this,"_isScrolling",!1);Yt(this,"_isStopped",!1);Yt(this,"_isLocked",!1);Yt(this,"_preventNextNativeScrollEvent",!1);Yt(this,"_resetVelocityTimeout",null);Yt(this,"__rafID",null);Yt(this,"isTouching");Yt(this,"time",0);Yt(this,"userData",{});Yt(this,"lastVelocity",0);Yt(this,"velocity",0);Yt(this,"direction",0);Yt(this,"options");Yt(this,"targetScroll");Yt(this,"animatedScroll");Yt(this,"animate",new UE);Yt(this,"emitter",new ox);Yt(this,"dimensions");Yt(this,"virtualScroll");Yt(this,"onScrollEnd",r=>{r instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&r.stopPropagation()});Yt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Yt(this,"onClick",r=>{let e=r.composedPath().find(n=>n instanceof HTMLAnchorElement&&n.getAttribute("href")?.startsWith("#"));if(e){let n=e.getAttribute("href");if(n){let i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0;this.scrollTo(n,i)}}});Yt(this,"onPointerDown",r=>{r.button===1&&this.reset()});Yt(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;let{deltaX:t,deltaY:e,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:e,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";let o=t===0&&e===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let l=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&t===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let h=this.options.prevent;if(c.find(g=>g instanceof HTMLElement&&(typeof h=="function"&&h?.(g)||g.hasAttribute?.("data-lenis-prevent")||i&&g.hasAttribute?.("data-lenis-prevent-touch")||s&&g.hasAttribute?.("data-lenis-prevent-wheel"))))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let d=e;this.options.gestureOrientation==="both"?d=Math.abs(e)>Math.abs(t)?e:t:this.options.gestureOrientation==="horizontal"&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&e>0||this.animatedScroll===this.limit&&e<0))&&(n.lenisStopPropagation=!0),n.preventDefault();let u=i&&this.options.syncTouch,_=i&&n.type==="touchend"&&Math.abs(d)>5;_&&(d=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+d,{programmatic:!1,...u?{lerp:_?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Yt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Yt(this,"raf",r=>{let t=r-(this.time||r);this.time=r,this.animate.advance(t*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=PE,(!r||r===document.documentElement)&&(r=window),this.options={wrapper:r,content:t,eventsTarget:e,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:h,gestureOrientation:d,orientation:f,touchMultiplier:u,wheelMultiplier:p,autoResize:_,prevent:g,virtualScroll:m,overscroll:y,autoRaf:v,anchors:x,__experimental__naiveDimensions:C},this.dimensions=new OE(r,t,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.addEventListener("click",this.onClick,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new FE(e,{touchMultiplier:u,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.removeEventListener("click",this.onClick,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,t){return this.emitter.on(r,t)}off(r,t){return this.emitter.off(r,t)}setScroll(r){this.isHorizontal?this.options.wrapper.scrollTo({left:r,behavior:"instant"}):this.options.wrapper.scrollTo({top:r,behavior:"instant"})}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(r,{offset:t=0,immediate:e=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:h=!0,userData:f}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let d;if(typeof r=="string"?d=document.querySelector(r):r instanceof HTMLElement&&r?.nodeType&&(d=r),d){if(this.options.wrapper!==window){let p=this.rootElement.getBoundingClientRect();t-=this.isHorizontal?p.left:p.top}let u=d.getBoundingClientRect();r=(this.isHorizontal?u.left:u.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=t,r=Math.round(r),this.options.infinite?h&&(this.targetScroll=this.animatedScroll=this.scroll):r=sx(0,r,this.limit),r===this.targetScroll){a?.(this),l?.(this);return}if(this.userData=f??{},e){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}h||(this.targetScroll=r),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a?.(this)},onUpdate:(d,u)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),h&&(this.targetScroll=d),u||this.emit(),u&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let r=this.options.wrapper;return this.isHorizontal?r.scrollX??r.scrollLeft:r.scrollY??r.scrollTop}get scroll(){return this.options.infinite?DE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var jt=(r,t=document)=>t.querySelector(r),We=(r,t=document)=>[...t.querySelectorAll(r)],Be=matchMedia("(prefers-reduced-motion: reduce)"),rn=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n)),Te=(r,t,e)=>Math.min(e,Math.max(t,r)),rr=(r=6,t=1)=>({x:0,v:0,passo(e,n){for(let i=Math.ceil(n/.008),s=n/i;i-- >0;)this.v+=(r*r*(e-this.x)-2*t*r*this.v)*s,this.x+=this.v*s;return this.x}}),Ee={x:0,y:0,quando:-1e9},Wt={R:null,env:null,leve:!1};addEventListener("pointermove",r=>{Ee.quando=performance.now(),Ee.px=r.clientX,Ee.py=r.clientY,Ee.tx=r.clientX/innerWidth*2-1,Ee.ty=1-r.clientY/innerHeight*2},{passive:!0});function Ul(r,t,e){let n=Math.max(0,r.top),i=Math.min(e,r.bottom);return i-n<2||r.width<2?!1:(Wt.R.setViewport(r.left,e-r.bottom,r.width,r.height),Wt.R.setScissor(Math.max(0,r.left),e-i,Math.min(t,r.right)-Math.max(0,r.left),i-n),!0)}var ma=(r,t,e)=>{let n=Math.sign(t)===Math.sign(r.x)?Math.max(.06,1-(Math.abs(r.x)/e)**2):1;r.x+=t*n,r.v=0};function no(r,t=[0,0,0],e=1.7){let n=new Er(14937599,e);n.position.set(t[0]+4.5,t[1]+3.2,t[2]-5),n.target.position.set(...t);let i=new Er(16773340,e*.22);i.position.set(t[0]+5,t[1]+.5,t[2]+5),i.target.position.set(...t),r.add(n,n.target,i,i.target)}var jp;async function Br(r,t,{refletida:e=!1,direta:n=!0}={}){let i=Wt.R,s=[];e&&(jp??(jp=new Qn(1,1,{type:Ar})),r.traverse(a=>{a.material?.transmission>0&&(s.push([a,a.material]),a.material=null)}),i.setRenderTarget(jp),i.compile(r,t),i.setRenderTarget(null),s.forEach(([a,l])=>{a.material=l})),n&&i.compile(r,t);let o=performance.now()+15e3;await new Promise(a=>{let l=()=>performance.now()>o||i.info.programs.every(c=>c.isReady())?a():setTimeout(l,16);l()})}function io(r,t,e,n=2.5,i=1024){let s=new Er(16774370,n);return s.position.set(t[0]-3.2,t[1]+6,t[2]+5.4),s.target.position.set(...t),s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=5,s.shadow.normalBias=.025,s.shadow.bias=-4e-4,Object.assign(s.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:.5,far:24}),r.add(s,s.target),s}function Qp(r,{arrastar:t,soltar:e,clicar:n,passar:i}){let s=!1,o=0,a=0,l=0,c=0,h=0,f=0,d=0,u=0;r.addEventListener("pointerdown",_=>{_.button||(s=!0,o=l=_.clientX,a=c=_.clientY,h=d=u=0,f=_.timeStamp,r.setPointerCapture(_.pointerId))}),r.addEventListener("pointermove",_=>{if(s){let g=_.clientX-o,m=_.clientY-a,y=Math.max(8,_.timeStamp-f);o=_.clientX,a=_.clientY,h=Math.max(h,Math.hypot(_.clientX-l,_.clientY-c)),h>6&&(d=Te(d*.4+.6*(g*7/y),-6,6),u=Te(u*.4+.6*(m*7/y),-6,6),t(g*.007,m*.007),r.classList.add("girando")),f=_.timeStamp}else _.pointerType==="mouse"&&_.timeStamp-f>60&&(f=_.timeStamp,r.classList.toggle("clicavel",!!i?.(_)))});let p=(_,g)=>{s&&(s=!1,r.classList.remove("girando"),_.timeStamp-f>90&&(d=u=0),e?.(d,u),g&&h<=6&&n?.(_))};r.addEventListener("pointerup",_=>p(_,!0)),r.addEventListener("pointercancel",_=>p(_,!1)),r.addEventListener("pointerleave",()=>i?.(null))}var lx=new sh;function tm(r,t,e,n){let i=t.getBoundingClientRect();lx.setFromCamera(new st((r.clientX-i.left)/i.width*2-1,1-(r.clientY-i.top)/i.height*2),e);for(let s of lx.intersectObject(n,!0))for(let o=s.object;o;o=o.parent)if(o.userData.id)return o.userData.id;return null}var em=(r,t)=>({x:Te(((Ee.px??r-120)-r)/(innerWidth*.42),-1.1,1.1),y:Te(-((Ee.py??t)-t)/(innerHeight*.5),-1,1)}),nm=(r,t=0)=>{let e=r.getBoundingClientRect();return em(e.left+e.width*(.5+t),e.top+e.height*.4)},eo=class{constructor(t,e){Object.assign(this,{giroM:rr(3.4,.9),fov:28,alt:.14,az:0,sombra:276027,chao:0,forca:.3,...e}),this.secao=jt("#"+t),this.el=jt(".palco",this.secao),this.t=0,Qp(this.el,{arrastar:n=>{this.solto=!1,ma(this.giroM,n,this.limite??1.3)},soltar:n=>{this.solto=!0,this.giroM.v=n},clicar:n=>{let i=this.alvo(n);i&&this.clicar?.(i)},passar:n=>this.perto=n&&this.clicar?this.alvo(n):null}),this.solto=!0}alvo(t){return this.pronto?(this.cam.clearViewOffset(),this.cam.updateMatrixWorld(),tm(t,this.el,this.cam,this.raiz)):null}iniciar(){let t=this.cena=new Vn;if(t.environment=Wt.env,t.environmentIntensity=.72,this.cam=new en(this.fov,1,.1,80),io(t,this.centro,this.L*.62,2.3,Wt.leve?512:1024),no(t,this.centro),this.chao!==null){let e=new ne(new ln(60,60),new Ps({color:this.sombra,opacity:this.forca}));e.rotation.x=-Math.PI/2,e.position.y=this.chao,e.receiveShadow=!0,t.add(e)}this.raiz=new re,t.add(this.raiz),this.montar(this.raiz,this),this.pronto=!0,Br(t,this.cam).then(()=>{this.pode=!0})}guardar(){this.guardado=!0,this.cena.traverse(t=>{t.geometry?.dispose(),t.isLight&&t.shadow?.map&&(t.shadow.map.dispose(),t.shadow.map=null)})}desenhar(t,e,n){let i=this.secao.getBoundingClientRect();if(!this.pronto)if(i.top<n*1.4&&i.bottom>0&&(!this.precisa||this.precisa()))this.iniciar();else return;if(i.top>n*3||i.bottom<-n*2){this.guardado||this.guardar();return}if(!this.pode||!Ul(i,e,n))return;this.guardado=!1;let s=this.el.getBoundingClientRect(),o=s.width/s.height;this.t+=t,this.solto&&this.giroM.passo(0,t);let a=Te((s.top+s.height/2-n/2)/n,-1,1);this.raiz.rotation.y=this.giroM.x+(Be.matches?0:a*(this.rolagem??.35)),this.animar?.(t,this);let l=Math.tan(this.fov*Math.PI/360),c=Math.max(this.A/2/l,this.L/2/(l*o)),h=Be.matches?0:1,f=this.az+Ee.x*.07*h,d=Math.max(.01,this.alt+Ee.y*.035*h),u=this.centro;this.cam.position.set(u[0]+Math.sin(f)*Math.cos(d)*c,u[1]+Math.sin(d)*c,u[2]+Math.cos(f)*Math.cos(d)*c),this.cam.lookAt(...u),this.cam.aspect=o,this.cam.setViewOffset(s.width,s.height,i.left-s.left,i.top-s.top,i.width,i.height),Wt.R.render(this.cena,this.cam)}};var ga=`
float hz(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rz(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbz(vec3 p){ return .5*rz(p)+.27*rz(p*2.1+7.)+.15*rz(p*4.3+3.)+.08*rz(p*8.7); }
`;function cx(){let r=new Vn,t=(e,n,i,s,o,a,l=[1,1,1])=>{let c=new ne(new ln(e,n),new vi({color:new Nt(...l).multiplyScalar(a),side:Kn}));c.position.set(i,s,o),c.lookAt(0,0,0),r.add(c)};return r.add(new ne(new hi(20,32,24),new vn({side:Pn,vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; void main(){ float a=p.y; vec3 q=mix(vec3(.62,.58,.53),vec3(.5,.5,.51),smoothstep(-.15,.15,a)); q=mix(q,vec3(.72,.72,.74),smoothstep(.2,1.,a)); gl_FragColor=vec4(q,1.); }"}))),t(3.4,8,-7,2.4,4.2,6.2,[1,.975,.94]),t(.9,9,7.4,1.2,2.4,8.5,[.95,.98,1]),t(1.3,9,5.2,1.5,-6.2,7),t(1.3,9,-6,1.5,-5.8,5),t(7,4,0,9,1.5,4.2),t(1.7,9,-4.1,1,6.6,.03),t(2.2,9,6.3,.5,5,.05),t(5,5,1.6,.5,9.5,.3),r}var im={};function rm(r,t,e,n){if(im[r])return im[r];let i=new Float32Array(t*t);e(i,t);let s=new Uint8Array(t*t*4),o=(l,c)=>i[(c+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let c=0;c<t;c++){let h=(o(c-1,l)-o(c+1,l))*n,f=(o(c,l-1)-o(c,l+1))*n,d=Math.hypot(h,f,1),u=(l*t+c)*4;s[u]=h/d*127+128,s[u+1]=f/d*127+128,s[u+2]=1/d*127+128,s[u+3]=255}let a=new Xa(s,t,t);return a.wrapS=a.wrapT=za,a.magFilter=xi,a.minFilter=Ni,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,im[r]=a}var sm=r=>()=>(r=r*16807%2147483647)/2147483647,Qh=(r,t,e)=>{let n=new Float32Array(r.length);for(let[i,s]of[[1,0],[0,1]]){for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=0;for(let c=-e;c<=e;c++)l+=r[(o+c*s+t)%t*t+(a+c*i+t)%t];n[o*t+a]=l/(2*e+1)}r.set(n)}},BE=()=>rm("plastico",256,(r,t)=>{let e=sm(7);for(let n=0;n<r.length;n++)r[n]=e();Qh(r,t,2),Qh(r,t,2)},1.6),zE=()=>rm("papel",256,(r,t)=>{let e=sm(19),n=new Float32Array(r.length);for(let i=0;i<r.length;i++)r[i]=e(),n[i]=e();Qh(r,t,1),Qh(n,t,5);for(let i=0;i<r.length;i++)r[i]=r[i]*.5+n[i]*3},.9),hx=()=>rm("tecido",128,(r,t)=>{let e=sm(5);for(let n=0;n<t;n++)for(let i=0;i<t;i++)r[n*t+i]=Math.sin((i+n)*Math.PI/4)*.25+Math.sin((i-n)*Math.PI/4)*.25+e()*.2},1.2),kE=(r,t,e=t)=>{let n=r.clone();return n.repeat.set(t,e),n.needsUpdate=!0,n},xe=(r,t={})=>new Is({color:r,roughness:.5,...t}),zr=(r,t={})=>xe(r,{roughness:.4,clearcoat:.12,clearcoatRoughness:.3,normalMap:BE(),normalScale:new st(.1,.1),...t}),Nl=(r={})=>new Is({roughness:.62,normalMap:kE(zE(),3,6),normalScale:new st(.16,.16),clearcoat:.12,clearcoatRoughness:.45,...r}),ro=(r,t,e)=>(r.onBeforeCompile=e,r.customProgramCacheKey=()=>t,r),_a=(r={},t=.02,e=.42)=>ro(xe(16055290,{transparent:!0,roughness:.03,depthWrite:!1,envMapIntensity:1.15,...r}),"fino"+t+e,n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); vec3 esp=totalSpecular; float br=max(esp.r,max(esp.g,esp.b)); float bd=smoothstep(.55,1.,fr); vec3 vd=mix(vec3(.93,.97,.96),vec3(.36,.43,.43),bd); diffuseColor.a=clamp(${t.toFixed(3)}+bd*${e.toFixed(3)}+br*1.1,0.,1.); outgoingLight=mix(vd,esp/max(br,.001)*min(br,1.6),clamp(br*1.5,0.,1.));
#include <opaque_fragment>`)}),om=()=>Wt.leve?_a({},.03,.5):ro(xe(16777215,{transmission:1,thickness:.1,ior:1.47,roughness:.015,specularIntensity:1,envMapIntensity:1.1,attenuationColor:new Nt(14479337),attenuationDistance:1.6}),"vidro",r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); outgoingLight=mix(outgoingLight,vec3(.2,.27,.26)+totalSpecular,smoothstep(.6,1.,fr)*.62);
#include <opaque_fragment>`)});function ux(){let r={alt:{value:new U(1,1,1)},incl:{value:new st},ca:{value:new Nt},cb:{value:new Nt},cc:{value:new Nt},raio:{value:.4},luzT:{value:1},espuma:{value:1}},t=xe(16777215,{roughness:.1,specularIntensity:.7,envMapIntensity:.55});return ro(t,"liquido",e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float parte; uniform vec3 alt; uniform vec2 incl; uniform float raio; varying vec3 vq; varying float topo;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal; if(parte>1.5) objectNormal=normalize(vec3(-incl.x,1.,-incl.y)+vec3(position.x,0.,position.z)/raio*-.9*smoothstep(raio*.8,raio,length(position.xz)));").replace("#include <begin_vertex>","vec3 transformed=position; float nv=alt.z+dot(position.xz,incl); if(parte>1.5){ float b=length(position.xz)/raio; transformed.y=nv+.032*pow(b,9.); } else if(parte>.5) transformed.y=mix(raio,nv+.032,position.y); vq=transformed; topo=nv; "),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 alt,ca,cb,cc; uniform float raio,luzT,espuma; varying vec3 vq; varying float topo;`+ga+`
      float bolhas(vec3 p,float e){ vec3 i=floor(p*e),f=fract(p*e); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z),o=vec3(hz(i+g),hz(i+g+17.),hz(i+g+41.))*.8+.1; d=min(d,length(g+o-f)/(.35+.5*hz(i+g+5.))); } return d; }`).replace("#include <color_fragment>",`
      float n1=(fbz(vq*vec3(7.,3.,7.))-.5)*.05, n2=(fbz(vq*vec3(16.,11.,16.)+9.)-.5)*.03; float y=vq.y;
      float a1=smoothstep(-.012,.02,y-alt.x-n1*step(.001,alt.y-alt.x)), a2=smoothstep(-.018,.018,y-alt.y-n2);
      vec3 corL=mix(mix(ca,cb,a1),cc,a2); float veu=(fbz(vq*vec3(3.,1.2,3.))-.5); corL*=1.+veu*.22;
      float faixaB=a1*(1.-a2); corL*=1.-faixaB*.2*(1.-fbz(vq*34.)); 
      float fio=exp(-pow((topo+.018-y)/.024,2.)), bl=bolhas(vq,24.); vec3 esp2=mix(corL,vec3(.97,.94,.88),.55); corL=mix(corL,mix(esp2*.8,esp2*1.12,smoothstep(.62,.95,bl)),fio*espuma*.75);
      diffuseColor.rgb=corL;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { vec3 N=normalize(normal),V=normalize(vViewPosition); float corda=abs(dot(N,V)); vec3 passa=pow(max(corL,vec3(.002)),vec3(mix(.75,1.55,corda))); float beira=smoothstep(0.,.55,corda); float claro=smoothstep(.02,.5,dot(corL,vec3(.33))); 
        diffuseColor.rgb*=mix(.72,.4,claro)*mix(.5,1.,beira); float lente=mix(1.,.6+.62*exp(-pow((N.x-.3)/.26,2.))+.3*exp(-pow((N.x+.5)/.16,2.)),claro); passa=mix(passa,passa*passa*1.25,claro*smoothstep(.45,1.,abs(N.x))*.8); totalEmissiveRadiance+=passa*lente*luzT*(.16+.62*claro)*mix(.42,1.,beira)*(1.-.35*exp(-pow((N.x-.12)/.42,2.))*(1.-claro)); }`)}),Object.assign(t,{u:r})}var VE=`uniform vec4 giroC; uniform vec3 pivoC; uniform vec2 faixaC; uniform vec3 eixoC;
vec3 torce(vec3 v,float w){ float a=giroC.x*w,b=giroC.y*w; v=vec3(v.x*cos(b)-v.y*sin(b),v.x*sin(b)+v.y*cos(b),v.z); return vec3(v.x*cos(a)+v.z*sin(a),v.y,-v.x*sin(a)+v.z*cos(a)); }
float pesoC(vec3 p){ return smoothstep(faixaC.x,faixaC.y,dot(p-pivoC,eixoC)); }`;function am({comp:r=.02,dens:t=120,giro:e,brilho:n=.35}){let i=new tl({vertexColors:!0,roughness:.8-n*.25,envMapIntensity:.85});return ro(i,"pelo",s=>{Object.assign(s.uniforms,e,{comp:{value:r},dens:{value:t}}),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float camada, ao; uniform float comp; varying vec3 vb; varying float vk, vao;`+VE).replace("#include <beginnormal_vertex>","float wc=pesoC(position); vec3 objectNormal=torce(normal,wc);").replace("#include <begin_vertex>","vec3 fl=vec3(-.72,-.62,0.); fl-=normal*dot(fl,normal); vec3 transformed=position+normal*comp*camada+fl*comp*camada*camada*1.5; transformed=torce(transformed-pivoC,wc)+pivoC; vb=position; vk=camada; vao=ao;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float dens,comp; varying vec3 vb; varying float vk, vao;`+ga).replace("#include <color_fragment>",`#include <color_fragment>
      { vec3 c=vb*dens; c+=1.5*sin(c.yzx*.43+1.7*sin(c.zxy*.29)); vec3 i=floor(c), f=fract(c)-.5; float h=hz(i), tufo=rz(vb*dens*.12); if(vk>.001 && (h*.75+.25*tufo<vk*.95 || length(f)>.62*(1.-vk*.55))) discard;
        float curto=smoothstep(.016,.007,comp); diffuseColor.rgb*=mix(mix(.5,.82,curto),mix(1.12,1.04,curto),pow(vk,.6))*(1.+(h-.5)*mix(.4,.2,curto))*(1.+(tufo-.5)*mix(.36,.16,curto))*mix(.3,1.,vao); }`)})}function tu(r,{base:t=.05,borda:e=.8,pot:n=2,claro:i=1}={}){return new vn({transparent:!0,depthWrite:!1,depthTest:!1,side:Kn,blending:el,blendEquation:xr,blendSrc:nl,blendDst:bd,uniforms:{cor:{value:new Nt(r)},forca:{value:i},base:{value:t},borda:{value:e},pot:{value:n}},vertexShader:"varying vec3 n,v,q; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); n=normalMatrix*normal; v=-p.xyz; q=position; gl_Position=projectionMatrix*p; }",fragmentShader:"uniform vec3 cor; uniform float forca,base,borda,pot; varying vec3 n,v,q;"+ga+"void main(){ float f=1.-abs(dot(normalize(n),normalize(v))); float a=(base+borda*pow(f,pot))*forca*(.86+.28*rz(q*26.)); gl_FragColor=vec4(min(cor*a,1.),1.); }"})}function Ol(r,{escala:t=5,relevo:e=.5,borda:n=16759208,fb:i=.9,dentro:s=.25,...o}={}){return ro(xe(r,{roughness:.42,clearcoat:.25,clearcoatRoughness:.35,envMapIntensity:.5,...o}),"org"+t+"_"+e+"_"+i+"_"+s+!!o.transparent,a=>{a.uniforms.corB={value:new Nt(n)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vo; varying float vs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vs=0.;
#ifdef USE_INSTANCING
 vs=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453)*40.; transformed*=1.+.16*sin(position.x*7.+vs)*sin(position.z*6.+vs*1.7); transformed.y+=.05*sin(position.x*8.+vs*2.);
#endif
 vo=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 corB; varying vec3 vo; varying float vs;`+ga).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float man=.5; { vec3 p=vo*${t.toFixed(2)}+vs; float ap=clamp(1.2-length(fwidth(p))*9.,0.,1.); float a=(.62*rz(p)+.32*rz(p*2.3+7.)+.17*rz(p*5.1+3.)*ap)*ap; man=a/max(ap,.3); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); float hx=dFdx(a),hy=dFdy(a); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2); normal=normalize(abs(dt)*normal-gr*${(e*.28).toFixed(3)}); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float f=1.-abs(dot(normal,normalize(vViewPosition))); totalEmissiveRadiance+=corB*pow(f,3.)*${i.toFixed(2)}+diffuseColor.rgb*${s.toFixed(2)}*(1.-f); diffuseColor.rgb*=.72+.56*man; ${o.transparent?"diffuseColor.a=clamp(diffuseColor.a*(.35+1.7*pow(f,1.5))+.25*man*diffuseColor.a,0.,1.);":""} }`)})}function fs(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Ge,c=0;for(let h=0;h<r.length;++h){let f=r[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let d=0;d<r.length;++d){let u=r[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=r[d].attributes.position.count}l.setIndex(f)}for(let h in s){let f=fx(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][d]);let p=fx(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function fx(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Ve(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+f,p,_)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Fl=r=>Uint8Array.from(atob(r),t=>t.charCodeAt(0)).buffer,sn={},dx=null,mx=()=>dx??(dx=new Promise((r,t)=>{if(window.ZOO_MALHAS)return r();let e=document.createElement("script");e.src="animais.js",e.onload=()=>r(),e.onerror=()=>t(new Error("animais.js n\xE3o carregou")),document.head.append(e)})),lm=()=>!!window.ZOO_MALHAS;function ds(r){if(sn[r])return sn[r];let t=window.ZOO_MALHAS[r],e=new Ge;return e.setAttribute("position",new Ve(Float32Array.from(new Int16Array(Fl(t.p)),n=>n/32767*t.esc),3)),e.setAttribute("normal",new Ve(new Int8Array(Fl(t.n)),3,!0)),e.setAttribute("color",new Ve(Float32Array.from(new Uint8Array(Fl(t.c)),n=>(n/255)**2.2),3)),e.setAttribute("ao",new Ve(new Uint8Array(Fl(t.a)),1,!0)),e.setIndex(new Ve(new Uint16Array(Fl(t.i)),1)),e.computeBoundingSphere(),t.p=t.n=t.c=t.a=t.i=null,sn[r]=e}var GE=(r,t)=>{var e;return sn[e=r+t]??(sn[e]=(()=>{let n=ds(r),i=new rh;i.index=n.index;for(let s in n.attributes)i.setAttribute(s,n.attributes[s]);return i.instanceCount=t,i.setAttribute("camada",new As(Float32Array.from({length:t},(s,o)=>(o+1)/t),1)),i.boundingSphere=n.boundingSphere,i})())};function HE(r,t,e){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");i.translate(128,128),i.fillStyle="#120c09",i.fillRect(-128,-128,256,256);let s=r==="gato"?92:86,o=i.createRadialGradient(0,0,14,0,0,s);o.addColorStop(0,t),o.addColorStop(.75,e),o.addColorStop(1,"#0d0806"),i.fillStyle=o,i.beginPath(),i.arc(0,0,s,0,7),i.fill();for(let l=0;l<150;l++){let c=l*2.399,h=24+l*37%20;i.strokeStyle=l%2?"rgba(255,225,170,.13)":"rgba(10,5,2,.2)",i.lineWidth=1.4,i.beginPath(),i.moveTo(Math.cos(c)*h,Math.sin(c)*h),i.lineTo(Math.cos(c+.05)*(s-5),Math.sin(c+.05)*(s-5)),i.stroke()}i.fillStyle="#040303",i.beginPath(),r==="gato"?i.ellipse(0,0,17,60,0,0,7):r==="casco"?i.ellipse(0,0,58,32,0,0,7):i.arc(0,0,40,0,7),i.fill();let a=new Bi(n);return a.colorSpace=fn,a.anisotropy=4,a}var eu=(r,t,e,n=10,i=4)=>{let s=new Ya(r.map(c=>new U(...c))),o=new nh(s,n,1,i),a=o.attributes.position,l=o.attributes.normal;for(let c=0;c<=n;c++){let h=c/n,f=t+(e-t)*h,d=s.getPointAt(h);for(let u=0;u<=i;u++){let p=c*(i+1)+u;a.setXYZ(p,d.x+l.getX(p)*f,d.y+l.getY(p)*f,d.z+l.getZ(p)*f)}}return o.deleteAttribute("uv"),o},gx=r=>()=>(r=r*16807%2147483647)/2147483647;function WE(r){let t=gx(31),e=[],n=Wt.leve?.5:1;if(r==="crina")for(let a=0;a<330*n;a++){let l=t(),c=.4+l*.6+(t()-.5)*.02,h=1.52+l*.47+Math.sin(l*Math.PI)*.035,f=.2+t()*.14+Math.sin(l*Math.PI)*.07,d=t()<.86?1:-1,u=d*(.055+t()*.03);e.push(eu([[c,h-.015,0],[c-.012,h+.02,u*.45],[c-.02-t()*.02,h-f*.35,u*1.4],[c+.03-t()*.07,h-f,u*1.55+t()*.012]],.0062,.0012,8,3))}if(r==="crina")for(let a=0;a<60*n;a++){let l=(t()-.5)*.07,c=.12+t()*.1;e.push(eu([[1.04,2.02,l*.5],[1.1,2.03,l],[1.15+t()*.015,1.965,l*1.1],[1.155+c*.42,1.98-c*.9,l*1.25]],.0052,.001,8,3))}if(r==="rabo")for(let a=0;a<300*n;a++){let l=t()*6.3,c=Math.sqrt(t()),h=Math.sin(l)*c,f=Math.cos(l)*c,d=.75+t()*.42;e.push(eu([[-1,1.36+h*.025,f*.025],[-1.1,1.32+h*.03,f*.04],[-1.16+h*.03,1.02,f*.075],[-1.15+h*.05,1.36-d,f*.06+(t()-.5)*.03]],.0068,.0014,9,3))}let i=fs(e),s=new Float32Array(i.attributes.position.count*3),o=new Uint8Array(i.attributes.position.count).fill(235);for(let a=0;a<s.length;a+=3){let l=.013+t()*.006;s[a]=l*1.25,s[a+1]=l,s[a+2]=l*.85}return i.setAttribute("color",new Ve(s,3)),i.setAttribute("ao",new Ve(o,1,!0)),i}var px=(r,t,e)=>{let n=Te((e-r)/(t-r),0,1);return n*n*(3-2*n)},xa=([r,t,e])=>{let n=px(1.36,1.72,t)*px(.55,.82,r);return[r+n*(.05+(r-.98)*.12),t+n*(-.13+(t-1.86)*.12),e*(1+n*.12)]},XE={cao:{comp:.0105,dens:175,pivo:[.83,1.47,0],eixo:[.66,.75,0],faixa:[-.24,.2],olho:{p:xa([1.128,1.884,.082]),r:.0308,ang:.62,iris:["cao","#8a5324","#3a1c0b"]},bigode:[xa([1.36,1.768,.052]),.1]},gato:{comp:.0165,dens:215,pivo:[.16,.92,0],eixo:[.45,.89,0],faixa:[-.13,.07],olho:{p:[.3165,1.0665,.0585],r:.0265,ang:.42,iris:["gato","#c8cf6a","#5f7a35"]},bigode:[[.375,1,.036],.17]},cavalo:{comp:.006,dens:190,pivo:[.84,1.66,0],eixo:[.6,.8,0],faixa:[-.42,.3],brilho:.6,olho:{p:[1.158,1.859,.071],r:.0255,ang:1.1,iris:["casco","#3a2013","#170b06"]}},boi:{comp:.0075,dens:170,pivo:[.86,1.38,0],eixo:[.86,.5,0],faixa:[-.3,.2],olho:{p:[1.153,1.418,.1],r:.0258,ang:1.05,iris:["casco","#2f1d14","#130a06"]}}};function ps(r,t){var f,d;let e=XE[r],n=new re,i=new re;i.rotation.y=-Math.PI/2,n.add(i);let s={giroC:{value:new ke},pivoC:{value:new U(...e.pivo)},faixaC:{value:new st(...e.faixa)},eixoC:{value:new U(...e.eixo).normalize()}},o=am({...e,giro:s}),a=Wt.leve?7:t??(r==="cao"||r==="gato"?20:11);for(let u of["Corpo","Cabeca"]){let p=new ne(ds(r+u),o);p.castShadow=p.receiveShadow=!0;let _=new ne(GE(r+u,a),o);_.receiveShadow=!0,_.raycast=()=>{},p.frustumCulled=_.frustumCulled=!1,i.add(p,_)}if(r==="cavalo"){let u=am({comp:0,dens:300,giro:s,brilho:.05});u.roughness=.62,u.side=Kn;for(let p of["crina","rabo"]){let _=new ne(sn[p]??(sn[p]=WE(p)),u);_.castShadow=!0,_.frustumCulled=!1,_.raycast=()=>{},i.add(_)}}let l=new re;l.position.set(...e.pivo),l.rotation.order="YZX",i.add(l);let c=sn[f="olho"+r]??(sn[f]=xe(16777215,{map:HE(...e.olho.iris),roughness:.22,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.9})),h=sn.olho??(sn.olho=new hi(1,32,24).rotateY(-Math.PI/2));for(let u of[1,-1]){let p=new ne(h,c);p.position.set(e.olho.p[0]-e.pivo[0],e.olho.p[1]-e.pivo[1],u*e.olho.p[2]),p.scale.setScalar(e.olho.r),p.rotation.y=Math.PI/2-u*e.olho.ang,l.add(p)}if(e.bigode){let u=gx(9),[p,_]=e.bigode,g=[];for(let y of[1,-1])for(let v=0;v<9;v++){let x=v%3-1,C=_*(.7+u()*.5);g.push(eu([[p[0]-v/9*.03,p[1]+x*.009,y*p[2]],[p[0]+.015,p[1]+x*C*.16,y*(p[2]+C*.55)],[p[0]-.035,p[1]+x*C*.32-C*.12,y*(p[2]+C)]],.0011,3e-4,8,3))}let m=new ne(sn[d="bigode"+r]??(sn[d]=fs(g)),xe(r==="gato"?15986406:3812386,{roughness:.4}));m.position.set(-e.pivo[0],-e.pivo[1],0),m.raycast=()=>{},l.add(m)}return Object.assign(n,{menosPelo(){i.traverse(u=>{u.geometry?.isInstancedBufferGeometry&&(u.geometry.instanceCount=Math.ceil(a*.6))})},olhar(u,p){s.giroC.value.set(u,p,0,0),l.rotation.set(0,u,p)}})}function Bl(r,t=.42){let e=0,n=0,i=0,s=Math.random()*6,o=r.scale.y;return{chamar(){i=1.6},passo(a,l){i=Math.max(0,i-a),s+=Be.matches?0:a;let c=Be.matches?30:i?3.4:1.7,h=i?{x:0,y:.1}:l;e=rn(e,Te(h.x*t,-t,t),c,a),n=rn(n,Te(h.y*.16,-.12,.14),c,a),r.olhar(e,n),r.scale.y=o*(Be.matches?1:1+Math.sin(s*1.35)*.0016)}}}function _x(){let r=new re,t=12179199,e=tu(8826592,{base:.018,borda:.62,pot:2.5}),n=tu(t,{base:.13,borda:.62,pot:1.35}),i=(u,p,_)=>{let g=new ne(ds(u),p);return g.renderOrder=_,g.frustumCulled=!1,r.add(g),g};i("caoCorpo",e,5),i("caoCabeca",e,5);for(let u of["ossoTronco","ossoFrente","ossoTras","cranio"])i(u,n,6);let s=(u,p)=>{let _=new re;return _.userData.id=u,_.mat=tu(p,{base:.34,borda:.7,pot:1.6}),r.add(_),_},o=(u,p,_=0,g=0,m=0)=>{let y=new ne(u,p.mat);return y.position.set(_,g,m),y.renderOrder=7,y.frustumCulled=!1,p.add(y),y},a=s("figado",13783098);o(ds("figado"),a);let l=s("rins",15760028);o(ds("rim"),l,-.34,1.235,.1).rotation.z=.1,o(ds("rim"),l,-.25,1.25,-.1).rotation.z=.1;let c=s("tireoide",16762941);for(let u of[1,-1]){let p=o(sn.tir??(sn.tir=new hi(1,28,20)),c,...xa([.9,1.605,u*.052]));p.scale.set(.026,.058,.02),p.rotation.z=-.5}let h=new ne(new hi(.11,10,8),new vi({colorWrite:!1,depthWrite:!1,depthTest:!1,transparent:!0}));h.position.set(...xa([.9,1.605,0])),c.add(h);let f=s("medula",16747082),d=(u,p,_)=>{let g=new U(...u),m=new U(...p),y=m.clone().sub(g);o(new Qc(_,y.length(),6,16),f,...g.add(m).multiplyScalar(.5)).quaternion.setFromUnitVectors(new U(0,1,0),y.normalize())};for(let u of[1,-1])d([-.625,1.11,u*.171],[-.475,.86,u*.179],.017),d([.575,1,u*.186],[.44,.89,u*.189],.016),d([-.51,.72,u*.18],[-.755,.535,u*.18],.0135);return Object.assign(r,{orgaos:[a,l,c,f],revelar(u){e.uniforms.forca.value=u,n.uniforms.forca.value=u}})}var nu={cor:"#0b6e75",claro:"#ffe2a3",escuro:"#07474c",fundo:"#fdf8f1"},An=[{id:"bioquimica",nome:"Bioqu\xEDmica",titulo:["Os \xF3rg\xE3os","d\xE3o sinais"],amostra:"Soro",cor:"#d6263c",claro:"#ff9d8f",escuro:"#8f1128",fundo:"#fff1ec",liquido:[[.26,.03,.46],[8195360,16181976,16042333]],texto:"Mede subst\xE2ncias no soro para mostrar como os \xF3rg\xE3os est\xE3o trabalhando, com destaque para rins e f\xEDgado.",itens:["Fun\xE7\xE3o renal","Fun\xE7\xE3o hep\xE1tica","Glicose e prote\xEDnas"]},{id:"hematologia",nome:"Hematologia",titulo:["Cada c\xE9lula","conta"],amostra:"Sangue total",cor:"#7b3fa0",claro:"#cfa6ea",escuro:"#4a2168",fundo:"#f8f0fb",liquido:[[.4,0,.36],[10687018,10687018,10687018]],texto:"Conta e observa as c\xE9lulas do sangue. \xC9 por aqui que aparecem sinais de anemia, inflama\xE7\xE3o e queda de plaquetas.",itens:["Hemograma","Contagem de plaquetas","Hemoparasitas"]},{id:"hemostasia",nome:"Hemostasia",titulo:["Coagular na","hora certa"],amostra:"Plasma",cor:"#1f86c7",claro:"#9fd6f5",escuro:"#0d4f7d",fundo:"#eef7fc",liquido:[[.34,.02,.4],[10687018,16181976,15908677]],texto:"Avalia se o sangue coagula no tempo certo. Ajuda a planejar cirurgias e a investigar sangramentos.",itens:["TP","TTPa","Pr\xE9-cir\xFArgico"]},{id:"sorologia",nome:"Sorologia",titulo:["O rastro da","infec\xE7\xE3o"],amostra:"Soro",cor:"#f0ac1c",claro:"#ffe08f",escuro:"#a96400",fundo:"#fff8e6",textoEtiqueta:"#2b1a00",liquido:[[.24,.07,.44],[8195360,16116946,16042333]],texto:"Procura anticorpos e ant\xEDgenos que indicam contato com agentes infecciosos.",itens:["Leishmaniose","Erliquiose"]},{id:"hormonios",nome:"Horm\xF4nios",completo:"Horm\xF4nios e imunologia",titulo:["O ritmo","do corpo"],amostra:"Soro",cor:"#1f8f5a",claro:"#a4e0bf",escuro:"#0b5432",fundo:"#eff9f2",liquido:[[.3,.02,.42],[15781754,15781754,15781754]],texto:"Dosa horm\xF4nios e marcadores imunol\xF3gicos para investigar tireoide, adrenais e reprodu\xE7\xE3o.",itens:["Tireoide","Cortisol","Reprodutivos"]},{id:"molecular",nome:"Molecular",completo:"Biologia molecular",titulo:["O DNA entrega","a infec\xE7\xE3o"],amostra:"Sangue total",cor:"#0b8a92",claro:"#9be0df",escuro:"#07525a",fundo:"#edf8f7",tampa:"#f4f2ea",liquido:[[.36,0,.34],[9311536,9311536,9311536]],texto:"Busca o material gen\xE9tico do agente na amostra. Pode encontrar a infec\xE7\xE3o mesmo quando h\xE1 poucos parasitas.",itens:["PCR leishmaniose","PCR hemoparasitas"]},{id:"citologia",nome:"Citologia",titulo:["A resposta","na l\xE2mina"],amostra:"C\xE9lulas em l\xE2mina",cor:"#ee7326",claro:"#ffc397",escuro:"#9c3f08",fundo:"#fff3ea",lamina:!0,liquido:[[.4,0,.36],[10687018,10687018,10687018]],texto:"Analisa c\xE9lulas colhidas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, j\xE1 espalhadas em uma l\xE2mina.",itens:["N\xF3dulos e massas","L\xEDquidos cavit\xE1rios","Pele e ouvido"]}],zl={saudavel:{cel:"neutrofilo",nome:"Sangue sem altera\xE7\xF5es",texto:"As hem\xE1cias t\xEAm o centro mais claro e tamanho parecido. Em destaque est\xE1 um neutr\xF3filo, c\xE9lula de defesa com o n\xFAcleo dividido em l\xF3bulos."},erliquiose:{cel:"monocito",nome:"Erliquiose",texto:"A bact\xE9ria Ehrlichia vive dentro das c\xE9lulas de defesa e forma um aglomerado chamado m\xF3rula: \xE9 a bolinha escura no canto do mon\xF3cito."},leishmaniose:{cel:"macrofago",nome:"Leishmaniose",texto:"O macr\xF3fago aparece cheio de amastigotas, a forma arredondada da Leishmania. Costumam ser vistas em amostras de linfonodo ou de medula \xF3ssea."}},xx={rins:{nome:"Rins",texto:"Filtram o sangue e controlam a \xE1gua do corpo. A bioqu\xEDmica acompanha a fun\xE7\xE3o renal com dosagens como ureia e creatinina.",area:"bioquimica"},figado:{nome:"F\xEDgado",texto:"Processa nutrientes, rem\xE9dios e toxinas. Enzimas como ALT e fosfatase alcalina ajudam a perceber les\xF5es hep\xE1ticas.",area:"bioquimica"},medula:{nome:"Medula \xF3ssea",texto:"Fabrica as c\xE9lulas do sangue. Leishmaniose e erliquiose podem afetar essa produ\xE7\xE3o, e o hemograma costuma dar o primeiro sinal.",area:"hematologia"},tireoide:{nome:"Tireoide",texto:"Regula o ritmo do metabolismo. As dosagens hormonais ajudam a investigar cansa\xE7o, ganho de peso e queda de pelo.",area:"hormonios"}},va=[{nome:"",funcao:"",cor:"#15191c"},{nome:"",funcao:"",cor:"#ffc83d",corTexto:"#15191c"},{nome:"",funcao:"",cor:"#f3e7d3",corTexto:"#15191c"}],vx="5567991416405",sr=r=>r.completo??r.nome;var Sx=document.documentElement,Gl=r=>An.find(t=>t.id===r),Hl=()=>Sx.classList.contains("com3d"),bx=r=>`https://wa.me/${vx}?text=${encodeURIComponent(r)}`,yx=()=>{try{return Gl(new URLSearchParams(location.search).get("area"))?.id}catch{return null}},Fn={area:yx()??"hematologia",marca:!yx(),campo:"saudavel",orgao:"rins",pedido:{quem:"vet",animal:"cao",area:""}},ms={trocar:null,girar:null,irPara:null},wx=(r,t)=>We(r).forEach(e=>e.setAttribute("aria-pressed",e.value===t));function qE(){let r=(e,n,i="")=>`<button type="button" value="${e.id}" style="--c:${e.tampa??e.cor}" ${i}>${n}</button>`;jt("#escala").innerHTML=An.map(e=>r(e,"<i></i>",`aria-label="${sr(e)}"`)).join(""),jt("#menu-areas").innerHTML=An.map(e=>r(e,`<i></i>${sr(e)}`)).join(""),jt("#nomes-fila").innerHTML=An.map(e=>r(e,e.nome,`data-tubo="${e.id}"`)).join(""),jt("#pedido-area").innerHTML='<option value="">Ainda n\xE3o sei</option>'+An.map(e=>`<option value="${e.id}">${sr(e)}</option>`).join(""),jt("#lista-exames").innerHTML=An.map(e=>`<li data-area="${e.id}" style="--c:${e.cor};--e:${e.escuro};--f:${e.fundo};--l:${e.claro}"><h3><button type="button" value="${e.id}">${sr(e)}</button></h3><div><p><b>${e.amostra}</b></p><p>${e.itens.map((n,i)=>i&&/^.[a-zà-ú]/.test(n)?n[0].toLowerCase()+n.slice(1):n).join(", ")}</p><a href="${bx(`Ol\xE1! Gostaria de saber sobre os exames de ${sr(e).toLowerCase()} do ZooLab.`)}" target="_blank" rel="noopener">Perguntar<span class="so-leitor"> sobre ${sr(e)}</span></a></div></li>`).join("");let t=va.some(e=>!e.nome);jt("#equipe-aviso").hidden=!t,jt("#equipe-lista").innerHTML=va.map(e=>`<li>${e.nome||"Nome a confirmar"}, ${e.funcao||"fun\xE7\xE3o a confirmar"}</li>`).join("")}function cm(r){let t=We("#titulo .l > span");t[0].textContent=r.titulo[0],t[1].firstChild.textContent=r.titulo[1],jt("#area-atual").textContent=sr(r),jt("#ir-area").firstChild.textContent=`Conhecer ${r.nome.toLowerCase()}`,We(".area-texto").forEach(e=>{e.textContent=r.texto}),We(".area-nome").forEach(e=>{e.textContent=sr(r).replace(" e "," e\xA0")}),jt("#ficha").innerHTML=`<div><dt>Amostra</dt><dd>${r.amostra}</dd></div><div><dt>Exemplos</dt>${r.itens.map(e=>`<dd>${e}</dd>`).join("")}</div>`,jt("#pedir-topo").lastElementChild.textContent=r.nome}function YE(r){if(Be.matches||!Hl())return cm(r);let t=We("#titulo .l > span"),e=We(".area-nome, .area-texto, #ficha");Mn.killTweensOf([t,e]),Mn.timeline().to(t,{yPercent:-112,duration:.26,ease:"power3.in",stagger:.04}).to(e,{opacity:0,duration:.18},0).add(()=>cm(r)).set(t,{yPercent:112}).to(t,{yPercent:0,duration:.65,ease:"power4.out",stagger:.07}).to(e,{opacity:1,duration:.35},"<")}function so(r,t){let e=r!==Fn.area||Fn.marca;Fn.marca=!1,Tx(r,e),t!==void 0&&ms.irPara?.(t)}function Tx(r,t){let e=Gl(r),n=Fn.marca?nu:e;Fn.area=r,wx("#escala button, #menu-areas button, #nomes-fila button",r),jt("#escala").style.setProperty("--i",An.indexOf(e));for(let[i,s]of[["--cor",n.cor],["--corescura",n.escuro],["--tinte",n.fundo],["--clara",n.claro]])Sx.style.setProperty(i,s);if(um(),t){Fn.pedido.area=r,jt("#pedido-area").value=r,hm(),ms.trocar?.(e),YE(e);try{history.replaceState(null,"",`?area=${r}${location.hash}`)}catch{}}}function iu(r){let t=xx[r];if(!t)return;Fn.orgao=r,We("[data-orgao]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.orgao===r)),jt("#orgao-nome").textContent=t.nome,jt("#orgao-texto").textContent=t.texto;let e=jt("#orgao-area");e.textContent=`Ver ${Gl(t.area).nome.toLowerCase()}`,e.value=t.area}function Mx(r){Fn.campo=r,wx("#lista-campos button",r),jt("#campo-nome").textContent=zl[r].nome,jt("#campo-texto").textContent=zl[r].texto}function hm(){let r=Fn.pedido,t=Gl(r.area),e={vet:"Sou m\xE9dico(a) veterin\xE1rio(a)",tutor:"Sou tutor(a)"}[r.quem],n={cao:"um c\xE3o",gato:"um gato",cavalo:"um cavalo",boi:"um bovino",outro:"outro animal"}[r.animal],i=`Ol\xE1, ZooLab! ${e} e preciso de exame para ${n}. ${t?`\xC1rea: ${sr(t).toLowerCase()}. `:"Ainda n\xE3o sei qual exame pedir. "}Pode me orientar sobre preparo, coleta e valores?`;jt("#previa").textContent=i,jt("#pedido-zap").href=bx(i)}var kl=()=>jt("#menu-areas"),Vl=()=>jt("#abre-menu");function um(r){kl().hidden||(kl().hidden=!0,Vl().setAttribute("aria-expanded","false"),r&&Vl().focus())}function ZE(){Vl().addEventListener("click",()=>{let r=kl().hidden;kl().hidden=!r,Vl().setAttribute("aria-expanded",String(r)),r&&jt("[aria-pressed=true]",kl())?.focus()}),addEventListener("keydown",r=>{r.key==="Escape"&&um(!0)}),document.addEventListener("click",r=>{r.target.closest(".troca")||um()})}async function $E(r){let t=r.currentTarget;try{await navigator.clipboard.writeText(jt("#endereco").innerText.replace(/\s*\n\s*/g,", ")),t.textContent="Endere\xE7o copiado"}catch{t.textContent="Selecione o texto acima"}setTimeout(()=>{t.textContent="Copiar endere\xE7o"},2500)}function Ex(){qE(),cm(Gl(Fn.area)),Tx(Fn.area),ZE();for(let[e,n]of new FormData(jt("#form-pedido")))Fn.pedido[e]=n;hm(),Mx("saudavel"),iu("rins");let r=(e,n)=>jt(e).addEventListener("click",i=>{let s=i.target.closest("button");s&&n(s.value)});r("#escala",e=>so(e)),r("#nomes-fila",e=>so(e)),r("#menu-areas",e=>{so(e),Vl().focus()}),r("#lista-exames",e=>so(e,3)),r("#lista-campos",Mx),jt("#orgao-area").addEventListener("click",e=>so(e.currentTarget.value,3)),We("[data-orgao]").forEach(e=>e.addEventListener("click",()=>iu(e.dataset.orgao))),We("[data-gira]").forEach(e=>e.addEventListener("click",()=>ms.girar?.(+e.dataset.gira)));let t=jt("#form-pedido");t.addEventListener("change",e=>{Fn.pedido[e.target.name]=e.target.value,hm()}),t.addEventListener("submit",e=>e.preventDefault()),jt("#copiar").addEventListener("click",$E)}var fm=11.4,JE=860,or=()=>innerWidth<=JE,dm=[[null,.32],[.9,1.72],[2.3,3.05],[3.55,4.35],[4.77,6.13],[6.78,7.95],[8.6,9.77],[10.4,null]],pm=[0,1.4,2.78,3.97,6.03,7.4,9.15,11.1],pt={pos:0},KE=r=>({tx:r?.1:.4,ty:r?-.1:-.09,ts:r?innerHeight<720?.54:.62:1.08,rx:.16,ry:-.42,rz:r?-.26:-.3,jato:1,nome:0,fila:0,k:0,sep:0,giro:0,rotor:0,iris:0,zc:0,noite:0,xr:0,bicho:0,frente:0});function Ax(r,t){let e=(n,i,s,o="power2.inOut")=>r.to(pt,{...s,duration:i,ease:o},n);Object.assign(pt,KE(t)),e(0,2,{frente:1},"none"),e(.4,.8,{tx:t?.27:.26,ty:t?.55:.35,ts:t?.42:.78,rx:.1,ry:0,rz:1.42,jato:.3,nome:1}),e(1.2,.8,{rz:1.34},"none"),e(1.8,.45,{nome:0,jato:0}),e(1.95,.7,{fila:1},"none"),r.set(pt,{tx:t?0:.03,ty:t?-.03:-.08,ts:t?.55:1,rx:.06,ry:-.2,rz:0},2.75),e(3.05,.6,{fila:0},"none"),e(4.35,.6,{tx:t?-.36:.26,ty:t?-.12:-.05,rx:.1,rz:.04,k:1}),e(4.3,.75,{rotor:1},"power3.out"),e(4.7,1.3,{giro:Be.matches?0:Math.PI*3.5},"power2.inOut"),e(4.85,1.15,{sep:1},"power1.inOut"),e(6.15,.95,{ts:t?1.5:2.2,ty:t?.2:.3,tx:t?0:.2},"power2.in"),e(6.3,.85,{iris:1},"power2.inOut"),e(6.3,2.4,{zc:1},"none"),e(8.12,.55,{noite:1}),e(8.22,.7,{xr:1}),r.set(pt,{ts:.001,k:0,sep:0,rz:0,rotor:0},9.15),r.set(pt,{bicho:.02},9.8),e(9.8,1.15,{bicho:1},"power2.out"),e(9.85,.7,{iris:0})}var Wl=new U;function Ci(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Wl.copy(t),Wl[n]=0,Wl.normalize();let c=.5*o/(o+a),h=1-Wl.angleTo(r)/l;return Math.sign(Wl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ru=class extends $i{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,u=h.length/6,p=new U,_=.5/i;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(a.fromArray(h,g),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[g+0]=c.x*Math.sign(a.x)+l.x*s,h[g+1]=c.y*Math.sign(a.y)+l.y*s,h[g+2]=c.z*Math.sign(a.z)+l.z*s,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/u)){case 0:p.set(1,0,0),d[m+0]=Ci(p,l,"z","y",s,n),d[m+1]=1-Ci(p,l,"y","z",s,e);break;case 1:p.set(-1,0,0),d[m+0]=1-Ci(p,l,"z","y",s,n),d[m+1]=1-Ci(p,l,"y","z",s,e);break;case 2:p.set(0,1,0),d[m+0]=1-Ci(p,l,"x","z",s,t),d[m+1]=Ci(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),d[m+0]=1-Ci(p,l,"x","z",s,t),d[m+1]=1-Ci(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),d[m+0]=1-Ci(p,l,"x","y",s,t),d[m+1]=1-Ci(p,l,"y","x",s,e);break;case 5:p.set(0,0,-1),d[m+0]=Ci(p,l,"x","y",s,t),d[m+1]=1-Ci(p,l,"y","x",s,e);break}}};var Cx="#14185c",jE="#0f8a25",QE="#afd021",Rx="M23 161H82.500L28 248.800H72C78.5 248.8 80.8 245.5 81.8 238H83L82.5 252.500H15L68.8 164.700H34C28 164.7 25.5 167 24.4 173.500H22.800ZM162.4 205.4C163.2 231.3 147.1 252.9 126.6 253.5C106.1 254.1 88.8 233.6 88.0 207.6C87.2 181.7 103.3 160.1 123.8 159.5C144.3 158.9 161.6 179.4 162.4 205.4ZM155.4 200.8C159.5 225.2 149.4 247.3 132.8 250.2C116.1 253.0 99.2 235.6 95.0 211.2C90.9 186.8 101.0 164.7 117.6 161.8C134.3 159.0 151.2 176.4 155.4 200.8ZM243.8 205.4C244.6 231.3 228.5 252.9 208.0 253.5C187.5 254.1 170.2 233.6 169.4 207.6C168.6 181.7 184.7 160.1 205.2 159.5C225.7 158.9 243.0 179.4 243.8 205.4ZM236.8 200.8C240.9 225.2 230.8 247.3 214.2 250.2C197.5 253.0 180.6 235.6 176.4 211.2C172.3 186.8 182.4 164.7 199.0 161.8C215.7 159.0 232.6 176.4 236.8 200.8ZM258 219.900H276V223.700H258ZM305.5 191H321.500V192.600C318 193 317 194 317 197.500V244C317 248 318.5 249.3 323 249.300H333C341 249.3 344.5 246.5 346 238.500H347.300L346 252.500H304.500V251C308 250.6 309.3 249.6 309.3 246V197.500C309.3 194 308.5 193 305.5 192.600ZM380 189.500L402.5 245C404.5 249.6 405.5 250.7 408.5 251V252.500H389V251C394 250.6 394.8 249.3 393 245L386.3 228H366.600L360.5 244C358.8 249 359.6 250.6 364 251V252.500H351.500V251C354.5 250.6 356 249 358 244L378.8 189.500ZM376.5 201.500L367.6 225.400H385.300ZM412 191H430C443 191 450 196.5 450 205C450 212.5 445.5 217 438 218.800C449 220 457 226 457 235C457 246 448 252.5 432 252.500H412V251C415.6 250.6 416.7 249.6 416.7 246V197.500C416.7 194 415.6 193 412 192.600ZM424.4 194.500V217.800H429C437.5 217.8 442.3 213.6 442.3 206C442.3 198.5 437.5 194 429 194C427 194 425 194.2 424.4 194.500ZM424.4 221V246C424.4 248.6 425 249.6 431 249.600C442 249.6 448.6 244.5 448.6 235.500C448.6 226.5 442 221 431 221Z",tA=[[QE,"M-3 95.500C24 99 36 71 66 71C80 71 88 78 91.500 87.500C68 83 55 91 45.500 101C34 112 14 113 5 103.500C2 100.500 -1 98 -3 95.500ZM25.500 119C44 131 61 128 71.500 116.500C86 102 124 98 130.500 129C114 114 96 120 86 131.500C68 157 42 154 33.500 140.500C28 132 26 126 25.500 119Z"],[jE,"M5.500 102.500C20 112 38 112 50 101C64 88 99 77 109.500 106.500C90 101 74 107 64 118.500C53 131 38 129 25 118L27.500 131C14 125 8 114 5.500 102.500Z"]],Px=(r,t,e,n,[i,s,o],a)=>{let l=n/o;r.save(),r.translate(t,e),r.scale(l,l),r.translate(-i,-s);for(let[c,h]of a)r.fillStyle=c,r.fill(new Path2D(h),"evenodd");r.restore()},Xl=(r,t,e,n,i=Cx)=>Px(r,t,e,n,[15,159,442],[[i,Rx]]),Ix=(r,t,e,n,i=Cx)=>Px(r,t,e,n,[-3,70,461],[...tA,[i,Rx]]);var ou="#15191c";var eA="#ffc83d",mm={},ge=(r,t)=>mm[r]??(mm[r]=t());function de(r,t,e=0,n=0,i=0,s){let o=new ne(r,t);return o.position.set(e,n,i),o.castShadow=o.receiveShadow=!0,s?.add(o),o}var nA=(r,t=32)=>new hi(r,t,Math.round(t*.7)),ql=(r,t,e,n=40)=>new qo(r,t,e,n),Ri=(r,t,e,n=.05)=>new ru(r,t,e,4,n),lo=(r,t=72)=>new Xo(r.map(e=>new st(...e)),t),_m=r=>()=>(r=r*16807%2147483647)/2147483647,Yl=(r,t,e,n=1)=>{let i=document.createElement("canvas");i.width=r*n,i.height=t*n;let s=i.getContext("2d");s.scale(n,n),e(s,r,t);let o=new Bi(i);return o.colorSpace=fn,o.anisotropy=8,o},gs=(r,t)=>`${r} ${t}px "Gabarito Variable", sans-serif`,ao=()=>ge("escovado",()=>xe(12172994,{metalness:1,roughness:.3})),iA=()=>ge("escuro",()=>xe(3422268,{metalness:.85,roughness:.36,clearcoat:.2,clearcoatRoughness:.4})),Ux=()=>ge("borracha",()=>xe(8751756,{roughness:.8})),lr={r:.46,h:3.5},ar=lr.r*.895,Nx=(r,t,e,n,i)=>{for(let s=0;t<n;s++){let o=3+s*7%5*2.4;s%2===0&&r.fillRect(t,e,o,i),t+=o}},gm={};function au(r,t,e="#ffffff"){return gm[r]??(gm[r]=Yl(720,1600,(n,i,s)=>{n.translate(i,0),n.rotate(Math.PI/2),n.beginPath(),n.roundRect(3,3,s-6,i-6,30),n.clip(),n.fillStyle="#fbf8f1",n.fillRect(0,0,s,i),n.fillStyle=t,n.fillRect(0,0,s,420),n.fillStyle=e;let o=300;n.font=gs(900,o);let a=n.measureText(r).width;a>s-130&&(o=Math.floor(o*(s-130)/a),n.font=gs(900,o)),n.fillText(r,60,218+o*.34),Xl(n,60,470,372),n.fillStyle=ou,n.font=gs(700,37),n.fillText("Laborat\xF3rio veterin\xE1rio",60,614),n.fillText("Tr\xEAs Lagoas, MS",60,658),n.font=gs(700,36),n.strokeStyle="rgba(21,25,28,.7)",n.lineWidth=3.5,["Paciente","Esp\xE9cie","Coleta"].forEach((l,c)=>{let h=508+c*66;n.fillText(l,520,h),n.beginPath(),n.moveTo(680,h+6),n.lineTo(1010,h+6),n.stroke()}),Nx(n,1080,468,1525,150),n.strokeStyle="rgba(21,25,28,.18)",n.lineWidth=2,n.strokeRect(28,446,s-56,i-474)},Wt.leve?.6:1))}function rA(){let r=Nl({alphaTest:.5}),t={mapB:{value:null},troca:{value:0}};return ro(r,"rotulo",e=>{Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mapB; uniform float troca;`).replace("#include <map_fragment>","vec4 ea=texture2D(map,vMapUv), eb=texture2D(mapB,vMapUv); diffuseColor*=mix(ea,eb,smoothstep(0.,.12,troca*1.12-(1.-vMapUv.y)));")}),Object.assign(r,{u:t,estampa(e){this.map=t.mapB.value=e,t.troca.value=0},proxima(e){t.troca.value>.5&&(this.map=t.mapB.value),t.mapB.value=e,t.troca.value=0}})}function Ox(r,t){let e=[[1.02,-.37],[1.16,-.37],[1.19,-.362],[1.2,-.345],[1.2,-.275],[1.19,-.258],[1.165,-.25],[1.13,-.245],[1.122,-.23,1],[1.12,-.2,1],[1.116,0,1],[1.112,.2,1],[1.108,.31,1],[1.108,.335,.6],[1.112,.35],[1.14,.356],[1.148,.368],[1.146,.455],[1.13,.49],[1.1,.51],[1.06,.516],[.68,.516],[.63,.512],[.595,.495],[.58,.465],[.57,.3],[.565,.16]],n=48,i=n*(Wt.leve?5:8),s=[],o=[];for(let[l,c,h=0]of e)for(let f=0;f<i;f++){let d=f/i*Math.PI*2,u=.5+.5*Math.cos(d*n),p=r*(l+h*.045*Math.min(1,u*1.7));s.push(Math.cos(d)*p,t+c,Math.sin(d)*p)}for(let l=0;l<e.length-1;l++)for(let c=0;c<i;c++){let h=l*i+c,f=l*i+(c+1)%i;o.push(h,h+i,f,f,h+i,f+i)}let a=new Ge;return a.setAttribute("position",new le(s,3)),a.setAttribute("uv",new le(s.flatMap((l,c)=>c%3===0?[l*3+s[c+1],s[c+1]*2]:[]),2)),a.setIndex(o),a.computeVertexNormals(),a}var Fx=(r,t)=>lo([[0,t-.5],[r*.7,t-.5],[r*.86,t-.47],[r*.885,t-.42],[r*.885,t+.1],[r*.56,t+.12],[r*.55,t+.36],[r*.5,t+.385],[r*.42,t+.36],[r*.3,t+.27],[0,t+.24]],48);function sA(){let r=Wt.leve?40:64,t=[],e=[],n=[],i=[],s=(l,c,h,f,d)=>{for(let u=0;u<=r;u++){let p=u/r*Math.PI*2;t.push(Math.cos(p)*l,c,Math.sin(p)*l),e.push(Math.cos(p)*h,f,Math.sin(p)*h),n.push(d)}},o=(l,c)=>{for(let h=l;h<c;h++)for(let f=0;f<r;f++){let d=h*(r+1)+f,u=d+r+1;i.push(d,u,d+1,d+1,u,u+1)}};for(let l=0;l<=14;l++){let c=l/14*Math.PI/2;s(Math.sin(c)*ar,ar-Math.cos(c)*ar,Math.sin(c),-Math.cos(c),0)}for(let l=0;l<=24;l++)s(ar,l/24,1,0,1);for(let l=0;l<=18;l++)s(ar*(1-(l/18)**1.8),0,0,1,2);o(0,14),o(15,39),o(40,58);let a=new Ge;return a.setAttribute("position",new le(t,3)),a.setAttribute("normal",new le(e,3)),a.setAttribute("parte",new le(n,1)),a.setIndex(i),a.boundingSphere=new Fi(new U(0,lr.h/2,0),lr.h),a}var Bx=(r,t,e=14)=>[...Array.from({length:e+1},(n,i)=>{let s=i/e*Math.PI/2;return[Math.sin(s)*r,r-Math.cos(s)*r]}),[r,t*.35],[r,t*.7],[r,t-.02],[r*.985,t],[r*.93,t],[r*.915,t-.02],[r*.915,t-.6]],Lx=new Yi,su=new U;function lu({refrata:r=!1}={}){let t=new re,{r:e,h:n}=lr,i=new re;i.position.y=-n*.56,t.add(i);let s=r&&!Wt.leve,o=de(ge("vidro",()=>lo(Bx(e,n),96)),ge("mv"+s,()=>s?om():_a({},.035,.5)),0,0,0,i);o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=3;let a=ux(),l=de(ge("liquido",sA),a,0,e-ar,0,i);a.u.raio.value=ar,l.receiveShadow=!1;let c=zr(16777215),h=de(ge("tampa",()=>Ox(e,n)),c,0,0,0,i);de(ge("rolha",()=>Fx(e,n)),Ux(),0,0,0,i);let f=rA(),d=de(ge("rotulo",()=>new qo(e*1.014,e*1.014,2,64,1,!0,-.95,1.9)),f,0,n*.545,0,i);d.castShadow=!1;let u=a.u.incl.value,p=new st,_=new st,g=!1;return Object.assign(t,{eixo:i,tampa:c,papel:f,etiquetaMalha:d,tampaMalha:h,liquido:a,nivel(m,y,v,x,C,b){let w=e-ar;a.u.alt.value.set(m-w,m+y-w,m+y+v-w),a.u.ca.value.copy(x),a.u.cb.value.copy(C),a.u.cc.value.copy(b)},assentar(m){l.getWorldQuaternion(Lx).invert(),su.set(0,1,0).applyQuaternion(Lx);let y=Math.max(.3,Math.abs(su.y));if(_.set(-su.x/y,-su.z/y),!g||!m){u.copy(_),p.set(0,0),g=!0;return}for(let v of["x","y"])p[v]+=(-95*(u[v]-_[v])-7.5*p[v])*m,u[v]+=p[v]*m,u[v]=Math.min(3.2,Math.max(-3.2,u[v]))}})}var oA=()=>ge("esfregaco",()=>Yl(420,900,(r,t,e)=>{let n=_m(23),i=r.createLinearGradient(0,e*.94,0,e*.08);i.addColorStop(0,"rgba(146,62,128,.78)"),i.addColorStop(.45,"rgba(176,86,150,.55)"),i.addColorStop(.85,"rgba(196,120,172,.22)"),i.addColorStop(1,"rgba(200,130,180,0)"),r.beginPath(),r.moveTo(74,e-60),r.bezierCurveTo(40,e*.6,60,e*.28,120,130),r.bezierCurveTo(180,40,260,60,306,140),r.bezierCurveTo(364,e*.3,380,e*.62,344,e-56),r.bezierCurveTo(260,e-30,150,e-34,74,e-60),r.fillStyle=i,r.fill(),r.save(),r.clip();for(let s=0;s<2600;s++){let o=e*(.06+.9*n()**.8),a=.1+n()*.35;r.fillStyle=n()<.12?`rgba(72,28,110,${a+.2})`:`rgba(150,50,100,${a*.6})`,r.beginPath(),r.arc(n()*t,o,.8+n()*2.1,0,7),r.fill()}r.restore()}));function cu(r,{refrata:t=!1}={}){let e=new re,n=t&&!Wt.leve,i=de(ge("laminaG",()=>Ri(.42,1.36,.024,.008)),ge("ml"+n,()=>n?om():_a({},.12,.4)),0,.69,0,e);i.castShadow=!1,i.renderOrder=3,de(ge("fosco",()=>Ri(.4215,.33,.0252,.008)),ge("foscoM",()=>Nl({color:15627046})),0,1.206,0,e);let s=new ne(new ln(.39,.165),Nl({map:Yl(512,216,a=>{a.fillStyle="#fbf8f1",a.beginPath(),a.roundRect(4,4,504,208,18),a.fill(),a.fillStyle=ou,a.font=gs(800,88),a.textBaseline="middle",a.fillText(r,30,72,452),Nx(a,32,132,480,52)}),alphaTest:.5}));s.position.set(0,1.2,.0131),e.add(s);let o=new ne(new ln(.38,.92),xe(16777215,{map:oA(),transparent:!0,roughness:.55,depthWrite:!1}));return o.position.set(0,.52,.0135),o.renderOrder=4,e.add(o),e}function zx(r=8){let t=new re,e=new re;t.add(e);let n=de(lo([[0,.34],[.2,.34],[.3,.31],[.34,.24],[.4,.2],[.75,.16],[.82,.12],[1.62,-.18],[1.74,-.2],[1.8,-.24],[1.82,-.32],[1.82,-.62],[1.78,-.7],[1.66,-.74],[0,-.74]].reverse(),128),iA(),0,0,0,e);de(new Rs(1.79,.022,14,128).rotateX(Math.PI/2),ao(),0,-.25,0,e),de(ql(.15,.17,.2,6),ao(),0,.42,0,e),de(new Rs(.25,.02,12,48).rotateX(Math.PI/2),ao(),0,.335,0,e);let i=.27,{r:s,h:o}=lr,a=new Je,l=new U,c=(f,d)=>ql(ar,ar,(d-f)*o,28).translate(0,(f+d)/2*o,0),h=[[new Rs(s*1.3,s*.16,12,40).rotateX(Math.PI/2).translate(0,o*.62,0),ao()],[ge("vidro",()=>lo(Bx(s,o),96)),_a({},.05,.4)],[c(.3,.6),xe(5900824,{roughness:.2})],[c(.6,.625),xe(15786699,{roughness:.5})],[c(.625,.86),xe(14721070,{roughness:.12,emissive:9064960,emissiveIntensity:.35})],[ge("tampa",()=>Ox(s,o)),zr(13115438)],[ge("rolha",()=>Fx(s,o)),Ux()]];for(let[f,d]of h){let u=new Tr(f,d,r);u.castShadow=u.receiveShadow=!d.transparent,d.transparent&&(u.renderOrder=3);for(let p=0;p<r;p++){let _=p/r*Math.PI*2;l.set(-Math.cos(_)*.52,1,-Math.sin(_)*.52).normalize(),a.quaternion.setFromUnitVectors(a.up,l),a.position.set(Math.cos(_)*1.5,-.62,Math.sin(_)*1.5),a.scale.setScalar(i),a.updateMatrix(),u.setMatrixAt(p,a.matrix)}e.add(u)}return n.castShadow=!1,Object.assign(t,{gira:e})}var kx=()=>de(ge("pote",()=>lo([[0,0],[.66,0],[.69,.015],[.7,.05],[.7,.4],[.69,.435],[.66,.45],[.54,.45],[.515,.435],[.51,.4],[.51,.08],[0,.08]],72)),ge("matPote",()=>xe(14277852,{metalness:.9,roughness:.34}))),Vx=10227746,Gx=15579986,ya=(r=26,t=40)=>{let e=[],i=s=>{let o=(s/.3)**2;return .15*Math.sqrt(Math.max(0,1-o))*(.2+2*o-1.12*o*o)};for(let s=0;s<=r;s++){let o=.3*Math.sin(s/r*Math.PI/2);e.push(new st(o,-i(o)))}for(let s=r-1;s>=0;s--){let o=.3*Math.sin(s/r*Math.PI/2);e.push(new st(o,i(o)))}return new Xo(e,t)},Zl=()=>Ol(9833498,{escala:7,relevo:.2,borda:16745576,fb:.7,dentro:.3,roughness:.38,clearcoat:0}),Hx=()=>{let r=new Qa(.1,6),t=r.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),s=t.getZ(e),o=1+.24*Math.sin(n*34+1)*Math.cos(i*29)+.13*Math.sin(s*52+n*20)+.07*Math.sin(i*80);t.setXYZ(e,n*o*1.25,i*o*.95,s*o*.55)}return r.computeVertexNormals(),r},Wx=()=>Ol(11897542,{escala:26,relevo:.4,borda:16769776,fb:.5,dentro:.22});function aA(r,t,e,n,i=.05){let s=new hi(r,Wt.leve?56:96,Wt.leve?40:68),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)/r,c=o.getY(a)/r,h=o.getZ(a)/r,f=1+i*(Math.sin(l*3.1+c*2.3+1)+.6*Math.sin(c*5.7-h*4.1+2)+.35*Math.sin(l*11+h*9.3)*Math.cos(c*10.1))+i*.22*Math.sin(l*23)*Math.sin(c*21+1)*Math.sin(h*22);o.setXYZ(a,l*r*f*t,c*r*f*e,h*r*f*n)}return s.computeVertexNormals(),s}var lA=()=>ge("cromatina",()=>Ol(4857204,{escala:10,relevo:.5,borda:13081599,fb:.42,dentro:.3,roughness:.5})),cA=(r,t)=>Ol(r,{escala:6,relevo:.26,borda:t,fb:.75,dentro:.18,transparent:!0,opacity:.62,roughness:.3});function oo(r,t,e,n){let i=new Tr(t,e,n.length),s=new Je;return i.frustumCulled=!1,n.forEach(([o,a,l,c,h=0,f=1],d)=>{s.position.set(o,a,l),s.rotation.set(0,0,h),s.scale.set(c*f,c,c),s.updateMatrix(),i.setMatrixAt(d,s.matrix)}),r.add(i),i}function Xx(r){let t=new re,e=_m(r.length*97),n=(a,l,c,h,f,d=0)=>{let u=de(ds(a),lA(),l,c,h,t);return u.scale.setScalar(f),u.rotation.z=d,u},i=(a,l,c,h,f,d,u)=>{let p=de(aA(a,l,c,h,u),cA(f,d),0,0,0,t);return p.castShadow=!1,p.renderOrder=6,p},s=(a,l,c,h,f=1)=>Array.from({length:a},()=>{let d=e()*6.283,u=e()*2-1,p=Math.cbrt(.25+e()*.75)*l,_=Math.sqrt(1-u*u);return[Math.cos(d)*_*p,u*p,Math.sin(d)*_*p*f,c+e()*(h-c)]}),o=()=>ge("grao",()=>new hi(1,12,9));if(r==="neutrofilo")i(.54,1.02,.98,.96,15182276,16769262,.026),n("nucleoN",0,0,0,.98),oo(t,o(),ge("gran",()=>xe(12614306,{roughness:.4})),s(Wt.leve?110:220,.47,.006,.013));else if(r==="monocito"){i(.74,1.05,.95,.9,11118294,15131903,.04),n("nucleoM",-.08,.06,0,1),oo(t,o(),ge("vac",()=>xe(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(34,.62,.014,.036,.85));let a=new re;a.position.set(.33,-.27,.4),t.add(a);let l=[],c=30;for(let h=0;h<c;h++){let f=1-h/(c-1)*2,d=Math.sqrt(1-f*f),u=h*2.399,p=.092+e()*.018;l.push([Math.cos(u)*d*p,f*p,Math.sin(u)*d*p,.026+e()*.012])}oo(a,o(),ge("morula",()=>xe(2757720,{roughness:.42,clearcoat:.3})),l),t.alvo=a}else{i(.88,1.12,.94,.78,12035546,15524607,.075),n("rim",-.42,.24,.02,3.3,.7),oo(t,o(),ge("vac",()=>xe(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(40,.72,.02,.06,.7));let a=[];for(let l=0;l<26;l++){let c=l*2.399,h=.1+.105*Math.sqrt(l);a.push([.2+Math.cos(c)*h,-.12+Math.sin(c)*h*.85,.44-h*.42+e()*.05,.055+e()*.012,c*1.7])}oo(t,o(),ge("amast",()=>xe(14467306,{roughness:.35,clearcoat:.3})),a.map(l=>[...l,1.45])),oo(t,o(),ge("amastN",()=>xe(4528752)),a.map(([l,c,h,f,d])=>[l-Math.cos(d)*f*.45,c-Math.sin(d)*f*.45,h+f*.72,f*.46,d])),oo(t,o(),ge("amastK",()=>xe(2427717)),a.map(([l,c,h,f,d])=>[l+Math.cos(d)*f*.6,c+Math.sin(d)*f*.6,h+f*.72,f*.15,d+1.4,2.4]))}return t}function qx(){let r=new re,t=de(lo([[1.2,-.12],[1.36,-.12],[1.4,-.09],[1.4,.06],[1.375,.115],[1.33,.135],[1.29,.125],[1.265,.09],[1.258,.03],[1.258,-.02]],128),zr(749173,{roughness:.28,clearcoat:.5}),0,0,0,r);t.rotation.x=Math.PI/2;let e=Yl(1024,1024,c=>{c.fillStyle="#fbf8f1",c.fillRect(0,0,1024,1024),c.translate(512,512);let h=(f,d)=>{c.beginPath(),c.arc(0,0,470,f/12*6.2832-1.5708,d/12*6.2832-1.5708),c.arc(0,0,432,d/12*6.2832-1.5708,f/12*6.2832-1.5708,!0),c.fill()};c.fillStyle=eA,h(8,11),h(1,5),c.fillStyle=ou;for(let f=0;f<60;f++){c.save(),c.rotate(f/60*6.2832);let d=f%5===0;c.fillRect(d?-5:-1.8,-424,d?10:3.6,d?34:18),c.restore()}c.textAlign="center",c.textBaseline="middle",c.font=gs(700,84);for(let f=1;f<=12;f++){let d=f/12*6.2832;c.fillText(f,Math.sin(d)*336,6-Math.cos(d)*336)}Xl(c,-84,118,168)}),n=de(new th(1.262,96),Nl({map:e}),0,0,0,r);n.castShadow=!1;let i=(c,h,f,d)=>{let u=new re;return de(Ri(h,c,.016,.007),xe(d,{roughness:.35}),0,c/2-.12,f,u),r.add(u),u},s=i(.74,.07,.05,1382684),o=i(1.08,.045,.075,1382684),a=i(1.14,.014,.098,14034492);de(ql(.05,.05,.11),ao(),0,0,.055,r).rotation.x=Math.PI/2;let l=de(new hi(3.4,64,24,0,Math.PI*2,0,.379),_a({},0,.25),0,0,-3.045,r);return l.rotation.x=Math.PI/2,l.castShadow=l.receiveShadow=!1,l.renderOrder=4,Object.assign(r,{ponteiros:{hora:s,minuto:o,seg:a}})}function xm(r=749173){let t=new re,e=zr(r,{roughness:.26,clearcoat:.8,clearcoatRoughness:.12}),n=(i,s,o,a,l)=>{let c=de(ge("bola48",()=>nA(1,48)),e,i,s,0,t);c.scale.set(o,a,.17),c.rotation.z=l};return n(0,.62,.34,.27,0),n(-.17,.53,.24,.2,.35),n(.17,.53,.24,.2,-.35),n(-.47,.98,.14,.2,.45),n(-.18,1.24,.15,.23,.12),n(.18,1.24,.15,.23,-.12),n(.47,.98,.14,.2,-.45),t}function Yx(){let r=new re,t=[];for(let i=0;i<=40;i++){let s=i/40,o,a;if(s<.5){let l=s/.5;a=l*.95,o=.02+.555*Math.sin(l*Math.PI/2)**1.25}else{let l=(s-.5)/.5*Math.PI/2;a=.95+Math.sin(l)*.575,o=.575*Math.cos(l)}t.push([Math.max(o,1e-4),a])}de(lo(t,80),zr(749173,{roughness:.22,clearcoat:1,clearcoatRoughness:.08}),0,0,0,r);let e=de(ql(.31,.31,.06,64),xe(16513265,{roughness:.4}),0,1,.53,r);e.rotation.x=Math.PI/2;let n=xm(749173);return n.scale.setScalar(.24),n.position.set(0,.8,.565),r.add(n),r}function Zx(){let r=new re,t=zr(16249576,{roughness:.8,clearcoat:0}),e=xe(13879995,{roughness:.95}),n=zr(15130060,{roughness:1,clearcoat:0}),i=zr(13023656,{roughness:.9,clearcoat:0}),s=xe(3095873,{roughness:.1,metalness:.3}),o=xe(12162928,{roughness:.55});de(Ri(4.5,.12,3.4,.03),o,0,-.14,0,r),de(Ri(4.4,.08,3.3,.02),n,0,-.04,0,r),de(Ri(4.4,.012,.5,.004),e,0,.003,.35,r),de(Ri(.5,.012,3.3,.004),e,.95,.004,0,r);for(let d of[.07,.63])de(Ri(4.4,.024,.07,.006),t,0,.008,d,r);let a=[],l=(d,u,p,_,g,m)=>{de(Ri(p,_,g,.012),t,d,_/2,u,r);let y=new $a([[-g/2-.06,0],[g/2+.06,0],[0,.24]].map(x=>new st(...x))),v=de(new eh(y,{depth:p+.12,bevelEnabled:!1}),i,d-p/2-.06,_-.005,u,r);v.rotation.y=Math.PI/2;for(let x of m?[.24,.6]:[.27])for(let C of[-.27,.27])a.push(new $i(p*.2,.15,.012).translate(d+C*p,x,u+g/2+.002));a.push(new $i(p*.16,.27,.012).translate(d,.135,u+g/2+.002))};l(-1.6,-.78,.78,.46,.66),l(-.6,-.95,.72,.8,.6,1),l(1.7,-.88,.76,.46,.7),l(1.72,1.16,.7,.44,.5),de(fs(a),s,0,0,0,r);let c=_m(41),h=[],f=[];for(let[d,u,p]of[[-2,1.05,1],[-1.62,1.36,.75],[.45,-1.35,.85],[.28,-.5,.6],[2,.85,.5],[-.2,1.3,.8]]){f.push(ql(.022*p,.036*p,.36*p,9).translate(d,.18*p,u));for(let _=0;_<26;_++){let g=_*2.399,m=c(),y=.2*p*Math.sqrt(m),v=new Qa((.055+c()*.05)*p,1),x=v.attributes.position;for(let C=0;C<x.count;C++){let b=.86+.28*Math.abs(Math.sin(x.getX(C)*91+x.getY(C)*57+_));x.setXYZ(C,x.getX(C)*b,x.getY(C)*b,x.getZ(C)*b)}h.push(v.translate(d+Math.cos(g)*y,(.46+(c()-.4)*.28*(1.2-m))*p,u+Math.sin(g)*y))}}return de(fs(h),xe(9674884,{roughness:1}),0,0,0,r),de(fs(f),xe(7295545,{roughness:.9}),0,0,0,r),r}function $x(){let r=document.createElement("canvas");r.width=2048,r.height=832,Ix(r.getContext("2d"),4,4,2040);let t=new Bi(r);return t.anisotropy=8,t.colorSpace=fn,new ne(new ln(1,832/2048),new vi({map:t,blending:el,blendSrcAlpha:Sd,blendDstAlpha:nl,depthWrite:!1,toneMapped:!1}))}function Dx(r,t,e,n,i){r.fillStyle=i;for(let[s,o,a,l]of[[0,.32,.62,.5],[-.72,-.2,.24,.32],[-.27,-.62,.25,.35],[.27,-.62,.25,.35],[.72,-.2,.24,.32]])r.beginPath(),r.ellipse(t+s*n,e+o*n,a*n,l*n,s*.4,0,7),r.fill()}function Jx({nome:r,funcao:t,cor:e,corTexto:n="#ffffff"}){let i=c=>new Is({roughness:.38,clearcoat:.7,clearcoatRoughness:.12,map:Yl(640,880,(h,f,d)=>{if(h.textAlign="center",h.fillStyle=c?e:"#fbf8f1",h.fillRect(0,0,f,d),c){Dx(h,f/2,d/2,170,n),Xl(h,130,d-190,f-260,n);return}h.fillStyle=e,h.fillRect(0,0,f,235),Xl(h,85,90,f-170,n),h.fillStyle=e,h.beginPath(),h.arc(f/2,425,135,0,7),h.fill(),Dx(h,f/2,432,78,n),h.fillStyle=ou;let u=r?r.split(" "):["Nome","a confirmar"],p=Math.ceil(u.length/2),_=r?[u.slice(0,p).join(" "),u.slice(p).join(" ")]:u;h.font=gs(900,72),h.fillText(_[0],f/2,655),h.fillText(_[1],f/2,727),h.font=gs(500,42),h.fillText(t||"Fun\xE7\xE3o a confirmar",f/2,800)})}),s=new re,o=new re;s.add(o),de(ge("cartao",()=>Ri(1.2,1.64,.034,.015)),ge("pvc",()=>xe(16052714,{roughness:.3,clearcoat:.6})),0,-.98,0,o);for(let c of[1,-1]){let h=new ne(ge("facec",()=>new ln(1.14,1.568)),i(c<0));h.position.set(0,-.98,c*.0182),h.rotation.y=c<0?Math.PI:0,h.receiveShadow=!0,o.add(h)}de(ge("presilha",()=>fs([Ri(.17,.2,.05,.015),new qo(.035,.035,.075,20).rotateX(Math.PI/2).translate(0,-.03,0).toNonIndexed()].map(c=>c.index?c.toNonIndexed():c))),ao(),0,-.1,0,o),de(ge("argola",()=>new Rs(.075,.014,14,40)),ao(),0,.06,0,s);let a=hx().clone();a.repeat.set(4,220),a.needsUpdate=!0;let l=xe(e,{roughness:.75,normalMap:a,normalScale:new st(.5,.5),sheen:.3});for(let c of[1,-1]){let h=de(Ri(.12,7,.014,.005),l,c*.24,3.55,-.01*c,s);h.rotation.z=-c*.066}return Object.assign(s,{placa:o})}var uu=new ln(2,2),vm=new Go(-1,1,1,-1,0,1),fu="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }",Kx="vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }",$l=r=>{let t=parseInt(r.slice(1),16);return new U((t>>16)/255,(t>>8&255)/255,(t&255)/255)};function jx(r){let t={tam:{value:new st(1,1)},foco:{value:new st},forca:{value:1},chao:{value:1},fundo:{value:$l(r.fundo)},c1:{value:$l(r.cor)},c3:{value:$l(r.claro)}},e=new ne(uu,new vn({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:fu,fragmentShader:`uniform vec2 tam,foco; uniform float forca,chao; uniform vec3 fundo,c1,c3; varying vec2 u; ${Kx}
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), f=p-foco*vec2(e,1.); vec3 creme=mix(vec3(.992,.973,.945),fundo,.25), q=creme;
      q*=1.-.055*smoothstep(.1,1.3,p.y)-.04*smoothstep(.2,1.5,abs(p.x)/max(e,.6));
      q=mix(q,c3,(.24*exp(-dot(f,f)*1.1)+.05*exp(-dot(f,f)*.3))*forca); q=mix(q,vec3(1.,.995,.985),.42*exp(-dot(f-vec2(-.1,.16),f-vec2(-.1,.16))*2.6)*forca);
      float y=p.y+.62; q*=1.-.06*chao*exp(-y*y/.03); q=mix(q,creme*1.012,.55*chao*smoothstep(.0,-.42,y)); q=mix(q,mix(q,c1,.1),chao*forca*exp(-pow((p.y+.86)/.16,2.)-pow(f.x/.7,2.)));
      float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(lin(min(q,1.))+g*.006,1.);
      #include <colorspace_fragment>
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e.raycast=()=>{},Object.assign(e,{u:t})}function Qx(){let r={tam:{value:new st(1,1)},c:{value:new st},r:{value:0},w:{value:0}},t=new Vn,e=(n,i)=>{let s=new ne(uu,new vn({uniforms:r,vertexShader:fu,depthTest:!1,depthWrite:!1,transparent:!0,colorWrite:n,stencilWrite:!n,stencilRef:1,stencilFunc:Dc,stencilZPass:Z0,fragmentShader:"uniform vec2 tam,c; uniform float r,w; varying vec2 u; void main(){ vec2 p=u*tam-c; float d=length(p); "+i+" }"}));s.renderOrder=n?0:1,t.add(s)};return e(!0,"float a=smoothstep(r+w,r+w-1.5,d), s=.34*exp(-pow((d-r-w*1.1)/(w*1.1),2.)); float k=clamp((d-r)/max(w,.001),0.,1.), an=atan(p.y,p.x); float usin=.5+.5*sin(an*220.); vec3 q=mix(vec3(.03,.034,.038),vec3(.2,.215,.225),sin(k*3.1416)); float br=pow(max(cos(an-2.3),0.),6.)+.6*pow(max(cos(an+.7),0.),10.)+.3*pow(max(cos(an-.6),0.),14.); q+=vec3(.95,.97,1.)*br*(exp(-pow((k-.78)/.07,2.))+.55*exp(-pow((k-.34)/.12,2.))*(.7+.3*usin)); q*=1.-.75*exp(-pow((k-.56)/.035,2.)); gl_FragColor=vec4(mix(vec3(.05,.03,.04),q,a),max(a,s*smoothstep(r+w*3.2,r+w,d)));"),e(!1,"if(d>r) discard; gl_FragColor=vec4(1.);"),{u:r,desenhar:()=>{Wt.R.clearStencil(),Wt.R.render(t,vm),Wt.R.clearDepth()}}}function tv(){let r={tam:{value:new st(1,1)},foco:{value:new st(.4,0)},f:{value:0},noite:{value:0}},t=new ne(uu,new vn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:fu,fragmentShader:`uniform vec2 tam,foco; uniform float f,noite; varying vec2 u; ${Kx}${ga}
    float disco(vec2 p,float e,float s){ vec2 i=floor(p*e),q=fract(p*e)-.5; float h=hz(vec3(i,s)); vec2 o=vec2(hz(vec3(i,s+3.)),hz(vec3(i,s+7.)))-.5; float R=.12+.2*h; return smoothstep(R,R*.72,length(q-o*.5))*step(.62,h)*(.35+.65*h); }
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), g=p-foco*vec2(e,1.); vec2 w=mat2(.92,.39,-.39,.92)*p;
      float n=fbz(vec3(w.x*.55-f*1.1,w.y*2.1,f*.5)), n2=fbz(vec3(w.x*1.1-f*1.9,w.y*3.6+4.,2.)); float luz=exp(-dot(g,g)*.55);
      vec3 v=mix(vec3(.13,.012,.024),vec3(.43,.035,.06),luz*.9+.35*(n-.4)); v+=vec3(.42,.07,.06)*pow(max(n2-.42,0.)*2.2,2.)*(.35+luz); v+=vec3(.5,.13,.1)*(disco(w+vec2(-f*.6,0.),1.5,1.)+.6*disco(w*1.7+vec2(-f*.9,3.),1.7,5.))*.16; v*=1.-.45*smoothstep(.6,2.,length(p/vec2(max(e,.8),1.)));
      vec3 x=mix(vec3(.006,.012,.026),vec3(.03,.075,.14),exp(-dot(g,g)*.9)); x*=1.+.12*(n-.5);
      gl_FragColor=vec4(lin(clamp(mix(v,x,noite),0.,1.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));return t.frustumCulled=!1,t.renderOrder=-10,t.raycast=()=>{},Object.assign(t,{u:r})}function ev(){let r=new Wo(1,1),t=new Qn(1,1,{type:Ar,samples:2,depthTexture:r,generateMipmaps:!0,minFilter:Ni}),e=30,n={cor:{value:t.texture},prof:{value:r},px:{value:new st},np:{value:new st},foco:{value:12},raio:{value:14}},i=new Vn;return i.add(new ne(uu,new vn({uniforms:n,vertexShader:fu,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:lh,fragmentShader:`uniform sampler2D cor,prof; uniform vec2 px,np; uniform float foco,raio; varying vec2 u;
    float circ(vec2 q,out float z){ float d=texture2D(prof,q).x; if(d>.99999){ z=1e3; return 0.; } z=np.x*np.y/(np.y-d*(np.y-np.x)); return clamp((abs(z-foco)-.7)/z*3.4,0.,1.)*raio; }
    void main(){ float z0; float c0=circ(u,z0); vec3 s=texture2D(cor,u).rgb; float w=1., nivel=log2(max(1.,raio*.26));
      for(int i=1;i<${e};i++){ float a=float(i)*2.39996, r=sqrt(float(i)/${e}.)*raio; vec2 q=u+vec2(cos(a),sin(a))*r*px; float z; float k=circ(q,z); if(z>z0) k=min(k,c0*2.); float p=smoothstep(r-1.5,r+1.5,k); if(k<.01&&c0<.01) p=0.; vec3 m=textureLod(cor,q,nivel).rgb; p*=1.+.8*max(max(m.r,m.g),m.b); s+=m*p; w+=p; }
      gl_FragColor=vec4(s/w,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}))),{u:n,desenhar(s,o,a,l,c){let h=Wt.R,f=Math.min(h.getPixelRatio(),1),d=Math.round(a*f),u=Math.round(l*f);(t.width!==d||t.height!==u)&&t.setSize(d,u),n.px.value.set(1/d,1/u),n.np.value.set(o.near,o.far),n.raio.value=11*f*c*Math.min(1,l/820+.2),h.setRenderTarget(t),h.clear(),h.render(s,o),h.setRenderTarget(null),h.render(i,vm)},aquecer:(s,o)=>Promise.all([Br(s,o,{refletida:!0,direta:!1}),Br(i,vm)]),soltar(){t.width>1&&(t.dispose(),t.setSize(1,1))}}}function nv(r,t,e){let n=new Qn(256,256,{samples:4}),i=new Vn,s=new en(30,1,.1,10),o=[];i.environment=Wt.env,s.position.z=1.75;let a=new Er(16777215,2.4),l=new Er(16763320,3),c=new ne(t,e);return a.position.set(-1,2,2),l.position.set(2,1,-2),i.add(a,l,c),[[1.1,.2,.3],[.7,0,-.6],[1.35,.3,0]].forEach((h,f)=>{c.rotation.set(...h),Wt.R.setRenderTarget(n),Wt.R.setClearColor(0,0),Wt.R.clear(),Wt.R.render(i,s);let d=new Uint8Array(256*256*4);Wt.R.readRenderTargetPixels(n,0,0,256,256,d),Wt.R.setRenderTarget(null);let u=document.createElement("canvas");u.width=u.height=256;let p=new ImageData(new Uint8ClampedArray(d),256,256);for(let y=0;y<p.data.length;y+=4){let v=p.data[y+3]/255||1;for(let x=0;x<3;x++)p.data[y+x]=255*Math.pow(Math.min(1,p.data[y+x]/255/v),1/2.2)}u.getContext("2d").putImageData(p,0,0);let _=u;for(let y of[96,40,20,40,80,160]){let v=document.createElement("canvas");v.width=v.height=y;let x=v.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(_,0,0,y,y),_=v}let g=new Bi(_);g.colorSpace=fn;let m=new qc(new Wa({map:g,depthTest:!1,depthWrite:!1,toneMapped:!1}));m.renderOrder=20+f,m.raycast=()=>{},r.add(m),o.push(m)}),n.dispose(),o}var hA=new Nt,uA=new Nt,fA=new Nt;function ym(r,t){let e=new re;if(r.lamina){let a=cu("Citologia",t);return a.scale.setScalar(2.7),a.position.y=-1.92,e.add(a),e}let n=lu(t),i=lr.h,[s,o]=r.liquido;return n.papel.estampa(au(r.nome,r.cor,r.textoEtiqueta)),n.tampa.color.set(r.tampa??r.cor),n.nivel(s[0]*i,s[1]*i,s[2]*i,hA.set(o[0]),uA.set(o[1]),fA.set(o[2])),e.add(n),e.tubo=n,e}function iv(r,t,e){let n=An.map(a=>{let l=new re,c=ym(a,{refrata:!0}),h=kx().clone();return h.position.y=-2.1,l.add(c,h),l.userData.id="f-"+a.id,r.add(l),{g:l,am:c,sombra:t(.7),sobe:0}}),i=We("[data-tubo]"),s=new U,o=(a,l)=>{if(!l.m||l.h<520)return{x:-.78+a*.26,y:l.m?-.24:-.2,s:l.m?.5:Math.min(.66,.26*l.hw/1.5)};let c=a<4;return{x:c?-.76+a*.46:-.53+(a-4)*.46,y:c?.22:-.5,s:l.h<700?.37:.4}};return function(l,c,h){let f=pt.fila>.002,d=An.findIndex(p=>p.id===e.area),u=null;return n.forEach((p,_)=>{if(p.g.visible=p.sombra.visible=f,!f)return;let g=o(_,l),m=_===d?1:Te(pt.fila*1.75-Math.min(5,Math.abs(_-d))*.14,0,1),y=1-(1-m)**3,v=g.y*l.hh-(1-y)*1.9*l.hh,x=_===d?Te(pt.fila*2.2-1.1,0,1):1;p.sobe=rn(p.sobe,_===d?1:c==="f-"+An[_].id||i[_].matches(":hover, :focus-visible")?.55:0,9,l.dt),p.g.position.set(g.x*l.hw,v,0),p.g.scale.setScalar(g.s),p.am.visible=_!==d,p.am.position.y=p.sobe*.5,p.am.rotation.y=-.2-g.x*.35+l.mx*.22+p.sobe*.2,p.g.children[1].scale.setScalar(Math.max(.001,x)),p.sombra.position.set(g.x*l.hw,v-2.12*g.s,-.4),p.sombra.scale.set(2.5*g.s,.6*g.s,1),p.sombra.material.opacity=.7*y*x,_===d&&(u={x:g.x*l.hw,y:v+p.sobe*.5*g.s,s:g.s,ry:p.am.rotation.y}),s.set(g.x*l.hw,v-2.3*g.s,0).project(h),i[_].style.transform=`translate(${(s.x+1)/2*l.w}px,${(1-s.y)/2*l.h}px) translateX(-50%)`}),u}}var Mm=2.7;function rv(r,t,e){r.environment=Wt.env,r.environmentIntensity=.42,r.fog=new Wc(2819081,12,24),io(r,[.6,0,0],4.4,1.9,Wt.leve?512:1024),no(r,[.6,0,0],4.2);let n=tv(),i=Wt.leve?null:ev(),s=new re,o=new re,a=new re;r.add(n,s,a),s.add(o);let l=(b,w,A,S,M)=>{let P=new Tr(b,w,A);return P.frustumCulled=!1,P.userData.id=M,P.boundingSphere=new Fi(new U,99),s.add(P),{o:P,n:A,c:Array.from({length:A},()=>({x:(e()-.5)*15,y:(e()-.5)*9,z:e()*17,a:e()*6.3,b:e()*6.3,v:.4+e()*.6,s:S*(.84+e()*.34)}))}},c=l(Wt.leve?ya(12,28):ya(20,56),Zl(),Wt.leve?60:104,1.55,"hemacia"),h=l(Hx(),Wx(),Wt.leve?26:46,1.35,"plaqueta"),f=b=>b.traverse(w=>{w.material&&(w.material.stencilWrite=!0,w.material.stencilRef=1,w.material.stencilFunc=lh)});i||f(r);let d={},u=null,p=We(".marcas [data-orgao]").map(b=>({b,id:b.dataset.orgao})),_={rins:[-.3,1.43,0],figado:[.04,.85,0],medula:[-.62,.62,0],tireoide:xa([.98,1.56,0])},g=new Je,m=new U,y=rr(1.7,1),v={solto:!0,soco:0,muitas:1};function x(b,w){let A=!b.m||b.h<520,S=(A?.42:0)*b.hw,M=A?0:.02*b.hh;v.soco=Math.max(0,v.soco-b.dt*.9);let P=(A?2.05:1.55)+Math.sin(v.soco*Math.PI)*.22+pt.xr*9;v.muitas=rn(v.muitas,t.campo==="erliquiose"?.25:1,3,b.dt);for(let[N,O]of[[c,1],[h,v.muitas]])N.c.forEach((z,q)=>{let V=(z.z+pt.zc*13+b.t*.045)%17-11,$=z.x-S,H=z.y-M,at=Math.hypot($,H)||1,L=P+Math.max(0,V)*.12,{x:ft,y:Ut}=z;at<L&&(ft=S+$/at*(L+at*.25),Ut=M+H/at*(L+at*.25)),g.position.set(ft,Ut,V),g.rotation.set(1.5+Math.sin(z.a)*.75+pt.zc*z.v*.8,Math.sin(z.b)*.6,z.b+pt.zc*z.v),g.scale.setScalar(z.s*Te((V+11)/2,0,1)*w*Te(O*N.n-q,0,1)),g.updateMatrix(),N.o.setMatrixAt(q,g.matrix)}),N.o.instanceMatrix.needsUpdate=!0;o.position.set(S,M,0),o.scale.setScalar((A?1.75:1.15)*w*(1+Math.sin(v.soco*Math.PI)*.03));for(let N in d){let O=d[N],z=N===t.campo;O.scale.setScalar(rn(O.scale.x,z?1:.001,z?4:11,b.dt)),O.visible=O.scale.x>.02,O.rotation.set(-b.my*.16,b.mx*.22+(pt.zc-.5)*.7,0)}}function C(b,w,A){let[S,M,P]=b.m?b.h<520?[.24,-.72,1.24]:b.h<700?[0,-.1,.54]:[0,-.2,.48*b.hw]:[.37,-.8,1.62],N=1-(1-pt.xr)**2;a.position.set(S*b.hw,M*b.hh,0),a.scale.setScalar(P*(.94+N*.06)),a.rotation.set(.1+b.my*.03,.3+y.x+(pt.pos-9.1)*.35*b.mov+b.mx*.08,0),u.revelar(N),u.orgaos.forEach(O=>{let z=O.userData.id===t.orgao,q=w===O.userData.id,V=O.mat.uniforms.forca;O.f=rn(O.f??.4,z?1.15:q?.85:.42,7,b.dt),V.value=O.f*N}),a.updateMatrixWorld(!0),p.forEach(({b:O,id:z})=>{m.set(..._[z]),a.localToWorld(m).project(A),O.style.transform=`translate(${(m.x+1)/2*b.w}px,${(1-m.y)/2*b.h}px)`})}return{get orgaos(){return u??a},campo:s,montar:[...Object.entries(zl).map(([b,w])=>()=>{let A=Xx(w.cel);A.userData.id="celula",A.scale.setScalar(b===t.campo?1:.001),i||f(A),o.add(A),d[b]=A}),()=>{u=_x(),i||f(u),a.add(u)}],arrastar(b){v.solto=!1,ma(y,b,Mm)},soltar(b){v.solto=!0,y.v=Te(b,-4,4),v.pousa=Te(y.x+y.v*.55,-Mm+.2,Mm-.2)},socar(){v.soco=1},menos(){c.o.count=Math.floor(c.n*.6),h.o.count=Math.floor(h.n*.6),i&&(i.fraco=!0)},desenhar(b,w,A){v.solto&&y.passo(v.pousa??0,b.dt),pt.xr<.02&&(v.pousa=0);let S=1-pt.xr,M=n.material.uniforms;M.tam.value.set(b.w,b.h),M.foco.value.set(b.m&&b.h>520?0:.4,0),M.f.value=pt.zc*1.6,M.noite.value=pt.noite,s.visible=S>.01,a.visible=pt.xr>.01&&!!u,s.visible&&x(b,S),a.visible&&C(b,w,A),i?i.desenhar(r,A,b.w,b.h,i.fraco?0:S):Wt.R.render(r,A)},descansar(){i?.soltar()},aquecer:b=>i?i.aquecer(r,b):Br(r,b)}}var sv=12,du=lr.h,Jl=r=>r*r*(3-2*r),cr=(r,t,e)=>r+(t-r)*e,dA=r=>()=>(r=r*16807%2147483647)/2147483647,pA={hemacia:"Hem\xE1cia",plaqueta:"Plaqueta",saudavel:"Neutr\xF3filo",erliquiose:"Mon\xF3cito",leishmaniose:"Macr\xF3fago"};function mA(){let r=document.createElement("canvas");r.width=r.height=128;let t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(44,32,22,.6)"),e.addColorStop(.35,"rgba(44,32,22,.3)"),e.addColorStop(.7,"rgba(44,32,22,.08)"),e.addColorStop(1,"rgba(44,32,22,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Bi(r)}function ov({aoOrgao:r,aoArea:t,estado:e}){let n=jt("#fixo"),i=jt("#pega"),s=jt("#dica"),o=We(".camada",n),a=dA(11),l=new en(26,1,.1,60),c=An.find(F=>F.id===e.area),h=Qx(),f=new Vn,d=jx(e.marca?nu:c);f.add(d),f.environment=Wt.env,f.environmentIntensity=.82,io(f,[.4,0,0],5.6,2.2,Wt.leve?1024:1536),no(f);let u=mA(),p=new ln(1,1),_=(F=.8)=>{let ht=new ne(p,new vi({map:u,transparent:!0,depthWrite:!1,opacity:F,toneMapped:!1}));return ht.raycast=()=>{},f.add(ht),ht},g=new re,m=lu({refrata:!0}),y=cu("Citologia",{refrata:!0}),v=new re;y.scale.setScalar(2.7),y.position.y=-1.92,v.add(y),g.add(m,v),g.userData.id="tubo",f.add(g);let x=$x();x.renderOrder=-1,f.add(x);let C=iv(f,_,e),b=_(),w=zx();w.visible=!1,w.traverse(F=>{F.raycast=()=>{}}),f.add(w);let A=[],S=Wt.leve?20:34,M=Wt.leve?ya(12,28):ya(20,56),P=new Tr(M,Zl(),S);P.frustumCulled=!1,P.castShadow=!1,P.raycast=()=>{},f.add(P);let N=Array.from({length:S},(F,ht)=>{let Z=ht*2.399+a()*.5,tt=1+Math.sqrt(a())*1.7,_t=-2.4+a()*3.6;return{x:Math.cos(Z)*tt*(Math.cos(Z)<0?.62:.95),y:Math.sin(Z)*tt*1.05,z:_t,s:.3+a()**2*.55,a:a()*6.3,b:a()*6.3,v:.4+a()}}),O=nv(f,M,Zl()),z=new Vn,q=rv(z,e,a),V={a:0,b:0,c:0,ca:new Nt,cb:new Nt,cc:new Nt,lam:0,entra:Be.matches?1:0},$=F=>au(F.nome,F.cor,F.textoEtiqueta),H=F=>({a:F.liquido[0][0],b:F.liquido[0][1],c:F.liquido[0][2],lam:F.lamina?1:0}),at=(F,ht)=>[[m.tampa.color,F.tampa??F.cor],[V.ca,F.liquido[1][0]],[V.cb,F.liquido[1][1]],[V.cc,F.liquido[1][2]]].forEach(([Z,tt])=>{let _t=new Nt(tt);Mn.killTweensOf(Z),ht?Mn.to(Z,{r:_t.r,g:_t.g,b:_t.b,duration:ht,ease:"power2.inOut"}):Z.copy(_t)});Object.assign(V,H(c)),at(c,0),m.papel.estampa($(c));function L(F){let ht=Be.matches?0:1.1,Z=d.u,tt=m.papel.u.troca;for(let[_t,Et]of[[Z.fundo,F.fundo],[Z.c1,F.cor],[Z.c3,F.claro]]){let ut=$l(Et);Mn.to(_t.value,{x:ut.x,y:ut.y,z:ut.z,duration:ht,ease:"power2.inOut",overwrite:!0})}if(Mn.killTweensOf(V,"a,b,c,lam"),Mn.killTweensOf(tt),pt.fila>.6||!ht){Object.assign(V,H(F)),at(F,0),m.papel.estampa($(F));return}at(F,ht*.8),Mn.to(V,{...H(F),duration:ht,ease:"power2.inOut"}),m.papel.proxima($(F)),Mn.to(tt,{value:1,duration:ht*.9,ease:"power2.inOut",onComplete:()=>m.papel.estampa($(F))})}let ft=rr(2.6,.86),Ut=rr(3.2,.86),Kt=rr(4.2,1),K=rr(4.2,1),ot={solto:!0,perto:null},bt=()=>pt.iris>.5,ct=()=>bt()&&pt.xr>.4,It=F=>(l.updateMatrixWorld(),tm(F,n,l,bt()?ct()?q.orgaos:q.campo:f));Qp(i,{arrastar:(F,ht)=>{if(ct())return q.arrastar(F);ot.solto=!1,ma(ft,F,1.9),ma(Ut,ht,.55)},soltar:(F,ht)=>{ot.solto=!0,ct()?q.soltar(F):(ft.v=F,Ut.v=ht*.6)},passar:F=>ot.perto=F&&It(F),clicar:F=>{let ht=It(F);ot.perto=ht,ht&&(ct()?r(ht):ht==="tubo"?ft.v+=1.6:ht==="celula"?q.socar():ht.startsWith("f-")?t(ht.slice(2)):ht.startsWith("par-")&&A[ht.slice(4)].v.chamar())}});let Lt=new U,Bt=new Je,Ht={v:new Nt,b:new Nt,s:new Nt},rt=new Nt(Vx),it=new Nt(6162196),I=new Nt(15852493),Rt=new Nt(Gx),lt=[new Nt(2819081),new Nt(132620)],B=[0,0,0],dt=-du*.56,Vt=0;function Tt(F){let ht=C(F,ot.perto,l),Z=Jl(pt.fila),tt=V.entra,_t=1-Z,Et=pt.tx*F.hw,ut=pt.ty*F.hh+(1-tt)*1.1;ot.solto&&(ft.passo(0,F.dt),Ut.passo(0,F.dt)),Kt.passo(F.mx,F.dt),K.passo(F.my,F.dt),g.position.set(ht?cr(Et,ht.x,Z):Et,ht?cr(ut,ht.y,Z):ut,0),g.scale.setScalar(ht?cr(pt.ts,ht.s,Z):pt.ts),g.visible=pt.ts>.01,g.rotation.set((pt.rx+Ut.x-K.x*.13)*_t,0,(pt.rz-Kt.x*.07-(1-tt)*.22)*_t);let zt=Jl(V.lam*(1-pt.k)),Xt=pt.ry+pt.giro*.09+ft.x+Kt.x*.3-(1-tt)*.9;m.rotation.y=v.rotation.y=ht?cr(Xt,ht.ry,Z):Xt,m.position.y=zt*6.5,v.position.y=(zt-1)*6.5,m.visible=zt<.98,v.visible=zt>.02;let Qt=Jl(pt.sep),D=cr(V.a,.74-.4*Qt,pt.k)*du,vt=cr(V.b,.03*Qt,pt.k)*du,J=cr(V.c,.02+.35*Qt,pt.k)*du;Ht.v.copy(V.ca).lerp(Ht.b.copy(rt).lerp(it,Qt),pt.k),Ht.s.copy(V.cc).lerp(Ht.b.copy(rt).lerp(Rt,Qt),pt.k),Ht.b.copy(V.cb).lerp(I,pt.k),m.nivel(D,vt,J,Ht.v,Ht.b,Ht.s),B[0]=dt+D+vt+J*.5,B[1]=dt+D+vt*.5,B[2]=dt+D*.55;let et=1-Te((pt.k-.2)*2,0,1);m.etiquetaMalha.visible=et>.01,m.papel.transparent=et<.99,m.papel.opacity=et,m.papel.alphaTest=.5*et,g.updateMatrixWorld(!0),m.assentar(Be.matches?0:F.dt);let St=Math.abs(Math.sin(pt.rz));if(b.position.set(g.position.x-pt.rz*1.1,pt.ty*F.hh-2.35*pt.ts,-1.4),b.scale.set((2.6+St*2)*pt.ts,.5*pt.ts,1),b.material.opacity=.75*_t*tt*(1-pt.nome)*(1-pt.rotor),x.visible=pt.nome>.01,x.visible){let yt=F.h<520,Zt=F.hw*1.13*(yt?1.15:F.m?1.7:1.6);x.scale.set(Zt,Zt,1),x.position.set(-F.mx*.12,(F.m&&!yt?.34:yt?.3:.14)*F.hh*1.13+(1-pt.nome)*-.5,-1.6),x.material.opacity=pt.nome}if(w.visible=pt.rotor>.01,w.visible){let yt=F.m?1.15:2.05;w.scale.setScalar(yt),w.position.set((F.m?-.1:.34)*F.hw,-F.hh*(F.m?.86:.98)-(1-pt.rotor)*3.2,-3.4),w.rotation.x=.5,w.gira.rotation.y=pt.giro}}function R(F){let ht=F.m&&F.h<520,Z=F.m&&!ht?[[-.52,-.46,.66,-1.2],[.5,-.46,.63,-1.3],[-.2,-.74,.5,1],[.32,-.75,.42,1.2]]:[[.24,-.66,1.36,-1.7],[.8,-.66,1.3,-1.6],[.36,-.78,.78,.9],[.62,-.79,.6,1.3]],tt=pt.bicho>.01;A.forEach((_t,Et)=>{if(_t.g.visible=_t.s.visible=tt,!tt)return;let[ut,zt,Xt,Qt]=Z[Et],D=Xt*(.93+.07*pt.bicho);_t.g.position.set(ut*F.hw,zt*F.hh,Qt),_t.g.scale.setScalar(D);let vt=Et<2?2.7:Et===2?1.9:1.15;_t.s.position.set(ut*F.hw,zt*F.hh+.02,Qt-.6),_t.s.scale.set(vt*1.25*D,.42*D,1),_t.v.passo(F.dt,em((ut+1)/2*F.w,F.h*.45))})}function T(F){let ht=pt.jato*V.entra;P.visible=ht>.01,P.visible&&(N.forEach((Z,tt)=>{let _t=(.8+.2*ht)*(F.m?.72:1),Et=(Z.z+2.4)/3.6;Bt.position.set(g.position.x+Z.x*_t*1.25-F.mx*(.05+Et*.16),pt.ty*F.hh+Z.y*_t+pt.pos*(.4+Et)-F.my*(.03+Et*.1),Z.z),Bt.rotation.set(Z.a+pt.pos*Z.v,Z.b+pt.pos*.5*Z.v,0),Bt.scale.setScalar(Z.s*Math.min(1,ht*1.6)*(F.m?Te((Bt.position.y/F.hh+.42)*8,0,1):1)),Bt.updateMatrix(),P.setMatrixAt(tt,Bt.matrix)}),P.instanceMatrix.needsUpdate=!0),[[-1,-.98,1.6,.5],[1.12,.78,1.7,.9],[.5,1.2,1.1,-.5]].forEach(([Z,tt,_t,Et],ut)=>{let zt=O[ut];zt.position.set((Z+Math.sign(Z)*pt.nome*.6)*F.hw*.78-F.mx*.22,(tt+pt.frente*2.6*(.7+ut*.25))*F.hh*.78-F.my*.14,2.6),zt.scale.setScalar(_t*(F.m?.6:1)),zt.material.rotation=Et+pt.pos*.3,zt.visible=pt.frente<.98})}function W(F){let ht=pt.k>.5&&pt.iris<.4;o.forEach((Z,tt)=>{if(!ht){Z.style.opacity=0;return}Lt.set(lr.r+.02,B[tt],0),g.localToWorld(Lt).project(l),Z.style.transform=`translate(${(Lt.x+1)/2*F.w}px,${(1-Lt.y)/2*F.h}px)`,Z.style.opacity=Te((pt.sep-.55-tt*.1)*5,0,1)*Te((6.32-pt.pos)*6,0,1)})}function Q(F){let{u:ht}=h,Z=pt.xr>.5,tt=Jl(Te(pt.iris*1.5,0,1)),_t=F.w*(F.m?.5:.6),Et=F.h*.5,ut=F.w*(F.m?.5:.68),zt=F.h*(F.m?.4:.42);Z||(Lt.set(0,B[1],0),g.localToWorld(Lt).project(l),ut=(Lt.x+1)/2*F.w,zt=(Lt.y+1)/2*F.h);let Xt=cr(ut,_t,tt),Qt=cr(zt,Et,tt),D=Math.hypot(Math.max(_t,F.w-_t),Math.max(Et,F.h-Et))+50;ht.tam.value.set(F.w,F.h),ht.c.value.set(Xt,Qt),ht.r.value=pt.iris*D,ht.w.value=Math.min(F.m?20:34,pt.iris*220),z.fog.color.copy(lt[0]).lerp(lt[1],pt.noite),h.desenhar(),l.zoom=Z?1:cr(.42,1,Jl(pt.iris)),l.updateProjectionMatrix(),q.desenhar(F,ot.perto,l),l.zoom!==1&&(l.zoom=1,l.updateProjectionMatrix())}function nt(F,ht){let Z=bt()&&!ct()&&pt.iris>.95&&pA[ot.perto==="celula"?e.campo:ot.perto];s.classList.toggle("visivel",!!Z),Z&&(s.textContent=Z,s.style.transform=`translate(${Te((Ee.px??0)-ht.left+18,8,F.w-130)}px,${(Ee.py??0)-ht.top-42}px)`)}let j=0;function Mt(F,ht,Z){let tt=n.getBoundingClientRect();if(!Ul(tt,ht,Z)){j++===30&&q.descansar();return}j=0;let _t=Be.matches?0:1,Et=sv*Math.tan(13*Math.PI/180),ut={w:tt.width,h:tt.height,hh:Et,hw:Et*tt.width/tt.height,m:or(),dt:F,mov:_t,mx:Ee.x*_t,my:Ee.y*_t,t:Vt+=F*_t};if(l.aspect=tt.width/tt.height,l.position.set(ut.mx*.3,ut.my*.16,sv),l.lookAt(0,0,0),l.updateProjectionMatrix(),l.updateMatrixWorld(),pt.iris<.999){let zt=d.u;zt.tam.value.set(ut.w,ut.h),zt.foco.value.set(pt.bicho>0?.4:pt.fila>.5?0:pt.tx,ut.m?.05:.02),zt.forca.value=1-pt.fila*.35,zt.chao.value=1-pt.nome*.6,Tt(ut),R(ut),T(ut),Wt.R.clearDepth(),Wt.R.render(f,l)}W(ut),pt.iris>.001&&Q(ut),nt(ut,tt)}let gt=[...An.map(F=>()=>Wt.R.initTexture($(F))),...q.montar,...["cavalo","boi","cao","gato"].map((F,ht)=>()=>{let Z=new re,tt=ps(F,ht<2?6:11);tt.rotation.y=[.62,-.62,.5,-.4][ht],Z.add(tt),Z.userData.id="par-"+ht,Z.visible=!1,f.add(Z),A.push({g:Z,a:tt,s:_(.85),v:Bl(tt)})}),()=>{Br(f,l,{refletida:!Wt.leve}),q.aquecer(l)}];return{desenhar:Mt,trocar:L,girarCao:F=>q.soltar(F*3.2),entrar:()=>Mn.to(V,{entra:1,duration:2.1,ease:"expo.out"}),construir:()=>(gt.shift()?.(),gt.length),preparar:()=>Br(f,l,{refletida:!Wt.leve}),menos(){P.count=Math.floor(S*.55),q.menos(),A.forEach(F=>F.a.menosPelo())}}}var gA=new Intl.DateTimeFormat("en-US",{timeZone:"America/Campo_Grande",weekday:"short",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),av,lv=-1;function Sm(){let r=Math.floor(Date.now()/1e3);if(r===lv)return av;lv=r;let t=Object.fromEntries(gA.formatToParts(new Date).map(e=>[e.type,e.value]));return av={d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(t.weekday),h:+t.hour,m:+t.minute,s:+t.second}}function _A(r,t,e){return t&&r<8?"Voltamos hoje \xE0s 8h.":t&&r<13?"Voltamos hoje \xE0s 13h.":e>=5?"Voltamos na segunda-feira \xE0s 8h.":e===0?"Voltamos amanh\xE3, segunda-feira, \xE0s 8h.":"Voltamos amanh\xE3 \xE0s 8h."}function bm(){let{d:r,h:t,m:e}=Sm(),n=t+e/60,i=r>0&&r<6,s=i&&(n>=8&&n<11||n>=13&&n<17),o=jt("#situacao");jt("#hora").textContent=`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`,o.textContent=s?"Hor\xE1rio de atendimento":"Fora do hor\xE1rio",o.dataset.aberto=s,jt("#proxima").textContent=s?`Atendimento at\xE9 as ${n<11?11:17}h.`:_A(n,i,r)}function cv(){let r=jt("#exames"),t=We("#lista-exames li"),e=new Vn,n=new en(24,1,.1,40),i={},s=-1,o=-1,a=0,l=0,c=0,h=0,f=0;e.environment=Wt.env,e.environmentIntensity=.75,io(e,[0,0,0],3,2.2,1024),no(e),n.position.set(0,.1,12),n.lookAt(0,0,0),t.forEach((u,p)=>{u.addEventListener("pointerenter",_=>{_.pointerType==="mouse"&&(s=p)}),u.addEventListener("pointerleave",()=>{s=-1}),u.addEventListener("focusin",()=>{s=p}),u.addEventListener("focusout",()=>{s=-1})});let d=(u,p)=>{let _=0;return u.forEach((g,m)=>{Math.abs(g.top+g.height/2-p/2)<Math.abs(u[_].top+u[_].height/2-p/2)&&(_=m)}),_};return(u,p,_)=>{var N;let g=r.getBoundingClientRect();if(g.bottom<0||g.top>_)return;let m=t.map(O=>O.getBoundingClientRect()),y=s>=0?s:d(m,_),v=Be.matches?1:0;y!==o&&(o=y,t.forEach((O,z)=>O.classList.toggle("ativa",z===y))),h!==o?(c=v?0:rn(c,0,22,u),c<.08&&(h=o,f=-.7)):c=rn(c,1,9,u);let x=m[h],C=or(),b=C?Math.min(230,p*.52):Math.min(480,p*.34),w=x.top+x.height/2-g.top,A=C?p-b*.36:p*.6+(v?0:Ee.x*26);a=c<.1?w:rn(a,w,14,u),l=rn(l||A,A,7,u),f=rn(f,0,5,u);let S=g.top+a-b/2;if(!Ul({left:l-b/2,right:l+b/2,top:S,bottom:S+b,width:b,height:b},p,_))return;let M=An[h],P=i[N=M.id]??(i[N]=(()=>{let O=ym(M);return e.add(O),O})());for(let O in i)i[O].visible=O===M.id;P.rotation.set(.1,0,C?-.28:-.42),P.children[0].rotation.y=-.15+f+(v?0:Ee.x*.45),P.scale.setScalar(.86+c*.16),P.updateMatrixWorld(!0),P.tubo?.assentar(v?0:u),n.aspect=1,n.updateProjectionMatrix(),Wt.R.render(e,n)}}var xA=()=>new eo("equipe",{L:4.7,A:3.5,centro:[0,-.15,0],chao:null,rolagem:.12,alt:.02,sombra:139042,montar(r,t){t.itens=va.map((n,i)=>{let s=Jx(n),o=new re;return s.position.y=-7+[0,-.42,.1][i%3],o.position.set((i-(va.length-1)/2)*1.52,7.9,[0,.22,.05][i%3]),s.userData.id="c"+i,o.add(s),r.add(o),{eixo:o,c:s,a:0,v:0,b:0,bv:0,gira:0,alvo:0,k:1-i*.09}});let e=new ne(new ln(40,40),new Ps({color:139042,opacity:.32}));e.position.z=-.7,e.receiveShadow=!0,t.cena.add(e),t.mx=0,t.yy=null},animar(r,t){let e=t.el.getBoundingClientRect().top,n=Be.matches?0:1,i=t.yy===null?0:Te(e-t.yy,-60,60),s=Te(Ee.x-t.mx,-.08,.08);t.yy=e,t.mx=Ee.x,t.itens.forEach((o,a)=>{o.v+=(-26*o.k*o.a-1.7*o.v)*r+n*s*.9,o.a+=o.v*r,o.bv+=(-30*o.k*o.b-2*o.bv)*r+n*i*.004,o.b+=o.bv*r,o.gira=rn(o.gira,o.alvo,4.5,r),o.eixo.rotation.z=Te(o.a,-.5,.5)*.12,o.c.rotation.z=Te(o.a,-.5,.5),o.c.placa.rotation.x=Te(o.b,-.5,.5),o.c.placa.rotation.y=o.gira+n*Ee.x*.14+(t.perto==="c"+a?.18:0)})},clicar(r){let t=this.itens[+r.slice(1)];t.alvo+=Math.PI,t.v+=.5}}),vA=()=>new eo("horario",{L:2.95,A:3.05,centro:[0,0,0],alt:.03,az:-.2,chao:null,rolagem:.8,montar(r,t){t.r=qx(),r.add(t.r);let e=new ne(new ln(40,40),new Ps({color:3806464,opacity:.2}));e.position.z=-.16,e.receiveShadow=!0,t.cena.add(e)},animar(r,t){let{h:e,m:n,s:i}=Sm(),{hora:s,minuto:o,seg:a}=t.r.ponteiros,l=Math.PI*2;s.rotation.z=-((e%12+n/60)/12)*l,o.rotation.z=-((n+i/60)/60)*l,a.rotation.z=-(i/60)*l}}),yA=()=>new eo("local",{precisa:lm,L:5.2,A:3.9,centro:[0,.55,.2],alt:.5,az:-.42,chao:-.2,forca:.22,sombra:7031322,rolagem:.7,montar(r,t){t.pino=Yx(),t.pino.scale.setScalar(.92),t.pino.position.set(.95,0,.35),t.pino.rotation.y=-.35,t.pino.userData.id="pino";let e=ps("gato",12);e.scale.setScalar(1.05),e.position.set(-1.15,-.2,1.95),e.rotation.y=.1,e.userData.id="gato",r.add(Zx(),t.pino,e),t.gato=Bl(e),t.queda=rr(4.2,1),t.queda.x=Be.matches?0:3.2,t.desce=Be.matches},animar(r,t){t.gato.passo(r,nm(t.el,-.1)),t.desce||(t.desce=t.el.getBoundingClientRect().top<innerHeight*.62),t.desce&&t.queda.passo(0,r),t.pino.visible=t.desce,t.pino.position.y=.02+Math.max(0,t.queda.x)},clicar(r){r==="gato"?this.gato.chamar():Be.matches||(this.queda.v=1.6)}}),MA=r=>new eo("contato",{precisa:lm,L:2.7,A:2.75,centro:[0,1.12,0],forca:.28,sombra:3811864,rolagem:.5,montar(t,e){e.b={cao:ps("cao",16),gato:ps("gato",16),cavalo:ps("cavalo"),boi:ps("boi"),outro:xm()},e.tam={cao:1.12,gato:1.62,cavalo:1.02,boi:1,outro:1.35},e.k={},e.v={};for(let n in e.b){let i=e.b[n];i.userData.id=n,i.rotation.y=n==="outro"?.2:.7,t.add(i),e.k[n]=n===r.pedido.animal?1:0,n!=="outro"&&(e.v[n]=Bl(i))}},animar(t,e){let n=nm(e.el);e.v[r.pedido.animal]?.passo(t,n);for(let i in e.b){let s=i===r.pedido.animal;e.k[i]=s?rn(e.k[i],1,Be.matches?40:4,t):0,e.b[i].scale.setScalar(e.tam[i]*(.93+.07*e.k[i])),e.b[i].visible=s}},clicar(t){this.v[t]?.chamar()}}),hv=r=>[xA(),vA(),yA(),MA(r)];Mn.registerPlugin(ce);var Ma=document.documentElement,pu=jt("#jornada"),SA=We("#pontos button"),Kl=null,Pi=null,dv=r=>{Kl?Kl.scrollTo(r,{duration:1.6}):scrollTo({top:r,behavior:"auto"})};function pv(r){Hl()?dv(pu.offsetTop+pm[r]/fm*(pu.offsetHeight-innerHeight)):We(".cap")[r].scrollIntoView()}function bA(){We("[data-cap]").forEach(r=>r.addEventListener("click",t=>{t.preventDefault(),pv(+r.dataset.cap)})),We('a[href^="#"]:not([data-cap])').forEach(r=>r.addEventListener("click",t=>{let e=jt(r.getAttribute("href"));!e||!Hl()||(t.preventDefault(),dv(e.getBoundingClientRect().top+scrollY-(e.id==="topo"?0:60)),e.tabIndex=-1,e.focus({preventScroll:!0}))}))}function uv(){Pi?.scrollTrigger?.kill(),Pi?.kill();let r=We(".cap"),t=e=>[...e.querySelectorAll(".sobe")];Mn.set(r,{clearProps:"all"}),r.forEach(e=>Mn.set(t(e),{clearProps:"opacity,transform,clipPath"})),Pi=Mn.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:pu,start:"top top",end:"bottom bottom",scrub:Be.matches?!0:.35}}),Ax(Pi,or()&&innerHeight>520),Pi.to({},{duration:.001},fm-.001),r.forEach((e,n)=>{let[i,s]=dm[n],o=t(e),a=o.filter(c=>c.matches("h1, h2")),l=o.filter(c=>!c.matches("h1, h2"));i!==null&&(Pi.fromTo(e,{autoAlpha:0},{autoAlpha:1,duration:.05},i),a.length&&Pi.fromTo(a,{clipPath:"inset(0% -5% 100% -5%)",y:70},{clipPath:"inset(-12% -5% -25% -5%)",y:0,duration:.34,ease:"power3.out"},i),l.length&&Pi.fromTo(l,{opacity:0,y:26},{opacity:1,y:0,duration:.24,stagger:.04,ease:"power3.out"},i+.12)),s!==null&&Pi.to(o,{y:-46,opacity:0,duration:.24,stagger:.02,ease:"power2.in",overwrite:!1},s).to(e,{autoAlpha:0,duration:.05},s+.3)}),ce.refresh()}var fv=-1;function wA(){pt.pos=Pi?Pi.time():0;let r=pm.length-1;for(;r>0&&pt.pos<(dm[r][0]??0)-.15;)r--;r!==fv&&(fv=r,SA.forEach((e,n)=>n===r?e.setAttribute("aria-current","true"):e.removeAttribute("aria-current")));let t=pu.getBoundingClientRect().bottom;Ma.classList.toggle("fora",t<innerHeight-30),Ma.classList.toggle("desceu",pt.pos>.5),Ma.classList.toggle("noite",pt.iris>.62&&t>40)}Wt.leve=or()||(navigator.hardwareConcurrency??8)<=4||(navigator.deviceMemory??8)<=4;function TA(r){let t=0,e={corte:1.5},n=[()=>{e.corte=1.25},()=>r.menos(),()=>{e.corte=1},()=>{e.corte=.8}];return e.medir=i=>{t=i>.024?t+1:Math.max(0,t-.5),t>45&&n.length&&(t=0,n.shift()(),Ma.dataset.economia=4-n.length)},e}function EA(){let r=Wt.R=new Hc({canvas:jt("#cena"),antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"});r.toneMapping=wd,r.toneMappingExposure=1.02,r.shadowMap.enabled=!0,r.shadowMap.type=Md,r.autoClear=!1;let t=new Ho(r);return Wt.env=t.fromScene(cx(),.008).texture,t.dispose(),r.domElement.addEventListener("webglcontextrestored",()=>{try{if(Date.now()-(+sessionStorage.recarga||0)<6e4)return;sessionStorage.recarga=Date.now()}catch{return}location.reload()}),r}async function AA(){if(!Hl())return;try{await Promise.race([Promise.all(["900","600","500"].map(_=>document.fonts.load(`${_} 60px "Gabarito Variable"`))),new Promise(_=>setTimeout(_,1500))])}catch{}let r=EA(),t=ov({estado:Fn,aoOrgao:iu,aoArea:_=>so(_)}),e=cv(),n=hv(Fn),i=TA(t),s=r.domElement;r.setScissorTest(!0),ms.trocar=t.trocar,ms.girar=t.girarCao,uv();let o=or();addEventListener("resize",()=>{or()!==o&&(o=or(),uv())}),Be.matches||(Kl=new ax({lerp:.1}),Kl.on("scroll",ce.update));let a=0,l=0,c=0,h=performance.now(),f=0,d=0,u=-1,p=!1;t.preparar().then(()=>{p=!0,h=performance.now()}),r.setAnimationLoop(_=>{let g=Math.min(.05,Math.max(0,(_-h)/1e3));if(h=_,Kl?.raf(_),wA(),!p)return;++f>90&&i.medir(g);let m=s.clientWidth,y=s.clientHeight,v=Math.min(devicePixelRatio||1,i.corte);(m!==a||y!==l||v!==c)&&(a=m,l=y,c=v,r.setPixelRatio(v),r.setSize(m,y,!1)),d=rn(d,_-Ee.quando<900?1:0,_-Ee.quando<900?6:1.3,g),Ee.x=rn(Ee.x,(Ee.tx??0)*d,3.4,g),Ee.y=rn(Ee.y,(Ee.ty??0)*d,3.4,g),r.setViewport(0,0,a,l),r.setScissor(0,0,a,l),r.clear(),t.desenhar(g,a,l),e(g,a,l);for(let x of n)x.desenhar(g,a,l);f===1&&(Ma.classList.add("pronto"),t.entrar()),f===40&&mx().then(()=>{u=99}).catch(x=>console.warn(x.message)),u>0&&f%3===0&&(u=t.construir())})}ms.irPara=pv;Ex();bA();bm();setInterval(bm,5e3);AA().catch(r=>{console.warn("3D indispon\xEDvel neste navegador:",r.message),Ma.classList.remove("com3d"),ms.trocar=null,Pi?.scrollTrigger?.kill(),Wt.R?.setAnimationLoop(null)});})();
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
