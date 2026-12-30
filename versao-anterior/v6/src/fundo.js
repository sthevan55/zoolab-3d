// Fundo de estúdio, lente do microscópio e foco com profundidade de campo
import * as T from 'three';
import { G, preparar } from './base.js';
import { RUIDO } from './materiais.js';
export const quad = new T.PlaneGeometry(2, 2), telaCheia = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const vert = 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,1.,1.); }', LINEAR = 'vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }';
export const corVec = (h) => { const n = parseInt(h.slice(1), 16); return new T.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };

/** Fundo infinito creme com luz de estúdio. É uma malha da própria cena, para aparecer refratada no vidro. */
export function criarCenario(a) {
  const u = { tam: { value: new T.Vector2(1, 1) }, foco: { value: new T.Vector2() }, forca: { value: 1 }, chao: { value: 1 }, fundo: { value: corVec(a.fundo) }, c1: { value: corVec(a.cor) }, c3: { value: corVec(a.claro) } };
  const m = new T.Mesh(quad, new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: vert, fragmentShader: `uniform vec2 tam,foco; uniform float forca,chao; uniform vec3 fundo,c1,c3; varying vec2 u; ${LINEAR}
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), f=p-foco*vec2(e,1.); vec3 creme=mix(vec3(.992,.973,.945),fundo,.25), q=creme;
      q*=1.-.055*smoothstep(.1,1.3,p.y)-.04*smoothstep(.2,1.5,abs(p.x)/max(e,.6));
      q=mix(q,c3,(.24*exp(-dot(f,f)*1.1)+.05*exp(-dot(f,f)*.3))*forca); q=mix(q,vec3(1.,.995,.985),.42*exp(-dot(f-vec2(-.1,.16),f-vec2(-.1,.16))*2.6)*forca);
      float y=p.y+.62; q*=1.-.06*chao*exp(-y*y/.03); q=mix(q,creme*1.012,.55*chao*smoothstep(.0,-.42,y)); q=mix(q,mix(q,c1,.1),chao*forca*exp(-pow((p.y+.86)/.16,2.)-pow(f.x/.7,2.)));
      float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(lin(min(q,1.))+g*.006,1.);
      #include <colorspace_fragment>
    }` }));
  m.frustumCulled = false; m.renderOrder = -10; m.raycast = () => {}; return Object.assign(m, { u });
}

/** Lente: um disco que abre a máscara (stencil) e um aro de metal usinado */
export function criarLente() {
  const u = { tam: { value: new T.Vector2(1, 1) }, c: { value: new T.Vector2() }, r: { value: 0 }, w: { value: 0 } }, c = new T.Scene();
  const parte = (aro, frag) => { const m = new T.Mesh(quad, new T.ShaderMaterial({ uniforms: u, vertexShader: vert, depthTest: false, depthWrite: false, transparent: true, colorWrite: aro, stencilWrite: !aro, stencilRef: 1, stencilFunc: T.AlwaysStencilFunc, stencilZPass: T.ReplaceStencilOp, fragmentShader: 'uniform vec2 tam,c; uniform float r,w; varying vec2 u; void main(){ vec2 p=u*tam-c; float d=length(p); ' + frag + ' }' })); m.renderOrder = aro ? 0 : 1; c.add(m); };
  parte(true, 'float a=smoothstep(r+w,r+w-1.5,d), s=.34*exp(-pow((d-r-w*1.1)/(w*1.1),2.)); float k=clamp((d-r)/max(w,.001),0.,1.), an=atan(p.y,p.x); float usin=.5+.5*sin(an*220.); vec3 q=mix(vec3(.03,.034,.038),vec3(.2,.215,.225),sin(k*3.1416)); float br=pow(max(cos(an-2.3),0.),6.)+.6*pow(max(cos(an+.7),0.),10.)+.3*pow(max(cos(an-.6),0.),14.); q+=vec3(.95,.97,1.)*br*(exp(-pow((k-.78)/.07,2.))+.55*exp(-pow((k-.34)/.12,2.))*(.7+.3*usin)); q*=1.-.75*exp(-pow((k-.56)/.035,2.)); gl_FragColor=vec4(mix(vec3(.05,.03,.04),q,a),max(a,s*smoothstep(r+w*3.2,r+w,d)));');
  parte(false, 'if(d>r) discard; gl_FragColor=vec4(1.);');
  return { u, desenhar: () => { G.R.clearStencil(); G.R.render(c, telaCheia); G.R.clearDepth(); } };
}

