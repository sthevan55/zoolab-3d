// Fundo de fitas coloridas, lente circular e células desfocadas do primeiro plano
import * as T from 'three';
import { G } from './base.js';
export const quad = new T.PlaneGeometry(2, 2), telaCheia = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const vert = 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }';
export const corVec = (h) => { const n = parseInt(h.slice(1), 16); return new T.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };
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
export function criarFitas(a) {
  const u = { tam: { value: new T.Vector2(1, 1) }, t: { value: 0 }, f: { value: 0 }, forca: { value: 1 }, fundo: { value: corVec(a.fundo) }, c1: { value: corVec(a.cor) }, c2: { value: corVec(a.escuro) }, c3: { value: corVec(a.claro) } }, c = new T.Scene();
  c.add(new T.Mesh(quad, new T.ShaderMaterial({ uniforms: u, vertexShader: vert, fragmentShader: FITAS, depthTest: false, depthWrite: false })));
  return { u, desenhar: () => G.R.render(c, telaCheia) };
}
/** Lente: um disco que abre a máscara (stencil) e um aro de metal com brilho */
export function criarLente() {
  const u = { tam: { value: new T.Vector2(1, 1) }, c: { value: new T.Vector2() }, r: { value: 0 }, w: { value: 0 }, cor: { value: new T.Vector3() }, meio: { value: new T.Vector3() } }, c = new T.Scene();
  const parte = (aro, frag) => { const m = new T.Mesh(quad, new T.ShaderMaterial({ uniforms: u, vertexShader: vert, depthTest: false, depthWrite: false, transparent: true, stencilWrite: !aro, stencilRef: 1, stencilFunc: T.AlwaysStencilFunc, stencilZPass: T.ReplaceStencilOp, fragmentShader: 'uniform vec2 tam,c; uniform float r,w; uniform vec3 cor,meio; varying vec2 u; void main(){ vec2 p=u*tam-c; float d=length(p); ' + frag + ' }' })); m.renderOrder = aro ? 0 : 1; c.add(m); };
  parte(true, 'float a=smoothstep(r+w,r+w-1.5,d), s=.38*exp(-pow((d-r-w*1.05)/(w*.9),2.)); float k=clamp((d-r)/max(w,.001),0.,1.), l=dot(p/max(d,.001),normalize(vec2(-.6,.8))); vec3 q=mix(vec3(.06,.075,.085),vec3(.27,.31,.33),sin(k*3.1416)); q+=vec3(.75)*pow(max(l,0.),5.)*exp(-pow((k-.42)/.16,2.)); q+=vec3(.3)*pow(max(-l,0.),7.)*exp(-pow((k-.65)/.14,2.)); gl_FragColor=vec4(mix(vec3(.05,.03,.05),q,a),max(a,s*smoothstep(r+w*3.,r+w,d)));');
  parte(false, 'if(d>r) discard; gl_FragColor=vec4(mix(meio,cor,smoothstep(0.,.75*max(tam.x,tam.y),length(u*tam-vec2(tam.x*.68,tam.y*.5)))),1.);');
  return { u, desenhar: () => { G.R.clearStencil(); G.R.render(c, telaCheia); G.R.clearDepth(); } };
}
/* A hemácia é desenhada pequena e ampliada, o que já a desfoca */
export function celulasDesfocadas(cena, geo, material) {
  const desfocadas = [];
    const rt = new T.WebGLRenderTarget(256, 256, { samples: 4 }), c = new T.Scene(), k = new T.PerspectiveCamera(30, 1, 0.1, 10); c.environment = G.env; k.position.z = 1.55;
    const l = new T.DirectionalLight(0xffffff, 2.4); l.position.set(-1, 2, 2); const h = new T.Mesh(geo, material); c.add(l, h);
    [[1.1, 0.2, 0.3], [0.7, 0, -0.6], [1.35, 0.3, 0]].forEach((r, i) => {
      h.rotation.set(...r); G.R.setRenderTarget(rt); G.R.setClearColor(0, 0); G.R.clear(); G.R.render(c, k); const px = new Uint8Array(256 * 256 * 4); G.R.readRenderTargetPixels(rt, 0, 0, 256, 256, px); G.R.setRenderTarget(null);
      const a = document.createElement('canvas'); a.width = a.height = 256; const im = new ImageData(new Uint8ClampedArray(px), 256, 256);
      for (let q = 0; q < im.data.length; q += 4) { const al = im.data[q + 3] / 255 || 1; for (let w = 0; w < 3; w++) im.data[q + w] = 255 * Math.pow(Math.min(1, im.data[q + w] / 255 / al), 1 / 2.2); }
      a.getContext('2d').putImageData(im, 0, 0); let org = a;
      for (const n of [96, 40, 22, 44, 88, 176]) { const b = document.createElement('canvas'); b.width = b.height = n; const x = b.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(org, 0, 0, n, n); org = b; }
      const tx = new T.CanvasTexture(org); tx.colorSpace = T.SRGBColorSpace; const sp = new T.Sprite(new T.SpriteMaterial({ map: tx, depthTest: false, depthWrite: false, toneMapped: false })); sp.renderOrder = 20 + i; cena.add(sp); desfocadas.push(sp);
    });
    rt.dispose(); return desfocadas;
}
