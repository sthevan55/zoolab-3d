(()=>{var cv=Object.defineProperty;var uv=(r,t,e)=>t in r?cv(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var Zt=(r,t,e)=>uv(r,typeof t!="symbol"?t+"":t,e);var hv=0,vm=1,fv=2;var R0=1,xd=2,xr=3,jr=0,Rn=1,Bn=2,Zr=0,Po=1,ym=2,Mm=3,bm=4,vd=5,ws=100,dv=101,pv=102,mv=103,gv=104,yd=200,Md=201,_v=202,xv=203,Xh=204,qh=205,vv=206,yv=207,Mv=208,bv=209,Sv=210,wv=211,Tv=212,Ev=213,Av=214,Yh=0,$h=1,Zh=2,Qr=3,Jh=4,Kh=5,jh=6,Qh=7,P0=0,Cv=1,Rv=2,Jr=0,Pv=1,Iv=2,Lv=3,Dv=4,Uv=5,Nv=6,bd=7;var I0=300,Uo=301,No=302,tf=303,ef=304,Jc=306,za=1e3,Es=1001,nf=1002,fi=1003,Ov=1004;var Xl=1005;var bi=1006,uh=1007;var zi=1008;var Sr=1009,L0=1010,D0=1011,Ba=1012,Sd=1013,As=1014,Si=1015,Ar=1016,wd=1017,Td=1018,Oo=1020,U0=35902,N0=1021,O0=1022,hi=1023,F0=1024,z0=1025,Io=1026,Fo=1027,Ed=1028,Ad=1029,B0=1030,Cd=1031;var Rd=1033,yc=33776,Mc=33777,bc=33778,Sc=33779,rf=35840,sf=35841,of=35842,af=35843,lf=36196,cf=37492,uf=37496,hf=37808,ff=37809,df=37810,pf=37811,mf=37812,gf=37813,_f=37814,xf=37815,vf=37816,yf=37817,Mf=37818,bf=37819,Sf=37820,wf=37821,wc=36492,Tf=36494,Ef=36495,k0=36283,Af=36284,Cf=36285,Rf=36286;var Tc=2300,Pf=2301,hh=2302,Sm=2400,wm=2401,Tm=2402;var Fv=3200,Pd=3201;var V0=0,zv=1,Yr="",Sn="srgb",Yo="srgb-linear",Kc="linear",Ue="srgb";var lo=7680,H0=7681;var jc=514;var Ec=519,Bv=512,kv=513,Vv=514,G0=515,Hv=516,Gv=517,Wv=518,Xv=519,If=35044;var Em="300 es",yr=2e3,Ac=2001,ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fh=Math.PI/180,Lf=180/Math.PI;function Mr(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[r&255]+An[r>>8&255]+An[r>>16&255]+An[r>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function vn(r,t,e){return Math.max(t,Math.min(e,r))}function qv(r,t){return(r%t+t)%t}function dh(r,t,e){return(1-e)*r+e*t}function Ki(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ne(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ot=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],v=i[4],x=i[7],E=i[2],w=i[5],S=i[8];return s[0]=o*_+a*y+l*E,s[3]=o*m+a*v+l*w,s[6]=o*p+a*x+l*S,s[1]=c*_+u*y+d*E,s[4]=c*m+u*v+d*w,s[7]=c*p+u*x+d*S,s[2]=f*_+h*y+g*E,s[5]=f*m+h*v+g*w,s[8]=f*p+h*x+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,g=e*d+n*f+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=h*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ph.makeScale(t,e)),this}rotate(t){return this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ph=new ae;function W0(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Cc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Yv(){let r=Cc("canvas");return r.style.display="block",r}var Am={};function Da(r){r in Am||(Am[r]=!0,console.warn(r))}function $v(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Zv(r){let t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jv(r){let t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Me={enabled:!0,workingColorSpace:Yo,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(r.r=Lo(r.r),r.g=Lo(r.g),r.b=Lo(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yr?Kc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function br(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Lo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Cm=[.64,.33,.3,.6,.15,.06],Rm=[.2126,.7152,.0722],Pm=[.3127,.329],Im=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Me.define({[Yo]:{primaries:Cm,whitePoint:Pm,transfer:Kc,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:Rm,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:Cm,whitePoint:Pm,transfer:Ue,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:Rm,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});var co,Df=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{co===void 0&&(co=Cc("canvas")),co.width=t.width,co.height=t.height;let n=co.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=co}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=br(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(br(e[n]/255)*255):e[n]=br(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kv=0,Rc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Mr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(mh(i[o].image)):s.push(mh(i[o]))}else s=mh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function mh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Df.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jv=0,Qn=class r extends ts{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Es,i=Es,s=bi,o=zi,a=hi,l=Sr,c=r.DEFAULT_ANISOTROPY,u=Yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=Mr(),this.name="",this.source=new Rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==I0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case za:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case nf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case za:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case nf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=I0;Qn.DEFAULT_ANISOTROPY=1;var tn=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(h+1)/2,E=(p+1)/2,w=(u+f)/4,S=(d+_)/4,C=(g+m)/4;return v>x&&v>E?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=S/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=w/i,s=C/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=S/s,i=C/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uf=class extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Qn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Rc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pc=class extends Qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fi,this.minFilter=fi,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nf=class extends Qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fi,this.minFilter=fi,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=s[o+0],h=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=h,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==f||c!==h||u!==g){let m=1-a,p=l*f+c*h+u*g+d*_,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),w=Math.atan2(E,p*y);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let x=a*y;if(l=l*m+f*x,c=c*m+h*x,u=u*m+g*x,d=d*m+_*x,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],f=s[o+1],h=s[o+2],g=s[o+3];return t[e]=a*g+u*d+l*h-c*f,t[e+1]=l*g+u*f+c*d-a*h,t[e+2]=c*g+u*h+a*f-l*d,t[e+3]=u*g-a*d-l*f-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),f=l(n/2),h=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"YZX":this._x=f*u*d+c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d-f*h*g;break;case"XZY":this._x=f*u*d-c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gh.copy(this).projectOnVector(t),this.sub(gh)}reflect(t){return this.sub(gh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gh=new U,Dm=new ji,di=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(s,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ql.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ql.copy(n.boundingBox)),ql.applyMatrix4(t.matrixWorld),this.union(ql)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wa),Yl.subVectors(this.max,wa),uo.subVectors(t.a,wa),ho.subVectors(t.b,wa),fo.subVectors(t.c,wa),Vr.subVectors(ho,uo),Hr.subVectors(fo,ho),_s.subVectors(uo,fo);let e=[0,-Vr.z,Vr.y,0,-Hr.z,Hr.y,0,-_s.z,_s.y,Vr.z,0,-Vr.x,Hr.z,0,-Hr.x,_s.z,0,-_s.x,-Vr.y,Vr.x,0,-Hr.y,Hr.x,0,-_s.y,_s.x,0];return!_h(e,uo,ho,fo,Yl)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,uo,ho,fo,Yl))?!1:($l.crossVectors(Vr,Hr),e=[$l.x,$l.y,$l.z],_h(e,uo,ho,fo,Yl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},dr=[new U,new U,new U,new U,new U,new U,new U,new U],Ni=new U,ql=new di,uo=new U,ho=new U,fo=new U,Vr=new U,Hr=new U,_s=new U,wa=new U,Yl=new U,$l=new U,xs=new U;function _h(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){xs.fromArray(r,s);let a=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),u=n.dot(xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Qv=new di,Ta=new U,xh=new U,ei=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qv.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ta,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(xh)),this.expandByPoint(Ta.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pr=new U,vh=new U,Zl=new U,Gr=new U,yh=new U,Jl=new U,Mh=new U,Ic=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pr.copy(this.origin).addScaledVector(this.direction,e),pr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){vh.copy(t).add(e).multiplyScalar(.5),Zl.copy(e).sub(t).normalize(),Gr.copy(this.origin).sub(vh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Zl),a=Gr.dot(this.direction),l=-Gr.dot(Zl),c=Gr.lengthSq(),u=Math.abs(1-o*o),d,f,h,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){let _=1/u;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(vh).addScaledVector(Zl,f),h}intersectSphere(t,e){pr.subVectors(t.center,this.origin);let n=pr.dot(this.direction),i=pr.dot(pr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pr)!==null}intersectTriangle(t,e,n,i,s){yh.subVectors(e,t),Jl.subVectors(n,t),Mh.crossVectors(yh,Jl);let o=this.direction.dot(Mh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gr.subVectors(this.origin,t);let l=a*this.direction.dot(Jl.crossVectors(Gr,Jl));if(l<0)return null;let c=a*this.direction.dot(yh.cross(Gr));if(c<0||l+c>o)return null;let u=-a*Gr.dot(Mh);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class r{constructor(t,e,n,i,s,o,a,l,c,u,d,f,h,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,d,f,h,g,_,m)}set(t,e,n,i,s,o,a,l,c,u,d,f,h,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/po.setFromMatrixColumn(t,0).length(),s=1/po.setFromMatrixColumn(t,1).length(),o=1/po.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=o*u,h=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=h+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+h*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,h=l*d,g=c*u,_=c*d;e[0]=f+_*a,e[4]=g*a-h,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=h*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,h=l*d,g=c*u,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=g+h*a,e[1]=h+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,h=o*d,g=a*u,_=a*d;e[0]=l*u,e[4]=g*c-h,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=h*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,h=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-f*d,e[8]=g*d+h,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*d+g,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,h=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+_,e[5]=o*u,e[9]=h*d-g,e[2]=g*d-h,e[6]=a*u,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ty,t,ey)}lookAt(t,e,n){let i=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Wr.crossVectors(n,ci),Wr.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Wr.crossVectors(n,ci)),Wr.normalize(),Kl.crossVectors(ci,Wr),i[0]=Wr.x,i[4]=Kl.x,i[8]=ci.x,i[1]=Wr.y,i[5]=Kl.y,i[9]=ci.y,i[2]=Wr.z,i[6]=Kl.z,i[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],v=n[7],x=n[11],E=n[15],w=i[0],S=i[4],C=i[8],b=i[12],M=i[1],L=i[5],N=i[9],z=i[13],H=i[2],Z=i[6],X=i[10],tt=i[14],J=i[3],at=i[7],D=i[11],pt=i[15];return s[0]=o*w+a*M+l*H+c*J,s[4]=o*S+a*L+l*Z+c*at,s[8]=o*C+a*N+l*X+c*D,s[12]=o*b+a*z+l*tt+c*pt,s[1]=u*w+d*M+f*H+h*J,s[5]=u*S+d*L+f*Z+h*at,s[9]=u*C+d*N+f*X+h*D,s[13]=u*b+d*z+f*tt+h*pt,s[2]=g*w+_*M+m*H+p*J,s[6]=g*S+_*L+m*Z+p*at,s[10]=g*C+_*N+m*X+p*D,s[14]=g*b+_*z+m*tt+p*pt,s[3]=y*w+v*M+x*H+E*J,s[7]=y*S+v*L+x*Z+E*at,s[11]=y*C+v*N+x*X+E*D,s[15]=y*b+v*z+x*tt+E*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],h=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*d-i*c*d-s*a*f+n*c*f+i*a*h-n*l*h)+_*(+e*l*h-e*c*f+s*o*f-i*o*h+i*c*u-s*l*u)+m*(+e*c*d-e*a*h-s*o*d+n*o*h+s*a*u-n*c*u)+p*(-i*a*u-e*l*d+e*a*f+i*o*d-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],h=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=d*m*c-_*f*c+_*l*h-a*m*h-d*l*p+a*f*p,v=g*f*c-u*m*c-g*l*h+o*m*h+u*l*p-o*f*p,x=u*_*c-g*d*c+g*a*h-o*_*h-u*a*p+o*d*p,E=g*d*l-u*_*l-g*a*f+o*_*f+u*a*m-o*d*m,w=e*y+n*v+i*x+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=y*S,t[1]=(_*f*s-d*m*s-_*i*h+n*m*h+d*i*p-n*f*p)*S,t[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*S,t[3]=(d*l*s-a*f*s-d*i*c+n*f*c+a*i*h-n*l*h)*S,t[4]=v*S,t[5]=(u*m*s-g*f*s+g*i*h-e*m*h-u*i*p+e*f*p)*S,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*S,t[7]=(o*f*s-u*l*s+u*i*c-e*f*c-o*i*h+e*l*h)*S,t[8]=x*S,t[9]=(g*d*s-u*_*s-g*n*h+e*_*h+u*n*p-e*d*p)*S,t[10]=(o*_*s-g*a*s+g*n*c-e*_*c-o*n*p+e*a*p)*S,t[11]=(u*a*s-o*d*s-u*n*c+e*d*c+o*n*h-e*a*h)*S,t[12]=E*S,t[13]=(u*_*i-g*d*i+g*n*f-e*_*f-u*n*m+e*d*m)*S,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*S,t[15]=(o*d*i-u*a*i+u*n*l-e*d*l-o*n*f+e*a*f)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,g=s*d,_=o*u,m=o*d,p=a*d,y=l*c,v=l*u,x=l*d,E=n.x,w=n.y,S=n.z;return i[0]=(1-(_+p))*E,i[1]=(h+x)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(h-x)*w,i[5]=(1-(f+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+v)*S,i[9]=(m-y)*S,i[10]=(1-(f+_))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=po.set(i[0],i[1],i[2]).length(),o=po.set(i[4],i[5],i[6]).length(),a=po.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Oi.copy(this);let c=1/s,u=1/o,d=1/a;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=d,Oi.elements[9]*=d,Oi.elements[10]*=d,e.setFromRotationMatrix(Oi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=yr){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),h,g;if(a===yr)h=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ac)h=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=yr){let l=this.elements,c=1/(e-t),u=1/(n-i),d=1/(o-s),f=(e+t)*c,h=(n+i)*u,g,_;if(a===yr)g=(o+s)*d,_=-2*d;else if(a===Ac)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},po=new U,Oi=new Pe,ty=new U(0,0,0),ey=new U(1,1,1),Wr=new U,Kl=new U,ci=new U,Um=new Pe,Nm=new ji,Qi=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Um.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Um,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nm.setFromEuler(this),this.setFromQuaternion(Nm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ny=0,Om=new U,mo=new ji,mr=new Pe,jl=new U,Ea=new U,iy=new U,ry=new ji,Fm=new U(1,0,0),zm=new U(0,1,0),Bm=new U(0,0,1),km={type:"added"},sy={type:"removed"},go={type:"childadded",child:null},bh={type:"childremoved",child:null},en=class r extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new Qi,n=new ji,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ae}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.multiply(mo),this}rotateOnWorldAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.premultiply(mo),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(zm,t)}rotateZ(t){return this.rotateOnAxis(Bm,t)}translateOnAxis(t,e){return Om.copy(t).applyQuaternion(this.quaternion),this.position.add(Om.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(zm,t)}translateZ(t){return this.translateOnAxis(Bm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jl.copy(t):jl.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(Ea,jl,this.up):mr.lookAt(jl,Ea,this.up),this.quaternion.setFromRotationMatrix(mr),i&&(mr.extractRotation(i.matrixWorld),mo.setFromRotationMatrix(mr),this.quaternion.premultiply(mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(km),go.child=t,this.dispatchEvent(go),go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sy),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mr.multiply(t.parent.matrixWorld)),t.applyMatrix4(mr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(km),go.child=t,this.dispatchEvent(go),go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,iy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,ry,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),f=o(t.skeletons),h=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};en.DEFAULT_UP=new U(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=new U,gr=new U,Sh=new U,_r=new U,_o=new U,xo=new U,Vm=new U,wh=new U,Th=new U,Eh=new U,Ah=new tn,Ch=new tn,Rh=new tn,$r=class r{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Fi.subVectors(t,e),i.cross(Fi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Fi.subVectors(i,e),gr.subVectors(n,e),Sh.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(gr),l=Fi.dot(Sh),c=gr.dot(gr),u=gr.dot(Sh),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-h-g,g,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,_r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_r.x),l.addScaledVector(o,_r.y),l.addScaledVector(a,_r.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ah.setScalar(0),Ch.setScalar(0),Rh.setScalar(0),Ah.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ah,s.x),o.addScaledVector(Ch,s.y),o.addScaledVector(Rh,s.z),o}static isFrontFacing(t,e,n,i){return Fi.subVectors(n,e),gr.subVectors(t,e),Fi.cross(gr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),gr.subVectors(this.a,this.b),Fi.cross(gr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;_o.subVectors(i,n),xo.subVectors(s,n),wh.subVectors(t,n);let l=_o.dot(wh),c=xo.dot(wh);if(l<=0&&c<=0)return e.copy(n);Th.subVectors(t,i);let u=_o.dot(Th),d=xo.dot(Th);if(u>=0&&d<=u)return e.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(_o,o);Eh.subVectors(t,s);let h=_o.dot(Eh),g=xo.dot(Eh);if(g>=0&&h<=g)return e.copy(s);let _=h*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(xo,a);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return Vm.subVectors(s,i),a=(d-u)/(d-u+(h-g)),e.copy(i).addScaledVector(Vm,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(_o,o).addScaledVector(xo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},X0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xr={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function Ph(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=qv(t,1),e=vn(e,0,1),n=vn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ph(o,s,t+1/3),this.g=Ph(o,s,t),this.b=Ph(o,s,t-1/3)}return Me.toWorkingColorSpace(this,i),this}setStyle(t,e=Sn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=X0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}copyLinearToSRGB(t){return this.r=Lo(t.r),this.g=Lo(t.g),this.b=Lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Me.fromWorkingColorSpace(Cn.copy(this),t),Math.round(vn(Cn.r*255,0,255))*65536+Math.round(vn(Cn.g*255,0,255))*256+Math.round(vn(Cn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(Cn.copy(this),e);let n=Cn.r,i=Cn.g,s=Cn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Sn){Me.fromWorkingColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,i=Cn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Xr),this.setHSL(Xr.h+t,Xr.s+e,Xr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xr),t.getHSL(Ql);let n=dh(Xr.h,Ql.h,e),i=dh(Xr.s,Ql.s,e),s=dh(Xr.l,Ql.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Bt;Bt.NAMES=X0;var oy=0,wr=class extends ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=Mr(),this.name="",this.blending=Po,this.side=jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Po&&(n.blending=this.blending),this.side!==jr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xh&&(n.blendSrc=this.blendSrc),this.blendDst!==qh&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==lo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==lo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},pi=class extends wr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=P0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var cn=new U,tc=new ot,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=If,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tc.fromBufferAttribute(this,e),tc.applyMatrix3(t),this.setXY(e,tc.x,tc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ki(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ki(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ki(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ki(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==If&&(t.usage=this.usage),t}};var Lc=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dc=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},ay=0,Mi=new Pe,Ih=new en,vo=new U,ui=new di,Aa=new di,xn=new U,Be=class r extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W0(t)?Dc:Lc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ae().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Aa.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ui.min,Aa.min),ui.expandByPoint(xn),xn.addVectors(ui.max,Aa.max),ui.expandByPoint(xn)):(ui.expandByPoint(Aa.min),ui.expandByPoint(Aa.max))}ui.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)xn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(xn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(vo.fromBufferAttribute(t,c),xn.add(vo)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let c=new U,u=new U,d=new U,f=new ot,h=new ot,g=new ot,_=new U,m=new U;function p(C,b,M){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,M),u.sub(c),d.sub(c),h.sub(f),g.sub(f);let L=1/(h.x*g.y-g.x*h.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(L),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(L),a[C].add(_),a[b].add(_),a[M].add(_),l[C].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){let M=y[C],L=M.start,N=M.count;for(let z=L,H=L+N;z<H;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new U,x=new U,E=new U,w=new U;function S(C){E.fromBufferAttribute(i,C),w.copy(E);let b=a[C];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),x.crossVectors(w,b);let L=x.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,L)}for(let C=0,b=y.length;C<b;++C){let M=y[C],L=M.start,N=M.count;for(let z=L,H=L+N;z<H;z+=3)S(t.getX(z+0)),S(t.getX(z+1)),S(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,d=new U;if(t)for(let f=0,h=t.count;f<h;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=e.count;f<h;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let p=0;p<u;p++)f[g++]=c[h++]}return new Ie(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=t(f,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hm=new Pe,vs=new Ic,ec=new ei,Gm=new U,nc=new U,ic=new U,rc=new U,Lh=new U,sc=new U,Wm=new U,oc=new U,se=class extends en{constructor(t=new Be,e=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){sc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Lh.fromBufferAttribute(d,t),o?sc.addScaledVector(Lh,u):sc.addScaledVector(Lh.sub(e),u))}e.add(sc)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(s),vs.copy(t.ray).recast(t.near),!(ec.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ec,Gm)===null||vs.origin.distanceToSquared(Gm)>(t.far-t.near)**2))&&(Hm.copy(s).invert(),vs.copy(t.ray).applyMatrix4(Hm),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),v=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,E=v;x<E;x+=3){let w=a.getX(x),S=a.getX(x+1),C=a.getX(x+2);i=ac(this,p,t,n,c,u,d,w,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);i=ac(this,o,t,n,c,u,d,y,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,h.start),v=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,E=v;x<E;x+=3){let w=x,S=x+1,C=x+2;i=ac(this,p,t,n,c,u,d,w,S,C),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=g,p=_;m<p;m+=3){let y=m,v=m+1,x=m+2;i=ac(this,o,t,n,c,u,d,y,v,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function ly(r,t,e,n,i,s,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===jr,a),l===null)return null;oc.copy(a),oc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(oc);return c<e.near||c>e.far?null:{distance:c,point:oc.clone(),object:r}}function ac(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,nc),r.getVertexPosition(l,ic),r.getVertexPosition(c,rc);let u=ly(r,t,e,n,nc,ic,rc,Wm);if(u){let d=new U;$r.getBarycoord(Wm,nc,ic,rc,d),i&&(u.uv=$r.getInterpolatedAttribute(i,a,l,c,d,new ot)),s&&(u.uv1=$r.getInterpolatedAttribute(s,a,l,c,d,new ot)),o&&(u.normal=$r.getInterpolatedAttribute(o,a,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};$r.getNormal(nc,ic,rc,f.normal),u.face=f,u.barycoord=d}return u}var Cs=class r extends Be{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(d,2));function g(_,m,p,y,v,x,E,w,S,C,b){let M=x/S,L=E/C,N=x/2,z=E/2,H=w/2,Z=S+1,X=C+1,tt=0,J=0,at=new U;for(let D=0;D<X;D++){let pt=D*L-z;for(let Ft=0;Ft<Z;Ft++){let te=Ft*M-N;at[_]=te*y,at[m]=pt*v,at[p]=H,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=w>0?1:-1,u.push(at.x,at.y,at.z),d.push(Ft/S),d.push(1-D/C),tt+=1}}for(let D=0;D<C;D++)for(let pt=0;pt<S;pt++){let Ft=f+pt+Z*D,te=f+pt+Z*(D+1),nt=f+(pt+1)+Z*(D+1),st=f+(pt+1)+Z*D;l.push(Ft,te,st),l.push(te,nt,st),J+=6}a.addGroup(h,J,b),h+=J,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zo(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function zn(r){let t={};for(let e=0;e<r.length;e++){let n=zo(r[e]);for(let i in n)t[i]=n[i]}return t}function cy(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function q0(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var uy={clone:zo,merge:zn},hy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends wr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hy,this.fragmentShader=fy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zo(t.uniforms),this.uniformsGroups=cy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Uc=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=yr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qr=new U,Xm=new ot,qm=new ot,on=class extends Uc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lf*2*Math.atan(Math.tan(fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qr.x,qr.y).multiplyScalar(-t/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qr.x,qr.y).multiplyScalar(-t/qr.z)}getViewSize(t,e){return this.getViewBounds(t,Xm,qm),e.subVectors(qm,Xm)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yo=-90,Mo=1,Of=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(yo,Mo,t,e);i.layers=this.layers,this.add(i);let s=new on(yo,Mo,t,e);s.layers=this.layers,this.add(s);let o=new on(yo,Mo,t,e);o.layers=this.layers,this.add(o);let a=new on(yo,Mo,t,e);a.layers=this.layers,this.add(a);let l=new on(yo,Mo,t,e);l.layers=this.layers,this.add(l);let c=new on(yo,Mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===yr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ac)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,f,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Nc=class extends Qn{constructor(t,e,n,i,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Uo,super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ff=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Nc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Cs(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Zr});s.uniforms.tEquirect.value=e;let o=new se(i,s),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=bi),new Of(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Dh=new U,dy=new U,py=new ae,vr=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Dh.subVectors(n,e).cross(dy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Dh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||py.getNormalMatrix(t),i=this.coplanarPoint(Dh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new ei,lc=new U,Va=class{constructor(t=new vr,e=new vr,n=new vr,i=new vr,s=new vr,o=new vr){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yr){let n=this.planes,i=t.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],d=i[6],f=i[7],h=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],v=i[14],x=i[15];if(n[0].setComponents(l-s,f-c,m-h,x-p).normalize(),n[1].setComponents(l+s,f+c,m+h,x+p).normalize(),n[2].setComponents(l+o,f+u,m+g,x+y).normalize(),n[3].setComponents(l-o,f-u,m-g,x-y).normalize(),n[4].setComponents(l-a,f-d,m-_,x-v).normalize(),e===yr)n[5].setComponents(l+a,f+d,m+_,x+v).normalize();else if(e===Ac)n[5].setComponents(a,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(lc.x=i.normal.x>0?t.max.x:t.min.x,lc.y=i.normal.y>0?t.max.y:t.min.y,lc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Y0(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function my(r){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=r.SHORT;else if(c instanceof Uint32Array)h=r.UNSIGNED_INT;else if(c instanceof Int32Array)h=r.INT;else if(c instanceof Int8Array)h=r.BYTE;else if(c instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],_=d[h];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let _=d[h];r.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var Ye=class r extends Be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,f=e/l,h=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let y=p*f-o;for(let v=0;v<c;v++){let x=v*d-s;g.push(x,-y,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,x=y+c*(p+1),E=y+1+c*(p+1),w=y+1+c*p;h.push(v,x,w),h.push(x,E,w)}this.setIndex(h),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},gy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_y=`#ifdef USE_ALPHAHASH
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
#endif`,xy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,My=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,by=`#ifdef USE_AOMAP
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
#endif`,Sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wy=`#ifdef USE_BATCHING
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
#endif`,Ty=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ey=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ay=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ry=`#ifdef USE_IRIDESCENCE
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
#endif`,Py=`#ifdef USE_BUMPMAP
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
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Oy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,By=`#define PI 3.141592653589793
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
} // validated`,ky=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vy=`vec3 transformedNormal = objectNormal;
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
#endif`,Hy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$y=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,Ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,Qy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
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
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,p1=`struct PhysicalMaterial {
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
}`,m1=`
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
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
#endif`,_1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tM=`float getShadowMask() {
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
}`,eM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nM=`#ifdef USE_SKINNING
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
#endif`,iM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rM=`#ifdef USE_SKINNING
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
#endif`,sM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cM=`#ifdef USE_TRANSMISSION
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
#endif`,uM=`#ifdef USE_TRANSMISSION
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gM=`uniform sampler2D t2D;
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`#include <common>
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
}`,bM=`#if DEPTH_PACKING == 3200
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
}`,SM=`#define DISTANCE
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
}`,wM=`#define DISTANCE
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`uniform float scale;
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
}`,CM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,PM=`uniform vec3 diffuse;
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
}`,IM=`#define LAMBERT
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
}`,LM=`#define LAMBERT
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
}`,DM=`#define MATCAP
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
}`,UM=`#define MATCAP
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
}`,NM=`#define NORMAL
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
}`,OM=`#define NORMAL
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
}`,FM=`#define PHONG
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
}`,zM=`#define PHONG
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
}`,BM=`#define STANDARD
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
}`,kM=`#define STANDARD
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
}`,VM=`#define TOON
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
}`,HM=`#define TOON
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
}`,GM=`uniform float size;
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,qM=`uniform vec3 color;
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
}`,YM=`uniform float rotation;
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
}`,$M=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:gy,alphahash_pars_fragment:_y,alphamap_fragment:xy,alphamap_pars_fragment:vy,alphatest_fragment:yy,alphatest_pars_fragment:My,aomap_fragment:by,aomap_pars_fragment:Sy,batching_pars_vertex:wy,batching_vertex:Ty,begin_vertex:Ey,beginnormal_vertex:Ay,bsdfs:Cy,iridescence_fragment:Ry,bumpmap_pars_fragment:Py,clipping_planes_fragment:Iy,clipping_planes_pars_fragment:Ly,clipping_planes_pars_vertex:Dy,clipping_planes_vertex:Uy,color_fragment:Ny,color_pars_fragment:Oy,color_pars_vertex:Fy,color_vertex:zy,common:By,cube_uv_reflection_fragment:ky,defaultnormal_vertex:Vy,displacementmap_pars_vertex:Hy,displacementmap_vertex:Gy,emissivemap_fragment:Wy,emissivemap_pars_fragment:Xy,colorspace_fragment:qy,colorspace_pars_fragment:Yy,envmap_fragment:$y,envmap_common_pars_fragment:Zy,envmap_pars_fragment:Jy,envmap_pars_vertex:Ky,envmap_physical_pars_fragment:l1,envmap_vertex:jy,fog_vertex:Qy,fog_pars_vertex:t1,fog_fragment:e1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:r1,lights_lambert_fragment:s1,lights_lambert_pars_fragment:o1,lights_pars_begin:a1,lights_toon_fragment:c1,lights_toon_pars_fragment:u1,lights_phong_fragment:h1,lights_phong_pars_fragment:f1,lights_physical_fragment:d1,lights_physical_pars_fragment:p1,lights_fragment_begin:m1,lights_fragment_maps:g1,lights_fragment_end:_1,logdepthbuf_fragment:x1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:y1,logdepthbuf_vertex:M1,map_fragment:b1,map_pars_fragment:S1,map_particle_fragment:w1,map_particle_pars_fragment:T1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:A1,morphinstance_vertex:C1,morphcolor_vertex:R1,morphnormal_vertex:P1,morphtarget_pars_vertex:I1,morphtarget_vertex:L1,normal_fragment_begin:D1,normal_fragment_maps:U1,normal_pars_fragment:N1,normal_pars_vertex:O1,normal_vertex:F1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:k1,clearcoat_pars_fragment:V1,iridescence_pars_fragment:H1,opaque_fragment:G1,packing:W1,premultiplied_alpha_fragment:X1,project_vertex:q1,dithering_fragment:Y1,dithering_pars_fragment:$1,roughnessmap_fragment:Z1,roughnessmap_pars_fragment:J1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:j1,shadowmap_vertex:Q1,shadowmask_pars_fragment:tM,skinbase_vertex:eM,skinning_pars_vertex:nM,skinning_vertex:iM,skinnormal_vertex:rM,specularmap_fragment:sM,specularmap_pars_fragment:oM,tonemapping_fragment:aM,tonemapping_pars_fragment:lM,transmission_fragment:cM,transmission_pars_fragment:uM,uv_pars_fragment:hM,uv_pars_vertex:fM,uv_vertex:dM,worldpos_vertex:pM,background_vert:mM,background_frag:gM,backgroundCube_vert:_M,backgroundCube_frag:xM,cube_vert:vM,cube_frag:yM,depth_vert:MM,depth_frag:bM,distanceRGBA_vert:SM,distanceRGBA_frag:wM,equirect_vert:TM,equirect_frag:EM,linedashed_vert:AM,linedashed_frag:CM,meshbasic_vert:RM,meshbasic_frag:PM,meshlambert_vert:IM,meshlambert_frag:LM,meshmatcap_vert:DM,meshmatcap_frag:UM,meshnormal_vert:NM,meshnormal_frag:OM,meshphong_vert:FM,meshphong_frag:zM,meshphysical_vert:BM,meshphysical_frag:kM,meshtoon_vert:VM,meshtoon_frag:HM,points_vert:GM,points_frag:WM,shadow_vert:XM,shadow_frag:qM,sprite_vert:YM,sprite_frag:$M},Dt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ji={basic:{uniforms:zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:zn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:zn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:zn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:zn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:zn([Dt.points,Dt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:zn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:zn([Dt.common,Dt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:zn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:zn([Dt.sprite,Dt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:zn([Dt.common,Dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:zn([Dt.lights,Dt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ji.physical={uniforms:zn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var cc={r:0,b:0,g:0},Ms=new Qi,ZM=new Pe;function JM(r,t,e,n,i,s,o){let a=new Bt(0),l=s===!0?0:1,c,u,d=null,f=0,h=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1,x=g(y);x===null?p(a,l):x&&x.isColor&&(p(x,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,v){let x=g(v);x&&(x.isCubeTexture||x.mapping===Jc)?(u===void 0&&(u=new se(new Cs(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:zo(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ms.copy(v.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ZM.makeRotationFromEuler(Ms)),u.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ue,(d!==x||f!==x.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,d=x,f=x.version,h=r.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new se(new Ye(2,2),new fn({name:"BackgroundMaterial",uniforms:zo(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:jr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,h=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(cc,q0(r)),n.buffers.color.setClear(cc.r,cc.g,cc.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:m}}function KM(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(M,L,N,z,H){let Z=!1,X=d(z,N,L);s!==X&&(s=X,c(s.object)),Z=h(M,z,N,H),Z&&g(M,z,N,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(M,L,N,z),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function u(M){return r.deleteVertexArray(M)}function d(M,L,N){let z=N.wireframe===!0,H=n[M.id];H===void 0&&(H={},n[M.id]=H);let Z=H[L.id];Z===void 0&&(Z={},H[L.id]=Z);let X=Z[z];return X===void 0&&(X=f(l()),Z[z]=X),X}function f(M){let L=[],N=[],z=[];for(let H=0;H<e;H++)L[H]=0,N[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function h(M,L,N,z){let H=s.attributes,Z=L.attributes,X=0,tt=N.getAttributes();for(let J in tt)if(tt[J].location>=0){let D=H[J],pt=Z[J];if(pt===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),D===void 0||D.attribute!==pt||pt&&D.data!==pt.data)return!0;X++}return s.attributesNum!==X||s.index!==z}function g(M,L,N,z){let H={},Z=L.attributes,X=0,tt=N.getAttributes();for(let J in tt)if(tt[J].location>=0){let D=Z[J];D===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(D=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(D=M.instanceColor));let pt={};pt.attribute=D,D&&D.data&&(pt.data=D.data),H[J]=pt,X++}s.attributes=H,s.attributesNum=X,s.index=z}function _(){let M=s.newAttributes;for(let L=0,N=M.length;L<N;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){let N=s.newAttributes,z=s.enabledAttributes,H=s.attributeDivisors;N[M]=1,z[M]===0&&(r.enableVertexAttribArray(M),z[M]=1),H[M]!==L&&(r.vertexAttribDivisor(M,L),H[M]=L)}function y(){let M=s.newAttributes,L=s.enabledAttributes;for(let N=0,z=L.length;N<z;N++)L[N]!==M[N]&&(r.disableVertexAttribArray(N),L[N]=0)}function v(M,L,N,z,H,Z,X){X===!0?r.vertexAttribIPointer(M,L,N,H,Z):r.vertexAttribPointer(M,L,N,z,H,Z)}function x(M,L,N,z){_();let H=z.attributes,Z=N.getAttributes(),X=L.defaultAttributeValues;for(let tt in Z){let J=Z[tt];if(J.location>=0){let at=H[tt];if(at===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){let D=at.normalized,pt=at.itemSize,Ft=t.get(at);if(Ft===void 0)continue;let te=Ft.buffer,nt=Ft.type,st=Ft.bytesPerElement,Et=nt===r.INT||nt===r.UNSIGNED_INT||at.gpuType===Sd;if(at.isInterleavedBufferAttribute){let lt=at.data,Tt=lt.stride,Nt=at.offset;if(lt.isInstancedInterleavedBuffer){for(let K=0;K<J.locationSize;K++)p(J.location+K,lt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let K=0;K<J.locationSize;K++)m(J.location+K);r.bindBuffer(r.ARRAY_BUFFER,te);for(let K=0;K<J.locationSize;K++)v(J.location+K,pt/J.locationSize,nt,D,Tt*st,(Nt+pt/J.locationSize*K)*st,Et)}else{if(at.isInstancedBufferAttribute){for(let lt=0;lt<J.locationSize;lt++)p(J.location+lt,at.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let lt=0;lt<J.locationSize;lt++)m(J.location+lt);r.bindBuffer(r.ARRAY_BUFFER,te);for(let lt=0;lt<J.locationSize;lt++)v(J.location+lt,pt/J.locationSize,nt,D,pt*st,pt/J.locationSize*lt*st,Et)}}else if(X!==void 0){let D=X[tt];if(D!==void 0)switch(D.length){case 2:r.vertexAttrib2fv(J.location,D);break;case 3:r.vertexAttrib3fv(J.location,D);break;case 4:r.vertexAttrib4fv(J.location,D);break;default:r.vertexAttrib1fv(J.location,D)}}}}y()}function E(){C();for(let M in n){let L=n[M];for(let N in L){let z=L[N];for(let H in z)u(z[H].object),delete z[H];delete L[N]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let N in L){let z=L[N];for(let H in z)u(z[H].object),delete z[H];delete L[N]}delete n[M.id]}function S(M){for(let L in n){let N=n[L];if(N[M.id]===void 0)continue;let z=N[M.id];for(let H in z)u(z[H].object),delete z[H];delete N[M.id]}}function C(){b(),o=!0,s!==i&&(s=i,c(s.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function jM(r,t,e){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,d){d!==0&&(r.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];e.update(h,n,1)}function l(c,u,d,f){if(d===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function QM(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==hi&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let C=S===Ar&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Sr&&n.convert(S)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Si&&!C)}function l(S){if(S==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function tb(r){let t=this,e=null,n=0,i=!1,s=!1,o=new vr,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!i||g===null||g.length===0||s&&!m)s?u(null):c();else{let y=s?0:n,v=y*4,x=p.clippingState||null;l.value=x,x=u(g,f,v,h);for(let E=0;E!==v;++E)x[E]=e[E];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,h,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=h+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=h;v!==_;++v,x+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function eb(r){let t=new WeakMap;function e(o,a){return a===tf?o.mapping=Uo:a===ef&&(o.mapping=No),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===tf||a===ef)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ff(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Bo=class extends Uc{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Co=4,Ym=[.125,.215,.35,.446,.526,.582],Ts=20,Uh=new Bo,$m=new Bt,Nh=null,Oh=0,Fh=0,zh=!1,Ss=(1+Math.sqrt(5))/2,bo=1/Ss,Zm=[new U(-Ss,bo,0),new U(Ss,bo,0),new U(-bo,0,Ss),new U(bo,0,Ss),new U(0,Ss,-bo),new U(0,Ss,bo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ko=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Nh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nh,Oh,Fh),this._renderer.xr.enabled=zh,t.scissorTest=!1,uc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Uo||t.mapping===No?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bi,minFilter:bi,generateMipmaps:!1,type:Ar,format:hi,colorSpace:Yo,depthBuffer:!1},i=Jm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jm(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nb(s)),this._blurMaterial=ib(s,t,e)}return i}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Uh)}_sceneToCubeUV(t,e,n,i){let a=new on(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor($m),u.toneMapping=Jr,u.autoClear=!1;let h=new pi({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new se(new Cs,h),_=!1,m=t.background;m?m.isColor&&(h.color.copy(m),t.background=null,_=!0):(h.color.copy($m),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;uc(i,y*v,p>2?v:0,v,v),u.setRenderTarget(i),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Uo||t.mapping===No;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;uc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Uh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Zm[(i-s-1)%Zm.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new se(this._lodPlanes[i],c),f=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Ts-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Ts;m>Ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ts}`);let p=[],y=0;for(let S=0;S<Ts;++S){let C=S/_,b=Math.exp(-C*C/2);p.push(b),S===0?y+=b:S<m&&(y+=2*b)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let x=this._sizeLods[i],E=3*x*(i>v-Co?i-v+Co:0),w=4*(this._cubeSize-x);uc(e,E,w,3*x,2*x),l.setRenderTarget(e),l.render(d,Uh)}};function nb(r){let t=[],e=[],n=[],i=r,s=r-Co+1+Ym.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-Co?l=Ym[o-r+Co-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*h),v=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let w=0;w<h;w++){let S=w%3*2/3-1,C=w>2?0:-1,b=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];y.set(b,_*g*w),v.set(f,m*g*w);let M=[w,w,w,w,w,w];x.set(M,p*g*w)}let E=new Be;E.setAttribute("position",new Ie(y,_)),E.setAttribute("uv",new Ie(v,m)),E.setAttribute("faceIndex",new Ie(x,p)),t.push(E),i>Co&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jm(r,t,e){let n=new ti(r,t,e);return n.texture.mapping=Jc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uc(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function ib(r,t,e){let n=new Float32Array(Ts),i=new U(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Id(),fragmentShader:`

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
		`,blending:Zr,depthTest:!1,depthWrite:!1})}function Km(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:Zr,depthTest:!1,depthWrite:!1})}function jm(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zr,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function rb(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===tf||l===ef,u=l===Uo||l===No;if(c||u){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ko(r)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&i(h)?(e===null&&(e=new ko(r)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function sb(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Da("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ob(r,t,e,n){let i={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete i[f.id];let h=s.get(f);h&&(t.remove(h),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)t.update(f[g],r.ARRAY_BUFFER);let h=d.morphAttributes;for(let g in h){let _=h[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],r.ARRAY_BUFFER)}}function c(d){let f=[],h=d.index,g=d.attributes.position,_=0;if(h!==null){let y=h.array;_=h.version;for(let v=0,x=y.length;v<x;v+=3){let E=y[v+0],w=y[v+1],S=y[v+2];f.push(E,w,w,S,S,E)}}else if(g!==void 0){let y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){let E=v+0,w=v+1,S=v+2;f.push(E,w,w,S,S,E)}}else return;let m=new(W0(f)?Dc:Lc)(f,1);m.version=_;let p=s.get(d);p&&t.remove(p),s.set(d,m)}function u(d){let f=s.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function ab(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){r.drawElements(n,h,s,f*o),e.update(h,n,1)}function c(f,h,g){g!==0&&(r.drawElementsInstanced(n,h,s,f*o,g),e.update(h,n,g))}function u(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,n,1)}function d(f,h,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,h[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,f,0,_,0,g);let p=0;for(let y=0;y<g;y++)p+=h[y]*_[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function lb(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function cb(r,t,e){let n=new WeakMap,i=new tn;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let b=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;h===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*E*4*d),S=new Pc(w,x,E,d);S.type=Si,S.needsUpdate=!0;let C=v*4;for(let M=0;M<d;M++){let L=m[M],N=p[M],z=y[M],H=x*E*4*M;for(let Z=0;Z<L.count;Z++){let X=Z*C;h===!0&&(i.fromBufferAttribute(L,Z),w[H+X+0]=i.x,w[H+X+1]=i.y,w[H+X+2]=i.z,w[H+X+3]=0),g===!0&&(i.fromBufferAttribute(N,Z),w[H+X+4]=i.x,w[H+X+5]=i.y,w[H+X+6]=i.z,w[H+X+7]=0),_===!0&&(i.fromBufferAttribute(z,Z),w[H+X+8]=i.x,w[H+X+9]=i.y,w[H+X+10]=i.z,w[H+X+11]=z.itemSize===4?i.w:1)}}f={count:d,texture:S,size:new ot(x,E)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let g=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function ub(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Vo=class extends Qn{constructor(t,e,n,i,s,o,a,l,c,u=Io){if(u!==Io&&u!==Fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Io&&(n=As),n===void 0&&u===Fo&&(n=Oo),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fi,this.minFilter=l!==void 0?l:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},$0=new Qn,Qm=new Vo(1,1),Z0=new Pc,J0=new Nf,K0=new Nc,t0=[],e0=[],n0=new Float32Array(16),i0=new Float32Array(9),r0=new Float32Array(4);function $o(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=t0[i];if(s===void 0&&(s=new Float32Array(i),t0[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function dn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function pn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Qc(r,t){let e=e0[t];e===void 0&&(e=new Int32Array(t),e0[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function hb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function fb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2fv(this.addr,t),pn(e,t)}}function db(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;r.uniform3fv(this.addr,t),pn(e,t)}}function pb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4fv(this.addr,t),pn(e,t)}}function mb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;r0.set(n),r.uniformMatrix2fv(this.addr,!1,r0),pn(e,n)}}function gb(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;i0.set(n),r.uniformMatrix3fv(this.addr,!1,i0),pn(e,n)}}function _b(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;n0.set(n),r.uniformMatrix4fv(this.addr,!1,n0),pn(e,n)}}function xb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function vb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2iv(this.addr,t),pn(e,t)}}function yb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;r.uniform3iv(this.addr,t),pn(e,t)}}function Mb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4iv(this.addr,t),pn(e,t)}}function bb(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Sb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2uiv(this.addr,t),pn(e,t)}}function wb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;r.uniform3uiv(this.addr,t),pn(e,t)}}function Tb(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4uiv(this.addr,t),pn(e,t)}}function Eb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Qm.compareFunction=G0,s=Qm):s=$0,e.setTexture2D(t||s,i)}function Ab(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||J0,i)}function Cb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||K0,i)}function Rb(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Z0,i)}function Pb(r){switch(r){case 5126:return hb;case 35664:return fb;case 35665:return db;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return _b;case 5124:case 35670:return xb;case 35667:case 35671:return vb;case 35668:case 35672:return yb;case 35669:case 35673:return Mb;case 5125:return bb;case 36294:return Sb;case 36295:return wb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Rb}}function Ib(r,t){r.uniform1fv(this.addr,t)}function Lb(r,t){let e=$o(t,this.size,2);r.uniform2fv(this.addr,e)}function Db(r,t){let e=$o(t,this.size,3);r.uniform3fv(this.addr,e)}function Ub(r,t){let e=$o(t,this.size,4);r.uniform4fv(this.addr,e)}function Nb(r,t){let e=$o(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Ob(r,t){let e=$o(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Fb(r,t){let e=$o(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function zb(r,t){r.uniform1iv(this.addr,t)}function Bb(r,t){r.uniform2iv(this.addr,t)}function kb(r,t){r.uniform3iv(this.addr,t)}function Vb(r,t){r.uniform4iv(this.addr,t)}function Hb(r,t){r.uniform1uiv(this.addr,t)}function Gb(r,t){r.uniform2uiv(this.addr,t)}function Wb(r,t){r.uniform3uiv(this.addr,t)}function Xb(r,t){r.uniform4uiv(this.addr,t)}function qb(r,t,e){let n=this.cache,i=t.length,s=Qc(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||$0,s[o])}function Yb(r,t,e){let n=this.cache,i=t.length,s=Qc(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||J0,s[o])}function $b(r,t,e){let n=this.cache,i=t.length,s=Qc(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||K0,s[o])}function Zb(r,t,e){let n=this.cache,i=t.length,s=Qc(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Z0,s[o])}function Jb(r){switch(r){case 5126:return Ib;case 35664:return Lb;case 35665:return Db;case 35666:return Ub;case 35674:return Nb;case 35675:return Ob;case 35676:return Fb;case 5124:case 35670:return zb;case 35667:case 35671:return Bb;case 35668:case 35672:return kb;case 35669:case 35673:return Vb;case 5125:return Hb;case 36294:return Gb;case 36295:return Wb;case 36296:return Xb;case 35678:case 36198:case 36298:case 36306:case 35682:return qb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Zb}}var zf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pb(e.type)}},Bf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jb(e.type)}},kf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function s0(r,t){r.seq.push(t),r.map[t.id]=t}function Kb(r,t,e){let n=r.name,i=n.length;for(Bh.lastIndex=0;;){let s=Bh.exec(n),o=Bh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){s0(e,c===void 0?new zf(a,r,t):new Bf(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new kf(a),s0(e,d)),e=d}}}var Do=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);Kb(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function o0(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var jb=37297,Qb=0;function tS(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var a0=new ae;function eS(r){Me._getMatrix(a0,Me.workingColorSpace,r);let t=`mat3( ${a0.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(r)){case Kc:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function l0(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+tS(r.getShaderSource(t),o)}else return i}function nS(r,t){let e=eS(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function iS(r,t){let e;switch(t){case Pv:e="Linear";break;case Iv:e="Reinhard";break;case Lv:e="Cineon";break;case Dv:e="ACESFilmic";break;case Nv:e="AgX";break;case bd:e="Neutral";break;case Uv:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new U;function rS(){Me.getLuminanceCoefficients(hc);let r=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function oS(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function aS(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ua(r){return r!==""}function c0(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function u0(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(r){return r.replace(lS,uS)}var cS=new Map;function uS(r,t){let e=ce[t];if(e===void 0){let n=cS.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vf(e)}var hS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h0(r){return r.replace(hS,fS)}function fS(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function f0(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function dS(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===R0?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===xr&&(t="SHADOWMAP_TYPE_VSM"),t}function pS(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Uo:case No:t="ENVMAP_TYPE_CUBE";break;case Jc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mS(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===No&&(t="ENVMAP_MODE_REFRACTION"),t}function gS(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case P0:t="ENVMAP_BLENDING_MULTIPLY";break;case Cv:t="ENVMAP_BLENDING_MIX";break;case Rv:t="ENVMAP_BLENDING_ADD";break}return t}function _S(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xS(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=dS(e),c=pS(e),u=mS(e),d=gS(e),f=_S(e),h=sS(e),g=oS(s),_=i.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ua).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ua).join(`
`),p.length>0&&(p+=`
`)):(m=[f0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),p=[f0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jr?"#define TONE_MAPPING":"",e.toneMapping!==Jr?ce.tonemapping_pars_fragment:"",e.toneMapping!==Jr?iS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,nS("linearToOutputTexel",e.outputColorSpace),rS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),o=Vf(o),o=c0(o,e),o=u0(o,e),a=Vf(a),a=c0(a,e),a=u0(a,e),o=h0(o),a=h0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Em?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Em?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,x=y+p+a,E=o0(i,i.VERTEX_SHADER,v),w=o0(i,i.FRAGMENT_SHADER,x);i.attachShader(_,E),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(L){if(r.debug.checkShaderErrors){let N=i.getProgramInfoLog(_).trim(),z=i.getShaderInfoLog(E).trim(),H=i.getShaderInfoLog(w).trim(),Z=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,E,w);else{let tt=l0(i,E,"vertex"),J=l0(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+tt+`
`+J)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||H==="")&&(X=!1);X&&(L.diagnostics={runnable:Z,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(E),i.deleteShader(w),C=new Do(i,_),b=aS(i,_)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,jb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qb++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var vS=0,Hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gf(t),e.set(t,n)),n}},Gf=class{constructor(t){this.id=vS++,this.code=t,this.usedTimes=0}};function yS(r,t,e,n,i,s,o){let a=new ka,l=new Hf,c=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,h=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,L,N,z){let H=N.fog,Z=z.geometry,X=b.isMeshStandardMaterial?N.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),J=tt&&tt.mapping===Jc?tt.image.height:null,at=g[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let D=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pt=D!==void 0?D.length:0,Ft=0;Z.morphAttributes.position!==void 0&&(Ft=1),Z.morphAttributes.normal!==void 0&&(Ft=2),Z.morphAttributes.color!==void 0&&(Ft=3);let te,nt,st,Et;if(at){let gt=Ji[at];te=gt.vertexShader,nt=gt.fragmentShader}else te=b.vertexShader,nt=b.fragmentShader,l.update(b),st=l.getVertexShaderID(b),Et=l.getFragmentShaderID(b);let lt=r.getRenderTarget(),Tt=r.state.buffers.depth.getReversed(),Nt=z.isInstancedMesh===!0,K=z.isBatchedMesh===!0,ut=!!b.map,B=!!b.matcap,k=!!tt,P=!!b.aoMap,mt=!!b.lightMap,rt=!!b.bumpMap,F=!!b.normalMap,ft=!!b.displacementMap,Ut=!!b.emissiveMap,xt=!!b.metalnessMap,R=!!b.roughnessMap,T=b.anisotropy>0,q=b.clearcoat>0,Y=b.dispersion>0,$=b.iridescence>0,et=b.sheen>0,wt=b.transmission>0,vt=T&&!!b.anisotropyMap,At=q&&!!b.clearcoatMap,qt=q&&!!b.clearcoatNormalMap,ht=q&&!!b.clearcoatRoughnessMap,yt=$&&!!b.iridescenceMap,Wt=$&&!!b.iridescenceThicknessMap,zt=et&&!!b.sheenColorMap,Lt=et&&!!b.sheenRoughnessMap,ne=!!b.specularMap,Qt=!!b.specularColorMap,pe=!!b.specularIntensityMap,O=wt&&!!b.transmissionMap,Rt=wt&&!!b.thicknessMap,I=!!b.gradientMap,W=!!b.alphaMap,it=b.alphaTest>0,ct=!!b.alphaHash,Pt=!!b.extensions,Yt=Jr;b.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Yt=r.toneMapping);let jt={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:nt,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:Et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:K,batchingColor:K&&z._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&z.instanceColor!==null,instancingMorph:Nt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?r.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Yo,alphaToCoverage:!!b.alphaToCoverage,map:ut,matcap:B,envMap:k,envMapMode:k&&tt.mapping,envMapCubeUVHeight:J,aoMap:P,lightMap:mt,bumpMap:rt,normalMap:F,displacementMap:f&&ft,emissiveMap:Ut,normalMapObjectSpace:F&&b.normalMapType===zv,normalMapTangentSpace:F&&b.normalMapType===V0,metalnessMap:xt,roughnessMap:R,anisotropy:T,anisotropyMap:vt,clearcoat:q,clearcoatMap:At,clearcoatNormalMap:qt,clearcoatRoughnessMap:ht,dispersion:Y,iridescence:$,iridescenceMap:yt,iridescenceThicknessMap:Wt,sheen:et,sheenColorMap:zt,sheenRoughnessMap:Lt,specularMap:ne,specularColorMap:Qt,specularIntensityMap:pe,transmission:wt,transmissionMap:O,thicknessMap:Rt,gradientMap:I,opaque:b.transparent===!1&&b.blending===Po&&b.alphaToCoverage===!1,alphaMap:W,alphaTest:it,alphaHash:ct,combine:b.combine,mapUv:ut&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:mt&&_(b.lightMap.channel),bumpMapUv:rt&&_(b.bumpMap.channel),normalMapUv:F&&_(b.normalMap.channel),displacementMapUv:ft&&_(b.displacementMap.channel),emissiveMapUv:Ut&&_(b.emissiveMap.channel),metalnessMapUv:xt&&_(b.metalnessMap.channel),roughnessMapUv:R&&_(b.roughnessMap.channel),anisotropyMapUv:vt&&_(b.anisotropyMap.channel),clearcoatMapUv:At&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(b.sheenRoughnessMap.channel),specularMapUv:ne&&_(b.specularMap.channel),specularColorMapUv:Qt&&_(b.specularColorMap.channel),specularIntensityMapUv:pe&&_(b.specularIntensityMap.channel),transmissionMapUv:O&&_(b.transmissionMap.channel),thicknessMapUv:Rt&&_(b.thicknessMap.channel),alphaMapUv:W&&_(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(F||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(ut||W),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Tt,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Yt,decodeVideoTexture:ut&&b.map.isVideoTexture===!0&&Me.getTransfer(b.map.colorSpace)===Ue,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&Me.getTransfer(b.emissiveMap.colorSpace)===Ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bn,flipSided:b.side===Rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)M.push(L),M.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(r.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],L;if(M){let N=Ji[M];L=uy.clone(N.uniforms)}else L=b.uniforms;return L}function E(b,M){let L;for(let N=0,z=u.length;N<z;N++){let H=u[N];if(H.cacheKey===M){L=H,++L.usedTimes;break}}return L===void 0&&(L=new xS(r,M,b,s),u.push(L)),L}function w(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function S(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:S,programs:u,dispose:C}}function MS(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function bS(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function d0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function p0(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(d,f,h,g,_,m){let p=r[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},r[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,f,h,g,_,m){let p=o(d,f,h,g,_,m);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):e.push(p)}function l(d,f,h,g,_,m){let p=o(d,f,h,g,_,m);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||bS),n.length>1&&n.sort(f||d0),i.length>1&&i.sort(f||d0)}function u(){for(let d=t,f=r.length;d<f;d++){let h=r[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function SS(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new p0,r.set(n,[o])):i>=s.length?(o=new p0,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function wS(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function TS(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var ES=0;function AS(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function CS(r){let t=new wS,e=TS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,s=new Pe,o=new Pe;function a(c){let u=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,g=0,_=0,m=0,p=0,y=0,v=0,x=0,E=0,w=0,S=0;c.sort(AS);for(let b=0,M=c.length;b<M;b++){let L=c[b],N=L.color,z=L.intensity,H=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=N.r*z,d+=N.g*z,f+=N.b*z;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],z);S++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let tt=L.shadow,J=e.get(L);J.shadowIntensity=tt.intensity,J.shadowBias=tt.bias,J.shadowNormalBias=tt.normalBias,J.shadowRadius=tt.radius,J.shadowMapSize=tt.mapSize,n.directionalShadow[h]=J,n.directionalShadowMap[h]=Z,n.directionalShadowMatrix[h]=L.shadow.matrix,y++}n.directional[h]=X,h++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(N).multiplyScalar(z),X.distance=H,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[_]=X;let tt=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,tt.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[_]=tt.matrix,L.castShadow){let J=e.get(L);J.shadowIntensity=tt.intensity,J.shadowBias=tt.bias,J.shadowNormalBias=tt.normalBias,J.shadowRadius=tt.radius,J.shadowMapSize=tt.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=Z,x++}_++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(N).multiplyScalar(z),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let tt=L.shadow,J=e.get(L);J.shadowIntensity=tt.intensity,J.shadowBias=tt.bias,J.shadowNormalBias=tt.normalBias,J.shadowRadius=tt.radius,J.shadowMapSize=tt.mapSize,J.shadowCameraNear=tt.camera.near,J.shadowCameraFar=tt.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=X,g++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(z),X.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==h||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==S)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,C.directionalLength=h,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=S,n.version=ES++)}function l(c,u){let d=0,f=0,h=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),d++}else if(v.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function m0(r){let t=new CS(r),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function RS(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new m0(r),t.set(i,[a])):s>=o.length?(a=new m0(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ha=class extends wr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wf=class extends wr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},PS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IS=`uniform sampler2D shadow_pass;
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
}`;function LS(r,t,e){let n=new Va,i=new ot,s=new ot,o=new tn,a=new Ha({depthPacking:Pd}),l=new Wf,c={},u=e.maxTextureSize,d={[jr]:Rn,[Rn]:jr,[Bn]:Bn},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:PS,fragmentShader:IS}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=R0;let p=this.type;this.render=function(w,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=r.getRenderTarget(),M=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Zr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let z=p!==xr&&this.type===xr,H=p===xr&&this.type!==xr;for(let Z=0,X=w.length;Z<X;Z++){let tt=w[Z],J=tt.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;i.copy(J.mapSize);let at=J.getFrameExtents();if(i.multiply(at),s.copy(J.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/at.x),i.x=s.x*at.x,J.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/at.y),i.y=s.y*at.y,J.mapSize.y=s.y)),J.map===null||z===!0||H===!0){let pt=this.type!==xr?{minFilter:fi,magFilter:fi}:{};J.map!==null&&J.map.dispose(),J.map=new ti(i.x,i.y,pt),J.map.texture.name=tt.name+".shadowMap",J.camera.updateProjectionMatrix()}r.setRenderTarget(J.map),r.clear();let D=J.getViewportCount();for(let pt=0;pt<D;pt++){let Ft=J.getViewport(pt);o.set(s.x*Ft.x,s.y*Ft.y,s.x*Ft.z,s.y*Ft.w),N.viewport(o),J.updateMatrices(tt,pt),n=J.getFrustum(),x(S,C,J.camera,tt,this.type)}J.isPointLightShadow!==!0&&this.type===xr&&y(J,C),J.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(b,M,L)};function y(w,S){let C=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ti(i.x,i.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(S,null,C,f,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(S,null,C,h,_,null)}function v(w,S,C,b){let M=null,L=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=M.uuid,z=S.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let Z=H[z];Z===void 0&&(Z=M.clone(),H[z]=Z,S.addEventListener("dispose",E)),M=Z}if(M.visible=S.visible,M.wireframe=S.wireframe,b===xr?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=r.properties.get(M);N.light=C}return M}function x(w,S,C,b,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===xr)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let z=t.update(w),H=w.material;if(Array.isArray(H)){let Z=z.groups;for(let X=0,tt=Z.length;X<tt;X++){let J=Z[X],at=H[J.materialIndex];if(at&&at.visible){let D=v(w,at,b,M);w.onBeforeShadow(r,w,S,C,z,D,J),r.renderBufferDirect(C,null,z,D,w,J),w.onAfterShadow(r,w,S,C,z,D,J)}}}else if(H.visible){let Z=v(w,H,b,M);w.onBeforeShadow(r,w,S,C,z,Z,null),r.renderBufferDirect(C,null,z,Z,w,null),w.onAfterShadow(r,w,S,C,z,Z,null)}}let N=w.children;for(let z=0,H=N.length;z<H;z++)x(N[z],S,C,b,M)}function E(w){w.target.removeEventListener("dispose",E);for(let C in c){let b=c[C],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var DS={[Yh]:$h,[Zh]:jh,[Jh]:Qh,[Qr]:Kh,[$h]:Yh,[jh]:Zh,[Qh]:Jh,[Kh]:Qr};function US(r,t){function e(){let O=!1,Rt=new tn,I=null,W=new tn(0,0,0,0);return{setMask:function(it){I!==it&&!O&&(r.colorMask(it,it,it,it),I=it)},setLocked:function(it){O=it},setClear:function(it,ct,Pt,Yt,jt){jt===!0&&(it*=Yt,ct*=Yt,Pt*=Yt),Rt.set(it,ct,Pt,Yt),W.equals(Rt)===!1&&(r.clearColor(it,ct,Pt,Yt),W.copy(Rt))},reset:function(){O=!1,I=null,W.set(-1,0,0,0)}}}function n(){let O=!1,Rt=!1,I=null,W=null,it=null;return{setReversed:function(ct){if(Rt!==ct){let Pt=t.get("EXT_clip_control");Rt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);let Yt=it;it=null,this.setClear(Yt)}Rt=ct},getReversed:function(){return Rt},setTest:function(ct){ct?lt(r.DEPTH_TEST):Tt(r.DEPTH_TEST)},setMask:function(ct){I!==ct&&!O&&(r.depthMask(ct),I=ct)},setFunc:function(ct){if(Rt&&(ct=DS[ct]),W!==ct){switch(ct){case Yh:r.depthFunc(r.NEVER);break;case $h:r.depthFunc(r.ALWAYS);break;case Zh:r.depthFunc(r.LESS);break;case Qr:r.depthFunc(r.LEQUAL);break;case Jh:r.depthFunc(r.EQUAL);break;case Kh:r.depthFunc(r.GEQUAL);break;case jh:r.depthFunc(r.GREATER);break;case Qh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}W=ct}},setLocked:function(ct){O=ct},setClear:function(ct){it!==ct&&(Rt&&(ct=1-ct),r.clearDepth(ct),it=ct)},reset:function(){O=!1,I=null,W=null,it=null,Rt=!1}}}function i(){let O=!1,Rt=null,I=null,W=null,it=null,ct=null,Pt=null,Yt=null,jt=null;return{setTest:function(gt){O||(gt?lt(r.STENCIL_TEST):Tt(r.STENCIL_TEST))},setMask:function(gt){Rt!==gt&&!O&&(r.stencilMask(gt),Rt=gt)},setFunc:function(gt,Mt,Ht){(I!==gt||W!==Mt||it!==Ht)&&(r.stencilFunc(gt,Mt,Ht),I=gt,W=Mt,it=Ht)},setOp:function(gt,Mt,Ht){(ct!==gt||Pt!==Mt||Yt!==Ht)&&(r.stencilOp(gt,Mt,Ht),ct=gt,Pt=Mt,Yt=Ht)},setLocked:function(gt){O=gt},setClear:function(gt){jt!==gt&&(r.clearStencil(gt),jt=gt)},reset:function(){O=!1,Rt=null,I=null,W=null,it=null,ct=null,Pt=null,Yt=null,jt=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,E=null,w=null,S=new Bt(0,0,0),C=0,b=!1,M=null,L=null,N=null,z=null,H=null,Z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,tt=0,J=r.getParameter(r.VERSION);J.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=tt>=1):J.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=tt>=2);let at=null,D={},pt=r.getParameter(r.SCISSOR_BOX),Ft=r.getParameter(r.VIEWPORT),te=new tn().fromArray(pt),nt=new tn().fromArray(Ft);function st(O,Rt,I,W){let it=new Uint8Array(4),ct=r.createTexture();r.bindTexture(O,ct),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pt=0;Pt<I;Pt++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(Rt,0,r.RGBA,1,1,W,0,r.RGBA,r.UNSIGNED_BYTE,it):r.texImage2D(Rt+Pt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,it);return ct}let Et={};Et[r.TEXTURE_2D]=st(r.TEXTURE_2D,r.TEXTURE_2D,1),Et[r.TEXTURE_CUBE_MAP]=st(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[r.TEXTURE_2D_ARRAY]=st(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Et[r.TEXTURE_3D]=st(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(r.DEPTH_TEST),o.setFunc(Qr),rt(!1),F(vm),lt(r.CULL_FACE),P(Zr);function lt(O){u[O]!==!0&&(r.enable(O),u[O]=!0)}function Tt(O){u[O]!==!1&&(r.disable(O),u[O]=!1)}function Nt(O,Rt){return d[O]!==Rt?(r.bindFramebuffer(O,Rt),d[O]=Rt,O===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=Rt),O===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=Rt),!0):!1}function K(O,Rt){let I=h,W=!1;if(O){I=f.get(Rt),I===void 0&&(I=[],f.set(Rt,I));let it=O.textures;if(I.length!==it.length||I[0]!==r.COLOR_ATTACHMENT0){for(let ct=0,Pt=it.length;ct<Pt;ct++)I[ct]=r.COLOR_ATTACHMENT0+ct;I.length=it.length,W=!0}}else I[0]!==r.BACK&&(I[0]=r.BACK,W=!0);W&&r.drawBuffers(I)}function ut(O){return g!==O?(r.useProgram(O),g=O,!0):!1}let B={[ws]:r.FUNC_ADD,[dv]:r.FUNC_SUBTRACT,[pv]:r.FUNC_REVERSE_SUBTRACT};B[mv]=r.MIN,B[gv]=r.MAX;let k={[yd]:r.ZERO,[Md]:r.ONE,[_v]:r.SRC_COLOR,[Xh]:r.SRC_ALPHA,[Sv]:r.SRC_ALPHA_SATURATE,[Mv]:r.DST_COLOR,[vv]:r.DST_ALPHA,[xv]:r.ONE_MINUS_SRC_COLOR,[qh]:r.ONE_MINUS_SRC_ALPHA,[bv]:r.ONE_MINUS_DST_COLOR,[yv]:r.ONE_MINUS_DST_ALPHA,[wv]:r.CONSTANT_COLOR,[Tv]:r.ONE_MINUS_CONSTANT_COLOR,[Ev]:r.CONSTANT_ALPHA,[Av]:r.ONE_MINUS_CONSTANT_ALPHA};function P(O,Rt,I,W,it,ct,Pt,Yt,jt,gt){if(O===Zr){_===!0&&(Tt(r.BLEND),_=!1);return}if(_===!1&&(lt(r.BLEND),_=!0),O!==vd){if(O!==m||gt!==b){if((p!==ws||x!==ws)&&(r.blendEquation(r.FUNC_ADD),p=ws,x=ws),gt)switch(O){case Po:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ym:r.blendFunc(r.ONE,r.ONE);break;case Mm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bm:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Po:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ym:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Mm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bm:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,v=null,E=null,w=null,S.set(0,0,0),C=0,m=O,b=gt}return}it=it||Rt,ct=ct||I,Pt=Pt||W,(Rt!==p||it!==x)&&(r.blendEquationSeparate(B[Rt],B[it]),p=Rt,x=it),(I!==y||W!==v||ct!==E||Pt!==w)&&(r.blendFuncSeparate(k[I],k[W],k[ct],k[Pt]),y=I,v=W,E=ct,w=Pt),(Yt.equals(S)===!1||jt!==C)&&(r.blendColor(Yt.r,Yt.g,Yt.b,jt),S.copy(Yt),C=jt),m=O,b=!1}function mt(O,Rt){O.side===Bn?Tt(r.CULL_FACE):lt(r.CULL_FACE);let I=O.side===Rn;Rt&&(I=!I),rt(I),O.blending===Po&&O.transparent===!1?P(Zr):P(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let W=O.stencilWrite;a.setTest(W),W&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(r.SAMPLE_ALPHA_TO_COVERAGE):Tt(r.SAMPLE_ALPHA_TO_COVERAGE)}function rt(O){M!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),M=O)}function F(O){O!==hv?(lt(r.CULL_FACE),O!==L&&(O===vm?r.cullFace(r.BACK):O===fv?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Tt(r.CULL_FACE),L=O}function ft(O){O!==N&&(X&&r.lineWidth(O),N=O)}function Ut(O,Rt,I){O?(lt(r.POLYGON_OFFSET_FILL),(z!==Rt||H!==I)&&(r.polygonOffset(Rt,I),z=Rt,H=I)):Tt(r.POLYGON_OFFSET_FILL)}function xt(O){O?lt(r.SCISSOR_TEST):Tt(r.SCISSOR_TEST)}function R(O){O===void 0&&(O=r.TEXTURE0+Z-1),at!==O&&(r.activeTexture(O),at=O)}function T(O,Rt,I){I===void 0&&(at===null?I=r.TEXTURE0+Z-1:I=at);let W=D[I];W===void 0&&(W={type:void 0,texture:void 0},D[I]=W),(W.type!==O||W.texture!==Rt)&&(at!==I&&(r.activeTexture(I),at=I),r.bindTexture(O,Rt||Et[O]),W.type=O,W.texture=Rt)}function q(){let O=D[at];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Y(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function qt(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Wt(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(O){te.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),te.copy(O))}function Lt(O){nt.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),nt.copy(O))}function ne(O,Rt){let I=c.get(Rt);I===void 0&&(I=new WeakMap,c.set(Rt,I));let W=I.get(O);W===void 0&&(W=r.getUniformBlockIndex(Rt,O.name),I.set(O,W))}function Qt(O,Rt){let W=c.get(Rt).get(O);l.get(Rt)!==W&&(r.uniformBlockBinding(Rt,W,O.__bindingPointIndex),l.set(Rt,W))}function pe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},at=null,D={},d={},f=new WeakMap,h=[],g=null,_=!1,m=null,p=null,y=null,v=null,x=null,E=null,w=null,S=new Bt(0,0,0),C=0,b=!1,M=null,L=null,N=null,z=null,H=null,te.set(0,0,r.canvas.width,r.canvas.height),nt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:lt,disable:Tt,bindFramebuffer:Nt,drawBuffers:K,useProgram:ut,setBlending:P,setMaterial:mt,setFlipSided:rt,setCullFace:F,setLineWidth:ft,setPolygonOffset:Ut,setScissorTest:xt,activeTexture:R,bindTexture:T,unbindTexture:q,compressedTexImage2D:Y,compressedTexImage3D:$,texImage2D:yt,texImage3D:Wt,updateUBOMapping:ne,uniformBlockBinding:Qt,texStorage2D:qt,texStorage3D:ht,texSubImage2D:et,texSubImage3D:wt,compressedTexSubImage2D:vt,compressedTexSubImage3D:At,scissor:zt,viewport:Lt,reset:pe}}function g0(r,t,e,n){let i=NS(n);switch(e){case N0:return r*t;case F0:return r*t;case z0:return r*t*2;case Ed:return r*t/i.components*i.byteLength;case Ad:return r*t/i.components*i.byteLength;case B0:return r*t*2/i.components*i.byteLength;case Cd:return r*t*2/i.components*i.byteLength;case O0:return r*t*3/i.components*i.byteLength;case hi:return r*t*4/i.components*i.byteLength;case Rd:return r*t*4/i.components*i.byteLength;case yc:case Mc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case bc:case Sc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case sf:case af:return Math.max(r,16)*Math.max(t,8)/4;case rf:case of:return Math.max(r,8)*Math.max(t,8)/2;case lf:case cf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case uf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hf:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ff:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case df:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case pf:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case mf:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case gf:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case _f:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case xf:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case vf:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case yf:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Mf:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case bf:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Sf:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case wf:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case wc:case Tf:case Ef:return Math.ceil(r/4)*Math.ceil(t/4)*16;case k0:case Af:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Cf:case Rf:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function NS(r){switch(r){case Sr:case L0:return{byteLength:1,components:1};case Ba:case D0:case Ar:return{byteLength:2,components:1};case wd:case Td:return{byteLength:2,components:4};case As:case Sd:case Si:return{byteLength:4,components:1};case U0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function OS(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return h?new OffscreenCanvas(R,T):Cc("canvas")}function _(R,T,q){let Y=1,$=xt(R);if(($.width>q||$.height>q)&&(Y=q/Math.max($.width,$.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let et=Math.floor(Y*$.width),wt=Math.floor(Y*$.height);d===void 0&&(d=g(et,wt));let vt=T?g(et,wt):d;return vt.width=et,vt.height=wt,vt.getContext("2d").drawImage(R,0,0,et,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+et+"x"+wt+")."),vt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){r.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(R,T,q,Y,$=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let et=T;if(T===r.RED&&(q===r.FLOAT&&(et=r.R32F),q===r.HALF_FLOAT&&(et=r.R16F),q===r.UNSIGNED_BYTE&&(et=r.R8)),T===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.R8UI),q===r.UNSIGNED_SHORT&&(et=r.R16UI),q===r.UNSIGNED_INT&&(et=r.R32UI),q===r.BYTE&&(et=r.R8I),q===r.SHORT&&(et=r.R16I),q===r.INT&&(et=r.R32I)),T===r.RG&&(q===r.FLOAT&&(et=r.RG32F),q===r.HALF_FLOAT&&(et=r.RG16F),q===r.UNSIGNED_BYTE&&(et=r.RG8)),T===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.RG8UI),q===r.UNSIGNED_SHORT&&(et=r.RG16UI),q===r.UNSIGNED_INT&&(et=r.RG32UI),q===r.BYTE&&(et=r.RG8I),q===r.SHORT&&(et=r.RG16I),q===r.INT&&(et=r.RG32I)),T===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.RGB8UI),q===r.UNSIGNED_SHORT&&(et=r.RGB16UI),q===r.UNSIGNED_INT&&(et=r.RGB32UI),q===r.BYTE&&(et=r.RGB8I),q===r.SHORT&&(et=r.RGB16I),q===r.INT&&(et=r.RGB32I)),T===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(et=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(et=r.RGBA16UI),q===r.UNSIGNED_INT&&(et=r.RGBA32UI),q===r.BYTE&&(et=r.RGBA8I),q===r.SHORT&&(et=r.RGBA16I),q===r.INT&&(et=r.RGBA32I)),T===r.RGB&&q===r.UNSIGNED_INT_5_9_9_9_REV&&(et=r.RGB9_E5),T===r.RGBA){let wt=$?Kc:Me.getTransfer(Y);q===r.FLOAT&&(et=r.RGBA32F),q===r.HALF_FLOAT&&(et=r.RGBA16F),q===r.UNSIGNED_BYTE&&(et=wt===Ue?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(et=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(et=r.RGB5_A1)}return(et===r.R16F||et===r.R32F||et===r.RG16F||et===r.RG32F||et===r.RGBA16F||et===r.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(R,T){let q;return R?T===null||T===As||T===Oo?q=r.DEPTH24_STENCIL8:T===Si?q=r.DEPTH32F_STENCIL8:T===Ba&&(q=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===As||T===Oo?q=r.DEPTH_COMPONENT24:T===Si?q=r.DEPTH_COMPONENT32F:T===Ba&&(q=r.DEPTH_COMPONENT16),q}function E(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==fi&&R.minFilter!==bi?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function w(R){let T=R.target;T.removeEventListener("dispose",w),C(T),T.isVideoTexture&&u.delete(T)}function S(R){let T=R.target;T.removeEventListener("dispose",S),M(T)}function C(R){let T=n.get(R);if(T.__webglInit===void 0)return;let q=R.source,Y=f.get(q);if(Y){let $=Y[T.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(R),Object.keys(Y).length===0&&f.delete(q)}n.remove(R)}function b(R){let T=n.get(R);r.deleteTexture(T.__webglTexture);let q=R.source,Y=f.get(q);delete Y[T.__cacheKey],o.memory.textures--}function M(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let $=0;$<T.__webglFramebuffer[Y].length;$++)r.deleteFramebuffer(T.__webglFramebuffer[Y][$]);else r.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)r.deleteFramebuffer(T.__webglFramebuffer[Y]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let q=R.textures;for(let Y=0,$=q.length;Y<$;Y++){let et=n.get(q[Y]);et.__webglTexture&&(r.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(q[Y])}n.remove(R)}let L=0;function N(){L=0}function z(){let R=L;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),L+=1,R}function H(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function Z(R,T){let q=n.get(R);if(R.isVideoTexture&&ft(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(q,R,T);return}}e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+T)}function X(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){nt(q,R,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+T)}function tt(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){nt(q,R,T);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+T)}function J(R,T){let q=n.get(R);if(R.version>0&&q.__version!==R.version){st(q,R,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+T)}let at={[za]:r.REPEAT,[Es]:r.CLAMP_TO_EDGE,[nf]:r.MIRRORED_REPEAT},D={[fi]:r.NEAREST,[Ov]:r.NEAREST_MIPMAP_NEAREST,[Xl]:r.NEAREST_MIPMAP_LINEAR,[bi]:r.LINEAR,[uh]:r.LINEAR_MIPMAP_NEAREST,[zi]:r.LINEAR_MIPMAP_LINEAR},pt={[Bv]:r.NEVER,[Xv]:r.ALWAYS,[kv]:r.LESS,[G0]:r.LEQUAL,[Vv]:r.EQUAL,[Wv]:r.GEQUAL,[Hv]:r.GREATER,[Gv]:r.NOTEQUAL};function Ft(R,T){if(T.type===Si&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===bi||T.magFilter===uh||T.magFilter===Xl||T.magFilter===zi||T.minFilter===bi||T.minFilter===uh||T.minFilter===Xl||T.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,at[T.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,at[T.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,at[T.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,D[T.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,D[T.minFilter]),T.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===fi||T.minFilter!==Xl&&T.minFilter!==zi||T.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(R,T){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));let Y=T.source,$=f.get(Y);$===void 0&&($={},f.set(Y,$));let et=H(T);if(et!==R.__cacheKey){$[et]===void 0&&($[et]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),$[et].usedTimes++;let wt=$[R.__cacheKey];wt!==void 0&&($[R.__cacheKey].usedTimes--,wt.usedTimes===0&&b(T)),R.__cacheKey=et,R.__webglTexture=$[et].texture}return q}function nt(R,T,q){let Y=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=r.TEXTURE_3D);let $=te(R,T),et=T.source;e.bindTexture(Y,R.__webglTexture,r.TEXTURE0+q);let wt=n.get(et);if(et.version!==wt.__version||$===!0){e.activeTexture(r.TEXTURE0+q);let vt=Me.getPrimaries(Me.workingColorSpace),At=T.colorSpace===Yr?null:Me.getPrimaries(T.colorSpace),qt=T.colorSpace===Yr||vt===At?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ht=_(T.image,!1,i.maxTextureSize);ht=Ut(T,ht);let yt=s.convert(T.format,T.colorSpace),Wt=s.convert(T.type),zt=v(T.internalFormat,yt,Wt,T.colorSpace,T.isVideoTexture);Ft(Y,T);let Lt,ne=T.mipmaps,Qt=T.isVideoTexture!==!0,pe=wt.__version===void 0||$===!0,O=et.dataReady,Rt=E(T,ht);if(T.isDepthTexture)zt=x(T.format===Fo,T.type),pe&&(Qt?e.texStorage2D(r.TEXTURE_2D,1,zt,ht.width,ht.height):e.texImage2D(r.TEXTURE_2D,0,zt,ht.width,ht.height,0,yt,Wt,null));else if(T.isDataTexture)if(ne.length>0){Qt&&pe&&e.texStorage2D(r.TEXTURE_2D,Rt,zt,ne[0].width,ne[0].height);for(let I=0,W=ne.length;I<W;I++)Lt=ne[I],Qt?O&&e.texSubImage2D(r.TEXTURE_2D,I,0,0,Lt.width,Lt.height,yt,Wt,Lt.data):e.texImage2D(r.TEXTURE_2D,I,zt,Lt.width,Lt.height,0,yt,Wt,Lt.data);T.generateMipmaps=!1}else Qt?(pe&&e.texStorage2D(r.TEXTURE_2D,Rt,zt,ht.width,ht.height),O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ht.width,ht.height,yt,Wt,ht.data)):e.texImage2D(r.TEXTURE_2D,0,zt,ht.width,ht.height,0,yt,Wt,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Qt&&pe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,zt,ne[0].width,ne[0].height,ht.depth);for(let I=0,W=ne.length;I<W;I++)if(Lt=ne[I],T.format!==hi)if(yt!==null)if(Qt){if(O)if(T.layerUpdates.size>0){let it=g0(Lt.width,Lt.height,T.format,T.type);for(let ct of T.layerUpdates){let Pt=Lt.data.subarray(ct*it/Lt.data.BYTES_PER_ELEMENT,(ct+1)*it/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,I,0,0,ct,Lt.width,Lt.height,1,yt,Pt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,I,0,0,0,Lt.width,Lt.height,ht.depth,yt,Lt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,I,zt,Lt.width,Lt.height,ht.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,I,0,0,0,Lt.width,Lt.height,ht.depth,yt,Wt,Lt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,I,zt,Lt.width,Lt.height,ht.depth,0,yt,Wt,Lt.data)}else{Qt&&pe&&e.texStorage2D(r.TEXTURE_2D,Rt,zt,ne[0].width,ne[0].height);for(let I=0,W=ne.length;I<W;I++)Lt=ne[I],T.format!==hi?yt!==null?Qt?O&&e.compressedTexSubImage2D(r.TEXTURE_2D,I,0,0,Lt.width,Lt.height,yt,Lt.data):e.compressedTexImage2D(r.TEXTURE_2D,I,zt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?O&&e.texSubImage2D(r.TEXTURE_2D,I,0,0,Lt.width,Lt.height,yt,Wt,Lt.data):e.texImage2D(r.TEXTURE_2D,I,zt,Lt.width,Lt.height,0,yt,Wt,Lt.data)}else if(T.isDataArrayTexture)if(Qt){if(pe&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Rt,zt,ht.width,ht.height,ht.depth),O)if(T.layerUpdates.size>0){let I=g0(ht.width,ht.height,T.format,T.type);for(let W of T.layerUpdates){let it=ht.data.subarray(W*I/ht.data.BYTES_PER_ELEMENT,(W+1)*I/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,W,ht.width,ht.height,1,yt,Wt,it)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,yt,Wt,ht.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,zt,ht.width,ht.height,ht.depth,0,yt,Wt,ht.data);else if(T.isData3DTexture)Qt?(pe&&e.texStorage3D(r.TEXTURE_3D,Rt,zt,ht.width,ht.height,ht.depth),O&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,yt,Wt,ht.data)):e.texImage3D(r.TEXTURE_3D,0,zt,ht.width,ht.height,ht.depth,0,yt,Wt,ht.data);else if(T.isFramebufferTexture){if(pe)if(Qt)e.texStorage2D(r.TEXTURE_2D,Rt,zt,ht.width,ht.height);else{let I=ht.width,W=ht.height;for(let it=0;it<Rt;it++)e.texImage2D(r.TEXTURE_2D,it,zt,I,W,0,yt,Wt,null),I>>=1,W>>=1}}else if(ne.length>0){if(Qt&&pe){let I=xt(ne[0]);e.texStorage2D(r.TEXTURE_2D,Rt,zt,I.width,I.height)}for(let I=0,W=ne.length;I<W;I++)Lt=ne[I],Qt?O&&e.texSubImage2D(r.TEXTURE_2D,I,0,0,yt,Wt,Lt):e.texImage2D(r.TEXTURE_2D,I,zt,yt,Wt,Lt);T.generateMipmaps=!1}else if(Qt){if(pe){let I=xt(ht);e.texStorage2D(r.TEXTURE_2D,Rt,zt,I.width,I.height)}O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,yt,Wt,ht)}else e.texImage2D(r.TEXTURE_2D,0,zt,yt,Wt,ht);m(T)&&p(Y),wt.__version=et.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function st(R,T,q){if(T.image.length!==6)return;let Y=te(R,T),$=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+q);let et=n.get($);if($.version!==et.__version||Y===!0){e.activeTexture(r.TEXTURE0+q);let wt=Me.getPrimaries(Me.workingColorSpace),vt=T.colorSpace===Yr?null:Me.getPrimaries(T.colorSpace),At=T.colorSpace===Yr||wt===vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let qt=T.isCompressedTexture||T.image[0].isCompressedTexture,ht=T.image[0]&&T.image[0].isDataTexture,yt=[];for(let W=0;W<6;W++)!qt&&!ht?yt[W]=_(T.image[W],!0,i.maxCubemapSize):yt[W]=ht?T.image[W].image:T.image[W],yt[W]=Ut(T,yt[W]);let Wt=yt[0],zt=s.convert(T.format,T.colorSpace),Lt=s.convert(T.type),ne=v(T.internalFormat,zt,Lt,T.colorSpace),Qt=T.isVideoTexture!==!0,pe=et.__version===void 0||Y===!0,O=$.dataReady,Rt=E(T,Wt);Ft(r.TEXTURE_CUBE_MAP,T);let I;if(qt){Qt&&pe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,ne,Wt.width,Wt.height);for(let W=0;W<6;W++){I=yt[W].mipmaps;for(let it=0;it<I.length;it++){let ct=I[it];T.format!==hi?zt!==null?Qt?O&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,it,0,0,ct.width,ct.height,zt,ct.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,it,ne,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,it,0,0,ct.width,ct.height,zt,Lt,ct.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,it,ne,ct.width,ct.height,0,zt,Lt,ct.data)}}}else{if(I=T.mipmaps,Qt&&pe){I.length>0&&Rt++;let W=xt(yt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Rt,ne,W.width,W.height)}for(let W=0;W<6;W++)if(ht){Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,yt[W].width,yt[W].height,zt,Lt,yt[W].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,ne,yt[W].width,yt[W].height,0,zt,Lt,yt[W].data);for(let it=0;it<I.length;it++){let Pt=I[it].image[W].image;Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,it+1,0,0,Pt.width,Pt.height,zt,Lt,Pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,it+1,ne,Pt.width,Pt.height,0,zt,Lt,Pt.data)}}else{Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,zt,Lt,yt[W]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,ne,zt,Lt,yt[W]);for(let it=0;it<I.length;it++){let ct=I[it];Qt?O&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,it+1,0,0,zt,Lt,ct.image[W]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+W,it+1,ne,zt,Lt,ct.image[W])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),et.__version=$.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Et(R,T,q,Y,$,et){let wt=s.convert(q.format,q.colorSpace),vt=s.convert(q.type),At=v(q.internalFormat,wt,vt,q.colorSpace),qt=n.get(T),ht=n.get(q);if(ht.__renderTarget=T,!qt.__hasExternalTextures){let yt=Math.max(1,T.width>>et),Wt=Math.max(1,T.height>>et);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?e.texImage3D($,et,At,yt,Wt,T.depth,0,wt,vt,null):e.texImage2D($,et,At,yt,Wt,0,wt,vt,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,$,ht.__webglTexture,0,rt(T)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,$,ht.__webglTexture,et),e.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(R,T,q){if(r.bindRenderbuffer(r.RENDERBUFFER,R),T.depthBuffer){let Y=T.depthTexture,$=Y&&Y.isDepthTexture?Y.type:null,et=x(T.stencilBuffer,$),wt=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,vt=rt(T);F(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,vt,et,T.width,T.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,vt,et,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,et,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,wt,r.RENDERBUFFER,R)}else{let Y=T.textures;for(let $=0;$<Y.length;$++){let et=Y[$],wt=s.convert(et.format,et.colorSpace),vt=s.convert(et.type),At=v(et.internalFormat,wt,vt,et.colorSpace),qt=rt(T);q&&F(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,At,T.width,T.height):F(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qt,At,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,At,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Tt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),Z(T.depthTexture,0);let $=Y.__webglTexture,et=rt(T);if(T.depthTexture.format===Io)F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0);else if(T.depthTexture.format===Fo)F(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Nt(R){let T=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let $=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",$)};Y.addEventListener("dispose",$),T.__depthDisposeCallback=$}T.__boundDepthTexture=Y}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Tt(T.__webglFramebuffer,R)}else if(q){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=r.createRenderbuffer(),lt(T.__webglDepthbuffer[Y],R,!1);else{let $=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,et),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,et)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),lt(T.__webglDepthbuffer,R,!1);else{let Y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,Y,r.RENDERBUFFER,$)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function K(R,T,q){let Y=n.get(R);T!==void 0&&Et(Y.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&Nt(R)}function ut(R){let T=R.texture,q=n.get(R),Y=n.get(T);R.addEventListener("dispose",S);let $=R.textures,et=R.isWebGLCubeRenderTarget===!0,wt=$.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=T.version,o.memory.textures++),et){q.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[vt]=[];for(let At=0;At<T.mipmaps.length;At++)q.__webglFramebuffer[vt][At]=r.createFramebuffer()}else q.__webglFramebuffer[vt]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)q.__webglFramebuffer[vt]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(wt)for(let vt=0,At=$.length;vt<At;vt++){let qt=n.get($[vt]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),o.memory.textures++)}if(R.samples>0&&F(R)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let vt=0;vt<$.length;vt++){let At=$[vt];q.__webglColorRenderbuffer[vt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[vt]);let qt=s.convert(At.format,At.colorSpace),ht=s.convert(At.type),yt=v(At.internalFormat,qt,ht,At.colorSpace,R.isXRRenderTarget===!0),Wt=rt(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,yt,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+vt,r.RENDERBUFFER,q.__webglColorRenderbuffer[vt])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),lt(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(et){e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),Ft(r.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)Et(q.__webglFramebuffer[vt][At],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,At);else Et(q.__webglFramebuffer[vt],R,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(T)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let vt=0,At=$.length;vt<At;vt++){let qt=$[vt],ht=n.get(qt);e.bindTexture(r.TEXTURE_2D,ht.__webglTexture),Ft(r.TEXTURE_2D,qt),Et(q.__webglFramebuffer,R,qt,r.COLOR_ATTACHMENT0+vt,r.TEXTURE_2D,0),m(qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let vt=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(vt,Y.__webglTexture),Ft(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let At=0;At<T.mipmaps.length;At++)Et(q.__webglFramebuffer[At],R,T,r.COLOR_ATTACHMENT0,vt,At);else Et(q.__webglFramebuffer,R,T,r.COLOR_ATTACHMENT0,vt,0);m(T)&&p(vt),e.unbindTexture()}R.depthBuffer&&Nt(R)}function B(R){let T=R.textures;for(let q=0,Y=T.length;q<Y;q++){let $=T[q];if(m($)){let et=y(R),wt=n.get($).__webglTexture;e.bindTexture(et,wt),p(et),e.unbindTexture()}}}let k=[],P=[];function mt(R){if(R.samples>0){if(F(R)===!1){let T=R.textures,q=R.width,Y=R.height,$=r.COLOR_BUFFER_BIT,et=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,wt=n.get(R),vt=T.length>1;if(vt)for(let At=0;At<T.length;At++)e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+At,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+At,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let At=0;At<T.length;At++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),vt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);let qt=n.get(T[At]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qt,0)}r.blitFramebuffer(0,0,q,Y,0,0,q,Y,$,r.NEAREST),l===!0&&(k.length=0,P.length=0,k.push(r.COLOR_ATTACHMENT0+At),R.depthBuffer&&R.resolveDepthBuffer===!1&&(k.push(et),P.push(et),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,P)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,k))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),vt)for(let At=0;At<T.length;At++){e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+At,r.RENDERBUFFER,wt.__webglColorRenderbuffer[At]);let qt=n.get(T[At]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,wt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+At,r.TEXTURE_2D,qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function rt(R){return Math.min(i.maxSamples,R.samples)}function F(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Ut(R,T){let q=R.colorSpace,Y=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Yo&&q!==Yr&&(Me.getTransfer(q)===Ue?(Y!==hi||$!==Sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=tt,this.setTextureCube=J,this.rebindTextures=K,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=F}function FS(r,t){function e(n,i=Yr){let s,o=Me.getTransfer(i);if(n===Sr)return r.UNSIGNED_BYTE;if(n===wd)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Td)return r.UNSIGNED_SHORT_5_5_5_1;if(n===U0)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===L0)return r.BYTE;if(n===D0)return r.SHORT;if(n===Ba)return r.UNSIGNED_SHORT;if(n===Sd)return r.INT;if(n===As)return r.UNSIGNED_INT;if(n===Si)return r.FLOAT;if(n===Ar)return r.HALF_FLOAT;if(n===N0)return r.ALPHA;if(n===O0)return r.RGB;if(n===hi)return r.RGBA;if(n===F0)return r.LUMINANCE;if(n===z0)return r.LUMINANCE_ALPHA;if(n===Io)return r.DEPTH_COMPONENT;if(n===Fo)return r.DEPTH_STENCIL;if(n===Ed)return r.RED;if(n===Ad)return r.RED_INTEGER;if(n===B0)return r.RG;if(n===Cd)return r.RG_INTEGER;if(n===Rd)return r.RGBA_INTEGER;if(n===yc||n===Mc||n===bc||n===Sc)if(o===Ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rf||n===sf||n===of||n===af)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===rf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===of)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===af)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lf||n===cf||n===uf)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===lf||n===cf)return o===Ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===uf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hf||n===ff||n===df||n===pf||n===mf||n===gf||n===_f||n===xf||n===vf||n===yf||n===Mf||n===bf||n===Sf||n===wf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===hf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ff)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===df)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_f)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wf)return o===Ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wc||n===Tf||n===Ef)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===wc)return o===Ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ef)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===k0||n===Af||n===Cf||n===Rf)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===wc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Af)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Xf=class extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},me=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},zS={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zS)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},BS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kS=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Qn,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fn({vertexShader:BS,fragmentShader:kS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends ts{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,g=null,_=new qf,m=e.getContextAttributes(),p=null,y=null,v=[],x=[],E=new ot,w=null,S=new on;S.viewport=new tn;let C=new on;C.viewport=new tn;let b=[S,C],M=new Xf,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let st=v[nt];return st===void 0&&(st=new Na,v[nt]=st),st.getTargetRaySpace()},this.getControllerGrip=function(nt){let st=v[nt];return st===void 0&&(st=new Na,v[nt]=st),st.getGripSpace()},this.getHand=function(nt){let st=v[nt];return st===void 0&&(st=new Na,v[nt]=st),st.getHandSpace()};function z(nt){let st=x.indexOf(nt.inputSource);if(st===-1)return;let Et=v[st];Et!==void 0&&(Et.update(nt.inputSource,nt.frame,c||o),Et.dispatchEvent({type:nt.type,data:nt.inputSource}))}function H(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let nt=0;nt<v.length;nt++){let st=x[nt];st!==null&&(x[nt]=null,v[nt].disconnect(st))}L=null,N=null,_.reset(),t.setRenderTarget(p),h=null,f=null,d=null,i=null,y=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new ti(h.framebufferWidth,h.framebufferHeight,{format:hi,type:Sr,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,Et=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Fo:Io,Et=m.stencil?Oo:As);let Tt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(Tt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ti(f.textureWidth,f.textureHeight,{format:hi,type:Sr,depthTexture:new Vo(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(nt){for(let st=0;st<nt.removed.length;st++){let Et=nt.removed[st],lt=x.indexOf(Et);lt>=0&&(x[lt]=null,v[lt].disconnect(Et))}for(let st=0;st<nt.added.length;st++){let Et=nt.added[st],lt=x.indexOf(Et);if(lt===-1){for(let Nt=0;Nt<v.length;Nt++)if(Nt>=x.length){x.push(Et),lt=Nt;break}else if(x[Nt]===null){x[Nt]=Et,lt=Nt;break}if(lt===-1)break}let Tt=v[lt];Tt&&Tt.connect(Et)}}let X=new U,tt=new U;function J(nt,st,Et){X.setFromMatrixPosition(st.matrixWorld),tt.setFromMatrixPosition(Et.matrixWorld);let lt=X.distanceTo(tt),Tt=st.projectionMatrix.elements,Nt=Et.projectionMatrix.elements,K=Tt[14]/(Tt[10]-1),ut=Tt[14]/(Tt[10]+1),B=(Tt[9]+1)/Tt[5],k=(Tt[9]-1)/Tt[5],P=(Tt[8]-1)/Tt[0],mt=(Nt[8]+1)/Nt[0],rt=K*P,F=K*mt,ft=lt/(-P+mt),Ut=ft*-P;if(st.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ut),nt.translateZ(ft),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Tt[10]===-1)nt.projectionMatrix.copy(st.projectionMatrix),nt.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let xt=K+ft,R=ut+ft,T=rt-Ut,q=F+(lt-Ut),Y=B*ut/R*xt,$=k*ut/R*xt;nt.projectionMatrix.makePerspective(T,q,Y,$,xt,R),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function at(nt,st){st===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(st.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let st=nt.near,Et=nt.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),M.near=C.near=S.near=st,M.far=C.far=S.far=Et,(L!==M.near||N!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,N=M.far),S.layers.mask=nt.layers.mask|2,C.layers.mask=nt.layers.mask|4,M.layers.mask=S.layers.mask|C.layers.mask;let lt=nt.parent,Tt=M.cameras;at(M,lt);for(let Nt=0;Nt<Tt.length;Nt++)at(Tt[Nt],lt);Tt.length===2?J(M,S,C):M.projectionMatrix.copy(S.projectionMatrix),D(nt,M,lt)};function D(nt,st,Et){Et===null?nt.matrix.copy(st.matrixWorld):(nt.matrix.copy(Et.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(st.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(st.projectionMatrix),nt.projectionMatrixInverse.copy(st.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Lf*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=nt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let pt=null;function Ft(nt,st){if(u=st.getViewerPose(c||o),g=st,u!==null){let Et=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let lt=!1;Et.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let Nt=0;Nt<Et.length;Nt++){let K=Et[Nt],ut=null;if(h!==null)ut=h.getViewport(K);else{let k=d.getViewSubImage(f,K);ut=k.viewport,Nt===0&&(t.setRenderTargetTextures(y,k.colorTexture,f.ignoreDepthValues?void 0:k.depthStencilTexture),t.setRenderTarget(y))}let B=b[Nt];B===void 0&&(B=new on,B.layers.enable(Nt),B.viewport=new tn,b[Nt]=B),B.matrix.fromArray(K.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(K.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(ut.x,ut.y,ut.width,ut.height),Nt===0&&(M.matrix.copy(B.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(B)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Nt=d.getDepthInformation(Et[0]);Nt&&Nt.isValid&&Nt.texture&&_.init(t,Nt,i.renderState)}}for(let Et=0;Et<v.length;Et++){let lt=x[Et],Tt=v[Et];lt!==null&&Tt!==void 0&&Tt.update(lt,st,c||o)}pt&&pt(nt,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let te=new Y0;te.setAnimationLoop(Ft),this.setAnimationLoop=function(nt){pt=nt},this.dispose=function(){}}},bs=new Qi,VS=new Pe;function HS(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,q0(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,x=y.envMapRotation;v&&(m.envMap.value=v,bs.copy(x),bs.x*=-1,bs.y*=-1,bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),m.envMapRotation.value.setFromMatrix4(VS.makeRotationFromEuler(bs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function GS(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=i[y.id];x===void 0&&(g(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(y,E);let w=t.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function u(y){let v=d();y.__bindingPointIndex=v;let x=r.createBuffer(),E=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,E,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,x),x}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=i[y.id],x=y.uniforms,E=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let w=0,S=x.length;w<S;w++){let C=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,M=C.length;b<M;b++){let L=C[b];if(h(L,w,b,E)===!0){let N=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],H=0;for(let Z=0;Z<z.length;Z++){let X=z[Z],tt=_(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,r.bufferSubData(r.UNIFORM_BUFFER,N+H,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,H),H+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,N,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,v,x,E){let w=y.value,S=v+"_"+x;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let C=E[S];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[S]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){let v=y.uniforms,x=0,E=16;for(let S=0,C=v.length;S<C;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,L=b.length;M<L;M++){let N=b[M],z=Array.isArray(N.value)?N.value:[N.value];for(let H=0,Z=z.length;H<Z;H++){let X=z[H],tt=_(X),J=x%E,at=J%tt.boundary,D=J+at;x+=at,D!==0&&E-D<tt.storage&&(x+=E-D),N.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=tt.storage}}}let w=x%E;return w>0&&(x+=E-w),y.__size=x,y.__cache={},this}function _(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var Oc=class{constructor(t={}){let{canvas:e=Yv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=Jr,this.toneMappingExposure=1;let x=this,E=!1,w=0,S=0,C=null,b=-1,M=null,L=new tn,N=new tn,z=null,H=new Bt(0),Z=0,X=e.width,tt=e.height,J=1,at=null,D=null,pt=new tn(0,0,X,tt),Ft=new tn(0,0,X,tt),te=!1,nt=new Va,st=!1,Et=!1,lt=new Pe,Tt=new Pe,Nt=new U,K=new tn,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function k(){return C===null?J:1}let P=n;function mt(A,V){return e.getContext(A,V)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",W,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",ct,!1),P===null){let V="webgl2";if(P=mt(V,A),P===null)throw mt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let rt,F,ft,Ut,xt,R,T,q,Y,$,et,wt,vt,At,qt,ht,yt,Wt,zt,Lt,ne,Qt,pe,O;function Rt(){rt=new sb(P),rt.init(),Qt=new FS(P,rt),F=new QM(P,rt,t,Qt),ft=new US(P,rt),F.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),Ut=new lb(P),xt=new MS,R=new OS(P,rt,ft,xt,F,Qt,Ut),T=new eb(x),q=new rb(x),Y=new my(P),pe=new KM(P,Y),$=new ob(P,Y,Ut,pe),et=new ub(P,$,Y,Ut),zt=new cb(P,F,R),ht=new tb(xt),wt=new yS(x,T,q,rt,F,pe,ht),vt=new HS(x,xt),At=new SS,qt=new RS(rt),Wt=new JM(x,T,q,ft,et,h,l),yt=new LS(x,et,F),O=new GS(P,Ut,F,ft),Lt=new jM(P,rt,Ut),ne=new ab(P,rt,Ut),Ut.programs=wt.programs,x.capabilities=F,x.extensions=rt,x.properties=xt,x.renderLists=At,x.shadowMap=yt,x.state=ft,x.info=Ut}Rt();let I=new Yf(x,P);this.xr=I,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(X,tt,!1))},this.getSize=function(A){return A.set(X,tt)},this.setSize=function(A,V,j=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,tt=V,e.width=Math.floor(A*J),e.height=Math.floor(V*J),j===!0&&(e.style.width=A+"px",e.style.height=V+"px"),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(X*J,tt*J).floor()},this.setDrawingBufferSize=function(A,V,j){X=A,tt=V,J=j,e.width=Math.floor(A*j),e.height=Math.floor(V*j),this.setViewport(0,0,A,V)},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(pt)},this.setViewport=function(A,V,j,Q){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,V,j,Q),ft.viewport(L.copy(pt).multiplyScalar(J).round())},this.getScissor=function(A){return A.copy(Ft)},this.setScissor=function(A,V,j,Q){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,V,j,Q),ft.scissor(N.copy(Ft).multiplyScalar(J).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){ft.setScissorTest(te=A)},this.setOpaqueSort=function(A){at=A},this.setTransparentSort=function(A){D=A},this.getClearColor=function(A){return A.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(A=!0,V=!0,j=!0){let Q=0;if(A){let G=!1;if(C!==null){let _t=C.texture.format;G=_t===Rd||_t===Cd||_t===Ad}if(G){let _t=C.texture.type,St=_t===Sr||_t===As||_t===Ba||_t===Oo||_t===wd||_t===Td,It=Wt.getClearColor(),Ot=Wt.getClearAlpha(),ee=It.r,ie=It.g,Vt=It.b;St?(g[0]=ee,g[1]=ie,g[2]=Vt,g[3]=Ot,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=ee,_[1]=ie,_[2]=Vt,_[3]=Ot,P.clearBufferiv(P.COLOR,0,_))}else Q|=P.COLOR_BUFFER_BIT}V&&(Q|=P.DEPTH_BUFFER_BIT),j&&(Q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",W,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),At.dispose(),qt.dispose(),xt.dispose(),T.dispose(),q.dispose(),et.dispose(),pe.dispose(),O.dispose(),wt.dispose(),I.dispose(),I.removeEventListener("sessionstart",bt),I.removeEventListener("sessionend",Jt),Gt.stop()};function W(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function it(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Ut.autoReset,V=yt.enabled,j=yt.autoUpdate,Q=yt.needsUpdate,G=yt.type;Rt(),Ut.autoReset=A,yt.enabled=V,yt.autoUpdate=j,yt.needsUpdate=Q,yt.type=G}function ct(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pt(A){let V=A.target;V.removeEventListener("dispose",Pt),Yt(V)}function Yt(A){jt(A),xt.remove(A)}function jt(A){let V=xt.get(A).programs;V!==void 0&&(V.forEach(function(j){wt.releaseProgram(j)}),A.isShaderMaterial&&wt.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,j,Q,G,_t){V===null&&(V=ut);let St=G.isMesh&&G.matrixWorld.determinant()<0,It=On(A,V,j,Q,G);ft.setMaterial(Q,St);let Ot=j.index,ee=1;if(Q.wireframe===!0){if(Ot=$.getWireframeAttribute(j),Ot===void 0)return;ee=2}let ie=j.drawRange,Vt=j.attributes.position,re=ie.start*ee,Se=(ie.start+ie.count)*ee;_t!==null&&(re=Math.max(re,_t.start*ee),Se=Math.min(Se,(_t.start+_t.count)*ee)),Ot!==null?(re=Math.max(re,0),Se=Math.min(Se,Ot.count)):Vt!=null&&(re=Math.max(re,0),Se=Math.min(Se,Vt.count));let Ae=Se-re;if(Ae<0||Ae===1/0)return;pe.setup(G,Q,It,j,Ot);let ln,Ce=Lt;if(Ot!==null&&(ln=Y.get(Ot),Ce=ne,Ce.setIndex(ln)),G.isMesh)Q.wireframe===!0?(ft.setLineWidth(Q.wireframeLinewidth*k()),Ce.setMode(P.LINES)):Ce.setMode(P.TRIANGLES);else if(G.isLine){let $t=Q.linewidth;$t===void 0&&($t=1),ft.setLineWidth($t*k()),G.isLineSegments?Ce.setMode(P.LINES):G.isLineLoop?Ce.setMode(P.LINE_LOOP):Ce.setMode(P.LINE_STRIP)}else G.isPoints?Ce.setMode(P.POINTS):G.isSprite&&Ce.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ce.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let $t=G._multiDrawStarts,fr=G._multiDrawCounts,Re=G._multiDrawCount,Ui=Ot?Y.get(Ot).bytesPerElement:1,ao=xt.get(Q).currentProgram.getUniforms();for(let li=0;li<Re;li++)ao.setValue(P,"_gl_DrawID",li),Ce.render($t[li]/Ui,fr[li])}else if(G.isInstancedMesh)Ce.renderInstances(re,Ae,G.count);else if(j.isInstancedBufferGeometry){let $t=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,fr=Math.min(j.instanceCount,$t);Ce.renderInstances(re,Ae,fr)}else Ce.render(re,Ae)};function gt(A,V,j){A.transparent===!0&&A.side===Bn&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,we(A,V,j),A.side=jr,A.needsUpdate=!0,we(A,V,j),A.side=Bn):we(A,V,j)}this.compile=function(A,V,j=null){j===null&&(j=A),p=qt.get(j),p.init(V),v.push(p),j.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==j&&A.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Q=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _t=G.material;if(_t)if(Array.isArray(_t))for(let St=0;St<_t.length;St++){let It=_t[St];gt(It,j,G),Q.add(It)}else gt(_t,j,G),Q.add(_t)}),v.pop(),p=null,Q},this.compileAsync=function(A,V,j=null){let Q=this.compile(A,V,j);return new Promise(G=>{function _t(){if(Q.forEach(function(St){xt.get(St).currentProgram.isReady()&&Q.delete(St)}),Q.size===0){G(A);return}setTimeout(_t,10)}rt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Mt=null;function Ht(A){Mt&&Mt(A)}function bt(){Gt.stop()}function Jt(){Gt.start()}let Gt=new Y0;Gt.setAnimationLoop(Ht),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(A){Mt=A,I.setAnimationLoop(A),A===null?Gt.stop():Gt.start()},I.addEventListener("sessionstart",bt),I.addEventListener("sessionend",Jt),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(I.cameraAutoUpdate===!0&&I.updateCamera(V),V=I.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,V,C),p=qt.get(A,v.length),p.init(V),v.push(p),Tt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),nt.setFromProjectionMatrix(Tt),Et=this.localClippingEnabled,st=ht.init(this.clippingPlanes,Et),m=At.get(A,y.length),m.init(),y.push(m),I.enabled===!0&&I.isPresenting===!0){let _t=x.xr.getDepthSensingMesh();_t!==null&&Kt(_t,V,-1/0,x.sortObjects)}Kt(A,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(at,D),B=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,B&&Wt.addToRenderList(m,A),this.info.render.frame++,st===!0&&ht.beginShadows();let j=p.state.shadowsArray;yt.render(j,A,V),st===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){let _t=V.cameras;if(G.length>0)for(let St=0,It=_t.length;St<It;St++){let Ot=_t[St];oe(Q,G,A,Ot)}B&&Wt.render(A);for(let St=0,It=_t.length;St<It;St++){let Ot=_t[St];De(m,A,Ot,Ot.viewport)}}else G.length>0&&oe(Q,G,A,V),B&&Wt.render(A),De(m,A,V);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,V),pe.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],st===!0&&ht.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Kt(A,V,j,Q){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||nt.intersectsSprite(A)){Q&&K.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Tt);let St=et.update(A),It=A.material;It.visible&&m.push(A,St,It,j,K.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||nt.intersectsObject(A))){let St=et.update(A),It=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),K.copy(A.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),K.copy(St.boundingSphere.center)),K.applyMatrix4(A.matrixWorld).applyMatrix4(Tt)),Array.isArray(It)){let Ot=St.groups;for(let ee=0,ie=Ot.length;ee<ie;ee++){let Vt=Ot[ee],re=It[Vt.materialIndex];re&&re.visible&&m.push(A,St,re,j,K.z,Vt)}}else It.visible&&m.push(A,St,It,j,K.z,null)}}let _t=A.children;for(let St=0,It=_t.length;St<It;St++)Kt(_t[St],V,j,Q)}function De(A,V,j,Q){let G=A.opaque,_t=A.transmissive,St=A.transparent;p.setupLightsView(j),st===!0&&ht.setGlobalState(x.clippingPlanes,j),Q&&ft.viewport(L.copy(Q)),G.length>0&&be(G,V,j),_t.length>0&&be(_t,V,j),St.length>0&&be(St,V,j),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function oe(A,V,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new ti(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ar:Sr,minFilter:zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));let _t=p.state.transmissionRenderTarget[Q.id],St=Q.viewport||L;_t.setSize(St.z,St.w);let It=x.getRenderTarget();x.setRenderTarget(_t),x.getClearColor(H),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),B&&Wt.render(j);let Ot=x.toneMapping;x.toneMapping=Jr;let ee=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),st===!0&&ht.setGlobalState(x.clippingPlanes,Q),be(A,j,Q),R.updateMultisampleRenderTarget(_t),R.updateRenderTargetMipmap(_t),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Vt=0,re=V.length;Vt<re;Vt++){let Se=V[Vt],Ae=Se.object,ln=Se.geometry,Ce=Se.material,$t=Se.group;if(Ce.side===Bn&&Ae.layers.test(Q.layers)){let fr=Ce.side;Ce.side=Rn,Ce.needsUpdate=!0,We(Ae,j,Q,ln,Ce,$t),Ce.side=fr,Ce.needsUpdate=!0,ie=!0}}ie===!0&&(R.updateMultisampleRenderTarget(_t),R.updateRenderTargetMipmap(_t))}x.setRenderTarget(It),x.setClearColor(H,Z),ee!==void 0&&(Q.viewport=ee),x.toneMapping=Ot}function be(A,V,j){let Q=V.isScene===!0?V.overrideMaterial:null;for(let G=0,_t=A.length;G<_t;G++){let St=A[G],It=St.object,Ot=St.geometry,ee=Q===null?St.material:Q,ie=St.group;It.layers.test(j.layers)&&We(It,V,j,Ot,ee,ie)}}function We(A,V,j,Q,G,_t){A.onBeforeRender(x,V,j,Q,G,_t),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(x,V,j,Q,A,_t),G.transparent===!0&&G.side===Bn&&G.forceSinglePass===!1?(G.side=Rn,G.needsUpdate=!0,x.renderBufferDirect(j,V,Q,G,A,_t),G.side=jr,G.needsUpdate=!0,x.renderBufferDirect(j,V,Q,G,A,_t),G.side=Bn):x.renderBufferDirect(j,V,Q,G,A,_t),A.onAfterRender(x,V,j,Q,G,_t)}function we(A,V,j){V.isScene!==!0&&(V=ut);let Q=xt.get(A),G=p.state.lights,_t=p.state.shadowsArray,St=G.state.version,It=wt.getParameters(A,G.state,_t,V,j),Ot=wt.getProgramCacheKey(It),ee=Q.programs;Q.environment=A.isMeshStandardMaterial?V.environment:null,Q.fog=V.fog,Q.envMap=(A.isMeshStandardMaterial?q:T).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,ee===void 0&&(A.addEventListener("dispose",Pt),ee=new Map,Q.programs=ee);let ie=ee.get(Ot);if(ie!==void 0){if(Q.currentProgram===ie&&Q.lightsStateVersion===St)return _e(A,It),ie}else It.uniforms=wt.getUniforms(A),A.onBeforeCompile(It,x),ie=wt.acquireProgram(It,Ot),ee.set(Ot,ie),Q.uniforms=It.uniforms;let Vt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=ht.uniform),_e(A,It),Q.needsLights=Xe(A),Q.lightsStateVersion=St,Q.needsLights&&(Vt.ambientLightColor.value=G.state.ambient,Vt.lightProbe.value=G.state.probe,Vt.directionalLights.value=G.state.directional,Vt.directionalLightShadows.value=G.state.directionalShadow,Vt.spotLights.value=G.state.spot,Vt.spotLightShadows.value=G.state.spotShadow,Vt.rectAreaLights.value=G.state.rectArea,Vt.ltc_1.value=G.state.rectAreaLTC1,Vt.ltc_2.value=G.state.rectAreaLTC2,Vt.pointLights.value=G.state.point,Vt.pointLightShadows.value=G.state.pointShadow,Vt.hemisphereLights.value=G.state.hemi,Vt.directionalShadowMap.value=G.state.directionalShadowMap,Vt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Vt.spotShadowMap.value=G.state.spotShadowMap,Vt.spotLightMatrix.value=G.state.spotLightMatrix,Vt.spotLightMap.value=G.state.spotLightMap,Vt.pointShadowMap.value=G.state.pointShadowMap,Vt.pointShadowMatrix.value=G.state.pointShadowMatrix),Q.currentProgram=ie,Q.uniformsList=null,ie}function Ee(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=Do.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function _e(A,V){let j=xt.get(A);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function On(A,V,j,Q,G){V.isScene!==!0&&(V=ut),R.resetTextureUnits();let _t=V.fog,St=Q.isMeshStandardMaterial?V.environment:null,It=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Yo,Ot=(Q.isMeshStandardMaterial?q:T).get(Q.envMap||St),ee=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ie=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Vt=!!j.morphAttributes.position,re=!!j.morphAttributes.normal,Se=!!j.morphAttributes.color,Ae=Jr;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ae=x.toneMapping);let ln=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ce=ln!==void 0?ln.length:0,$t=xt.get(Q),fr=p.state.lights;if(st===!0&&(Et===!0||A!==M)){let yi=A===M&&Q.id===b;ht.setState(Q,A,yi)}let Re=!1;Q.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==fr.state.version||$t.outputColorSpace!==It||G.isBatchedMesh&&$t.batching===!1||!G.isBatchedMesh&&$t.batching===!0||G.isBatchedMesh&&$t.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&$t.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&$t.instancing===!1||!G.isInstancedMesh&&$t.instancing===!0||G.isSkinnedMesh&&$t.skinning===!1||!G.isSkinnedMesh&&$t.skinning===!0||G.isInstancedMesh&&$t.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&$t.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&$t.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&$t.instancingMorph===!1&&G.morphTexture!==null||$t.envMap!==Ot||Q.fog===!0&&$t.fog!==_t||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ht.numPlanes||$t.numIntersection!==ht.numIntersection)||$t.vertexAlphas!==ee||$t.vertexTangents!==ie||$t.morphTargets!==Vt||$t.morphNormals!==re||$t.morphColors!==Se||$t.toneMapping!==Ae||$t.morphTargetsCount!==Ce)&&(Re=!0):(Re=!0,$t.__version=Q.version);let Ui=$t.currentProgram;Re===!0&&(Ui=we(Q,V,G));let ao=!1,li=!1,ba=!1,He=Ui.getUniforms(),Zi=$t.uniforms;if(ft.useProgram(Ui.program)&&(ao=!0,li=!0,ba=!0),Q.id!==b&&(b=Q.id,li=!0),ao||M!==A){ft.buffers.depth.getReversed()?(lt.copy(A.projectionMatrix),Zv(lt),Jv(lt),He.setValue(P,"projectionMatrix",lt)):He.setValue(P,"projectionMatrix",A.projectionMatrix),He.setValue(P,"viewMatrix",A.matrixWorldInverse);let Br=He.map.cameraPosition;Br!==void 0&&Br.setValue(P,Nt.setFromMatrixPosition(A.matrixWorld)),F.logarithmicDepthBuffer&&He.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&He.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,li=!0,ba=!0)}if(G.isSkinnedMesh){He.setOptional(P,G,"bindMatrix"),He.setOptional(P,G,"bindMatrixInverse");let yi=G.skeleton;yi&&(yi.boneTexture===null&&yi.computeBoneTexture(),He.setValue(P,"boneTexture",yi.boneTexture,R))}G.isBatchedMesh&&(He.setOptional(P,G,"batchingTexture"),He.setValue(P,"batchingTexture",G._matricesTexture,R),He.setOptional(P,G,"batchingIdTexture"),He.setValue(P,"batchingIdTexture",G._indirectTexture,R),He.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&He.setValue(P,"batchingColorTexture",G._colorsTexture,R));let Sa=j.morphAttributes;if((Sa.position!==void 0||Sa.normal!==void 0||Sa.color!==void 0)&&zt.update(G,j,Ui),(li||$t.receiveShadow!==G.receiveShadow)&&($t.receiveShadow=G.receiveShadow,He.setValue(P,"receiveShadow",G.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Zi.envMap.value=Ot,Zi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&V.environment!==null&&(Zi.envMapIntensity.value=V.environmentIntensity),li&&(He.setValue(P,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&le(Zi,ba),_t&&Q.fog===!0&&vt.refreshFogUniforms(Zi,_t),vt.refreshMaterialUniforms(Zi,Q,J,tt,p.state.transmissionRenderTarget[A.id]),Do.upload(P,Ee($t),Zi,R)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Do.upload(P,Ee($t),Zi,R),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&He.setValue(P,"center",G.center),He.setValue(P,"modelViewMatrix",G.modelViewMatrix),He.setValue(P,"normalMatrix",G.normalMatrix),He.setValue(P,"modelMatrix",G.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let yi=Q.uniformsGroups;for(let Br=0,kr=yi.length;Br<kr;Br++){let xm=yi[Br];O.update(xm,Ui),O.bind(xm,Ui)}}return Ui}function le(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Xe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,V,j){xt.get(A.texture).__webglTexture=V,xt.get(A.depthTexture).__webglTexture=j;let Q=xt.get(A);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,V){let j=xt.get(A);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,j=0){C=A,w=V,S=j;let Q=!0,G=null,_t=!1,St=!1;if(A){let Ot=xt.get(A);if(Ot.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(P.FRAMEBUFFER,null),Q=!1;else if(Ot.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Ot.__hasExternalTextures)R.rebindTextures(A,xt.get(A.texture).__webglTexture,xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Vt=A.depthTexture;if(Ot.__boundDepthTexture!==Vt){if(Vt!==null&&xt.has(Vt)&&(A.width!==Vt.image.width||A.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let ee=A.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(St=!0);let ie=xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ie[V])?G=ie[V][j]:G=ie[V],_t=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?G=xt.get(A).__webglMultisampledFramebuffer:Array.isArray(ie)?G=ie[j]:G=ie,L.copy(A.viewport),N.copy(A.scissor),z=A.scissorTest}else L.copy(pt).multiplyScalar(J).floor(),N.copy(Ft).multiplyScalar(J).floor(),z=te;if(ft.bindFramebuffer(P.FRAMEBUFFER,G)&&Q&&ft.drawBuffers(A,G),ft.viewport(L),ft.scissor(N),ft.setScissorTest(z),_t){let Ot=xt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ot.__webglTexture,j)}else if(St){let Ot=xt.get(A.texture),ee=V||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ot.__webglTexture,j||0,ee)}b=-1},this.readRenderTargetPixels=function(A,V,j,Q,G,_t,St){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It){ft.bindFramebuffer(P.FRAMEBUFFER,It);try{let Ot=A.texture,ee=Ot.format,ie=Ot.type;if(!F.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Q&&j>=0&&j<=A.height-G&&P.readPixels(V,j,Q,G,Qt.convert(ee),Qt.convert(ie),_t)}finally{let Ot=C!==null?xt.get(C).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,V,j,Q,G,_t,St){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(It=It[St]),It){let Ot=A.texture,ee=Ot.format,ie=Ot.type;if(!F.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=A.width-Q&&j>=0&&j<=A.height-G){ft.bindFramebuffer(P.FRAMEBUFFER,It);let Vt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.bufferData(P.PIXEL_PACK_BUFFER,_t.byteLength,P.STREAM_READ),P.readPixels(V,j,Q,G,Qt.convert(ee),Qt.convert(ie),0);let re=C!==null?xt.get(C).__webglFramebuffer:null;ft.bindFramebuffer(P.FRAMEBUFFER,re);let Se=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await $v(P,Se,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Vt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,_t),P.deleteBuffer(Vt),P.deleteSync(Se),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,V=null,j=0){A.isTexture!==!0&&(Da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,A=arguments[1]);let Q=Math.pow(2,-j),G=Math.floor(A.image.width*Q),_t=Math.floor(A.image.height*Q),St=V!==null?V.x:0,It=V!==null?V.y:0;R.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,j,0,0,St,It,G,_t),ft.unbindTexture()},this.copyTextureToTexture=function(A,V,j=null,Q=null,G=0){A.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,A=arguments[1],V=arguments[2],G=arguments[3]||0,j=null);let _t,St,It,Ot,ee,ie,Vt,re,Se,Ae=A.isCompressedTexture?A.mipmaps[G]:A.image;j!==null?(_t=j.max.x-j.min.x,St=j.max.y-j.min.y,It=j.isBox3?j.max.z-j.min.z:1,Ot=j.min.x,ee=j.min.y,ie=j.isBox3?j.min.z:0):(_t=Ae.width,St=Ae.height,It=Ae.depth||1,Ot=0,ee=0,ie=0),Q!==null?(Vt=Q.x,re=Q.y,Se=Q.z):(Vt=0,re=0,Se=0);let ln=Qt.convert(V.format),Ce=Qt.convert(V.type),$t;V.isData3DTexture?(R.setTexture3D(V,0),$t=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(R.setTexture2DArray(V,0),$t=P.TEXTURE_2D_ARRAY):(R.setTexture2D(V,0),$t=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let fr=P.getParameter(P.UNPACK_ROW_LENGTH),Re=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ui=P.getParameter(P.UNPACK_SKIP_PIXELS),ao=P.getParameter(P.UNPACK_SKIP_ROWS),li=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ae.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ae.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ot),P.pixelStorei(P.UNPACK_SKIP_ROWS,ee),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ie);let ba=A.isDataArrayTexture||A.isData3DTexture,He=V.isDataArrayTexture||V.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Zi=xt.get(A),Sa=xt.get(V),yi=xt.get(Zi.__renderTarget),Br=xt.get(Sa.__renderTarget);ft.bindFramebuffer(P.READ_FRAMEBUFFER,yi.__webglFramebuffer),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,Br.__webglFramebuffer);for(let kr=0;kr<It;kr++)ba&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(A).__webglTexture,G,ie+kr),A.isDepthTexture?(He&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(V).__webglTexture,G,Se+kr),P.blitFramebuffer(Ot,ee,_t,St,Vt,re,_t,St,P.DEPTH_BUFFER_BIT,P.NEAREST)):He?P.copyTexSubImage3D($t,G,Vt,re,Se+kr,Ot,ee,_t,St):P.copyTexSubImage2D($t,G,Vt,re,Se+kr,Ot,ee,_t,St);ft.bindFramebuffer(P.READ_FRAMEBUFFER,null),ft.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else He?A.isDataTexture||A.isData3DTexture?P.texSubImage3D($t,G,Vt,re,Se,_t,St,It,ln,Ce,Ae.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D($t,G,Vt,re,Se,_t,St,It,ln,Ae.data):P.texSubImage3D($t,G,Vt,re,Se,_t,St,It,ln,Ce,Ae):A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,G,Vt,re,_t,St,ln,Ce,Ae.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,G,Vt,re,Ae.width,Ae.height,ln,Ae.data):P.texSubImage2D(P.TEXTURE_2D,G,Vt,re,_t,St,ln,Ce,Ae);P.pixelStorei(P.UNPACK_ROW_LENGTH,fr),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Re),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ui),P.pixelStorei(P.UNPACK_SKIP_ROWS,ao),P.pixelStorei(P.UNPACK_SKIP_IMAGES,li),G===0&&V.generateMipmaps&&P.generateMipmap($t),ft.unbindTexture()},this.copyTextureToTexture3D=function(A,V,j=null,Q=null,G=0){return A.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Q=arguments[1]||null,A=arguments[2],V=arguments[3],G=arguments[4]||0),Da('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,V,j,Q,G)},this.initRenderTarget=function(A){xt.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),ft.unbindTexture()},this.resetState=function(){w=0,S=0,C=null,ft.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Fc=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},kn=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},zc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=If,this.updateRanges=[],this.version=0,this.uuid=Mr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new U,Ga=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ki(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ki(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ki(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ki(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ki(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),i=Ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wa=class extends wr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},So,Ca=new U,wo=new U,To=new U,Eo=new ot,Ra=new ot,j0=new Pe,fc=new U,Pa=new U,dc=new U,_0=new ot,kh=new ot,x0=new ot,Bc=class extends en{constructor(t=new Wa){if(super(),this.isSprite=!0,this.type="Sprite",So===void 0){So=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zc(e,5);So.setIndex([0,1,2,0,2,3]),So.setAttribute("position",new Ga(n,3,0,!1)),So.setAttribute("uv",new Ga(n,2,3,!1))}this.geometry=So,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wo.setFromMatrixScale(this.matrixWorld),j0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),To.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wo.multiplyScalar(-To.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;pc(fc.set(-.5,-.5,0),To,o,wo,i,s),pc(Pa.set(.5,-.5,0),To,o,wo,i,s),pc(dc.set(.5,.5,0),To,o,wo,i,s),_0.set(0,0),kh.set(1,0),x0.set(1,1);let a=t.ray.intersectTriangle(fc,Pa,dc,!1,Ca);if(a===null&&(pc(Pa.set(-.5,.5,0),To,o,wo,i,s),kh.set(0,1),a=t.ray.intersectTriangle(fc,dc,Pa,!1,Ca),a===null))return;let l=t.ray.origin.distanceTo(Ca);l<t.near||l>t.far||e.push({distance:l,point:Ca.clone(),uv:$r.getInterpolation(Ca,fc,Pa,dc,_0,kh,x0,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pc(r,t,e,n,i,s){Eo.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(Ra.x=s*Eo.x-i*Eo.y,Ra.y=i*Eo.x+s*Eo.y):Ra.copy(Eo),r.copy(t),r.x+=Ra.x,r.y+=Ra.y,r.applyMatrix4(j0)}var es=class extends Qn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=fi,u=fi,d,f){super(null,o,a,l,c,u,i,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xa=class extends Ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ao=new Pe,v0=new Pe,mc=[],y0=new di,WS=new Pe,Ia=new se,La=new ei,Tr=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,WS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ao),y0.copy(t.boundingBox).applyMatrix4(Ao),this.boundingBox.union(y0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ao),La.copy(t.boundingSphere).applyMatrix4(Ao),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(n),t.ray.intersectsSphere(La)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ao),v0.multiplyMatrices(n,Ao),Ia.matrixWorld=v0,Ia.raycast(t,mc);for(let o=0,a=mc.length;o<a;o++){let l=mc[o];l.instanceId=s,l.object=this,e.push(l)}mc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(i*this.count),i,this.count,Ed,Si));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Er=class extends Qn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],f=n[i+1]-u,h=(o-u)/f;return(i+h)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ot:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,i=[],s=[],o=[],a=new U,l=new Pe;for(let h=0;h<=t;h++){let g=h/t;i[h]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(i[h-1],i[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(vn(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(i[h],s[h])}if(e===!0){let h=Math.acos(vn(s[0].dot(s[t]),-1,1));h/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],h*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qa=class extends wi{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$f=class extends qa{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ld(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,i(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var gc=new U,Vh=new Ld,Hh=new Ld,Gh=new Ld,Zf=class extends wi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(gc.subVectors(i[0],i[1]).add(i[0]),c=gc);let d=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(gc.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=gc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Vh.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,_,m),Hh.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,_,m),Gh.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Hh.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Gh.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Vh.calc(l),Hh.calc(l),Gh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function M0(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function XS(r,t){let e=1-r;return e*e*t}function qS(r,t){return 2*(1-r)*r*t}function YS(r,t){return r*r*t}function Oa(r,t,e,n){return XS(r,t)+qS(r,e)+YS(r,n)}function $S(r,t){let e=1-r;return e*e*e*t}function ZS(r,t){let e=1-r;return 3*e*e*r*t}function JS(r,t){return 3*(1-r)*r*r*t}function KS(r,t){return r*r*r*t}function Fa(r,t,e,n,i){return $S(r,t)+ZS(r,e)+JS(r,n)+KS(r,i)}var kc=class extends wi{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Fa(t,i.x,s.x,o.x,a.x),Fa(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jf=class extends wi{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Fa(t,i.x,s.x,o.x,a.x),Fa(t,i.y,s.y,o.y,a.y),Fa(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vc=class extends wi{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kf=class extends wi{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends wi{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Oa(t,i.x,s.x,o.x),Oa(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jf=class extends wi{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(Oa(t,i.x,s.x,o.x),Oa(t,i.y,s.y,o.y),Oa(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gc=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(M0(a,l.x,c.x,u.x,d.x),M0(a,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},Qf=Object.freeze({__proto__:null,ArcCurve:$f,CatmullRomCurve3:Zf,CubicBezierCurve:kc,CubicBezierCurve3:Jf,EllipseCurve:qa,LineCurve:Vc,LineCurve3:Kf,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:jf,SplineCurve:Gc}),td=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Qf[i.type]().fromJSON(i))}return this}},Wc=class extends td{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Vc(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Hc(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new kc(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Gc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new qa(t,e,n,i,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ho=class r extends Be{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=vn(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,d=new U,f=new ot,h=new U,g=new U,_=new U,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,h.x=p*1,h.y=-m,h.z=p*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(g)}for(let y=0;y<=e;y++){let v=n+y*u*i,x=Math.sin(v),E=Math.cos(v);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*x,d.y=t[w].y,d.z=t[w].x*E,o.push(d.x,d.y,d.z),f.x=y/e,f.y=w/(t.length-1),a.push(f.x,f.y);let S=l[3*w+0]*x,C=l[3*w+1],b=l[3*w+0]*E;c.push(S,C,b)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let x=v+y*t.length,E=x,w=x+t.length,S=x+t.length+1,C=x+1;s.push(E,w,C),s.push(S,C,w)}this.setIndex(s),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Xc=class r extends Be{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new U,u=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let h=n+d/e*i;c.x=t*Math.cos(h),c.y=t*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Go=class r extends Be{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],d=[],f=[],h=[],g=0,_=[],m=n/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(f,3)),this.setAttribute("uv",new ue(h,2));function y(){let x=new U,E=new U,w=0,S=(e-t)/n;for(let C=0;C<=s;C++){let b=[],M=C/s,L=M*(e-t)+t;for(let N=0;N<=i;N++){let z=N/i,H=z*l+a,Z=Math.sin(H),X=Math.cos(H);E.x=L*Z,E.y=-M*n+m,E.z=L*X,d.push(E.x,E.y,E.z),x.set(Z,S,X).normalize(),f.push(x.x,x.y,x.z),h.push(z,1-M),b.push(g++)}_.push(b)}for(let C=0;C<i;C++)for(let b=0;b<s;b++){let M=_[b][C],L=_[b+1][C],N=_[b+1][C+1],z=_[b][C+1];(t>0||b!==0)&&(u.push(M,L,z),w+=3),(e>0||b!==s-1)&&(u.push(L,N,z),w+=3)}c.addGroup(p,w,0),p+=w}function v(x){let E=g,w=new ot,S=new U,C=0,b=x===!0?t:e,M=x===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,m*M,0),f.push(0,M,0),h.push(.5,.5),g++;let L=g;for(let N=0;N<=i;N++){let H=N/i*l+a,Z=Math.cos(H),X=Math.sin(H);S.x=b*X,S.y=m*M,S.z=b*Z,d.push(S.x,S.y,S.z),f.push(0,M,0),w.x=Z*.5+.5,w.y=X*.5*M+.5,h.push(w.x,w.y),g++}for(let N=0;N<i;N++){let z=E+N,H=L+N;x===!0?u.push(H,H+1,z):u.push(H+1,H,z),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ed=class r extends Be{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new ue(s,3)),this.setAttribute("normal",new ue(s.slice(),3)),this.setAttribute("uv",new ue(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new U,x=new U,E=new U;for(let w=0;w<e.length;w+=3)h(e[w+0],v),h(e[w+1],x),h(e[w+2],E),l(v,x,E,y)}function l(y,v,x,E){let w=E+1,S=[];for(let C=0;C<=w;C++){S[C]=[];let b=y.clone().lerp(x,C/w),M=v.clone().lerp(x,C/w),L=w-C;for(let N=0;N<=L;N++)N===0&&C===w?S[C][N]=b:S[C][N]=b.clone().lerp(M,N/L)}for(let C=0;C<w;C++)for(let b=0;b<2*(w-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(S[C][M+1]),f(S[C+1][M]),f(S[C][M])):(f(S[C][M+1]),f(S[C+1][M+1]),f(S[C+1][M]))}}function c(y){let v=new U;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(y),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function u(){let y=new U;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let x=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(x,1-E)}g(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],x=o[y+2],E=o[y+4],w=Math.max(v,x,E),S=Math.min(v,x,E);w>.9&&S<.1&&(v<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function h(y,v){let x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let y=new U,v=new U,x=new U,E=new U,w=new ot,S=new ot,C=new ot;for(let b=0,M=0;b<s.length;b+=9,M+=6){y.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),w.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),E.copy(y).add(v).add(x).divideScalar(3);let L=m(E);_(w,M+0,y,L),_(S,M+2,v,L),_(C,M+4,x,L)}}function _(y,v,x,E){E<0&&y.x===1&&(o[v]=y.x-1),x.x===0&&x.z===0&&(o[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Wo=class extends Wc{constructor(t){super(t),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Wc().fromJSON(i))}return this}},jS={triangulate:function(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Q0(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,u,d,f,h;if(n&&(s=iw(r,t,s,e)),r.length>80*e){a=c=r[0],l=u=r[1];for(let g=e;g<i;g+=e)d=r[g],f=r[g+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>u&&(u=f);h=Math.max(c-a,u-l),h=h!==0?32767/h:0}return Ya(s,o,e,a,l,h,0),o}};function Q0(r,t,e,n,i){let s,o;if(i===pw(r,t,e,n)>0)for(s=t;s<e;s+=n)o=b0(s,r[s],r[s+1],o);else for(s=e-n;s>=t;s-=n)o=b0(s,r[s],r[s+1],o);return o&&tu(o,o.next)&&(Za(o),o=o.next),o}function Rs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(tu(e,e.next)||Je(e.prev,e,e.next)===0)){if(Za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ya(r,t,e,n,i,s,o){if(!r)return;!o&&s&&lw(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?tw(r,n,i,s):QS(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Za(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=ew(Rs(r),t,e),Ya(r,t,e,n,i,s,2)):o===2&&nw(r,t,e,n,i,s):Ya(Rs(r),t,e,n,i,s,1);break}}}function QS(r){let t=r.prev,e=r,n=r.next;if(Je(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=i<s?i<o?i:o:s<o?s:o,d=a<l?a<c?a:c:l<c?l:c,f=i>s?i>o?i:o:s>o?s:o,h=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=h&&Ro(i,a,s,l,o,c,g.x,g.y)&&Je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tw(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Je(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,d=s.y,f=o.y,h=a<l?a<c?a:c:l<c?l:c,g=u<d?u<f?u:f:d<f?d:f,_=a>l?a>c?a:c:l>c?l:c,m=u>d?u>f?u:f:d>f?d:f,p=nd(h,g,t,e,n),y=nd(_,m,t,e,n),v=r.prevZ,x=r.nextZ;for(;v&&v.z>=p&&x&&x.z<=y;){if(v.x>=h&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ro(a,u,l,d,c,f,v.x,v.y)&&Je(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=h&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ro(a,u,l,d,c,f,x.x,x.y)&&Je(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=h&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ro(a,u,l,d,c,f,v.x,v.y)&&Je(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=h&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Ro(a,u,l,d,c,f,x.x,x.y)&&Je(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ew(r,t,e){let n=r;do{let i=n.prev,s=n.next.next;!tu(i,s)&&tg(i,n,n.next,s)&&$a(i,s)&&$a(s,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(s.i/e|0),Za(n),Za(n.next),n=r=s),n=n.next}while(n!==r);return Rs(n)}function nw(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hw(o,a)){let l=eg(o,a);o=Rs(o,o.next),l=Rs(l,l.next),Ya(o,t,e,n,i,s,0),Ya(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function iw(r,t,e,n){let i=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Q0(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(uw(c));for(i.sort(rw),s=0;s<i.length;s++)e=sw(i[s],e);return e}function rw(r,t){return r.x-t.x}function sw(r,t){let e=ow(r,t);if(!e)return t;let n=eg(e,r);return Rs(n,n.next),Rs(e,e.next)}function ow(r,t){let e=t,n=-1/0,i,s=r.x,o=r.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===s))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,d;e=i;do s>=e.x&&e.x>=l&&s!==e.x&&Ro(o<c?s:n,o,l,c,o<c?n:s,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(s-e.x),$a(e,r)&&(d<u||d===u&&(e.x>i.x||e.x===i.x&&aw(i,e)))&&(i=e,u=d)),e=e.next;while(e!==a);return i}function aw(r,t){return Je(r.prev,r,t.prev)<0&&Je(t.next,r,r.next)<0}function lw(r,t,e,n){let i=r;do i.z===0&&(i.z=nd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,cw(i)}function cw(r){let t,e,n,i,s,o,a,l,c=1;do{for(e=r,r=null,s=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;e=n}s.nextZ=null,c*=2}while(o>1);return r}function nd(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function uw(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ro(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function hw(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!fw(r,t)&&($a(r,t)&&$a(t,r)&&dw(r,t)&&(Je(r.prev,r,t.prev)||Je(r,t.prev,t))||tu(r,t)&&Je(r.prev,r,r.next)>0&&Je(t.prev,t,t.next)>0)}function Je(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function tu(r,t){return r.x===t.x&&r.y===t.y}function tg(r,t,e,n){let i=xc(Je(r,t,e)),s=xc(Je(r,t,n)),o=xc(Je(e,n,r)),a=xc(Je(e,n,t));return!!(i!==s&&o!==a||i===0&&_c(r,e,t)||s===0&&_c(r,n,t)||o===0&&_c(e,r,n)||a===0&&_c(e,t,n))}function _c(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function xc(r){return r>0?1:r<0?-1:0}function fw(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&tg(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function $a(r,t){return Je(r.prev,r,r.next)<0?Je(r,t,r.next)>=0&&Je(r,r.prev,t)>=0:Je(r,t,r.prev)<0||Je(r,r.next,t)<0}function dw(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function eg(r,t){let e=new id(r.i,r.x,r.y),n=new id(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function b0(r,t,e,n){let i=new id(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Za(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function id(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pw(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Kr=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];S0(t),w0(n,t);let o=t.length;e.forEach(S0);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,w0(n,e[l]);let a=jS.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function S0(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function w0(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var qc=class r extends Be{constructor(t=new Wo([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ue(i,3)),this.setAttribute("uv",new ue(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:mw,v,x=!1,E,w,S,C;p&&(v=p.getSpacedPoints(u),x=!0,f=!1,E=p.computeFrenetFrames(u,!1),w=new U,S=new U,C=new U),f||(m=0,h=0,g=0,_=0);let b=a.extractPoints(c),M=b.shape,L=b.holes;if(!Kr.isClockWise(M)){M=M.reverse();for(let B=0,k=L.length;B<k;B++){let P=L[B];Kr.isClockWise(P)&&(L[B]=P.reverse())}}let z=Kr.triangulateShape(M,L),H=M;for(let B=0,k=L.length;B<k;B++){let P=L[B];M=M.concat(P)}function Z(B,k,P){return k||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(k,P)}let X=M.length,tt=z.length;function J(B,k,P){let mt,rt,F,ft=B.x-k.x,Ut=B.y-k.y,xt=P.x-B.x,R=P.y-B.y,T=ft*ft+Ut*Ut,q=ft*R-Ut*xt;if(Math.abs(q)>Number.EPSILON){let Y=Math.sqrt(T),$=Math.sqrt(xt*xt+R*R),et=k.x-Ut/Y,wt=k.y+ft/Y,vt=P.x-R/$,At=P.y+xt/$,qt=((vt-et)*R-(At-wt)*xt)/(ft*R-Ut*xt);mt=et+ft*qt-B.x,rt=wt+Ut*qt-B.y;let ht=mt*mt+rt*rt;if(ht<=2)return new ot(mt,rt);F=Math.sqrt(ht/2)}else{let Y=!1;ft>Number.EPSILON?xt>Number.EPSILON&&(Y=!0):ft<-Number.EPSILON?xt<-Number.EPSILON&&(Y=!0):Math.sign(Ut)===Math.sign(R)&&(Y=!0),Y?(mt=-Ut,rt=ft,F=Math.sqrt(T)):(mt=ft,rt=Ut,F=Math.sqrt(T/2))}return new ot(mt/F,rt/F)}let at=[];for(let B=0,k=H.length,P=k-1,mt=B+1;B<k;B++,P++,mt++)P===k&&(P=0),mt===k&&(mt=0),at[B]=J(H[B],H[P],H[mt]);let D=[],pt,Ft=at.concat();for(let B=0,k=L.length;B<k;B++){let P=L[B];pt=[];for(let mt=0,rt=P.length,F=rt-1,ft=mt+1;mt<rt;mt++,F++,ft++)F===rt&&(F=0),ft===rt&&(ft=0),pt[mt]=J(P[mt],P[F],P[ft]);D.push(pt),Ft=Ft.concat(pt)}for(let B=0;B<m;B++){let k=B/m,P=h*Math.cos(k*Math.PI/2),mt=g*Math.sin(k*Math.PI/2)+_;for(let rt=0,F=H.length;rt<F;rt++){let ft=Z(H[rt],at[rt],mt);lt(ft.x,ft.y,-P)}for(let rt=0,F=L.length;rt<F;rt++){let ft=L[rt];pt=D[rt];for(let Ut=0,xt=ft.length;Ut<xt;Ut++){let R=Z(ft[Ut],pt[Ut],mt);lt(R.x,R.y,-P)}}}let te=g+_;for(let B=0;B<X;B++){let k=f?Z(M[B],Ft[B],te):M[B];x?(S.copy(E.normals[0]).multiplyScalar(k.x),w.copy(E.binormals[0]).multiplyScalar(k.y),C.copy(v[0]).add(S).add(w),lt(C.x,C.y,C.z)):lt(k.x,k.y,0)}for(let B=1;B<=u;B++)for(let k=0;k<X;k++){let P=f?Z(M[k],Ft[k],te):M[k];x?(S.copy(E.normals[B]).multiplyScalar(P.x),w.copy(E.binormals[B]).multiplyScalar(P.y),C.copy(v[B]).add(S).add(w),lt(C.x,C.y,C.z)):lt(P.x,P.y,d/u*B)}for(let B=m-1;B>=0;B--){let k=B/m,P=h*Math.cos(k*Math.PI/2),mt=g*Math.sin(k*Math.PI/2)+_;for(let rt=0,F=H.length;rt<F;rt++){let ft=Z(H[rt],at[rt],mt);lt(ft.x,ft.y,d+P)}for(let rt=0,F=L.length;rt<F;rt++){let ft=L[rt];pt=D[rt];for(let Ut=0,xt=ft.length;Ut<xt;Ut++){let R=Z(ft[Ut],pt[Ut],mt);x?lt(R.x,R.y+v[u-1].y,v[u-1].x+P):lt(R.x,R.y,d+P)}}}nt(),st();function nt(){let B=i.length/3;if(f){let k=0,P=X*k;for(let mt=0;mt<tt;mt++){let rt=z[mt];Tt(rt[2]+P,rt[1]+P,rt[0]+P)}k=u+m*2,P=X*k;for(let mt=0;mt<tt;mt++){let rt=z[mt];Tt(rt[0]+P,rt[1]+P,rt[2]+P)}}else{for(let k=0;k<tt;k++){let P=z[k];Tt(P[2],P[1],P[0])}for(let k=0;k<tt;k++){let P=z[k];Tt(P[0]+X*u,P[1]+X*u,P[2]+X*u)}}n.addGroup(B,i.length/3-B,0)}function st(){let B=i.length/3,k=0;Et(H,k),k+=H.length;for(let P=0,mt=L.length;P<mt;P++){let rt=L[P];Et(rt,k),k+=rt.length}n.addGroup(B,i.length/3-B,1)}function Et(B,k){let P=B.length;for(;--P>=0;){let mt=P,rt=P-1;rt<0&&(rt=B.length-1);for(let F=0,ft=u+m*2;F<ft;F++){let Ut=X*F,xt=X*(F+1),R=k+mt+Ut,T=k+rt+Ut,q=k+rt+xt,Y=k+mt+xt;Nt(R,T,q,Y)}}}function lt(B,k,P){l.push(B),l.push(k),l.push(P)}function Tt(B,k,P){K(B),K(k),K(P);let mt=i.length/3,rt=y.generateTopUV(n,i,mt-3,mt-2,mt-1);ut(rt[0]),ut(rt[1]),ut(rt[2])}function Nt(B,k,P,mt){K(B),K(k),K(mt),K(k),K(P),K(mt);let rt=i.length/3,F=y.generateSideWallUV(n,i,rt-6,rt-3,rt-2,rt-1);ut(F[0]),ut(F[1]),ut(F[3]),ut(F[1]),ut(F[2]),ut(F[3])}function K(B){i.push(l[B*3+0]),i.push(l[B*3+1]),i.push(l[B*3+2])}function ut(B){s.push(B.x),s.push(B.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gw(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Qf[i.type]().fromJSON(i)),new r(n,t.options)}},mw={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new ot(s,o),new ot(a,l),new ot(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],f=t[i*3],h=t[i*3+1],g=t[i*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-d),new ot(f,1-g),new ot(_,1-p)]:[new ot(a,1-l),new ot(u,1-d),new ot(h,1-g),new ot(m,1-p)]}};function gw(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Yc=class r extends ed{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var $c=class r extends Be{constructor(t=new Wo([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ue(i,3)),this.setAttribute("normal",new ue(s,3)),this.setAttribute("uv",new ue(o,2));function c(u){let d=i.length/3,f=u.extractPoints(e),h=f.shape,g=f.holes;Kr.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Kr.isClockWise(y)===!0&&(g[m]=y.reverse())}let _=Kr.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];h=h.concat(y)}for(let m=0,p=h.length;m<p;m++){let y=h[m];i.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){let y=_[m],v=y[0]+d,x=y[1]+d,E=y[2]+d;n.push(v,x,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _w(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function _w(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var ns=class r extends Be{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new U,f=new U,h=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let w=E/e;d.x=-t*Math.cos(i+w*s)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(i+w*s)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(w+x,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=u[p][y+1],x=u[p][y],E=u[p+1][y],w=u[p+1][y+1];(p!==0||o>0)&&h.push(v,x,w),(p!==n-1||l<Math.PI)&&h.push(x,E,w)}this.setIndex(h),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ps=class r extends Be{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new U,d=new U,f=new U;for(let h=0;h<=n;h++)for(let g=0;g<=i;g++){let _=g/i*s,m=h/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=i;g++){let _=(i+1)*h+g-1,m=(i+1)*(h-1)+g-1,p=(i+1)*(h-1)+g,y=(i+1)*h+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var tr=class extends wr{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Bt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Ja=class extends wr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=V0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bi=class extends Ja{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function vc(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function xw(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Xo=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rd=class extends Xo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sm,endingEnd:Sm}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case wm:s=t,a=2*e-n;break;case Tm:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wm:o=t,l=2*n-e;break;case Tm:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,v=(-1-h)*m+(1.5+h)*_+.5*g,x=h*m-h*_;for(let E=0;E!==a;++E)s[E]=p*o[u+E]+y*o[c+E]+v*o[l+E]+x*o[d+E];return s}},sd=class extends Xo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},od=class extends Xo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ki=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vc(e,this.TimeBufferType),this.values=vc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vc(t.times,Array),values:vc(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new od(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tc:e=this.InterpolantFactoryMethodDiscrete;break;case Pf:e=this.InterpolantFactoryMethodLinear;break;case hh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tc;case this.InterpolantFactoryMethodLinear:return Pf;case this.InterpolantFactoryMethodSmooth:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&xw(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hh,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,f=d-n,h=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[f+g]||_!==e[h+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)e[f+h]=e[d+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=Pf;var Is=class extends ki{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Tc;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends ki{};ad.prototype.ValueTypeName="color";var ld=class extends ki{};ld.prototype.ValueTypeName="number";var cd=class extends Xo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)ji.slerpFlat(s,0,o,c-a,o,c,l);return s}},Zc=class extends ki{InterpolantFactoryMethodLinear(t){return new cd(this.times,this.values,this.getValueSize(),t)}};Zc.prototype.ValueTypeName="quaternion";Zc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends ki{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Tc;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ud=class extends ki{};ud.prototype.ValueTypeName="vector";var hd=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],g=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},vw=new hd,fd=class{constructor(t){this.manager=t!==void 0?t:vw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fd.DEFAULT_MATERIAL_NAME="__DEFAULT";var dd=class extends en{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Wh=new Pe,T0=new U,E0=new U,pd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;T0.setFromMatrixPosition(t.matrixWorld),e.position.copy(T0),E0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(E0),e.updateMatrixWorld(),Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var md=class extends pd{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends dd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new md}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Dd="\\[\\]\\.:\\/",yw=new RegExp("["+Dd+"]","g"),Ud="[^"+Dd+"]",Mw="[^"+Dd.replace("\\.","")+"]",bw=/((?:WC+[\/:])*)/.source.replace("WC",Ud),Sw=/(WCOD+)?/.source.replace("WCOD",Mw),ww=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ud),Tw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ud),Ew=new RegExp("^"+bw+Sw+ww+Tw+"$"),Aw=["material","materials","bones","map"],gd=class{constructor(t,e,n){let i=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yw,"")}static parseTrackName(t){let e=Ew.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Aw.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=gd;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DA=new Float32Array(1);var A0=new Pe,qo=class{constructor(t,e,n=0,i=1/0){this.ray=new Ic(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return A0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(A0),this}intersectObject(t,e=!0,n=[]){return _d(t,this,n,e),n.sort(C0),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)_d(t[i],this,n,e);return n.sort(C0),n}};function C0(r,t){return r.distance-t.distance}function _d(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)_d(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Cr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function cg(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Jo={duration:.5,overwrite:!1,delay:0},Qd,Pn,$e,Ei=1e8,ke=1/Ei,Hd=Math.PI*2,Cw=Hd/4,Rw=0,ug=Math.sqrt,Pw=Math.cos,Iw=Math.sin,mn=function(t){return typeof t=="string"},nn=function(t){return typeof t=="function"},Pr=function(t){return typeof t=="number"},uu=function(t){return typeof t>"u"},ir=function(t){return typeof t=="object"},ri=function(t){return t!==!1},tp=function(){return typeof window<"u"},eu=function(t){return nn(t)||mn(t)},hg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},In=Array.isArray,Gd=/(?:-?\.?\d|\.)+/gi,ep=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Fs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Nd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,np=/[+-]=-?[.\d]+/,fg=/[^,'"\[\]\s]+/gi,Lw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ke,er,Wd,ip,gi={},su={},dg,pg=function(t){return(su=Os(t,gi))&&Ln},hu=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},nl=function(t,e){return!e&&console.warn(t)},mg=function(t,e){return t&&(gi[t]=e)&&su&&(su[t]=e)||gi},il=function(){return 0},Dw={suppressEvents:!0,isStart:!0,kill:!1},nu={suppressEvents:!0,kill:!1},Uw={suppressEvents:!0},rp={},rs=[],Xd={},gg,ni={},Od={},ng=30,iu=[],sp="",op=function(t){var e=t[0],n,i;if(ir(e)||nn(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=iu.length;i--&&!iu[i].targetTest(e););n=iu[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new cp(t[i],n)))||t.splice(i,1);return t},ss=function(t){return t._gsap||op(Ai(t))[0]._gsap},ap=function(t,e,n){return(n=t[e])&&nn(n)?t[e]():uu(n)&&t.getAttribute&&t.getAttribute(e)||n},Vn=function(t,e){return(t=t.split(",")).forEach(e)||t},rn=function(t){return Math.round(t*1e5)/1e5||0},yn=function(t){return Math.round(t*1e7)/1e7||0},zs=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Nw=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},ou=function(){var t=rs.length,e=rs.slice(0),n,i;for(Xd={},rs.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},_g=function(t,e,n,i){rs.length&&!Pn&&ou(),t.render(e,n,i||Pn&&e<0&&(t._initted||t._startAt)),rs.length&&!Pn&&ou()},xg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(fg).length<2?e:mn(t)?t.trim():t},vg=function(t){return t},Ci=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ow=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Os=function(t,e){for(var n in e)t[n]=e[n];return t},ig=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=ir(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},au=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Qa=function(t){var e=t.parent||Ke,n=t.keyframes?Ow(In(t.keyframes)):Ci;if(ri(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Fw=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},yg=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},fu=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},os=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Ds=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},zw=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},qd=function(t,e,n,i){return t._startAt&&(Pn?t._startAt.revert(nu):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Bw=function r(t){return!t||t._ts&&r(t.parent)},rg=function(t){return t._repeat?Ko(t._tTime,t=t.duration()+t._rDelay)*t:0},Ko=function(t,e){var n=Math.floor(t/=e);return t&&n===t?n-1:n},lu=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},du=function(t){return t._end=yn(t._start+(t._tDur/Math.abs(t._ts||t._rts||ke)||0))},pu=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=yn(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),du(t),n._dirty||Ds(n,t)),t},Mg=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=lu(t.rawTime(),e),(!e._dur||ol(0,e.totalDuration(),n)-e._tTime>ke)&&e.render(n,!0)),Ds(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ke}},nr=function(t,e,n,i){return e.parent&&os(e),e._start=yn((Pr(n)?n:n||t!==Ke?Ti(t,n,e):t._time)+e._delay),e._end=yn(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),yg(t,e,"_first","_last",t._sort?"_start":0),Yd(e)||(t._recent=e),i||Mg(t,e),t._ts<0&&pu(t,t._tTime),t},bg=function(t,e){return(gi.ScrollTrigger||hu("scrollTrigger",e))&&gi.ScrollTrigger.create(e,t)},Sg=function(t,e,n,i,s){if(fp(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Pn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&gg!==ii.frame)return rs.push(t),t._lazy=[s,i],1},kw=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Yd=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Vw=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&kw(t)&&!(!t._initted&&Yd(t))||(t._ts<0||t._dp._ts<0)&&!Yd(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=ol(0,t._tDur,e),u=Ko(l,a),t._yoyo&&u&1&&(o=1-o),u!==Ko(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Pn||i||t._zTime===ke||!e&&t._zTime){if(!t._initted&&Sg(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?ke:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&qd(t,e,n,!0),t._onUpdate&&!n&&mi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&mi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&os(t,1),!n&&!Pn&&(mi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Hw=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},jo=function(t,e,n,i){var s=t._repeat,o=yn(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:yn(o*(s+1)+t._rDelay*s):o,a>0&&!i&&pu(t,t._tTime=t._tDur*a),t.parent&&du(t),n||Ds(t.parent,t),t},sg=function(t){return t instanceof wn?Ds(t):jo(t,t._dur)},Gw={_start:0,endTime:il,totalDuration:il},Ti=function r(t,e,n){var i=t.labels,s=t._recent||Gw,o=t.duration()>=Ei?s.endTime(!1):t._dur,a,l,c;return mn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(In(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},tl=function(t,e,n){var i=Pr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ri(l.vars.inherit)&&l.parent;o.immediateRender=ri(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new an(e[0],o,e[s+1])},as=function(t,e){return t||t===0?e(t):e},ol=function(t,e,n){return n<t?t:n>e?e:n},Tn=function(t,e){return!mn(t)||!(e=Lw.exec(t))?"":e[1]},Ww=function(t,e,n){return as(n,function(i){return ol(t,e,i)})},$d=[].slice,wg=function(t,e){return t&&ir(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&ir(t[0]))&&!t.nodeType&&t!==er},Xw=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return mn(i)&&!e||wg(i,1)?(s=n).push.apply(s,Ai(i)):n.push(i)})||n},Ai=function(t,e,n){return $e&&!e&&$e.selector?$e.selector(t):mn(t)&&!n&&(Wd||!Qo())?$d.call((e||ip).querySelectorAll(t),0):In(t)?Xw(t,n):wg(t)?$d.call(t,0):t?[t]:[]},Zd=function(t){return t=Ai(t)[0]||nl("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ai(e,n.querySelectorAll?n:n===t?nl("Invalid scope")||ip.createElement("div"):t)}},Tg=function(t){return t.sort(function(){return .5-Math.random()})},Eg=function(t){if(nn(t))return t;var e=ir(t)?t:{each:t},n=Us(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,d=i;return mn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(f,h,g){var _=(g||e).length,m=o[_],p,y,v,x,E,w,S,C,b;if(!m){if(b=e.grid==="auto"?0:(e.grid||[1,Ei])[1],!b){for(S=-Ei;S<(S=g[b++].getBoundingClientRect().left)&&b<_;);b<_&&b--}for(m=o[_]=[],p=l?Math.min(b,_)*u-.5:i%b,y=b===Ei?0:l?_*d/b-.5:i/b|0,S=0,C=Ei,w=0;w<_;w++)v=w%b-p,x=y-(w/b|0),m[w]=E=c?Math.abs(c==="y"?x:v):ug(v*v+x*x),E>S&&(S=E),E<C&&(C=E);i==="random"&&Tg(m),m.max=S-C,m.min=C,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(b>_?_-1:c?c==="y"?_/b:b:Math.max(b,_/b))||0)*(i==="edges"?-1:1),m.b=_<0?s-_:s,m.u=Tn(e.amount||e.each)||0,n=n&&_<0?Ng(n):n}return _=(m[f]-m.min)/m.max||0,yn(m.b+(n?n(_):_)*m.v)+m.u}},Jd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=yn(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Pr(n)?0:Tn(n))}},Ag=function(t,e){var n=In(t),i,s;return!n&&ir(t)&&(i=n=t.radius||Ei,t.values?(t=Ai(t.values),(s=!Pr(t[0]))&&(i*=i)):t=Jd(t.increment)),as(e,n?nn(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ei,u=0,d=t.length,f,h;d--;)s?(f=t[d].x-a,h=t[d].y-l,f=f*f+h*h):f=Math.abs(t[d]-a),f<c&&(c=f,u=d);return u=!i||c<=i?t[u]:o,s||u===o||Pr(o)?u:u+Tn(o)}:Jd(t))},Cg=function(t,e,n,i){return as(In(t)?!e:n===!0?!!(n=0):!i,function(){return In(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},qw=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},Yw=function(t,e){return function(n){return t(parseFloat(n))+(e||Tn(n))}},$w=function(t,e,n){return Pg(t,e,0,1,n)},Rg=function(t,e,n){return as(n,function(i){return t[~~e(i)]})},Zw=function r(t,e,n){var i=e-t;return In(t)?Rg(t,r(0,t.length),e):as(n,function(s){return(i+(s-t)%i)%i+t})},Jw=function r(t,e,n){var i=e-t,s=i*2;return In(t)?Rg(t,r(0,t.length-1),e):as(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},ta=function(t){for(var e=0,n="",i,s,o,a;~(i=t.indexOf("random(",e));)o=t.indexOf(")",i),a=t.charAt(i+7)==="[",s=t.substr(i+7,o-i-7).match(a?fg:Gd),n+=t.substr(e,i-e)+Cg(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),e=o+1;return n+t.substr(e,t.length-e)},Pg=function(t,e,n,i,s){var o=e-t,a=i-n;return as(s,function(l){return n+((l-t)/o*a||0)})},Kw=function r(t,e,n,i){var s=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!s){var o=mn(t),a={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(In(t)&&!In(e)){for(u=[],d=t.length,f=d-2,c=1;c<d;c++)u.push(r(t[c-1],t[c]));d--,s=function(g){g*=d;var _=Math.min(f,~~g);return u[_](g-_)},n=e}else i||(t=Os(In(t)?[]:{},t));if(!u){for(l in e)up.call(a,t,l,"get",e[l]);s=function(g){return mp(g,a)||(o?t.p:t)}}}return as(n,s)},og=function(t,e,n){var i=t.labels,s=Ei,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},mi=function(t,e,n){var i=t.vars,s=i[e],o=$e,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&rs.length&&ou(),a&&($e=a),u=l?s.apply(c,l):s.call(c),$e=o,u},Ka=function(t){return os(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Pn),t.progress()<1&&mi(t,"onInterrupt"),t},Zo,Ig=[],Lg=function(t){if(t)if(t=!t.name&&t.default||t,tp()||t.headless){var e=t.name,n=nn(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:il,render:mp,add:up,kill:dT,modifier:fT,rawVars:0},o={targetTest:0,get:0,getSetter:mu,aliases:{},register:0};if(Qo(),t!==i){if(ni[e])return;Ci(i,Ci(au(t,s),o)),Os(i.prototype,Os(s,au(t,o))),ni[i.prop=e]=i,t.targetTest&&(iu.push(i),rp[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}mg(e,i),t.register&&t.register(Ln,i,Hn)}else Ig.push(t)},Fe=255,ja={aqua:[0,Fe,Fe],lime:[0,Fe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Fe],navy:[0,0,128],white:[Fe,Fe,Fe],olive:[128,128,0],yellow:[Fe,Fe,0],orange:[Fe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Fe,0,0],pink:[Fe,192,203],cyan:[0,Fe,Fe],transparent:[Fe,Fe,Fe,0]},Fd=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Fe+.5|0},Dg=function(t,e,n){var i=t?Pr(t)?[t>>16,t>>8&Fe,t&Fe]:0:ja.black,s,o,a,l,c,u,d,f,h,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ja[t])i=ja[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Fe,i&Fe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Fe,t&Fe]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Gd),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Fd(l+1/3,s,o),i[1]=Fd(l,s,o),i[2]=Fd(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(ep),n&&i.length<4&&(i[3]=1),i}else i=t.match(Gd)||ja.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/Fe,o=i[1]/Fe,a=i[2]/Fe,d=Math.max(s,o,a),f=Math.min(s,o,a),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(o-a)/h+(o<a?6:0):d===o?(a-s)/h+2:(s-o)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Ug=function(t){var e=[],n=[],i=-1;return t.split(Rr).forEach(function(s){var o=s.match(Fs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},ag=function(t,e,n){var i="",s=(t+i).match(Rr),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return t;if(s=s.map(function(f){return(f=Dg(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Ug(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Rr,"1").split(Fs),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(Rr),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},Rr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ja)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),jw=/hsl[a]?\(/,lp=function(t){var e=t.join(" "),n;if(Rr.lastIndex=0,Rr.test(e))return n=jw.test(e),t[1]=ag(t[1],n),t[0]=ag(t[0],n,Ug(t[1])),!0},rl,ii=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,f,h,g=function _(m){var p=r()-i,y=m===!0,v,x,E,w;if((p>t||p<0)&&(n+=p-e),i+=p,E=i-n,v=E-o,(v>0||y)&&(w=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,o+=v+(v>=s?4:s-v),x=1),y||(l=c(_)),x)for(h=0;h<a.length;h++)a[h](E,f,w,m)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){dg&&(!Wd&&tp()&&(er=Wd=window,ip=er.document||{},gi.gsap=Ln,(er.gsapVersions||(er.gsapVersions=[])).push(Ln.version),pg(su||er.GreenSockGlobals||!er.gsap&&er||{}),Ig.forEach(Lg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},rl=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),rl=0,c=il},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,p,y){var v=p?function(x,E,w,S){m(x,E,w,S),d.remove(v)}:m;return d.remove(m),a[y?"unshift":"push"](v),Qo(),v},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&h>=p&&h--},_listeners:a},d})(),Qo=function(){return!rl&&ii.wake()},xe={},Qw=/^[\d.\-M][\d.\-,\s]/,tT=/["']/g,eT=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(tT,"").trim():+c,i=l.substr(a+1).trim();return e},nT=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},iT=function(t){var e=(t+"").split("("),n=xe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[eT(e[1])]:nT(t).split(",").map(xg)):xe._CE&&Qw.test(t)?xe._CE("",t):n},Ng=function(t){return function(e){return 1-t(1-e)}},Og=function r(t,e){for(var n=t._first,i;n;)n instanceof wn?r(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?r(n.timeline,e):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=e)),n=n._next},Us=function(t,e){return t&&(nn(t)?t:xe[t]||iT(t))||e},Bs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Vn(t,function(a){xe[a]=gi[a]=s,xe[o=a.toLowerCase()]=n;for(var l in s)xe[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=xe[a+"."+l]=s[l]}),s},Fg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},zd=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Hd*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*Iw((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Fg(a);return s=Hd/s,l.config=function(c,u){return r(t,c,u)},l},Bd=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Fg(n);return i.config=function(s){return r(t,s)},i};Vn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;Bs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});xe.Linear.easeNone=xe.none=xe.Linear.easeIn;Bs("Elastic",zd("in"),zd("out"),zd());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};Bs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Bs("Expo",function(r){return r?Math.pow(2,10*(r-1)):0});Bs("Circ",function(r){return-(ug(1-r*r)-1)});Bs("Sine",function(r){return r===1?1:-Pw(r*Cw)+1});Bs("Back",Bd("in"),Bd("out"),Bd());xe.SteppedEase=xe.steps=gi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-ke;return function(a){return((i*ol(0,o,a)|0)+s)*n}}};Jo.ease=xe["quad.out"];Vn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return sp+=r+","+r+"Params,"});var cp=function(t,e){this.id=Rw++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:ap,this.set=e?e.getSetter:mu},sl=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,jo(this,+e.duration,1,1),this.data=e.data,$e&&(this._ctx=$e,$e.data.push(this)),rl||ii.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,jo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Qo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(pu(this,n),!s._dp||s.parent||Mg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&nr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ke||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),_g(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+rg(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+rg(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Ko(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-ke?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?lu(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-ke?0:this._rts,this.totalTime(ol(-Math.abs(this._delay),this._tDur,s),i!==!1),du(this),zw(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Qo(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ke&&(this._tTime-=ke)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&nr(i,this,n-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ri(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?lu(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Uw);var i=Pn;return Pn=n,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Pn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,sg(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,sg(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ti(this,n),ri(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ri(i))},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ke:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ke,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-ke)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this;return new Promise(function(s){var o=nn(n)?n:vg,a=function(){var c=i.then;i.then=null,nn(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){Ka(this)},r})();Ci(sl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ke,_prom:0,_ps:!1,_rts:1});var wn=(function(r){cg(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ri(n.sortChildren),Ke&&nr(n.parent||Ke,Cr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&bg(Cr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return tl(0,arguments,this),this},e.from=function(i,s,o){return tl(1,arguments,this),this},e.fromTo=function(i,s,o,a){return tl(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,Qa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new an(i,s,Ti(this,o),1),this},e.call=function(i,s,o){return nr(this,an.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new an(i,o,Ti(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Qa(o).immediateRender=ri(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,Qa(a).immediateRender=ri(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:yn(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,g,_,m,p,y,v,x,E,w,S;if(this!==Ke&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,x=this._start,v=this._ts,p=!v,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(f=yn(u%m),u===l?(_=this._repeat,f=c):(_=~~(u/m),_&&_===u/m&&(f=c,_--),f>c&&(f=c)),E=Ko(this._tTime,m),!a&&this._tTime&&E!==_&&this._tTime-E*m-this._dur<=0&&(E=_),w&&_&1&&(f=c-f,S=1),_!==E&&!this._lock){var C=w&&E&1,b=C===(w&&_&1);if(_<E&&(C=!C),a=C?0:u%c?c:u,this._lock=1,this.render(a||(S?0:yn(_*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&mi(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,b&&(this._lock=2,a=C?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;Og(this,S)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Hw(this,yn(a),yn(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&f&&!s&&!_&&(mi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(h=this._first;h;){if(g=h._next,(h._act||f>=h._start)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,o),f!==this._time||!this._ts&&!p){y=0,g&&(u+=this._zTime=-ke);break}}h=g}else{h=this._last;for(var M=i<0?i:f;h;){if(g=h._prev,(h._act||M<=h._end)&&h._ts&&y!==h){if(h.parent!==this)return this.render(i,s,o);if(h.render(h._ts>0?(M-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(M-h._start)*h._ts,s,o||Pn&&(h._initted||h._startAt)),f!==this._time||!this._ts&&!p){y=0,g&&(u+=this._zTime=M?-ke:ke);break}}h=g}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-ke)._zTime=f>=a?1:-1,this._ts))return this._start=x,du(this),this.render(i,s,o);this._onUpdate&&!s&&mi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&os(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(mi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(Pr(s)||(s=Ti(this,s,i)),!(i instanceof sl)){if(In(i))return i.forEach(function(a){return o.add(a,s)}),this;if(mn(i))return this.addLabel(i,s);if(nn(i))i=an.delayedCall(0,i);else return this}return this!==i?nr(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ei);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof an?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return mn(i)?this.removeLabel(i):nn(i)?this.killTweensOf(i):(fu(this,i),i===this._recent&&(this._recent=this._last),Ds(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=yn(ii.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Ti(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=an.delayedCall(0,s||il,o);return a.data="isPause",this._hasPause=1,nr(this,a,Ti(this,i))},e.removePause=function(i){var s=this._first;for(i=Ti(this,i);s;)s._start===i&&s.data==="isPause"&&os(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)is!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Ai(i),l=this._first,c=Pr(s),u;l;)l instanceof an?Nw(l._targets,a)&&(c?(!is||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Ti(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,g=an.to(o,Ci({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||ke,onStart:function(){if(o.pause(),!h){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==m&&jo(g,m,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,d||[])}},s));return f?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,Ci({startAt:{time:Ti(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),og(this,Ti(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),og(this,Ti(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ke)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Ds(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Ds(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ei,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,nr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;jo(o,o===Ke&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Ke._ts&&(_g(Ke,lu(i,Ke)),gg=ii.frame),ii.frame>=ng){ng+=si.autoSleep||120;var s=Ke._first;if((!s||!s._ts)&&si.autoSleep&&ii._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ii.sleep()}}},t})(sl);Ci(wn.prototype,{_lock:0,_hasPause:0,_forcing:0});var rT=function(t,e,n,i,s,o,a){var l=new Hn(this._pt,t,e,0,1,pp,null,s),c=0,u=0,d,f,h,g,_,m,p,y;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=ta(i)),o&&(y=[n,i],o(y,t,e),n=y[0],i=y[1]),f=n.match(Nd)||[];d=Nd.exec(i);)g=d[0],_=i.substring(c,d.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),g!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:g.charAt(1)==="="?zs(m,g)-m:parseFloat(g)-m,m:h&&h<4?Math.round:0},c=Nd.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(np.test(i)||p)&&(l.e=0),this._pt=l,l},up=function(t,e,n,i,s,o,a,l,c,u){nn(i)&&(i=i(s||0,t,o));var d=t[e],f=n!=="get"?n:nn(d)?c?t[e.indexOf("set")||!nn(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,h=nn(d)?c?cT:kg:dp,g;if(mn(i)&&(~i.indexOf("random(")&&(i=ta(i)),i.charAt(1)==="="&&(g=zs(f,i)+(Tn(f)||0),(g||g===0)&&(i=g))),!u||f!==i||Kd)return!isNaN(f*i)&&i!==""?(g=new Hn(this._pt,t,e,+f||0,i-(f||0),typeof d=="boolean"?hT:Vg,0,h),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!d&&!(e in t)&&hu(e,i),rT.call(this,t,e,f,i,h,l||si.stringFilter,c))},sT=function(t,e,n,i,s){if(nn(t)&&(t=el(t,s,e,n,i)),!ir(t)||t.style&&t.nodeType||In(t)||hg(t))return mn(t)?el(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=el(t[a],s,e,n,i);return o},hp=function(t,e,n,i,s,o){var a,l,c,u;if(ni[t]&&(a=new ni[t]).init(s,a.rawVars?e[t]:sT(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Hn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Zo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},is,Kd,fp=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,g=t._dur,_=t._startAt,m=t._targets,p=t.parent,y=p&&p.data==="nested"?p.vars.targets:m,v=t._overwrite==="auto"&&!Qd,x=t.timeline,E,w,S,C,b,M,L,N,z,H,Z,X,tt;if(x&&(!f||!s)&&(s="none"),t._ease=Us(s,Jo.ease),t._yEase=d?Ng(Us(d===!0?s:d,Jo.ease)):0,d&&t._yoyo&&!t._repeat&&(d=t._yEase,t._yEase=t._ease,t._ease=d),t._from=!x&&!!i.runBackwards,!x||f&&!i.stagger){if(N=m[0]?ss(m[0]).harness:0,X=N&&i[N.prop],E=au(i,rp),_&&(_._zTime<0&&_.progress(1),e<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&g?nu:Dw),_._lazy=0),o){if(os(t._startAt=an.set(m,Ci({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!_&&ri(l),startAt:null,delay:0,onUpdate:c&&function(){return mi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pn||!a&&!h)&&t._startAt.revert(nu),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&g&&!_){if(e&&(a=!1),S=Ci({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ri(l),immediateRender:a,stagger:0,parent:p},E),X&&(S[N.prop]=X),os(t._startAt=an.set(m,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pn?t._startAt.revert(nu):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,ke,ke);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&ri(l)||l&&!g,w=0;w<m.length;w++){if(b=m[w],L=b._gsap||op(m)[w]._gsap,t._ptLookup[w]=H={},Xd[L.id]&&rs.length&&ou(),Z=y===m?w:y.indexOf(b),N&&(z=new N).init(b,X||E,t,Z,y)!==!1&&(t._pt=C=new Hn(t._pt,b,z.name,0,1,z.render,z,0,z.priority),z._props.forEach(function(J){H[J]=C}),z.priority&&(M=1)),!N||X)for(S in E)ni[S]&&(z=hp(S,E,t,Z,b,y))?z.priority&&(M=1):H[S]=C=up.call(t,b,S,"get",E[S],Z,y,0,i.stringFilter);t._op&&t._op[w]&&t.kill(b,t._op[w]),v&&t._pt&&(is=t,Ke.killTweensOf(b,H,t.globalTime(e)),tt=!t.parent,is=0),t._pt&&l&&(Xd[L.id]=1)}M&&gp(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!tt,f&&e<=0&&x.render(Ei,!0,!0)},oT=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,f,h;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,h=t._targets.length;h--;){if(u=f[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Kd=1,t.vars[e]="+=0",fp(t,a),Kd=0,l?nl(e+" not eligible for reset"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=rn(n)+Tn(d.e)),d.b&&(d.b=u.s+Tn(d.b))},aT=function(t,e){var n=t[0]?ss(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Os({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},lT=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(In(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},el=function(t,e,n,i,s){return nn(t)?t.call(e,n,i,s):mn(t)&&~t.indexOf("random(")?ta(t):t},zg=sp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Bg={};Vn(zg+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Bg[r]=1});var an=(function(r){cg(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Qa(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,g=l.keyframes,_=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,y=i.parent||Ke,v=(In(n)||hg(n)?Pr(n[0]):"length"in i)?[n]:Ai(n),x,E,w,S,C,b,M,L;if(a._targets=v.length?op(v):nl("GSAP target "+n+" not found. https://gsap.com",!si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,g||f||eu(c)||eu(u)){if(i=a.vars,x=a.timeline=new wn({data:"nested",defaults:_||{},targets:y&&y.data==="nested"?y.vars.targets:v}),x.kill(),x.parent=x._dp=Cr(a),x._start=0,f||eu(c)||eu(u)){if(S=v.length,M=f&&Eg(f),ir(f))for(C in f)~zg.indexOf(C)&&(L||(L={}),L[C]=f[C]);for(E=0;E<S;E++)w=au(i,Bg),w.stagger=0,p&&(w.yoyoEase=p),L&&Os(w,L),b=v[E],w.duration=+el(c,Cr(a),E,b,v),w.delay=(+el(u,Cr(a),E,b,v)||0)-a._delay,!f&&S===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),x.to(b,w,M?M(E,b,v):0),x._ease=xe.none;x.duration()?c=u=0:a.timeline=0}else if(g){Qa(Ci(x.vars.defaults,{ease:"none"})),x._ease=Us(g.ease||i.ease||"none");var N=0,z,H,Z;if(In(g))g.forEach(function(X){return x.to(v,X,">")}),x.duration();else{w={};for(C in g)C==="ease"||C==="easeEach"||lT(C,g[C],w,g.easeEach);for(C in w)for(z=w[C].sort(function(X,tt){return X.t-tt.t}),N=0,E=0;E<z.length;E++)H=z[E],Z={ease:H.e,duration:(H.t-(E?z[E-1].t:0))/100*c},Z[C]=H.v,x.to(v,Z,N),N+=Z.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return h===!0&&!Qd&&(is=Cr(a),Ke.killTweensOf(v),is=0),nr(y,Cr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!g&&a._start===yn(y._time)&&ri(d)&&Bw(Cr(a))&&y.data!=="nested")&&(a._tTime=-ke,a.render(Math.max(0,-u)||0)),m&&bg(Cr(a),m),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-ke&&!u?l:i<ke?0:i,f,h,g,_,m,p,y,v,x;if(!c)Vw(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(f=d,v=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,s,o);if(f=yn(d%_),d===l?(g=this._repeat,f=c):(g=~~(d/_),g&&g===yn(d/_)&&(f=c,g--),f>c&&(f=c)),p=this._yoyo&&g&1,p&&(x=this._yEase,f=c-f),m=Ko(this._tTime,_),f===a&&!o&&this._initted&&g===m)return this._tTime=d,this;g!==m&&(v&&this._yEase&&Og(v,p),this.vars.repeatRefresh&&!p&&!this._lock&&this._time!==_&&this._initted&&(this._lock=o=1,this.render(yn(_*g),!0).invalidate()._lock=0))}if(!this._initted){if(Sg(this,u?i:f,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(x||this._ease)(f/c),this._from&&(this.ratio=y=1-y),f&&!a&&!s&&!g&&(mi(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(y,h.d),h=h._next;v&&v.render(i<0?i:v._dur*v._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&qd(this,i,s,o),mi(this,"onUpdate")),this._repeat&&g!==m&&this.vars.onRepeat&&!s&&this.parent&&mi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&qd(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&os(this,1),!s&&!(u&&!a)&&(d||a||p)&&(mi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){rl||ii.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||fp(this,c),u=this._ease(c/this._dur),oT(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(pu(this,0),this.parent||yg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ka(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,is&&is.vars.overwrite!==!0)._first||Ka(this),this.parent&&o!==this.timeline.totalDuration()&&jo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ai(i):a,c=this._ptLookup,u=this._pt,d,f,h,g,_,m,p;if((!s||s==="all")&&Fw(a,l))return s==="all"&&(this._pt=0),Ka(this);for(d=this._op=this._op||[],s!=="all"&&(mn(s)&&(_={},Vn(s,function(y){return _[y]=1}),s=_),s=aT(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){f=c[p],s==="all"?(d[p]=s,g=f,h={}):(h=d[p]=d[p]||{},g=s);for(_ in g)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&fu(this,m,"_pt"),delete f[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&Ka(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return tl(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return tl(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return Ke.killTweensOf(i,s,o)},t})(sl);Ci(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Vn("staggerTo,staggerFrom,staggerFromTo",function(r){an[r]=function(){var t=new wn,e=$d.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var dp=function(t,e,n){return t[e]=n},kg=function(t,e,n){return t[e](n)},cT=function(t,e,n,i){return t[e](i.fp,n)},uT=function(t,e,n){return t.setAttribute(e,n)},mu=function(t,e){return nn(t[e])?kg:uu(t[e])&&t.setAttribute?uT:dp},Vg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},hT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},pp=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},mp=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},fT=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},dT=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?fu(this,e,"_pt"):e.dep||(n=1),e=i;return!n},pT=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},gp=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},Hn=(function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||Vg,this.d=l||this,this.set=c||dp,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=pT,this.m=n,this.mt=s,this.tween=i},r})();Vn(sp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return rp[r]=1});gi.TweenMax=gi.TweenLite=an;gi.TimelineLite=gi.TimelineMax=wn;Ke=new wn({sortChildren:!1,defaults:Jo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});si.stringFilter=lp;var Ns=[],ru={},mT=[],lg=0,gT=0,kd=function(t){return(ru[t]||mT).map(function(e){return e()})},jd=function(){var t=Date.now(),e=[];t-lg>2&&(kd("matchMediaInit"),Ns.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=er.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),kd("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),lg=t,kd("matchMedia"))},Hg=(function(){function r(e,n){this.selector=n&&Zd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=gT++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){nn(n)&&(s=i,i=n,n=nn);var o=this,a=function(){var c=$e,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Zd(s)),$e=o,d=i.apply(o,arguments),nn(d)&&o._r.push(d),$e=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===nn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=$e;$e=null,n(this),$e=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof an&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof wn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof an)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Ns.length;o--;)Ns[o].id===this.id&&Ns.splice(o,1)},t.revert=function(n){this.kill(n||{})},r})(),_T=(function(){function r(e){this.contexts=[],this.scope=e,$e&&$e.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){ir(n)||(n={matches:n});var o=new Hg(0,s||this.scope),a=o.conditions={},l,c,u;$e&&!o.selector&&(o.selector=$e.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=er.matchMedia(n[c]),l&&(Ns.indexOf(o)<0&&Ns.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(jd):l.addEventListener("change",jd)));return u&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),cu={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Lg(i)})},timeline:function(t){return new wn(t)},getTweensOf:function(t,e){return Ke.getTweensOf(t,e)},getProperty:function(t,e,n,i){mn(t)&&(t=Ai(t)[0]);var s=ss(t||{}).get,o=n?vg:xg;return n==="native"&&(n=""),t&&(e?o((ni[e]&&ni[e].get||s)(t,e,n,i)):function(a,l,c){return o((ni[a]&&ni[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Ai(t),t.length>1){var i=t.map(function(u){return Ln.quickSetter(u,e,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}t=t[0]||{};var o=ni[e],a=ss(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;Zo._pt=0,d.init(t,n?u+n:u,Zo,0,[t]),d.render(1,d),Zo._pt&&mp(1,Zo)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=Ln.to(t,Os((i={},i[e]="+=0.1",i.paused=!0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return Ke.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Us(t.ease,Jo.ease)),ig(Jo,t||{})},config:function(t){return ig(si,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ni[a]&&!gi[a]&&nl(e+" effect requires "+a+" plugin.")}),Od[e]=function(a,l,c){return n(Ai(a),Ci(l||{},s),c)},o&&(wn.prototype[e]=function(a,l,c){return this.add(Od[e](a,ir(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){xe[t]=Us(e)},parseEase:function(t,e){return arguments.length?Us(t,e):xe},getById:function(t){return Ke.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new wn(t),i,s;for(n.smoothChildTiming=ri(t.smoothChildTiming),Ke.remove(n),n._dp=0,n._time=n._tTime=Ke._time,i=Ke._first;i;)s=i._next,(e||!(!i._dur&&i instanceof an&&i.vars.onComplete===i._targets[0]))&&nr(n,i,i._start-i._delay),i=s;return nr(Ke,n,0),n},context:function(t,e){return t?new Hg(t,e):$e},matchMedia:function(t){return new _T(t)},matchMediaRefresh:function(){return Ns.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||jd()},addEventListener:function(t,e){var n=ru[t]||(ru[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=ru[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:Zw,wrapYoyo:Jw,distribute:Eg,random:Cg,snap:Ag,normalize:$w,getUnit:Tn,clamp:Ww,splitColor:Dg,toArray:Ai,selector:Zd,mapRange:Pg,pipe:qw,unitize:Yw,interpolate:Kw,shuffle:Tg},install:pg,effects:Od,ticker:ii,updateRoot:wn.updateRoot,plugins:ni,globalTimeline:Ke,core:{PropTween:Hn,globals:mg,Tween:an,Timeline:wn,Animation:sl,getCache:ss,_removeLinkedListItem:fu,reverting:function(){return Pn},context:function(t){return t&&$e&&($e.data.push(t),t._ctx=$e),$e},suppressOverwrites:function(t){return Qd=t}}};Vn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return cu[r]=an[r]});ii.add(wn.updateRoot);Zo=cu.to({},{duration:0});var xT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},vT=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=xT(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Vd=function(t,e){return{name:t,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(mn(s)&&(l={},Vn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}vT(a,s)}}}},Ln=cu.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Pn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Vd("roundProps",Jd),Vd("modifiers"),Vd("snap",Ag))||cu;an.version=wn.version=Ln.version="3.12.5";dg=1;tp()&&Qo();var yT=xe.Power0,MT=xe.Power1,bT=xe.Power2,ST=xe.Power3,wT=xe.Power4,TT=xe.Linear,ET=xe.Quad,AT=xe.Cubic,CT=xe.Quart,RT=xe.Quint,PT=xe.Strong,IT=xe.Elastic,LT=xe.Back,DT=xe.SteppedEase,UT=xe.Bounce,NT=xe.Sine,OT=xe.Expo,FT=xe.Circ;var Gg,ls,na,Sp,Gs,zT,Wg,wp,BT=function(){return typeof window<"u"},Lr={},Hs=180/Math.PI,ia=Math.PI/180,ea=Math.atan2,Xg=1e8,Tp=/([A-Z])/g,kT=/(left|right|width|margin|padding|x)/i,VT=/[\s,\(]\S/,rr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},vp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},HT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},GT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},WT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},jg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Qg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},XT=function(t,e,n){return t.style[e]=n},qT=function(t,e,n){return t.style.setProperty(e,n)},YT=function(t,e,n){return t._gsap[e]=n},$T=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},ZT=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},JT=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},je="transform",oi=je+"Origin",KT=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Lr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=rr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Ir(i,a)}):this.tfm[t]=o.x?o[t]:Ir(i,t),t===oi&&(this.tfm.zOrigin=o.zOrigin);else return rr.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(je)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(oi,e,"")),t=je}(s||e)&&this.props.push(t,e,s[t])},t_=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},jT=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Tp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=wp(),(!s||!s.isStart)&&!n[je]&&(t_(n),i.zOrigin&&n[oi]&&(n[oi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},e_=function(t,e){var n={target:t,props:[],revert:jT,save:KT};return t._gsap||Ln.core.getCache(t),e&&e.split(",").forEach(function(i){return n.save(i)}),n},n_,yp=function(t,e){var n=ls.createElementNS?ls.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ls.createElement(t);return n&&n.style?n:ls.createElement(t)},sr=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Tp,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,ra(e)||e,1)||""},qg="O,Moz,ms,Ms,Webkit".split(","),ra=function(t,e,n){var i=e||Gs,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(qg[o]+t in s););return o<0?null:(o===3?"ms":o>=0?qg[o]:"")+t},Mp=function(){BT()&&window.document&&(Gg=window,ls=Gg.document,na=ls.documentElement,Gs=yp("div")||{style:{}},zT=yp("div"),je=ra(je),oi=je+"Origin",Gs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",n_=!!ra("perspective"),wp=Ln.core.reverting,Sp=1)},_p=function r(t){var e=yp("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=this.parentNode,i=this.nextSibling,s=this.style.cssText,o;if(na.appendChild(e),e.appendChild(this),this.style.display="block",t)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=r}catch{}else this._gsapBBox&&(o=this._gsapBBox());return n&&(i?n.insertBefore(this,i):n.appendChild(this)),na.removeChild(e),this.style.cssText=s,o},Yg=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},i_=function(t){var e;try{e=t.getBBox()}catch{e=_p.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===_p||(e=_p.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Yg(t,["x","cx","x1"])||0,y:+Yg(t,["y","cy","y1"])||0,width:0,height:0}:e},r_=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&i_(t))},Ws=function(t,e){if(e){var n=t.style,i;e in Lr&&e!==oi&&(e=je),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Tp,"-$1").toLowerCase())):n.removeAttribute(e)}},cs=function(t,e,n,i,s,o){var a=new Hn(t._pt,e,n,0,1,o?Qg:jg);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},$g={deg:1,rad:1,turn:1},QT={grid:1,flex:1},us=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Gs.style,l=kT.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",g,_,m,p;if(i===o||!s||$g[i]||$g[o])return s;if(o!=="px"&&!f&&(s=r(t,e,n,"px")),p=t.getCTM&&r_(t),(h||o==="%")&&(Lr[e]||~e.indexOf("adius")))return g=p?t.getBBox()[l?"width":"height"]:t[u],rn(h?s/g*d:s/100*g);if(a[l?"width":"height"]=d+(f?o:i),_=~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===ls||!_.appendChild)&&(_=ls.body),m=_._gsap,m&&h&&m.width&&l&&m.time===ii.time&&!m.uncache)return rn(s/m.width*d);if(h&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=d+i,g=t[u],y?t.style[e]=y:Ws(t,e)}else(h||o==="%")&&!QT[sr(_,"display")]&&(a.position=sr(t,"position")),_===t&&(a.position="static"),_.appendChild(Gs),g=Gs[u],_.removeChild(Gs),a.position="absolute";return l&&h&&(m=ss(_),m.time=ii.time,m.width=_[u]),rn(f?g*s/d:g&&s?d/g*s:0)},Ir=function(t,e,n,i){var s;return Sp||Mp(),e in rr&&e!=="transform"&&(e=rr[e],~e.indexOf(",")&&(e=e.split(",")[0])),Lr[e]&&e!=="transform"?(s=cl(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:_u(sr(t,oi))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=gu[e]&&gu[e](t,e,n)||sr(t,e)||ap(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?us(t,e,s,n)+n:s},tE=function(t,e,n,i){if(!n||n==="none"){var s=ra(e,t,1),o=s&&sr(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=sr(t,"borderTopColor"))}var a=new Hn(this._pt,t.style,e,0,1,pp),l=0,c=0,u,d,f,h,g,_,m,p,y,v,x,E;if(a.b=n,a.e=i,n+="",i+="",i==="auto"&&(_=t.style[e],t.style[e]=i,i=sr(t,e)||i,_?t.style[e]=_:Ws(t,e)),u=[n,i],lp(u),n=u[0],i=u[1],f=n.match(Fs)||[],E=i.match(Fs)||[],E.length){for(;d=Fs.exec(i);)m=d[0],y=i.substring(l,d.index),g?g=(g+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(g=1),m!==(_=f[c++]||"")&&(h=parseFloat(_)||0,x=_.substr((h+"").length),m.charAt(1)==="="&&(m=zs(h,m)+x),p=parseFloat(m),v=m.substr((p+"").length),l=Fs.lastIndex-v.length,v||(v=v||si.units[e]||x,l===i.length&&(i+=v,a.e+=v)),x!==v&&(h=us(t,e,_,v)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:h,c:p-h,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?Qg:jg;return np.test(i)&&(a.e=0),this._pt=a,a},Zg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},eE=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Zg[n]||n,e[1]=Zg[i]||i,e.join(" ")},nE=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Lr[a]&&(l=1,a=a==="transformOrigin"?oi:je),Ws(n,a);l&&(Ws(n,je),o&&(o.svg&&n.removeAttribute("transform"),cl(n,1),o.uncache=1,t_(i)))}},gu={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new Hn(t._pt,e,n,0,0,nE);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},ll=[1,0,0,1,0,0],s_={},o_=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Jg=function(t){var e=sr(t,je);return o_(e)?ll:e.substr(7).match(ep).map(rn)},Ep=function(t,e){var n=t._gsap||ss(t),i=t.style,s=Jg(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?ll:s):(s===ll&&!t.offsetParent&&t!==na&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent)&&(c=1,a=t.nextElementSibling,na.appendChild(t)),s=Jg(t),l?i.display=l:Ws(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):na.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},bp=function(t,e,n,i,s,o){var a=t._gsap,l=s||Ep(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,h=l[0],g=l[1],_=l[2],m=l[3],p=l[4],y=l[5],v=e.split(" "),x=parseFloat(v[0])||0,E=parseFloat(v[1])||0,w,S,C,b;n?l!==ll&&(S=h*m-g*_)&&(C=x*(m/S)+E*(-_/S)+(_*y-m*p)/S,b=x*(-g/S)+E*(h/S)-(h*y-g*p)/S,x=C,E=b):(w=i_(t),x=w.x+(~v[0].indexOf("%")?x/100*w.width:x),E=w.y+(~(v[1]||v[0]).indexOf("%")?E/100*w.height:E)),i||i!==!1&&a.smooth?(p=x-c,y=E-u,a.xOffset=d+(p*h+y*_)-p,a.yOffset=f+(p*g+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=E,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[oi]="0px 0px",o&&(cs(o,a,"xOrigin",c,x),cs(o,a,"yOrigin",u,E),cs(o,a,"xOffset",d,a.xOffset),cs(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",x+" "+E)},cl=function(t,e){var n=t._gsap||new cp(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=sr(t,oi)||"0",u,d,f,h,g,_,m,p,y,v,x,E,w,S,C,b,M,L,N,z,H,Z,X,tt,J,at,D,pt,Ft,te,nt,st;return u=d=f=_=m=p=y=v=x=0,h=g=1,n.svg=!!(t.getCTM&&r_(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[je]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[je]!=="none"?l[je]:"")),i.scale=i.rotate=i.translate="none"),S=Ep(t,n.svg),n.svg&&(n.uncache?(J=t.getBBox(),c=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",tt=""):tt=!e&&t.getAttribute("data-svg-origin"),bp(t,tt||c,!!tt||n.originIsAbsolute,n.smooth!==!1,S)),E=n.xOrigin||0,w=n.yOrigin||0,S!==ll&&(L=S[0],N=S[1],z=S[2],H=S[3],u=Z=S[4],d=X=S[5],S.length===6?(h=Math.sqrt(L*L+N*N),g=Math.sqrt(H*H+z*z),_=L||N?ea(N,L)*Hs:0,y=z||H?ea(z,H)*Hs+_:0,y&&(g*=Math.abs(Math.cos(y*ia))),n.svg&&(u-=E-(E*L+w*z),d-=w-(E*N+w*H))):(st=S[6],te=S[7],D=S[8],pt=S[9],Ft=S[10],nt=S[11],u=S[12],d=S[13],f=S[14],C=ea(st,Ft),m=C*Hs,C&&(b=Math.cos(-C),M=Math.sin(-C),tt=Z*b+D*M,J=X*b+pt*M,at=st*b+Ft*M,D=Z*-M+D*b,pt=X*-M+pt*b,Ft=st*-M+Ft*b,nt=te*-M+nt*b,Z=tt,X=J,st=at),C=ea(-z,Ft),p=C*Hs,C&&(b=Math.cos(-C),M=Math.sin(-C),tt=L*b-D*M,J=N*b-pt*M,at=z*b-Ft*M,nt=H*M+nt*b,L=tt,N=J,z=at),C=ea(N,L),_=C*Hs,C&&(b=Math.cos(C),M=Math.sin(C),tt=L*b+N*M,J=Z*b+X*M,N=N*b-L*M,X=X*b-Z*M,L=tt,Z=J),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,p=180-p),h=rn(Math.sqrt(L*L+N*N+z*z)),g=rn(Math.sqrt(X*X+st*st)),C=ea(Z,X),y=Math.abs(C)>2e-4?C*Hs:0,x=nt?1/(nt<0?-nt:nt):0),n.svg&&(tt=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!o_(sr(t,je)),tt&&t.setAttribute("transform",tt))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(h*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(g*=-1,y+=y<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=rn(h),n.scaleY=rn(g),n.rotation=rn(_)+a,n.rotationX=rn(m)+a,n.rotationY=rn(p)+a,n.skewX=y+a,n.skewY=v+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[oi]=_u(c)),n.xOffset=n.yOffset=0,n.force3D=si.force3D,n.renderTransform=n.svg?rE:n_?a_:iE,n.uncache=0,n},_u=function(t){return(t=t.split(" "))[0]+" "+t[1]},xp=function(t,e,n){var i=Tn(e);return rn(parseFloat(e)+parseFloat(us(t,"x",n+"px",i)))+i},iE=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,a_(t,e)},ks="0deg",al="0px",Vs=") ",a_=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,g=n.scaleX,_=n.scaleY,m=n.transformPerspective,p=n.force3D,y=n.target,v=n.zOrigin,x="",E=p==="auto"&&t&&t!==1||p===!0;if(v&&(d!==ks||u!==ks)){var w=parseFloat(u)*ia,S=Math.sin(w),C=Math.cos(w),b;w=parseFloat(d)*ia,b=Math.cos(w),o=xp(y,o,S*b*-v),a=xp(y,a,-Math.sin(w)*-v),l=xp(y,l,C*b*-v+v)}m!==al&&(x+="perspective("+m+Vs),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(E||o!==al||a!==al||l!==al)&&(x+=l!==al||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Vs),c!==ks&&(x+="rotate("+c+Vs),u!==ks&&(x+="rotateY("+u+Vs),d!==ks&&(x+="rotateX("+d+Vs),(f!==ks||h!==ks)&&(x+="skew("+f+", "+h+Vs),(g!==1||_!==1)&&(x+="scale("+g+", "+_+Vs),y.style[je]=x||"translate(0, 0)"},rE=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,g=n.xOrigin,_=n.yOrigin,m=n.xOffset,p=n.yOffset,y=n.forceCSS,v=parseFloat(o),x=parseFloat(a),E,w,S,C,b;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ia,c*=ia,E=Math.cos(l)*d,w=Math.sin(l)*d,S=Math.sin(l-c)*-f,C=Math.cos(l-c)*f,c&&(u*=ia,b=Math.tan(c-u),b=Math.sqrt(1+b*b),S*=b,C*=b,u&&(b=Math.tan(u),b=Math.sqrt(1+b*b),E*=b,w*=b)),E=rn(E),w=rn(w),S=rn(S),C=rn(C)):(E=d,C=f,w=S=0),(v&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(v=us(h,"x",o,"px"),x=us(h,"y",a,"px")),(g||_||m||p)&&(v=rn(v+g-(g*E+_*S)+m),x=rn(x+_-(g*w+_*C)+p)),(i||s)&&(b=h.getBBox(),v=rn(v+i/100*b.width),x=rn(x+s/100*b.height)),b="matrix("+E+","+w+","+S+","+C+","+v+","+x+")",h.setAttribute("transform",b),y&&(h.style[je]=b)},sE=function(t,e,n,i,s){var o=360,a=mn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Hs:1),c=l-i,u=i+c+"deg",d,f;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Xg)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Xg)%o-~~(c/o)*o)),t._pt=f=new Hn(t._pt,e,n,i,c,HT),f.e=u,f.u="deg",t._props.push(n),f},Kg=function(t,e){for(var n in e)t[n]=e[n];return t},oE=function(t,e,n){var i=Kg({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,f,h,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[je]=e,a=cl(n,1),Ws(n,je),n.setAttribute("transform",c)):(c=getComputedStyle(n)[je],o[je]=e,a=cl(n,1),o[je]=c);for(l in Lr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=Tn(c),g=Tn(u),d=h!==g?us(n,l,c,g):parseFloat(c),f=parseFloat(u),t._pt=new Hn(t._pt,a,l,d,f-d,vp),t._pt.u=g||0,t._props.push(l));Kg(a,i)};Vn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});gu[t>1?"border"+r:r]=function(a,l,c,u,d){var f,h;if(arguments.length<4)return f=o.map(function(g){return Ir(a,g,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},o.forEach(function(g,_){return h[g]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,h,d)}});var Ap={name:"css",register:Mp,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,f,h,g,_,m,p,y,v,x,E,w,S,C;Sp||Mp(),this.styles=this.styles||e_(t),C=this.styles.props,this.tween=n;for(_ in e)if(_!=="autoRound"&&(u=e[_],!(ni[_]&&hp(_,e,n,i,t,s)))){if(h=typeof u,g=gu[_],h==="function"&&(u=u.call(n,i,t,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=ta(u)),g)g(this,t,_,u,n)&&(S=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),u+="",Rr.lastIndex=0,Rr.test(c)||(m=Tn(c),p=Tn(u)),p?m!==p&&(c=us(t,_,c,p)+p):m&&(u+=m),this.add(a,"setProperty",c,u,i,s,0,0,_),o.push(_),C.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,t,s):l[_],mn(c)&&~c.indexOf("random(")&&(c=ta(c)),Tn(c+"")||c==="auto"||(c+=si.units[_]||Tn(Ir(t,_))||""),(c+"").charAt(1)==="="&&(c=Ir(t,_))):c=Ir(t,_),f=parseFloat(c),y=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),d=parseFloat(u),_ in rr&&(_==="autoAlpha"&&(f===1&&Ir(t,"visibility")==="hidden"&&d&&(f=0),C.push("visibility",0,a.visibility),cs(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=rr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),v=_ in Lr,v){if(this.styles.save(_),x||(E=t._gsap,E.renderTransform&&!e.parseTransform||cl(t,e.parseTransform),w=e.smoothOrigin!==!1&&E.smooth,x=this._pt=new Hn(this._pt,a,je,0,1,E.renderTransform,E,0,-1),x.dep=1),_==="scale")this._pt=new Hn(this._pt,E,"scaleY",E.scaleY,(y?zs(E.scaleY,y+d):d)-E.scaleY||0,vp),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){C.push(oi,0,a[oi]),u=eE(u),E.svg?bp(t,u,0,w,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==E.zOrigin&&cs(this,E,"zOrigin",E.zOrigin,p),cs(this,a,_,_u(c),_u(u)));continue}else if(_==="svgOrigin"){bp(t,u,1,w,0,this);continue}else if(_ in s_){sE(this,E,_,f,y?zs(f,y+u):u);continue}else if(_==="smoothOrigin"){cs(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){oE(this,u,t);continue}}else _ in a||(_=ra(_)||_);if(v||(d||d===0)&&(f||f===0)&&!VT.test(u)&&_ in a)m=(c+"").substr((f+"").length),d||(d=0),p=Tn(u)||(_ in si.units?si.units[_]:m),m!==p&&(f=us(t,_,c,p)),this._pt=new Hn(this._pt,v?E:a,_,f,(y?zs(f,y+d):d)-f,!v&&(p==="px"||_==="zIndex")&&e.autoRound!==!1?WT:vp),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=GT);else if(_ in a)tE.call(this,t,_,c,y?y+u:u);else if(_ in t)this.add(t,_,c||t[_],y?y+u:u,i,s);else if(_!=="parseTransform"){hu(_,u);continue}v||(_ in a?C.push(_,0,a[_]):C.push(_,1,c||t[_])),o.push(_)}}S&&gp(this)},render:function(t,e){if(e.tween._time||!wp())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Ir,aliases:rr,getSetter:function(t,e,n){var i=rr[e];return i&&i.indexOf(",")<0&&(e=i),e in Lr&&e!==oi&&(t._gsap.x||Ir(t,"x"))?n&&Wg===n?e==="scale"?$T:YT:(Wg=n||{})&&(e==="scale"?ZT:JT):t.style&&!uu(t.style[e])?XT:~e.indexOf("-")?qT:mu(t,e)},core:{_removeProperty:Ws,_getMatrix:Ep}};Ln.utils.checkPrefix=ra;Ln.core.getStyleSaver=e_;(function(r,t,e,n){var i=Vn(r+","+t+","+e,function(s){Lr[s]=1});Vn(t,function(s){si.units[s]="deg",s_[s]=1}),rr[i[13]]=r+","+t,Vn(n,function(s){var o=s.split(":");rr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Vn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){si.units[r]="px"});Ln.registerPlugin(Ap);var Ze=Ln.registerPlugin(Ap)||Ln,VA=Ze.core.Tween;function l_(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function aE(r,t,e){return t&&l_(r.prototype,t),e&&l_(r,e),r}var En,yu,lE,_i,hs,fs,oa,u_,Xs,hl,h_,Dr,Gi,f_,d_=function(){return En||typeof window<"u"&&(En=window.gsap)&&En.registerPlugin&&En},p_=1,sa=[],fe=[],Wi=[],fl=Date.now,Cp=function(t,e){return e},cE=function(){var t=hl.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,fe),i.push.apply(i,Wi),fe=n,Wi=i,Cp=function(o,a){return e[o](a)}},Nr=function(t,e){return~Wi.indexOf(t)&&Wi[Wi.indexOf(t)+1][e]},dl=function(t){return!!~h_.indexOf(t)},Wn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Gn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},xu="scrollLeft",vu="scrollTop",Rp=function(){return Dr&&Dr.isPressed||fe.cache++},Mu=function(t,e){var n=function i(s){if(s||s===0){p_&&(_i.history.scrollRestoration="manual");var o=Dr&&Dr.isPressed;s=i.v=Math.round(s)||(Dr&&Dr.iOS?1:0),t(s),i.cacheID=fe.cache,o&&Cp("ss",s)}else(e||fe.cache!==i.cacheID||Cp("ref"))&&(i.cacheID=fe.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Dn={s:xu,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Mu(function(r){return arguments.length?_i.scrollTo(r,un.sc()):_i.pageXOffset||hs[xu]||fs[xu]||oa[xu]||0})},un={s:vu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Dn,sc:Mu(function(r){return arguments.length?_i.scrollTo(Dn.sc(),r):_i.pageYOffset||hs[vu]||fs[vu]||oa[vu]||0})},Xn=function(t,e){return(e&&e._ctx&&e._ctx.selector||En.utils.toArray)(t)[0]||(typeof t=="string"&&En.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Ur=function(t,e){var n=e.s,i=e.sc;dl(t)&&(t=hs.scrollingElement||fs);var s=fe.indexOf(t),o=i===un.sc?1:2;!~s&&(s=fe.push(t)-1),fe[s+o]||Wn(t,"scroll",Rp);var a=fe[s+o],l=a||(fe[s+o]=Mu(Nr(t,n),!0)||(dl(t)?i:Mu(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=En.getProperty(t,"scrollBehavior")==="smooth"),l},bu=function(t,e,n){var i=t,s=t,o=fl(),a=o,l=e||50,c=Math.max(500,l*3),u=function(g,_){var m=fl();_||m-o>l?(s=i,i=g,a=o,o=m):n?i+=g:i=s+(g-s)/(m-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},f=function(g){var _=a,m=s,p=fl();return(g||g===0)&&g!==i&&u(g),o===a||p-a>c?0:(i+(n?m:-m))/((n?p:o)-_)*1e3};return{update:u,reset:d,getVelocity:f}},ul=function(t,e){return e&&!t._gsapAllow&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},c_=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},m_=function(){hl=En.core.globals().ScrollTrigger,hl&&hl.core&&cE()},g_=function(t){return En=t||d_(),!yu&&En&&typeof document<"u"&&document.body&&(_i=window,hs=document,fs=hs.documentElement,oa=hs.body,h_=[_i,hs,fs,oa],lE=En.utils.clamp,f_=En.core.context||function(){},Xs="onpointerenter"in oa?"pointer":"mouse",u_=sn.isTouch=_i.matchMedia&&_i.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in _i||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Gi=sn.eventTypes=("ontouchstart"in fs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in fs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return p_=0},500),m_(),yu=1),yu};Dn.op=un;fe.cache=0;var sn=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){yu||g_(En)||console.warn("Please gsap.registerPlugin(Observer)"),hl||m_();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,g=n.wheelSpeed,_=n.event,m=n.onDragStart,p=n.onDragEnd,y=n.onDrag,v=n.onPress,x=n.onRelease,E=n.onRight,w=n.onLeft,S=n.onUp,C=n.onDown,b=n.onChangeX,M=n.onChangeY,L=n.onChange,N=n.onToggleX,z=n.onToggleY,H=n.onHover,Z=n.onHoverEnd,X=n.onMove,tt=n.ignoreCheck,J=n.isNormalizer,at=n.onGestureStart,D=n.onGestureEnd,pt=n.onWheel,Ft=n.onEnable,te=n.onDisable,nt=n.onClick,st=n.scrollSpeed,Et=n.capture,lt=n.allowClicks,Tt=n.lockAxis,Nt=n.onLockAxis;this.target=a=Xn(a)||fs,this.vars=n,h&&(h=En.utils.toArray(h)),i=i||1e-9,s=s||0,g=g||1,st=st||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(_i.getComputedStyle(oa).lineHeight)||22);var K,ut,B,k,P,mt,rt,F=this,ft=0,Ut=0,xt=n.passive||!u,R=Ur(a,Dn),T=Ur(a,un),q=R(),Y=T(),$=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Gi[0]==="pointerdown",et=dl(a),wt=a.ownerDocument||hs,vt=[0,0,0],At=[0,0,0],qt=0,ht=function(){return qt=fl()},yt=function(Mt,Ht){return(F.event=Mt)&&h&&~h.indexOf(Mt.target)||Ht&&$&&Mt.pointerType!=="touch"||tt&&tt(Mt,Ht)},Wt=function(){F._vx.reset(),F._vy.reset(),ut.pause(),d&&d(F)},zt=function(){var Mt=F.deltaX=c_(vt),Ht=F.deltaY=c_(At),bt=Math.abs(Mt)>=i,Jt=Math.abs(Ht)>=i;L&&(bt||Jt)&&L(F,Mt,Ht,vt,At),bt&&(E&&F.deltaX>0&&E(F),w&&F.deltaX<0&&w(F),b&&b(F),N&&F.deltaX<0!=ft<0&&N(F),ft=F.deltaX,vt[0]=vt[1]=vt[2]=0),Jt&&(C&&F.deltaY>0&&C(F),S&&F.deltaY<0&&S(F),M&&M(F),z&&F.deltaY<0!=Ut<0&&z(F),Ut=F.deltaY,At[0]=At[1]=At[2]=0),(k||B)&&(X&&X(F),B&&(y(F),B=!1),k=!1),mt&&!(mt=!1)&&Nt&&Nt(F),P&&(pt(F),P=!1),K=0},Lt=function(Mt,Ht,bt){vt[bt]+=Mt,At[bt]+=Ht,F._vx.update(Mt),F._vy.update(Ht),c?K||(K=requestAnimationFrame(zt)):zt()},ne=function(Mt,Ht){Tt&&!rt&&(F.axis=rt=Math.abs(Mt)>Math.abs(Ht)?"x":"y",mt=!0),rt!=="y"&&(vt[2]+=Mt,F._vx.update(Mt,!0)),rt!=="x"&&(At[2]+=Ht,F._vy.update(Ht,!0)),c?K||(K=requestAnimationFrame(zt)):zt()},Qt=function(Mt){if(!yt(Mt,1)){Mt=ul(Mt,u);var Ht=Mt.clientX,bt=Mt.clientY,Jt=Ht-F.x,Gt=bt-F.y,Kt=F.isDragging;F.x=Ht,F.y=bt,(Kt||Math.abs(F.startX-Ht)>=s||Math.abs(F.startY-bt)>=s)&&(y&&(B=!0),Kt||(F.isDragging=!0),ne(Jt,Gt),Kt||m&&m(F))}},pe=F.onPress=function(gt){yt(gt,1)||gt&&gt.button||(F.axis=rt=null,ut.pause(),F.isPressed=!0,gt=ul(gt),ft=Ut=0,F.startX=F.x=gt.clientX,F.startY=F.y=gt.clientY,F._vx.reset(),F._vy.reset(),Wn(J?a:wt,Gi[1],Qt,xt,!0),F.deltaX=F.deltaY=0,v&&v(F))},O=F.onRelease=function(gt){if(!yt(gt,1)){Gn(J?a:wt,Gi[1],Qt,!0);var Mt=!isNaN(F.y-F.startY),Ht=F.isDragging,bt=Ht&&(Math.abs(F.x-F.startX)>3||Math.abs(F.y-F.startY)>3),Jt=ul(gt);!bt&&Mt&&(F._vx.reset(),F._vy.reset(),u&&lt&&En.delayedCall(.08,function(){if(fl()-qt>300&&!gt.defaultPrevented){if(gt.target.click)gt.target.click();else if(wt.createEvent){var Gt=wt.createEvent("MouseEvents");Gt.initMouseEvent("click",!0,!0,_i,1,Jt.screenX,Jt.screenY,Jt.clientX,Jt.clientY,!1,!1,!1,!1,0,null),gt.target.dispatchEvent(Gt)}}})),F.isDragging=F.isGesturing=F.isPressed=!1,d&&Ht&&!J&&ut.restart(!0),p&&Ht&&p(F),x&&x(F,bt)}},Rt=function(Mt){return Mt.touches&&Mt.touches.length>1&&(F.isGesturing=!0)&&at(Mt,F.isDragging)},I=function(){return(F.isGesturing=!1)||D(F)},W=function(Mt){if(!yt(Mt)){var Ht=R(),bt=T();Lt((Ht-q)*st,(bt-Y)*st,1),q=Ht,Y=bt,d&&ut.restart(!0)}},it=function(Mt){if(!yt(Mt)){Mt=ul(Mt,u),pt&&(P=!0);var Ht=(Mt.deltaMode===1?l:Mt.deltaMode===2?_i.innerHeight:1)*g;Lt(Mt.deltaX*Ht,Mt.deltaY*Ht,0),d&&!J&&ut.restart(!0)}},ct=function(Mt){if(!yt(Mt)){var Ht=Mt.clientX,bt=Mt.clientY,Jt=Ht-F.x,Gt=bt-F.y;F.x=Ht,F.y=bt,k=!0,d&&ut.restart(!0),(Jt||Gt)&&ne(Jt,Gt)}},Pt=function(Mt){F.event=Mt,H(F)},Yt=function(Mt){F.event=Mt,Z(F)},jt=function(Mt){return yt(Mt)||ul(Mt,u)&&nt(F)};ut=F._dc=En.delayedCall(f||.25,Wt).pause(),F.deltaX=F.deltaY=0,F._vx=bu(0,50,!0),F._vy=bu(0,50,!0),F.scrollX=R,F.scrollY=T,F.isDragging=F.isGesturing=F.isPressed=!1,f_(this),F.enable=function(gt){return F.isEnabled||(Wn(et?wt:a,"scroll",Rp),o.indexOf("scroll")>=0&&Wn(et?wt:a,"scroll",W,xt,Et),o.indexOf("wheel")>=0&&Wn(a,"wheel",it,xt,Et),(o.indexOf("touch")>=0&&u_||o.indexOf("pointer")>=0)&&(Wn(a,Gi[0],pe,xt,Et),Wn(wt,Gi[2],O),Wn(wt,Gi[3],O),lt&&Wn(a,"click",ht,!0,!0),nt&&Wn(a,"click",jt),at&&Wn(wt,"gesturestart",Rt),D&&Wn(wt,"gestureend",I),H&&Wn(a,Xs+"enter",Pt),Z&&Wn(a,Xs+"leave",Yt),X&&Wn(a,Xs+"move",ct)),F.isEnabled=!0,gt&&gt.type&&pe(gt),Ft&&Ft(F)),F},F.disable=function(){F.isEnabled&&(sa.filter(function(gt){return gt!==F&&dl(gt.target)}).length||Gn(et?wt:a,"scroll",Rp),F.isPressed&&(F._vx.reset(),F._vy.reset(),Gn(J?a:wt,Gi[1],Qt,!0)),Gn(et?wt:a,"scroll",W,Et),Gn(a,"wheel",it,Et),Gn(a,Gi[0],pe,Et),Gn(wt,Gi[2],O),Gn(wt,Gi[3],O),Gn(a,"click",ht,!0),Gn(a,"click",jt),Gn(wt,"gesturestart",Rt),Gn(wt,"gestureend",I),Gn(a,Xs+"enter",Pt),Gn(a,Xs+"leave",Yt),Gn(a,Xs+"move",ct),F.isEnabled=F.isPressed=F.isDragging=!1,te&&te(F))},F.kill=F.revert=function(){F.disable();var gt=sa.indexOf(F);gt>=0&&sa.splice(gt,1),Dr===F&&(Dr=0)},sa.push(F),J&&dl(a)&&(Dr=F),F.enable(_)},aE(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();sn.version="3.12.5";sn.create=function(r){return new sn(r)};sn.register=g_;sn.getAll=function(){return sa.slice()};sn.getById=function(r){return sa.filter(function(t){return t.vars.id===r})[0]};d_()&&En.registerPlugin(sn);var kt,ca,ve,Qe,Xi,Ge,U_,zu,El,yl,ml,Su,Un,Hu,Fp,Yn,__,x_,ua,N_,Pp,O_,qn,zp,F_,z_,ds,Bp,Wp,ha,Xp,Bu,kp,Ip,wu=1,Nn=Date.now,Lp=Nn(),Ii=0,gl=0,v_=function(t,e,n){var i=vi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},y_=function(t,e){return e&&(!vi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},uE=function r(){return gl&&requestAnimationFrame(r)},M_=function(){return Hu=1},b_=function(){return Hu=0},or=function(t){return t},_l=function(t){return Math.round(t*1e5)/1e5||0},B_=function(){return typeof window<"u"},k_=function(){return kt||B_()&&(kt=window.gsap)&&kt.registerPlugin&&kt},Ks=function(t){return!!~U_.indexOf(t)},V_=function(t){return(t==="Height"?Xp:ve["inner"+t])||Xi["client"+t]||Ge["client"+t]},H_=function(t){return Nr(t,"getBoundingClientRect")||(Ks(t)?function(){return Fu.width=ve.innerWidth,Fu.height=Xp,Fu}:function(){return Or(t)})},hE=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Nr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?V_(s):t["client"+s])||0}},fE=function(t,e){return!e||~Wi.indexOf(t)?H_(t):function(){return Fu}},ar=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Nr(t,n))?o()-H_(t)()[s]:Ks(t)?(Xi[n]||Ge[n])-V_(i):t[n]-t["offset"+i])},Tu=function(t,e){for(var n=0;n<ua.length;n+=3)(!e||~e.indexOf(ua[n+1]))&&t(ua[n],ua[n+1],ua[n+2])},vi=function(t){return typeof t=="string"},Zn=function(t){return typeof t=="function"},xl=function(t){return typeof t=="number"},qs=function(t){return typeof t=="object"},pl=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Dp=function(t,e){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t)}):e(t);n&&n.totalTime&&(t.callbackAnimation=n)}},aa=Math.abs,G_="left",W_="top",qp="right",Yp="bottom",$s="width",Zs="height",Ml="Right",bl="Left",Sl="Top",wl="Bottom",hn="padding",Ri="margin",da="Width",$p="Height",gn="px",Pi=function(t){return ve.getComputedStyle(t)},dE=function(t){var e=Pi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},S_=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Or=function(t,e){var n=e&&Pi(t)[Fp]!=="matrix(1, 0, 0, 1, 0, 0)"&&kt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect();return n&&n.progress(0).kill(),i},ku=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},X_=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},pE=function(t){return function(e){return kt.utils.snap(X_(t),e)}},Zp=function(t){var e=kt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},mE=function(t){return function(e,n){return Zp(X_(t))(e,n.direction)}},Eu=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},bn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},Mn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Au=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},w_={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Cu={toggleActions:"play",anticipatePin:0},Vu={top:0,left:0,center:.5,bottom:1,right:1},Du=function(t,e){if(vi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Vu?Vu[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Ru=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,g=Qe.createElement("div"),_=Ks(n)||Nr(n,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,p=_?Ge:n,y=t.indexOf("start")!==-1,v=y?c:u,x="border-color:"+v+";font-size:"+d+";color:"+v+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return x+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(x+=(i===un?qp:Yp)+":"+(o+parseFloat(f))+"px;"),a&&(x+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=y,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=x,g.innerText=e||e===0?t+"-"+e:t,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+i.op.d2],Uu(g,0,i,y),g},Uu=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+da]=1,s["border"+a+da]=0,s[n.p]=e+"px",kt.set(t,s)},de=[],Vp={},Al,T_=function(){return Nn()-Ii>34&&(Al||(Al=requestAnimationFrame(Fr)))},la=function(){(!qn||!qn.isPressed||qn.startX>Ge.clientWidth)&&(fe.cache++,qn?Al||(Al=requestAnimationFrame(Fr)):Fr(),Ii||Qs("scrollStart"),Ii=Nn())},Up=function(){z_=ve.innerWidth,F_=ve.innerHeight},vl=function(){fe.cache++,!Un&&!O_&&!Qe.fullscreenElement&&!Qe.webkitFullscreenElement&&(!zp||z_!==ve.innerWidth||Math.abs(ve.innerHeight-F_)>ve.innerHeight*.25)&&zu.restart(!0)},js={},gE=[],q_=function r(){return Mn(he,"scrollEnd",r)||Ys(!0)},Qs=function(t){return js[t]&&js[t].map(function(e){return e()})||gE},xi=[],Y_=function(t){for(var e=0;e<xi.length;e+=5)(!t||xi[e+4]&&xi[e+4].query===t)&&(xi[e].style.cssText=xi[e+1],xi[e].getBBox&&xi[e].setAttribute("transform",xi[e+2]||""),xi[e+3].uncache=1)},Jp=function(t,e){var n;for(Yn=0;Yn<de.length;Yn++)n=de[Yn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));Bu=!0,e&&Y_(e),e||Qs("revert")},$_=function(t,e){fe.cache++,(e||!$n)&&fe.forEach(function(n){return Zn(n)&&n.cacheID++&&(n.rec=0)}),vi(t)&&(ve.history.scrollRestoration=Wp=t)},$n,Js=0,E_,_E=function(){if(E_!==Js){var t=E_=Js;requestAnimationFrame(function(){return t===Js&&Ys(!0)})}},Z_=function(){Ge.appendChild(ha),Xp=!qn&&ha.offsetHeight||ve.innerHeight,Ge.removeChild(ha)},A_=function(t){return El(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Ys=function(t,e){if(Ii&&!t&&!Bu){bn(he,"scrollEnd",q_);return}Z_(),$n=he.isRefreshing=!0,fe.forEach(function(i){return Zn(i)&&++i.cacheID&&(i.rec=i())});var n=Qs("refreshInit");N_&&he.sort(),e||Jp(),fe.forEach(function(i){Zn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),de.slice(0).forEach(function(i){return i.refresh()}),Bu=!1,de.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),kp=1,A_(!0),de.forEach(function(i){var s=ar(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),A_(!1),kp=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),fe.forEach(function(i){Zn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),$_(Wp,1),zu.pause(),Js++,$n=2,Fr(2),de.forEach(function(i){return Zn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),$n=he.isRefreshing=!1,Qs("refresh")},Hp=0,Nu=1,Tl,Fr=function(t){if(t===2||!$n&&!Bu){he.isUpdating=!0,Tl&&Tl.update(0);var e=de.length,n=Nn(),i=n-Lp>=50,s=e&&de[0].scroll();if(Nu=Hp>s?-1:1,$n||(Hp=s),i&&(Ii&&!Hu&&n-Ii>200&&(Ii=0,Qs("scrollEnd")),ml=Lp,Lp=n),Nu<0){for(Yn=e;Yn-- >0;)de[Yn]&&de[Yn].update(0,i);Nu=1}else for(Yn=0;Yn<e;Yn++)de[Yn]&&de[Yn].update(0,i);he.isUpdating=!1}Al=0},Gp=[G_,W_,Yp,qp,Ri+wl,Ri+Ml,Ri+Sl,Ri+bl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ou=Gp.concat([$s,Zs,"boxSizing","max"+da,"max"+$p,"position",Ri,hn,hn+Sl,hn+Ml,hn+wl,hn+bl]),xE=function(t,e,n){fa(n);var i=t._gsap;if(i.spacerIsNative)fa(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},Np=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Gp.length,o=e.style,a=t.style,l;s--;)l=Gp[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Yp]=a[qp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[$s]=ku(t,Dn)+gn,o[Zs]=ku(t,un)+gn,o[hn]=a[Ri]=a[W_]=a[G_]="0",fa(i),a[$s]=a["max"+da]=n[$s],a[Zs]=a["max"+$p]=n[Zs],a[hn]=n[hn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},vE=/([A-Z])/g,fa=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||kt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(vE,"-$1").toLowerCase())}},Pu=function(t){for(var e=Ou.length,n=t.style,i=[],s=0;s<e;s++)i.push(Ou[s],n[Ou[s]]);return i.t=t,i},yE=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Fu={left:0,top:0},C_=function(t,e,n,i,s,o,a,l,c,u,d,f,h,g){Zn(t)&&(t=t(l)),vi(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Du("0"+t.substr(3),n):0));var _=h?h.time():0,m,p,y;if(h&&h.seek(0),isNaN(t)||(t=+t),xl(t))h&&(t=kt.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,t)),a&&Uu(a,n,i,!0);else{Zn(e)&&(e=e(l));var v=(t||"0").split(" "),x,E,w,S;y=Xn(e,l)||Ge,x=Or(y)||{},(!x||!x.left&&!x.top)&&Pi(y).display==="none"&&(S=y.style.display,y.style.display="block",x=Or(y),S?y.style.display=S:y.style.removeProperty("display")),E=Du(v[0],x[i.d]),w=Du(v[1]||"0",n),t=x[i.p]-c[i.p]-u+E+s-w,a&&Uu(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var C=t+n,b=o._isStart;m="scroll"+i.d2,Uu(o,C,i,b&&C>20||!b&&(d?Math.max(Ge[m],Xi[m]):o.parentNode[m])<=C+1),d&&(c=Or(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+gn))}return h&&y&&(m=Or(y),h.seek(f),p=Or(y),h._caScrollDist=m[i.p]-p[i.p],t=t/h._caScrollDist*f),h&&h.seek(_),h?t:Math.round(t)},ME=/(webkit|moz|length|cssText|inset)/i,R_=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Ge){t._stOrig=s.cssText,a=Pi(t);for(o in a)!+o&&!ME.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;kt.core.getCache(t).uncache=1,e.appendChild(t)}},J_=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=o,o}},Iu=function(t,e,n){var i={};i[e.p]="+="+n,kt.set(t,i)},P_=function(t,e){var n=Ur(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,d){var f=o.tween,h=l.onComplete,g={};c=c||n();var _=J_(n,c,function(){f.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return _(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){fe.cache++,o.tween&&Fr()},l.onComplete=function(){o.tween=0,h&&h.call(f)},f=o.tween=kt.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},bn(t,"wheel",n.wheelHandler),he.isTouch&&bn(t,"touchmove",n.wheelHandler),s},he=(function(){function r(e,n){ca||r.register(kt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Bp(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!gl){this.update=this.refresh=this.kill=or;return}n=S_(vi(n)||xl(n)||n.nodeType?{trigger:n}:n,Cu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,g=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,y=s.onSnapComplete,v=s.once,x=s.snap,E=s.pinReparent,w=s.pinSpacer,S=s.containerAnimation,C=s.fastScrollEnd,b=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Dn:un,L=!d&&d!==0,N=Xn(n.scroller||ve),z=kt.core.getCache(N),H=Ks(N),Z=("pinType"in n?n.pinType:Nr(N,"pinType")||H&&"fixed")==="fixed",X=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],tt=L&&n.toggleActions.split(" "),J="markers"in n?n.markers:Cu.markers,at=H?0:parseFloat(Pi(N)["border"+M.p2+da])||0,D=this,pt=n.onRefreshInit&&function(){return n.onRefreshInit(D)},Ft=hE(N,H,M),te=fE(N,H),nt=0,st=0,Et=0,lt=Ur(N,M),Tt,Nt,K,ut,B,k,P,mt,rt,F,ft,Ut,xt,R,T,q,Y,$,et,wt,vt,At,qt,ht,yt,Wt,zt,Lt,ne,Qt,pe,O,Rt,I,W,it,ct,Pt,Yt;if(D._startClamp=D._endClamp=!1,D._dir=M,m*=45,D.scroller=N,D.scroll=S?S.time.bind(S):lt,ut=lt(),D.vars=n,i=i||n.animation,"refreshPriority"in n&&(N_=1,n.refreshPriority===-9999&&(Tl=D)),z.tweenScroll=z.tweenScroll||{top:P_(N,un),left:P_(N,Dn)},D.tweenTo=Tt=z.tweenScroll[M.p],D.scrubDuration=function(bt){Rt=xl(bt)&&bt,Rt?O?O.duration(bt):O=kt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Rt,paused:!0,onComplete:function(){return p&&p(D)}}):(O&&O.progress(1).kill(),O=0)},i&&(i.vars.lazy=!1,i._initted&&!D.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),D.animation=i.pause(),i.scrollTrigger=D,D.scrubDuration(d),Qt=0,l||(l=i.vars.id)),x&&((!qs(x)||x.push)&&(x={snapTo:x}),"scrollBehavior"in Ge.style&&kt.set(H?[Ge,Xi]:N,{scrollBehavior:"auto"}),fe.forEach(function(bt){return Zn(bt)&&bt.target===(H?Qe.scrollingElement||Xi:N)&&(bt.smooth=!1)}),K=Zn(x.snapTo)?x.snapTo:x.snapTo==="labels"?pE(i):x.snapTo==="labelsDirectional"?mE(i):x.directional!==!1?function(bt,Jt){return Zp(x.snapTo)(bt,Nn()-st<500?0:Jt.direction)}:kt.utils.snap(x.snapTo),I=x.duration||{min:.1,max:2},I=qs(I)?yl(I.min,I.max):yl(I,I),W=kt.delayedCall(x.delay||Rt/2||.1,function(){var bt=lt(),Jt=Nn()-st<500,Gt=Tt.tween;if((Jt||Math.abs(D.getVelocity())<10)&&!Gt&&!Hu&&nt!==bt){var Kt=(bt-k)/R,De=i&&!L?i.totalProgress():Kt,oe=Jt?0:(De-pe)/(Nn()-ml)*1e3||0,be=kt.utils.clamp(-Kt,1-Kt,aa(oe/2)*oe/.185),We=Kt+(x.inertia===!1?0:be),we,Ee,_e=x,On=_e.onStart,le=_e.onInterrupt,Xe=_e.onComplete;if(we=K(We,D),xl(we)||(we=We),Ee=Math.round(k+we*R),bt<=P&&bt>=k&&Ee!==bt){if(Gt&&!Gt._initted&&Gt.data<=aa(Ee-bt))return;x.inertia===!1&&(be=we-Kt),Tt(Ee,{duration:I(aa(Math.max(aa(We-De),aa(we-De))*.185/oe/.05||0)),ease:x.ease||"power3",data:aa(Ee-bt),onInterrupt:function(){return W.restart(!0)&&le&&le(D)},onComplete:function(){D.update(),nt=lt(),i&&(O?O.resetTo("totalProgress",we,i._tTime/i._tDur):i.progress(we)),Qt=pe=i&&!L?i.totalProgress():D.progress,y&&y(D),Xe&&Xe(D)}},bt,be*R,Ee-bt-be*R),On&&On(D,Tt.tween)}}else D.isActive&&nt!==bt&&W.restart(!0)}).pause()),l&&(Vp[l]=D),f=D.trigger=Xn(f||h!==!0&&h),Yt=f&&f._gsap&&f._gsap.stRevert,Yt&&(Yt=Yt(D)),h=h===!0?f:Xn(h),vi(a)&&(a={targets:f,className:a}),h&&(g===!1||g===Ri||(g=!g&&h.parentNode&&h.parentNode.style&&Pi(h.parentNode).display==="flex"?!1:hn),D.pin=h,Nt=kt.core.getCache(h),Nt.spacer?T=Nt.pinState:(w&&(w=Xn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Nt.spacerIsNative=!!w,w&&(Nt.spacerState=Pu(w))),Nt.spacer=$=w||Qe.createElement("div"),$.classList.add("pin-spacer"),l&&$.classList.add("pin-spacer-"+l),Nt.pinState=T=Pu(h)),n.force3D!==!1&&kt.set(h,{force3D:!0}),D.spacer=$=Nt.spacer,ne=Pi(h),ht=ne[g+M.os2],wt=kt.getProperty(h),vt=kt.quickSetter(h,M.a,gn),Np(h,$,ne),Y=Pu(h)),J){Ut=qs(J)?S_(J,w_):w_,F=Ru("scroller-start",l,N,M,Ut,0),ft=Ru("scroller-end",l,N,M,Ut,0,F),et=F["offset"+M.op.d2];var jt=Xn(Nr(N,"content")||N);mt=this.markerStart=Ru("start",l,jt,M,Ut,et,0,S),rt=this.markerEnd=Ru("end",l,jt,M,Ut,et,0,S),S&&(Pt=kt.quickSetter([mt,rt],M.a,gn)),!Z&&!(Wi.length&&Nr(N,"fixedMarkers")===!0)&&(dE(H?Ge:N),kt.set([F,ft],{force3D:!0}),Wt=kt.quickSetter(F,M.a,gn),Lt=kt.quickSetter(ft,M.a,gn))}if(S){var gt=S.vars.onUpdate,Mt=S.vars.onUpdateParams;S.eventCallback("onUpdate",function(){D.update(0,0,1),gt&&gt.apply(S,Mt||[])})}if(D.previous=function(){return de[de.indexOf(D)-1]},D.next=function(){return de[de.indexOf(D)+1]},D.revert=function(bt,Jt){if(!Jt)return D.kill(!0);var Gt=bt!==!1||!D.enabled,Kt=Un;Gt!==D.isReverted&&(Gt&&(it=Math.max(lt(),D.scroll.rec||0),Et=D.progress,ct=i&&i.progress()),mt&&[mt,rt,F,ft].forEach(function(De){return De.style.display=Gt?"none":"block"}),Gt&&(Un=D,D.update(Gt)),h&&(!E||!D.isActive)&&(Gt?xE(h,$,T):Np(h,$,Pi(h),yt)),Gt||D.update(Gt),Un=Kt,D.isReverted=Gt)},D.refresh=function(bt,Jt,Gt,Kt){if(!((Un||!D.enabled)&&!Jt)){if(h&&bt&&Ii){bn(r,"scrollEnd",q_);return}!$n&&pt&&pt(D),Un=D,Tt.tween&&!Gt&&(Tt.tween.kill(),Tt.tween=0),O&&O.pause(),_&&i&&i.revert({kill:!1}).invalidate(),D.isReverted||D.revert(!0,!0),D._subPinOffset=!1;var De=Ft(),oe=te(),be=S?S.duration():ar(N,M),We=R<=.01,we=0,Ee=Kt||0,_e=qs(Gt)?Gt.end:n.end,On=n.endTrigger||f,le=qs(Gt)?Gt.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),Xe=D.pinnedContainer=n.pinnedContainer&&Xn(n.pinnedContainer,D),A=f&&Math.max(0,de.indexOf(D))||0,V=A,j,Q,G,_t,St,It,Ot,ee,ie,Vt,re,Se,Ae;for(J&&qs(Gt)&&(Se=kt.getProperty(F,M.p),Ae=kt.getProperty(ft,M.p));V--;)It=de[V],It.end||It.refresh(0,1)||(Un=D),Ot=It.pin,Ot&&(Ot===f||Ot===h||Ot===Xe)&&!It.isReverted&&(Vt||(Vt=[]),Vt.unshift(It),It.revert(!0,!0)),It!==de[V]&&(A--,V--);for(Zn(le)&&(le=le(D)),le=v_(le,"start",D),k=C_(le,f,De,M,lt(),mt,F,D,oe,at,Z,be,S,D._startClamp&&"_startClamp")||(h?-.001:0),Zn(_e)&&(_e=_e(D)),vi(_e)&&!_e.indexOf("+=")&&(~_e.indexOf(" ")?_e=(vi(le)?le.split(" ")[0]:"")+_e:(we=Du(_e.substr(2),De),_e=vi(le)?le:(S?kt.utils.mapRange(0,S.duration(),S.scrollTrigger.start,S.scrollTrigger.end,k):k)+we,On=f)),_e=v_(_e,"end",D),P=Math.max(k,C_(_e||(On?"100% 0":be),On,De,M,lt()+we,rt,ft,D,oe,at,Z,be,S,D._endClamp&&"_endClamp"))||-.001,we=0,V=A;V--;)It=de[V],Ot=It.pin,Ot&&It.start-It._pinPush<=k&&!S&&It.end>0&&(j=It.end-(D._startClamp?Math.max(0,It.start):It.start),(Ot===f&&It.start-It._pinPush<k||Ot===Xe)&&isNaN(le)&&(we+=j*(1-It.progress)),Ot===h&&(Ee+=j));if(k+=we,P+=we,D._startClamp&&(D._startClamp+=we),D._endClamp&&!$n&&(D._endClamp=P||-.001,P=Math.min(P,ar(N,M))),R=P-k||(k-=.01)&&.001,We&&(Et=kt.utils.clamp(0,1,kt.utils.normalize(k,P,it))),D._pinPush=Ee,mt&&we&&(j={},j[M.a]="+="+we,Xe&&(j[M.p]="-="+lt()),kt.set([mt,rt],j)),h&&!(kp&&D.end>=ar(N,M)))j=Pi(h),_t=M===un,G=lt(),At=parseFloat(wt(M.a))+Ee,!be&&P>1&&(re=(H?Qe.scrollingElement||Xi:N).style,re={style:re,value:re["overflow"+M.a.toUpperCase()]},H&&Pi(Ge)["overflow"+M.a.toUpperCase()]!=="scroll"&&(re.style["overflow"+M.a.toUpperCase()]="scroll")),Np(h,$,j),Y=Pu(h),Q=Or(h,!0),ee=Z&&Ur(N,_t?Dn:un)(),g?(yt=[g+M.os2,R+Ee+gn],yt.t=$,V=g===hn?ku(h,M)+R+Ee:0,V&&(yt.push(M.d,V+gn),$.style.flexBasis!=="auto"&&($.style.flexBasis=V+gn)),fa(yt),Xe&&de.forEach(function(ln){ln.pin===Xe&&ln.vars.pinSpacing!==!1&&(ln._subPinOffset=!0)}),Z&&lt(it)):(V=ku(h,M),V&&$.style.flexBasis!=="auto"&&($.style.flexBasis=V+gn)),Z&&(St={top:Q.top+(_t?G-k:ee)+gn,left:Q.left+(_t?ee:G-k)+gn,boxSizing:"border-box",position:"fixed"},St[$s]=St["max"+da]=Math.ceil(Q.width)+gn,St[Zs]=St["max"+$p]=Math.ceil(Q.height)+gn,St[Ri]=St[Ri+Sl]=St[Ri+Ml]=St[Ri+wl]=St[Ri+bl]="0",St[hn]=j[hn],St[hn+Sl]=j[hn+Sl],St[hn+Ml]=j[hn+Ml],St[hn+wl]=j[hn+wl],St[hn+bl]=j[hn+bl],q=yE(T,St,E),$n&&lt(0)),i?(ie=i._initted,Pp(1),i.render(i.duration(),!0,!0),qt=wt(M.a)-At+R+Ee,zt=Math.abs(R-qt)>1,Z&&zt&&q.splice(q.length-2,2),i.render(0,!0,!0),ie||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Pp(0)):qt=R,re&&(re.value?re.style["overflow"+M.a.toUpperCase()]=re.value:re.style.removeProperty("overflow-"+M.a));else if(f&&lt()&&!S)for(Q=f.parentNode;Q&&Q!==Ge;)Q._pinOffset&&(k-=Q._pinOffset,P-=Q._pinOffset),Q=Q.parentNode;Vt&&Vt.forEach(function(ln){return ln.revert(!1,!0)}),D.start=k,D.end=P,ut=B=$n?it:lt(),!S&&!$n&&(ut<it&&lt(it),D.scroll.rec=0),D.revert(!1,!0),st=Nn(),W&&(nt=-1,W.restart(!0)),Un=0,i&&L&&(i._initted||ct)&&i.progress()!==ct&&i.progress(ct||0,!0).render(i.time(),!0,!0),(We||Et!==D.progress||S||_)&&(i&&!L&&i.totalProgress(S&&k<-.001&&!Et?kt.utils.normalize(k,P,0):Et,!0),D.progress=We||(ut-k)/R===Et?0:Et),h&&g&&($._pinOffset=Math.round(D.progress*qt)),O&&O.invalidate(),isNaN(Se)||(Se-=kt.getProperty(F,M.p),Ae-=kt.getProperty(ft,M.p),Iu(F,M,Se),Iu(mt,M,Se-(Kt||0)),Iu(ft,M,Ae),Iu(rt,M,Ae-(Kt||0))),We&&!$n&&D.update(),u&&!$n&&!xt&&(xt=!0,u(D),xt=!1)}},D.getVelocity=function(){return(lt()-B)/(Nn()-ml)*1e3||0},D.endAnimation=function(){pl(D.callbackAnimation),i&&(O?O.progress(1):i.paused()?L||pl(i,D.direction<0,1):pl(i,i.reversed()))},D.labelToScroll=function(bt){return i&&i.labels&&(k||D.refresh()||k)+i.labels[bt]/i.duration()*R||0},D.getTrailing=function(bt){var Jt=de.indexOf(D),Gt=D.direction>0?de.slice(0,Jt).reverse():de.slice(Jt+1);return(vi(bt)?Gt.filter(function(Kt){return Kt.vars.preventOverlaps===bt}):Gt).filter(function(Kt){return D.direction>0?Kt.end<=k:Kt.start>=P})},D.update=function(bt,Jt,Gt){if(!(S&&!Gt&&!bt)){var Kt=$n===!0?it:D.scroll(),De=bt?0:(Kt-k)/R,oe=De<0?0:De>1?1:De||0,be=D.progress,We,we,Ee,_e,On,le,Xe,A;if(Jt&&(B=ut,ut=S?lt():Kt,x&&(pe=Qt,Qt=i&&!L?i.totalProgress():oe)),m&&h&&!Un&&!wu&&Ii&&(!oe&&k<Kt+(Kt-B)/(Nn()-ml)*m?oe=1e-4:oe===1&&P>Kt+(Kt-B)/(Nn()-ml)*m&&(oe=.9999)),oe!==be&&D.enabled){if(We=D.isActive=!!oe&&oe<1,we=!!be&&be<1,le=We!==we,On=le||!!oe!=!!be,D.direction=oe>be?1:-1,D.progress=oe,On&&!Un&&(Ee=oe&&!be?0:oe===1?1:be===1?2:3,L&&(_e=!le&&tt[Ee+1]!=="none"&&tt[Ee+1]||tt[Ee],A=i&&(_e==="complete"||_e==="reset"||_e in i))),b&&(le||A)&&(A||d||!i)&&(Zn(b)?b(D):D.getTrailing(b).forEach(function(G){return G.endAnimation()})),L||(O&&!Un&&!wu?(O._dp._time-O._start!==O._time&&O.render(O._dp._time-O._start),O.resetTo?O.resetTo("totalProgress",oe,i._tTime/i._tDur):(O.vars.totalProgress=oe,O.invalidate().restart())):i&&i.totalProgress(oe,!!(Un&&(st||bt)))),h){if(bt&&g&&($.style[g+M.os2]=ht),!Z)vt(_l(At+qt*oe));else if(On){if(Xe=!bt&&oe>be&&P+1>Kt&&Kt+1>=ar(N,M),E)if(!bt&&(We||Xe)){var V=Or(h,!0),j=Kt-k;R_(h,Ge,V.top+(M===un?j:0)+gn,V.left+(M===un?0:j)+gn)}else R_(h,$);fa(We||Xe?q:Y),zt&&oe<1&&We||vt(At+(oe===1&&!Xe?qt:0))}}x&&!Tt.tween&&!Un&&!wu&&W.restart(!0),a&&(le||v&&oe&&(oe<1||!Ip))&&El(a.targets).forEach(function(G){return G.classList[We||v?"add":"remove"](a.className)}),o&&!L&&!bt&&o(D),On&&!Un?(L&&(A&&(_e==="complete"?i.pause().totalProgress(1):_e==="reset"?i.restart(!0).pause():_e==="restart"?i.restart(!0):i[_e]()),o&&o(D)),(le||!Ip)&&(c&&le&&Dp(D,c),X[Ee]&&Dp(D,X[Ee]),v&&(oe===1?D.kill(!1,1):X[Ee]=0),le||(Ee=oe===1?1:3,X[Ee]&&Dp(D,X[Ee]))),C&&!We&&Math.abs(D.getVelocity())>(xl(C)?C:2500)&&(pl(D.callbackAnimation),O?O.progress(1):pl(i,_e==="reverse"?1:!oe,1))):L&&o&&!Un&&o(D)}if(Lt){var Q=S?Kt/S.duration()*(S._caScrollDist||0):Kt;Wt(Q+(F._isFlipped?1:0)),Lt(Q)}Pt&&Pt(-Kt/S.duration()*(S._caScrollDist||0))}},D.enable=function(bt,Jt){D.enabled||(D.enabled=!0,bn(N,"resize",vl),H||bn(N,"scroll",la),pt&&bn(r,"refreshInit",pt),bt!==!1&&(D.progress=Et=0,ut=B=nt=lt()),Jt!==!1&&D.refresh())},D.getTween=function(bt){return bt&&Tt?Tt.tween:O},D.setPositions=function(bt,Jt,Gt,Kt){if(S){var De=S.scrollTrigger,oe=S.duration(),be=De.end-De.start;bt=De.start+be*bt/oe,Jt=De.start+be*Jt/oe}D.refresh(!1,!1,{start:y_(bt,Gt&&!!D._startClamp),end:y_(Jt,Gt&&!!D._endClamp)},Kt),D.update()},D.adjustPinSpacing=function(bt){if(yt&&bt){var Jt=yt.indexOf(M.d)+1;yt[Jt]=parseFloat(yt[Jt])+bt+gn,yt[1]=parseFloat(yt[1])+bt+gn,fa(yt)}},D.disable=function(bt,Jt){if(D.enabled&&(bt!==!1&&D.revert(!0,!0),D.enabled=D.isActive=!1,Jt||O&&O.pause(),it=0,Nt&&(Nt.uncache=1),pt&&Mn(r,"refreshInit",pt),W&&(W.pause(),Tt.tween&&Tt.tween.kill()&&(Tt.tween=0)),!H)){for(var Gt=de.length;Gt--;)if(de[Gt].scroller===N&&de[Gt]!==D)return;Mn(N,"resize",vl),H||Mn(N,"scroll",la)}},D.kill=function(bt,Jt){D.disable(bt,Jt),O&&!Jt&&O.kill(),l&&delete Vp[l];var Gt=de.indexOf(D);Gt>=0&&de.splice(Gt,1),Gt===Yn&&Nu>0&&Yn--,Gt=0,de.forEach(function(Kt){return Kt.scroller===D.scroller&&(Gt=1)}),Gt||$n||(D.scroll.rec=0),i&&(i.scrollTrigger=null,bt&&i.revert({kill:!1}),Jt||i.kill()),mt&&[mt,rt,F,ft].forEach(function(Kt){return Kt.parentNode&&Kt.parentNode.removeChild(Kt)}),Tl===D&&(Tl=0),h&&(Nt&&(Nt.uncache=1),Gt=0,de.forEach(function(Kt){return Kt.pin===h&&Gt++}),Gt||(Nt.spacer=0)),n.onKill&&n.onKill(D)},de.push(D),D.enable(!1,!1),Yt&&Yt(D),i&&i.add&&!R){var Ht=D.update;D.update=function(){D.update=Ht,k||P||D.refresh()},kt.delayedCall(.01,D.update),R=.01,k=P=0}else D.refresh();h&&_E()},r.register=function(n){return ca||(kt=n||k_(),B_()&&window.document&&r.enable(),ca=gl),ca},r.defaults=function(n){if(n)for(var i in n)Cu[i]=n[i];return Cu},r.disable=function(n,i){gl=0,de.forEach(function(o){return o[i?"kill":"disable"](n)}),Mn(ve,"wheel",la),Mn(Qe,"scroll",la),clearInterval(Su),Mn(Qe,"touchcancel",or),Mn(Ge,"touchstart",or),Eu(Mn,Qe,"pointerdown,touchstart,mousedown",M_),Eu(Mn,Qe,"pointerup,touchend,mouseup",b_),zu.kill(),Tu(Mn);for(var s=0;s<fe.length;s+=3)Au(Mn,fe[s],fe[s+1]),Au(Mn,fe[s],fe[s+2])},r.enable=function(){if(ve=window,Qe=document,Xi=Qe.documentElement,Ge=Qe.body,kt&&(El=kt.utils.toArray,yl=kt.utils.clamp,Bp=kt.core.context||or,Pp=kt.core.suppressOverwrites||or,Wp=ve.history.scrollRestoration||"auto",Hp=ve.pageYOffset,kt.core.globals("ScrollTrigger",r),Ge)){gl=1,ha=document.createElement("div"),ha.style.height="100vh",ha.style.position="absolute",Z_(),uE(),sn.register(kt),r.isTouch=sn.isTouch,ds=sn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),zp=sn.isTouch===1,bn(ve,"wheel",la),U_=[ve,Qe,Xi,Ge],kt.matchMedia?(r.matchMedia=function(l){var c=kt.matchMedia(),u;for(u in l)c.add(u,l[u]);return c},kt.addEventListener("matchMediaInit",function(){return Jp()}),kt.addEventListener("matchMediaRevert",function(){return Y_()}),kt.addEventListener("matchMedia",function(){Ys(0,1),Qs("matchMedia")}),kt.matchMedia("(orientation: portrait)",function(){return Up(),Up})):console.warn("Requires GSAP 3.11.0 or later"),Up(),bn(Qe,"scroll",la);var n=Ge.style,i=n.borderTopStyle,s=kt.core.Animation.prototype,o,a;for(s.revert||Object.defineProperty(s,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",o=Or(Ge),un.m=Math.round(o.top+un.sc())||0,Dn.m=Math.round(o.left+Dn.sc())||0,i?n.borderTopStyle=i:n.removeProperty("border-top-style"),Su=setInterval(T_,250),kt.delayedCall(.5,function(){return wu=0}),bn(Qe,"touchcancel",or),bn(Ge,"touchstart",or),Eu(bn,Qe,"pointerdown,touchstart,mousedown",M_),Eu(bn,Qe,"pointerup,touchend,mouseup",b_),Fp=kt.utils.checkPrefix("transform"),Ou.push(Fp),ca=Nn(),zu=kt.delayedCall(.2,Ys).pause(),ua=[Qe,"visibilitychange",function(){var l=ve.innerWidth,c=ve.innerHeight;Qe.hidden?(__=l,x_=c):(__!==l||x_!==c)&&vl()},Qe,"DOMContentLoaded",Ys,ve,"load",Ys,ve,"resize",vl],Tu(bn),de.forEach(function(l){return l.enable(0,1)}),a=0;a<fe.length;a+=3)Au(Mn,fe[a],fe[a+1]),Au(Mn,fe[a],fe[a+2])}},r.config=function(n){"limitCallbacks"in n&&(Ip=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Su)||(Su=i)&&setInterval(T_,i),"ignoreMobileResize"in n&&(zp=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Tu(Mn)||Tu(bn,n.autoRefreshEvents||"none"),O_=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Xn(n),o=fe.indexOf(s),a=Ks(s);~o&&fe.splice(o,a?6:2),i&&(a?Wi.unshift(ve,i,Ge,i,Xi,i):Wi.unshift(s,i))},r.clearMatchMedia=function(n){de.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(vi(n)?Xn(n):n).getBoundingClientRect(),a=o[s?$s:Zs]*i||0;return s?o.right-a>0&&o.left+a<ve.innerWidth:o.bottom-a>0&&o.top+a<ve.innerHeight},r.positionInViewport=function(n,i,s){vi(n)&&(n=Xn(n));var o=n.getBoundingClientRect(),a=o[s?$s:Zs],l=i==null?a/2:i in Vu?Vu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ve.innerWidth:(o.top+l)/ve.innerHeight},r.killAll=function(n){if(de.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=js.killAll||[];js={},i.forEach(function(s){return s()})}},r})();he.version="3.12.5";he.saveStyles=function(r){return r?El(r).forEach(function(t){if(t&&t.style){var e=xi.indexOf(t);e>=0&&xi.splice(e,5),xi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),kt.core.getCache(t),Bp())}}):xi};he.revert=function(r,t){return Jp(!r,t)};he.create=function(r,t){return new he(r,t)};he.refresh=function(r){return r?vl():(ca||he.register())&&Ys(!0)};he.update=function(r){return++fe.cache&&Fr(r===!0?2:0)};he.clearScrollMemory=$_;he.maxScroll=function(r,t){return ar(r,t?Dn:un)};he.getScrollFunc=function(r,t){return Ur(Xn(r),t?Dn:un)};he.getById=function(r){return Vp[r]};he.getAll=function(){return de.filter(function(r){return r.vars.id!=="ScrollSmoother"})};he.isScrolling=function(){return!!Ii};he.snapDirectional=Zp;he.addEventListener=function(r,t){var e=js[r]||(js[r]=[]);~e.indexOf(t)||e.push(t)};he.removeEventListener=function(r,t){var e=js[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};he.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var d=[],f=[],h=kt.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(g){d.length||h.restart(!0),d.push(g.trigger),f.push(g),s<=d.length&&h.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&Zn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Zn(s)&&(s=s(),bn(he,"refresh",function(){return s=t.batchMax()})),El(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(he.create(c))}),e};var I_=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},Op=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(sn.isTouch?" pinch-zoom":""):"none",t===Xi&&r(Ge,e)},Lu={auto:1,scroll:1},bE=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||kt.core.getCache(s),a=Nn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ge&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Lu[(l=Pi(s)).overflowY]||Lu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Ks(s)&&(Lu[(l=Pi(s)).overflowY]||Lu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},K_=function(t,e,n,i){return sn.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&bE,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&bn(Qe,sn.eventTypes[0],D_,!1,!0)},onDisable:function(){return Mn(Qe,sn.eventTypes[0],D_,!0)}})},SE=/(input|label|select|textarea)/i,L_,D_=function(t){var e=SE.test(t.target.tagName);(e||L_)&&(t._gsapAllow=!0,L_=e)},wE=function(t){qs(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Xn(t.target)||Xi,u=kt.core.globals().ScrollSmoother,d=u&&u.get(),f=ds&&(t.content&&Xn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),h=Ur(c,un),g=Ur(c,Dn),_=1,m=(sn.isTouch&&ve.visualViewport?ve.visualViewport.scale*ve.visualViewport.width:ve.outerWidth)/ve.innerWidth,p=0,y=Zn(i)?function(){return i(a)}:function(){return i||2.8},v,x,E=K_(c,t.type,!0,s),w=function(){return x=!1},S=or,C=or,b=function(){l=ar(c,un),C=yl(ds?1:0,l),n&&(S=yl(0,ar(c,Dn))),v=Js},M=function(){f._gsap.y=_l(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},L=function(){if(x){requestAnimationFrame(w);var J=_l(a.deltaY/2),at=C(h.v-J);if(f&&at!==h.v+h.offset){h.offset=at-h.v;var D=_l((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+D+", 0, 1)",f._gsap.y=D+"px",h.cacheID=fe.cache,Fr()}return!0}h.offset&&M(),x=!0},N,z,H,Z,X=function(){b(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return f&&kt.set(f,{y:"+=0"}),t.ignoreCheck=function(tt){return ds&&tt.type==="touchmove"&&L(tt)||_>1.05&&tt.type!=="touchstart"||a.isGesturing||tt.touches&&tt.touches.length>1},t.onPress=function(){x=!1;var tt=_;_=_l((ve.visualViewport&&ve.visualViewport.scale||1)/m),N.pause(),tt!==_&&Op(c,_>1.01?!0:n?!1:"x"),z=g(),H=h(),b(),v=Js},t.onRelease=t.onGestureStart=function(tt,J){if(h.offset&&M(),!J)Z.restart(!0);else{fe.cache++;var at=y(),D,pt;n&&(D=g(),pt=D+at*.05*-tt.velocityX/.227,at*=I_(g,D,pt,ar(c,Dn)),N.vars.scrollX=S(pt)),D=h(),pt=D+at*.05*-tt.velocityY/.227,at*=I_(h,D,pt,ar(c,un)),N.vars.scrollY=C(pt),N.invalidate().duration(at).play(.01),(ds&&N.vars.scrollY>=l||D>=l-1)&&kt.to({},{onUpdate:X,duration:at})}o&&o(tt)},t.onWheel=function(){N._ts&&N.pause(),Nn()-p>1e3&&(v=0,p=Nn())},t.onChange=function(tt,J,at,D,pt){if(Js!==v&&b(),J&&n&&g(S(D[2]===J?z+(tt.startX-tt.x):g()+J-D[1])),at){h.offset&&M();var Ft=pt[2]===at,te=Ft?H+tt.startY-tt.y:h()+at-pt[1],nt=C(te);Ft&&te!==nt&&(H+=nt-te),h(nt)}(at||J)&&Fr()},t.onEnable=function(){Op(c,n?!1:"x"),he.addEventListener("refresh",X),bn(ve,"resize",X),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),E.enable()},t.onDisable=function(){Op(c,!0),Mn(ve,"resize",X),he.removeEventListener("refresh",X),E.kill()},t.lockAxis=t.lockAxis!==!1,a=new sn(t),a.iOS=ds,ds&&!h()&&h(1),ds&&kt.ticker.add(or),Z=a._dc,N=kt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:J_(h,h(),function(){return N.pause()})},onUpdate:Fr,onComplete:Z.vars.onComplete}),a};he.sort=function(r){return de.sort(r||function(t,e){return(t.vars.refreshPriority||0)*-1e6+t.start-(e.start+(e.vars.refreshPriority||0)*-1e6)})};he.observe=function(r){return new sn(r)};he.normalizeScroll=function(r){if(typeof r>"u")return qn;if(r===!0&&qn)return qn.enable();if(r===!1){qn&&qn.kill(),qn=r;return}var t=r instanceof sn?r:wE(r);return qn&&qn.target===t.target&&qn.kill(),Ks(t.target)&&(qn=t),t};he.core={_getVelocityProp:bu,_inputObserver:K_,_scrollers:fe,_proxies:Wi,bridge:{ss:function(){Ii||Qs("scrollStart"),Ii=Nn()},ref:function(){return Un}}};k_()&&kt.registerPlugin(he);var TE="1.1.20";function Q_(r,t,e){return Math.max(r,Math.min(t,e))}function EE(r,t,e){return(1-e)*r+e*t}function AE(r,t,e,n){return EE(r,t,1-Math.exp(-e*n))}function CE(r,t){return(r%t+t)%t}var RE=class{constructor(){Zt(this,"isRunning",!1);Zt(this,"value",0);Zt(this,"from",0);Zt(this,"to",0);Zt(this,"currentTime",0);Zt(this,"lerp");Zt(this,"duration");Zt(this,"easing");Zt(this,"onUpdate")}advance(r){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=r;let e=Q_(0,this.currentTime/this.duration,1);t=e>=1;let n=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=AE(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(r,t,{lerp:e,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=t,this.lerp=e,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function PE(r,t){let e;return function(...n){let i=this;clearTimeout(e),e=setTimeout(()=>{e=void 0,r.apply(i,n)},t)}}var IE=class{constructor(r,t,{autoResize:e=!0,debounce:n=250}={}){Zt(this,"width",0);Zt(this,"height",0);Zt(this,"scrollHeight",0);Zt(this,"scrollWidth",0);Zt(this,"debouncedResize");Zt(this,"wrapperResizeObserver");Zt(this,"contentResizeObserver");Zt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Zt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Zt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=t,e&&(this.debouncedResize=PE(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},tx=class{constructor(){Zt(this,"events",{})}emit(r,...t){let e=this.events[r]||[];for(let n=0,i=e.length;n<i;n++)e[n]?.(...t)}on(r,t){return this.events[r]?.push(t)||(this.events[r]=[t]),()=>{this.events[r]=this.events[r]?.filter(e=>t!==e)}}off(r,t){this.events[r]=this.events[r]?.filter(e=>t!==e)}destroy(){this.events={}}},j_=100/6,ps={passive:!1},LE=class{constructor(r,t={wheelMultiplier:1,touchMultiplier:1}){Zt(this,"touchStart",{x:0,y:0});Zt(this,"lastDelta",{x:0,y:0});Zt(this,"window",{width:0,height:0});Zt(this,"emitter",new tx);Zt(this,"onTouchStart",r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});Zt(this,"onTouchMove",r=>{let{clientX:t,clientY:e}=r.targetTouches?r.targetTouches[0]:r,n=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});Zt(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});Zt(this,"onWheel",r=>{let{deltaX:t,deltaY:e,deltaMode:n}=r,i=n===1?j_:n===2?this.window.width:1,s=n===1?j_:n===2?this.window.height:1;t*=i,e*=s,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:r})});Zt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=t,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ps),this.element.addEventListener("touchstart",this.onTouchStart,ps),this.element.addEventListener("touchmove",this.onTouchMove,ps),this.element.addEventListener("touchend",this.onTouchEnd,ps)}on(r,t){return this.emitter.on(r,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,ps),this.element.removeEventListener("touchstart",this.onTouchStart,ps),this.element.removeEventListener("touchmove",this.onTouchMove,ps),this.element.removeEventListener("touchend",this.onTouchEnd,ps)}},ex=class{constructor({wrapper:r=window,content:t=document.documentElement,eventsTarget:e=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaMultiplier:o=35,duration:a,easing:l=w=>Math.min(1,1.001-Math.pow(2,-10*w)),lerp:c=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f="vertical",touchMultiplier:h=1,wheelMultiplier:g=1,autoResize:_=!0,prevent:m,virtualScroll:p,overscroll:y=!0,autoRaf:v=!1,anchors:x=!1,__experimental__naiveDimensions:E=!1}={}){Zt(this,"_isScrolling",!1);Zt(this,"_isStopped",!1);Zt(this,"_isLocked",!1);Zt(this,"_preventNextNativeScrollEvent",!1);Zt(this,"_resetVelocityTimeout",null);Zt(this,"__rafID",null);Zt(this,"isTouching");Zt(this,"time",0);Zt(this,"userData",{});Zt(this,"lastVelocity",0);Zt(this,"velocity",0);Zt(this,"direction",0);Zt(this,"options");Zt(this,"targetScroll");Zt(this,"animatedScroll");Zt(this,"animate",new RE);Zt(this,"emitter",new tx);Zt(this,"dimensions");Zt(this,"virtualScroll");Zt(this,"onScrollEnd",r=>{r instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&r.stopPropagation()});Zt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Zt(this,"onClick",r=>{let e=r.composedPath().find(n=>n instanceof HTMLAnchorElement&&n.getAttribute("href")?.startsWith("#"));if(e){let n=e.getAttribute("href");if(n){let i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0;this.scrollTo(n,i)}}});Zt(this,"onPointerDown",r=>{r.button===1&&this.reset()});Zt(this,"onVirtualScroll",r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;let{deltaX:t,deltaY:e,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:e,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";let o=t===0&&e===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let l=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&t===0;if(o||l)return;let c=n.composedPath();c=c.slice(0,c.indexOf(this.rootElement));let u=this.options.prevent;if(c.find(m=>m instanceof HTMLElement&&(typeof u=="function"&&u?.(m)||m.hasAttribute?.("data-lenis-prevent")||i&&m.hasAttribute?.("data-lenis-prevent-touch")||s&&m.hasAttribute?.("data-lenis-prevent-wheel"))))return;if(this.isStopped||this.isLocked){n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let f=e;this.options.gestureOrientation==="both"?f=Math.abs(e)>Math.abs(t)?e:t:this.options.gestureOrientation==="horizontal"&&(f=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&e>0||this.animatedScroll===this.limit&&e<0))&&(n.lenisStopPropagation=!0),n.preventDefault();let h=i&&this.options.syncTouch,_=i&&n.type==="touchend"&&Math.abs(f)>5;_&&(f=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+f,{programmatic:!1,...h?{lerp:_?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Zt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});Zt(this,"raf",r=>{let t=r-(this.time||r);this.time=r,this.animate.advance(t*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))});window.lenisVersion=TE,(!r||r===document.documentElement)&&(r=window),this.options={wrapper:r,content:t,eventsTarget:e,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaMultiplier:o,duration:a,easing:l,lerp:c,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:h,wheelMultiplier:g,autoResize:_,prevent:m,virtualScroll:p,overscroll:y,autoRaf:v,anchors:x,__experimental__naiveDimensions:E},this.dimensions=new IE(r,t,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.addEventListener("click",this.onClick,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new LE(e,{touchMultiplier:h,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.removeEventListener("click",this.onClick,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,t){return this.emitter.on(r,t)}off(r,t){return this.emitter.off(r,t)}setScroll(r){this.isHorizontal?this.options.wrapper.scrollTo({left:r,behavior:"instant"}):this.options.wrapper.scrollTo({top:r,behavior:"instant"})}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.reset(),this.isStopped=!1)}stop(){this.isStopped||(this.reset(),this.isStopped=!0)}scrollTo(r,{offset:t=0,immediate:e=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:a,onComplete:l,force:c=!1,programmatic:u=!0,userData:d}={}){if(!((this.isStopped||this.isLocked)&&!c)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let f;if(typeof r=="string"?f=document.querySelector(r):r instanceof HTMLElement&&r?.nodeType&&(f=r),f){if(this.options.wrapper!==window){let g=this.rootElement.getBoundingClientRect();t-=this.isHorizontal?g.left:g.top}let h=f.getBoundingClientRect();r=(this.isHorizontal?h.left:h.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=t,r=Math.round(r),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):r=Q_(0,r,this.limit),r===this.targetScroll){a?.(this),l?.(this);return}if(this.userData=d??{},e){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=r),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",a?.(this)},onUpdate:(f,h)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=f-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=f,this.setScroll(this.scroll),u&&(this.targetScroll=f),h||this.emit(),h&&(this.reset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let r=this.options.wrapper;return this.isHorizontal?r.scrollX??r.scrollLeft:r.scrollY??r.scrollTop}get scroll(){return this.options.infinite?CE(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};var Ct=(r,t=document)=>t.querySelector(r),Oe=(r,t=document)=>[...t.querySelectorAll(r)],Le=matchMedia("(prefers-reduced-motion: reduce)"),ai=(r,t,e,n)=>r+(t-r)*(1-Math.exp(-e*n)),ge=(r,t,e)=>Math.min(e,Math.max(t,r)),Li=(r=6,t=1)=>({x:0,v:0,passo(e,n){for(let i=Math.ceil(n/.008),s=n/i;i-- >0;)this.v+=(r*r*(e-this.x)-2*t*r*this.v)*s,this.x+=this.v*s;return this.x}}),Te={x:0,y:0,quando:-1e9},Xt={R:null,env:null,leve:!1};addEventListener("pointermove",r=>{Te.quando=performance.now(),Te.px=r.clientX,Te.py=r.clientY,Te.tx=r.clientX/innerWidth*2-1,Te.ty=1-r.clientY/innerHeight*2},{passive:!0});function Cl(r,t,e){let n=Math.max(0,r.top),i=Math.min(e,r.bottom);return i-n<2||r.width<2?!1:(Xt.R.setViewport(r.left,e-r.bottom,r.width,r.height),Xt.R.setScissor(Math.max(0,r.left),e-i,Math.min(t,r.right)-Math.max(0,r.left),i-n),!0)}var Gu=(r,t,e)=>{let n=Math.sign(t)===Math.sign(r.x)?Math.max(.06,1-(Math.abs(r.x)/e)**2):1;r.x+=t*n,r.v=0};function to(r,t=[0,0,0],e=1.7){let n=new Vi(14937599,e);n.position.set(t[0]+4.5,t[1]+3.2,t[2]-5),n.target.position.set(...t);let i=new Vi(16773340,e*.22);i.position.set(t[0]+5,t[1]+.5,t[2]+5),i.target.position.set(...t),r.add(n,n.target,i,i.target)}var Kp;async function qi(r,t,{refletida:e=!1,direta:n=!0}={}){let i=Xt.R,s=[];e&&(Kp??(Kp=new ti(1,1,{type:Ar})),r.traverse(a=>{a.material?.transmission>0&&(s.push([a,a.material]),a.material=null)}),i.setRenderTarget(Kp),i.compile(r,t),i.setRenderTarget(null),s.forEach(([a,l])=>{a.material=l})),n&&i.compile(r,t);let o=performance.now()+15e3;await new Promise(a=>{let l=()=>performance.now()>o||i.info.programs.every(c=>c.isReady())?a():setTimeout(l,16);l()})}function Rl(r,t,e,n=2.5,i=1024){let s=new Vi(16774370,n);return s.position.set(t[0]-3.2,t[1]+6,t[2]+5.4),s.target.position.set(...t),s.castShadow=!0,s.shadow.mapSize.set(i,i),s.shadow.radius=5,s.shadow.normalBias=.025,s.shadow.bias=-4e-4,Object.assign(s.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:.5,far:24}),r.add(s,s.target),s}function Pl(r,{arrastar:t,soltar:e,clicar:n,passar:i}){let s=!1,o=0,a=0,l=0,c=0,u=0,d=0,f=0,h=0;r.addEventListener("pointerdown",_=>{_.button||(s=!0,o=l=_.clientX,a=c=_.clientY,u=f=h=0,d=_.timeStamp,r.setPointerCapture(_.pointerId))}),r.addEventListener("pointermove",_=>{if(s){let m=_.clientX-o,p=_.clientY-a,y=Math.max(8,_.timeStamp-d);o=_.clientX,a=_.clientY,u=Math.max(u,Math.hypot(_.clientX-l,_.clientY-c)),u>6&&(f=ge(f*.4+.6*(m*7/y),-6,6),h=ge(h*.4+.6*(p*7/y),-6,6),t(m*.007,p*.007),r.classList.add("girando")),d=_.timeStamp}else _.pointerType==="mouse"&&_.timeStamp-d>60&&(d=_.timeStamp,r.classList.toggle("clicavel",!!i?.(_)))});let g=(_,m)=>{s&&(s=!1,r.classList.remove("girando"),_.timeStamp-d>90&&(f=h=0),e?.(f,h),m&&u<=6&&n?.(_))};r.addEventListener("pointerup",_=>g(_,!0)),r.addEventListener("pointercancel",_=>g(_,!1)),r.addEventListener("pointerleave",()=>i?.(null))}var nx=new qo;function jp(r,t,e,n){let i=t.getBoundingClientRect();nx.setFromCamera(new ot((r.clientX-i.left)/i.width*2-1,1-(r.clientY-i.top)/i.height*2),e);for(let s of nx.intersectObject(n,!0))for(let o=s.object;o;o=o.parent)if(o.userData.id)return o.userData.id;return null}var pa=class{constructor(t,e){Object.assign(this,{giroM:Li(3.4,.9),fov:28,alt:.14,az:0,sombra:276027,chao:0,forca:.3,...e}),this.secao=Ct("#"+t),this.el=Ct(".palco",this.secao),this.t=0,Pl(this.el,{arrastar:n=>{this.solto=!1,Gu(this.giroM,n,this.limite??1.3)},soltar:n=>{this.solto=!0,this.giroM.v=n},clicar:n=>{let i=this.alvo(n);i&&this.clicar?.(i)},passar:n=>this.perto=n&&this.clicar?this.alvo(n):null}),this.solto=!0}alvo(t){return this.pronto?(this.cam.clearViewOffset(),this.cam.updateMatrixWorld(),jp(t,this.el,this.cam,this.raiz)):null}iniciar(){let t=this.cena=new kn;if(t.environment=Xt.env,t.environmentIntensity=.72,this.cam=new on(this.fov,1,.1,80),Rl(t,this.centro,this.L*.62,2.3,Xt.leve?512:1024),to(t,this.centro),this.chao!==null){let e=new se(new Ye(60,60),new tr({color:this.sombra,opacity:this.forca}));e.rotation.x=-Math.PI/2,e.position.y=this.chao,e.receiveShadow=!0,t.add(e)}this.raiz=new me,t.add(this.raiz),this.montar(this.raiz,this),this.pronto=!0,qi(t,this.cam).then(()=>{this.pode=!0})}guardar(){this.guardado=!0,this.cena.traverse(t=>{t.geometry?.dispose(),t.isLight&&t.shadow?.map&&(t.shadow.map.dispose(),t.shadow.map=null)})}desenhar(t,e,n){let i=this.secao.getBoundingClientRect();if(!this.pronto)if(i.top<n*1.4&&i.bottom>0&&(!this.precisa||this.precisa()))this.iniciar();else return;if(i.top>n*3||i.bottom<-n*2){this.guardado||this.guardar();return}if(!this.pode||!Cl(i,e,n))return;this.guardado=!1;let s=this.el.getBoundingClientRect(),o=s.width/s.height;this.t+=t,this.solto&&this.giroM.passo(0,t);let a=ge((s.top+s.height/2-n/2)/n,-1,1);this.raiz.rotation.y=this.giroM.x+(Le.matches?0:a*(this.rolagem??.35)),this.animar?.(t,this);let l=Math.tan(this.fov*Math.PI/360),c=Math.max(this.A/2/l,this.L/2/(l*o)),u=Le.matches?0:1,d=this.az+Te.x*.07*u,f=Math.max(.01,this.alt+Te.y*.035*u),h=this.centro;this.cam.position.set(h[0]+Math.sin(d)*Math.cos(f)*c,h[1]+Math.sin(f)*c,h[2]+Math.cos(d)*Math.cos(f)*c),this.cam.lookAt(...h),this.cam.aspect=o,this.cam.setViewOffset(s.width,s.height,i.left-s.left,i.top-s.top,i.width,i.height),Xt.R.render(this.cena,this.cam)}};var Xu=`
float hz(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rz(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbz(vec3 p){ return .5*rz(p)+.27*rz(p*2.1+7.)+.15*rz(p*4.3+3.)+.08*rz(p*8.7); }
`;function ix(){let r=new kn,t=(e,n,i,s,o,a,l=[1,1,1])=>{let c=new se(new Ye(e,n),new pi({color:new Bt(...l).multiplyScalar(a),side:Bn}));c.position.set(i,s,o),c.lookAt(0,0,0),r.add(c)};return r.add(new se(new ns(20,32,24),new fn({side:Rn,vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; void main(){ float a=p.y; vec3 q=mix(vec3(.62,.58,.53),vec3(.5,.5,.51),smoothstep(-.15,.15,a)); q=mix(q,vec3(.72,.72,.74),smoothstep(.2,1.,a)); gl_FragColor=vec4(q,1.); }"}))),t(3.4,8,-7,2.4,4.2,6.2,[1,.975,.94]),t(.9,9,7.4,1.2,2.4,8.5,[.95,.98,1]),t(1.3,9,5.2,1.5,-6.2,7),t(1.3,9,-6,1.5,-5.8,5),t(7,4,0,9,1.5,4.2),t(1.7,9,-4.1,1,6.6,.03),t(2.2,9,6.3,.5,5,.05),t(5,5,1.6,.5,9.5,.3),r}var Qp={};function tm(r,t,e,n){if(Qp[r])return Qp[r];let i=new Float32Array(t*t);e(i,t);let s=new Uint8Array(t*t*4),o=(l,c)=>i[(c+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let c=0;c<t;c++){let u=(o(c-1,l)-o(c+1,l))*n,d=(o(c,l-1)-o(c,l+1))*n,f=Math.hypot(u,d,1),h=(l*t+c)*4;s[h]=u/f*127+128,s[h+1]=d/f*127+128,s[h+2]=1/f*127+128,s[h+3]=255}let a=new es(s,t,t);return a.wrapS=a.wrapT=za,a.magFilter=bi,a.minFilter=zi,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,Qp[r]=a}var em=r=>()=>(r=r*16807%2147483647)/2147483647,Wu=(r,t,e)=>{let n=new Float32Array(r.length);for(let[i,s]of[[1,0],[0,1]]){for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=0;for(let c=-e;c<=e;c++)l+=r[(o+c*s+t)%t*t+(a+c*i+t)%t];n[o*t+a]=l/(2*e+1)}r.set(n)}},DE=()=>tm("plastico",256,(r,t)=>{let e=em(7);for(let n=0;n<r.length;n++)r[n]=e();Wu(r,t,2),Wu(r,t,2)},1.6),UE=()=>tm("papel",256,(r,t)=>{let e=em(19),n=new Float32Array(r.length);for(let i=0;i<r.length;i++)r[i]=e(),n[i]=e();Wu(r,t,1),Wu(n,t,5);for(let i=0;i<r.length;i++)r[i]=r[i]*.5+n[i]*3},.9),rx=()=>tm("tecido",128,(r,t)=>{let e=em(5);for(let n=0;n<t;n++)for(let i=0;i<t;i++)r[n*t+i]=Math.sin((i+n)*Math.PI/4)*.25+Math.sin((i-n)*Math.PI/4)*.25+e()*.2},1.2),NE=(r,t,e=t)=>{let n=r.clone();return n.repeat.set(t,e),n.needsUpdate=!0,n},Ve=(r,t={})=>new Bi({color:r,roughness:.5,...t}),qu=(r,t={})=>Ve(r,{roughness:.4,clearcoat:.12,clearcoatRoughness:.3,normalMap:DE(),normalScale:new ot(.1,.1),...t}),Il=(r={})=>new Bi({roughness:.62,normalMap:NE(UE(),3,6),normalScale:new ot(.16,.16),clearcoat:.12,clearcoatRoughness:.45,...r}),ma=(r,t,e)=>(r.onBeforeCompile=e,r.customProgramCacheKey=()=>t,r),ga=(r={},t=.02,e=.42)=>ma(Ve(16055290,{transparent:!0,roughness:.03,depthWrite:!1,envMapIntensity:1.15,...r}),"fino"+t+e,n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); vec3 esp=totalSpecular; float br=max(esp.r,max(esp.g,esp.b)); float bd=smoothstep(.55,1.,fr); vec3 vd=mix(vec3(.93,.97,.96),vec3(.36,.43,.43),bd); diffuseColor.a=clamp(${t.toFixed(3)}+bd*${e.toFixed(3)}+br*1.1,0.,1.); outgoingLight=mix(vd,esp/max(br,.001)*min(br,1.6),clamp(br*1.5,0.,1.));
#include <opaque_fragment>`)}),nm=()=>Xt.leve?ga({},.03,.5):ma(Ve(16777215,{transmission:1,thickness:.1,ior:1.47,roughness:.015,specularIntensity:1,envMapIntensity:1.1,attenuationColor:new Bt(14479337),attenuationDistance:1.6}),"vidro",r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`float fr=1.-abs(dot(normalize(vViewPosition),normal)); outgoingLight=mix(outgoingLight,vec3(.2,.27,.26)+totalSpecular,smoothstep(.6,1.,fr)*.62);
#include <opaque_fragment>`)});function sx(){let r={alt:{value:new U(1,1,1)},incl:{value:new ot},ca:{value:new Bt},cb:{value:new Bt},cc:{value:new Bt},raio:{value:.4},luzT:{value:1},espuma:{value:1}},t=Ve(16777215,{roughness:.1,specularIntensity:.7,envMapIntensity:.55});return ma(t,"liquido",e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float parte; uniform vec3 alt; uniform vec2 incl; uniform float raio; varying vec3 vq; varying float topo;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal; if(parte>1.5) objectNormal=normalize(vec3(-incl.x,1.,-incl.y)+vec3(position.x,0.,position.z)/raio*-.9*smoothstep(raio*.8,raio,length(position.xz)));").replace("#include <begin_vertex>","vec3 transformed=position; float nv=alt.z+dot(position.xz,incl); if(parte>1.5){ float b=length(position.xz)/raio; transformed.y=nv+.032*pow(b,9.); } else if(parte>.5) transformed.y=mix(raio,nv+.032,position.y); vq=transformed; topo=nv; "),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 alt,ca,cb,cc; uniform float raio,luzT,espuma; varying vec3 vq; varying float topo;`+Xu+`
      float bolhas(vec3 p,float e){ vec3 i=floor(p*e),f=fract(p*e); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z),o=vec3(hz(i+g),hz(i+g+17.),hz(i+g+41.))*.8+.1; d=min(d,length(g+o-f)/(.35+.5*hz(i+g+5.))); } return d; }`).replace("#include <color_fragment>",`
      float n1=(fbz(vq*vec3(7.,3.,7.))-.5)*.05, n2=(fbz(vq*vec3(16.,11.,16.)+9.)-.5)*.03; float y=vq.y;
      float a1=smoothstep(-.012,.02,y-alt.x-n1*step(.001,alt.y-alt.x)), a2=smoothstep(-.018,.018,y-alt.y-n2);
      vec3 corL=mix(mix(ca,cb,a1),cc,a2); float veu=(fbz(vq*vec3(3.,1.2,3.))-.5); corL*=1.+veu*.22;
      float faixaB=a1*(1.-a2); corL*=1.-faixaB*.2*(1.-fbz(vq*34.)); 
      float fio=exp(-pow((topo+.018-y)/.024,2.)), bl=bolhas(vq,24.); vec3 esp2=mix(corL,vec3(.97,.94,.88),.55); corL=mix(corL,mix(esp2*.8,esp2*1.12,smoothstep(.62,.95,bl)),fio*espuma*.75);
      diffuseColor.rgb=corL;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { vec3 N=normalize(normal),V=normalize(vViewPosition); float corda=abs(dot(N,V)); vec3 passa=pow(max(corL,vec3(.002)),vec3(mix(.75,1.55,corda))); float beira=smoothstep(0.,.55,corda); float claro=smoothstep(.02,.5,dot(corL,vec3(.33))); 
        diffuseColor.rgb*=mix(.72,.4,claro)*mix(.5,1.,beira); float lente=mix(1.,.6+.62*exp(-pow((N.x-.3)/.26,2.))+.3*exp(-pow((N.x+.5)/.16,2.)),claro); passa=mix(passa,passa*passa*1.25,claro*smoothstep(.45,1.,abs(N.x))*.8); totalEmissiveRadiance+=passa*lente*luzT*(.16+.62*claro)*mix(.42,1.,beira)*(1.-.35*exp(-pow((N.x-.12)/.42,2.))*(1.-claro)); }`)}),Object.assign(t,{u:r})}function Ll(r,{escala:t=5,relevo:e=.5,borda:n=16759208,fb:i=.9,dentro:s=.25,...o}={}){return ma(Ve(r,{roughness:.42,clearcoat:.25,clearcoatRoughness:.35,envMapIntensity:.5,...o}),"org"+t+"_"+e+"_"+i+"_"+s+!!o.transparent,a=>{a.uniforms.corB={value:new Bt(n)},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vo; varying float vs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vs=0.;
#ifdef USE_INSTANCING
 vs=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453)*40.; transformed*=1.+.16*sin(position.x*7.+vs)*sin(position.z*6.+vs*1.7); transformed.y+=.05*sin(position.x*8.+vs*2.);
#endif
 vo=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 corB; varying vec3 vo; varying float vs;`+Xu).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      float man=.5; { vec3 p=vo*${t.toFixed(2)}+vs; float ap=clamp(1.2-length(fwidth(p))*9.,0.,1.); float a=(.62*rz(p)+.32*rz(p*2.3+7.)+.17*rz(p*5.1+3.)*ap)*ap; man=a/max(ap,.3); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); float hx=dFdx(a),hy=dFdy(a); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2); normal=normalize(abs(dt)*normal-gr*${(e*.28).toFixed(3)}); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float f=1.-abs(dot(normal,normalize(vViewPosition))); totalEmissiveRadiance+=corB*pow(f,3.)*${i.toFixed(2)}+diffuseColor.rgb*${s.toFixed(2)}*(1.-f); diffuseColor.rgb*=.72+.56*man; ${o.transparent?"diffuseColor.a=clamp(diffuseColor.a*(.35+1.7*pow(f,1.5))+.25*man*diffuseColor.a,0.,1.);":""} }`)})}var Dl=r=>Uint8Array.from(atob(r),t=>t.charCodeAt(0)).buffer,im={},ox=null,ax=()=>ox??(ox=new Promise((r,t)=>{if(window.ZOO_MALHAS)return r();let e=document.createElement("script");e.src="celulas.js",e.onload=()=>r(),e.onerror=()=>t(new Error("celulas.js n\xE3o carregou")),document.head.append(e)}));function lx(r){if(im[r])return im[r];let t=window.ZOO_MALHAS[r],e=new Be;return e.setAttribute("position",new Ie(Float32Array.from(new Int16Array(Dl(t.p)),n=>n/32767*t.esc),3)),e.setAttribute("normal",new Ie(new Int8Array(Dl(t.n)),3,!0)),e.setAttribute("color",new Ie(Float32Array.from(new Uint8Array(Dl(t.c)),n=>(n/255)**2.2),3)),e.setAttribute("ao",new Ie(new Uint8Array(Dl(t.a)),1,!0)),e.setIndex(new Ie(new Uint16Array(Dl(t.i)),1)),e.computeBoundingSphere(),t.p=t.n=t.c=t.a=t.i=null,im[r]=e}var Yu={cor:"#0b6e75",claro:"#ffe2a3",escuro:"#07474c",fundo:"#fdf8f1"},Jn=[{id:"bioquimica",nome:"Bioqu\xEDmica",titulo:["Os \xF3rg\xE3os","d\xE3o sinais"],amostra:"Soro",cor:"#d6263c",claro:"#ff9d8f",escuro:"#8f1128",fundo:"#fff1ec",liquido:[[.26,.03,.46],[8195360,16181976,16042333]],curto:"Como rins, f\xEDgado e metabolismo est\xE3o trabalhando.",dica:"Rins, f\xEDgado e glicose",texto:"Mede subst\xE2ncias no soro para mostrar como os \xF3rg\xE3os est\xE3o trabalhando, com destaque para rins e f\xEDgado.",itens:["Fun\xE7\xE3o renal","Fun\xE7\xE3o hep\xE1tica","Glicose e prote\xEDnas"]},{id:"hematologia",nome:"Hematologia",titulo:["Cada c\xE9lula","conta"],amostra:"Sangue total",cor:"#7b3fa0",claro:"#cfa6ea",escuro:"#4a2168",fundo:"#f8f0fb",liquido:[[.4,0,.36],[10687018,10687018,10687018]],curto:"As c\xE9lulas do sangue, contadas e observadas.",dica:"C\xE9lulas do sangue",texto:"Conta e observa as c\xE9lulas do sangue. \xC9 por aqui que aparecem sinais de anemia, inflama\xE7\xE3o e queda de plaquetas.",itens:["Hemograma","Contagem de plaquetas","Hemoparasitas"]},{id:"hemostasia",nome:"Hemostasia",titulo:["Coagular na","hora certa"],amostra:"Plasma",cor:"#1f86c7",claro:"#9fd6f5",escuro:"#0d4f7d",fundo:"#eef7fc",liquido:[[.34,.02,.4],[10687018,16181976,15908677]],curto:"Se o sangue coagula no tempo certo.",dica:"Coagula\xE7\xE3o",texto:"Avalia se o sangue coagula no tempo certo. Ajuda a planejar cirurgias e a investigar sangramentos.",itens:["TP","TTPa","Pr\xE9-cir\xFArgico"]},{id:"sorologia",nome:"Sorologia",titulo:["O rastro da","infec\xE7\xE3o"],amostra:"Soro",cor:"#f0ac1c",claro:"#ffe08f",escuro:"#a96400",fundo:"#fff8e6",textoEtiqueta:"#2b1a00",liquido:[[.24,.07,.44],[8195360,16116946,16042333]],curto:"Sinais de contato com agentes infecciosos.",dica:"Anticorpos e ant\xEDgenos",texto:"Procura anticorpos e ant\xEDgenos que indicam contato com agentes infecciosos.",itens:["Leishmaniose","Erliquiose"]},{id:"hormonios",nome:"Horm\xF4nios",completo:"Horm\xF4nios e imunologia",titulo:["O ritmo","do corpo"],amostra:"Soro",cor:"#1f8f5a",claro:"#a4e0bf",escuro:"#0b5432",fundo:"#eff9f2",liquido:[[.3,.02,.42],[15781754,15781754,15781754]],curto:"Tireoide, adrenais, reprodu\xE7\xE3o e defesa do corpo.",dica:"Tireoide e cortisol",texto:"Dosa horm\xF4nios e marcadores imunol\xF3gicos para investigar tireoide, adrenais e reprodu\xE7\xE3o.",itens:["Tireoide","Cortisol","Reprodutivos"]},{id:"molecular",nome:"Molecular",completo:"Biologia molecular",titulo:["O DNA entrega","a infec\xE7\xE3o"],amostra:"Sangue total",cor:"#0b8a92",claro:"#9be0df",escuro:"#07525a",fundo:"#edf8f7",tampa:"#f4f2ea",liquido:[[.36,0,.34],[9311536,9311536,9311536]],curto:"O material gen\xE9tico do agente, direto na amostra.",dica:"DNA do agente",texto:"Busca o material gen\xE9tico do agente na amostra. Pode encontrar a infec\xE7\xE3o mesmo quando h\xE1 poucos parasitas.",itens:["PCR leishmaniose","PCR hemoparasitas"]},{id:"citologia",nome:"Citologia",titulo:["A resposta","na l\xE2mina"],amostra:"C\xE9lulas em l\xE2mina",cor:"#ee7326",claro:"#ffc397",escuro:"#9c3f08",fundo:"#fff3ea",lamina:!0,liquido:[[.4,0,.36],[10687018,10687018,10687018]],curto:"C\xE9lulas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, vistas de perto.",dica:"C\xE9lulas na l\xE2mina",texto:"Analisa c\xE9lulas colhidas de n\xF3dulos, l\xEDquidos e \xF3rg\xE3os, j\xE1 espalhadas em uma l\xE2mina.",itens:["N\xF3dulos e massas","L\xEDquidos cavit\xE1rios","Pele e ouvido"]}],Ul={saudavel:{cel:"neutrofilo",nome:"Sangue sem altera\xE7\xF5es",texto:"As hem\xE1cias t\xEAm o centro mais claro e tamanho parecido. Em destaque est\xE1 um neutr\xF3filo, c\xE9lula de defesa com o n\xFAcleo dividido em l\xF3bulos."},erliquiose:{cel:"monocito",nome:"Erliquiose",texto:"A bact\xE9ria Ehrlichia vive dentro das c\xE9lulas de defesa e forma um aglomerado chamado m\xF3rula: \xE9 a bolinha escura no canto do mon\xF3cito."},leishmaniose:{cel:"macrofago",nome:"Leishmaniose",texto:"O macr\xF3fago aparece cheio de amastigotas, a forma arredondada da Leishmania. Costumam ser vistas em amostras de linfonodo ou de medula \xF3ssea."}},_a=[{nome:"",funcao:"",cor:"#15191c"},{nome:"",funcao:"",cor:"#ffc83d",corTexto:"#15191c"},{nome:"",funcao:"",cor:"#f3e7d3",corTexto:"#15191c"}],cx="5567991416405",Yi=r=>r.completo??r.nome;var dx=document.documentElement,Fl=r=>Jn.find(t=>t.id===r),eo=()=>dx.classList.contains("com3d"),px=r=>`https://wa.me/${cx}?text=${encodeURIComponent(r)}`,ux=()=>{try{return Fl(new URLSearchParams(location.search).get("area"))?.id}catch{return null}},Kn={area:ux()??"hematologia",marca:!ux(),campo:"saudavel",pedido:{quem:"vet",animal:"cao",area:""}},zr={trocar:null,irPara:null,irSecao:null},mx=(r,t)=>Oe(r).forEach(e=>e.setAttribute("aria-pressed",e.value===t));function OE(){let r=(i,s,o="")=>`<button type="button" value="${i.id}" style="--c:${i.tampa??i.cor}" ${o}>${s}</button>`;Ct("#escala").innerHTML=Jn.map(i=>r(i,"<i></i>",`aria-label="${Yi(i)}"`)).join(""),Ct("#menu-areas").innerHTML=Jn.map(i=>r(i,`<i></i>${Yi(i)}`)).join("")+`<nav aria-label="Se\xE7\xF5es">${Ct("header>nav").innerHTML}</nav>`,Ct("#menu-areas nav").addEventListener("click",()=>Ju()),Ct("#nomes-fila").innerHTML=Jn.map(i=>r(i,i.nome,`data-tubo="${i.id}"`)).join("");let t=(i,s,o)=>`<img src="exames/${i.id}.webp" width="${s}" height="${o}" alt="" loading="lazy" decoding="async">`,e=i=>`--c:${i.cor};--e:${i.escuro};--f:${i.fundo};--l:${i.claro}`;Ct("#pedido-areas").insertAdjacentHTML("beforeend",Jn.map(i=>`<label style="${e(i)}"><input type="radio" name="area" value="${i.id}"><span>${t(i,960,720)}<b>${i.nome}</b><small>${i.dica}</small></span></label>`).join("")+'<label><input type="radio" name="area" value="" checked><span><i aria-hidden="true">?</i><b>N\xE3o sei</b><small>O laborat\xF3rio orienta</small></span></label>'),Ct("#lista-exames").innerHTML=Jn.map(i=>`<li class="cartao" data-area="${i.id}" style="${e(i)}"><div class="foto">${t(i,960,720)}</div><div class="corpo"><h3><button type="button" value="${i.id}" aria-expanded="false" aria-controls="detalhe">${Yi(i)}</button></h3><p>${i.curto}</p><p class="exemplos">${i.itens.join(" \xB7 ")}</p><span class="ver" aria-hidden="true"><span>Ver exames</span><svg width="12" height="8" viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div></li>`).join("")+'<li id="detalhe" role="region" aria-label="Exames da \xE1rea" inert><div><div class="dentro"></div></div></li>';let n=_a.some(i=>!i.nome);Ct("#equipe-aviso").hidden=!n,Ct("#equipe-lista").innerHTML=_a.map(i=>`<li>${i.nome||"Nome a confirmar"}, ${i.funcao||"fun\xE7\xE3o a confirmar"}</li>`).join("")}function rm(r){let t=Oe("#titulo .l > span");t[0].textContent=r.titulo[0],t[1].firstChild.textContent=r.titulo[1],Ct("#area-atual").textContent=Yi(r),Ct("#ir-area").firstChild.textContent=`Conhecer ${r.nome.toLowerCase()}`,Oe(".area-texto").forEach(e=>{e.textContent=r.texto}),Oe(".area-nome").forEach(e=>{e.textContent=Yi(r).replace(" e "," e\xA0")}),Ct("#ficha").innerHTML=`<div><dt>Amostra</dt><dd>${r.amostra}</dd></div><div><dt>Exemplos</dt>${r.itens.map(e=>`<dd>${e}</dd>`).join("")}</div>`,Ct("#pedir-topo").lastElementChild.textContent=r.nome}var hx=null,$u=[];function FE(r){if(Le.matches||!eo())return rm(r);let t=Oe("#titulo .l > span"),e=Oe(".area-nome, .area-texto, #ficha");hx?.kill(),$u.forEach(n=>n.cancel()),$u=[...e].map(n=>n.animate({opacity:0},{duration:180,fill:"forwards"})),hx=Ze.timeline().to(t,{yPercent:-112,duration:.26,ease:"power3.in",stagger:.04}).add(()=>{rm(r),$u.forEach(n=>n.cancel()),$u=[...e].map(n=>n.animate([{opacity:0,offset:0}],{duration:350,easing:"ease-out"}))}).set(t,{yPercent:112}).to(t,{yPercent:0,duration:.65,ease:"power4.out",stagger:.07})}function lr(r,t){let e=r!==Kn.area||Kn.marca;Kn.marca=!1,gx(r,e),t!==void 0&&zr.irPara?.(t)}function gx(r,t){let e=Fl(r),n=Kn.marca?Yu:e;Kn.area=r,mx("#escala button, #menu-areas button, #nomes-fila button",r),Ct("#escala").style.setProperty("--i",Jn.indexOf(e));for(let[i,s]of[["--cor",n.cor],["--corescura",n.escuro],["--tinte",n.fundo],["--clara",n.claro]])dx.style.setProperty(i,s);if(Ju(),t){vx(r),zr.trocar?.(e),FE(e);try{history.replaceState(null,"",`?area=${r}${location.hash}`)}catch{}}}function fx(r){Kn.campo=r,mx("#lista-campos button",r),Ct("#campo-nome").textContent=Ul[r].nome,Ct("#campo-texto").textContent=Ul[r].texto}function Zu(){let r=Kn.pedido,t=Fl(r.area),e={vet:"Sou m\xE9dico(a) veterin\xE1rio(a)",tutor:"Sou tutor(a)"}[r.quem],n={cao:"um c\xE3o",gato:"um gato",cavalo:"um cavalo",boi:"um bovino",outro:"outro animal"}[r.animal],i=`Ol\xE1, ZooLab! ${e} e preciso de exame para ${n}. ${t?`\xC1rea: ${Yi(t).toLowerCase()}. `:"Ainda n\xE3o sei qual exame pedir. "}Pode me orientar sobre preparo, coleta e valores?`;Ct("#previa").textContent=i,Ct("#area-resumo").innerHTML=t?`<b>${Yi(t)}:</b> ${t.itens.map((s,o)=>o&&/^.[a-zà-ú]/.test(s)?s[0].toLowerCase()+s.slice(1):s).join(", ")}. <button type="button" class="ligacao" value="${t.id}">Ver exames</button>`:"Tudo bem n\xE3o saber. O laborat\xF3rio indica o exame pelo WhatsApp.",Ct("#pedido-zap").href=px(i),Ct("#contato").dataset.animal=r.animal}var Nl=()=>Ct("#menu-areas"),Ol=()=>Ct("#abre-menu");function Ju(r){Nl().hidden||(Nl().hidden=!0,Ol().setAttribute("aria-expanded","false"),r&&Ol().focus())}function zE(){Ol().addEventListener("click",()=>{let r=Nl().hidden;Nl().hidden=!r,Ol().setAttribute("aria-expanded",String(r)),r&&Ct("[aria-pressed=true]",Nl())?.focus()}),addEventListener("keydown",r=>{r.key==="Escape"&&Ju(!0)}),document.addEventListener("click",r=>{r.target.closest(".troca")||Ju()})}async function BE(r){let t=r.currentTarget;try{await navigator.clipboard.writeText(Ct("#endereco").innerText.replace(/\s*\n\s*/g,", ")),t.textContent="Endere\xE7o copiado"}catch{t.textContent="Selecione o texto acima"}setTimeout(()=>{t.textContent="Copiar endere\xE7o"},2500)}function _x(){OE(),rm(Fl(Kn.area)),gx(Kn.area),zE();for(let[e,n]of new FormData(Ct("#form-pedido")))Kn.pedido[e]=n;Zu(),fx("saudavel");let r=(e,n)=>Ct(e).addEventListener("click",i=>{let s=i.target.closest("button");s&&n(s.value)});r("#escala",e=>lr(e)),r("#nomes-fila",e=>lr(e)),r("#menu-areas",e=>{lr(e),Ol().focus()}),VE(),r("#area-resumo",om),r("#lista-campos",fx);let t=Ct("#form-pedido");Oe(".retratos a").forEach(e=>e.addEventListener("click",()=>{let n=Ct(`[name=animal][value=${e.dataset.animal}]`);n.checked=!0,Kn.pedido.animal=n.value,Zu()})),t.addEventListener("change",e=>{let{name:n,value:i}=e.target;n==="area"&&i&&lr(i),Kn.pedido[n]=i,Zu()}),t.addEventListener("submit",e=>e.preventDefault()),Ct("#copiar").addEventListener("click",BE)}var ms=null;function xx(){let r=Ct("#detalhe"),t=Oe(".cartao"),e=t.find(i=>i.dataset.area===ms);if(!e)return;let n=t.filter(i=>Math.abs(i.offsetTop-e.offsetTop)<8).at(-1);n.nextElementSibling!==r&&n.after(r),r.style.setProperty("--x",`${e.offsetLeft+e.offsetWidth/2-r.offsetLeft}px`)}function sm(r){let t=Ct("#detalhe"),e=Fl(r),n=ms;if(ms=r,Oe(".cartao").forEach(s=>{let o=s.dataset.area===r;s.classList.toggle("aberto",o),Ct("button",s).setAttribute("aria-expanded",o),Ct(".ver span",s).textContent=o?"Fechar":"Ver exames"}),t.inert=!r,!r){t.classList.remove("aberto");return}let i=t.previousElementSibling;t.style.cssText=`--c:${e.cor};--e:${e.escuro};--f:${e.fundo};--l:${e.claro}`,Ct(".dentro",t).innerHTML=`<div><h3>${Yi(e)}</h3><p>${e.texto}</p><p class="amostra">Amostra: <b>${e.amostra}</b></p></div><div><h4>Exemplos de exames</h4><ul>${e.itens.map(s=>`<li>${s}</li>`).join("")}</ul></div><div class="acoes"><a class="botao" href="#contato" data-ir="pedir">Pedir exame</a><a class="botao claro" href="${px(`Ol\xE1! Gostaria de saber sobre os exames de ${Yi(e).toLowerCase()} do ZooLab.`)}" target="_blank" rel="noopener">Perguntar<span class="so-leitor"> sobre ${Yi(e)}</span></a>${eo()?'<button type="button" class="ligacao" data-ir="amostra">Ver a amostra em 3D</button>':""}</div>`,xx(),(!n||i!==t.previousElementSibling)&&(t.classList.remove("aberto"),t.offsetHeight),t.classList.add("aberto")}function kE(r){if(ms===r)return sm(null);lr(r),sm(r)}function om(r){lr(r),ms!==r&&sm(r),zr.irSecao?.(Ct(`.cartao[data-area=${r}]`)),Ct(`.cartao[data-area=${r}] button`).focus({preventScroll:!0})}function VE(){Ct("#lista-exames").addEventListener("click",r=>{let t=r.target.closest(".cartao"),e=r.target.closest("[data-ir]")?.dataset.ir;t?kE(t.dataset.area):e==="amostra"?lr(ms,3):e==="pedir"&&(r.preventDefault(),lr(ms),vx(ms),zr.irSecao?.(Ct("#contato .texto")),Ct("#pedido-areas input:checked").focus({preventScroll:!0}))}),addEventListener("resize",xx)}function vx(r){Kn.pedido.area=r,Ct(`#pedido-areas [value="${r}"]`).checked=!0,Zu()}var Ku=9.75,HE=860,cr=()=>innerWidth<=HE,am=[[null,.32],[.9,1.72],[2.3,3.05],[3.55,4.35],[4.77,6.13],[6.78,7.95],[8.5,null]],lm=[0,1.4,2.78,3.97,6.03,7.4,9.45],dt={pos:0},GE=r=>({tx:r?.1:.4,ty:r?-.1:-.09,ts:r?innerHeight<720?.54:.62:1.08,rx:.16,ry:-.42,rz:r?-.26:-.3,jato:1,nome:0,vaga:0,fila:0,k:0,sep:0,giro:0,rotor:0,iris:0,zc:0,bicho:0,frente:0});function yx(r,t){let e=(i,s,o,a="power2.inOut")=>r.to(dt,{...o,duration:s,ease:a},i),n=innerHeight<700;Object.assign(dt,GE(t)),e(0,2,{frente:1},"none"),e(.4,.8,{tx:t?.27:.26,ty:t?.55:.35,ts:t?.42:.78,rx:.1,ry:0,rz:1.42,jato:.3,nome:1}),e(1.2,.8,{rz:1.34},"none"),e(1.8,.45,{nome:0,jato:0}),e(1.75,.45,{vaga:1},"none"),e(2.18,.56,{fila:1},"none"),r.set(dt,{tx:t?0:.03,ty:t?-.03:-.08,ts:t?.55:1,rx:.06,ry:-.2,rz:0},2.75),e(3.02,.3,{fila:0},"none"),e(3.32,.26,{vaga:0},"none"),e(4.35,.6,{tx:t?innerWidth<480?-.11:0:.26,ty:t?n?-.2:-.12:-.05,ts:t?n?.47:.55:1,rx:.1,rz:cr()?0:.04,k:1}),e(cr()?4.62:4.3,cr()?.55:.75,{rotor:1},"power3.out"),e(4.7,1.3,{giro:Le.matches?0:Math.PI*3.5},"power2.inOut"),e(4.85,1.15,{sep:1},"power1.inOut"),e(6.15,.95,{ts:t?1.5:2.2,ty:t?.2:.3,tx:t?0:.2},"power2.in"),e(6.3,.85,{iris:1},"power2.inOut"),e(6.3,2.4,{zc:1},"none"),r.set(dt,{ts:.001,k:0,sep:0,rz:0,rotor:0},8.1),e(8.15,.55,{bicho:1},"none")}var zl=new U;function Di(r,t,e,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;zl.copy(t),zl[n]=0,zl.normalize();let c=.5*o/(o+a),u=1-zl.angleTo(r)/l;return Math.sign(zl[e])===1?u*c:a/(o+a)+c+c*(1-u)}var ju=class extends Cs{constructor(t=1,e=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,h=u.length/6,g=new U,_=.5/i;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*s,u[m+1]=c.y*Math.sign(a.y)+l.y*s,u[m+2]=c.z*Math.sign(a.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/h)){case 0:g.set(1,0,0),f[p+0]=Di(g,l,"z","y",s,n),f[p+1]=1-Di(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),f[p+0]=1-Di(g,l,"z","y",s,n),f[p+1]=1-Di(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),f[p+0]=1-Di(g,l,"x","z",s,t),f[p+1]=Di(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Di(g,l,"x","z",s,t),f[p+1]=1-Di(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[p+0]=1-Di(g,l,"x","y",s,t),f[p+1]=1-Di(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),f[p+0]=Di(g,l,"x","y",s,t),f[p+1]=1-Di(g,l,"y","x",s,e);break}}};function bx(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new Be,c=0;for(let u=0;u<r.length;++u){let d=r[u],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in d.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.morphAttributes[h])}if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,d=[];for(let f=0;f<r.length;++f){let h=r[f].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+u);u+=r[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=Mx(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][f]);let g=Mx(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Mx(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new Ie(o,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let d=l/e;for(let f=0,h=u.count;f<h;f++)for(let g=0;g<e;g++){let _=u.getComponent(f,g);a.setComponent(f+d,g,_)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var WE="#14185c",XE="#0f8a25",qE="#afd021",YE="M23 161H82.500L28 248.800H72C78.5 248.8 80.8 245.5 81.8 238H83L82.5 252.500H15L68.8 164.700H34C28 164.7 25.5 167 24.4 173.500H22.800ZM162.4 205.4C163.2 231.3 147.1 252.9 126.6 253.5C106.1 254.1 88.8 233.6 88.0 207.6C87.2 181.7 103.3 160.1 123.8 159.5C144.3 158.9 161.6 179.4 162.4 205.4ZM155.4 200.8C159.5 225.2 149.4 247.3 132.8 250.2C116.1 253.0 99.2 235.6 95.0 211.2C90.9 186.8 101.0 164.7 117.6 161.8C134.3 159.0 151.2 176.4 155.4 200.8ZM243.8 205.4C244.6 231.3 228.5 252.9 208.0 253.5C187.5 254.1 170.2 233.6 169.4 207.6C168.6 181.7 184.7 160.1 205.2 159.5C225.7 158.9 243.0 179.4 243.8 205.4ZM236.8 200.8C240.9 225.2 230.8 247.3 214.2 250.2C197.5 253.0 180.6 235.6 176.4 211.2C172.3 186.8 182.4 164.7 199.0 161.8C215.7 159.0 232.6 176.4 236.8 200.8ZM258 219.900H276V223.700H258ZM305.5 191H321.500V192.600C318 193 317 194 317 197.500V244C317 248 318.5 249.3 323 249.300H333C341 249.3 344.5 246.5 346 238.500H347.300L346 252.500H304.500V251C308 250.6 309.3 249.6 309.3 246V197.500C309.3 194 308.5 193 305.5 192.600ZM380 189.500L402.5 245C404.5 249.6 405.5 250.7 408.5 251V252.500H389V251C394 250.6 394.8 249.3 393 245L386.3 228H366.600L360.5 244C358.8 249 359.6 250.6 364 251V252.500H351.500V251C354.5 250.6 356 249 358 244L378.8 189.500ZM376.5 201.500L367.6 225.400H385.300ZM412 191H430C443 191 450 196.5 450 205C450 212.5 445.5 217 438 218.800C449 220 457 226 457 235C457 246 448 252.5 432 252.500H412V251C415.6 250.6 416.7 249.6 416.7 246V197.500C416.7 194 415.6 193 412 192.600ZM424.4 194.500V217.800H429C437.5 217.8 442.3 213.6 442.3 206C442.3 198.5 437.5 194 429 194C427 194 425 194.2 424.4 194.500ZM424.4 221V246C424.4 248.6 425 249.6 431 249.600C442 249.6 448.6 244.5 448.6 235.500C448.6 226.5 442 221 431 221Z",$E=[[qE,"M-3 95.500C24 99 36 71 66 71C80 71 88 78 91.500 87.500C68 83 55 91 45.500 101C34 112 14 113 5 103.500C2 100.500 -1 98 -3 95.500ZM25.500 119C44 131 61 128 71.500 116.500C86 102 124 98 130.500 129C114 114 96 120 86 131.500C68 157 42 154 33.500 140.500C28 132 26 126 25.500 119Z"],[XE,"M5.500 102.500C20 112 38 112 50 101C64 88 99 77 109.500 106.500C90 101 74 107 64 118.500C53 131 38 129 25 118L27.500 131C14 125 8 114 5.500 102.500Z"]],Sx=(r,t,e,n,[i,s,o],a)=>{let l=n/o;r.save(),r.translate(t,e),r.scale(l,l),r.translate(-i,-s);for(let[c,u]of a)r.fillStyle=c,r.fill(new Path2D(u),"evenodd");r.restore()},Bl=(r,t,e,n,i=WE)=>Sx(r,t,e,n,[15,159,442],[[i,YE]]),wx=(r,t,e,n)=>Sx(r,t,e,n,[-3,71,133.5],$E);var th="#15191c";var ZE="#ffc83d",cm={},ye=(r,t)=>cm[r]??(cm[r]=t());function ze(r,t,e=0,n=0,i=0,s){let o=new se(r,t);return o.position.set(e,n,i),o.castShadow=o.receiveShadow=!0,s?.add(o),o}var hm=(r,t,e,n=40)=>new Go(r,t,e,n),io=(r,t,e,n=.05)=>new ju(r,t,e,4,n),xa=(r,t=72)=>new Ho(r.map(e=>new ot(...e)),t),Ax=r=>()=>(r=r*16807%2147483647)/2147483647,ro=(r,t,e,n=1)=>{let i=document.createElement("canvas");i.width=r*n,i.height=t*n;let s=i.getContext("2d");s.scale(n,n),e(s,r,t);let o=new Er(i);return o.colorSpace=Sn,o.anisotropy=8,o},$i=(r,t)=>`${r} ${t}px "Instrument Sans Variable", sans-serif`,gs=()=>ye("escovado",()=>Ve(12172994,{metalness:1,roughness:.3})),JE=()=>ye("escuro",()=>Ve(3422268,{metalness:.85,roughness:.36,clearcoat:.2,clearcoatRoughness:.4})),Cx=()=>ye("borracha",()=>Ve(8751756,{roughness:.8})),hr={r:.46,h:3.5},ur=hr.r*.895,Rx=(r,t,e,n,i)=>{for(let s=0;t<n;s++){let o=3+s*7%5*2.4;s%2===0&&r.fillRect(t,e,o,i),t+=o}},um={};function eh(r,t,e="#ffffff"){return um[r]??(um[r]=ro(720,1600,(n,i,s)=>{n.translate(i,0),n.rotate(Math.PI/2),n.beginPath(),n.roundRect(3,3,s-6,i-6,30),n.clip(),n.fillStyle="#fbf8f1",n.fillRect(0,0,s,i),n.fillStyle=t,n.fillRect(0,0,s,420),n.fillStyle=e;let o=300;n.font=$i(700,o);let a=n.measureText(r).width;a>s-130&&(o=Math.floor(o*(s-130)/a),n.font=$i(700,o)),n.fillText(r,60,218+o*.34),Bl(n,60,470,372),n.fillStyle=th,n.font=$i(700,37),n.fillText("Laborat\xF3rio veterin\xE1rio",60,614),n.fillText("Tr\xEAs Lagoas, MS",60,658),n.font=$i(700,36),n.strokeStyle="rgba(21,25,28,.7)",n.lineWidth=3.5,["Paciente","Esp\xE9cie","Coleta"].forEach((l,c)=>{let u=508+c*66;n.fillText(l,520,u),n.beginPath(),n.moveTo(680,u+6),n.lineTo(1010,u+6),n.stroke()}),Rx(n,1080,468,1525,150),n.strokeStyle="rgba(21,25,28,.18)",n.lineWidth=2,n.strokeRect(28,446,s-56,i-474)},Xt.leve?.6:1))}function KE(){let r=Il({alphaTest:.5}),t={mapB:{value:null},troca:{value:0}};return ma(r,"rotulo",e=>{Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D mapB; uniform float troca;`).replace("#include <map_fragment>","vec4 ea=texture2D(map,vMapUv), eb=texture2D(mapB,vMapUv); diffuseColor*=mix(ea,eb,smoothstep(0.,.12,troca*1.12-(1.-vMapUv.y)));")}),Object.assign(r,{u:t,estampa(e){this.map=t.mapB.value=e,t.troca.value=0},proxima(e){t.troca.value>.5&&(this.map=t.mapB.value),t.mapB.value=e,t.troca.value=0}})}function Px(r,t){let e=[[1.02,-.37],[1.16,-.37],[1.19,-.362],[1.2,-.345],[1.2,-.275],[1.19,-.258],[1.165,-.25],[1.13,-.245],[1.122,-.23,1],[1.12,-.2,1],[1.116,0,1],[1.112,.2,1],[1.108,.31,1],[1.108,.335,.6],[1.112,.35],[1.14,.356],[1.148,.368],[1.146,.455],[1.13,.49],[1.1,.51],[1.06,.516],[.68,.516],[.63,.512],[.595,.495],[.58,.465],[.57,.3],[.565,.16]],n=48,i=n*(Xt.leve?5:8),s=[],o=[];for(let[l,c,u=0]of e)for(let d=0;d<i;d++){let f=d/i*Math.PI*2,h=.5+.5*Math.cos(f*n),g=r*(l+u*.045*Math.min(1,h*1.7));s.push(Math.cos(f)*g,t+c,Math.sin(f)*g)}for(let l=0;l<e.length-1;l++)for(let c=0;c<i;c++){let u=l*i+c,d=l*i+(c+1)%i;o.push(u,u+i,d,d,u+i,d+i)}let a=new Be;return a.setAttribute("position",new ue(s,3)),a.setAttribute("uv",new ue(s.flatMap((l,c)=>c%3===0?[l*3+s[c+1],s[c+1]*2]:[]),2)),a.setIndex(o),a.computeVertexNormals(),a}var Ix=(r,t)=>xa([[0,t-.5],[r*.7,t-.5],[r*.86,t-.47],[r*.885,t-.42],[r*.885,t+.1],[r*.56,t+.12],[r*.55,t+.36],[r*.5,t+.385],[r*.42,t+.36],[r*.3,t+.27],[0,t+.24]],48);function jE(){let r=Xt.leve?40:64,t=[],e=[],n=[],i=[],s=(l,c,u,d,f)=>{for(let h=0;h<=r;h++){let g=h/r*Math.PI*2;t.push(Math.cos(g)*l,c,Math.sin(g)*l),e.push(Math.cos(g)*u,d,Math.sin(g)*u),n.push(f)}},o=(l,c)=>{for(let u=l;u<c;u++)for(let d=0;d<r;d++){let f=u*(r+1)+d,h=f+r+1;i.push(f,h,f+1,f+1,h,h+1)}};for(let l=0;l<=14;l++){let c=l/14*Math.PI/2;s(Math.sin(c)*ur,ur-Math.cos(c)*ur,Math.sin(c),-Math.cos(c),0)}for(let l=0;l<=24;l++)s(ur,l/24,1,0,1);for(let l=0;l<=18;l++)s(ur*(1-(l/18)**1.8),0,0,1,2);o(0,14),o(15,39),o(40,58);let a=new Be;return a.setAttribute("position",new ue(t,3)),a.setAttribute("normal",new ue(e,3)),a.setAttribute("parte",new ue(n,1)),a.setIndex(i),a.boundingSphere=new ei(new U(0,hr.h/2,0),hr.h),a}var Lx=(r,t,e=14)=>[...Array.from({length:e+1},(n,i)=>{let s=i/e*Math.PI/2;return[Math.sin(s)*r,r-Math.cos(s)*r]}),[r,t*.35],[r,t*.7],[r,t-.02],[r*.985,t],[r*.93,t],[r*.915,t-.02],[r*.915,t-.6]],Tx=new ji,Qu=new U;function nh({refrata:r=!1}={}){let t=new me,{r:e,h:n}=hr,i=new me;i.position.y=-n*.56,t.add(i);let s=r&&!Xt.leve,o=ze(ye("vidro",()=>xa(Lx(e,n),96)),ye("mv"+s,()=>s?nm():ga({},.035,.5)),0,0,0,i);o.castShadow=!1,o.receiveShadow=!1,o.renderOrder=3;let a=sx(),l=ze(ye("liquido",jE),a,0,e-ur,0,i);a.u.raio.value=ur,l.receiveShadow=!1;let c=qu(16777215),u=ze(ye("tampa",()=>Px(e,n)),c,0,0,0,i);ze(ye("rolha",()=>Ix(e,n)),Cx(),0,0,0,i);let d=KE(),f=ze(ye("rotulo",()=>new Go(e*1.014,e*1.014,2,64,1,!0,-.95,1.9)),d,0,n*.545,0,i);f.castShadow=!1;let h=a.u.incl.value,g=new ot,_=new ot,m=!1;return Object.assign(t,{eixo:i,tampa:c,papel:d,etiquetaMalha:f,tampaMalha:u,liquido:a,nivel(p,y,v,x,E,w){let S=e-ur;a.u.alt.value.set(p-S,p+y-S,p+y+v-S),a.u.ca.value.copy(x),a.u.cb.value.copy(E),a.u.cc.value.copy(w)},assentar(p){l.getWorldQuaternion(Tx).invert(),Qu.set(0,1,0).applyQuaternion(Tx);let y=Math.max(.3,Math.abs(Qu.y));if(_.set(-Qu.x/y,-Qu.z/y),!m||!p){h.copy(_),g.set(0,0),m=!0;return}for(let v of["x","y"])g[v]+=(-95*(h[v]-_[v])-7.5*g[v])*p,h[v]+=g[v]*p,h[v]=Math.min(3.2,Math.max(-3.2,h[v]))}})}var QE=()=>ye("esfregaco",()=>ro(420,900,(r,t,e)=>{let n=Ax(23),i=r.createLinearGradient(0,e*.94,0,e*.08);i.addColorStop(0,"rgba(146,62,128,.78)"),i.addColorStop(.45,"rgba(176,86,150,.55)"),i.addColorStop(.85,"rgba(196,120,172,.22)"),i.addColorStop(1,"rgba(200,130,180,0)"),r.beginPath(),r.moveTo(74,e-60),r.bezierCurveTo(40,e*.6,60,e*.28,120,130),r.bezierCurveTo(180,40,260,60,306,140),r.bezierCurveTo(364,e*.3,380,e*.62,344,e-56),r.bezierCurveTo(260,e-30,150,e-34,74,e-60),r.fillStyle=i,r.fill(),r.save(),r.clip();for(let s=0;s<2600;s++){let o=e*(.06+.9*n()**.8),a=.1+n()*.35;r.fillStyle=n()<.12?`rgba(72,28,110,${a+.2})`:`rgba(150,50,100,${a*.6})`,r.beginPath(),r.arc(n()*t,o,.8+n()*2.1,0,7),r.fill()}r.restore()}));function ih(r,{refrata:t=!1}={}){let e=new me,n=t&&!Xt.leve,i=ze(ye("laminaG",()=>io(.42,1.36,.024,.008)),ye("ml"+n,()=>n?nm():ga({},.12,.4)),0,.69,0,e);i.castShadow=!1,i.renderOrder=3,ze(ye("fosco",()=>io(.4215,.33,.0252,.008)),ye("foscoM",()=>Il({color:15627046})),0,1.206,0,e);let s=new se(new Ye(.39,.165),Il({map:ro(512,216,a=>{a.fillStyle="#fbf8f1",a.beginPath(),a.roundRect(4,4,504,208,18),a.fill(),a.fillStyle=th,a.font=$i(700,88),a.textBaseline="middle",a.fillText(r,30,72,452),Rx(a,32,132,480,52)}),alphaTest:.5}));s.position.set(0,1.2,.0131),e.add(s);let o=new se(new Ye(.38,.92),Ve(16777215,{map:QE(),transparent:!0,roughness:.55,depthWrite:!1}));return o.position.set(0,.52,.0135),o.renderOrder=4,e.add(o),e}function Dx(r=8){let t=new me,e=new me;t.add(e);let n=ze(xa([[0,.34],[.2,.34],[.3,.31],[.34,.24],[.4,.2],[.75,.16],[.82,.12],[1.62,-.18],[1.74,-.2],[1.8,-.24],[1.82,-.32],[1.82,-.62],[1.78,-.7],[1.66,-.74],[0,-.74]].reverse(),128),JE(),0,0,0,e);ze(new Ps(1.79,.022,14,128).rotateX(Math.PI/2),gs(),0,-.25,0,e),ze(hm(.15,.17,.2,6),gs(),0,.42,0,e),ze(new Ps(.25,.02,12,48).rotateX(Math.PI/2),gs(),0,.335,0,e);let i=.27,{r:s,h:o}=hr,a=new en,l=new U,c=(d,f)=>hm(ur,ur,(f-d)*o,28).translate(0,(d+f)/2*o,0),u=[[new Ps(s*1.3,s*.16,12,40).rotateX(Math.PI/2).translate(0,o*.62,0),gs()],[ye("vidro",()=>xa(Lx(s,o),96)),ga({},.05,.4)],[c(.3,.6),Ve(5900824,{roughness:.2})],[c(.6,.625),Ve(15786699,{roughness:.5})],[c(.625,.86),Ve(14721070,{roughness:.12,emissive:9064960,emissiveIntensity:.35})],[ye("tampa",()=>Px(s,o)),qu(13115438)],[ye("rolha",()=>Ix(s,o)),Cx()]];for(let[d,f]of u){let h=new Tr(d,f,r);h.castShadow=h.receiveShadow=!f.transparent,f.transparent&&(h.renderOrder=3);for(let g=0;g<r;g++){let _=g/r*Math.PI*2;l.set(-Math.cos(_)*.52,1,-Math.sin(_)*.52).normalize(),a.quaternion.setFromUnitVectors(a.up,l),a.position.set(Math.cos(_)*1.5,-.62,Math.sin(_)*1.5),a.scale.setScalar(i),a.updateMatrix(),h.setMatrixAt(g,a.matrix)}e.add(h)}return n.castShadow=!1,Object.assign(t,{gira:e})}var Ux=()=>ze(ye("pote",()=>xa([[0,0],[.66,0],[.69,.015],[.7,.05],[.7,.4],[.69,.435],[.66,.45],[.54,.45],[.515,.435],[.51,.4],[.51,.08],[0,.08]],72)),ye("matPote",()=>Ve(14277852,{metalness:.9,roughness:.34}))),Nx=10227746,Ox=15579986,va=(r=26,t=40)=>{let e=[],i=s=>{let o=(s/.3)**2;return .15*Math.sqrt(Math.max(0,1-o))*(.2+2*o-1.12*o*o)};for(let s=0;s<=r;s++){let o=.3*Math.sin(s/r*Math.PI/2);e.push(new ot(o,-i(o)))}for(let s=r-1;s>=0;s--){let o=.3*Math.sin(s/r*Math.PI/2);e.push(new ot(o,i(o)))}return new Ho(e,t)},kl=()=>Ll(9833498,{escala:7,relevo:.2,borda:16745576,fb:.7,dentro:.3,roughness:.38,clearcoat:0}),Fx=()=>{let r=new Yc(.1,6),t=r.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),s=t.getZ(e),o=1+.24*Math.sin(n*34+1)*Math.cos(i*29)+.13*Math.sin(s*52+n*20)+.07*Math.sin(i*80);t.setXYZ(e,n*o*1.25,i*o*.95,s*o*.55)}return r.computeVertexNormals(),r},zx=()=>Ll(11897542,{escala:26,relevo:.4,borda:16769776,fb:.5,dentro:.22});function tA(r,t,e,n,i=.05){let s=new ns(r,Xt.leve?56:96,Xt.leve?40:68),o=s.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a)/r,c=o.getY(a)/r,u=o.getZ(a)/r,d=1+i*(Math.sin(l*3.1+c*2.3+1)+.6*Math.sin(c*5.7-u*4.1+2)+.35*Math.sin(l*11+u*9.3)*Math.cos(c*10.1))+i*.22*Math.sin(l*23)*Math.sin(c*21+1)*Math.sin(u*22);o.setXYZ(a,l*r*d*t,c*r*d*e,u*r*d*n)}return s.computeVertexNormals(),s}var eA=()=>ye("cromatina",()=>Ll(4857204,{escala:10,relevo:.5,borda:13081599,fb:.42,dentro:.3,roughness:.5})),nA=(r,t)=>Ll(r,{escala:6,relevo:.26,borda:t,fb:.75,dentro:.18,transparent:!0,opacity:.62,roughness:.3});function no(r,t,e,n){let i=new Tr(t,e,n.length),s=new en;return i.frustumCulled=!1,n.forEach(([o,a,l,c,u=0,d=1],f)=>{s.position.set(o,a,l),s.rotation.set(0,0,u),s.scale.set(c*d,c,c),s.updateMatrix(),i.setMatrixAt(f,s.matrix)}),r.add(i),i}function Bx(r){let t=new me,e=Ax(r.length*97),n=(a,l,c,u,d,f=0)=>{let h=ze(lx(a),eA(),l,c,u,t);return h.scale.setScalar(d),h.rotation.z=f,h},i=(a,l,c,u,d,f,h)=>{let g=ze(tA(a,l,c,u,h),nA(d,f),0,0,0,t);return g.castShadow=!1,g.renderOrder=6,g},s=(a,l,c,u,d=1)=>Array.from({length:a},()=>{let f=e()*6.283,h=e()*2-1,g=Math.cbrt(.25+e()*.75)*l,_=Math.sqrt(1-h*h);return[Math.cos(f)*_*g,h*g,Math.sin(f)*_*g*d,c+e()*(u-c)]}),o=()=>ye("grao",()=>new ns(1,12,9));if(r==="neutrofilo")i(.54,1.02,.98,.96,15182276,16769262,.026),n("nucleoN",0,0,0,.98),no(t,o(),ye("gran",()=>Ve(12614306,{roughness:.4})),s(Xt.leve?110:220,.47,.006,.013));else if(r==="monocito"){i(.74,1.05,.95,.9,11118294,15131903,.04),n("nucleoM",-.08,.06,0,1),no(t,o(),ye("vac",()=>Ve(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(34,.62,.014,.036,.85));let a=new me;a.position.set(.33,-.27,.4),t.add(a);let l=[],c=30;for(let u=0;u<c;u++){let d=1-u/(c-1)*2,f=Math.sqrt(1-d*d),h=u*2.399,g=.092+e()*.018;l.push([Math.cos(h)*f*g,d*g,Math.sin(h)*f*g,.026+e()*.012])}no(a,o(),ye("morula",()=>Ve(2757720,{roughness:.42,clearcoat:.3})),l),t.alvo=a}else{i(.88,1.12,.94,.78,12035546,15524607,.075),n("rim",-.42,.24,.02,3.3,.7),no(t,o(),ye("vac",()=>Ve(14078962,{roughness:.15,transparent:!0,opacity:.55})),s(40,.72,.02,.06,.7));let a=[];for(let l=0;l<26;l++){let c=l*2.399,u=.1+.105*Math.sqrt(l);a.push([.2+Math.cos(c)*u,-.12+Math.sin(c)*u*.85,.44-u*.42+e()*.05,.055+e()*.012,c*1.7])}no(t,o(),ye("amast",()=>Ve(14467306,{roughness:.35,clearcoat:.3})),a.map(l=>[...l,1.45])),no(t,o(),ye("amastN",()=>Ve(4528752)),a.map(([l,c,u,d,f])=>[l-Math.cos(f)*d*.45,c-Math.sin(f)*d*.45,u+d*.72,d*.46,f])),no(t,o(),ye("amastK",()=>Ve(2427717)),a.map(([l,c,u,d,f])=>[l+Math.cos(f)*d*.6,c+Math.sin(f)*d*.6,u+d*.72,d*.15,f+1.4,2.4]))}return t}function kx(){let r=new me,t=ze(xa([[1.2,-.12],[1.36,-.12],[1.4,-.09],[1.4,.06],[1.375,.115],[1.33,.135],[1.29,.125],[1.265,.09],[1.258,.03],[1.258,-.02]],128),qu(749173,{roughness:.28,clearcoat:.5}),0,0,0,r);t.rotation.x=Math.PI/2;let e=ro(1024,1024,c=>{c.fillStyle="#fbf8f1",c.fillRect(0,0,1024,1024),c.translate(512,512);let u=(d,f)=>{c.beginPath(),c.arc(0,0,470,d/12*6.2832-1.5708,f/12*6.2832-1.5708),c.arc(0,0,432,f/12*6.2832-1.5708,d/12*6.2832-1.5708,!0),c.fill()};c.fillStyle=ZE,u(8,11),u(1,5),c.fillStyle=th;for(let d=0;d<60;d++){c.save(),c.rotate(d/60*6.2832);let f=d%5===0;c.fillRect(f?-5:-1.8,-424,f?10:3.6,f?34:18),c.restore()}c.textAlign="center",c.textBaseline="middle",c.font=$i(700,84);for(let d=1;d<=12;d++){let f=d/12*6.2832;c.fillText(d,Math.sin(f)*336,6-Math.cos(f)*336)}Bl(c,-84,118,168)}),n=ze(new Xc(1.262,96),Il({map:e}),0,0,0,r);n.castShadow=!1;let i=(c,u,d,f)=>{let h=new me;return ze(io(u,c,.016,.007),Ve(f,{roughness:.35}),0,c/2-.12,d,h),r.add(h),h},s=i(.74,.07,.05,1382684),o=i(1.08,.045,.075,1382684),a=i(1.14,.014,.098,14034492);ze(hm(.05,.05,.11),gs(),0,0,.055,r).rotation.x=Math.PI/2;let l=ze(new ns(3.4,64,24,0,Math.PI*2,0,.379),ga({},0,.25),0,0,-3.045,r);return l.rotation.x=Math.PI/2,l.castShadow=l.receiveShadow=!1,l.renderOrder=4,Object.assign(r,{ponteiros:{hora:s,minuto:o,seg:a}})}var fm=()=>ye("placaRua",iA).clone();function iA(){let r=new me,t=2.7,e=1.75,n=.16,i=(y,v,x)=>{let E=new Wo,w=y/2,S=v/2;return E.moveTo(-w+x,-S),E.lineTo(w-x,-S),E.absarc(w-x,-S+x,x,-Math.PI/2,0),E.lineTo(w,S-x),E.absarc(w-x,S-x,x,0,Math.PI/2),E.lineTo(-w+x,S),E.absarc(-w+x,S-x,x,Math.PI/2,Math.PI),E.lineTo(-w,-S+x),E.absarc(-w+x,-S+x,x,Math.PI,Math.PI*1.5),E},s=(y,v)=>(x,E,w)=>{let S=E/t;x.fillStyle=y,x.fillRect(0,0,E,w),x.strokeStyle=x.fillStyle=v,x.lineWidth=.022*S,x.beginPath(),x.roundRect(.085*S,.085*S,E-.17*S,w-.17*S,.1*S),x.stroke(),x.textAlign="center",x.font=$i(600,.128*S),x.fillText("Rua Capit\xE3o Bernardo Ant\xF4nio Leite",E/2,.36*S),x.font=$i(700,1.12*S),x.fillText("436",E/2,1.33*S),x.font=$i(500,.105*S),x.fillText("Jardim Primaveril",E/2,1.555*S)},o=1620,a=1050,l=new Bi({map:ro(o,a,s("#07525a","#f4eee1")),bumpMap:ro(o,a,s("#000","#fff")),bumpScale:.9,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.5}),c=new qc(i(t,e,n),{depth:.03,bevelThickness:.018,bevelSize:.018,bevelSegments:5,curveSegments:20});ze(c,Ve(479834,{roughness:.3,clearcoat:1,clearcoatRoughness:.08}),0,0,-.052,r);let u=new $c(i(t-.01,e-.01,n),20),d=new Ye(t-.01,e-.01,72,46),f=d.attributes.position,h=d.attributes.normal,g=new U;u.dispose();for(let y=0;y<f.count;y++){let v=f.getX(y),x=f.getY(y),E=Math.abs(v)-(t/2-.005-n),w=Math.abs(x)-(e/2-.005-n);if(E>0&&w>0){let b=Math.max(E,w)/Math.hypot(E,w);v=Math.sign(v)*(Math.abs(v)-E+E*b),x=Math.sign(x)*(Math.abs(x)-w+w*b)}let S=2*v/t,C=2*x/e;f.setXYZ(y,v,x,5e-4+.028*(1-S*S)*(1-C*C)),g.set(.2*S*S*S+.05*S,.24*C*C*C+.05*C,1).normalize(),h.setXYZ(y,g.x,g.y,g.z)}for(let y=0;y<f.count;y++)d.attributes.uv.setXY(y,f.getX(y)/(t-.01)+.5,f.getY(y)/(e-.01)+.5);ze(d,l,0,0,0,r);let _=new Ho([[.05,0],[.05,.008],[.041,.021],[.023,.029],[0,.031]].map(y=>new ot(...y)),40).rotateX(Math.PI/2),m=io(.066,.011,.012,.002),p=Ve(1315086,{roughness:.7});return[[-1,1,.5],[1,1,-.7],[-1,-1,1.2],[1,-1,.1]].forEach(([y,v,x])=>{let E=new me;E.position.set(y*(t/2-.19),v*(e/2-.19),.004),E.rotation.z=x,r.add(E),ze(_,gs(),0,0,0,E),ze(m,p,0,0,.0262,E)}),r}function Vx(r,t){let e=document.createElement("canvas"),n=e.getContext("2d"),i=new Er(e);i.anisotropy=8,i.colorSpace=Sn;let s="";document.fonts.ready.then(()=>{s=""});let o=new se(new Ye(1,1),new pi({map:i,blending:vd,blendSrcAlpha:yd,blendDstAlpha:Md,depthWrite:!1,toneMapped:!1}));return o.medir=(a,l)=>{if(s===a+"x"+l)return o.caixa;s=a+"x"+l;let c=t.getBoundingClientRect(),u=r.getBoundingClientRect(),d=getComputedStyle(r),f=parseFloat(d.fontSize),h=u.left-c.left,g=u.top-c.top,_=H=>`${d.fontWeight} ${f*H}px ${d.fontFamily}`,m=Math.min(Math.min(devicePixelRatio||1,2)*1.15,3600/u.width),p=f*.06,y=f*1.02;n.font=_(1);let v=n.measureText("Z"),x=g+(u.height+v.fontBoundingBoxAscent-v.fontBoundingBoxDescent)/2,E=x-f*.7,w=h-p,S=E-y*.6-f*.09,C=u.width+p*2,b=x+f*.08-S;e.width=Math.ceil(C*m),e.height=Math.ceil(b*m),n.fillStyle=d.color,n.font=_(m);let M=document.createRange(),L=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),N=[],z;for(;z=L.nextNode();)for(let H=0;H<z.length;H++){M.setStart(z,H),M.setEnd(z,H+1);let Z=M.getBoundingClientRect();N.push(Z.top),n.fillText(z.data[H],(Z.left-c.left-w)*m,(x-S+Z.top-N[0])*m)}return wx(n,f*.02*m+p*m,0,y*m),i.dispose(),i.needsUpdate=!0,o.caixa={x:w+C/2,y:S+b/2,w:C,h:b,letras:[h,E,h+u.width,x]}},o}function Ex(r,t,e,n,i){r.fillStyle=i;for(let[s,o,a,l]of[[0,.32,.62,.5],[-.72,-.2,.24,.32],[-.27,-.62,.25,.35],[.27,-.62,.25,.35],[.72,-.2,.24,.32]])r.beginPath(),r.ellipse(t+s*n,e+o*n,a*n,l*n,s*.4,0,7),r.fill()}function Hx({nome:r,funcao:t,cor:e,corTexto:n="#ffffff"}){let i=c=>new Bi({roughness:.38,clearcoat:.7,clearcoatRoughness:.12,map:ro(640,880,(u,d,f)=>{if(u.textAlign="center",u.fillStyle=c?e:"#fbf8f1",u.fillRect(0,0,d,f),c){Ex(u,d/2,f/2,170,n),Bl(u,130,f-190,d-260,n);return}u.fillStyle=e,u.fillRect(0,0,d,235),Bl(u,85,90,d-170,n),u.fillStyle=e,u.beginPath(),u.arc(d/2,425,135,0,7),u.fill(),Ex(u,d/2,432,78,n),u.fillStyle=th;let h=r?r.split(" "):["Nome","a confirmar"],g=Math.ceil(h.length/2),_=r?[h.slice(0,g).join(" "),h.slice(g).join(" ")]:h;u.font=$i(700,72),u.fillText(_[0],d/2,655),u.fillText(_[1],d/2,727),u.font=$i(500,42),u.fillText(t||"Fun\xE7\xE3o a confirmar",d/2,800)})}),s=new me,o=new me;s.add(o),ze(ye("cartao",()=>io(1.2,1.64,.034,.015)),ye("pvc",()=>Ve(16052714,{roughness:.3,clearcoat:.6})),0,-.98,0,o);for(let c of[1,-1]){let u=new se(ye("facec",()=>new Ye(1.14,1.568)),i(c<0));u.position.set(0,-.98,c*.0182),u.rotation.y=c<0?Math.PI:0,u.receiveShadow=!0,o.add(u)}ze(ye("presilha",()=>bx([io(.17,.2,.05,.015),new Go(.035,.035,.075,20).rotateX(Math.PI/2).translate(0,-.03,0).toNonIndexed()].map(c=>c.index?c.toNonIndexed():c))),gs(),0,-.1,0,o),ze(ye("argola",()=>new Ps(.075,.014,14,40)),gs(),0,.06,0,s);let a=rx().clone();a.repeat.set(4,220),a.needsUpdate=!0;let l=Ve(e,{roughness:.75,normalMap:a,normalScale:new ot(.5,.5),sheen:.3});for(let c of[1,-1]){let u=ze(io(.12,7,.014,.005),l,c*.24,3.55,-.01*c,s);u.rotation.z=-c*.066}return Object.assign(s,{placa:o})}var sh=new Ye(2,2),dm=new Bo(-1,1,1,-1,0,1),oh="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }",Gx="vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }",Vl=r=>{let t=parseInt(r.slice(1),16);return new U((t>>16)/255,(t>>8&255)/255,(t&255)/255)};function Wx(r){let t={tam:{value:new ot(1,1)},foco:{value:new ot},forca:{value:1},chao:{value:1},fundo:{value:Vl(r.fundo)},c1:{value:Vl(r.cor)},c3:{value:Vl(r.claro)}},e=new se(sh,new fn({uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:oh,fragmentShader:`uniform vec2 tam,foco; uniform float forca,chao; uniform vec3 fundo,c1,c3; varying vec2 u; ${Gx}
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), f=p-foco*vec2(e,1.); vec3 creme=mix(vec3(.992,.973,.945),fundo,.25), q=creme;
      q*=1.-.055*smoothstep(.1,1.3,p.y)-.04*smoothstep(.2,1.5,abs(p.x)/max(e,.6));
      q=mix(q,c3,(.24*exp(-dot(f,f)*1.1)+.05*exp(-dot(f,f)*.3))*forca); q=mix(q,vec3(1.,.995,.985),.42*exp(-dot(f-vec2(-.1,.16),f-vec2(-.1,.16))*2.6)*forca);
      float y=p.y+.62; q*=1.-.06*chao*exp(-y*y/.03); q=mix(q,creme*1.012,.55*chao*smoothstep(.0,-.42,y)); q=mix(q,mix(q,c1,.1),chao*forca*exp(-pow((p.y+.86)/.16,2.)-pow(f.x/.7,2.)));
      float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(lin(min(q,1.))+g*.006,1.);
      #include <colorspace_fragment>
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e.raycast=()=>{},Object.assign(e,{u:t})}function Xx(){let r={tam:{value:new ot(1,1)},c:{value:new ot},r:{value:0},w:{value:0}},t=new kn,e=(n,i)=>{let s=new se(sh,new fn({uniforms:r,vertexShader:oh,depthTest:!1,depthWrite:!1,transparent:!0,colorWrite:n,stencilWrite:!n,stencilRef:1,stencilFunc:Ec,stencilZPass:H0,fragmentShader:"uniform vec2 tam,c; uniform float r,w; varying vec2 u; void main(){ vec2 p=u*tam-c; float d=length(p); "+i+" }"}));s.renderOrder=n?0:1,t.add(s)};return e(!0,"float a=smoothstep(r+w,r+w-1.5,d), s=.34*exp(-pow((d-r-w*1.1)/(w*1.1),2.)); float k=clamp((d-r)/max(w,.001),0.,1.), an=atan(p.y,p.x); float usin=.5+.5*sin(an*220.); vec3 q=mix(vec3(.03,.034,.038),vec3(.2,.215,.225),sin(k*3.1416)); float br=pow(max(cos(an-2.3),0.),6.)+.6*pow(max(cos(an+.7),0.),10.)+.3*pow(max(cos(an-.6),0.),14.); q+=vec3(.95,.97,1.)*br*(exp(-pow((k-.78)/.07,2.))+.55*exp(-pow((k-.34)/.12,2.))*(.7+.3*usin)); q*=1.-.75*exp(-pow((k-.56)/.035,2.)); gl_FragColor=vec4(mix(vec3(.05,.03,.04),q,a),max(a,s*smoothstep(r+w*3.2,r+w,d)));"),e(!1,"if(d>r) discard; gl_FragColor=vec4(1.);"),{u:r,desenhar:()=>{Xt.R.clearStencil(),Xt.R.render(t,dm),Xt.R.clearDepth()}}}function qx(){let r={tam:{value:new ot(1,1)},foco:{value:new ot(.4,0)},f:{value:0}},t=new se(sh,new fn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:oh,fragmentShader:`uniform vec2 tam,foco; uniform float f; varying vec2 u; ${Gx}${Xu}
    float disco(vec2 p,float e,float s){ vec2 i=floor(p*e),q=fract(p*e)-.5; float h=hz(vec3(i,s)); vec2 o=vec2(hz(vec3(i,s+3.)),hz(vec3(i,s+7.)))-.5; float R=.12+.2*h; return smoothstep(R,R*.72,length(q-o*.5))*step(.62,h)*(.35+.65*h); }
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), g=p-foco*vec2(e,1.); vec2 w=mat2(.92,.39,-.39,.92)*p;
      float n=fbz(vec3(w.x*.55-f*1.1,w.y*2.1,f*.5)), n2=fbz(vec3(w.x*1.1-f*1.9,w.y*3.6+4.,2.)); float luz=exp(-dot(g,g)*.55);
      vec3 v=mix(vec3(.13,.012,.024),vec3(.43,.035,.06),luz*.9+.35*(n-.4)); v+=vec3(.42,.07,.06)*pow(max(n2-.42,0.)*2.2,2.)*(.35+luz); v+=vec3(.5,.13,.1)*(disco(w+vec2(-f*.6,0.),1.5,1.)+.6*disco(w*1.7+vec2(-f*.9,3.),1.7,5.))*.16; v*=1.-.45*smoothstep(.6,2.,length(p/vec2(max(e,.8),1.)));
      gl_FragColor=vec4(lin(clamp(v,0.,1.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}));return t.frustumCulled=!1,t.renderOrder=-10,t.raycast=()=>{},Object.assign(t,{u:r})}function Yx(){let r=new Vo(1,1),t=new ti(1,1,{type:Ar,samples:2,depthTexture:r,generateMipmaps:!0,minFilter:zi}),e=30,n={cor:{value:t.texture},prof:{value:r},px:{value:new ot},np:{value:new ot},foco:{value:12},raio:{value:14}},i=new kn;return i.add(new se(sh,new fn({uniforms:n,vertexShader:oh,depthTest:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:jc,fragmentShader:`uniform sampler2D cor,prof; uniform vec2 px,np; uniform float foco,raio; varying vec2 u;
    float circ(vec2 q,out float z){ float d=texture2D(prof,q).x; if(d>.99999){ z=1e3; return 0.; } z=np.x*np.y/(np.y-d*(np.y-np.x)); return clamp((abs(z-foco)-.7)/z*3.4,0.,1.)*raio; }
    void main(){ float z0; float c0=circ(u,z0); vec3 s=texture2D(cor,u).rgb; float w=1., nivel=log2(max(1.,raio*.26));
      for(int i=1;i<${e};i++){ float a=float(i)*2.39996, r=sqrt(float(i)/${e}.)*raio; vec2 q=u+vec2(cos(a),sin(a))*r*px; float z; float k=circ(q,z); if(z>z0) k=min(k,c0*2.); float p=smoothstep(r-1.5,r+1.5,k); if(k<.01&&c0<.01) p=0.; vec3 m=textureLod(cor,q,nivel).rgb; p*=1.+.8*max(max(m.r,m.g),m.b); s+=m*p; w+=p; }
      gl_FragColor=vec4(s/w,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}))),{u:n,desenhar(s,o,a,l,c){let u=Xt.R,d=Math.min(u.getPixelRatio(),1),f=Math.round(a*d),h=Math.round(l*d);(t.width!==f||t.height!==h)&&t.setSize(f,h),n.px.value.set(1/f,1/h),n.np.value.set(o.near,o.far),n.raio.value=11*d*c*Math.min(1,l/820+.2),u.setRenderTarget(t),u.clear(),u.render(s,o),u.setRenderTarget(null),u.render(i,dm)},aquecer:(s,o)=>Promise.all([qi(s,o,{refletida:!0,direta:!1}),qi(i,dm)]),soltar(){t.width>1&&(t.dispose(),t.setSize(1,1))}}}function $x(r,t,e){let n=new ti(256,256,{samples:4}),i=new kn,s=new on(30,1,.1,10),o=[];i.environment=Xt.env,s.position.z=1.75;let a=new Vi(16777215,2.4),l=new Vi(16763320,3),c=new se(t,e);return a.position.set(-1,2,2),l.position.set(2,1,-2),i.add(a,l,c),[[1.1,.2,.3],[.7,0,-.6],[1.35,.3,0]].forEach((u,d)=>{c.rotation.set(...u),Xt.R.setRenderTarget(n),Xt.R.setClearColor(0,0),Xt.R.clear(),Xt.R.render(i,s);let f=new Uint8Array(256*256*4);Xt.R.readRenderTargetPixels(n,0,0,256,256,f),Xt.R.setRenderTarget(null);let h=document.createElement("canvas");h.width=h.height=256;let g=new ImageData(new Uint8ClampedArray(f),256,256);for(let y=0;y<g.data.length;y+=4){let v=g.data[y+3]/255||1;for(let x=0;x<3;x++)g.data[y+x]=255*Math.pow(Math.min(1,g.data[y+x]/255/v),1/2.2)}h.getContext("2d").putImageData(g,0,0);let _=h;for(let y of[96,40,20,40,80,160]){let v=document.createElement("canvas");v.width=v.height=y;let x=v.getContext("2d");x.imageSmoothingQuality="high",x.drawImage(_,0,0,y,y),_=v}let m=new Er(_);m.colorSpace=Sn;let p=new Bc(new Wa({map:m,depthTest:!1,depthWrite:!1,toneMapped:!1}));p.renderOrder=20+d,p.raycast=()=>{},r.add(p),o.push(p)}),n.dispose(),o}var rA=new Bt,sA=new Bt,oA=new Bt;function aA(r,t){let e=new me;if(r.lamina){let a=ih("Citologia",t);return a.scale.setScalar(2.7),a.position.y=-1.92,e.add(a),e}let n=nh(t),i=hr.h,[s,o]=r.liquido;return n.papel.estampa(eh(r.nome,r.cor,r.textoEtiqueta)),n.tampa.color.set(r.tampa??r.cor),n.nivel(s[0]*i,s[1]*i,s[2]*i,rA.set(o[0]),sA.set(o[1]),oA.set(o[2])),e.add(n),e.tubo=n,e}function Zx(r,t,e){let n=Jn.map(f=>{let h=new me,g=aA(f,{refrata:!0}),_=Ux().clone();return _.position.y=-2.1,h.add(g,_),h.userData.id="f-"+f.id,r.add(h),{g:h,am:g,sombra:t(.7),sobe:0}}),i=Oe("[data-tubo]"),s=new U,o=Ct("#fila h2"),a=f=>f.m&&f.h>=520,l=0,c=0,u=(f,h)=>{if(!a(h))return{x:-.78+f*.26,y:h.m?-.24:-.2,s:h.m?.5:Math.min(.66,.26*h.hw/1.5)};let g=2.65,_=2.3,m=36,p=28,y=h.h/(2*h.hh),v=c+12,x=h.h-12-v-2*m-p,E=Math.min(.56,.44*h.hw/1.4,x/(2*(g+_)*y)),w=x-2*(g+_)*E*y,S=f<4,C=v+w*.4+(S?0:(g+_)*E*y+m+p+w*.35);return{x:S?-.76+f*.46:-.53+(f-4)*.46,y:1-(C/y+g*E)/h.hh,s:E}},d=(f,h,g)=>{let _=a(g),m=f<4;return _&&m&&h>3?{lado:f<2?-1:1,perto:f<2?1:2,ordem:f===1||f===2?0:1}:_?{lado:0,ordem:m?Math.max(h,3-h)-Math.abs(f-h):5+(h>3?2-Math.abs(f-h):f-4)}:{lado:0,ordem:Math.max(h,6-h)-Math.abs(f-h)}};return function(h,g,_){let m=dt.vaga>.002||dt.fila>.002,p=Jn.findIndex(v=>v.id===e.area),y=null;return m&&l++%12===0&&(c=o.offsetTop+o.offsetHeight),n.forEach((v,x)=>{if(v.g.visible=v.sombra.visible=m,i[x].style.visibility="",!m){v.g.position.y=-99;return}let E=u(x,h),w=E.y*h.hh,S=x===p?ge(dt.vaga*4-3,0,1):1,C=E.x*h.hw,b=w,M=1,L=0;if(x!==p&&Le.matches){if(dt.fila<.5){v.g.visible=v.sombra.visible=!1,v.g.position.y=-99,i[x].style.visibility="hidden";return}}else if(x!==p){let N=d(x,p,h);L=N.lado,M=1-(1-ge(dt.fila*1.8-N.ordem*.11,0,1))**3,L?C+=L*(1-M)*(h.hw*(1-L*u(N.perto,h).x)+E.s):b-=(1-M)*(w+h.hh+2.9*E.s)}v.sobe=ai(v.sobe,x===p?1:g==="f-"+Jn[x].id||i[x].matches(":hover, :focus-visible")?.55:0,9,h.dt),v.g.position.set(C,b,0),v.g.scale.setScalar(E.s),v.am.visible=x!==p,v.am.position.y=v.sobe*.5,v.am.rotation.y=-.2-E.x*.35+h.mx*.22+v.sobe*.2+L*(1-M)*1.6,v.g.children[1].scale.setScalar(Math.max(.001,S)),v.sombra.position.set(C,b-2.12*E.s,-.4),v.sombra.scale.set(2.5*E.s,.6*E.s,1),v.sombra.material.opacity=.7*S,x===p&&(y={x:C,y:w+v.sobe*.5*E.s,s:E.s,ry:v.am.rotation.y}),s.set(C,b-2.3*E.s,0).project(_),i[x].style.transform=`translate(${(s.x+1)/2*h.w}px,${(1-s.y)/2*h.h}px) translateX(-50%)`}),y}}function Jx(r,t,e){r.environment=Xt.env,r.environmentIntensity=.42,r.fog=new Fc(2819081,12,24),Rl(r,[.6,0,0],4.4,1.9,Xt.leve?512:1024),to(r,[.6,0,0],4.2);let n=qx(),i=Xt.leve?null:Yx(),s=new me,o=new me;r.add(n,s),s.add(o);let a=(_,m,p,y,v)=>{let x=new Tr(_,m,p);return x.frustumCulled=!1,x.userData.id=v,x.boundingSphere=new ei(new U,99),s.add(x),{o:x,n:p,c:Array.from({length:p},()=>({x:(e()-.5)*15,y:(e()-.5)*9,z:e()*17,a:e()*6.3,b:e()*6.3,v:.4+e()*.6,s:y*(.84+e()*.34)}))}},l=a(Xt.leve?va(12,28):va(20,56),kl(),Xt.leve?60:104,1.55,"hemacia"),c=a(Fx(),zx(),Xt.leve?26:46,1.35,"plaqueta"),u=_=>_.traverse(m=>{m.material&&(m.material.stencilWrite=!0,m.material.stencilRef=1,m.material.stencilFunc=jc)});i||u(r);let d={},f=new en,h={soco:0,muitas:1};function g(_,m){let p=!_.m||_.h<520,y=(p?.42:0)*_.hw,v=p?0:.02*_.hh;h.soco=Math.max(0,h.soco-_.dt*.9);let x=(p?2.05:1.55)+Math.sin(h.soco*Math.PI)*.22;h.muitas=ai(h.muitas,t.campo==="erliquiose"?.25:1,3,_.dt);for(let[E,w]of[[l,1],[c,h.muitas]])E.c.forEach((S,C)=>{let b=(S.z+dt.zc*13+_.t*.045)%17-11,M=S.x-y,L=S.y-v,N=Math.hypot(M,L)||1,z=x+Math.max(0,b)*.12,{x:H,y:Z}=S;N<z&&(H=y+M/N*(z+N*.25),Z=v+L/N*(z+N*.25)),f.position.set(H,Z,b),f.rotation.set(1.5+Math.sin(S.a)*.75+dt.zc*S.v*.8,Math.sin(S.b)*.6,S.b+dt.zc*S.v),f.scale.setScalar(S.s*ge((b+11)/2,0,1)*m*ge(w*E.n-C,0,1)),f.updateMatrix(),E.o.setMatrixAt(C,f.matrix)}),E.o.instanceMatrix.needsUpdate=!0;o.position.set(y,v,0),o.scale.setScalar((p?1.75:1.15)*m*(1+Math.sin(h.soco*Math.PI)*.03));for(let E in d){let w=d[E],S=E===t.campo;w.scale.setScalar(ai(w.scale.x,S?1:.001,S?4:11,_.dt)),w.visible=w.scale.x>.02,w.rotation.set(-_.my*.16,_.mx*.22+(dt.zc-.5)*.7,0)}}return{campo:s,montar:[...Object.entries(Ul).map(([_,m])=>()=>{let p=Bx(m.cel);p.userData.id="celula",p.scale.setScalar(_===t.campo?1:.001),i||u(p),o.add(p),d[_]=p})],socar(){h.soco=1},menos(){l.o.count=Math.floor(l.n*.6),c.o.count=Math.floor(c.n*.6),i&&(i.fraco=!0)},desenhar(_,m,p){let y=n.material.uniforms;y.tam.value.set(_.w,_.h),y.foco.value.set(_.m&&_.h>520?0:.4,0),y.f.value=dt.zc*1.6,g(_,1),i?i.desenhar(r,p,_.w,_.h,i.fraco?0:1):Xt.R.render(r,p)},descansar(){i?.soltar()},aquecer:_=>i?i.aquecer(r,_):qi(r,_)}}var Hl=12,ah=hr.h,so=r=>r*r*(3-2*r),_n=(r,t,e)=>r+(t-r)*e,lA=r=>()=>(r=r*16807%2147483647)/2147483647,cA={hemacia:"Hem\xE1cia",plaqueta:"Plaqueta",saudavel:"Neutr\xF3filo",erliquiose:"Mon\xF3cito",leishmaniose:"Macr\xF3fago"};function uA(){let r=document.createElement("canvas");r.width=r.height=128;let t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(44,32,22,.6)"),e.addColorStop(.35,"rgba(44,32,22,.3)"),e.addColorStop(.7,"rgba(44,32,22,.08)"),e.addColorStop(1,"rgba(44,32,22,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Er(r)}function Kx({aoArea:r,estado:t}){let e=Ct("#fixo"),n=Ct("#pega"),i=Ct("#dica"),s=Oe(".camada",e),o=lA(11),a=new on(26,1,.1,60),l=Jn.find(I=>I.id===t.area),c=Xx(),u=new kn,d=Wx(t.marca?Yu:l);u.add(d),u.environment=Xt.env,u.environmentIntensity=.82,Rl(u,[.4,0,0],5.6,2.2,Xt.leve?1024:1536),to(u);let f=uA(),h=new Ye(1,1),g=(I=.8)=>{let W=new se(h,new pi({map:f,transparent:!0,depthWrite:!1,opacity:I,toneMapped:!1}));return W.raycast=()=>{},u.add(W),W},_=new me,m=nh({refrata:!0}),p=ih("Citologia",{refrata:!0}),y=new me;p.scale.setScalar(2.7),p.position.y=-1.92,y.add(p),_.add(m,y),_.userData.id="tubo",u.add(_);let v=Vx(Ct("#nome"),e),x=Ct("header");v.renderOrder=-1,u.add(v);let E=Zx(u,g,t),w=g(),S=Dx();S.visible=!1,S.traverse(I=>{I.raycast=()=>{}}),u.add(S);let C=Xt.leve?20:34,b=Xt.leve?va(12,28):va(20,56),M=new Tr(b,kl(),C);M.frustumCulled=!1,M.castShadow=!1,M.raycast=()=>{},u.add(M);let L=Array.from({length:C},(I,W)=>{let it=W*2.399+o()*.5,ct=1+Math.sqrt(o())*1.7,Pt=-2.4+o()*3.6;return{x:Math.cos(it)*ct*(Math.cos(it)<0?.62:.95),y:Math.sin(it)*ct*1.05,z:Pt,s:.3+o()**2*.55,a:o()*6.3,b:o()*6.3,v:.4+o()}}),N=$x(u,b,kl()),z=new kn,H=Jx(z,t,o),Z={a:0,b:0,c:0,ca:new Bt,cb:new Bt,cc:new Bt,lam:0,entra:Le.matches?1:0},X=null,tt=I=>eh(I.nome,I.cor,I.textoEtiqueta),J=I=>({a:I.liquido[0][0],b:I.liquido[0][1],c:I.liquido[0][2],lam:I.lamina?1:0}),at=(I,W)=>[[m.tampa.color,I.tampa??I.cor],[Z.ca,I.liquido[1][0]],[Z.cb,I.liquido[1][1]],[Z.cc,I.liquido[1][2]]].forEach(([it,ct])=>{let Pt=new Bt(ct);Ze.killTweensOf(it),W?Ze.to(it,{r:Pt.r,g:Pt.g,b:Pt.b,duration:W,ease:"power2.inOut"}):it.copy(Pt)});Object.assign(Z,J(l)),at(l,0),m.papel.estampa(tt(l));function D(I){let W=Le.matches?0:1.1,it=d.u,ct=m.papel.u.troca;for(let[Pt,Yt]of[[it.fundo,I.fundo],[it.c1,I.cor],[it.c3,I.claro]]){let jt=Vl(Yt);Ze.to(Pt.value,{x:jt.x,y:jt.y,z:jt.z,duration:W,ease:"power2.inOut",overwrite:!0})}if(Ze.killTweensOf(Z,"a,b,c,lam"),Ze.killTweensOf(ct),dt.vaga>.6||!W){Object.assign(Z,J(I)),at(I,0),m.papel.estampa(tt(I));return}at(I,W*.8),X=Ze.to(Z,{...J(I),duration:W,ease:"power2.inOut"}),m.papel.proxima(tt(I)),Ze.to(ct,{value:1,duration:W*.9,ease:"power2.inOut",onComplete:()=>m.papel.estampa(tt(I))})}let pt=Li(2.6,.86),Ft=Li(3.2,.86),te=Li(4.2,1),nt=Li(4.2,1),st={solto:!0,perto:null},Et=()=>dt.iris>.5,lt=I=>(a.updateMatrixWorld(),jp(I,e,a,Et()?H.campo:u));Pl(n,{arrastar:(I,W)=>{st.solto=!1,Gu(pt,I,1.9),Gu(Ft,W,.55)},soltar:(I,W)=>{st.solto=!0,pt.v=I,Ft.v=W*.6},passar:I=>st.perto=I&&lt(I),clicar:I=>{let W=lt(I);st.perto=W,W&&(W==="tubo"?pt.v+=1.6:W==="celula"?H.socar():W.startsWith("f-")?r(W.slice(2)):W.startsWith("par-")&&par[W.slice(4)].v.chamar())}});let Tt=new U,Nt=new en,K={v:new Bt,b:new Bt,s:new Bt},ut=new Bt(Nx),B=new Bt(6162196),k=new Bt(15852493),P=new Bt(Ox),mt=[0,0,0],rt=-ah*.56,F=0;function ft(I){X&&dt.vaga>.6&&(X.progress(1),X=null);let W=E(I,st.perto,a),it=Le.matches?+(dt.vaga>.5):so(dt.vaga),ct=Le.matches?1-it:1-so(ge(dt.vaga/.6,0,1)),Pt=Z.entra,Yt=1-it,jt=dt.tx*I.hw,gt=dt.ty*I.hh+(1-Pt)*1.1;st.solto&&(pt.passo(0,I.dt),Ft.passo(0,I.dt)),te.passo(I.mx,I.dt),nt.passo(I.my,I.dt);let Mt=dt.ts,Ht=gt,bt=dt.nome>.01?v.medir(I.w,I.h).letras:null,Jt=le=>.3*le*I.h,Gt=bt?bt[1]-I.topo-22:0;bt&&(Mt=_n(dt.ts,dt.ts*Math.min(1,Gt/Jt(dt.ts)),dt.nome),Ht=_n(gt,(1-(bt[1]-12-Jt(Mt)/2)/I.h*2)*I.hh,dt.nome));let Kt=I.h<=520;if((I.m||Kt)&&dt.pos<1.2&&et[4]){let le=Kt?I.topo+2:et[3]+6,Xe=Kt?I.h-32:et[4]-10,A=1-ge((dt.pos-.4)/.8,0,1);Mt=_n(Mt,Math.min(Mt,(Xe-le)/(.72*I.h)),A),Ht=_n(Ht,(1-(le+Xe)/I.h)*I.hh+(1-Pt)*1.1,A)}if(I.m&&!Kt&&dt.pos>3&&dt.pos<4.9){if(q++%12===0){let j=T(Ut)+Ut.offsetHeight+12,Q=T(xt)-14;R[0]=q===1?j:_n(R[0],j,.6),R[1]=q===1?Q:_n(R[1],Q,.6)}let le=ge((dt.pos-3.3)*4,0,1)*(1-ge((dt.pos-4.4)*2.5,0,1)),Xe=Math.min(Mt,(R[1]-R[0])/(.76*I.h)),A=.38*Xe*I.h,V=(1-Ht/I.hh)*I.h/2;Mt=_n(Mt,Xe,le),Ht=_n(Ht,(1-ge(V,R[0]+A,R[1]-A)/I.h*2)*I.hh,le)}_.position.set(W?_n(jt,W.x,it):jt,W?_n(Ht,W.y,it):Ht,.8*Math.sin(Math.PI*it)),_.scale.setScalar(W?_n(Mt,W.s,it):Mt),_.visible=dt.ts>.01,_.rotation.set((dt.rx+Ft.x-nt.x*.13)*ct,0,(dt.rz-(I.m?0:te.x*.07)-(1-Pt)*.22)*ct);let De=so(Z.lam*(1-dt.k)),oe=dt.ry+dt.giro*.09+pt.x+te.x*.3-(1-Pt)*.9;m.rotation.y=y.rotation.y=W?_n(oe,W.ry,it):oe,m.position.y=De*6.5,y.position.y=(De-1)*6.5,m.visible=De<.98,y.visible=De>.02;let be=so(dt.sep),We=_n(Z.a,.74-.4*be,dt.k)*ah,we=_n(Z.b,.03*be,dt.k)*ah,Ee=_n(Z.c,.02+.35*be,dt.k)*ah;K.v.copy(Z.ca).lerp(K.b.copy(ut).lerp(B,be),dt.k),K.s.copy(Z.cc).lerp(K.b.copy(ut).lerp(P,be),dt.k),K.b.copy(Z.cb).lerp(k,dt.k),m.nivel(We,we,Ee,K.v,K.b,K.s),mt[0]=rt+We+we+Ee*.5,mt[1]=rt+We+we*.5,mt[2]=rt+We*.55;let _e=1-ge((dt.k-.2)*2,0,1);m.etiquetaMalha.visible=_e>.01,m.papel.transparent=_e<.99,m.papel.opacity=_e,m.papel.alphaTest=.5*_e,_.updateMatrixWorld(!0),m.assentar(Le.matches?0:I.dt);let On=Math.abs(Math.sin(dt.rz));if(w.position.set(_.position.x-dt.rz*1.1,_.position.y-2.35*(dt.vaga>.01?dt.ts:_.scale.x),-1.4),w.scale.set((2.6+On*2)*dt.ts,.5*dt.ts,1),w.material.opacity=.75*Yt*Pt*(1-dt.nome)*(1-dt.rotor),v.visible=dt.nome>.01,v.visible){let le=v.medir(I.w,I.h),Xe=-1.6,A=2*I.hh/I.h*(1-Xe/Hl);v.scale.set(le.w*A,le.h*A,1),v.position.set((le.x-I.w/2)*A-I.mx*.12,(I.h/2-le.y)*A+(1-dt.nome)*-.5,Xe),v.material.opacity=dt.nome}if(S.visible=dt.rotor>.01,S.visible){let le=I.m?1.15:2.05;S.scale.setScalar(le),S.position.set((I.m?dt.tx*(1+3.4/Hl):.34)*I.hw,-I.hh*(I.m?.86:.98)-(1-dt.rotor)*3.2,-3.4),S.rotation.x=.5,S.gira.rotation.y=dt.giro}}let Ut=Ct("#amostra .area-texto"),xt=Ct("#ficha"),R=[0,0],T=I=>{let W=0;for(;I&&I!==e;I=I.offsetParent)W+=I.offsetTop;return W},q=0,Y=Ct("#titulo"),$=Ct(".baixo"),et=[0,0,0,0,0],wt=0;function vt(){if(dt.pos>1.2||wt++%12)return;let I=Y;[I.offsetLeft,I.offsetTop,I.offsetLeft+I.offsetWidth,I.offsetTop+I.offsetHeight,$.offsetTop].forEach((W,it)=>{et[it]=wt<2?W:_n(et[it],W,.5)})}function At(I,W,it){let ct=I.h/2/(I.hh*(1-W.z/Hl)),Pt=I.w/2+W.x*ct,Yt=I.h/2-W.y*ct,jt=it*ct,gt=ge((Yt-jt-I.topo)/36,0,1),Mt=([Ht,bt,Jt,Gt],Kt)=>{let De=Math.max(Ht-Pt,Pt-Jt,bt-Yt,Yt-Gt)-jt;gt*=1-Kt*(1-ge(De/30,0,1))};return dt.nome>.01&&v.caixa&&Mt(v.caixa.letras,dt.nome),dt.pos<.6&&Mt(et,1-dt.pos/.6),gt}function qt(I){let W=dt.jato*Z.entra;M.visible=W>.01,vt(),M.visible&&(L.forEach((it,ct)=>{let Pt=(.8+.2*W)*(I.m?.72:1),Yt=(it.z+2.4)/3.6;Nt.position.set(_.position.x+it.x*Pt*1.25-I.mx*(.05+Yt*.16),dt.ty*I.hh+it.y*Pt+dt.pos*(.4+Yt)-I.my*(.03+Yt*.1),it.z),Nt.rotation.set(it.a+dt.pos*it.v,it.b+dt.pos*.5*it.v,0),Nt.scale.setScalar(it.s*At(I,Nt.position,it.s)*Math.min(1,W*1.6)*(I.m?ge((Nt.position.y/I.hh+.42)*8,0,1):1)),Nt.updateMatrix(),M.setMatrixAt(ct,Nt.matrix)}),M.instanceMatrix.needsUpdate=!0),[[-1,-.98,1.6,.5],[1.12,I.m?.52:.78,1.7,.9],[.5,1.2,1.1,-.5]].forEach(([it,ct,Pt,Yt],jt)=>{let gt=N[jt];gt.position.set((it+Math.sign(it)*dt.nome*.6)*I.hw*.78-I.mx*.22,(ct+dt.frente*2.6*(.7+jt*.25))*I.hh*.78-I.my*.14,2.6),gt.scale.setScalar(Pt*(I.m?.6:1)),gt.material.rotation=Yt+dt.pos*.3,gt.visible=dt.frente<.98})}let ht={tela:"",h:[0,0,0],linha:0},yt=[0,0,0],Wt=[0,0,0],zt=[0,0,0];function Lt(I){if(!(dt.k>.5&&dt.iris<.4)){s.forEach(Mt=>{Mt.style.opacity=0});return}let it=I.w+"x"+I.h;ht.tela!==it&&(ht.tela=it,ht.h=s.map(Mt=>Mt.offsetHeight),ht.linha=parseFloat(getComputedStyle(s[0]).getPropertyValue("--linha"))||70),s.forEach((Mt,Ht)=>{Tt.set(hr.r+.02,mt[Ht],0),_.localToWorld(Tt).project(a),yt[Ht]=(Tt.x+1)/2*I.w,Wt[Ht]=(1-Tt.y)/2*I.h});let[ct,Pt,Yt]=ht.h,jt=I.h<=520?17:I.m?18:24;zt[1]=Wt[1],zt[0]=Math.min(Wt[0],zt[1]-(ct+Pt)/2-jt),zt[2]=Math.max(Wt[2],zt[1]+(Pt+Yt)/2+jt);let gt=Math.max(0,zt[2]+Yt/2-(I.h-14));s.forEach((Mt,Ht)=>{let bt=zt[Ht]-gt,Jt=bt-Wt[Ht];Mt.style.transform=`translate(${Math.round(yt[Ht])}px,${Math.round(bt)}px) translateY(-50%)`,Mt.style.setProperty("--dy",Jt.toFixed(1)+"px"),Mt.style.setProperty("--comp",Math.hypot(ht.linha,Jt).toFixed(1)+"px"),Mt.style.setProperty("--incl",Math.atan2(Jt,ht.linha).toFixed(3)+"rad"),Mt.style.opacity=ge((dt.sep-.55-Ht*.1)*5,0,1)*ge((6.32-dt.pos)*6,0,1)})}function ne(I){let{u:W}=c,it=dt.pos>8,ct=so(ge(dt.iris*1.5,0,1)),Pt=I.w*(I.m?.5:.6),Yt=I.h*.5,jt=I.w*(I.m?.5:.68),gt=I.h*(I.m?.4:.42);it||(Tt.set(0,mt[1],0),_.localToWorld(Tt).project(a),jt=(Tt.x+1)/2*I.w,gt=(Tt.y+1)/2*I.h);let Mt=_n(jt,Pt,ct),Ht=_n(gt,Yt,ct),bt=Math.hypot(Math.max(Pt,I.w-Pt),Math.max(Yt,I.h-Yt))+50;W.tam.value.set(I.w,I.h),W.c.value.set(Mt,Ht),W.r.value=dt.iris*bt,W.w.value=Math.min(I.m?20:34,dt.iris*220),c.desenhar(),a.zoom=it?1:_n(.42,1,so(dt.iris)),a.updateProjectionMatrix(),H.desenhar(I,st.perto,a),a.zoom!==1&&(a.zoom=1,a.updateProjectionMatrix())}function Qt(I,W){let it=Et()&&dt.iris>.95&&cA[st.perto==="celula"?t.campo:st.perto];i.classList.toggle("visivel",!!it),it&&(i.textContent=it,i.style.transform=`translate(${Math.round(ge((Te.px??0)-W.left+18,8,I.w-130))}px,${Math.round((Te.py??0)-W.top-42)}px)`)}let pe=0;function O(I,W,it){let ct=e.getBoundingClientRect();if(!Cl(ct,W,it)||dt.bicho>.99){pe++===30&&H.descansar();return}pe=0;let Pt=Le.matches?0:1,Yt=Hl*Math.tan(13*Math.PI/180),jt={w:ct.width,h:ct.height,hh:Yt,hw:Yt*ct.width/ct.height,m:cr(),topo:x.offsetHeight,dt:I,mov:Pt,mx:Te.x*Pt,my:Te.y*Pt,t:F+=I*Pt};if(a.aspect=ct.width/ct.height,a.position.set(jt.mx*.3,jt.my*.16,Hl),a.lookAt(0,0,0),a.updateProjectionMatrix(),a.updateMatrixWorld(),dt.iris<.999){let gt=d.u;gt.tam.value.set(jt.w,jt.h),gt.foco.value.set(dt.tx*(1-so(dt.vaga)),jt.m?.05:.02),gt.forca.value=1-dt.fila*.35,gt.chao.value=1-dt.nome*.6,ft(jt),qt(jt),Xt.R.clearDepth(),Xt.R.render(u,a)}Lt(jt),dt.iris>.001&&ne(jt),Qt(jt,ct)}let Rt=[...Jn.map(I=>()=>Xt.R.initTexture(tt(I))),...H.montar,()=>{qi(u,a,{refletida:!Xt.leve}),H.aquecer(a)}];return{desenhar:O,trocar:D,entrar:()=>Ze.to(Z,{entra:1,duration:2.1,ease:"expo.out"}),construir:()=>(Rt.shift()?.(),Rt.length),preparar:()=>qi(u,a,{refletida:!Xt.leve}),menos(){M.count=Math.floor(C*.55),H.menos()}}}var hA=[15,20,7,10];function jx(){let r=Oe(".retratos a img").map((t,e)=>({el:t,d:hA[e],x:Li(2.4,1),y:Li(2.4,1)}));return t=>{if(!(Le.matches||dt.bicho<.02))for(let e of r)e.x.passo(-Te.x*e.d,t),e.y.passo(Te.y*e.d*.4,t),e.el.style.transform=`translate3d(${e.x.x.toFixed(2)}px,${e.y.x.toFixed(2)}px,0)`}}var fA=new Intl.DateTimeFormat("en-US",{timeZone:"America/Campo_Grande",weekday:"short",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),Qx,tv=-1;function pm(){let r=Math.floor(Date.now()/1e3);if(r===tv)return Qx;tv=r;let t=Object.fromEntries(fA.formatToParts(new Date).map(e=>[e.type,e.value]));return Qx={d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(t.weekday),h:+t.hour,m:+t.minute,s:+t.second}}function dA(r,t,e){return t&&r<8?"Voltamos hoje \xE0s 8h.":t&&r<13?"Voltamos hoje \xE0s 13h.":e>=5?"Voltamos na segunda-feira \xE0s 8h.":e===0?"Voltamos amanh\xE3, segunda-feira, \xE0s 8h.":"Voltamos amanh\xE3 \xE0s 8h."}function mm(){let{d:r,h:t,m:e}=pm(),n=t+e/60,i=r>0&&r<6,s=i&&(n>=8&&n<11||n>=13&&n<17),o=Ct("#situacao");Ct("#hora").textContent=`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`,o.textContent=s?"Hor\xE1rio de atendimento":"Fora do hor\xE1rio",o.dataset.aberto=s,Ct("#proxima").textContent=s?`Atendimento at\xE9 as ${n<11?11:17}h.`:dA(n,i,r)}var pA=()=>new pa("equipe",{L:4.7,A:3.5,centro:[0,-.15,0],chao:null,rolagem:.12,alt:.02,sombra:139042,montar(r,t){t.itens=_a.map((n,i)=>{let s=Hx(n),o=new me;return s.position.y=-7+[0,-.42,.1][i%3],o.position.set((i-(_a.length-1)/2)*1.52,7.9,[0,.22,.05][i%3]),s.userData.id="c"+i,o.add(s),r.add(o),{eixo:o,c:s,a:0,v:0,b:0,bv:0,gira:0,alvo:0,k:1-i*.09}});let e=new se(new Ye(40,40),new tr({color:139042,opacity:.32}));e.position.z=-.7,e.receiveShadow=!0,t.cena.add(e),t.mx=0,t.yy=null},animar(r,t){let e=t.el.getBoundingClientRect().top,n=Le.matches?0:1,i=t.yy===null?0:ge(e-t.yy,-60,60),s=ge(Te.x-t.mx,-.08,.08);t.yy=e,t.mx=Te.x,t.itens.forEach((o,a)=>{o.v+=(-26*o.k*o.a-1.7*o.v)*r+n*s*.9,o.a+=o.v*r,o.bv+=(-30*o.k*o.b-2*o.bv)*r+n*i*.004,o.b+=o.bv*r,o.gira=ai(o.gira,o.alvo,4.5,r),o.eixo.rotation.z=ge(o.a,-.5,.5)*.12,o.c.rotation.z=ge(o.a,-.5,.5),o.c.placa.rotation.x=ge(o.b,-.5,.5),o.c.placa.rotation.y=o.gira+n*Te.x*.14+(t.perto==="c"+a?.18:0)})},clicar(r){let t=this.itens[+r.slice(1)];t.alvo+=Math.PI,t.v+=.5}}),mA=()=>new pa("horario",{L:5.2,A:4.9,centro:[0,0,0],alt:.03,az:-.2,chao:null,rolagem:.8,montar(r,t){t.r=kx(),t.placa=fm(),r.add(t.r,t.placa);let e=new se(new Ye(40,40),new tr({color:3806464,opacity:.2}));e.position.z=-.16,e.receiveShadow=!0,t.cena.add(e)},animar(r,t){let e=t.el.clientWidth>t.el.clientHeight*1.5;t.L=e?5.95:2.95,t.A=e?3.05:4.9,t.rolagem=e?.35:.8,t.limite=e?.55:.9,t.r.position.set(e?-1.45:0,e?0:.94,0),t.placa.position.set(e?1.45:0,e?0:-1.44,0);let{h:n,m:i,s}=pm(),{hora:o,minuto:a,seg:l}=t.r.ponteiros,c=Math.PI*2;o.rotation.z=-((n%12+i/60)/12)*c,a.rotation.z=-((i+s/60)/60)*c,l.rotation.z=-(s/60)*c}}),gA=()=>new pa("local",{L:3.3,A:2.7,centro:[0,0,0],alt:.05,az:-.34,chao:null,rolagem:.35,limite:.55,montar(r,t){r.add(fm());let e=new se(new Ye(40,40),new tr({color:4864546,opacity:.42}));e.position.z=-.1,e.receiveShadow=!0,t.cena.add(e)}}),ev=()=>[pA(),mA(),gA()];var ya={gato:{nome:"Gato",camadas:["ossos","musculos","orgaos"],fato:"13 pares de costelas, clav\xEDculas pequenas e uma coluna muito flex\xEDvel."},cao:{nome:"C\xE3o",camadas:["ossos","orgaos"],fato:"13 pares de costelas e peito profundo. O cr\xE2nio varia bastante de uma ra\xE7a para outra.",nota:"Por causa da licen\xE7a dos modelos, faltam ossos da perna (t\xEDbia e f\xEDbula), do antebra\xE7o (r\xE1dio), do pesco\xE7o (atlas) e da ponta das patas da frente. Tamb\xE9m faltam os m\xFAsculos e o enc\xE9falo.",ossos:"Faltam alguns ossos",nomes:{radio:"Ulna"},sobre:{cervicais:["S\xE3o sete na maioria dos mam\xEDferos. Aqui aparecem seis: falta a primeira, o atlas, que sustenta a cabe\xE7a."],radio:["Forma o antebra\xE7o junto com o r\xE1dio, que ainda n\xE3o aparece neste modelo."]}},cavalo:{nome:"Cavalo",camadas:["ossos","orgaos"],fato:"18 pares de costelas, um s\xF3 dedo em cada pata e um intestino grosso muito volumoso.",nota:"Ainda faltam os m\xFAsculos, a traqueia, o es\xF4fago e a tireoide. Entram assim que houver um modelo realista com licen\xE7a de uso."},boi:{nome:"Boi",camadas:["ossos","orgaos"],fato:"13 pares de costelas, dois dedos principais em cada pata e est\xF4mago com quatro c\xE2maras.",nota:"Ainda faltam os m\xFAsculos, o enc\xE9falo, a traqueia, o es\xF4fago e a tireoide. Entram assim que houver um modelo realista com licen\xE7a de uso."}};var Ma={ossos:[[/^skull/,"cranio","Cr\xE2nio"],[/^mandible/,"mandibula","Mand\xEDbula"],[/^hyoid/,"hioide","Hioide"],[/^(atlas|axis|vertebra-c|vertebrae-cervical)/,"cervicais","V\xE9rtebras do pesco\xE7o"],[/^vertebrae-thoracic/,"toracicas","V\xE9rtebras tor\xE1cicas"],[/^(vertebra-l|vertebrae-lumbar)/,"lombares","V\xE9rtebras lombares"],[/^sacrum/,"sacro","Sacro"],[/^vertebrae-caudal/,"cauda","V\xE9rtebras da cauda"],[/^ribs/,"costelas","Costelas"],[/^(sternum|manubrium)/,"esterno","Esterno"],[/^clavicle/,"clavicula","Clav\xEDcula"],[/^scapula/,"escapula","Esc\xE1pula"],[/^humerus/,"umero","\xDAmero"],[/^(radius|ulna)/,"radio","R\xE1dio e ulna"],[/^(carpus|metacarpus|phalanges-thoracic)/,"mao","Ossos da pata da frente"],[/^os-coxae/,"pelve","Pelve"],[/^femur/,"femur","F\xEAmur"],[/^patella/,"patela","Patela"],[/^(tibia|fibula)/,"tibia","T\xEDbia e f\xEDbula"],[/^(tarsus|metatarsus|phalanges-pelvic)/,"pe","Ossos da pata de tr\xE1s"]],orgaos:[[/^brain/,"cerebro","Enc\xE9falo",13215384],[/^heart/,"coracao","Cora\xE7\xE3o",9383977],[/^(great-vessels|aorta|pulmonary-trunk|pulmonary-veins)/,"vasos","Grandes vasos",10105904],[/^venae-cavae/,"vasos","Grandes vasos",4935792],[/^lungs/,"pulmoes","Pulm\xF5es",12882056],[/^trachea/,"traqueia","Traqueia",13877416],[/^esophagus/,"esofago","Es\xF4fago",10512990],[/^stomach/,"estomago","Est\xF4mago",12158068],[/^rumen/,"rumen","R\xFAmen",11109224],[/^reticulum/,"reticulo","Ret\xEDculo",11370345],[/^omasum/,"omaso","Omaso",10252381],[/^abomasum/,"abomaso","Abomaso",12159091],[/^liver/,"figado","F\xEDgado",7219744],[/^pancreas/,"pancreas","P\xE2ncreas",13082751],[/^spleen/,"baco","Ba\xE7o",5843002],[/^small-intestine/,"delgado","Intestino delgado",12618362],[/^(large-intestine|large-colon|small-colon|cecum)/,"grosso","Intestino grosso",11040612],[/^kidneys/,"rins","Rins",8205352],[/^urinary-bladder/,"bexiga","Bexiga",13216655],[/^thyroid/,"tireoide","Tireoide",10109752]],musculos:[[/^temporalis/,"temporal","Temporal"],[/^masseter/,"masseter","Masseter"],[/^digastricus/,"digastrico","Dig\xE1strico"],[/^(rectus-capitis|obliquus-capitis)/,"nuca","M\xFAsculos da nuca"],[/^mylohyoideus/,"milo","Milo-hi\xF3ideo"],[/^sternohyoideus/,"esternohioideo","Esterno-hi\xF3ideo"],[/^sternocephalicus/,"esternocefalico","Esternocef\xE1lico"],[/^brachiocephalicus/,"braquiocefalico","Braquiocef\xE1lico"],[/^omotransversarius/,"omotransverso","Omotransverso"],[/^trapezius/,"trapezio","Trap\xE9zio"],[/^rhomboideus/,"romboide","Romboide"],[/^latissimus/,"grandedorsal","Grande dorsal"],[/^epaxial/,"eretores","Eretores da coluna"],[/^serratus/,"serratil","Serr\xE1til ventral"],[/^pectorales/,"peitorais","Peitorais"],[/^obliquus-(in|ex)ternus-ab/,"obliquos","Obl\xEDquos do abdome"],[/^rectus-abdominis/,"reto","Reto do abdome"],[/^diaphragm/,"diafragma","Diafragma"],[/^sacrocaudales/,"caudais","M\xFAsculos da cauda"],[/^supraspinatus/,"supraespinhal","Supraespinhal"],[/^infraspinatus/,"infraespinhal","Infraespinhal"],[/^teres/,"redondo","Redondo maior"],[/^deltoideus/,"deltoide","Deltoide"],[/^(brachialis|biceps-brachii)/,"biceps","B\xEDceps braquial e braquial"],[/^(triceps|anconeus)/,"triceps","Tr\xEDceps braquial"],[/^(pronator|flexor-carpi|flexor-digitorum-superficialis-thoracic)/,"flexoresfrente","Flexores do antebra\xE7o"],[/^(extensor-carpi|extensor-digitorum-(communis|lateralis)|brachioradialis)/,"extensoresfrente","Extensores do antebra\xE7o"],[/^gluteus/,"gluteos","Gl\xFAteos"],[/^tensor/,"tensor","Tensor da f\xE1scia lata"],[/^sartorius/,"sartorio","Sart\xF3rio"],[/^quadriceps/,"quadriceps","Quadr\xEDceps femoral"],[/^biceps-femoris/,"bicepsfemoral","B\xEDceps femoral"],[/^(semi|caudofemoralis)/,"posteriores","Posteriores da coxa"],[/^(adductor|gracilis)/,"adutores","Adutores e gr\xE1cil"],[/^(gastrocnemius|soleus|flexor-digitorum-superficialis-pelvic)/,"panturrilha","Panturrilha"],[/^(tibialis|extensor-digitorum-longus|fibularis)/,"perna","Extensores da perna"]]},gm={ossos:["cranio","cervicais","costelas","escapula","pelve","femur"],musculos:["masseter","trapezio","triceps","grandedorsal","gluteos","quadriceps"],orgaos:["coracao","pulmoes","figado","estomago","rumen","abomaso","baco","rins","delgado","tireoide"]},nv={rins:["Filtram o sangue e controlam a \xE1gua do corpo. A bioqu\xEDmica acompanha a fun\xE7\xE3o renal com dosagens como ureia e creatinina.","bioquimica"],figado:["Processa nutrientes, rem\xE9dios e toxinas. Enzimas como ALT e fosfatase alcalina ajudam a perceber les\xF5es hep\xE1ticas.","bioquimica"],tireoide:["Regula o ritmo do metabolismo. As dosagens hormonais ajudam a investigar cansa\xE7o, ganho de peso e queda de pelo.","hormonios"],femur:["Dentro dos ossos fica a medula, que fabrica as c\xE9lulas do sangue. Leishmaniose e erliquiose podem afetar essa produ\xE7\xE3o, e o hemograma costuma dar o primeiro sinal.","hematologia"],coracao:["Bombeia o sangue para todo o corpo. Altera\xE7\xF5es no pot\xE1ssio, medidas no sangue, podem afetar o ritmo dos batimentos.","bioquimica"],pulmoes:["Levam oxig\xEAnio ao sangue e retiram o g\xE1s carb\xF4nico. O hemograma ajuda a investigar infec\xE7\xF5es respirat\xF3rias.","hematologia"],vasos:["Levam e trazem o sangue de todo o corpo. \xC9 do sangue que sai a amostra da maioria dos exames.","hematologia"],baco:["Filtra o sangue e participa da defesa do corpo. Pode aumentar em doen\xE7as como erliquiose e leishmaniose.","sorologia"],pancreas:["Produz insulina e enzimas digestivas. A glicose no sangue ajuda a acompanhar o seu funcionamento.","bioquimica"],delgado:["Absorve a maior parte dos nutrientes. A perda de prote\xEDnas pelo intestino pode aparecer na bioqu\xEDmica.","bioquimica"],grosso:["Absorve \xE1gua e abriga a fermenta\xE7\xE3o dos alimentos. No cavalo, ocupa grande parte do abdome."],estomago:["Come\xE7a a digest\xE3o das prote\xEDnas e libera o alimento aos poucos para o intestino."],rumen:["A maior das quatro c\xE2maras. Micr\xF3bios fermentam o capim antes de o alimento seguir adiante."],reticulo:["Trabalha junto com o r\xFAmen e ret\xE9m objetos pesados engolidos com o pasto."],omaso:["Tem dobras em forma de folhas que absorvem \xE1gua."],abomaso:["\xC9 o est\xF4mago que produz \xE1cido, parecido com o do c\xE3o e do gato."],bexiga:["Guarda a urina antes da elimina\xE7\xE3o."],cerebro:["Comanda os movimentos, os sentidos e o funcionamento dos \xF3rg\xE3os."],traqueia:["Leva o ar at\xE9 os pulm\xF5es."],esofago:["Leva o alimento da boca ao est\xF4mago."],quadriceps:["Estende o joelho. Uma les\xE3o muscular pode elevar a enzima CK, dosada na bioqu\xEDmica.","bioquimica"],gluteos:["Estendem o quadril e d\xE3o impulso ao andar."],triceps:["Estende o cotovelo e sustenta o peso na pata da frente."],trapezio:["Une o pesco\xE7o e o dorso \xE0 esc\xE1pula."],grandedorsal:["Puxa a pata da frente para tr\xE1s durante o passo."],masseter:["Fecha a boca e d\xE1 for\xE7a \xE0 mordida."],diafragma:["Separa o t\xF3rax do abdome e comanda a respira\xE7\xE3o."],cranio:["Protege o enc\xE9falo e abriga os olhos, as cavidades nasais e os dentes de cima."],cervicais:["S\xE3o sete na maioria dos mam\xEDferos, do pesco\xE7o curto do gato ao longo do cavalo."],costelas:["Protegem cora\xE7\xE3o e pulm\xF5es e abrem espa\xE7o a cada respira\xE7\xE3o."],escapula:["Prende a pata da frente ao tronco por m\xFAsculos, sem articula\xE7\xE3o \xF3ssea direta."],pelve:["Liga as patas de tr\xE1s \xE0 coluna e transmite o impulso do passo."]};var lh=3.6,Gl={},_A=r=>Gl[r]??(Gl[r]=new Promise((t,e)=>{if(window.ZOO_ANAT?.[r])return t(window.ZOO_ANAT[r]);let n=document.createElement("script");n.src=`anatomia/${r}.js`,n.onload=()=>t(window.ZOO_ANAT[r]),n.onerror=()=>{delete Gl[r],n.remove(),e(new Error(r+" n\xE3o carregou"))},document.head.append(n)})),iv=(r,t,e,n)=>{let i=r/127,s=t/127,o=1-Math.abs(i)-Math.abs(s);if(o<0){let l=i;i=(1-Math.abs(s))*(l<0?-1:1),s=(1-Math.abs(l))*(s<0?-1:1)}let a=Math.hypot(i,s,o)||1;e[n]=i/a*127,e[n+1]=s/a*127,e[n+2]=o/a*127};async function xA(r){let t=await _A(r),e=await fetch("data:application/octet-stream;base64,"+t.d),n=new Uint8Array(await new Response(e.body.pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());t.d=null;let{nv:i,ni:s,planos:o}=t,a=new Uint16Array(i*3),l=new Int8Array(i*3),c=n.slice(i*8,i*9),u=n.slice(i*9,i*10),d=v=>v>>>1^-(v&1),f=[0,0,0],h=0,g=0;for(let v=0;v<i;v++){for(let x=0;x<3;x++)f[x]=f[x]+d(n[v+i*x*2]|n[v+i*(x*2+1)]<<8)&65535,a[v*3+x]=f[x];h=h+n[v+i*6]<<24>>24,g=g+n[v+i*7]<<24>>24,iv(h,g,l,v*3)}let _=new Be;if(_.setAttribute("position",new Ie(a,3,!0)),_.setAttribute("normal",new Ie(l,3,!0)),_.setAttribute("ao",new Ie(c,1,!0)),_.setAttribute("peca",new Ie(u,1)),o===13){let v=new Int8Array(i*4),x=0,E=0;for(let w=0;w<i;w++)x=x+n[w+i*10]<<24>>24,E=E+n[w+i*11]<<24>>24,iv(x,E,v,w*4),v[w*4+3]=n[w+i*12]>>1;_.setAttribute("fibra",new Ie(v,4,!0))}let m=new Uint32Array(s),p=i*o,y=0;for(let v=0;v<s;v++){let x=y-d(n[p+v]|n[p+v+s]<<8|n[p+v+s*2]<<16);m[v]=x,x>=y&&(y=x+1)}return _.setIndex(new Ie(m,1)),_.boundingSphere=new ei(new U(.5,.5,.5),.87),delete window.ZOO_ANAT[r],delete Gl[r],{g:_,m:t}}var vA=`float azar(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ruido(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(azar(i),azar(i+vec3(1,0,0)),f.x),mix(azar(i+vec3(0,1,0)),azar(i+vec3(1,1,0)),f.x),f.y),mix(mix(azar(i+vec3(0,0,1)),azar(i+vec3(1,0,1)),f.x),mix(azar(i+vec3(0,1,1)),azar(i+vec3(1,1,1)),f.x),f.y),f.z);}`,yA=`attribute float ao;attribute float peca;uniform vec3 uEsc,uMin;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
attribute vec4 fibra;varying vec4 vF;
#endif
void main(){vAo=ao;vId=int(peca+.5);vP=position*uEsc+uMin;
#ifdef FIBRA
vF=fibra;
#endif`,MA=`uniform sampler2D uTab,uMeio;uniform float uVer,uSel,uCorte,uSome,uPulmao;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
varying vec4 vF;
#endif
${vA}
float grao(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
vec4 ficha(){return texelFetch(uTab,ivec2(vId,0),0);}
void recorte(){float g=grao();if((vP.z/${lh.toFixed(1)}+.5)*.86+.14*g>uVer*1.01)discard;if(vP.x<uCorte)discard;
if(uSel>-.5&&abs(ficha().a*255.-uSel)>.5&&g<uSome)discard;}`,bA={ossos:`float m=ruido(vP*9.)*.6+ruido(vP*34.)*.4;vec3 osso=mix(vec3(.80,.71,.55),vec3(.93,.88,.77),smoothstep(.25,.75,m));diffuseColor.rgb=osso*mix(vec3(.50,.37,.24),vec3(1.),smoothstep(.12,.95,vAo));
float poro=ruido(vP*120.);diffuseColor.rgb*=.95+.05*poro;roughnessFactor=mix(.72,.5,m);`,orgaos:`float px=length(fwidth(vP)),fi=1.-smoothstep(.005,.016,px),m=ruido(vP*7.),v=ruido(vP*26.+3.),n=ruido(vP*64.);vec4 fc=ficha();vec3 c=fc.rgb*fc.rgb;altura=(v*.5+n*.12*fi)*.55;c*=mix(.74,1.18,m)*mix(.88,1.09,v)*mix(1.,mix(.92,1.06,n),fi);
if(uPulmao>-.5&&abs(fc.a*255.-uPulmao)<.5){vec3 g=vP*26.+ruido(vP*40.)*.35,ig=floor(g);float d1=9.,d2=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 o=vec3(x,y,z),q=o+vec3(azar(ig+o),azar(ig+o+7.),azar(ig+o+13.))-fract(g);float d=dot(q,q);if(d<d1){d2=d1;d1=d;}else d2=min(d2,d);}float borda=1.-smoothstep(.0,.14,sqrt(d2)-sqrt(d1));c*=mix(.9,1.08,azar(ig+floor(d1*3.)));c=mix(c,c*vec3(.70,.55,.58),borda*.42*(.35+.65*fi));c=mix(c,vec3(.42,.17,.17),smoothstep(.5,.85,ruido(vP*3.3+5.))*.3);}
float veia=1.-smoothstep(.0,.03,abs(ruido(vP*11.+7.)-.5));c=mix(c,c*vec3(.66,.36,.40),veia*.26);diffuseColor.rgb=c*mix(vec3(.36,.2,.19),vec3(1.),smoothstep(.1,1.,vAo));roughnessFactor=mix(.36,.54,v);`,musculos:`vec3 f=vF.xyz;float comp=length(f),tendao=smoothstep(.2,.9,vF.w);vec3 carne=mix(vec3(.25,.030,.027),vec3(.40,.082,.062),ruido(vP*5.));if(comp>.3){f/=comp;vec3 r=vP-texelFetch(uMeio,ivec2(vId,0),0).xyz,a=normalize(cross(f,abs(f.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.))),b=cross(f,a);vec3 q=vec3(dot(r,a),dot(r,b),dot(r,f)*.06);float px=length(fwidth(vP));
float grosso=ruido(q*30.+vec3(vId)),fino=ruido(q*92.+vec3(vId)*3.),kg=1.-smoothstep(.012,.035,px),kf=1.-smoothstep(.0035,.010,px);float h=mix(.5,grosso,kg)*.6+mix(.5,fino,kf)*.4;altura=h*(1.-.7*tendao)*.55;carne*=mix(.66,1.28,h);carne=mix(carne,vec3(.60,.33,.27),smoothstep(.60,.85,mix(.5,fino,kf))*.30);}
vec3 perola=mix(vec3(.74,.66,.54),vec3(.86,.80,.70),ruido(vP*18.));float fascia=smoothstep(.55,.8,ruido(vP*3.1+9.))*.16;diffuseColor.rgb=mix(carne,perola,max(tendao*.88,fascia))*mix(vec3(.30,.14,.12),vec3(1.),smoothstep(.1,.95,vAo));roughnessFactor=mix(.5,.4,tendao);`};function SA(r,t){let e={ossos:[Ja,{roughness:.62}],orgaos:[Bi,{roughness:.46,clearcoat:.45,clearcoatRoughness:.3}],musculos:[Bi,{roughness:.5,clearcoat:.22,clearcoatRoughness:.42}]}[r],n=(o,a)=>{Object.assign(o.uniforms,t),o.vertexShader=o.vertexShader.replace("void main() {",yA),o.fragmentShader=o.fragmentShader.replace("void main() {",`${MA}
void main() {
recorte();
${a?"":"float altura=0.;"}`)},i=new e[0]({side:Bn,...e[1]}),s=new Ha({depthPacking:Pd,side:Bn});return r==="musculos"&&(i.defines={...i.defines,FIBRA:""}),i.onBeforeCompile=o=>{n(o),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{${bA[r]}}`).replace("#include <normal_fragment_maps>",r!=="ossos"?`#include <normal_fragment_maps>
{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(dFdx(altura)*r1+dFdy(altura)*r2)*.012;normal=normalize(abs(det)*normal-gr);}`:"#include <normal_fragment_maps>").replace("#include <opaque_fragment>",`if(uSel>-.5&&abs(ficha().a*255.-uSel)<.5){float b=1.-abs(dot(normalize(normal),normalize(vViewPosition)));outgoingLight+=vec3(1.,.58,.05)*pow(b,3.)*.5;}
#include <opaque_fragment>`)},s.onBeforeCompile=o=>n(o,!0),i.customProgramCacheKey=()=>"anat-"+r,s.customProgramCacheKey=()=>"anat-s",{m:i,d:s}}var rv=(r,t,e,n)=>new fn({transparent:!0,depthWrite:!1,uniforms:{...t,cor:{value:new Bt(r)},forca:{value:0}},vertexShader:"attribute float peca;uniform vec3 uEsc,uMin;varying vec3 vN,vV,vP;flat varying int vId;void main(){vId=int(peca+.5);vP=position*uEsc+uMin;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 cor;uniform float forca,uVer,uSel;uniform sampler2D uTab;varying vec3 vN,vV,vP;flat varying int vId;void main(){if(uSel>-.5&&abs(texelFetch(uTab,ivec2(vId,0),0).a*255.-uSel)<.5)discard;float b=1.-abs(dot(normalize(vN),normalize(vV)));float a=(${e.toFixed(3)}+${n.toFixed(2)}*pow(b,2.6))*forca*smoothstep(0.,.12,uVer*1.12-(vP.z/${lh.toFixed(1)}+.5));gl_FragColor=vec4(mix(cor,cor*.62,pow(b,3.)),a);
#include <colorspace_fragment>
}`});function wA(r,t){let e=[],n=new Uint8Array(1024),i=new Float32Array(256*4),s=new Bt;t.forEach(([l,c,u,...d],f)=>{let[,h,g,_]=Ma[r]?.find(([p])=>p.test(l))??[0,l,l],m=e.findIndex(p=>p.id===h);m<0&&(m=e.length,e.push({id:h,nome:g,partes:[],caixa:new di})),e[m].partes.push(f),e[m].caixa.union(new di(new U(...d.slice(0,3)),new U(...d.slice(3)))),s.set(_??16777215),i.set(d.slice(0,3).map((p,y)=>(p+d[y+3])/2),f*4),n.set([s.getHex()>>16,s.getHex()>>8&255,s.getHex()&255,m],f*4)});let o=new es(n,256,1);o.needsUpdate=!0;let a=new es(i,256,1,hi,Si);return a.needsUpdate=!0,{grupos:e,t:o,t2:a,meios:i}}function sv({aoArea:r}){let t=Ct("#anatomia"),e=Ct(".palco",t),n=Ct("#anat-rotulo"),i=Ct("#anat-aviso"),s={esp:"gato",on:new Set(["ossos","musculos","orgaos"]),sel:null},o={},a=new kn,l=new on(24,1,.1,60),c=new me;a.add(c);let u,d=!1,f=!0,h=!1,g={x:0,v:0},_=Li(5,1),m=Li(7,1),p=new U,y=new U,v={solto:!0,y:0,z:1,vy:null};m.x=1;function x(){d=!0,a.environment=Xt.env,a.environmentIntensity=.62,u=new Vi(16773855,2.9),u.position.set(-3.4,6.4,5.2),a.add(u,u.target),to(a,[0,0,0],2.1),Xt.leve||(u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.radius=4,u.shadow.bias=-6e-4,u.shadow.normalBias=.012,Object.assign(u.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:16}),u.shadow.autoUpdate=!1);let K=new se(new Ye(30,30),new tr({color:4864546,opacity:.26}));K.rotation.x=-Math.PI/2,K.receiveShadow=!0,K.renderOrder=-1,a.add(K),a.userData.chao=K,M(s.esp)}async function E(K,ut){let B=o[K]??(o[K]={grupo:new me,c:{},pedindo:{}});return B.c[ut]||B.pedindo[ut]?B.pedindo[ut]:B.pedindo[ut]=(async()=>{let{g:k,m:P}=await xA(`${K}-${ut}${Xt.leve&&ut!=="pele"?"-leve":""}`),mt=B.esc??(B.esc=lh/P.lado),rt=B.centro??(B.centro=[0,P.min[1],P.min[2]+P.lado/2]),F=ut==="pele",{grupos:ft,t:Ut,t2:xt,meios:R}=wA(ut,P.pecas);for(let $=0;$<R.length;$++)$%4<3&&(R[$]=(R[$]-rt[$%4])*mt);let T={uTab:{value:Ut},uMeio:{value:xt},uEsc:{value:new U().setScalar(P.lado*mt)},uMin:{value:new U(...P.min.map(($,et)=>($-rt[et])*mt))},uVer:{value:0},uSel:{value:-1},uCorte:{value:-9},uSome:{value:0},uPulmao:{value:ut==="orgaos"?ft.findIndex($=>$.id==="pulmoes"):-1}},q=$=>($.position.copy(T.uMin.value),$.scale.copy(T.uEsc.value),$.frustumCulled=!1,B.grupo.add($),$),Y={u:T,grupos:ft,m:P,geo:k,ver:!1};if(F){Y.malha=q(new se(k,rv(11112312,T,.045,.6))),Y.malha.material.uniforms.forca.value=1,Y.malha.renderOrder=6,Y.malha.material.depthFunc=Qr;let $=q(new se(k,new pi({colorWrite:!1,transparent:!0})));$.renderOrder=5,Y.prof=$}else{let{m:$,d:et}=SA(ut,T);Y.malha=q(new se(k,$)),Y.malha.customDepthMaterial=et,Y.malha.castShadow=Y.malha.receiveShadow=!Xt.leve,Y.fantasma=q(new se(k,rv(ut==="ossos"?12165758:12618364,T,.03,.34))),Y.fantasma.visible=!1,Y.fantasma.renderOrder=4,Y.sondas=P.pecas.map(([,wt,vt],At)=>{let qt=new Be;qt.setAttribute("position",k.attributes.position),qt.setIndex(k.index),qt.setDrawRange(wt,vt);let ht=P.pecas[At].slice(3),yt=new U(...ht.slice(0,3)),Wt=new U(...ht.slice(3)),zt=ne=>ne.sub(new U(...P.min)).divideScalar(P.lado);qt.boundingBox=new di(zt(yt),zt(Wt)),qt.boundingSphere=qt.boundingBox.getBoundingSphere(new ei);let Lt=new se(qt,new pi({side:Bn}));return Lt.userData.grupo=ft.findIndex(ne=>ne.partes.includes(At)),Lt})}Y.malha.visible=!1;for(let $ of ft)$.meio=$.caixa.getCenter(new U).sub(new U(...rt)).multiplyScalar(mt);B.grupo.parent||c.add(B.grupo),B.grupo.visible=!1,Y.malha.visible=!0,await qi(a,l),Y.malha.visible=!1,B.c[ut]=Y,S()})()}let w=()=>s.on.has("musculos")&&s.on.size>1;function S(){let K=o[s.esp],ut=Le.matches?0:1;for(let B in o)o[B].grupo.visible=B===s.esp;if(K){for(let[B,k]of Object.entries(K.c)){let P=s.on.size===1&&s.on.has("musculos"),mt=B==="pele"||s.on.has(B)||B==="ossos"&&P;mt!==k.ver&&(k.ver=mt,mt&&(k.malha.visible=!0),Ze.to(k.u.uVer,{value:mt?1:0,duration:(mt?.95:.55)*ut,ease:"power2.inOut",overwrite:!0,onUpdate:b,onComplete:()=>{k.malha.visible=k.ver,k.fantasma&&(k.fantasma.visible=k.ver&&k.u.uSel.value>-.5),C()}})),B==="musculos"&&Ze.to(k.u.uCorte,{value:w()?0:-1.2,duration:.9*ut,ease:"power2.inOut",overwrite:!0,onUpdate:b});let rt=s.sel?k.grupos.findIndex(F=>F.id===s.sel):-1;if(k.fantasma){let F=k.u.uSel.value>-.5;k.alvoSel=rt,s.sel&&(k.u.uSel.value=rt<0?254:rt,k.fantasma.visible=k.ver),Ze.to(k.u.uSome,{value:s.sel?1.01:0,duration:.35*ut,ease:"power2.out",overwrite:!0,onUpdate:C,onComplete:()=>{s.sel||(k.u.uSel.value=-1,k.fantasma.visible=!1),C()}}),Ze.to(k.fantasma.material.uniforms.forca,{value:s.sel?1:0,duration:.35*ut,overwrite:!0}),!F&&!s.sel&&(k.u.uSel.value=-1)}}C()}}let C=()=>{f=!0},b=C;function M(K){let ut=ya[K],B=s.on.size===ya[s.esp].camadas.length;s.esp=K,s.sel=null;for(let k of[...s.on])ut.camadas.includes(k)||s.on.delete(k);(!s.on.size||B)&&ut.camadas.forEach(k=>s.on.add(k)),g.v=0,v.z=1,v.y=0,pt(),S();for(let k in o)k!==K&&o[k].usado<performance.now()-6e4&&N(k);L()}async function L(){let K=s.esp,ut=["ossos","pele","orgaos","musculos"].filter(B=>B==="pele"||B==="ossos"||s.on.has(B));if((o[K]??(o[K]={grupo:new me,c:{},pedindo:{}})).usado=performance.now(),ut.every(B=>o[K].c[B]))return pt();i.hidden=!1,i.textContent="Carregando o modelo\u2026";try{for(let B of ut){if(s.esp!==K)return;await E(K,B)}}catch(B){console.warn(B.message),o[K]&&(o[K].pedindo={}),s.esp===K&&(i.textContent="O modelo n\xE3o carregou. Escolha o animal de novo para tentar outra vez.");return}s.esp===K&&(i.hidden=!0,pt())}function N(K){let ut=o[K];c.remove(ut.grupo),Object.values(ut.c).forEach(B=>{B.geo.dispose(),B.malha.material.dispose(),B.malha.customDepthMaterial?.dispose(),B.fantasma?.material.dispose(),B.prof?.material.dispose(),B.u.uTab.value.dispose(),B.u.uMeio.value.dispose()}),delete o[K]}function z(K){let ut=ya[s.esp];K==="tudo"?ut.camadas.forEach(B=>s.on.add(B)):s.on.size===ut.camadas.length&&ut.camadas.length>1?s.on=new Set([K]):s.on.has(K)?s.on.size>1&&s.on.delete(K):s.on.add(K),s.sel&&![...s.on].some(B=>Ma[B].some(([,k])=>k===s.sel))&&(s.sel=null),pt(),S(),L()}function H(K){s.sel=s.sel===K?null:K,pt(),S()}let Z=K=>{for(let ut of Object.values(o[s.esp]?.c??{})){let B=ut.grupos?.find(k=>k.id===K);if(B&&ut.ver)return B}return null},X=K=>{let ut=ya[s.esp].nomes?.[K];if(ut)return ut;for(let B in Ma){let k=Ma[B].find(P=>P[1]===K);if(k)return k[2]}return""},tt=Ct("#anat-camadas [value=ossos] span").textContent,J=Ct("#anat-camadas [value=tudo] b").textContent,at=Ct(".sobre",t),D=innerWidth;addEventListener("resize",()=>{innerWidth!==D&&(D=innerWidth,at.style.minHeight="")});function pt(){s.sel?at.style.minHeight||(at.style.minHeight=at.offsetHeight+"px"):at.style.minHeight="";let K=ya[s.esp],ut=s.on.size===K.camadas.length,B=s.sel;t.dataset.especie=s.esp,Oe("#anat-especies button").forEach(Y=>Y.setAttribute("aria-pressed",Y.value===s.esp)),Oe("#anat-camadas button").forEach(Y=>{Y.hidden=Y.value!=="tudo"&&!K.camadas.includes(Y.value),Y.setAttribute("aria-pressed",Y.value==="tudo"?ut:!ut&&s.on.has(Y.value))});let k=["orgaos","musculos","ossos"].filter(Y=>s.on.has(Y)),P=o[s.esp]?.c,mt=[];for(let Y of k)for(let $ of gm[Y].slice(0,9))(P?.[Y]?P[Y].grupos.some(et=>et.id===$):!/rumen|abomaso/.test($)||s.esp==="boi")&&mt.push($);let rt=k.length>1?Math.ceil(9/k.length):9,F=k.flatMap(Y=>mt.filter($=>gm[Y].includes($)).slice(0,rt));B&&!F.includes(B)&&F.push(B);let ft=F.join()+s.esp,Ut=Ct("#anat-partes");if(Ut.dataset.chave!==ft){let Y=Ut.contains(document.activeElement)&&document.activeElement.value;Ut.dataset.chave=ft,Ut.innerHTML=F.map($=>`<button type="button" value="${$}">${X($)}</button>`).join(""),Y&&(Oe("button",Ut).find($=>$.value===Y)??Ct("button",Ut))?.focus({preventScroll:!0})}Oe("button",Ut).forEach(Y=>Y.setAttribute("aria-pressed",Y.value===B));let[xt,R]=B?K.sobre?.[B]??nv[B]??["Faz parte do "+(Ma.musculos.some(Y=>Y[1]===B)?"sistema muscular":"esqueleto")+"."]:[K.fato];Ct("#anat-camadas [value=ossos] span").textContent=K.ossos??tt,Ct("#anat-camadas [value=tudo] b").textContent=K.nota?"Todas as camadas":J,Ct("#anat-conjunto").textContent=K.camadas.length>2?"Esqueleto, m\xFAsculos e \xF3rg\xE3os juntos":"Esqueleto e \xF3rg\xE3os juntos",Ct("#anat-nome").textContent=B?X(B):K.nome,Ct("#anat-texto").textContent=xt;let T=Ct("#anat-area");T.hidden=!R,R&&(T.value=R,T.textContent="Ver os exames desta \xE1rea");let q=Ct("#anat-nota");q.textContent=B?"":K.nota??"",q.hidden=!q.textContent,C()}let Ft=new qo,te=new ot;function nt(K){let ut=o[s.esp];if(!ut)return null;let B=e.getBoundingClientRect();l.clearViewOffset(),l.updateMatrixWorld(),Ft.setFromCamera(te.set((K.clientX-B.left)/B.width*2-1,1-(K.clientY-B.top)/B.height*2),l);let k=null;for(let P of Object.values(ut.c))if(!(!P.sondas||!P.ver))for(let mt of P.sondas){mt.matrixWorld.copy(P.malha.matrixWorld);for(let rt of Ft.intersectObject(mt,!1))(!k||rt.distance<k.d)&&(P.u.uCorte.value<-1||ut.grupo.worldToLocal(rt.point.clone()).x>P.u.uCorte.value)&&(k={d:rt.distance,id:P.grupos[mt.userData.grupo].id})}return k?.id??null}Pl(e,{arrastar:(K,ut)=>{v.solto=!1,g.x+=K,g.v=0,v.y=ge(v.y+ut*.7,-.28,.85),h=!0},soltar:K=>{v.solto=!0,g.v=Le.matches?0:K},clicar:K=>{let ut=nt(K);ut&&ut!==s.sel?H(ut):s.sel&&H(s.sel)}});let st=K=>{v.z=ge(v.z*K,1,3.4),h=!0},Et=0;e.addEventListener("touchstart",K=>{K.touches.length===2&&(Et=Math.hypot(K.touches[0].clientX-K.touches[1].clientX,K.touches[0].clientY-K.touches[1].clientY))},{passive:!0}),e.addEventListener("touchmove",K=>{if(K.touches.length===2&&Et){K.preventDefault();let ut=Math.hypot(K.touches[0].clientX-K.touches[1].clientX,K.touches[0].clientY-K.touches[1].clientY);st(ut/Et),Et=ut}},{passive:!1}),e.addEventListener("wheel",K=>{K.ctrlKey&&(K.preventDefault(),st(Math.exp(-K.deltaY*.01)))},{passive:!1});let lt=(K,ut)=>Ct(K).addEventListener("click",B=>{let k=B.target.closest("button");k&&ut(k.value)});lt("#anat-especies",M),lt("#anat-camadas",z),lt("#anat-partes",H),lt("#anat-area",r),lt("#anat-controles",K=>{K==="+"||K==="-"?st(K==="+"?1.4:1/1.4):K==="0"?(v.z=1,v.y=0,v.volta=!0):(v.solto=!0,g.v=+K*(Le.matches?0:2.6),Le.matches&&(g.x+=+K*.8))}),pt();let Tt=new U,Nt=new Pe;return{estado:s,get pronto(){return d&&i.hidden},selecionar:H,camada:z,escolher:M,desenhar(K,ut,B){let k=t.getBoundingClientRect();if(!d){k.top<B*1.6&&k.bottom>0&&x();return}if(k.top>B*4||k.bottom<-B*3){for(let $ in o)o[$].c.ossos&&!Object.keys(o[$].pedindo).some(et=>!o[$].c[et])&&(N($),d="guardado");return}if(d==="guardado"&&(d=!0,L()),!Cl(k,ut,B))return;let P=e.getBoundingClientRect(),mt=P.width/P.height,rt=Le.matches?0:1,F=o[s.esp];if(v.solto){if(g.x+=g.v*K,g.v*=Math.exp(-2.4*K),v.volta){let $=Math.round(g.x/(Math.PI*2))*Math.PI*2;g.x=rt?ai(g.x,$,6,K):$,g.v=0,Math.abs(g.x-$)<.002&&(v.volta=!1)}}else v.volta=!1;_.passo(v.y,K),m.passo(v.z,K);let ft=h||!rt?0:ge((P.top+P.height/2-B/2)/B,-1,1)*.5;c.rotation.y=Math.PI/2+.42+g.x+(v.prog=ai(v.prog??0,ft,5,K)),c.updateMatrixWorld(!0);let Ut=F?.c.ossos?F.alt??(F.alt=F.c.ossos.m.pecas.reduce(($,et)=>Math.max($,et[7]),0)*F.esc-F.centro[1]*F.esc):2,xt=s.sel&&Z(s.sel);y.set(0,Ut*.49,0),xt&&(Tt.copy(xt.meio),c.localToWorld(Tt),y.lerp(Tt,ge((m.x-1)*.8,0,1))),p.lerp(y,rt?1-Math.exp(-7*K):1);let R=Math.tan(l.fov*Math.PI/360),T=Math.max(Ut*1.16/2/R,lh*1.06/2/(R*mt))/m.x+.4,q=Te.x*.05*rt*(v.solto?1:0),Y=.1+_.x+Te.y*.025*rt;if(l.position.set(p.x+Math.sin(q)*Math.cos(Y)*T,Math.max(.06,p.y+Math.sin(Y)*T),p.z+Math.cos(q)*Math.cos(Y)*T),l.lookAt(p),l.aspect=mt,l.near=.1,l.setViewOffset(P.width,P.height,k.left-P.left,k.top-P.top,k.width,k.height),u.castShadow&&(f||!Nt.equals(c.matrixWorld))&&(u.shadow.needsUpdate=!0,Nt.copy(c.matrixWorld),f=!1),Xt.R.clearDepth(),Xt.R.render(a,l),xt){Tt.copy(xt.meio),c.localToWorld(Tt).project(l);let $=(Tt.x+1)/2*k.width+k.left-P.left,et=(1-Tt.y)/2*k.height+k.top-P.top;n.textContent!==X(xt.id)&&(n.textContent=X(xt.id)),n.style.transform=`translate(${Math.round(ge($,10,P.width-150))}px,${Math.round(ge(et,40,P.height-70))}px)`}n.classList.toggle("visivel",!!xt)}}}Ze.registerPlugin(he);var oo=document.documentElement,ch=Ct("#jornada"),TA=Oe("#pontos button"),Wl=null,jn=null,_m=r=>{Wl?Wl.scrollTo(r,{duration:1.6}):scrollTo({top:r,behavior:"auto"})};function lv(r){eo()?_m(ch.offsetTop+lm[r]/Ku*(ch.offsetHeight-innerHeight)):Oe(".cap")[r].scrollIntoView()}function EA(){Oe("[data-cap]").forEach(r=>r.addEventListener("click",t=>{t.preventDefault(),lv(+r.dataset.cap)})),Oe('a[href^="#"]:not([data-cap])').forEach(r=>r.addEventListener("click",t=>{let e=Ct(r.getAttribute("href"));!e||!eo()||(t.preventDefault(),_m(e.getBoundingClientRect().top+scrollY-(e.id==="topo"?0:60)),e.tabIndex=-1,e.focus({preventScroll:!0}))}))}function ov(){jn?.scrollTrigger?.kill(),jn?.kill();let r=Oe(".cap"),t=o=>[...o.querySelectorAll(".sobe")];Ze.set(r,{clearProps:"all"}),r.forEach(o=>Ze.set(t(o),{clearProps:"opacity,transform,clipPath"})),jn=Ze.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:ch,start:"top top",end:"bottom bottom",scrub:Le.matches?!0:.35}}),yx(jn,cr()&&innerHeight>520),jn.to({},{duration:.001},Ku-.001),r.forEach((o,a)=>{let[l,c]=am[a],u=t(o),d=u.filter(h=>h.matches("h1, h2")),f=u.filter(h=>!h.matches("h1, h2"));l!==null&&(o.id!=="bichos"&&jn.fromTo(o,{autoAlpha:0},{autoAlpha:1,duration:.05},l),d.length&&jn.fromTo(d,{clipPath:"inset(0% -5% 100% -5%)",y:70},{clipPath:"inset(-12% -5% -25% -5%)",y:0,duration:.34,ease:"power3.out"},l),f.length&&jn.fromTo(f,{opacity:0,y:26},{opacity:1,y:0,duration:.24,stagger:.04,ease:"power3.out"},l+.12)),c!==null&&jn.to(u,{y:(h,g)=>g.id==="nomes-fila"?0:-46,opacity:0,duration:.24,stagger:.02,ease:"power2.in",overwrite:!1},c).to(o,{autoAlpha:0,duration:.05},c+.3)});let e=Ct(".retratos"),n=Oe(".retratos a");Ze.set([e,n],{clearProps:"opacity,transform"}),jn.set("#bichos",{autoAlpha:1},8.15).fromTo(e,{opacity:0},{opacity:1,duration:.5},8.15);let i=Le.matches?0:1;n.forEach((o,a)=>{let l=8.27+[.24,.3,0,.12][a];jn.fromTo(o,{opacity:0,x:[-50,-30,0,60][a]*i*(cr()&&a<2?-1:1),y:[30,40,56,34][a]*i,scale:1+.06*i},{opacity:1,x:0,y:[0,4,14,20][a]*i,scale:1,duration:.5,ease:"power2.out"},l).to(o,{y:0,duration:Ku-l-.5},l+.5)});let s=Ct("#continua");Ze.set(s,{clearProps:"transform"}),jn.fromTo(s,{yPercent:105},{yPercent:0,duration:.4,ease:"power3.out"},8.4),he.refresh()}var av=-1,AA=Ct("#anatomia h2");function CA(){dt.pos=jn?jn.time():0;let r=lm.length-1;for(;r>0&&dt.pos<(am[r][0]??0)-.15;)r--;r!==av&&(av=r,TA.forEach((n,i)=>i===r?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current")));let t=ch.getBoundingClientRect().bottom,e=t<innerHeight-30;oo.classList.toggle("fora",e),oo.classList.toggle("titulo-dentro",e&&AA.getBoundingClientRect().top<innerHeight-40),oo.classList.toggle("retratando",dt.bicho>.3),oo.classList.toggle("noite",dt.iris>.62&&!e)}Xt.leve=cr()||(navigator.hardwareConcurrency??8)<=4||(navigator.deviceMemory??8)<=4;function RA(r){let t=0,e={corte:1.5},n=[()=>{e.corte=1.25},()=>r.menos(),()=>{e.corte=1},()=>{e.corte=.8}];return e.medir=i=>{t=i>.024?t+1:Math.max(0,t-.5),t>45&&n.length&&(t=0,n.shift()(),oo.dataset.economia=4-n.length)},e}function PA(){let r=Xt.R=new Oc({canvas:Ct("#cena"),antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"});r.toneMapping=bd,r.toneMappingExposure=1.02,r.shadowMap.enabled=!0,r.shadowMap.type=xd,r.autoClear=!1;let t=new ko(r);return Xt.env=t.fromScene(ix(),.008).texture,t.dispose(),r.domElement.addEventListener("webglcontextrestored",()=>{try{if(Date.now()-(+sessionStorage.recarga||0)<6e4)return;sessionStorage.recarga=Date.now()}catch{return}location.reload()}),r}async function IA(){if(!eo())return;try{await Promise.race([Promise.all(['700 60px "Instrument Sans Variable"','450 60px "Newsreader Variable"'].map(p=>document.fonts.load(p))),new Promise(p=>setTimeout(p,1500))])}catch{}let r=PA(),t=Kx({estado:Kn,aoArea:p=>lr(p)}),e=jx(),n=ev(),i=sv({aoArea:p=>om(p)}),s=RA(t),o=r.domElement;r.setScissorTest(!0),zr.trocar=t.trocar;let a=()=>cr()?innerHeight>520?"em p\xE9":"deitado":"computador";ov();let l=a();addEventListener("resize",()=>{a()!==l&&(l=a(),ov())}),Le.matches||(Wl=new ex({lerp:.1}),Wl.on("scroll",he.update));let c=0,u=0,d=0,f=performance.now(),h=0,g=0,_=-1,m=!1;t.preparar().then(()=>{m=!0,f=performance.now()}),r.setAnimationLoop(p=>{let y=Math.min(.05,Math.max(0,(p-f)/1e3));if(f=p,Wl?.raf(p),CA(),!m)return;++h>90&&s.medir(y);let v=o.clientWidth,x=o.clientHeight,E=Math.min(devicePixelRatio||1,s.corte);(v!==c||x!==u||E!==d)&&(c=v,u=x,d=E,r.setPixelRatio(E),r.setSize(v,x,!1)),g=ai(g,p-Te.quando<900?1:0,p-Te.quando<900?6:1.3,y),Te.x=ai(Te.x,(Te.tx??0)*g,3.4,y),Te.y=ai(Te.y,(Te.ty??0)*g,3.4,y),r.setViewport(0,0,c,u),r.setScissor(0,0,c,u),r.clear(),t.desenhar(y,c,u),e(y),i.desenhar(y,c,u);for(let w of n)w.desenhar(y,c,u);h===1&&(oo.classList.add("pronto"),t.entrar()),h===40&&ax().then(()=>{_=99}).catch(w=>console.warn(w.message)),_>0&&h%3===0&&(_=t.construir())})}zr.irPara=lv;zr.irSecao=r=>{eo()?_m(r.getBoundingClientRect().top+scrollY-76):r.scrollIntoView()};_x();EA();mm();setInterval(mm,5e3);IA().catch(r=>{console.warn("3D indispon\xEDvel neste navegador:",r.message),oo.classList.remove("com3d"),zr.trocar=null,jn?.scrollTrigger?.kill(),Xt.R?.setAnimationLoop(null)});})();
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
