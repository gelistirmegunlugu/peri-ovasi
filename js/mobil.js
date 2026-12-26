// Yalniz dokunmatik cihazlarda yuklenir: ayni goruntuyu daha az isle cikaran yollar. Masaustu bu dosyayi hic indirmez.
import { THREE, S8, vn, yer, kis, golgeRT } from './temel.js';
const G = 9.8, v = new THREE.Vector3(), w3 = new THREE.Vector3(), m3 = new THREE.Matrix4(), kM = new THREE.Matrix4();

// ---------- kumas: Kumas.adim ile ayni cozum, ayni sira, ayni sonuc; tekrar eden hesaplar bir kez yapilir ----------
function hizli(q) {
  const { n, r, im, I, R, C, S } = q, E = q.y[0], kp = new Float64Array(100), mr = new Float64Array(E.nt * 3), sr = new Float64Array(n), hxd = new Float64Array(n);
  // iki ucu da sabit baglar hic is yapmaz; kalanlarin sirasi korunur
  const l = []; for (let c = 0; c < R.length; c++) if (im[I[c * 2]] + im[I[c * 2 + 1]]) l.push(c); const B = l.length, bi = new Int32Array(B * 2), bw = new Float64Array(B), bg = new Float64Array(B), bc = new Float64Array(B * 2), bh = new Float64Array(B * 2);
  l.forEach((c, j) => { const a = I[c * 2], b = I[c * 2 + 1]; bi[j * 2] = im[a] ? a * 3 : -a * 3 - 1; bi[j * 2 + 1] = im[b] ? b * 3 : -b * 3 - 1; bw[j] = im[a] + im[b]; bg[j] = R[c]; bc[j * 2] = C[c]; bc[j * 2 + 1] = C[c] * S[c]; });
  const kn = new Int32Array(n), ks = new Int32Array(n); for (const Q of q.y) for (let a = Q.o; a < Q.o + Q.c; a++) { const kol = a % Q.nt <= 11; ks[a] = Q === E ? 0 : 6; kn[a] = kol ? 10 : 6; }
  return function (dt, M, K0, bacak, kollar, s) {
    const { x, p, v: V, t, t0, t1, w2, sn, hv, sp, nr, ku, kb, es, gp, ic, pay, dl: db } = this; this.T += dt; const o = this.ko; m3.multiplyMatrices(M, K0); o.copy(this.kal).applyMatrix4(m3); const e = m3.elements, e0 = e[0], e1 = e[1], e2 = e[2], e4 = e[4], e5 = e[5], e6 = e[6], e8 = e[8], e9 = e[9], e10 = e[10], n3 = n * 3;
    for (let i = 0; i < n3; i += 3) { const a = r[i], b = r[i + 1], c = r[i + 2]; t1[i] = e0 * a + e4 * b + e8 * c; t1[i + 1] = e1 * a + e5 * b + e9 * c; t1[i + 2] = e2 * a + e6 * b + e10 * c; }
    v.subVectors(o, this.kok); if (this.ilk || v.lengthSq() > 25 || !isFinite(x[n3 - 1])) { x.set(t1); p.set(t1); t0.set(t1); V.fill(0); this.hiz.copy(s.vel); this.iv.set(0, 0, 0); this.ilk = false; this.kok.copy(o); this.normaller(); this.yaz(); return; }
    v.divideScalar(dt); w3.subVectors(v, this.hiz).divideScalar(dt); const il = w3.length(); if (il > 55) w3.multiplyScalar(55 / il); this.iv.lerp(w3, 1 - Math.exp(-28 * dt)); this.hiz.copy(v); this.kok.copy(o);
    this.normaller(); const N = kis(Math.round(dt * 540), 4, 12), h = dt / N, yh = 1 / h, T = this.T, ax = -this.iv.x, ay = -this.iv.y, az = -this.iv.z;
    const gx = G * e4, gy = G * (e5 - 1), gz = G * e6, es_ = .35 + .65 * Math.sin(T * .37) * Math.sin(T * .23 + 1), rz = 1.0 + 1.1 * es_, wx = .86 * rz - this.hiz.x, wy = -this.hiz.y, wz = .51 * rz - this.hiz.z;
    const Ent = E.nt, Ens = E.ns; for (let a = E.c; a < n; a++) { if (!im[a]) continue; let m = es[a], ci = m / Ent | 0, ck = m % Ent, b = 1e9; const X = x[a * 3], Y = x[a * 3 + 1], Z = x[a * 3 + 2]; for (let i = -2; i < 3; i++) { const sa = (ci + i + Ens) % Ens * Ent; for (let k = -2; k < 3; k++) { const kk = ck + k; if (kk < 0 || kk >= Ent) continue; const g = (sa + kk) * 3, A = X - x[g], B_ = Y - x[g + 1], C_ = Z - x[g + 2], d = A * A + B_ * B_ + C_ * C_; if (d < b) { b = d; m = sa + kk; } } } es[a] = m; }
    const px = o.x, pz = o.z, zv = s.yuk < 3.2, z0 = zv ? yer(px, pz) : 0, zx = zv ? (yer(px + .5, pz) - yer(px - .5, pz)) : 0, zz = zv ? (yer(px, pz + .5) - yer(px, pz - .5)) : 0, zy = Math.max(z0, -.3) + .014 - o.y;
    // kapsuller duz dizide: baslangic, yon, 1/boy^2, yaricap
    { const me = M.elements; let j = 0; const ek = (A, B_, rr) => { const ax_ = me[0] * A.x + me[4] * A.y + me[8] * A.z + me[12] - o.x, ay_ = me[1] * A.x + me[5] * A.y + me[9] * A.z + me[13] - o.y, az_ = me[2] * A.x + me[6] * A.y + me[10] * A.z + me[14] - o.z, bx = me[0] * B_.x + me[4] * B_.y + me[8] * B_.z + me[12] - o.x, by = me[1] * B_.x + me[5] * B_.y + me[9] * B_.z + me[13] - o.y, bz = me[2] * B_.x + me[6] * B_.y + me[10] * B_.z + me[14] - o.z; kp[j] = ax_; kp[j + 1] = ay_; kp[j + 2] = az_; const X = kp[j + 3] = bx - ax_, Y = kp[j + 4] = by - ay_, Z = kp[j + 5] = bz - az_; kp[j + 6] = 1 / Math.max(X ** 2 + Y ** 2 + Z ** 2, 1e-8); kp[j + 7] = rr; j += 10; }; for (const b of bacak) { ek(b[0], b[1], .098); ek(b[1], b[2], .084); ek(b[2], b[3], .066); } for (const b of kollar) { ek(b[0], b[1], .036); ek(b[1], b[2], .034); } }
    const daral = 1 - .34 * s.uc, hizK = Math.hypot(wx, wy, wz), dal = kis(hizK / 14), f1 = 7 + hizK * .22, tas = (s.takla > 0 ? .62 : .30) / N, idt = 1 / dt, hh = yh * yh, hzx = this.hiz.x * h, hzz = this.hiz.z * h;
    for (let a = 0; a < n; a++) { sr[a] = Math.sin(T * f1 + r[a * 3] * 7 + r[a * 3 + 1] * 9 - r[a * 3 + 2] * 5); const c = sn[a]; hxd[a] = h * c / (1 + h * c); }
    for (let j = 0; j < B * 2; j++) bh[j] = bw[j >> 1] + bc[j] * hh;
    for (let ad = 1; ad <= N; ad++) {
      const f = ad / N; for (let i = 0; i < n3; i++) t[i] = t0[i] + (t1[i] - t0[i]) * f;
      for (let k = 0; k < Ent; k++) { const a = k * 3, b = ((Ens >> 1) * Ent + k) * 3, d = ((Ens >> 2) * Ent + k) * 3, g = ((Ens * 3 >> 2) * Ent + k) * 3; mr[a] = (t[a] + t[b] + t[d] + t[g]) * .25; mr[a + 1] = (t[a + 1] + t[b + 1] + t[d + 1] + t[g + 1]) * .25; mr[a + 2] = (t[a + 2] + t[b + 2] + t[d + 2] + t[g + 2]) * .25; }
      for (let a = 0, i = 0; a < n; a++, i += 3) {
        if (!im[a]) { x[i] = p[i] = t[i]; x[i + 1] = p[i + 1] = t[i + 1]; x[i + 2] = p[i + 2] = t[i + 2]; continue; }
        const d0 = t1[i] - t0[i], d1 = t1[i + 1] - t0[i + 1], d2 = t1[i + 2] - t0[i + 2]; x[i] += d0 * tas; x[i + 1] += d1 * tas; x[i + 2] += d2 * tas;
        const n0 = nr[i], n1 = nr[i + 1], n2 = nr[i + 2], ux = wx - V[i], uy = wy - V[i + 1], uz = wz - V[i + 2], ul = Math.sqrt(ux * ux + uy * uy + uz * uz), k = hv[a] / (1 + ul / 13), nn = (ux * n0 + uy * n1 + uz * n2) * .80, d = dal * ul * .16 * sr[a], q = w2[a], hx = hxd[a], nd = nn + d;
        V[i] += h * (ax + gx + k * (ux * .20 + n0 * nd) + q * (t[i] - x[i])); V[i + 1] += h * (ay + gy + k * (uy * .20 + n1 * nd) + q * (t[i + 1] - x[i + 1])); V[i + 2] += h * (az + gz + k * (uz * .20 + n2 * nd) + q * (t[i + 2] - x[i + 2]));
        V[i] += (d0 * idt - V[i]) * hx; V[i + 1] += (d1 * idt - V[i + 1]) * hx; V[i + 2] += (d2 * idt - V[i + 2]) * hx;
        p[i] = x[i]; p[i + 1] = x[i + 1]; p[i + 2] = x[i + 2]; x[i] += h * V[i]; x[i + 1] += h * V[i + 1]; x[i + 2] += h * V[i + 2];
      }
      for (let c = 0; c < B; c++) { const A = bi[c * 2], D = bi[c * 2 + 1], i = A < 0 ? -A - 1 : A, k = D < 0 ? -D - 1 : D, dx = x[i] - x[k], dy = x[i + 1] - x[k + 1], dz = x[i + 2] - x[k + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz); if (l < 1e-7) continue; const e_ = l - bg[c], g = -e_ / ((e_ < 0 ? bh[c * 2 + 1] : bh[c * 2]) * l), gx_ = dx * g, gy_ = dy * g, gz_ = dz * g; if (A >= 0) { x[i] += gx_; x[i + 1] += gy_; x[i + 2] += gz_; } if (D >= 0) { x[k] -= gx_; x[k + 1] -= gy_; x[k + 2] -= gz_; } }
      for (let a = 0; a < n; a++) {
        if (!im[a]) continue; const i = a * 3, et = ks[a] === 0; let ox = 0, oy = 0, oz = 0, X = x[i], Y = x[i + 1], Z = x[i + 2]; const n0 = nr[i], n1 = nr[i + 1], n2 = nr[i + 2], t_0 = t[i], t_1 = t[i + 1], t_2 = t[i + 2];
        const j = ku[a] * 3; let dx = X - x[j], dy = Y - x[j + 1], dz = Z - x[j + 2], l = Math.sqrt(dx * dx + dy * dy + dz * dz); if (l > kb[a]) { l = kb[a] / l; X = Math.fround(x[j] + dx * l); Y = Math.fround(x[j + 1] + dy * l); Z = Math.fround(x[j + 2] + dz * l); }
        dx = X - t_0; dy = Y - t_1; dz = Z - t_2; l = Math.sqrt(dx * dx + dy * dy + dz * dz); if (l > sp[a]) { l = sp[a] / l; X = Math.fround(t_0 + dx * l); Y = Math.fround(t_1 + dy * l); Z = Math.fround(t_2 + dz * l); }
        if (et) {
          const k = a % Ent * 3, m0 = mr[k], m1 = mr[k + 1], m2 = mr[k + 2], qx = t_0 - m0, qy = t_1 - m1, qz = t_2 - m2, ql = Math.sqrt(qx * qx + qy * qy + qz * qz), en = ql * ic[a] * daral, sd = ((X - m0) * qx + (Y - m1) * qy + (Z - m2) * qz) / ql; ox = qx / ql; oy = qy / ql; oz = qz / ql; const yn = n0 * ox + n1 * oy + n2 * oz; if (yn > .15) { ox = n0; oy = n1; oz = n2; } if (sd < en) { const z = (en - sd) / ql * .45; X = Math.fround(X + qx * z); Y = Math.fround(Y + qy * z); Z = Math.fround(Z + qz * z); }
        } else { const b = es[a] * 3, b0 = nr[b], b1 = nr[b + 1], b2 = nr[b + 2], sd = (X - x[b]) * b0 + (Y - x[b + 1]) * b1 + (Z - x[b + 2]) * b2; if (sd < gp[a]) { const z = Math.min(gp[a] - sd, a < q.y[2].o ? q.y[1].itk : q.y[2].itk); X = Math.fround(X + b0 * z); Y = Math.fround(Y + b1 * z); Z = Math.fround(Z + b2 * z); const y = z * .9; p[i] += b0 * y; p[i + 1] += b1 * y; p[i + 2] += b2 * y; } }
        for (let c = ks[a], w = c * 10; c < kn[a]; c++, w += 10) { const D0 = kp[w + 3], D1 = kp[w + 4], D2 = kp[w + 5]; let qx = X - kp[w], qy = Y - kp[w + 1], qz = Z - kp[w + 2], u = (qx * D0 + qy * D1 + qz * D2) * kp[w + 6]; u = u < 0 ? 0 : u > 1 ? 1 : u; qx -= D0 * u; qy -= D1 * u; qz -= D2 * u; const kol = c > 5, rr = kol ? kp[w + 7] + (et ? pay[a] : .010) : kp[w + 7], l2 = qx * qx + qy * qy + qz * qz; if (l2 >= rr * rr) continue;
          if (kol) { const l_ = Math.sqrt(l2) || 1e-5, z = (rr - l_) / l_ * .30, g = -(rr - l_) * .15; if (qx * n0 + qy * n1 + qz * n2 > 0) { X = Math.fround(X + n0 * g); Y = Math.fround(Y + n1 * g); Z = Math.fround(Z + n2 * g); } else { X = Math.fround(X + qx * z); Y = Math.fround(Y + qy * z); Z = Math.fround(Z + qz * z); } }
          else { const g = qx * ox + qy * oy + qz * oz, z = Math.min(-g + Math.sqrt(Math.max(g * g - l2 + rr * rr, 0)), .012), e = z * .75; p[i] += ox * e; p[i + 1] += oy * e; p[i + 2] += oz * e; X = Math.fround(X + ox * z); Y = Math.fround(Y + oy * z); Z = Math.fround(Z + oz * z); } }
        if (zv) { const y_ = zy + zx * X + zz * Z; if (Y < y_) { Y = Math.fround(y_); const ex = p[i] - hzx, ez = p[i + 2] - hzz; X = Math.fround(X + (ex - X) * .35 * .5); Z = Math.fround(Z + (ez - Z) * .35 * .5); } }
        x[i] = X; x[i + 1] = Y; x[i + 2] = Z;
      }
      for (let a = 0, i = 0; a < n; a++, i += 3) { if (!im[a]) continue; const dx = x[i] - x[i - 3], dy = x[i + 1] - x[i - 2], dz = x[i + 2] - x[i - 1], l = Math.sqrt(dx * dx + dy * dy + dz * dz), e = db[a] * 1.10; if (l > e) { const k = 1 - e / l; x[i] -= dx * k; x[i + 1] -= dy * k; x[i + 2] -= dz * k; p[i] -= dx * k * .6; p[i + 1] -= dy * k * .6; p[i + 2] -= dz * k * .6; } }
      for (let a = 0, i = 0; a < n; a++, i += 3) { if (!im[a]) { V[i] = V[i + 1] = V[i + 2] = 0; continue; } let q = (x[i] - p[i]) * yh, u = (x[i + 1] - p[i + 1]) * yh, z = (x[i + 2] - p[i + 2]) * yh; const l = Math.sqrt(q * q + u * u + z * z); if (l > 14) { const k = 14 / l; q *= k; u *= k; z *= k; } V[i] = q; V[i + 1] = u; V[i + 2] = z; }
    }
    t0.set(t1); this.yaz();
  };
}

