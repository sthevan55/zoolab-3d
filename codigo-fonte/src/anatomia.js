// Anatomia em 3D: espécies, camadas, zoom e seleção de cada osso, músculo ou órgão
import * as T from 'three';
import { gsap } from 'gsap';
import { $, $$, G, calmo, contraluz, gesto, lim, mola, mouse, preparar, recortar, suave } from './base.js';
import { ATALHOS, ESPECIES, PECAS, SOBRE } from './anatomia-dados.js';

const COMP = 3.6; // comprimento do animal na cena
/* ---------- arquivos: um por camada, baixado só quando alguém pede. Funciona também aberto direto do computador ---------- */
const pedidos = {};
const baixar = (nome) => (pedidos[nome] ??= new Promise((ok, erro) => { if (window.ZOO_ANAT?.[nome]) return ok(window.ZOO_ANAT[nome]); const s = document.createElement('script'); s.src = `anatomia/${nome}.js`; s.onload = () => ok(window.ZOO_ANAT[nome]); s.onerror = () => { delete pedidos[nome]; s.remove(); erro(new Error(nome + ' não carregou')); }; document.head.append(s); }));
const desocta = (a, b, o, i) => { let x = a / 127, y = b / 127; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const t = x; x = (1 - Math.abs(y)) * (t < 0 ? -1 : 1); y = (1 - Math.abs(t)) * (y < 0 ? -1 : 1); } const l = Math.hypot(x, y, z) || 1; o[i] = (x / l) * 127; o[i + 1] = (y / l) * 127; o[i + 2] = (z / l) * 127; };
async function abrir(nome) {
  const m = await baixar(nome), cru = await fetch('data:application/octet-stream;base64,' + m.d), b = new Uint8Array(await new Response(cru.body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()); m.d = null;
  const { nv, ni, planos } = m, p = new Uint16Array(nv * 3), n = new Int8Array(nv * 3), ao = b.slice(nv * 8, nv * 9), id = b.slice(nv * 9, nv * 10), des = (z) => (z >>> 1) ^ -(z & 1), at = [0, 0, 0]; let n0 = 0, n1 = 0;
  for (let i = 0; i < nv; i++) { for (let c = 0; c < 3; c++) { at[c] = (at[c] + des(b[i + nv * c * 2] | (b[i + nv * (c * 2 + 1)] << 8))) & 0xffff; p[i * 3 + c] = at[c]; } n0 = ((n0 + b[i + nv * 6]) << 24) >> 24; n1 = ((n1 + b[i + nv * 7]) << 24) >> 24; desocta(n0, n1, n, i * 3); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3, true)); g.setAttribute('normal', new T.BufferAttribute(n, 3, true)); g.setAttribute('ao', new T.BufferAttribute(ao, 1, true)); g.setAttribute('peca', new T.BufferAttribute(id, 1));
  if (planos === 13) { const f = new Int8Array(nv * 4); let f0 = 0, f1 = 0; for (let i = 0; i < nv; i++) { f0 = ((f0 + b[i + nv * 10]) << 24) >> 24; f1 = ((f1 + b[i + nv * 11]) << 24) >> 24; desocta(f0, f1, f, i * 4); f[i * 4 + 3] = b[i + nv * 12] >> 1; } g.setAttribute('fibra', new T.BufferAttribute(f, 4, true)); }
  const ix = new Uint32Array(ni), o = nv * planos; let prox = 0; for (let i = 0; i < ni; i++) { const x = prox - des(b[o + i] | (b[o + i + ni] << 8) | (b[o + i + ni * 2] << 16)); ix[i] = x; if (x >= prox) prox = x + 1; }
  g.setIndex(new T.BufferAttribute(ix, 1)); g.boundingSphere = new T.Sphere(new T.Vector3(0.5, 0.5, 0.5), 0.87); delete window.ZOO_ANAT[nome]; delete pedidos[nome]; return { g, m };
}

