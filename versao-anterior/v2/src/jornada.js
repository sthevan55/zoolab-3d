// A cena fixa: um tubo gigante que atravessa seis capítulos conforme a rolagem
import * as T from 'three';
import { gsap } from 'gsap';
import * as M from './modelos.js';
import { AREAS, CAMPOS } from './dados.js';
import { $, $$, G, calmo, gesto, lim, luzPrincipal, mirar, mouse, olhar, recortar, suave, vida } from './base.js';

export const FIM = 9;
// Tudo que a rolagem controla. x e y vão de -1 a 1 na tela.
export const S = { tx: 0, ty: 0, ts: 1, rx: 0, ry: 0, rz: 0, dx: 2, dy: -1, ds: 1, jato: 0, k: 0, sep: 0, giro: 0, iris: 0, zc: 0, noite: 0, xr: 0, bicho: 0, fita: 0, frente: 0 };
const cel = () => innerWidth <= 860;

export function roteiro(tl) {
  const m = cel();
  const de = (t, d, v, ease = 'power2.inOut') => tl.to(S, { ...v, duration: d, ease }, t);
  Object.assign(S, { tx: m ? 0.12 : 0.24, ty: m ? -0.04 : 0.04, ts: m ? (innerHeight < 720 ? 0.55 : 0.66) : 1.1, rx: 0.12, ry: -0.35, rz: m ? -0.3 : -0.36, dx: m ? 0.52 : 0.73, dy: m ? -0.47 : -0.92, ds: m ? 0.62 : 1.02, jato: 1, k: 0, sep: 0, giro: 0, iris: 0, zc: 0, noite: 0, xr: 0, bicho: 0, fita: 0, frente: 0 });
  de(0, FIM, { fita: 1 }, 'none'); de(0, 2, { frente: 1 }, 'none');
  de(0.35, 0.75, { tx: m ? 0 : 0.03, ty: m ? -0.02 : -0.02, ts: m ? 0.62 : 1.14, rx: 0, ry: 0, rz: 0, jato: 0.26 });
  de(0.3, 0.6, { dx: m ? 1.9 : 1.5 }, 'power2.in');
  de(1.75, 0.6, { tx: m ? -0.36 : 0.22, ty: m ? -0.12 : -0.02, rz: 0.06, k: 1, jato: 0 });
  de(2.2, 1.15, { giro: Math.PI * 10, sep: 1 }, 'power1.inOut');
  de(3.55, 0.8, { ts: m ? 1.7 : 2.6, ty: m ? 0.6 : 1.05, tx: m ? 0 : 0.2, jato: 0 }, 'power2.in');
  de(3.7, 0.65, { iris: 1 }, 'power2.inOut'); de(3.7, 2.4, { zc: 1 }, 'none');
  de(5.45, 0.55, { noite: 1 }); de(5.55, 0.6, { xr: 1 });
  tl.set(S, { tx: m ? -0.62 : -0.74, ty: m ? (innerHeight < 720 ? 0.58 : 0.5) : -0.08, ts: m ? (innerHeight < 520 ? 0.001 : innerHeight < 720 ? 0.25 : 0.34) : 0.86, rz: 0.12, k: 0, sep: 0 }, 6.5);
  de(7.2, 0.65, { iris: 0 }); de(7.45, 0.5, { bicho: 1 }, 'back.out(1.4)');
}

