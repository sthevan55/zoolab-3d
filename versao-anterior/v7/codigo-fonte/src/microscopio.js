// O mundo dentro da lente: hemácias, plaquetas e a célula em destaque
import * as T from 'three';
import * as M from './modelos.js';
import { CAMPOS } from './dados.js';
import { G, contraluz, lim, luzPrincipal, preparar, suave } from './base.js';
import { criarFoco, criarVaso } from './fundo.js';
import { S } from './roteiro.js';

export function criarMicroscopio(cena, estado, rnd) {
  cena.environment = G.env; cena.environmentIntensity = 0.42; cena.fog = new T.Fog(0x2b0409, 12, 24); luzPrincipal(cena, [0.6, 0, 0], 4.4, 1.9, G.leve ? 512 : 1024); contraluz(cena, [0.6, 0, 0], 4.2);
  const vaso = criarVaso(), foco = G.leve ? null : criarFoco(), campo = new T.Group(), esp = new T.Group(); cena.add(vaso, campo); campo.add(esp);
  const nuvem = (geo, m, n, tam, id) => {
    const o = new T.InstancedMesh(geo, m, n); o.frustumCulled = false; o.userData.id = id; o.boundingSphere = new T.Sphere(new T.Vector3(), 99); campo.add(o);
    return { o, n, c: Array.from({ length: n }, () => ({ x: (rnd() - 0.5) * 15, y: (rnd() - 0.5) * 9, z: rnd() * 17, a: rnd() * 6.3, b: rnd() * 6.3, v: 0.4 + rnd() * 0.6, s: tam * (0.84 + rnd() * 0.34) })) };
  };
  const mar = nuvem(G.leve ? M.geoHemacia(12, 28) : M.geoHemacia(20, 56), M.matHemacia(), G.leve ? 60 : 104, 1.55, 'hemacia'), plaq = nuvem(M.geoPlaqueta(), M.matPlaqueta(), G.leve ? 26 : 46, 1.35, 'plaqueta');
  const mascara = (raiz) => raiz.traverse((o) => { if (o.material) { o.material.stencilWrite = true; o.material.stencilRef = 1; o.material.stencilFunc = T.EqualStencilFunc; } }); if (!foco) mascara(cena);
  const tipos = {};
  const o3 = new T.Object3D(), g = { soco: 0, muitas: 1 };

  function celulas(q, vivo) {
    const lado = !q.m || q.h < 520, ex = (lado ? 0.42 : 0) * q.hw, ey = lado ? 0 : 0.02 * q.hh; g.soco = Math.max(0, g.soco - q.dt * 0.9);
    const abre = (lado ? 2.05 : 1.55) + Math.sin(g.soco * Math.PI) * 0.22; g.muitas = suave(g.muitas, estado.campo === 'erliquiose' ? 0.25 : 1, 3, q.dt); // na erliquiose as plaquetas costumam cair
    for (const [nv, qtd] of [[mar, 1], [plaq, g.muitas]]) {
      nv.c.forEach((c, i) => { // o fluxo acompanha a rolagem; sozinho, quase não anda
        const z = ((c.z + S.zc * 13 + q.t * 0.045) % 17) - 11, lx = c.x - ex, ly = c.y - ey, d = Math.hypot(lx, ly) || 1, livre = abre + Math.max(0, z) * 0.12; let { x, y } = c;
        if (d < livre) { x = ex + (lx / d) * (livre + d * 0.25); y = ey + (ly / d) * (livre + d * 0.25); }
        o3.position.set(x, y, z); o3.rotation.set(1.5 + Math.sin(c.a) * 0.75 + S.zc * c.v * 0.8, Math.sin(c.b) * 0.6, c.b + S.zc * c.v); o3.scale.setScalar(c.s * lim((z + 11) / 2, 0, 1) * vivo * lim(qtd * nv.n - i, 0, 1)); o3.updateMatrix(); nv.o.setMatrixAt(i, o3.matrix);
      }); nv.o.instanceMatrix.needsUpdate = true;
    }
    esp.position.set(ex, ey, 0); esp.scale.setScalar((lado ? 1.75 : 1.15) * vivo * (1 + Math.sin(g.soco * Math.PI) * 0.03));
    for (const k in tipos) { const c = tipos[k], a = k === estado.campo; c.scale.setScalar(suave(c.scale.x, a ? 1 : 0.001, a ? 4 : 11, q.dt)); c.visible = c.scale.x > 0.02; c.rotation.set(-q.my * 0.16, q.mx * 0.22 + (S.zc - 0.5) * 0.7, 0); }
  }
  return {
    campo,
    /** As malhas esculpidas chegam depois do primeiro quadro: monta uma por vez para não travar */
    montar: [...Object.entries(CAMPOS).map(([k, c]) => () => { const o = M.leucocito(c.cel); o.userData.id = 'celula'; o.scale.setScalar(k === estado.campo ? 1 : 0.001); if (!foco) mascara(o); esp.add(o); tipos[k] = o; })],
    socar() { g.soco = 1; }, menos() { mar.o.count = Math.floor(mar.n * 0.6); plaq.o.count = Math.floor(plaq.n * 0.6); if (foco) foco.fraco = true; },
    desenhar(q, perto, camera) {
      const u = vaso.material.uniforms; u.tam.value.set(q.w, q.h); u.foco.value.set(q.m && q.h > 520 ? 0 : 0.4, 0); u.f.value = S.zc * 1.6;
      celulas(q, 1);
      if (foco) foco.desenhar(cena, camera, q.w, q.h, foco.fraco ? 0 : 1); else G.R.render(cena, camera);
    },
    descansar() { foco?.soltar(); },
    aquecer: (camera) => (foco ? foco.aquecer(cena, camera) : preparar(cena, camera)),
  };
}
