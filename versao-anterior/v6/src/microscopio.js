// O mundo dentro da lente: hemácias, plaquetas, célula em destaque e o cão em raio X
import * as T from 'three';
import * as M from './modelos.js';
import { caoRaioX, poseCao } from './bichos.js';
import { CAMPOS } from './dados.js';
import { $$, G, calmo, contraluz, elastico, lim, luzPrincipal, mola, preparar, suave } from './base.js';
import { criarFoco, criarVaso } from './fundo.js';
import { S } from './roteiro.js';

const LIMITE = 2.7; // giro máximo do cão para cada lado, em radianos
export function criarMicroscopio(cena, estado, rnd) {
  cena.environment = G.env; cena.environmentIntensity = 0.42; cena.fog = new T.Fog(0x2b0409, 12, 24); luzPrincipal(cena, [0.6, 0, 0], 4.4, 1.9, G.leve ? 512 : 1024); contraluz(cena, [0.6, 0, 0], 4.2);
  const vaso = criarVaso(), foco = G.leve ? null : criarFoco(), campo = new T.Group(), esp = new T.Group(), baseX = new T.Group(); cena.add(vaso, campo, baseX); campo.add(esp);
  const nuvem = (geo, m, n, tam, id) => {
    const o = new T.InstancedMesh(geo, m, n); o.frustumCulled = false; o.userData.id = id; o.boundingSphere = new T.Sphere(new T.Vector3(), 99); campo.add(o);
    return { o, n, c: Array.from({ length: n }, () => ({ x: (rnd() - 0.5) * 15, y: (rnd() - 0.5) * 9, z: rnd() * 17, a: rnd() * 6.3, b: rnd() * 6.3, v: 0.4 + rnd() * 0.6, s: tam * (0.84 + rnd() * 0.34) })) };
  };
  const mar = nuvem(G.leve ? M.geoHemacia(12, 28) : M.geoHemacia(20, 56), M.matHemacia(), G.leve ? 60 : 104, 1.55, 'hemacia'), plaq = nuvem(M.geoPlaqueta(), M.matPlaqueta(), G.leve ? 26 : 46, 1.35, 'plaqueta');
  const mascara = (raiz) => raiz.traverse((o) => { if (o.material) { o.material.stencilWrite = true; o.material.stencilRef = 1; o.material.stencilFunc = T.EqualStencilFunc; } }); if (!foco) mascara(cena);
  let tipos = {}, rx = null; const pontos = $$('.marcas [data-orgao]').map((b) => ({ b, id: b.dataset.orgao })), ancora = { rins: [-0.3, 1.43, 0], figado: [0.04, 0.85, 0], medula: [-0.62, 0.62, 0], tireoide: poseCao([0.98, 1.56, 0]) };
  const o3 = new T.Object3D(), v = new T.Vector3(), giro = mola(1.7, 1), g = { solto: true, soco: 0, muitas: 1 };

  function celulas(q, vivo) {
    const lado = !q.m || q.h < 520, ex = (lado ? 0.42 : 0) * q.hw, ey = lado ? 0 : 0.02 * q.hh; g.soco = Math.max(0, g.soco - q.dt * 0.9);
    const abre = (lado ? 2.05 : 1.55) + Math.sin(g.soco * Math.PI) * 0.22 + S.xr * 9; g.muitas = suave(g.muitas, estado.campo === 'erliquiose' ? 0.25 : 1, 3, q.dt); // na erliquiose as plaquetas costumam cair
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
  function cao(q, perto, camera) {
    const [x, y, tam] = !q.m ? [0.37, -0.8, 1.62] : q.h < 520 ? [0.24, -0.72, 1.24] : q.h < 700 ? [0, -0.1, 0.54] : [0, -0.2, 0.48 * q.hw], s = 1 - (1 - S.xr) ** 2; // computador, celular deitado, pequeno e comum
    baseX.position.set(x * q.hw, y * q.hh, 0); baseX.scale.setScalar(tam * (0.94 + s * 0.06)); baseX.rotation.set(0.1 + q.my * 0.03, 0.3 + giro.x + (S.pos - 9.1) * 0.35 * q.mov + q.mx * 0.08, 0);
    rx.revelar(s); rx.orgaos.forEach((o) => { const sel = o.userData.id === estado.orgao, p = perto === o.userData.id, f = o.mat.uniforms.forca; o.f = suave(o.f ?? 0.4, sel ? 1.15 : p ? 0.85 : 0.42, 7, q.dt); f.value = o.f * s; });
    baseX.updateMatrixWorld(true); pontos.forEach(({ b, id }) => { v.set(...ancora[id]); baseX.localToWorld(v).project(camera); b.style.transform = `translate(${Math.round(((v.x + 1) / 2) * q.w)}px,${Math.round(((1 - v.y) / 2) * q.h)}px)`; });
  }
  return {
    get orgaos() { return rx ?? baseX; }, campo,
    /** As malhas esculpidas chegam depois do primeiro quadro: monta uma por vez para não travar */
    montar: [...Object.entries(CAMPOS).map(([k, c]) => () => { const o = M.leucocito(c.cel); o.userData.id = 'celula'; o.scale.setScalar(k === estado.campo ? 1 : 0.001); if (!foco) mascara(o); esp.add(o); tipos[k] = o; }), () => { rx = caoRaioX(); if (!foco) mascara(rx); baseX.add(rx); }],
    arrastar(d) { g.solto = false; elastico(giro, d, LIMITE); }, soltar(x) { g.solto = true; giro.v = lim(x, -4, 4); g.pousa = lim(giro.x + giro.v * 0.55, -LIMITE + 0.2, LIMITE - 0.2); },
    socar() { g.soco = 1; }, menos() { mar.o.count = Math.floor(mar.n * 0.6); plaq.o.count = Math.floor(plaq.n * 0.6); if (foco) foco.fraco = true; },
    desenhar(q, perto, camera) {
      if (g.solto) giro.passo(g.pousa ?? 0, q.dt); if (S.xr < 0.02) g.pousa = 0; const vivo = 1 - S.xr, u = vaso.material.uniforms; u.tam.value.set(q.w, q.h); u.foco.value.set(q.m && q.h > 520 ? 0 : 0.4, 0); u.f.value = S.zc * 1.6; u.noite.value = S.noite;
      campo.visible = vivo > 0.01; baseX.visible = S.xr > 0.01 && !!rx; if (campo.visible) celulas(q, vivo); if (baseX.visible) cao(q, perto, camera);
      if (foco) foco.desenhar(cena, camera, q.w, q.h, foco.fraco ? 0 : vivo); else G.R.render(cena, camera);
    },
    descansar() { foco?.soltar(); },
    aquecer: (camera) => (foco ? foco.aquecer(cena, camera) : preparar(cena, camera)),
  };
}
