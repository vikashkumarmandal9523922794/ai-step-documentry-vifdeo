import { THREE, MOODS, SETS, PROPS, U, sky, rng, glow, memo } from './world.js';
import { drawPuppet, PW, PH, FOOT } from './puppet.js';
import * as WORLD from './world.js';
import { waveFlags, booms } from './extra.js';
import './extra3.js';
const Q = new URLSearchParams(location.search), STORY = (await import(Q.get('story') || '../story.js')).default;
const GRP = Q.get('g'); if (GRP) { STORY.shots = STORY.shots.filter(s => s.g === GRP); STORY.size = STORY.sizes[GRP]; }
const AMP = STORY.amp || [];
const [W, H] = (Q.get('size') || (STORY.size || [1080, 1920]).join('x')).split('x').map(Number), FPS = STORY.fps || 30;
await document.fonts.load('800 40px Mont'); await document.fonts.load('800 40px PopDev', 'अ'); await document.fonts.load('400 40px Kalam', 'अ'); await document.fonts.load('700 40px Kalam', 'अ');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k), out3 = k => 1 - Math.pow(1 - k, 3), back = k => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
const V = a => new THREE.Vector3(...a);

// ---------- timeline ----------
let acc = 0; const SH = STORY.shots.map((s, i) => { const q = { ...s, i, t0: acc, t1: acc + s.dur }; acc = q.t1; return q; }); const DUR = acc;
const strip = w => w.replace(/[^\p{L}\p{M}\p{N}]/gu, '');
const WORDS = STORY.words || SH.flatMap(s => { const w = (s.text || '').split(/\s+/).filter(Boolean); if (!w.length) return []; const a = s.t0 + (s.lead == null ? .12 : s.lead), b = s.t1 - (s.tail == null ? .3 : s.tail), k = w.map(x => strip(x).length + 1.6 + (/[.,!?…।]$/.test(x) ? 2 : 0)), sum = k.reduce((x, y) => x + y, 0); let c = a; return w.map((x, i) => { const e = c + (b - a) * k[i] / sum, o = { w: x, s: c, e }; c = e; return o; }); });
const CAP = []; for (const w of WORDS) { const l = CAP[CAP.length - 1], sh = SH.findIndex(s => w.s < s.t1); if (l && l.n < 2 && (l.txt + w.w).length < 12 && !/[.,!?…।]$/.test(l.txt) && l.sh === sh) { l.txt += ' ' + w.w; l.e = w.e; l.n++; } else CAP.push({ txt: w.w, s: w.s, e: w.e, n: 1, sh }); } CAP.forEach((c, i) => { const n = CAP[i + 1]; c.e = n && n.s - c.e < .4 ? n.s : c.e + .2; });
const talkAmp = t => { const s_ = SH.find(s => t >= s.t0 && t < s.t1); if (s_ && s_.abs != null && AMP.length) { return clamp(AMP[Math.round((s_.abs + t - s_.t0) * 30)] || 0); } const w = WORDS.find(w => t >= w.s && t < w.e); return w ? clamp(.35 + .65 * Math.abs(Math.sin((t - w.s) * 17))) : 0; };

