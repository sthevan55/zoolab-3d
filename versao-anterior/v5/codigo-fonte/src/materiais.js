// Estúdio de luz e materiais físicos: vidro, plástico, papel, líquido, pelo, células e raio X
import * as T from 'three';
import { G } from './base.js';

export const RUIDO = `
float hz(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float rz(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hz(i),hz(i+vec3(1,0,0)),f.x),mix(hz(i+vec3(0,1,0)),hz(i+vec3(1,1,0)),f.x),f.y),mix(mix(hz(i+vec3(0,0,1)),hz(i+vec3(1,0,1)),f.x),mix(hz(i+vec3(0,1,1)),hz(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbz(vec3 p){ return .5*rz(p)+.27*rz(p*2.1+7.)+.15*rz(p*4.3+3.)+.08*rz(p*8.7); }
`;
/** Luz de estúdio: caixa principal à esquerda, filete à direita, contraluz e painéis pretos que desenham a borda do vidro */
export function estudio() {
  const c = new T.Scene(), painel = (l, a, x, y, z, f, cor = [1, 1, 1]) => { const m = new T.Mesh(new T.PlaneGeometry(l, a), new T.MeshBasicMaterial({ color: new T.Color(...cor).multiplyScalar(f), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); c.add(m); };
  c.add(new T.Mesh(new T.SphereGeometry(20, 32, 24), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec3 p; void main(){ float a=p.y; vec3 q=mix(vec3(.62,.58,.53),vec3(.5,.5,.51),smoothstep(-.15,.15,a)); q=mix(q,vec3(.72,.72,.74),smoothstep(.2,1.,a)); gl_FragColor=vec4(q,1.); }' })));
  painel(3.4, 8, -7, 2.4, 4.2, 6.2, [1, 0.975, 0.94]); painel(0.9, 9, 7.4, 1.2, 2.4, 8.5, [0.95, 0.98, 1]); painel(1.3, 9, 5.2, 1.5, -6.2, 7); painel(1.3, 9, -6, 1.5, -5.8, 5); painel(7, 4, 0, 9, 1.5, 4.2);
  painel(1.7, 9, -4.1, 1, 6.6, 0.03); painel(2.2, 9, 6.3, 0.5, 5, 0.05); painel(5, 5, 1.6, 0.5, 9.5, 0.3);
  return c;
}

/* ---------- texturas de superfície ---------- */
const tx = {};
function relevo(nome, n, altura, forca) {
  if (tx[nome]) return tx[nome]; const a = new Float32Array(n * n); altura(a, n); const d = new Uint8Array(n * n * 4), p = (x, y) => a[((y + n) % n) * n + ((x + n) % n)];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = (p(x - 1, y) - p(x + 1, y)) * forca, v = (p(x, y - 1) - p(x, y + 1)) * forca, l = Math.hypot(u, v, 1), i = (y * n + x) * 4; d[i] = (u / l) * 127 + 128; d[i + 1] = (v / l) * 127 + 128; d[i + 2] = (1 / l) * 127 + 128; d[i + 3] = 255; }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return (tx[nome] = t);
}
const semente = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const borrar = (a, n, r) => { const b = new Float32Array(a.length); for (const [dx, dy] of [[1, 0], [0, 1]]) { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let s = 0; for (let k = -r; k <= r; k++) s += a[((y + k * dy + n) % n) * n + ((x + k * dx + n) % n)]; b[y * n + x] = s / (2 * r + 1); } a.set(b); } };
export const relevoPlastico = () => relevo('plastico', 256, (a, n) => { const r = semente(7); for (let i = 0; i < a.length; i++) a[i] = r(); borrar(a, n, 2); borrar(a, n, 2); }, 1.6);
export const relevoPapel = () => relevo('papel', 256, (a, n) => { const r = semente(19), b = new Float32Array(a.length); for (let i = 0; i < a.length; i++) { a[i] = r(); b[i] = r(); } borrar(a, n, 1); borrar(b, n, 5); for (let i = 0; i < a.length; i++) a[i] = a[i] * 0.5 + b[i] * 3; }, 0.9);
export const relevoTecido = () => relevo('tecido', 128, (a, n) => { const r = semente(5); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) a[y * n + x] = Math.sin((x + y) * Math.PI / 4) * 0.25 + Math.sin((x - y) * Math.PI / 4) * 0.25 + r() * 0.2; }, 1.2);
const repetir = (t, x, y = x) => { const c = t.clone(); c.repeat.set(x, y); c.needsUpdate = true; return c; };

/* ---------- materiais ---------- */
export const mat = (color, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: 0.5, ...o });
export const plastico = (cor, o = {}) => mat(cor, { roughness: 0.4, clearcoat: 0.12, clearcoatRoughness: 0.3, normalMap: relevoPlastico(), normalScale: new T.Vector2(0.1, 0.1), ...o });
export const papel = (o = {}) => new T.MeshPhysicalMaterial({ roughness: 0.62, normalMap: repetir(relevoPapel(), 3, 6), normalScale: new T.Vector2(0.16, 0.16), clearcoat: 0.12, clearcoatRoughness: 0.45, ...o });
export const injetar = (m, chave, f) => { m.onBeforeCompile = f; m.customProgramCacheKey = () => chave; return m; };
/** Vidro barato: só reflexo e borda. Serve para a parede interna e para aparelhos simples. */
export const vidroFino = (o = {}, base = 0.02, borda = 0.42) => injetar(mat(0xf4fbfa, { transparent: true, roughness: 0.03, depthWrite: false, envMapIntensity: 1.15, ...o }), 'fino' + base + borda, (s) => {
  s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float fr=1.-abs(dot(normalize(vViewPosition),normal)); vec3 esp=totalSpecular; float br=max(esp.r,max(esp.g,esp.b)); float bd=smoothstep(.55,1.,fr); vec3 vd=mix(vec3(.93,.97,.96),vec3(.36,.43,.43),bd); diffuseColor.a=clamp(${base.toFixed(3)}+bd*${borda.toFixed(3)}+br*1.1,0.,1.); outgoingLight=mix(vd,esp/max(br,.001)*min(br,1.6),clamp(br*1.5,0.,1.));\n#include <opaque_fragment>`);
});
/** Vidro com refração de verdade (transmissão, espessura e índice de refração) */
export const vidro = () => (G.leve ? vidroFino({}, 0.03, 0.5) : injetar(mat(0xffffff, { transmission: 1, thickness: 0.1, ior: 1.47, roughness: 0.015, specularIntensity: 1, envMapIntensity: 1.1, attenuationColor: new T.Color(0xdcefe9), attenuationDistance: 1.6 }), 'vidro', (s) => { // a parede fica mais densa e esverdeada na borda, como em vidro de verdade
  s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float fr=1.-abs(dot(normalize(vViewPosition),normal)); outgoingLight=mix(outgoingLight,vec3(.2,.27,.26)+totalSpecular,smoothstep(.6,1.,fr)*.62);\n#include <opaque_fragment>');
}));