const FITAS = `
uniform vec2 tam; uniform float t, f, forca; uniform vec3 fundo, c1, c2, c3; varying vec2 u;
float aa(float d){ return smoothstep(-.004,.004,d); }
// uma fita de cetim: centro curvo, largura que respira e dobras de luz
vec4 fita(float a, float b, float centro, float curva, float w, float fase){
  float ang=b*1.35+fase, c=centro+curva*sin(ang), dc=curva*1.35*cos(ang);
  float l=w*(1.+.32*sin(b*1.1+fase*1.7)), s=(a-c)/sqrt(1.+dc*dc)/l;
  float dentro=smoothstep(1.,1.-.012/l,abs(s));
  vec3 q=mix(c3,c1,smoothstep(-1.,1.1,s+.35*sin(b*1.6+fase)));
  q=mix(q,c2,smoothstep(.45,1.05,s)*.5);
  q+=.2*exp(-pow((s+.32+.2*sin(b*.9+fase))/.16,2.));
  q=mix(q,c3+.12,smoothstep(.93,.985,abs(s))*.65);
  return vec4(q,dentro);
}
void main(){
  vec2 p=(u*2.-1.)*vec2(tam.x/tam.y,1.); float e=tam.x/tam.y; float v=min(1.,e/1.4);
  vec3 q=mix(fundo,vec3(1.),.35*smoothstep(1.6,0.,length(p-vec2(-.5*e,.5))));
  vec4 r=fita(p.x,p.y,(.30+.1*sin(f*5.))*e,.42*v,.30*v,.5+f*7.+t*.05); q=mix(q,mix(q,r.rgb,.62),r.a*forca);
  r=fita(p.y,p.x,-.62+.5*sin(f*6.2),.34,.2*v+.05,2.2+f*5.+t*.04); q=mix(q,r.rgb,r.a*forca*smoothstep(0.,.2,f));
  vec2 o=p-vec2((1.08+.2*sin(f*8.))*e,.02+f*1.2); float d=.92*v-length(o*vec2(1.12,.86));
  vec3 bola=mix(c1,c3,smoothstep(-.9,.9,(o.y-o.x)*.8))+.1*exp(-pow((d-.03)/.02,2.)); q=mix(q,bola,aa(d)*forca);
  float mt=-.7-.3*(p.x/e+.55)*(p.x/e+1.35)-1.4*f; d=(mt-p.y); vec3 morro=mix(c1,c2,smoothstep(0.,.75,d+.2*p.x/e))+.22*exp(-pow((d-.012)/.012,2.));
  q=mix(q,morro,aa(d)*forca*step(p.x,.35*e));
  gl_FragColor=vec4(q,1.);
}`;
const vert = 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }';
const cruCor = (h) => { const n = parseInt(h.slice(1), 16); return new T.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };

export function criarJornada({ aoOrgao, estado }) {
  const sec = $('#jornada'), fixo = $('#fixo'), pega = $('#pega');
  const camera = new T.PerspectiveCamera(26, 1, 0.1, 60), D = 12, tela = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.PlaneGeometry(2, 2);
  const area0 = AREAS.find((a) => a.id === estado.area);

  /* fundo de fitas */
  const uf = { tam: { value: new T.Vector2(1, 1) }, t: { value: 0 }, f: { value: 0 }, forca: { value: 1 }, fundo: { value: cruCor(area0.fundo) }, c1: { value: cruCor(area0.cor) }, c2: { value: cruCor(area0.escuro) }, c3: { value: cruCor(area0.claro) } };
  const cF = new T.Scene(); cF.add(new T.Mesh(quad, new T.ShaderMaterial({ uniforms: uf, vertexShader: vert, fragmentShader: FITAS, depthTest: false, depthWrite: false })));

  /* cena clara: tubo, jato de células, cão */
  const A = new T.Scene(); A.environment = G.env; A.environmentIntensity = 0.75; luzPrincipal(A, [0.8, 0, 0], 5.2, 2.5, 1536);
  const suporte = new T.Group(), tubo = M.tuboGigante(), lam = M.lamina('Citologia'); lam.scale.setScalar(2.7); lam.position.y = -1.92; const caixaLam = new T.Group(); caixaLam.add(lam); suporte.add(tubo, caixaLam); A.add(suporte);
  suporte.userData.id = 'tubo';
  const sombraTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(20,16,30,.55)'); g.addColorStop(0.5, 'rgba(20,16,30,.2)'); g.addColorStop(1, 'rgba(20,16,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
  const mancha = (o = 0.8) => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: sombraTex, transparent: true, depthWrite: false, opacity: o, toneMapped: false })); A.add(m); return m; };
  const sTubo = mancha(), sCao = mancha(), sBicho = mancha();
  const cao = M.cao(), caoG = new T.Group(); cao.rotation.y = -0.42; caoG.add(cao); caoG.userData.id = 'cao'; A.add(caoG); const vCao = vida(cao);
  const palcoB = new T.Group(); A.add(palcoB);
  const bichos = { cao: M.cao({ coleira: 0x0f7f87 }), gato: M.gato(), outro: M.pata() }, tamB = { cao: 1, gato: 1.32, outro: 1.35 }, kB = { cao: 0, gato: 0, outro: 0 }, vB = {};
  for (const k in bichos) { bichos[k].rotation.y = -0.1; bichos[k].userData.id = 'b-' + k; palcoB.add(bichos[k]); if (k !== 'outro') vB[k] = vida(bichos[k]); }

  const matCel = () => M.mat(0xd93a4b, { roughness: 0.36, clearcoat: 0.4, side: T.DoubleSide });
  let sem = 11; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  const N = 170, jato = new T.InstancedMesh(M.geoHemacia(8, 16), matCel(), N); jato.frustumCulled = false; A.add(jato);
  const gotas = Array.from({ length: N }, (_, i) => { const lado = i % 5 < 3 ? 1 : -1, r = 0.35 + rnd() ** 1.7 * 2.9, a = (rnd() - 0.5) * (0.5 + 0.5 / r) * 1.7 + 0.12, g = i < 8; return { x: lado * Math.cos(a) * r * (lado > 0 ? 1.05 : 0.6), y: Math.sin(a) * r + (lado > 0 ? 0.35 : -0.75), z: -0.3 + (rnd() - 0.5) * 1.6, s: g ? 0.5 + rnd() * 0.45 : 0.08 + rnd() ** 3 * 0.32, a: rnd() * 6.3, b: rnd() * 6.3, v: 0.4 + rnd() }; });

  /* primeiro plano desfocado: a hemácia é desenhada pequena e ampliada, o que já a desfoca */
  const desfocadas = [];
  function criarDesfoque() {
    const rt = new T.WebGLRenderTarget(256, 256, { samples: 4 }), c = new T.Scene(), k = new T.PerspectiveCamera(30, 1, 0.1, 10); c.environment = G.env; k.position.z = 1.55;
    const l = new T.DirectionalLight(0xffffff, 2.4); l.position.set(-1, 2, 2); const h = new T.Mesh(M.geoHemacia(), matCel()); c.add(l, h);
    [[1.1, 0.2, 0.3], [0.7, 0, -0.6], [1.35, 0.3, 0]].forEach((r, i) => {
      h.rotation.set(...r); G.R.setRenderTarget(rt); G.R.setClearColor(0, 0); G.R.clear(); G.R.render(c, k); const px = new Uint8Array(256 * 256 * 4); G.R.readRenderTargetPixels(rt, 0, 0, 256, 256, px); G.R.setRenderTarget(null);
      const a = document.createElement('canvas'); a.width = a.height = 256; const im = new ImageData(new Uint8ClampedArray(px), 256, 256);
      for (let q = 0; q < im.data.length; q += 4) { const al = im.data[q + 3] / 255 || 1; for (let w = 0; w < 3; w++) im.data[q + w] = 255 * Math.pow(Math.min(1, im.data[q + w] / 255 / al), 1 / 2.2); }
      a.getContext('2d').putImageData(im, 0, 0); let org = a;
      for (const n of [96, 40, 22, 44, 88, 176]) { const b = document.createElement('canvas'); b.width = b.height = n; const x = b.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(org, 0, 0, n, n); org = b; }
      const tx = new T.CanvasTexture(org); tx.colorSpace = T.SRGBColorSpace; const sp = new T.Sprite(new T.SpriteMaterial({ map: tx, depthTest: false, depthWrite: false, toneMapped: false })); sp.renderOrder = 20 + i; A.add(sp); desfocadas.push(sp);
    });
    rt.dispose();
  }
  criarDesfoque();

  /* cena dentro da lente: células e cão transparente */
  const B = new T.Scene(); B.environment = G.env; B.environmentIntensity = 0.8; B.fog = new T.Fog(0x8f1128, 11, 22); luzPrincipal(B, [0.6, 0, 0], 4.4, 2.3, 1024);
  const uL = { tam: { value: new T.Vector2(1, 1) }, c: { value: new T.Vector2() }, r: { value: 0 }, w: { value: 0 }, cor: { value: new T.Vector3() }, meio: { value: new T.Vector3() } };
  const lente = (aro) => new T.Mesh(quad, new T.ShaderMaterial({ uniforms: uL, vertexShader: vert, depthTest: false, depthWrite: false, transparent: true, stencilWrite: !aro, stencilRef: 1, stencilFunc: T.AlwaysStencilFunc, stencilZPass: T.ReplaceStencilOp,
    fragmentShader: `uniform vec2 tam,c; uniform float r,w; uniform vec3 cor,meio; varying vec2 u; void main(){ float d=length(u*tam-c); ${aro ? 'float a=smoothstep(r+w,r+w-1.5,d); if(a<=0.) discard; gl_FragColor=vec4(mix(vec3(.07,.09,.1),vec3(.2,.25,.27),smoothstep(r,r+w,d)),a);' : 'if(d>r) discard; gl_FragColor=vec4(mix(meio,cor,smoothstep(0.,.75*max(tam.x,tam.y),length(u*tam-vec2(tam.x*.68,tam.y*.5)))),1.);'} }` }));
  const cL = new T.Scene(), aroL = lente(true), discoL = lente(false); aroL.renderOrder = 0; discoL.renderOrder = 1; cL.add(aroL, discoL);
  const NC = 120, mar = new T.InstancedMesh(M.geoHemacia(13, 28), matCel(), NC); mar.frustumCulled = false; B.add(mar);
  const cels = Array.from({ length: NC }, () => ({ x: (rnd() - 0.5) * 15, y: (rnd() - 0.5) * 9, z: rnd() * 17, a: rnd() * 6.3, b: rnd() * 6.3, v: 0.4 + rnd() * 0.6, s: 1.2 + rnd() * 0.5 }));
  const esp = new T.Group(); B.add(esp); const tipos = Object.fromEntries(Object.entries(CAMPOS).map(([k, c]) => { const o = M.leucocito(c.cel); o.userData.id = 'celula'; o.scale.setScalar(k === estado.campo ? 1 : 0.001); esp.add(o); return [k, o]; }));
  const baseX = new T.Group(), rx = M.caoRaioX(), disco = M.mostrador(); baseX.add(rx, disco); B.add(baseX);
  B.traverse((o) => { if (o.material) { o.material.stencilWrite = true; o.material.stencilRef = 1; o.material.stencilFunc = T.EqualStencilFunc; } });

  /* troca de área */
  const cv = { a: 0.3, b: 0.03, c: 0.4, ca: new T.Color(), cb: new T.Color(), cc: new T.Color(), lam: 0, volta: 0 };
  const aplica = (a) => { tubo.papel.map = M.etiqueta(a.nome, a.cor, a.textoEtiqueta); tubo.papel.needsUpdate = true; };
  const alvoLiq = (a) => ({ a: a.liquido[0][0], b: a.liquido[0][1], c: a.liquido[0][2] });
  Object.assign(cv, alvoLiq(area0)); cv.ca.set(area0.liquido[1][0]); cv.cb.set(area0.liquido[1][1]); cv.cc.set(area0.liquido[1][2]); cv.lam = area0.lamina ? 1 : 0; tubo.tampa.color.set(area0.tampa ?? area0.cor); aplica(area0);
  AREAS.forEach((a, i) => setTimeout(() => M.etiqueta(a.nome, a.cor, a.textoEtiqueta), 600 + i * 120));
  function trocar(a) {
    const d = calmo.matches ? 0 : 1.05, v = (o, h) => { const n = cruCor(h); gsap.to(o.value, { x: n.x, y: n.y, z: n.z, duration: d * 0.9, ease: 'power2.inOut', overwrite: true }); };
    v(uf.fundo, a.fundo); v(uf.c1, a.cor); v(uf.c2, a.escuro); v(uf.c3, a.claro); gsap.killTweensOf([cv, tubo.tampa.color, cv.ca, cv.cb, cv.cc]);
    const cor = (o, h) => { const c = new T.Color(h); gsap.to(o, { r: c.r, g: c.g, b: c.b, duration: d * 0.7, ease: 'power2.inOut' }); };
    cor(tubo.tampa.color, a.tampa ?? a.cor); cor(cv.ca, a.liquido[1][0]); cor(cv.cb, a.liquido[1][1]); cor(cv.cc, a.liquido[1][2]);
    gsap.to(cv, { ...alvoLiq(a), lam: a.lamina ? 1 : 0, duration: d * 0.8, ease: 'power2.inOut' });
    cv.volta = 0; gsap.to(cv, { volta: Math.PI * 2, duration: d, ease: 'power3.inOut', onComplete: () => { cv.volta = 0; } }); gsap.delayedCall(d * 0.5, () => aplica(AREAS.find((x) => x.id === estado.area)));
  }

  /* interação */
  const g = { tubo: 0, tv: 0, cao: 0, cv: 0, solto: true, perto: null };
  const dentro = () => S.iris > 0.5, noCao = () => dentro() && S.xr > 0.4;
  const achar = (e) => (camera.updateMatrixWorld(), mirar(e, fixo, camera, dentro() ? (noCao() ? rx : esp) : A));
  gesto(pega, {
    arrastar: (d) => { g.solto = false; if (noCao()) { g.cao += d; g.cv = 0; } else { g.tubo += d; g.tv = 0; } },
    soltar: (v) => { g.solto = true; if (noCao()) g.cv = v; else g.tv = v; },
    passar: (e) => { const id = e && achar(e); g.perto = id; return id; },
    clicar: (e) => { const id = achar(e); if (!id) return; if (noCao()) aoOrgao(id); else if (id === 'cao') vCao.festejar(); else if (id === 'tubo') g.tv = 9; else if (id === 'celula') g.soco = 1; else if (id.startsWith('b-')) vB[id.slice(2)]?.festejar(); },
  });

  const o3 = new T.Object3D(), v3 = new T.Vector3(), mist = { v: new T.Color(), b: new T.Color(), s: new T.Color() }, SG = new T.Color(M.SANGUE), HE = new T.Color(0x860b20), FX = new T.Color(0xf8ecdc), PL = new T.Color(M.PLASMA);
  const pontos = $$('[data-orgao]', fixo).map((b) => ({ b, id: b.dataset.orgao })), camadas = $$('.camada', fixo);
  const nevoa = [new T.Color(0x8f1128), new T.Color(0x04262b)], cBorda = [cruCor('#7d0c21'), cruCor('#03242a')], cMeio = [cruCor('#c2263f'), cruCor('#0c4a52')];
  let t = 0;

  function desenhar(dt, W, H) {
    const r = fixo.getBoundingClientRect(); if (!recortar(r, W, H)) return;
    const w = r.width, h = r.height, asp = w / h, hh = D * Math.tan((13 * Math.PI) / 180), hw = hh * asp, q = calmo.matches ? 0 : 1, m = cel(); t += dt * q;
    camera.aspect = asp; camera.position.set(mouse.x * 0.35 * q, mouse.y * 0.2 * q, D); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix();
    if (g.solto) { g.tubo = suave(g.tubo + g.tv * dt, 0, 1.1, dt); g.tv *= Math.exp(-2.4 * dt); g.cao += g.cv * dt; g.cv *= Math.exp(-2.6 * dt); }
    const cheia = S.iris >= 0.999;

    if (!cheia) {
      uf.tam.value.set(w, h); uf.t.value = t; uf.f.value = S.fita; uf.forca.value = 1 - S.bicho * 0.45; G.R.render(cF, tela);
      suporte.position.set(S.tx * hw, S.ty * hh + Math.sin(t * 0.9) * 0.05, 0); suporte.scale.setScalar(S.ts); suporte.rotation.set(S.rx, 0, S.rz);
      const kl = cv.lam * (1 - S.k); tubo.rotation.y = S.ry + S.giro + g.tubo + cv.volta; caixaLam.rotation.y = tubo.rotation.y;
      tubo.scale.setScalar(Math.max(0.001, 1 - kl)); caixaLam.scale.setScalar(Math.max(0.001, kl)); tubo.visible = kl < 0.98; caixaLam.visible = kl > 0.02;
      // sangue misturado -> três camadas
      const TH = M.TG.h, e = S.sep * S.sep * (3 - 2 * S.sep), mix = (a, b) => a + (b - a) * S.k;
      const hv = mix(cv.a, 0.74 - 0.4 * e) * TH, hb = mix(cv.b, 0.035 * e) * TH, hs = mix(cv.c, 0.02 + 0.345 * e) * TH;
      mist.v.copy(cv.ca).lerp(mist.b.copy(SG).lerp(HE, e), S.k); mist.s.copy(cv.cc).lerp(mist.b.copy(SG).lerp(PL, e), S.k); mist.b.copy(cv.cb).lerp(FX, S.k); tubo.nivel(hv, hb, hs, mist.v, mist.b, mist.s);
      const pap = 1 - lim((S.k - 0.2) * 2, 0, 1); tubo.etiquetaMalha.visible = pap > 0.01; tubo.papel.transparent = pap < 0.99; tubo.papel.opacity = pap;
      sTubo.position.set(suporte.position.x + S.rz * -1.2, S.ty * hh - 2.42 * S.ts, -1.2); sTubo.scale.set(4.2 * S.ts, 0.85 * S.ts, 1); sTubo.material.opacity = 0.7 * (1 - S.sep * 0.3);
      caoG.position.set(S.dx * hw, S.dy * hh, 1.1); caoG.scale.setScalar(S.ds); caoG.visible = S.dx < 1.45; sCao.visible = caoG.visible; sCao.position.set(caoG.position.x + 0.15, caoG.position.y + 0.06, 0.2); sCao.scale.set(2.9 * S.ds, 0.6 * S.ds, 1);
      if (caoG.visible) vCao.passo(dt, olhar(r.left + ((S.dx + 1) / 2) * w, r.top + h * 0.55));
      jato.visible = S.jato > 0.01; if (jato.visible) gotas.forEach((c, i) => { const k = S.jato * (m ? 0.72 : 1), f = Math.sin(t * c.v + c.a) * 0.05; o3.position.set(suporte.position.x + c.x * k * 1.15, S.ty * hh + c.y * k + f, c.z); o3.rotation.set(c.a + t * c.v * 0.5, c.b + t * 0.3 * c.v, 0); o3.scale.setScalar(c.s * Math.min(1, S.jato * 1.6)); o3.updateMatrix(); jato.setMatrixAt(i, o3.matrix); }); jato.instanceMatrix.needsUpdate = true;
      [[-0.93, -0.86, 1.75, 0.5], [0.98, 0.66, 1.9, 0.9], [0.42, 1.02, 1.2, -0.5]].forEach(([x, y, s, v], i) => { const d = desfocadas[i], k = m ? 0.6 : 1; d.position.set(x * hw * 0.78 + mouse.x * 0.12 * q, (y + S.frente * 2.6 * (0.7 + i * 0.25)) * hh * 0.78 + Math.sin(t * 0.7 + i * 2) * 0.05, 2.6); d.scale.setScalar(s * k); d.material.rotation = Math.sin(t * 0.25 + i) * 0.4 + v; d.visible = S.frente < 0.98; });
      palcoB.visible = sBicho.visible = S.bicho > 0.01; if (palcoB.visible) {
        const deitado = m && H < 520, baixo = m && H < 720, x = deitado ? 0.6 : m ? 0.12 : H < 520 ? -0.42 : -0.3, y = deitado ? -0.8 : baixo ? 0.37 : m ? 0.22 : -0.66, s = (deitado ? 1.3 : baixo ? 0.47 : m ? 0.62 : 1.36) * Math.max(0.001, S.bicho); palcoB.position.set(x * hw, y * hh, 0.6); palcoB.scale.setScalar(s); palcoB.rotation.y = g.tubo; sBicho.position.set(x * hw + 0.1, y * hh + 0.04, -0.2); sBicho.scale.set(3 * s, 0.62 * s, 1);
        const al = olhar(r.left + ((x + 1) / 2) * w, r.top + h * 0.45); vB.cao.passo(dt, al); vB.gato.passo(dt, al);
        for (const k in bichos) { const sel = k === estado.pedido.animal; kB[k] = suave(kB[k], sel ? 1 : 0, sel ? 7 : 16, dt); bichos[k].scale.setScalar(Math.max(0.001, kB[k] * tamB[k])); bichos[k].visible = kB[k] > 0.03; } bichos.outro.rotation.y = Math.sin(t * 0.9) * 0.6;
      }
      G.R.clearDepth(); G.R.render(A, camera);
      if (S.k > 0.5 && S.iris < 0.4) { // rótulos presos às camadas
        const base = -TH * 0.56, ys = [hv + hb + hs * 0.5, hv + hb * 0.5, hv * 0.55]; camadas.forEach((c, i) => { v3.set(M.TG.r + 0.02, 0, 0).setY(base + ys[i]); suporte.updateMatrixWorld(); suporte.localToWorld(v3); v3.project(camera); c.style.transform = `translate(${((v3.x + 1) / 2) * w}px,${((1 - v3.y) / 2) * h}px)`; c.style.opacity = lim((S.sep - 0.55 - i * 0.1) * 5, 0, 1) * lim((3.72 - S.pos) * 6, 0, 1); });
      } else camadas.forEach((c) => { c.style.opacity = 0; });
    } else camadas.forEach((c) => { c.style.opacity = 0; });

    if (S.iris > 0.001) {
      const cx = w * (m ? 0.5 : 0.6), cy = h * 0.5, max = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) + 40; uL.tam.value.set(w, h); uL.c.value.set(cx, cy); uL.r.value = S.iris * max; uL.w.value = Math.min(28, S.iris * 200);
      uL.cor.value.lerpVectors(cBorda[0], cBorda[1], S.noite); uL.meio.value.lerpVectors(cMeio[0], cMeio[1], S.noite); B.fog.color.copy(nevoa[0]).lerp(nevoa[1], S.noite);
      G.R.clearStencil(); G.R.render(cL, tela); G.R.clearDepth();
      const vivo = 1 - S.xr, ex = (m ? 0 : 0.42) * hw, ey = m ? 0.02 * hh : 0; mar.visible = esp.visible = vivo > 0.01;
      if (mar.visible) {
        g.soco = Math.max(0, (g.soco ?? 0) - dt * 0.9); const emp = Math.sin((g.soco ?? 0) * Math.PI) * 0.5;
        cels.forEach((c, i) => { let z = ((c.z + S.zc * 13 + t * 0.12) % 17) - 11, x = c.x, y = c.y; const lx = x - ex, ly = y - ey, d = Math.hypot(lx, ly) || 1, livre = (m ? 1.55 : 2.05) + emp + Math.max(0, z) * 0.12 + S.xr * 9; if (d < livre) { x = ex + (lx / d) * (livre + d * 0.25); y = ey + (ly / d) * (livre + d * 0.25); }
          o3.position.set(x + Math.sin(t * c.v + c.a) * 0.08, y + Math.cos(t * c.v * 0.8 + c.b) * 0.08, z); o3.rotation.set(1.5 + Math.sin(t * c.v * 0.5 + c.a) * 0.7, Math.sin(c.b) * 0.5, c.b + t * 0.1); o3.scale.setScalar(c.s * lim((z + 11) / 2, 0, 1) * vivo); o3.updateMatrix(); mar.setMatrixAt(i, o3.matrix); }); mar.instanceMatrix.needsUpdate = true;
        esp.position.set(ex, ey, 0); esp.scale.setScalar((m ? 1.15 : 1.75) * vivo); for (const k in tipos) { const c = tipos[k], a = k === estado.campo; c.scale.setScalar(suave(c.scale.x, a ? 1 : 0.001, a ? 5 : 12, dt)); c.visible = c.scale.x > 0.02; c.rotation.set(Math.sin(t * 0.5) * 0.12, Math.sin(t * 0.36) * 0.22, 0); }
      }
      baseX.visible = S.xr > 0.01; if (baseX.visible) {
        const s = (m ? 0.62 : 1.38) * (0.75 + S.xr * 0.25); baseX.position.set((m ? 0 : 0.36) * hw, (m ? -0.3 : -0.72) * hh - (1 - S.xr) * 3.4, 0); baseX.scale.setScalar(s); baseX.rotation.set(0.13, 0.3 + g.cao + (S.pos - 6.4) * 0.35 * q, 0); disco.rotation.y = -g.cao * 0.2;
        rx.orgaos.forEach((o) => { const sel = o.userData.id === estado.orgao, p = g.perto === o.userData.id; o.mat.emissiveIntensity = suave(o.mat.emissiveIntensity, sel ? 0.75 + Math.sin(t * 3.2) * 0.25 : p ? 0.5 : 0.04, 8, dt); o.mat.color.copy(o.cor).multiplyScalar(sel || p ? 1 : 0.55); });
        baseX.updateMatrixWorld(true); const an = { rins: [-0.32, 1.42, 0], figado: [0.03, 0.86, 0], medula: [-0.94, 0.58, 0], tireoide: [0.96, 1.6, 0] };
        pontos.forEach(({ b, id }) => { v3.set(...an[id]); baseX.localToWorld(v3); v3.project(camera); b.style.transform = `translate(${((v3.x + 1) / 2) * w}px,${((1 - v3.y) / 2) * h}px)`; });
      }
      G.R.render(B, camera);
    }
  }
  return { desenhar, trocar, girarCao: (d) => { g.cv = d * 3.2; g.solto = true; } };
}
