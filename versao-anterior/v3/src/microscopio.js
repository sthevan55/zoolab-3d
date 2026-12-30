// O mundo dentro da lente: hemácias, plaquetas, célula em destaque e o cão em raio X
import * as T from 'three';
import * as M from './modelos.js';
import { CAMPOS } from './dados.js';
import { $$, G, calmo, lim, luzPrincipal, suave } from './base.js';
import { S } from './roteiro.js';

const LIMITE = 2.85; // giro máximo do cão para cada lado, em radianos
export function criarMicroscopio(cena, estado, rnd, matCelula) {
  cena.environment = G.env; cena.environmentIntensity = 0.8; cena.fog = new T.Fog(0x8f1128, 11, 22); luzPrincipal(cena, [0.6, 0, 0], 4.4, 2.3, G.leve ? 512 : 1024);
  const campo = new T.Group(), esp = new T.Group(), baseX = new T.Group(); cena.add(campo, baseX); campo.add(esp);
  const nuvem = (geo, m, n, tam, id) => {
    const o = new T.InstancedMesh(geo, m, n); o.frustumCulled = false; o.userData.id = id; o.boundingSphere = new T.Sphere(new T.Vector3(), 99); campo.add(o);
    return { o, n, c: Array.from({ length: n }, () => ({ x: (rnd() - 0.5) * 15, y: (rnd() - 0.5) * 9, z: rnd() * 17, a: rnd() * 6.3, b: rnd() * 6.3, v: 0.4 + rnd() * 0.6, s: tam * (0.8 + rnd() * 0.45) })) };
  };
  const mar = nuvem(M.geoHemacia(13, 28), matCelula, G.leve ? 72 : 120, 1.45, 'hemacia'), plaq = nuvem(M.geoPlaqueta(), M.mat(0xc48be0, { roughness: 0.42, clearcoat: 0.3 }), G.leve ? 30 : 54, 1.5, 'plaqueta');
  const tipos = Object.fromEntries(Object.entries(CAMPOS).map(([k, c]) => { const o = M.leucocito(c.cel); o.userData.id = 'celula'; o.scale.setScalar(k === estado.campo ? 1 : 0.001); esp.add(o); return [k, o]; }));
  const rx = M.caoRaioX(), disco = M.mostrador(); baseX.add(rx, disco);
  cena.traverse((o) => { if (o.material) { o.material.stencilWrite = true; o.material.stencilRef = 1; o.material.stencilFunc = T.EqualStencilFunc; } });

  const pontos = $$('.marcas [data-orgao]').map((b) => ({ b, id: b.dataset.orgao })), ancora = { rins: [-0.32, 1.42, 0], figado: [0.03, 0.86, 0], medula: [-0.94, 0.58, 0], tireoide: [0.96, 1.6, 0] };
  const o3 = new T.Object3D(), v = new T.Vector3(), g = { cao: 0, v: 0, solto: true, soco: 0, muitas: 1 };

  function celulas(q, vivo) {
    const lado = !q.m || q.h < 520, ex = (lado ? 0.42 : 0) * q.hw, ey = lado ? 0 : 0.02 * q.hh; g.soco = Math.max(0, g.soco - q.dt * 0.9);
    const abre = (lado ? 2.05 : 1.55) + Math.sin(g.soco * Math.PI) * 0.5 + S.xr * 9; g.muitas = suave(g.muitas, estado.campo === 'erliquiose' ? 0.25 : 1, 3, q.dt); // na erliquiose as plaquetas costumam cair
    for (const [nv, qtd] of [[mar, 1], [plaq, g.muitas]]) {
      nv.c.forEach((c, i) => {
        const z = ((c.z + S.zc * 13 + q.t * 0.12) % 17) - 11, lx = c.x - ex, ly = c.y - ey, d = Math.hypot(lx, ly) || 1, livre = abre + Math.max(0, z) * 0.12; let { x, y } = c;
        if (d < livre) { x = ex + (lx / d) * (livre + d * 0.25); y = ey + (ly / d) * (livre + d * 0.25); }
        o3.position.set(x + Math.sin(q.t * c.v + c.a) * 0.08, y + Math.cos(q.t * c.v * 0.8 + c.b) * 0.08, z); o3.rotation.set(1.5 + Math.sin(q.t * c.v * 0.5 + c.a) * 0.7, Math.sin(c.b) * 0.5, c.b + q.t * 0.1);
        o3.scale.setScalar(c.s * lim((z + 11) / 2, 0, 1) * vivo * lim(qtd * nv.n - i, 0, 1)); o3.updateMatrix(); nv.o.setMatrixAt(i, o3.matrix);
      }); nv.o.instanceMatrix.needsUpdate = true;
    }
    esp.position.set(ex, ey, 0); esp.scale.setScalar((lado ? 1.75 : 1.15) * vivo * (1 + Math.sin(g.soco * Math.PI) * 0.08));
    for (const k in tipos) { const c = tipos[k], a = k === estado.campo; c.scale.setScalar(suave(c.scale.x, a ? 1 : 0.001, a ? 5 : 12, q.dt)); c.visible = c.scale.x > 0.02; c.rotation.set(Math.sin(q.t * 0.5) * 0.12, Math.sin(q.t * 0.36) * 0.22, 0); }
  }
  function cao(q, perto, camera) {
    const [x, y, tam] = !q.m ? [0.36, -0.72, 1.38] : q.h < 520 ? [0.24, -0.66, 1.2] : q.h < 700 ? [0, -0.1, 0.5] : [0, -0.2, 0.45 * q.hw]; // computador, celular deitado, pequeno e comum
    baseX.position.set(x * q.hw, y * q.hh - (1 - S.xr) * 3.4, 0); baseX.scale.setScalar(tam * (0.75 + S.xr * 0.25)); baseX.rotation.set(0.13, 0.3 + g.cao + (S.pos - 9.1) * 0.35 * q.mov, 0); disco.rotation.y = -g.cao * 0.2;
    rx.orgaos.forEach((o) => { const sel = o.userData.id === estado.orgao, p = perto === o.userData.id; o.mat.emissiveIntensity = suave(o.mat.emissiveIntensity, sel ? 0.75 + Math.sin(q.t * 3.2) * 0.25 : p ? 0.5 : 0.04, 8, q.dt); o.mat.color.copy(o.cor).multiplyScalar(sel || p ? 1 : 0.55); });
    baseX.updateMatrixWorld(true); pontos.forEach(({ b, id }) => { v.set(...ancora[id]); baseX.localToWorld(v).project(camera); b.style.transform = `translate(${((v.x + 1) / 2) * q.w}px,${((1 - v.y) / 2) * q.h}px)`; });
  }
  return {
    orgaos: rx, campo,
    arrastar(d) { g.solto = false; const alem = Math.abs(g.cao) - LIMITE; g.cao += alem > 0 && Math.sign(d) === Math.sign(g.cao) ? d / (1 + alem * 9) : d; g.v = 0; }, // depois do limite, o arraste endurece
    soltar(x) { g.solto = true; g.v = lim(x, -4, 4); },
    socar() { g.soco = 1; },
    menos() { mar.o.count = Math.floor(mar.n * 0.55); plaq.o.count = Math.floor(plaq.n * 0.55); },
    desenhar(q, perto, camera) {
      if (g.solto) { g.cao += g.v * q.dt; g.v *= Math.exp(-2.6 * q.dt); const l = lim(g.cao, -LIMITE, LIMITE); if (l !== g.cao) { g.cao = calmo.matches ? l : suave(g.cao, l, 9, q.dt); g.v *= 0.8; } }
      const vivo = 1 - S.xr; campo.visible = vivo > 0.01; baseX.visible = S.xr > 0.01; if (campo.visible) celulas(q, vivo); if (baseX.visible) cao(q, perto, camera);
    },
  };
}