/** O que se vê atrás das células: vaso com fluxo desfocado, que escurece para o raio X */
export function criarVaso() {
  const u = { tam: { value: new T.Vector2(1, 1) }, foco: { value: new T.Vector2(0.4, 0) }, f: { value: 0 }, noite: { value: 0 } };
  const m = new T.Mesh(quad, new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: vert, fragmentShader: `uniform vec2 tam,foco; uniform float f,noite; varying vec2 u; ${LINEAR}${RUIDO}
    float disco(vec2 p,float e,float s){ vec2 i=floor(p*e),q=fract(p*e)-.5; float h=hz(vec3(i,s)); vec2 o=vec2(hz(vec3(i,s+3.)),hz(vec3(i,s+7.)))-.5; float R=.12+.2*h; return smoothstep(R,R*.72,length(q-o*.5))*step(.62,h)*(.35+.65*h); }
    void main(){ float e=tam.x/tam.y; vec2 p=(u*2.-1.)*vec2(e,1.), g=p-foco*vec2(e,1.); vec2 w=mat2(.92,.39,-.39,.92)*p;
      float n=fbz(vec3(w.x*.55-f*1.1,w.y*2.1,f*.5)), n2=fbz(vec3(w.x*1.1-f*1.9,w.y*3.6+4.,2.)); float luz=exp(-dot(g,g)*.55);
      vec3 v=mix(vec3(.13,.012,.024),vec3(.43,.035,.06),luz*.9+.35*(n-.4)); v+=vec3(.42,.07,.06)*pow(max(n2-.42,0.)*2.2,2.)*(.35+luz); v+=vec3(.5,.13,.1)*(disco(w+vec2(-f*.6,0.),1.5,1.)+.6*disco(w*1.7+vec2(-f*.9,3.),1.7,5.))*.16; v*=1.-.45*smoothstep(.6,2.,length(p/vec2(max(e,.8),1.)));
      vec3 x=mix(vec3(.006,.012,.026),vec3(.03,.075,.14),exp(-dot(g,g)*.9)); x*=1.+.12*(n-.5);
      gl_FragColor=vec4(lin(clamp(mix(v,x,noite),0.,1.)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` }));
  m.frustumCulled = false; m.renderOrder = -10; m.raycast = () => {}; return Object.assign(m, { u });
}