/** Líquido em camadas: uma malha só, com superfície que inclina, menisco, bolhas e transição irregular entre as camadas */
export function liquido() {
  const u = { alt: { value: new T.Vector3(1, 1, 1) }, incl: { value: new T.Vector2() }, ca: { value: new T.Color() }, cb: { value: new T.Color() }, cc: { value: new T.Color() }, raio: { value: 0.4 }, luzT: { value: 1 }, espuma: { value: 1 } };
  const m = mat(0xffffff, { roughness: 0.1, specularIntensity: 0.7, envMapIntensity: 0.55 });
  injetar(m, 'liquido', (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float parte; uniform vec3 alt; uniform vec2 incl; uniform float raio; varying vec3 vq; varying float topo;')
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=normal; if(parte>1.5) objectNormal=normalize(vec3(-incl.x,1.,-incl.y)+vec3(position.x,0.,position.z)/raio*-.9*smoothstep(raio*.8,raio,length(position.xz)));')
      .replace('#include <begin_vertex>', 'vec3 transformed=position; float nv=alt.z+dot(position.xz,incl); if(parte>1.5){ float b=length(position.xz)/raio; transformed.y=nv+.032*pow(b,9.); } else if(parte>.5) transformed.y=mix(raio,nv+.032,position.y); vq=transformed; topo=nv; ');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 alt,ca,cb,cc; uniform float raio,luzT,espuma; varying vec3 vq; varying float topo;' + RUIDO + `
      float bolhas(vec3 p,float e){ vec3 i=floor(p*e),f=fract(p*e); float d=1.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=vec3(x,y,z),o=vec3(hz(i+g),hz(i+g+17.),hz(i+g+41.))*.8+.1; d=min(d,length(g+o-f)/(.35+.5*hz(i+g+5.))); } return d; }`)
      .replace('#include <color_fragment>', `
      float n1=(fbz(vq*vec3(7.,3.,7.))-.5)*.05, n2=(fbz(vq*vec3(16.,11.,16.)+9.)-.5)*.03; float y=vq.y;
      float a1=smoothstep(-.012,.02,y-alt.x-n1*step(.001,alt.y-alt.x)), a2=smoothstep(-.018,.018,y-alt.y-n2);
      vec3 corL=mix(mix(ca,cb,a1),cc,a2); float veu=(fbz(vq*vec3(3.,1.2,3.))-.5); corL*=1.+veu*.22;
      float faixaB=a1*(1.-a2); corL*=1.-faixaB*.2*(1.-fbz(vq*34.)); 
      float fio=exp(-pow((topo+.018-y)/.024,2.)), bl=bolhas(vq,24.); vec3 esp2=mix(corL,vec3(.97,.94,.88),.55); corL=mix(corL,mix(esp2*.8,esp2*1.12,smoothstep(.62,.95,bl)),fio*espuma*.75);
      diffuseColor.rgb=corL;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { vec3 N=normalize(normal),V=normalize(vViewPosition); float corda=abs(dot(N,V)); vec3 passa=pow(max(corL,vec3(.002)),vec3(mix(.75,1.55,corda))); float beira=smoothstep(0.,.55,corda); float claro=smoothstep(.02,.5,dot(corL,vec3(.33))); 
        diffuseColor.rgb*=mix(.72,.4,claro)*mix(.5,1.,beira); float lente=mix(1.,.6+.62*exp(-pow((N.x-.3)/.26,2.))+.3*exp(-pow((N.x+.5)/.16,2.)),claro); passa=mix(passa,passa*passa*1.25,claro*smoothstep(.45,1.,abs(N.x))*.8); totalEmissiveRadiance+=passa*lente*luzT*(.16+.62*claro)*mix(.42,1.,beira)*(1.-.35*exp(-pow((N.x-.12)/.42,2.))*(1.-claro)); }`);
  });
  return Object.assign(m, { u });
}

/* ---------- pelo em camadas ---------- */
export const TORCER = `uniform vec4 giroC; uniform vec3 pivoC; uniform vec2 faixaC; uniform vec3 eixoC;
vec3 torce(vec3 v,float w){ float a=giroC.x*w,b=giroC.y*w; v=vec3(v.x*cos(b)-v.y*sin(b),v.x*sin(b)+v.y*cos(b),v.z); return vec3(v.x*cos(a)+v.z*sin(a),v.y,-v.x*sin(a)+v.z*cos(a)); }
float pesoC(vec3 p){ return smoothstep(faixaC.x,faixaC.y,dot(p-pivoC,eixoC)); }`;
/** u.giroC controla o olhar: a malha inteira do pescoço acompanha, sem emenda */
export function pelagem({ comp = 0.02, dens = 120, giro, brilho = 0.35 }) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 - brilho * 0.25, envMapIntensity: 0.85 });
  return injetar(m, 'pelo', (s) => {
    Object.assign(s.uniforms, giro, { comp: { value: comp }, dens: { value: dens } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float camada, ao; uniform float comp; varying vec3 vb; varying float vk, vao;' + TORCER)
      .replace('#include <beginnormal_vertex>', 'float wc=pesoC(position); vec3 objectNormal=torce(normal,wc);')
      .replace('#include <begin_vertex>', `vec3 fl=vec3(-.72,-.62,0.); fl-=normal*dot(fl,normal); vec3 transformed=position+normal*comp*camada+fl*comp*camada*camada*1.5; transformed=torce(transformed-pivoC,wc)+pivoC; vb=position; vk=camada; vao=ao;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float dens,comp; varying vec3 vb; varying float vk, vao;' + RUIDO)
      .replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 c=vb*dens; c+=1.5*sin(c.yzx*.43+1.7*sin(c.zxy*.29)); vec3 i=floor(c), f=fract(c)-.5; float h=hz(i), tufo=rz(vb*dens*.12); if(vk>.001 && (h*.75+.25*tufo<vk*.95 || length(f)>.62*(1.-vk*.55))) discard;
        float curto=smoothstep(.016,.007,comp); diffuseColor.rgb*=mix(mix(.5,.82,curto),mix(1.12,1.04,curto),pow(vk,.6))*(1.+(h-.5)*mix(.4,.2,curto))*(1.+(tufo-.5)*mix(.36,.16,curto))*mix(.3,1.,vao); }`);
  });
}

/* ---------- raio X ---------- */
export function raioX(cor, { base = 0.05, borda = 0.8, pot = 2, claro = 1 } = {}) {
  return new T.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, side: T.DoubleSide, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcColorFactor,
    uniforms: { cor: { value: new T.Color(cor) }, forca: { value: claro }, base: { value: base }, borda: { value: borda }, pot: { value: pot } },
    vertexShader: 'varying vec3 n,v,q; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); n=normalMatrix*normal; v=-p.xyz; q=position; gl_Position=projectionMatrix*p; }',
    fragmentShader: 'uniform vec3 cor; uniform float forca,base,borda,pot; varying vec3 n,v,q;' + RUIDO + 'void main(){ float f=1.-abs(dot(normalize(n),normalize(v))); float a=(base+borda*pow(f,pot))*forca*(.86+.28*rz(q*26.)); gl_FragColor=vec4(min(cor*a,1.),1.); }' });
}

/* ---------- células ---------- */
/** Membrana orgânica: relevo por ruído, contraluz na borda e miolo que deixa passar luz */
export function organico(cor, { escala = 5, relevo: rl = 0.5, borda = 0xffb9a8, fb = 0.9, dentro = 0.25, ...o } = {}) {
  return injetar(mat(cor, { roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.35, envMapIntensity: 0.5, ...o }), 'org' + escala + '_' + rl + '_' + fb + '_' + dentro + !!o.transparent, (s) => {
    s.uniforms.corB = { value: new T.Color(borda) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vo; varying float vs;').replace('#include <begin_vertex>', `#include <begin_vertex>
      vs=0.;\n#ifdef USE_INSTANCING\n vs=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453)*40.; transformed*=1.+.16*sin(position.x*7.+vs)*sin(position.z*6.+vs*1.7); transformed.y+=.05*sin(position.x*8.+vs*2.);\n#endif\n vo=position;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 corB; varying vec3 vo; varying float vs;' + RUIDO)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      float man=.5; { vec3 p=vo*${escala.toFixed(2)}+vs; float ap=clamp(1.2-length(fwidth(p))*9.,0.,1.); float a=(.62*rz(p)+.32*rz(p*2.3+7.)+.17*rz(p*5.1+3.)*ap)*ap; man=a/max(ap,.3); vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); float hx=dFdx(a),hy=dFdy(a); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1); vec3 gr=sign(dt)*(hx*r1+hy*r2); normal=normalize(abs(dt)*normal-gr*${(rl * 0.28).toFixed(3)}); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float f=1.-abs(dot(normal,normalize(vViewPosition))); totalEmissiveRadiance+=corB*pow(f,3.)*${fb.toFixed(2)}+diffuseColor.rgb*${dentro.toFixed(2)}*(1.-f); diffuseColor.rgb*=.72+.56*man; ${o.transparent ? 'diffuseColor.a=clamp(diffuseColor.a*(.35+1.7*pow(f,1.5))+.25*man*diffuseColor.a,0.,1.);' : ''} }`);
  });
}