// ---------- renderer + post ----------
const gl = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); gl.setPixelRatio(1); gl.setSize(W, H, false); gl.outputColorSpace = THREE.LinearSRGBColorSpace; gl.toneMapping = THREE.NoToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
const RT = (w, h, o = {}) => new THREE.WebGLRenderTarget(Math.round(w), Math.round(h), { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...o });
const main = RT(W, H, { samples: 4, depthTexture: new THREE.DepthTexture(W, H) }), b1 = RT(W / 4, H / 4), b2 = RT(W / 4, H / 4), d1 = RT(W / 4, H / 4), d2 = RT(W / 4, H / 4);
const cam2 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(); quad.frustumCulled = false; qs.add(quad);
const VS = 'varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}', pass = (fs, un) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 u;\n' + fs, uniforms: Object.fromEntries(Object.entries(un).map(([k, v]) => [k, { value: v }])), depthTest: false, depthWrite: false });
const blurM = pass(`uniform sampler2D m; uniform vec2 d; uniform float br; void main(){vec3 s=vec3(0.); float w=0.; for(int i=-5;i<=5;i++){float g=exp(-float(i*i)/11.); vec3 c=texture2D(m,u+d*float(i)).rgb; if(br>.5)c*=smoothstep(.8,1.,max(c.r,max(c.g,c.b)))*smoothstep(.5,.95,dot(c,vec3(.33))); s+=c*g; w+=g;} gl_FragColor=vec4(s/w,1.);}`, { m: null, d: new THREE.Vector2(), br: 0 });
const finM = pass(`uniform sampler2D m,b,f,z; uniform vec2 mb; uniform float bloom,sat,dof,foc,near,far,vig,flash; uniform vec3 tint;
 vec3 smp(vec2 q){vec3 c=texture2D(m,q).rgb; float d=texture2D(z,q).r; float vz=near*far/(far-d*(far-near)); float k=dof*clamp(max((vz-foc*1.5)/(foc*5.),(foc*.55-vz)/(foc*.35)),0.,1.); return mix(c,texture2D(f,q).rgb,k);}
 void main(){vec3 c=vec3(0.); float l=length(mb); if(l>.004){for(int i=0;i<14;i++)c+=smp(clamp(u+mb*(float(i)/13.-.5),.001,.999)); c/=14.;} else c=smp(u);
 c+=texture2D(b,u).rgb*bloom; float g=dot(c,vec3(.3,.59,.11)); c=mix(vec3(g),c,sat); c*=tint; c=mix(c,c*c*(3.-2.*c),.28); vec2 q=(u-.5)*vec2(.9,1.); c*=1.-vig*smoothstep(.32,.78,length(q)); c=mix(c,vec3(1.,.97,.9),flash); gl_FragColor=vec4(c,1.);}`, { m: main.texture, b: b2.texture, f: d2.texture, z: main.depthTexture, mb: new THREE.Vector2(), bloom: .4, sat: 1.1, dof: .5, foc: 5, near: .1, far: 900, vig: .38, flash: 0, tint: new THREE.Color() });
const run = (m, t) => { quad.material = m; gl.setRenderTarget(t); gl.render(qs, cam2); };