/* ---------- materiais: osso seco, músculo com fibras e tendões, órgão úmido e pele translúcida ---------- */
const RUIDO = `float azar(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ruido(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(azar(i),azar(i+vec3(1,0,0)),f.x),mix(azar(i+vec3(0,1,0)),azar(i+vec3(1,1,0)),f.x),f.y),mix(mix(azar(i+vec3(0,0,1)),azar(i+vec3(1,0,1)),f.x),mix(azar(i+vec3(0,1,1)),azar(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const VERT_A = `attribute float ao;attribute float peca;uniform vec3 uEsc,uMin;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
attribute vec4 fibra;varying vec4 vF;
#endif
void main(){vAo=ao;vId=int(peca+.5);vP=position*uEsc+uMin;
#ifdef FIBRA
vF=fibra;
#endif`;
const FRAG_A = `uniform sampler2D uTab,uMeio;uniform float uVer,uSel,uCorte,uSome,uPulmao;varying float vAo;varying vec3 vP;flat varying int vId;
#ifdef FIBRA
varying vec4 vF;
#endif
${RUIDO}
float grao(){return fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));}
vec4 ficha(){return texelFetch(uTab,ivec2(vId,0),0);}
void recorte(){float g=grao();if((vP.z/${COMP.toFixed(1)}+.5)*.86+.14*g>uVer*1.01)discard;if(vP.x<uCorte)discard;
if(uSel>-.5&&abs(ficha().a*255.-uSel)>.5&&g<uSome)discard;}`;
const TINTA = {
  ossos: `float m=ruido(vP*9.)*.6+ruido(vP*34.)*.4;vec3 osso=mix(vec3(.80,.71,.55),vec3(.93,.88,.77),smoothstep(.25,.75,m));diffuseColor.rgb=osso*mix(vec3(.50,.37,.24),vec3(1.),smoothstep(.12,.95,vAo));
float poro=ruido(vP*120.);diffuseColor.rgb*=.95+.05*poro;roughnessFactor=mix(.72,.5,m);`,
  orgaos: `float px=length(fwidth(vP)),fi=1.-smoothstep(.005,.016,px),m=ruido(vP*7.),v=ruido(vP*26.+3.),n=ruido(vP*64.);vec4 fc=ficha();vec3 c=fc.rgb*fc.rgb;altura=(v*.5+n*.12*fi)*.55;c*=mix(.74,1.18,m)*mix(.88,1.09,v)*mix(1.,mix(.92,1.06,n),fi);
if(uPulmao>-.5&&abs(fc.a*255.-uPulmao)<.5){vec3 g=vP*26.+ruido(vP*40.)*.35,ig=floor(g);float d1=9.,d2=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 o=vec3(x,y,z),q=o+vec3(azar(ig+o),azar(ig+o+7.),azar(ig+o+13.))-fract(g);float d=dot(q,q);if(d<d1){d2=d1;d1=d;}else d2=min(d2,d);}float borda=1.-smoothstep(.0,.14,sqrt(d2)-sqrt(d1));c*=mix(.9,1.08,azar(ig+floor(d1*3.)));c=mix(c,c*vec3(.70,.55,.58),borda*.42*(.35+.65*fi));c=mix(c,vec3(.42,.17,.17),smoothstep(.5,.85,ruido(vP*3.3+5.))*.3);}
float veia=1.-smoothstep(.0,.03,abs(ruido(vP*11.+7.)-.5));c=mix(c,c*vec3(.66,.36,.40),veia*.26);diffuseColor.rgb=c*mix(vec3(.36,.2,.19),vec3(1.),smoothstep(.1,1.,vAo));roughnessFactor=mix(.36,.54,v);`,
  musculos: `vec3 f=vF.xyz;float comp=length(f),tendao=smoothstep(.2,.9,vF.w);vec3 carne=mix(vec3(.25,.030,.027),vec3(.40,.082,.062),ruido(vP*5.));if(comp>.3){f/=comp;vec3 r=vP-texelFetch(uMeio,ivec2(vId,0),0).xyz,a=normalize(cross(f,abs(f.x)<.8?vec3(1.,0.,0.):vec3(0.,1.,0.))),b=cross(f,a);vec3 q=vec3(dot(r,a),dot(r,b),dot(r,f)*.06);float px=length(fwidth(vP));
float grosso=ruido(q*30.+vec3(vId)),fino=ruido(q*92.+vec3(vId)*3.),kg=1.-smoothstep(.012,.035,px),kf=1.-smoothstep(.0035,.010,px);float h=mix(.5,grosso,kg)*.6+mix(.5,fino,kf)*.4;altura=h*(1.-.7*tendao)*.55;carne*=mix(.66,1.28,h);carne=mix(carne,vec3(.60,.33,.27),smoothstep(.60,.85,mix(.5,fino,kf))*.30);}
vec3 perola=mix(vec3(.74,.66,.54),vec3(.86,.80,.70),ruido(vP*18.));float fascia=smoothstep(.55,.8,ruido(vP*3.1+9.))*.16;diffuseColor.rgb=mix(carne,perola,max(tendao*.88,fascia))*mix(vec3(.30,.14,.12),vec3(1.),smoothstep(.1,.95,vAo));roughnessFactor=mix(.5,.4,tendao);`,
};
function material(camada, u) {
  const base = { ossos: [T.MeshStandardMaterial, { roughness: 0.62 }], orgaos: [T.MeshPhysicalMaterial, { roughness: 0.46, clearcoat: 0.45, clearcoatRoughness: 0.3 }], musculos: [T.MeshPhysicalMaterial, { roughness: 0.5, clearcoat: 0.22, clearcoatRoughness: 0.42 }] }[camada];
  const juntar = (s, fundo) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('void main() {', VERT_A); s.fragmentShader = s.fragmentShader.replace('void main() {', `${FRAG_A}\nvoid main() {\nrecorte();\n${fundo ? '' : 'float altura=0.;'}`); };
  const m = new base[0]({ side: T.DoubleSide, ...base[1] }), d = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }); if (camada === 'musculos') m.defines = { ...m.defines, FIBRA: '' };
  m.onBeforeCompile = (s) => { juntar(s); s.fragmentShader = s.fragmentShader.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n{${TINTA[camada]}}`)
    .replace('#include <normal_fragment_maps>', camada !== 'ossos' ? `#include <normal_fragment_maps>\n{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition),r1=cross(dy,normal),r2=cross(normal,dx);float det=dot(dx,r1);vec3 gr=sign(det)*(dFdx(altura)*r1+dFdy(altura)*r2)*.012;normal=normalize(abs(det)*normal-gr);}` : '#include <normal_fragment_maps>')
    .replace('#include <opaque_fragment>', `if(uSel>-.5&&abs(ficha().a*255.-uSel)<.5){float b=1.-abs(dot(normalize(normal),normalize(vViewPosition)));outgoingLight+=vec3(1.,.58,.05)*pow(b,3.)*.5;}\n#include <opaque_fragment>`); };
  d.onBeforeCompile = (s) => juntar(s, true); m.customProgramCacheKey = () => 'anat-' + camada; d.customProgramCacheKey = () => 'anat-s'; return { m, d };
}
const vidro = (cor, u, base, borda) => new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...u, cor: { value: new T.Color(cor) }, forca: { value: 0 } },
  vertexShader: `attribute float peca;uniform vec3 uEsc,uMin;varying vec3 vN,vV,vP;flat varying int vId;void main(){vId=int(peca+.5);vP=position*uEsc+uMin;vec4 p=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-p.xyz;gl_Position=projectionMatrix*p;}`,
  fragmentShader: `uniform vec3 cor;uniform float forca,uVer,uSel;uniform sampler2D uTab;varying vec3 vN,vV,vP;flat varying int vId;void main(){if(uSel>-.5&&abs(texelFetch(uTab,ivec2(vId,0),0).a*255.-uSel)<.5)discard;float b=1.-abs(dot(normalize(vN),normalize(vV)));float a=(${base.toFixed(3)}+${borda.toFixed(2)}*pow(b,2.6))*forca*smoothstep(0.,.12,uVer*1.12-(vP.z/${COMP.toFixed(1)}+.5));gl_FragColor=vec4(mix(cor,cor*.62,pow(b,3.)),a);
#include <colorspace_fragment>
}` });

