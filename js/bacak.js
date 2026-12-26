// Bacaklar ve ayakkabilar: iki kemikli ters kinematik
import { THREE, mk, golgeVer, kis, kar, yakl } from './temel.js';
const L1 = .47, L2 = .455, v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0);
export class Bacaklar {
  constructor(sahne) {
    const P = [], N = [], C = [], B = [], I = [], n = 14; const boru = (kes, bn, renk) => { const o = P.length / 3; kes.forEach(([x, y, z, rx, rz], i) => { for (let j = 0; j < n; j++) { const t = j / n * 6.2832, cs = Math.cos(t), sn = Math.sin(t); P.push(x + cs * rx, y, z + sn * rz); N.push(cs, 0, sn); C.push(...renk(i, t)); B.push(bn); } if (i) for (let j = 0; j < n; j++) { const q = o + (i - 1) * n, r = (j + 1) % n; I.push(q + j, q + r, q + n + r, q + j, q + n + r, q + n + j); } }); };
    const ten = () => [.93, .90, .99], mor = [.33, .13, .82];
    for (const s of [0, 3]) {
      boru([[0, 0, 0, .075, .078], [0, -.12, .004, .070, .072], [0, -.30, .006, .056, .058], [0, -.47, .008, .046, .049]], s, ten); boru([[0, .02, .008, .046, .049], [0, -.06, -.004, .044, .049], [0, -.15, -.010, .044, .050], [0, -.28, -.004, .034, .036], [0, -.40, 0, .026, .030], [0, -.47, 0, .027, .032]], s + 1, ten);
      // ayakkabi: z boyunca kesitler [z, yari en, alt, ust]
      const k = [[-.060, .004, -.020, .010], [-.056, .024, -.044, .030], [-.036, .031, -.052, .046], [-.006, .033, -.052, .040], [.030, .033, -.056, .012], [.070, .038, -.060, .000], [.110, .038, -.062, -.012], [.142, .029, -.062, -.026], [.164, .014, -.060, -.040], [.172, .003, -.056, -.050]], o = P.length / 3, m = 12;
      k.forEach(([z, e, y0, y1], i) => { for (let j = 0; j < m; j++) { const t = j / m * 6.2832, cs = Math.cos(t), sn = Math.sin(t), al = sn < 0 ? Math.max(sn, -.72) / .72 : sn; P.push(cs * e, (y0 + y1) / 2 + al * (y1 - y0) / 2, z); N.push(cs, sn, z > .12 ? .6 : 0); C.push(...(sn < -.75 ? [.80, .66, .42] : mor)); B.push(s + 2); } if (i) for (let j = 0; j < m; j++) { const q = o + (i - 1) * m, r = (j + 1) % m; I.push(q + j, q + m + r, q + r, q + j, q + m + j, q + m + r); } });
      { const q = P.length / 3; [[-.046, .017], [-.046, .010], [-.040, .009]].forEach(([z, e], i) => { const y = [-.040, -.070, -.078][i]; for (let j = 0; j < 8; j++) { const t = j / 8 * 6.2832; P.push(Math.cos(t) * e, y, z + Math.sin(t) * e); N.push(Math.cos(t), 0, Math.sin(t)); C.push(.80, .66, .42); B.push(s + 2); } if (i) for (let j = 0; j < 8; j++) { const w = q + (i - 1) * 8, r = (j + 1) % 8; I.push(w + j, w + r, w + 8 + r, w + j, w + 8 + r, w + 8 + j); } }); }
      for (let p = 0; p < 5; p++) { const t = p / 5 * 6.2832, q = P.length / 3; for (const [x, y] of [[0, 0], [.012, -.007], [.021, 0], [.012, .007]]) { const xx = Math.cos(t) * x - Math.sin(t) * y, yy = Math.sin(t) * x + Math.cos(t) * y; P.push(xx, .004 + yy * .35, .066 + yy); N.push(0, .9, .4); C.push(1, .80, .52); B.push(s + 2); } I.push(q, q + 1, q + 2, q, q + 2, q + 3); }
    }
    const g = new THREE.BufferGeometry(); for (const [k, d, z] of [['position', P, 3], ['normal', N, 3], ['renk', C, 3], ['kem', B, 1]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(d), z)); g.setIndex(I); this.B = Array.from({ length: 6 }, () => new THREE.Matrix4()); this.u = { uB: { value: this.B } };
    const vs = `attribute vec3 renk; attribute float kem; uniform mat4 uB[6]; varying vec3 w, n, c; varying float yy; void main(){ mat4 m = uB[int(kem+.5)]; vec4 q0 = m*vec4(position, 1.); yy = q0.y; vec4 q = modelMatrix*q0; w = q.xyz; n = mat3(modelMatrix)*(mat3(m)*normal); c = renk; gl_Position = projectionMatrix*viewMatrix*q; }`;
    this.m = new THREE.Mesh(g, mk(vs, `varying vec3 w, n, c; varying float yy; void main(){ if(yy > .34) discard; vec3 N = normalize(n), V = normalize(uCam-w); if(dot(N, V) < 0.) N = -N; float sh = golge(w+N*.02); vec3 a = c*c; vec3 o = isikla(a, N, w, .85, .3, sh); vec3 H = normalize(uGun+V); float sat1 = step(c.r, .6); o += mix(a, vec3(1.), .4)*uGunR*pow(sat(dot(N, H)), 40.)*.35*sh*(.25+sat1); o += mix(a, vec3(1., .8, 1.), .4)*pow(1.-sat(dot(N, V)), 3.)*.25; gl_FragColor = vec4(sisle(o, w), 1.); }`, { u: this.u, side: THREE.DoubleSide })); this.m.frustumCulled = false; this.m.matrixAutoUpdate = false; this.m.renderOrder = 1; golgeVer(this.m, mk(vs, 'varying float yy; void main(){ if(yy > .34) discard; gl_FragColor = vec4(1.); }', { u: this.u, side: THREE.DoubleSide })); sahne.add(this.m);
    this.h = [0, 1].map(i => ({ p: new THREE.Vector3((i ? 1 : -1) * .06, .08, 0), eg: 0, diz: new THREE.Vector3() }));
  }
  // hedefler prenses uzayinda: s.mod yer/hava, s.adim evre, s.hiz, s.egimY yamac
  guncelle(dt, s, K0, M, t) {
    const hz = s.hiz, yr = s.yer; for (let i = 0; i < 2; i++) {
      const y = i ? 1 : -1, h = this.h[i]; let x, yy, z, eg; if (yr > .5) {
        const g = kis(hz / 1.2), kos = kis((hz - 3.2) / 3), A = kar(.20, .31, kos) * g, f = ((s.adim + i * .5) % 1 + 1) % 1, D = kar(.58, .40, kos); x = y * kar(.075, .055, g); if (f < D) { const q = f / D; z = kar(A, -A, q); yy = .078 + Math.pow(kis((q - .62) / .38), 1.6) * .10 * g; eg = kar(-.22, 0, kis(q * 4)) * g + Math.pow(kis((q - .55) / .45), 1.4) * .85 * g; } else { const q = (f - D) / (1 - D); z = kar(-A, A, q * q * (3 - 2 * q)); yy = .078 + (.10 * (1 - q) + Math.sin(q * Math.PI) * kar(.09, .22, kos)) * g; eg = kar(.85, -.22, q) * g; } z += .03 + .05 * kos; yy += (s.yamac || 0) * z - s.cok * .0; if (g < .02) { z = y * .035 + .02; } }
      else { const u = s.uc, sal = Math.sin(t * 2.3 + i * 2.6); x = y * kar(.06, .035, u); yy = kar(.10, .13, u) + sal * .018; z = kar(-.10, -.27, u) + Math.sin(t * 1.9 + i * 3.1) * .035; eg = kar(1.05, 1.25, u); }
      const hh = yr > .5 ? 26 : 8; h.p.x = yakl(h.p.x, x, hh, dt); h.p.y = yakl(h.p.y, yy, hh, dt); h.p.z = yakl(h.p.z, z, hh, dt); h.eg = yakl(h.eg, eg, hh, dt);
      a.set(y * .07, 1.0, -.012).applyMatrix4(K0); b.copy(h.p); c.subVectors(b, a); let d = c.length(); const en = L1 + L2 - .004; if (d > en) { c.multiplyScalar(en / d); b.addVectors(a, c); d = en; } const ca = kis((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1), di = Math.acos(ca), yon = Math.atan2(c.z, -c.y), yat = Math.atan2(c.x, -c.y); // diz one
      const B = this.B, k = i * 3, aci = yon + di; h.diz.set(a.x + c.x * .5, a.y - Math.cos(aci) * L1, a.z + Math.sin(aci) * L1); const cev = (m, p, q) => { v.subVectors(p, q).normalize(); const f = Math.atan2(v.z, v.y), e = Math.asin(kis(v.x, -1, 1)); m.makeRotationX(f); R.makeRotationZ(-e); m.multiply(R).setPosition(p); }; cev(B[k], a, h.diz); cev(B[k + 1], h.diz, b); B[k + 2].makeRotationX(h.eg); R.makeRotationY(y * .10); B[k + 2].premultiply(R).setPosition(b);
      h.bilek = (h.bilek || new THREE.Vector3()).copy(b);
    }
    this.m.matrix.copy(M); this.m.matrixWorldNeedsUpdate = true;
  }
}
const R = new THREE.Matrix4();