// ---------- actors ----------
class Actor {
  constructor(d, M) {
    this.d = d; this.who = { seed: d.x || 1, ...(typeof d.who === 'string' ? STORY.cast[d.who] : d.who) }; this.cv = document.createElement('canvas'); this.q = d.q || STORY.q || .6; this.cv.width = PW * this.q; this.cv.height = PH * this.q; this.c = this.cv.getContext('2d'); this.tex = new THREE.CanvasTexture(this.cv); this.tex.anisotropy = 4;
    const k = (this.who.kid ? .68 : 1) * (d.scale || 1) * 2.6, geo = new THREE.PlaneGeometry(k * PW / PH, k); geo.translate(0, k * (.5 - (PH - FOOT) / PH), 0);
    this.m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: .04, color: M.puppet, side: 2 })); this.m.renderOrder = 2;
    this.sh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); this.sh.castShadow = true; this.sh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: this.tex, alphaTest: .5, side: 2 });
    this.g = new THREE.Group(); this.g.add(this.m, this.sh); const s = new THREE.Mesh(new THREE.CircleGeometry(.42 * k / 2.6 * (1 + (this.who.fat || 0) * .5), 24).rotateX(-1.5708), new THREE.MeshBasicMaterial({ map: memo('blob', () => WORLD.canvasTex(64, 64, g => { const q = g.createRadialGradient(32, 32, 4, 32, 32, 32); q.addColorStop(0, 'rgba(25,8,45,.6)'); q.addColorStop(1, 'rgba(25,8,45,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); })), transparent: true, depthWrite: false })); s.position.y = .035; this.g.add(s); this.sunYaw = Math.atan2(M.sun[0], M.sun[2]);
  }
  update(lt, t, cam) {
    const d = this.d, st = { ...d }; for (const k of d.keys || []) if (lt >= k.t) Object.assign(st, k); let [x, z] = st.at || [0, 0], walk = null, dir = st.dir;
    if (st.path) { const p = st.path; let i = 0; while (i < p.length - 1 && lt > p[i + 1][0]) i++; const a = p[i], b = p[Math.min(i + 1, p.length - 1)], k = b === a ? 0 : clamp((lt - a[0]) / (b[0] - a[0])); x = lerp(a[1], b[1], k); z = lerp(a[2], b[2], k); if (a[3] != null) st.y = lerp(a[3], b[3], k) + (a[3] !== b[3] ? Math.sin(k * 3.14) * .12 : 0); if (b !== a && lt >= a[0] && lt < b[0]) { const L = Math.hypot(b[1] - a[1], b[2] - a[2]); walk = (lt - a[0]) / (b[0] - a[0]) * L * 4.6; dir = b[1] - a[1] >= 0 ? 1 : -1; if (Math.abs(b[2] - a[2]) > Math.abs(b[1] - a[1]) * 2 && b[2] < a[2] && st.back == null) st.back = 1; } }
    this.g.position.set(x, (st.y || 0) + .05, z); const yaw = Math.atan2(cam.position.x - x, cam.position.z - z); this.m.rotation.y = yaw; this.sh.rotation.y = this.sunYaw; if (st.jump) this.g.position.y += Math.abs(Math.sin(lt * 4.8)) * .2;
    const pop = st.pop != null ? back(clamp((lt - st.pop) / .3)) : 1; this.g.scale.setScalar(Math.max(.001, pop));
    let swing = null; if (st.swing) { const u = ((lt + (st.swingAt || 0)) / st.swing) % 1; swing = u < .55 ? 1 - ease(u / .55) : u < .72 ? Math.pow((u - .55) / .17, 2) : 1; }
    const hitLean = swing != null ? lerp(-.07, .14, swing) : 0;
    drawPuppet(this.c, { ...this.who, ...(st.look2 || {}) }, { ...st, q: this.q, t: (t + (d.x || 0)) * .76, walk, dir, swing, turn: st.turn != null ? st.turn : walk != null && !st.back ? dir * .75 : 0, talk: st.talk ? talkAmp(t) : 0, lean: (st.lean || 0) + hitLean + (st.shake ? Math.sin(t * 40) * .012 : 0), tilt: (st.tilt || 0) }); this.tex.needsUpdate = true;
  }
}

// ---------- particles ----------
function makeFx(d, M) {
  const R = rng(d.seed || 5), n = d.n || { rain: 900, snow: 700, money: 70, petals: 60, dust: 26, chips: 22, birds: 9 }[d.kind] || 40, g = new THREE.Group(), o = new THREE.Object3D(), P = Array.from({ length: n }, () => [R(), R(), R(), R(), R()]);
  const mk = (geo, m) => { const k = new THREE.InstancedMesh(geo, m, n); k.frustumCulled = false; g.add(k); return k; }, B = (c, a = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: a < 1, opacity: a, side: 2, depthWrite: a >= 1 }), at = d.at || [0, 0, 0];
  let im, up; const put = (i, x, y, z, s, rx = 0, ry = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); typeof s === 'number' ? o.scale.setScalar(s) : o.scale.set(...s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); };
  if (d.kind === 'rain') { im = mk(new THREE.PlaneGeometry(.014, .6), B('#dbe8ff', .5)); up = (l, t) => P.forEach((p, i) => put(i, (p[0] - .5) * 16, 8 - ((p[1] + t * 1.7) % 1) * 9, 5 - p[2] * 18, 1, 0, 0, .1)); }
  else if (d.kind === 'snow') { im = mk(new THREE.CircleGeometry(.028, 6), B('#ffffff', .9)); up = (l, t) => P.forEach((p, i) => put(i, (p[0] - .5) * 16 + Math.sin(t + p[3] * 9) * .4, 7 - ((p[1] + t * (.1 + p[4] * .07)) % 1) * 8, 5 - p[2] * 16, .6 + p[4])); }
  else if (d.kind === 'money') { im = mk(new THREE.PlaneGeometry(.34, .17), new THREE.MeshBasicMaterial({ side: 2, map: WORLD.canvasTex(128, 64, c => { c.fillStyle = '#69c27d'; c.fillRect(0, 0, 128, 64); c.strokeStyle = '#1f6a3c'; c.lineWidth = 6; c.strokeRect(5, 5, 118, 54); c.font = '800 40px Mont'; c.fillStyle = '#1f6a3c'; c.textAlign = 'center'; c.fillText('₹', 64, 46); }) })); up = (l, t) => P.forEach((p, i) => { const a = l - p[3] * 1.1, y = Math.max(.05, 4.8 - a * (1.8 + p[4])), g = y <= .05; put(i, (p[0] - .5) * 5 + Math.sin(a * 3 + p[4] * 9) * .25, a < 0 ? 99 : y, (p[2] - .6) * 4, 1, g ? -1.5 : a * 5 + p[1] * 6, p[1] * 6, g ? p[0] * 6 : a * 3); }); }
  else if (d.kind === 'petals') { im = mk(new THREE.CircleGeometry(.06, 5), B(d.col || '#ffb3cf')); up = (l, t) => P.forEach((p, i) => put(i, ((p[0] + t * .05) % 1 - .5) * 11, 4.5 - ((p[1] + t * .1) % 1) * 4.6, 2 - p[2] * 9, 1, t * 2 + p[3] * 6, t + p[4] * 6, 0)); }
  else if (d.kind === 'chips') { im = mk(new THREE.TetrahedronGeometry(.04), new THREE.MeshLambertMaterial({ color: d.col || '#d9b48a' })); up = l => P.forEach((p, i) => { const per = d.every || .9, a = ((l + (d.off || 0)) % per), u = a - .0, an = .1 + p[0] * 2.1; put(i, at[0] + Math.cos(an) * u * (1 + p[1] * 2.4), at[1] + u * (1.5 + p[2] * 3) - 5.5 * u * u, at[2] + (p[3] - .5) * u, u < .75 ? .5 + p[4] * 1.3 : 0, u * 9, u * 7, 0); }); }
  else if (d.kind === 'birds') { im = mk(new THREE.PlaneGeometry(.5, .07), B('#2a2038')); up = (l, t) => P.forEach((p, i) => put(i, -14 + p[0] * 9 + t * 1.5, 9 + p[1] * 3, -26 - p[2] * 8, 1, 0, 0, Math.sin(t * 9 + p[3] * 6) * .5)); }
  else { im = mk(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ color: d.col || '#f3dfc0', transparent: true, depthWrite: false, map: memo('puff', () => WORLD.canvasTex(128, 128, g => { const q = g.createRadialGradient(64, 64, 6, 64, 64, 60); q.addColorStop(0, 'rgba(255,255,255,.75)'); q.addColorStop(.55, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); })) })); up = (l) => P.forEach((p, i) => { const per = d.every || 1.6, a = ((l + p[3] * (d.burst ? 0 : per)) % per) / per, r = (.12 + p[4] * .3) * (d.size || 1) * (.4 + a * 1.4); put(i, at[0] + (p[0] - .5) * (d.wide || 1.2) * (1 + a), at[1] + p[1] * .3 + a * (d.rise || .8), at[2] + (p[2] - .5) * .8, a > .98 ? 0 : r * (1 - a * a)); }); }
  return { g, up: (l, t) => { g.visible = l >= (d.t || 0) && l < (d.t1 || 99); if (g.visible) { up(l - (d.t || 0), t); im.instanceMatrix.needsUpdate = true; } } };
}

// ---------- shots ----------
function buildShot(s) {
  const M = { ...MOODS[s.mood || 'din'], ...(s.moodOpts || {}) }, sc = new THREE.Scene(); if (s.set === 'kamra' && !s.moodOpts) M.puppet = '#ffeedd'; sc.fog = new THREE.Fog(M.fog, M.fogN, M.fogF);
  const sk = sky(M, s.seed || 1); sc.add(sk, new THREE.HemisphereLight(M.sky, M.ground, M.hemI * 1.8)); const sun = new THREE.DirectionalLight(M.sunCol, M.sunI * 1.2); const c = s.focus || [0, 0, -2]; sun.position.copy(V(M.sun).normalize().multiplyScalar(40)).add(V(c)); sun.target.position.copy(V(c)); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); const r = s.shadowR || 13; Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 90 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 2; sc.add(sun, sun.target);
  sc.add(SETS[s.set](M, s.setOpts || {})); const pr = (s.props || []).map(p => { const g = p.make ? p.make(WORLD) : PROPS[p.kind](p); const [x, y, z] = p.at.length === 3 ? p.at : [p.at[0], 0, p.at[1]]; g.position.set(x, y, z); g.rotation.y = p.rot || 0; g.userData.p = p; g.userData.s = p.scale || 1; g.scale.setScalar(p.scale || 1); sc.add(g); return g; });
  const ac = (s.actors || []).map((a, i) => { const k = new Actor({ x: i * 1.7 + 1, ...a }, M); sc.add(k.g); return k; }); const fx = [...(s.fx || []), ...(M.rain ? [{ kind: 'rain' }] : []), ...(M.snow ? [{ kind: 'snow' }] : [])].map(f => { const k = makeFx(f, M); sc.add(k.g); return k; });
  const fl = []; sc.traverse(o => { if (o.userData.flick) fl.push(o); }); return { M, sc, sk, ac, pr, fx, fl };
}
const camera = new THREE.PerspectiveCamera(40, W / H, .1, 900); let cur = null, curI = -1;
const ctxO = document.getElementById('out'); ctxO.width = W; ctxO.height = H; const o2 = ctxO.getContext('2d');
function caption(t) { const c = CAP.find(c => t >= c.s && t < c.e); if (!c || STORY.captions === false) return; const k = clamp((t - c.s) / .09), sz = W * (STORY.captionSize || .058), sc = .86 + .14 * back(k); o2.save(); o2.translate(W / 2, H * (STORY.captionY || .7)); o2.scale(sc, sc); let f = sz; o2.font = `800 ${f}px Mont, PopDev, sans-serif`; const w = o2.measureText(c.txt).width; if (w > W * .84) { f *= W * .84 / w; o2.font = `800 ${f}px Mont, PopDev, sans-serif`; } o2.textAlign = 'center'; o2.textBaseline = 'middle'; o2.lineJoin = 'round'; o2.shadowColor = 'rgba(0,0,0,.55)'; o2.shadowBlur = sz * .22; o2.shadowOffsetY = sz * .07; o2.lineWidth = sz * .24; o2.strokeStyle = '#0d0a12'; o2.strokeText(c.txt, 0, 0); o2.shadowColor = 'transparent'; o2.fillStyle = '#fff'; o2.fillText(c.txt, 0, 0); o2.restore(); }
const WT = .17; // whip length each side of a cut
function renderFrame(f) {
  const t = Math.min(f / FPS, DUR - 1e-4), i = SH.findIndex(s => t >= s.t0 && t < s.t1), s = SH[i], lt = t - s.t0; if (i !== curI) { if (cur) cur.sc.traverse(o => { if (o.isInstancedMesh) o.dispose(); if (o.isMesh) o.geometry.dispose(); }); cur = buildShot(s); curI = i; }
  U.time.value = t; const K = s.cam, S = cur; let a = K[0], b = K[0], k = 0; for (let j = 0; j < K.length - 1; j++) if (lt >= (K[j].t || 0)) { a = K[j]; b = K[j + 1]; k = clamp((lt - (a.t || 0)) / ((b.t == null ? s.dur : b.t) - (a.t || 0))); k = b.ease === 'linear' ? k : b.ease === 'out' ? out3(k) : ease(k); }
  const p = V(a.pos).lerp(V(b.pos), k), l = V(a.look).lerp(V(b.look), k), h = s.hand == null ? 1 : s.hand; p.x += (Math.sin(t * 1.1) * .03 + Math.sin(t * 2.3) * .012) * h; p.y += (Math.sin(t * 1.5 + 2) * .02) * h; for (const q of s.hits || []) { const u = lt - q; if (u >= 0 && u < .3) { const m = .09 * (1 - u / .3); p.x += Math.sin(u * 90) * m; p.y += Math.cos(u * 77) * m; } }
  camera.fov = lerp(a.fov || 50, b.fov || a.fov || 50, k); camera.position.copy(p); camera.lookAt(l); const foc = p.distanceTo(l); camera.rotateZ((s.roll || 0) + Math.sin(t * .9) * .004 * h); let mb = [0, 0], flash = 0;
  const trO = s.tr || 'cut', prev = SH[i - 1], trI = prev ? prev.tr || 'cut' : null, last = i === SH.length - 1; if (!last && trO === 'whip' && s.t1 - t < WT) { const u = Math.pow(1 - (s.t1 - t) / WT, 2); camera.rotateY(-u * .55); mb[0] = u * .5; } if (trI === 'whip' && lt < WT) { const u = Math.pow(1 - lt / WT, 2); camera.rotateY(u * .55); mb[0] = u * .5; }
  if (!last && trO === 'up' && s.t1 - t < WT) { const u = Math.pow(1 - (s.t1 - t) / WT, 2); camera.rotateX(u * .5); mb[1] = u * .4; } if (trI === 'up' && lt < WT) { const u = Math.pow(1 - lt / WT, 2); camera.rotateX(-u * .5); mb[1] = u * .4; } if (trI === 'flash' && lt < .3) flash = (1 - lt / .3) * .85;
  camera.updateProjectionMatrix(); camera.updateMatrixWorld(); S.sk.position.copy(camera.position).setY(0);
  S.ac.forEach(q => q.update(lt, t, camera)); S.fx.forEach(q => q.up(lt * .8, t * .8)); S.fl.forEach((q, j) => q.scale.set(1 + Math.sin(t * 17 + j) * .1, 1 + Math.sin(t * 13 + j * 2) * .18, 1)); S.pr.forEach(g => { const q = g.userData.p; if (q.pop != null) g.scale.setScalar(Math.max(.001, g.userData.s * back(clamp((lt - q.pop) / .3)))); if (q.move) q.move(g, lt, t); }); waveFlags(S.sc, t); booms(S.sc, lt); if (s.update) s.update({ lt, t, scene: S.sc, camera, WORLD });
  gl.setRenderTarget(main); gl.clear(); gl.render(S.sc, camera); const B = (m, d, x, y, br) => { blurM.uniforms.m.value = m; blurM.uniforms.d.value.set(x / W, y / H); blurM.uniforms.br.value = br; run(blurM, d); };
  B(main.texture, b1, 6, 0, 1); B(b1.texture, b2, 0, 6, 0); B(main.texture, d1, 2.6, 0, 0); B(d1.texture, d2, 0, 2.6, 0);
  const u = finM.uniforms; u.mb.value.set(...mb); u.flash.value = flash; u.bloom.value = S.M.bloom; u.sat.value = S.M.sat; u.dof.value = s.dof == null ? .55 : s.dof; u.foc.value = foc; u.tint.value.set(S.M.tint); run(finM, null);
  o2.drawImage(gl.domElement, 0, 0); caption(t); gl.setRenderTarget(null);
}
window.frames_total = Math.round(DUR * FPS); window.info = { W, H, FPS, DUR, shots: SH.map(s => [Math.round(s.t0 * FPS), Math.round(s.t1 * FPS), s.name]), captions: CAP };
window.renderFrame = renderFrame; window.shotTimes = SH.map(s => [s.name, s.t0, s.t1]); window.grab = q => ctxO.toDataURL('image/jpeg', q || .94); window.ready = true;
if (!navigator.webdriver) { const z = performance.now(); (function lp() { renderFrame(Math.floor((performance.now() - z) / 1000 * FPS) % window.frames_total); requestAnimationFrame(lp); })(); } // live preview in a normal browser