/** Profundidade de campo: desenha a cena à parte e desfoca conforme a distância do plano focal */
export function criarFoco() {
  const dt = new T.DepthTexture(1, 1), rt = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 2, depthTexture: dt, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter }), N = 30;
  const u = { cor: { value: rt.texture }, prof: { value: dt }, px: { value: new T.Vector2() }, np: { value: new T.Vector2() }, foco: { value: 12 }, raio: { value: 14 } }, c = new T.Scene();
  c.add(new T.Mesh(quad, new T.ShaderMaterial({ uniforms: u, vertexShader: vert, depthTest: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: T.EqualStencilFunc, fragmentShader: `uniform sampler2D cor,prof; uniform vec2 px,np; uniform float foco,raio; varying vec2 u;
    float circ(vec2 q,out float z){ float d=texture2D(prof,q).x; if(d>.99999){ z=1e3; return 0.; } z=np.x*np.y/(np.y-d*(np.y-np.x)); return clamp((abs(z-foco)-.7)/z*3.4,0.,1.)*raio; }
    void main(){ float z0; float c0=circ(u,z0); vec3 s=texture2D(cor,u).rgb; float w=1., nivel=log2(max(1.,raio*.26));
      for(int i=1;i<${N};i++){ float a=float(i)*2.39996, r=sqrt(float(i)/${N}.)*raio; vec2 q=u+vec2(cos(a),sin(a))*r*px; float z; float k=circ(q,z); if(z>z0) k=min(k,c0*2.); float p=smoothstep(r-1.5,r+1.5,k); if(k<.01&&c0<.01) p=0.; vec3 m=textureLod(cor,q,nivel).rgb; p*=1.+.8*max(max(m.r,m.g),m.b); s+=m*p; w+=p; }
      gl_FragColor=vec4(s/w,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })));
  return { u, desenhar(cena, cam, w, h, forca) {
    const R = G.R, k = Math.min(R.getPixelRatio(), 1), W = Math.round(w * k), H = Math.round(h * k); if (rt.width !== W || rt.height !== H) rt.setSize(W, H); u.px.value.set(1 / W, 1 / H); u.np.value.set(cam.near, cam.far); u.raio.value = 11 * k * forca * Math.min(1, h / 820 + 0.2);
    R.setRenderTarget(rt); R.clear(); R.render(cena, cam); R.setRenderTarget(null); R.render(c, telaCheia);
  }, aquecer: (cena, cam) => Promise.all([preparar(cena, cam, { refletida: true, direta: false }), preparar(c, telaCheia)]), soltar() { if (rt.width > 1) { rt.dispose(); rt.setSize(1, 1); } } };
}

/** Hemácia desfocada do primeiro plano: desenhada uma vez e borrada */
export function celulasDesfocadas(cena, geo, material) {
  const rt = new T.WebGLRenderTarget(256, 256, { samples: 4 }), c = new T.Scene(), k = new T.PerspectiveCamera(30, 1, 0.1, 10), lista = []; c.environment = G.env; k.position.z = 1.75;
  const l = new T.DirectionalLight(0xffffff, 2.4), l2 = new T.DirectionalLight(0xffc9b8, 3), h = new T.Mesh(geo, material); l.position.set(-1, 2, 2); l2.position.set(2, 1, -2); c.add(l, l2, h);
  [[1.1, 0.2, 0.3], [0.7, 0, -0.6], [1.35, 0.3, 0]].forEach((r, i) => {
    h.rotation.set(...r); G.R.setRenderTarget(rt); G.R.setClearColor(0, 0); G.R.clear(); G.R.render(c, k); const px = new Uint8Array(256 * 256 * 4); G.R.readRenderTargetPixels(rt, 0, 0, 256, 256, px); G.R.setRenderTarget(null);
    const a = document.createElement('canvas'); a.width = a.height = 256; const im = new ImageData(new Uint8ClampedArray(px), 256, 256); for (let q = 0; q < im.data.length; q += 4) { const al = im.data[q + 3] / 255 || 1; for (let w = 0; w < 3; w++) im.data[q + w] = 255 * Math.pow(Math.min(1, im.data[q + w] / 255 / al), 1 / 2.2); }
    a.getContext('2d').putImageData(im, 0, 0); let org = a; for (const n of [96, 40, 20, 40, 80, 160]) { const b = document.createElement('canvas'); b.width = b.height = n; const x = b.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(org, 0, 0, n, n); org = b; }
    const tx = new T.CanvasTexture(org); tx.colorSpace = T.SRGBColorSpace; const sp = new T.Sprite(new T.SpriteMaterial({ map: tx, depthTest: false, depthWrite: false, toneMapped: false })); sp.renderOrder = 20 + i; sp.raycast = () => {}; cena.add(sp); lista.push(sp);
  });
  rt.dispose(); return lista;
}