// ---------- golge icin sade ucgenler: golge pikseli 6,8 cm, prensesin ucgenleri 1-2 mm. Ayni hucreye dusen koseler birlesir ----------
function sade(g, son, anahtar) {
  const ix = g.index.array, m = new Map(), R = new Int32Array((g.attributes.position || g.attributes.konum).count).fill(-1), l = [];
  for (let i = 0; i < son; i++) { const a = ix[i]; if (R[a] >= 0) continue; const k = anahtar(a), e = m.get(k); if (e === undefined) { m.set(k, a); R[a] = a; } else R[a] = e; }
  for (let i = 0; i < son; i += 3) { const a = R[ix[i]], b = R[ix[i + 1]], c = R[ix[i + 2]]; if (a !== b && b !== c && a !== c) l.push(a, b, c); }
  const y = new THREE.BufferGeometry(); for (const k in g.attributes) y.setAttribute(k, g.attributes[k]); y.setIndex(new THREE.BufferAttribute(new Uint32Array(l), 1)); return y;
}
function golgeSade(pr, govde, kumas) {
  { const A = pr.g.attributes, P = A.position, si = A.skinIndex.array, ma = A.mal, C = .012; pr.m.userData.gg = sade(pr.g, pr.az, a => { const x = P.getX(a) * govde.kboy / C + .5 | 0, y = P.getY(a) * govde.kboy / C + .5 | 0, z = P.getZ(a) * govde.kboy / C + .5 | 0; return (((x * 256 + y) * 256 + z) * 16 + si[a * 4]) * 2 + (ma.getW(a) > .004 ? 1 : 0); }); }
  { const A = pr.g2.attributes, K = A.konum, st = A.st, ma = A.mal, C = kumas.kayma / .02, T = x => (x * C + .5 | 0) + 512; pr.m2.userData.gg = sade(pr.g2, pr.g2.index.count, a => ((((Math.floor(ma.getY(a) * 2.55 + .5) * 128 + (st.getX(a) * 110 | 0)) * 128 + (st.getY(a) * 50 | 0)) * 1024 + T(K.getX(a))) * 1024 + T(K.getZ(a))) * 2 + (K.getW(a) > .999 ? 1 : 0)); }
}