/** Tabela de cada peça: cor e grupo (os dois rins são um grupo só) */
function classificar(camada, pecas) {
  const grupos = [], dados = new Uint8Array(256 * 4), meios = new Float32Array(256 * 4), c = new T.Color(); pecas.forEach(([nome, ini, n, ...cx], i) => { const [, id, rot, cor] = PECAS[camada]?.find(([r]) => r.test(nome)) ?? [0, nome, nome]; let g = grupos.findIndex((x) => x.id === id); if (g < 0) { g = grupos.length; grupos.push({ id, nome: rot, partes: [], caixa: new T.Box3() }); } grupos[g].partes.push(i); grupos[g].caixa.union(new T.Box3(new T.Vector3(...cx.slice(0, 3)), new T.Vector3(...cx.slice(3)))); c.set(cor ?? 0xffffff); meios.set(cx.slice(0, 3).map((q, k) => (q + cx[k + 3]) / 2), i * 4); dados.set([c.getHex() >> 16, (c.getHex() >> 8) & 255, c.getHex() & 255, g], i * 4); });
  const t = new T.DataTexture(dados, 256, 1); t.needsUpdate = true; const t2 = new T.DataTexture(meios, 256, 1, T.RGBAFormat, T.FloatType); t2.needsUpdate = true; return { grupos, t, t2, meios };
}

