// Ortak cizim altyapisi: veriler, golgeleme parcalari, golge haritasi, son islem
import * as THREE from '../lib/three.module.min.js';
export { THREE };
export const L = 2048, HN = 1024;
export const kis = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, kar = (a, b, t) => a + (b - a) * t, yum = (a, b, x) => { const t = kis((x - a) / (b - a)); return t * t * (3 - 2 * t); }, sar = d => ((d + L / 2) % L + L) % L - L / 2;
export const yakl = (a, b, hiz, dt) => a + (b - a) * (1 - Math.exp(-hiz * dt));
export function zar(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// Gunes: dag panoramasi ile ayni yon
const E = 40 * Math.PI / 180, Az = -52 * Math.PI / 180;
export const GUN = new THREE.Vector3(Math.cos(E) * Math.sin(Az), Math.sin(E), Math.cos(E) * Math.cos(Az));
// gurultu kafesi: h21 ile ayni degerler dokuda hazir durur, vn() tek okumayla bulunur (kose ve piksel basina 4 karma yerine)
const KAF = 512, kafes = new Float32Array(KAF * KAF), tN = (() => { const f = new Uint16Array(KAF * KAF), k = x => x - Math.floor(x), hf = THREE.DataUtils.toHalfFloat; for (let y = 0; y < KAF; y++) for (let x = 0; x < KAF; x++) { let a = k(x * .1031), b = k(y * .1031), c = a; const d = a * (b + 33.33) + b * (c + 33.33) + c * (a + 33.33); a += d; b += d; c += d; f[y * KAF + x] = hf(kafes[y * KAF + x] = k((a + b) * c)); } const t = new THREE.DataTexture(f, KAF, KAF, THREE.RedFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 2; t.needsUpdate = true; return t; })();
export function vn(x, y) { const a = Math.floor(x), b = Math.floor(y); let f = x - a, g = y - b; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const M = KAF - 1, i = (b & M) * KAF, j = (b + 1 & M) * KAF, p = a & M, q = a + 1 & M; return (kafes[i + p] * (1 - f) + kafes[i + q] * f) * (1 - g) + (kafes[j + p] * (1 - f) + kafes[j + q] * f) * g; }
export const U = {
  tN: { value: tN },   uT: { value: 0 }, uCam: { value: new THREE.Vector3() }, uGun: { value: GUN }, uGunR: { value: new THREE.Color(2.75, 2.42, 1.86) }, uGok: { value: new THREE.Color(.50, .70, 1.12) }, uYer: { value: new THREE.Color(.34, .40, .26) },
  uSis: { value: new THREE.Color(.42, .64, .98) }, tH: { value: null }, tS: { value: null }, tPan: { value: null }, tG: { value: null }, uGM: { value: new THREE.Matrix4() },
  uHey: { value: Array.from({ length: 10 }, () => new THREE.Vector4()) }, uHy: { value: Array.from({ length: 10 }, () => new THREE.Vector4()) }, uHn: { value: 0 }, uHa: { value: 0 }, uKale: { value: new THREE.Vector4() }, uOy: { value: new THREE.Vector4(0, -99, 0, 0) }, uRuz: { value: new THREE.Vector4(.86, .51, .62, 1) },
};
export const ORTAK = /* glsl */`
precision highp float; precision highp int; precision highp sampler2DShadow;
uniform float uT; uniform vec3 uCam, uGun, uGunR, uGok, uYer, uSis; uniform sampler2D tH, tS, tPan; uniform highp sampler2D tN; uniform vec4 uHy[10], uKale, uOy, uRuz; uniform int uHn, uHa;
#ifdef YAKIN
#define HSAY uHa
#else
#define HSAY uHn
#endif
 uniform highp sampler2DShadow tG; uniform mat4 uGM;
#define sat(x) clamp(x, 0., 1.)
const float LL = 2048.;
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return textureLod(tN, (i+f+.5)/512., 0.).r; }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<4;i++){ s += a*vn(p); p = mat2(1.6, 1.2, -1.2, 1.6)*p+17.3; a *= .5; } return s; }
vec2 sar2(vec2 d){ return mod(d+LL*.5, LL)-LL*.5; }
vec3 dn(vec2 t){ return vec3(t.x, sqrt(max(1.-dot(t, t), .05)), t.y); }
// ruzgar: x egilme, y parlak dalga
vec2 ruzgar(vec2 p, float r){ vec2 d = uRuz.xy; float t = uT*uRuz.w; vec2 q = vec2(dot(p, d), dot(p, vec2(-d.y, d.x))); float g = vn(vec2(q.x*.050-t*.55, q.y*.020)+7.)*.62+vn(vec2(q.x*.13-t*.95, q.y*.055)+90.)*.38; g = smoothstep(.30, .78, g); return vec2(uRuz.z*(.14+g*.85+(sin(t*2.1+r*6.28+q.x*.45)*.5+sin(t*3.7+r*17.+q.y*.6)*.22)*(.07+.13*g)), g); }
// uyuyan heykellerin ve satonun cevresinde renkler soluktur: 1 canli, 0 solgun
// (uHy: yalniz etkisi olan heykeller, yakindan uzaga; HSAY kadari hesaplanir)
float canli(vec2 p){ float s = 0.; for(int i=0;i<HSAY;i++){ float d = length(sar2(p-uHy[i].xy)); s = max(s, smoothstep(50., 20., d)*smoothstep(uHy[i].z-7., uHy[i].z+7., d)); } float d = length(sar2(p-uKale.xy)); s = max(s, smoothstep(170., 95., d)*smoothstep(uKale.z-16., uKale.z+16., d)); return 1.-s; }
float halka(vec2 p){ float s = 0.; for(int i=0;i<HSAY;i++) if(uHy[i].w > 0.){ float d = length(sar2(p-uHy[i].xy)); s += exp(-pow((d-uHy[i].z)/3.2, 2.))*uHy[i].w; } return uKale.w <= 0. ? s : s+exp(-pow((length(sar2(p-uKale.xy))-uKale.z)/7., 2.))*uKale.w; }
vec3 solgun(vec3 c, float k){ float l = dot(c, vec3(.30, .55, .15)); return mix(vec3(l*1.12+.018)*vec3(1.05, 1.02, .93), c, k); }
float bulutG(vec2 p){ return 1.-.50*smoothstep(.50, .72, vn(p*.0052+uT*vec2(.010, .006))*.68+vn(p*.017+uT*.014)*.32); }
float golge(vec3 w){ vec4 c = uGM*vec4(w, 1.); vec3 p = c.xyz/c.w*.5+.5; float e = max(abs(p.x-.5), abs(p.y-.5)); if(e > .49 || p.z > 1.) return 1.; float s = 0.; p.z -= .0011; for(int i=0;i<5;i++){ vec2 o = i == 0 ? vec2(0) : vec2(cos(float(i)*1.571+.6), sin(float(i)*1.571+.6))*1.15; s += texture(tG, vec3(p.xy+o/2048., p.z)); } return mix(s*.2, 1., smoothstep(.40, .49, e)); }
float golge1(vec3 w){ vec4 c = uGM*vec4(w, 1.); vec3 p = c.xyz*.5+.5; float e = max(abs(p.x-.5), abs(p.y-.5)); if(e > .49 || p.z > 1.) return 1.; return mix(texture(tG, vec3(p.xy, p.z-.0011)), 1., smoothstep(.40, .49, e)); }
#ifndef FRAG
// ekranin disinda kalan bitki kokleri (boy: metre)
bool disari(vec3 b, float boy){ vec4 q = projectionMatrix*viewMatrix*vec4(b, 1.); float p = boy*2.2; return q.w < -boy || abs(q.x) > q.w+p*projectionMatrix[0][0] || q.y > q.w+p*projectionMatrix[1][1] || q.y < -q.w-p*projectionMatrix[1][1]; }
#endif
vec3 ortam(vec3 n){ return mix(uYer, uGok, sat(n.y*.5+.5)); }
vec3 isikla(vec3 a, vec3 n, vec3 w, float ao, float sss, float sh){ vec3 v = normalize(uCam-w); float nl = dot(n, uGun), k = sat(nl*.80+.20); float b = pow(sat(dot(-v, uGun)*.5+.5), 4.)*sss; return a*(ortam(n)*ao*.62+uGunR*sh*(k*k*.25+k*.42+b*.55)); }
vec4 sisk(vec3 w){ vec3 v = w-uCam; float d = length(v); vec3 u = v/max(d, .01); float g = pow(sat(dot(u, uGun)), 5.); float f = 1.-exp(-pow(d*.00098, 1.45)); return vec4(mix(uSis*.92, vec3(1.05, .93, .80), g*.55), f*.96); }
vec3 sisle(vec3 c, vec3 w){ vec4 s = sisk(w); return mix(c, s.rgb, s.a); }
#ifdef FRAG
vec3 dag(vec3 d, out float al){ float lat = asin(clamp(d.y, -1., 1.))*57.29578; vec2 u = vec2(.5+atan(d.x, -d.z)/6.2831853, (lat+4.)/26.); vec4 t = textureGrad(tPan, vec2(u.x, clamp(u.y, .004, .996)), dFdx(d.xy)*.16, dFdy(d.xy)*vec2(.16, 2.2)); al = t.a*step(u.y, .996); return t.rgb; }
#endif
vec3 gokR(vec3 d){ float y = max(d.y, 0.); vec3 c = mix(vec3(.62, .80, .98), vec3(.30, .56, .95), smoothstep(0., .26, y)); c = mix(c, vec3(.105, .30, .80), smoothstep(.16, .85, y)); float s = sat(dot(d, uGun)); return c+vec3(1., .86, .62)*(pow(s, 7.)*.20+pow(s, 48.)*.35); }
// cayir rengi: t 0 dip, 1 uc
vec2 cayirG(vec2 p){ return vec2(vn(p*.021+3.), smoothstep(.45, .85, vn(p*.055+21.))); }
vec3 cayirR(vec2 g, float q, float t, float r){ float a = g.x, b = g.y;
  vec3 dip = mix(vec3(.030, .085, .018), vec3(.022, .080, .034), a), o = mix(vec3(.105, .270, .040), vec3(.070, .245, .072), smoothstep(.35, .75, a)), u = mix(vec3(.300, .470, .085), vec3(.440, .500, .150), smoothstep(.45, .85, q)); u = mix(u, vec3(.215, .455, .165), b*.7);
  vec3 c = mix(dip, o, smoothstep(0., .45, t)); c = mix(c, u, smoothstep(.35, 1., t)*.92); c = mix(c, vec3(.56, .47, .24), step(.955, r)*t*.7); return c*(.86+.28*r); }
vec3 cayir(vec2 p, float t, float r, vec4 s){ return cayirR(cayirG(p), s.a, t, r); }
`;
export function mk(vs, fs, o = {}) {
  const { u = {}, tanim = {}, ...d } = o;
  return new THREE.ShaderMaterial({ uniforms: { ...U, ...u }, defines: tanim, vertexShader: ORTAK + vs, fragmentShader: '#define FRAG\n' + ORTAK + fs, ...d });
}
// ---------- golge ----------
export const golgeKam = new THREE.OrthographicCamera(-70, 70, 70, -70, 1, 420); golgeKam.layers.set(1);
export const golgeRT = new THREE.WebGLRenderTarget(2048, 2048, { depthTexture: new THREE.DepthTexture(2048, 2048, THREE.UnsignedIntType) });
golgeRT.depthTexture.compareFunction = THREE.LessEqualCompare; golgeRT.depthTexture.minFilter = golgeRT.depthTexture.magFilter = THREE.LinearFilter; U.tG.value = golgeRT.depthTexture;
const dokumcu = [];
export function golgeVer(mesh, mat) { mesh.layers.enable(1); mesh.userData.gm = mat; mesh.userData.rm = mesh.material; dokumcu.push(mesh); }
const gM = new THREE.Matrix4(), v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
export function golgeCiz(r, sahne, m, mob) {
  const k = 140 / 2048, R = golgeKam; R.up.set(0, 1, 0); R.position.copy(m).addScaledVector(GUN, 200); R.lookAt(m); R.updateMatrixWorld();
  v1.setFromMatrixColumn(R.matrixWorld, 0); v2.setFromMatrixColumn(R.matrixWorld, 1); const a = m.dot(v1), b = m.dot(v2); R.position.addScaledVector(v1, Math.round(a / k) * k - a).addScaledVector(v2, Math.round(b / k) * k - b); R.updateMatrixWorld();
  U.uGM.value.multiplyMatrices(R.projectionMatrix, gM.copy(R.matrixWorld).invert());
  for (const d of dokumcu) { const u = d.userData; d.material = u.gm; if (u.gg) { u.rg = d.geometry; d.geometry = u.gg; } } const bg = sahne.background; r.setRenderTarget(golgeRT); r.clear(); r.render(sahne, R); mob?.at(mob.gl.COLOR_ATTACHMENT0); r.setRenderTarget(null); for (const d of dokumcu) { const u = d.userData; d.material = u.rm; if (u.gg) d.geometry = u.rg; } sahne.background = bg;
}
// ---------- son islem ----------
const tam = new THREE.Mesh(new THREE.BufferGeometry(), null); tam.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); tam.frustumCulled = false; const tamS = new THREE.Scene(), tamK = new THREE.Camera(); tamS.add(tam);
const TV = 'varying vec2 v; void main(){ v = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }';
const pm = (fs, u) => new THREE.ShaderMaterial({ vertexShader: TV, fragmentShader: 'precision highp float; varying vec2 v;' + fs, uniforms: u, depthTest: false, depthWrite: false });
export class Son {
  constructor(r) {
    this.r = r; this.ana = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); this.k = Array.from({ length: 5 }, () => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false })); this.b = Array.from({ length: 4 }, () => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }));
    this.in = pm('uniform sampler2D t; uniform vec2 p; uniform float e; void main(){ vec3 c = texture2D(t, v).rgb*4.; c += (texture2D(t, v+p*vec2(-1)).rgb+texture2D(t, v+p*vec2(1)).rgb+texture2D(t, v+p*vec2(1, -1)).rgb+texture2D(t, v+p*vec2(-1, 1)).rgb)*2.; c /= 12.; c = min(c, vec3(9.)); if(e > 0.){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(e, e+.9, l); } gl_FragColor = vec4(c, 1.); }', { t: { value: null }, p: { value: new THREE.Vector2() }, e: { value: 0 } });
    this.cik = pm('uniform sampler2D t, a; uniform vec2 p; void main(){ vec3 c = texture2D(t, v).rgb*2.; for(int i=0;i<8;i++){ float n = float(i)*.785; c += texture2D(t, v+p*vec2(cos(n), sin(n))*1.3).rgb; } gl_FragColor = vec4(texture2D(a, v).rgb+c*.1*.92, 1.); }', { t: { value: null }, a: { value: null }, p: { value: new THREE.Vector2() } });
    this.huz = pm('uniform sampler2D b; uniform vec3 g; void main(){ vec3 is = vec3(0); vec2 q = (g.xy-v)/18., u = v; float w = 1.; for(int i=0;i<18;i++){ u += q; is += texture2D(b, u).rgb*w; w *= .92; } gl_FragColor = vec4(is*g.z*.018*vec3(1., .9, .7), 1.); }', { b: { value: null }, g: { value: new THREE.Vector3() } }); this.hz = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });
    this.son = pm(`uniform sampler2D t, b, hz; uniform vec3 g; uniform vec2 en; uniform float hiz, beyaz, T, solma;
      vec3 gt(vec3 x){ const float P = 1., a = 1.02, m = .24, l = .42, c = 1.28, b = 0.; float l0 = ((P-m)*l)/a, S0 = m+l0, S1 = m+a*l0, C2 = (a*P)/(P-S1), CP = -C2/P; vec3 w0 = 1.-smoothstep(vec3(0.), vec3(m), x), w2 = step(m+l0, x), w1 = 1.-w0-w2; return m*pow(x/m, vec3(c))*w0+(m+a*(x-m))*w1+(P-(P-S1)*exp(CP*(x-S0)))*w2; }
      void main(){ vec2 d = v-.5; vec3 c = texture2D(t, v).rgb; if(hiz > .01){ vec2 s = d*dot(d, d)*hiz*.05; c = c*.4+(texture2D(t, v-s).rgb+texture2D(t, v-s*2.).rgb+texture2D(t, v-s*3.).rgb)*.2; } vec3 bl = texture2D(b, v).rgb; vec3 is = g.z > 0. ? texture2D(hz, v).rgb : vec3(0); c += bl*.13+is; c = gt(max(c*1.02-.012, 0.)); float l = dot(c, vec3(.25, .62, .13)); c = mix(vec3(l), c, 1.20); c = mix(c*vec3(.985, .985, 1.03), c*vec3(1.025, 1., .975), smoothstep(.1, .8, l)); c *= 1.-dot(d*vec2(1., .85), d)*.34; c = mix(c, vec3(1., .97, .99), beyaz); c = pow(max(c, 0.), vec3(1./2.2)); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))+T)*43758.5)-.5)/255.; gl_FragColor = vec4(c, 1.); }`,
      { t: { value: null }, b: { value: null }, hz: { value: null }, g: { value: new THREE.Vector3() }, en: { value: new THREE.Vector2() }, hiz: { value: 0 }, beyaz: { value: 0 }, T: { value: 0 }, solma: { value: 0 } });
  }
  boy(w, h) { this.ana.setSize(w, h); this.hz.setSize(Math.max(w >> 2, 2), Math.max(h >> 2, 2)); let a = w, b = h; for (let i = 0; i < 5; i++) { a = Math.max(a >> 1, 2); b = Math.max(b >> 1, 2); this.k[i].setSize(a, b); if (i < 4) this.b[i].setSize(a, b); } }
  gec(m, h) { tam.material = m; this.r.setRenderTarget(h); if (h) this.mob?.at(this.mob.gl.COLOR_ATTACHMENT0); this.r.render(tamS, tamK); }
  ciz(sahne, kam, gun) {
    const r = this.r; r.setRenderTarget(this.ana); r.clear(); r.render(sahne, kam); if (!this.ana.samples) this.mob?.at(this.mob.gl.DEPTH_ATTACHMENT);
    let t = this.ana; const I = this.in.uniforms; for (let i = 0; i < 5; i++) { I.t.value = t.texture; I.p.value.set(1 / t.width, 1 / t.height); I.e.value = i ? 0 : .82; this.gec(this.in, this.k[i]); t = this.k[i]; }
    const C = this.cik.uniforms; for (let i = 3; i >= 0; i--) { C.t.value = t.texture; C.p.value.set(1 / t.width, 1 / t.height); C.a.value = this.k[i].texture; this.gec(this.cik, this.b[i]); t = this.b[i]; }
    if (gun.z > 0) { const Q = this.huz.uniforms; Q.b.value = t.texture; Q.g.value.copy(gun); this.gec(this.huz, this.hz); }
    const S = this.son.uniforms; S.hz.value = this.hz.texture; S.t.value = this.ana.texture; S.b.value = t.texture; S.g.value.copy(gun); S.T.value = U.uT.value % 10; this.gec(this.son, null);
  }
}
// ---------- veriler ----------
export let H = null, S8 = null, D = null, MOD = null, PRN = null;
const doku = (yol, o = {}) => new Promise((ok, ol) => new THREE.TextureLoader().load(yol, t => { Object.assign(t, o); t.needsUpdate = true; ok(t); }, undefined, ol));
export const DOKU = {};
export async function yukle(ilerle, kucuk) {
  let n = 0; const T = 9, say = p => p.then(x => { ilerle(++n / T); return x; }), al = async (y, tip) => { const c = await fetch(y); if (!c.ok) throw new Error(y + ' ' + c.status); return tip === 'j' ? c.json() : c.arrayBuffer(); };
  const V = 'veri/', srgb = { colorSpace: THREE.SRGBColorSpace, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 8 };
  const [dj, db, mj, mb, pj, pb, pan, bulut, yaprak] = await Promise.all([al(V + 'dunya.json', 'j'), al(V + 'dunya.bin'), al(V + 'modeller.json', 'j'), al(V + 'modeller.bin'), al(V + 'prenses.json', 'j'), al(V + 'prenses.bin'), doku(V + (kucuk ? 'dag_kucuk.webp' : 'dag.webp'), { ...srgb, wrapS: THREE.RepeatWrapping, premultiplyAlpha: false }), doku(V + 'bulut.webp', { ...srgb, colorSpace: THREE.NoColorSpace }), doku(V + 'yaprak.webp', { ...srgb })].map(say));
  D = dj; MOD = { j: mj, b: mb }; PRN = { j: pj, b: pb }; Object.assign(DOKU, { pan, bulut, yaprak }); U.tPan.value = pan;
  const N = D.N, u = new Uint16Array(db, 0, N * N), s = new Uint8Array(db, N * N * 2, N * N * 4), hh = i => D.hmin + u[i] / 65535 * (D.hmax - D.hmin), W = N - 1; H = new Float32Array(HN * HN); S8 = s;
  const cr = (a, b, c, d) => (-a + 9 * b + 9 * c - d) / 16;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * 2 * HN + x * 2, q = y * N; H[i] = hh(q + x); H[i + 1] = cr(hh(q + (x - 1 & W)), hh(q + x), hh(q + (x + 1 & W)), hh(q + (x + 2 & W))); }
  for (let y = 0; y < N; y++) for (let x = 0; x < HN; x++) { const r = k => H[((y + k) & W) * 2 * HN + x]; H[(y * 2 + 1) * HN + x] = cr(r(-1), r(0), r(1), r(2)); }
  const f = new Uint16Array(HN * HN * 4), M = HN - 1, hf = THREE.DataUtils.toHalfFloat, dx = 2 * L / HN;
  for (let y = 0; y < HN; y++) for (let x = 0; x < HN; x++) { const i = y * HN + x, a = (H[y * HN + (x - 1 & M)] - H[y * HN + (x + 1 & M)]) / dx, b = (H[(y - 1 & M) * HN + x] - H[(y + 1 & M) * HN + x]) / dx, l = 1 / Math.hypot(a, 1, b); f[i * 4] = hf(H[i]); f[i * 4 + 1] = hf(a * l); f[i * 4 + 2] = hf(b * l); f[i * 4 + 3] = hf(1); }
  const R = THREE.RepeatWrapping, t = new THREE.DataTexture(f, HN, HN, THREE.RGBAFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = R; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; U.tH.value = t;
  const t2 = new THREE.DataTexture(s, N, N); t2.wrapS = t2.wrapT = R; t2.minFilter = THREE.LinearMipmapLinearFilter; t2.magFilter = THREE.LinearFilter; t2.generateMipmaps = true; t2.needsUpdate = true; U.tS.value = t2;
  D.heykel.forEach((h, i) => U.uHey.value[i].set(h[0], h[1], 0, 0)); U.uKale.value.set(D.kale[0], D.kale[1], 0, 0); ilerle(1);
}
// doku orneklemesi piksel merkezli oldugu icin ayni kaydirma burada da var
export function yer(x, z) { const k = HN / L; x = x * k - .5; z = z * k - .5; const a = Math.floor(x), b = Math.floor(z), f = x - a, g = z - b, M = HN - 1, i = (b & M) * HN, j = (b + 1 & M) * HN, p = a & M, q = a + 1 & M; return (H[i + p] * (1 - f) + H[i + q] * f) * (1 - g) + (H[j + p] * (1 - f) + H[j + q] * f) * g; }
export function harita(x, z, k) { const N = 512, a = Math.floor(x / 4) & 511, b = Math.floor(z / 4) & 511; return S8[(b * N + a) * 4 + k] / 255; }
export function model(ad) { const m = MOD.j[ad], b = MOD.b, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(b, m.p, m.n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(b, m.nr, m.n * 4), 4, true)); g.setAttribute('renk', new THREE.BufferAttribute(new Uint8Array(b, m.c, m.n * 4), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(b, m.uv, m.n * 2), 2)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(b, m.f, m.i), 1)); return g; }