// ---------- cicekler: hic acmayacak ya da ekran disinda kalan kopya karta gonderilmez; tur basina tek cizim ----------
const bil = (x, z, k) => { x = x / 4 - .5; z = z / 4 - .5; const a = Math.floor(x), b = Math.floor(z), f = x - a, g = z - b, i = (b & 511) * 512, j = (b + 1 & 511) * 512, p = a & 511, q = a + 1 & 511; return ((S8[(i + p) * 4 + k] * (1 - f) + S8[(i + q) * 4 + k] * f) * (1 - g) + (S8[(j + p) * 4 + k] * (1 - f) + S8[(j + q) * 4 + k] * f) * g) / 255; };
const E = .015, yum = (a, b, x) => { const t = kis((x - a) / (b - a)); return t * t * (3 - 2 * t); };
class Cicek {
  constructor(h, tur, sahne) {
    this.h = h; this.tur = tur; this.G = [...new Set(h.l.map(o => o.geometry))]; const g0 = this.G[0], g = this.g = new THREE.InstancedBufferGeometry(); g.index = g0.index; for (const k in g0.attributes) if (k !== 'iO') g.setAttribute(k, g0.attributes[k]);
    this.max = h.l.length * g0.instanceCount; this.a = new THREE.InstancedBufferAttribute(new Float32Array(this.max * 4), 4); this.a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iO', this.a); g.instanceCount = 0; this.sik = new Map(); this.uDis = tur < 0 ? 215 : 42; this.boy = tur < 0 ? 1.3 : 1;
    const o = this.o = new THREE.Mesh(g, h.l[0].material); o.frustumCulled = false; o.renderOrder = 4; o.matrixAutoUpdate = false; sahne.add(o); for (const q of h.l) sahne.remove(q);
  }
  // karodaki kopyalardan acabilecek olanlar (mesafeden bagimsiz kisim, golgelendiriciyle ayni esikler, kucuk pay ile)
  karo(X, Z, v) {
    const io = this.G[v].attributes.iO.array, l = [], t = this.tur; for (let i = 0; i < io.length; i += 4) {
      const x = Math.fround(X + io[i]), z = Math.fround(Z + io[i + 1]), r = io[i + 2], w = io[i + 3], y = yer(x, z); if (y < .7 - E) continue; if (bil(x, z, 0) > .5 + E) continue; const s1 = bil(x, z, 1), u = t < 0 ? Math.floor(w * 3) : t, m = vn(x * .045 + u * 31.7, z * .045 + u * 31.7) * .70 + vn(x * .17 + u * 13, z * .17 + u * 13) * .30;
      const k = yum(.10, .55, (s1 + E) * (.35 + (m + E) * 1.1) + (r - .5) * .25) * (t < 0 ? yum(.34, .60, m + E) : yum(t > 2 ? .50 : .34, .60, m + E + .12 * (w - .5))) * yum(.5, .2, bil(x, z, 0) - E) * yum(.7, 1.3, y + E); if (k > .04) l.push(x, z, r, w, y);
    } return new Float32Array(l);
  }
  topla(kam) {
    const e = kM.multiplyMatrices(kam.projectionMatrix, kam.matrixWorldInverse).elements, px = kam.projectionMatrix.elements[0] * this.boy * 2.3 + .05, py = kam.projectionMatrix.elements[5] * this.boy * 2.3 + .05, cx = kam.position.x, cz = kam.position.z, D2 = (this.uDis + .1) ** 2, I2 = this.tur < 0 ? 28.9 ** 2 : -1, a = this.a.array, K = this.h.k, by = this.boy * 1.05; let n = 0;
    if (this.sik.size > this.h.l.length * 3) this.sik.clear();
    for (const o of this.h.l) { if (!o.visible) continue; const X = o.position.x, Z = o.position.z;
      // karonun kendisi ekranin disindaysa icine bakilmaz
      { const y = o.position.y, w = e[3] * X + e[7] * y + e[11] * Z + e[15], R = K * .71 + 9; if (w < -R) continue; }
      const i = Math.round(X / K), j = Math.round(Z / K), k = i * 100003 + j; let q = this.sik.get(k); if (!q) { q = this.karo(X, Z, (i + j) & 1); this.sik.set(k, q); }
      for (let c = 0; c < q.length; c += 5) { const x = q[c], z = q[c + 1], dx = x - cx, dz = z - cz, d = dx * dx + dz * dz; if (d > D2 || d < I2) continue; const y = q[c + 4], w = e[3] * x + e[7] * y + e[11] * z + e[15]; if (w < -by) continue; const sx = e[0] * x + e[4] * y + e[8] * z + e[12]; if (sx > w + px || -sx > w + px) continue; const sy = e[1] * x + e[5] * y + e[9] * z + e[13]; if (sy > w + py || -sy > w + py) continue; a[n] = x; a[n + 1] = z; a[n + 2] = q[c + 2]; a[n + 3] = q[c + 3]; n += 4; } }
    this.o.visible = n > 0; if (!n) return; this.g.instanceCount = n / 4; this.a.clearUpdateRanges(); this.a.addUpdateRange(0, n); this.a.needsUpdate = true;
  }
}

export class Mobil {
  constructor({ r, son, sahne, dunya, pr, hey, prn }) {
    this.gl = r.getContext(); this.hey = hey; pr.kumas.adim = hizli(pr.kumas); golgeSade(pr, prn.govde, prn.kumas);
    this.cic = dunya.karolar.filter(h => h.tur !== undefined).map(h => new Cicek(h, h.tur, sahne)); this.kare = 0;
    // golge haritasinin renk kismi hic okunmaz: kucuk tutulur, her karede atilir
    golgeRT.texture.format = THREE.RedFormat; son.mob = this;
  }
  // ara cizimlerin eski icerigi karoya geri yuklenmesin, isi biten derinlik bellege yazilmasin
  at(...e) { this.gl.invalidateFramebuffer(this.gl.FRAMEBUFFER, e); }
  // heykeller: ilk karede hepsi cizilip hazirlanir, sonra yalniz goruste (ya da golge alaninda) olanlar
  once(kam) { for (const c of this.cic) c.topla(kam); if (this.kare++ === 1) { for (const h of this.hey.l) for (let i = 0; i < 2; i++) h.gr.children[i].frustumCulled = true; } }
}