export function criarAnatomia({ aoArea }) {
  const secao = $('#anatomia'), palco = $('.palco', secao), rot = $('#anat-rotulo'), aviso = $('#anat-aviso'), estado = { esp: 'gato', on: new Set(['ossos', 'musculos', 'orgaos']), sel: null }, animais = {};
  const cena = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.1, 60), raiz = new T.Group(); cena.add(raiz); let luz, pronto = false, sujo = true, visto = false;
  const giro = { x: 0, v: 0 }, tomba = mola(5, 1), zoom = mola(7, 1), alvo = new T.Vector3(), alvoF = new T.Vector3(), g = { solto: true, y: 0, z: 1, vy: null }; zoom.x = 1;

  function iniciar() {
    pronto = true; cena.environment = G.env; cena.environmentIntensity = 0.62; luz = new T.DirectionalLight(0xfff2df, 2.9); luz.position.set(-3.4, 6.4, 5.2); cena.add(luz, luz.target); contraluz(cena, [0, 0, 0], 2.1);
    if (!G.leve) { luz.castShadow = true; luz.shadow.mapSize.set(2048, 2048); luz.shadow.radius = 4; luz.shadow.bias = -0.0006; luz.shadow.normalBias = 0.012; Object.assign(luz.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 1, far: 16 }); luz.shadow.autoUpdate = false; }
    const chao = new T.Mesh(new T.PlaneGeometry(30, 30), new T.ShadowMaterial({ color: 0x4a3a22, opacity: 0.26 })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; chao.renderOrder = -1; cena.add(chao); cena.userData.chao = chao; escolher(estado.esp);
  }
  /** Primeiro o esqueleto (ou a primeira camada pedida); as outras chegam em seguida */
  async function carregar(esp, camada) {
    const a = (animais[esp] ??= { grupo: new T.Group(), c: {}, pedindo: {} }); if (a.c[camada] || a.pedindo[camada]) return a.pedindo[camada];
    return (a.pedindo[camada] = (async () => {
      const { g: geo, m } = await abrir(`${esp}-${camada}${G.leve && camada !== 'pele' ? '-leve' : ''}`), e = (a.esc ??= COMP / m.lado), cx = (a.centro ??= [0, m.min[1], m.min[2] + m.lado / 2]), pele = camada === 'pele', { grupos, t, t2, meios } = classificar(camada, m.pecas); for (let i = 0; i < meios.length; i++) if (i % 4 < 3) meios[i] = (meios[i] - cx[i % 4]) * e;
      const u = { uTab: { value: t }, uMeio: { value: t2 }, uEsc: { value: new T.Vector3().setScalar(m.lado * e) }, uMin: { value: new T.Vector3(...m.min.map((v, i) => (v - cx[i]) * e)) }, uVer: { value: 0 }, uSel: { value: -1 }, uCorte: { value: -9 }, uSome: { value: 0 }, uPulmao: { value: camada === 'orgaos' ? grupos.findIndex((q) => q.id === 'pulmoes') : -1 } }, por = (x) => { x.position.copy(u.uMin.value); x.scale.copy(u.uEsc.value); x.frustumCulled = false; a.grupo.add(x); return x; };
      const c = { u, grupos, m, geo, ver: false }; if (pele) { c.malha = por(new T.Mesh(geo, vidro(0xa98f78, u, 0.045, 0.6))); c.malha.material.uniforms.forca.value = 1; c.malha.renderOrder = 6; c.malha.material.depthFunc = T.LessEqualDepth; const pr = por(new T.Mesh(geo, new T.MeshBasicMaterial({ colorWrite: false, transparent: true }))); pr.renderOrder = 5; c.prof = pr; }
      else { const { m: mt, d } = material(camada, u); c.malha = por(new T.Mesh(geo, mt)); c.malha.customDepthMaterial = d; c.malha.castShadow = c.malha.receiveShadow = !G.leve; c.fantasma = por(new T.Mesh(geo, vidro(camada === 'ossos' ? 0xb9a27e : 0xc08a7c, u, 0.03, 0.34))); c.fantasma.visible = false; c.fantasma.renderOrder = 4;
        c.sondas = m.pecas.map(([, ini, n], i) => { const s = new T.BufferGeometry(); s.setAttribute('position', geo.attributes.position); s.setIndex(geo.index); s.setDrawRange(ini, n); const k = m.pecas[i].slice(3), mn = new T.Vector3(...k.slice(0, 3)), mx = new T.Vector3(...k.slice(3)), f = (v) => v.sub(new T.Vector3(...m.min)).divideScalar(m.lado); s.boundingBox = new T.Box3(f(mn), f(mx)); s.boundingSphere = s.boundingBox.getBoundingSphere(new T.Sphere()); const x = new T.Mesh(s, new T.MeshBasicMaterial({ side: T.DoubleSide })); x.userData.grupo = grupos.findIndex((q) => q.partes.includes(i)); return x; }); }
      c.malha.visible = false; for (const q of grupos) q.meio = q.caixa.getCenter(new T.Vector3()).sub(new T.Vector3(...cx)).multiplyScalar(e);
      if (!a.grupo.parent) raiz.add(a.grupo); a.grupo.visible = false; c.malha.visible = true; await preparar(cena, cam); c.malha.visible = false; a.c[camada] = c; aplicar();
    })());
  }
  const corte = () => estado.on.has('musculos') && estado.on.size > 1;
  /** Liga e desliga as camadas com uma passagem suave do focinho à cauda */
  function aplicar() {
    const a = animais[estado.esp], d = calmo.matches ? 0 : 1; for (const k in animais) animais[k].grupo.visible = k === estado.esp; if (!a) return;
    for (const [k, c] of Object.entries(a.c)) {
      const so = estado.on.size === 1 && estado.on.has('musculos'), liga = k === 'pele' || estado.on.has(k) || (k === 'ossos' && so); // só músculos: o osso aparece onde o músculo não cobre
      if (liga !== c.ver) { c.ver = liga; if (liga) c.malha.visible = true; gsap.to(c.u.uVer, { value: liga ? 1 : 0, duration: (liga ? 0.95 : 0.55) * d, ease: 'power2.inOut', overwrite: true, onUpdate: marcar, onComplete: () => { c.malha.visible = c.ver; if (c.fantasma) c.fantasma.visible = c.ver && c.u.uSel.value > -0.5; sujar(); } }); }
      if (k === 'musculos') gsap.to(c.u.uCorte, { value: corte() ? 0 : -1.2, duration: 0.9 * d, ease: 'power2.inOut', overwrite: true, onUpdate: marcar });
      const gi = estado.sel ? c.grupos.findIndex((q) => q.id === estado.sel) : -1; if (c.fantasma) { const era = c.u.uSel.value > -0.5; c.alvoSel = gi; if (estado.sel) { c.u.uSel.value = gi < 0 ? 254 : gi; c.fantasma.visible = c.ver; } gsap.to(c.u.uSome, { value: estado.sel ? 1.01 : 0, duration: 0.35 * d, ease: 'power2.out', overwrite: true, onUpdate: sujar, onComplete: () => { if (!estado.sel) { c.u.uSel.value = -1; c.fantasma.visible = false; } sujar(); } }); gsap.to(c.fantasma.material.uniforms.forca, { value: estado.sel ? 1 : 0, duration: 0.35 * d, overwrite: true }); if (!era && !estado.sel) c.u.uSel.value = -1; }
    }
    sujar();
  }
  const sujar = () => { sujo = true; }, marcar = sujar;

  function escolher(esp) {
    const e = ESPECIES[esp], tudo = estado.on.size === ESPECIES[estado.esp].camadas.length; estado.esp = esp; estado.sel = null; for (const c of [...estado.on]) if (!e.camadas.includes(c)) estado.on.delete(c); if (!estado.on.size || tudo) e.camadas.forEach((c) => estado.on.add(c)); giro.v = 0; g.z = 1; g.y = 0;
    pintar(); aplicar(); for (const k in animais) if (k !== esp && animais[k].usado < performance.now() - 6e4) soltar(k); buscar();
  }
  async function buscar() {
    const esp = estado.esp, ordem = ['ossos', 'pele', 'orgaos', 'musculos'].filter((k) => k === 'pele' || k === 'ossos' || estado.on.has(k)); (animais[esp] ??= { grupo: new T.Group(), c: {}, pedindo: {} }).usado = performance.now();
    if (ordem.every((k) => animais[esp].c[k])) return pintar(); aviso.hidden = false; aviso.textContent = 'Carregando o modelo…';
    try { for (const k of ordem) { if (estado.esp !== esp) return; await carregar(esp, k); } } catch (e) { console.warn(e.message); if (animais[esp]) animais[esp].pedindo = {}; if (estado.esp === esp) { aviso.textContent = 'O modelo não carregou. Escolha o animal de novo para tentar outra vez.'; } return; }
    if (estado.esp === esp) { aviso.hidden = true; pintar(); }
  }
  /** Devolve a memória de vídeo de um animal que não está em uso */
  function soltar(k) { const a = animais[k]; raiz.remove(a.grupo); Object.values(a.c).forEach((c) => { c.geo.dispose(); c.malha.material.dispose(); c.malha.customDepthMaterial?.dispose(); c.fantasma?.material.dispose(); c.prof?.material.dispose(); c.u.uTab.value.dispose(); c.u.uMeio.value.dispose(); }); delete animais[k]; }

  function camada(v) {
    const e = ESPECIES[estado.esp]; if (v === 'tudo') e.camadas.forEach((c) => estado.on.add(c)); else if (estado.on.size === e.camadas.length && e.camadas.length > 1) estado.on = new Set([v]); else if (estado.on.has(v)) { if (estado.on.size > 1) estado.on.delete(v); } else estado.on.add(v);
    if (estado.sel && ![...estado.on].some((c) => PECAS[c].some(([, id]) => id === estado.sel))) estado.sel = null; pintar(); aplicar(); buscar();
  }
  function selecionar(id) { estado.sel = estado.sel === id ? null : id; pintar(); aplicar(); }
  const achar = (id) => { for (const c of Object.values(animais[estado.esp]?.c ?? {})) { const q = c.grupos?.find((x) => x.id === id); if (q && c.ver) return q; } return null; };
  const nomeDe = (id) => { const proprio = ESPECIES[estado.esp].nomes?.[id]; if (proprio) return proprio; for (const c in PECAS) { const p = PECAS[c].find((x) => x[1] === id); if (p) return p[2]; } return ''; };

  const legenda = $('#anat-camadas [value=ossos] span').textContent, completa = $('#anat-camadas [value=tudo] b').textContent, sobre = $('.sobre', secao); // textos do index.html, usados quando o modelo não tem faltas
  let largura = innerWidth; addEventListener('resize', () => { if (innerWidth !== largura) { largura = innerWidth; sobre.style.minHeight = ''; } }); // só a largura conta: no celular a altura muda quando a barra de endereço some
  /** Atualiza botões, atalhos e o texto ao lado */
  function pintar() {
    if (!estado.sel) sobre.style.minHeight = ''; else if (!sobre.style.minHeight) sobre.style.minHeight = sobre.offsetHeight + 'px'; // com uma peça escolhida a nota some: guarda a altura para a tela não pular
    const e = ESPECIES[estado.esp], tudo = estado.on.size === e.camadas.length, sel = estado.sel; secao.dataset.especie = estado.esp;
    $$('#anat-especies button').forEach((b) => b.setAttribute('aria-pressed', b.value === estado.esp)); $$('#anat-camadas button').forEach((b) => { b.hidden = b.value !== 'tudo' && !e.camadas.includes(b.value); b.setAttribute('aria-pressed', b.value === 'tudo' ? tudo : !tudo && estado.on.has(b.value)); });
    const ordem = ['orgaos', 'musculos', 'ossos'].filter((c) => estado.on.has(c)), carregado = animais[estado.esp]?.c, ids = []; for (const c of ordem) for (const id of ATALHOS[c].slice(0, 9)) if (!carregado?.[c] ? !/rumen|abomaso/.test(id) || estado.esp === 'boi' : carregado[c].grupos.some((q) => q.id === id)) ids.push(id);
    const max = ordem.length > 1 ? Math.ceil(9 / ordem.length) : 9, lista = ordem.flatMap((c) => ids.filter((id) => ATALHOS[c].includes(id)).slice(0, max)); if (sel && !lista.includes(sel)) lista.push(sel); const chave = lista.join() + estado.esp, ul = $('#anat-partes');
    if (ul.dataset.chave !== chave) { const foco = ul.contains(document.activeElement) && document.activeElement.value; ul.dataset.chave = chave; ul.innerHTML = lista.map((id) => `<button type="button" value="${id}">${nomeDe(id)}</button>`).join(''); if (foco) ($$('button', ul).find((b) => b.value === foco) ?? $('button', ul))?.focus({ preventScroll: true }); } $$('button', ul).forEach((b) => b.setAttribute('aria-pressed', b.value === sel));
    const [texto, area] = sel ? e.sobre?.[sel] ?? SOBRE[sel] ?? ['Faz parte do ' + (PECAS.musculos.some((p) => p[1] === sel) ? 'sistema muscular' : 'esqueleto') + '.'] : [e.fato]; $('#anat-camadas [value=ossos] span').textContent = e.ossos ?? legenda; $('#anat-camadas [value=tudo] b').textContent = e.nota ? 'Todas as camadas' : completa; $('#anat-conjunto').textContent = e.camadas.length > 2 ? 'Esqueleto, músculos e órgãos juntos' : 'Esqueleto e órgãos juntos'; $('#anat-nome').textContent = sel ? nomeDe(sel) : e.nome; $('#anat-texto').textContent = texto; const b = $('#anat-area'); b.hidden = !area; if (area) { b.value = area; b.textContent = 'Ver os exames desta área'; } const nota = $('#anat-nota'); nota.textContent = sel ? '' : e.nota ?? ''; nota.hidden = !nota.textContent; sujar();
  }

  /* ---------- gestos ---------- */
  const raio = new T.Raycaster(), p2 = new T.Vector2();
  function mirarPeca(e) {
    const a = animais[estado.esp]; if (!a) return null; const r = palco.getBoundingClientRect(); cam.clearViewOffset(); cam.updateMatrixWorld(); raio.setFromCamera(p2.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), cam); let melhor = null;
    for (const c of Object.values(a.c)) { if (!c.sondas || !c.ver) continue; for (const s of c.sondas) { s.matrixWorld.copy(c.malha.matrixWorld); for (const h of raio.intersectObject(s, false)) if ((!melhor || h.distance < melhor.d) && (c.u.uCorte.value < -1 || a.grupo.worldToLocal(h.point.clone()).x > c.u.uCorte.value)) melhor = { d: h.distance, id: c.grupos[s.userData.grupo].id }; } } return melhor?.id ?? null;
  }
  gesto(palco, { arrastar: (dx, dy) => { g.solto = false; giro.x += dx; giro.v = 0; g.y = lim(g.y + dy * 0.7, -0.28, 0.85); visto = true; }, soltar: (v) => { g.solto = true; giro.v = calmo.matches ? 0 : v; }, clicar: (e) => { const id = mirarPeca(e); if (id && id !== estado.sel) selecionar(id); else if (estado.sel) selecionar(estado.sel); } });
  const ampliar = (k) => { g.z = lim(g.z * k, 1, 3.4); visto = true; }; let abertura = 0; // pinça no celular
  palco.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { abertura = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); } }, { passive: true }); palco.addEventListener('touchmove', (e) => { if (e.touches.length === 2 && abertura) { e.preventDefault(); const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); ampliar(d / abertura); abertura = d; } }, { passive: false }); palco.addEventListener('wheel', (e) => { if (e.ctrlKey) { e.preventDefault(); ampliar(Math.exp(-e.deltaY * 0.01)); } }, { passive: false });
  const ouvir = (s, f) => $(s).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) f(b.value); });
  ouvir('#anat-especies', escolher); ouvir('#anat-camadas', camada); ouvir('#anat-partes', selecionar); ouvir('#anat-area', aoArea); ouvir('#anat-controles', (v) => { if (v === '+' || v === '-') ampliar(v === '+' ? 1.4 : 1 / 1.4); else if (v === '0') { g.z = 1; g.y = 0; g.volta = true; } else { g.solto = true; giro.v = +v * (calmo.matches ? 0 : 2.6); if (calmo.matches) giro.x += +v * 0.8; } });
  pintar();

  const v = new T.Vector3(), mat = new T.Matrix4();
  return {
    estado, get pronto() { return pronto && aviso.hidden; }, selecionar, camada, escolher,
    desenhar(dt, W, H) {
      if (document.documentElement.classList.contains('sem-modelo')) return; const sr = secao.getBoundingClientRect(); if (!pronto) { if (sr.top < H * 1.6 && sr.bottom > 0) iniciar(); return; } if (sr.top > H * 4 || sr.bottom < -H * 3) { for (const k in animais) if (animais[k].c.ossos && !Object.keys(animais[k].pedindo).some((q) => !animais[k].c[q])) { soltar(k); pronto = 'guardado'; } return; }
      if (pronto === 'guardado') { pronto = true; buscar(); } if (!recortar(sr, W, H)) return; const er = palco.getBoundingClientRect(), asp = er.width / er.height, k = calmo.matches ? 0 : 1, a = animais[estado.esp];
      if (g.solto) { giro.x += giro.v * dt; giro.v *= Math.exp(-2.4 * dt); if (g.volta) { const m = Math.round(giro.x / (Math.PI * 2)) * Math.PI * 2; giro.x = k ? suave(giro.x, m, 6, dt) : m; giro.v = 0; if (Math.abs(giro.x - m) < 0.002) g.volta = false; } } else g.volta = false; tomba.passo(g.y, dt); zoom.passo(g.z, dt);
      const prog = visto || !k ? 0 : lim((er.top + er.height / 2 - H / 2) / H, -1, 1) * 0.5; raiz.rotation.y = Math.PI / 2 + 0.42 + giro.x + (g.prog = suave(g.prog ?? 0, prog, 5, dt)); raiz.updateMatrixWorld(true);
      const alt = a?.c.ossos ? (a.alt ??= a.c.ossos.m.pecas.reduce((s, p) => Math.max(s, p[7]), 0) * a.esc - a.centro[1] * a.esc) : 2; const q = estado.sel && achar(estado.sel); alvoF.set(0, alt * 0.49, 0); if (q) { v.copy(q.meio); raiz.localToWorld(v); alvoF.lerp(v, lim((zoom.x - 1) * 0.8, 0, 1)); } alvo.lerp(alvoF, k ? 1 - Math.exp(-7 * dt) : 1);
      const tg = Math.tan((cam.fov * Math.PI) / 360), d = Math.max((alt * 1.16) / 2 / tg, (COMP * 1.06) / 2 / (tg * asp)) / zoom.x + 0.4, az = mouse.x * 0.05 * k * (g.solto ? 1 : 0), al = 0.1 + tomba.x + mouse.y * 0.025 * k; cam.position.set(alvo.x + Math.sin(az) * Math.cos(al) * d, Math.max(0.06, alvo.y + Math.sin(al) * d), alvo.z + Math.cos(az) * Math.cos(al) * d); cam.lookAt(alvo); cam.aspect = asp; cam.near = 0.1;
      cam.setViewOffset(er.width, er.height, sr.left - er.left, sr.top - er.top, sr.width, sr.height); if (luz.castShadow && (sujo || !mat.equals(raiz.matrixWorld))) { luz.shadow.needsUpdate = true; mat.copy(raiz.matrixWorld); sujo = false; }
      G.R.clearDepth(); G.R.render(cena, cam);
      if (q) { v.copy(q.meio); raiz.localToWorld(v).project(cam); const x = ((v.x + 1) / 2) * sr.width + sr.left - er.left, y = ((1 - v.y) / 2) * sr.height + sr.top - er.top; rot.textContent !== nomeDe(q.id) && (rot.textContent = nomeDe(q.id)); rot.style.transform = `translate(${Math.round(lim(x, 10, er.width - 150))}px,${Math.round(lim(y, 40, er.height - 70))}px)`; } rot.classList.toggle('visivel', !!q);
    },
  };
}
