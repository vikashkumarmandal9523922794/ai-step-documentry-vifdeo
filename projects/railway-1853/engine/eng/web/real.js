// Realistic layer over the cartoon engine: linear light, PBR surfaces with noise-made detail (normal + roughness + dirt),
// natural sky, soft relief light on the characters, ambient occlusion, sun shafts, ACES grade.
import * as THREE from './vendor/three.module.js';
import { MOODS, U, memo, rng, canvasTex } from './world.js';
const V3 = THREE.Vector3, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
// ---- tiling noise + detail maps: RG = normal, B = brightness, A = roughness ----
const P = (() => { const R = rng(77), p = new Float32Array(65536); for (let i = 0; i < 65536; i++) p[i] = R(); return p; })(), H2 = (x, y) => P[((x & 255) << 8) | (y & 255)];
const pn = (u, v, px, py, s) => { const x = u * px, y = v * py, i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), h = (p, q) => H2((p % px) + s * 37, (q % py) + s * 91); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };
const pf = (u, v, px, py, s = 0, o = 4) => { let r = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { r += a * pn(u, v, px, py, s + i); n += a; a *= .5; px *= 2; py *= 2; } return r / n; };
const detail = (bump, fn, amp = .8, n = 512) => { bump *= 1.7; const h = new Float32Array(n * n), d = new Uint8Array(n * n * 4), B1 = new Float32Array(n * n); let mu = 0, sq = 0; for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i++) { const q = fn(x / n, y / n); h[i] = q[0]; B1[i] = q[1]; mu += q[1]; sq += q[1] * q[1]; d[i * 4 + 3] = clamp(q[2]) * 255; }
  mu /= n * n; const sd = Math.sqrt(sq / n / n - mu * mu); for (let i = 0; i < n * n; i++) d[i * 4 + 2] = clamp(.5 + (B1[i] - mu) / sd * .17 * amp) * 255;
  const g = (a, b) => h[((b + n) % n) * n + (a + n) % n]; for (let y = 0, i = 0; y < n; y++) for (let x = 0; x < n; x++, i++) { const dx = (g(x - 1, y) - g(x + 1, y)) * bump, dy = (g(x, y - 1) - g(x, y + 1)) * bump, l = 1 / Math.hypot(dx, dy, 1); d[i * 4] = (dx * l * .5 + .5) * 255; d[i * 4 + 1] = (dy * l * .5 + .5) * 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = 1000; t.magFilter = 1006; t.minFilter = 1008; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
const DET = {
  plaster: () => detail(5, (u, v) => { const a = pf(u, v, 5, 5, 1, 6), f = pf(u, v, 60, 60, 3, 2), c = Math.pow(1 - Math.abs(pf(u, v, 5, 5, 9, 4) * 2 - 1), 30); return [a * .8 + f * .25 - c * .22, .8 + a * .42 + (f - .5) * .3 - c * .1, .9]; }, 0.42),
  wood: () => detail(5, (u, v) => { const w = pf(u, v, 3, 2, 1, 3) * .25, g = pf(u + w * .08, v, 46, 3, 2, 3), cr = Math.pow(1 - Math.abs(pf(u + w * .1, v, 9, 1, 9, 2) * 2 - 1), 22); return [g * .6 - cr * .9, .72 + .55 * g - cr * .45, .62 + g * .25]; }, 0.75),
  soil: () => detail(6, (u, v) => { const a = pf(u, v, 8, 8, 1, 6), b = pf(u, v, 60, 60, 3, 3), p = ss(.66, .74, pf(u, v, 34, 34, 6, 2)); return [a * .7 + b * .3 + p * .35, .55 + a * .72 + (b - .5) * .5 + p * .2, .95 - p * .2]; }, 0.85),
  stone: () => detail(9, (u, v) => { const a = pf(u, v, 4, 5, 2, 6), c = Math.pow(1 - Math.abs(pf(u, v, 5, 6, 7, 4) * 2 - 1), 14), f = pf(u, v, 60, 60, 4, 2); return [a * 1.5 - c * .28 + f * .2, .5 + a * .95 + (f - .5) * .45 - c * .14, .9]; }, .85),
  metal: () => detail(1.6, (u, v) => { const a = pf(u, v, 6, 6, 2, 5), s = pf(u, v, 3, 90, 5, 2), r = ss(.56, .72, a); return [a * .4 + s * .1 + r * .3, 1.02 - r * .28 + (s - .5) * .12, .26 + r * .4 + s * .14]; }, 0.4),
  cloth: () => detail(2.4, (u, v) => { const x = Math.abs(Math.sin(u * 3.14159 * 64)), y = Math.abs(Math.sin(v * 3.14159 * 64)), s = pf(u, v, 5, 5, 2, 5); return [(x + y) * .3 + pf(u, v, 6, 6, 3, 3) * 1.6, .86 + (s - .5) * .4 + (x + y - 1) * .09, .96]; }, 0.55),
  paper: () => detail(1.5, (u, v) => { const a = pf(u, v, 5, 5, 2, 5), f = pf(u, v, 70, 70, 4, 2); return [a * .5 + f * .3, .9 + (a - .5) * .3 + (f - .5) * .08, .92]; }, 0.3),
};
const DS = { stone: .22, plaster: .42, wood: .8, soil: .5, metal: .6, cloth: 1.6, paper: .8 }, NS = { stone: 1.1, plaster: .8, wood: .8, soil: 1, metal: .35, cloth: .7, paper: .3 };
const lin = c => { const k = new THREE.Color(c); k.r = Math.pow(k.r, 2.2); k.g = Math.pow(k.g, 2.2); k.b = Math.pow(k.b, 2.2); return k; };
const DEC = ' diffuseColor.rgb=pow(max(diffuseColor.rgb,0.),vec3(2.2));';
export const ENV = { dust: { value: new THREE.Color() }, dk: { value: 0 } };
const real = new WeakMap(), done = new WeakSet();
function toReal(m) {
  if (real.has(m)) return real.get(m); let r = m;
  if (m.isMeshLambertMaterial && (!m.vertexColors || m.userData.k) && !m.alphaTest && !m.transparent && !Object.hasOwn(m, 'onBeforeCompile')) {
    const k = m.userData.k || 'plaster', o = m.userData.o || {}; r = new THREE.MeshStandardMaterial({ map: m.map, color: m.color, side: m.side, vertexColors: m.vertexColors, emissive: lin(m.emissive), emissiveMap: m.emissiveMap, metalness: k === 'metal' ? .55 : 0, roughness: 1 });
    r.envMapIntensity = k === 'metal' ? 1.1 : k === 'wood' ? .5 : .3; r.userData.k = k;
    r.onBeforeCompile = s => { s.uniforms.dT = { value: memo('det' + k, DET[k]) }; s.uniforms.dS = { value: (o.ds || 1) * DS[k] }; s.uniforms.dN = { value: NS[k] }; s.uniforms.dC = ENV.dust; s.uniforms.dK = ENV.dk;
      s.vertexShader = 'varying vec3 oP,oN; varying float wY;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n oP=position; oN=normal; wY=(modelMatrix*vec4(position,1.)).y;');
      s.fragmentShader = 'varying vec3 oP,oN; varying float wY; uniform sampler2D dT; uniform float dS,dN,dK; uniform vec3 dC; uniform mat3 normalMatrix; vec4 dA;\n' + s.fragmentShader
        .replace('#include <color_fragment>', `#include <color_fragment>\n${DEC} vec3 bw=pow(abs(oN),vec3(6.)); bw/=bw.x+bw.y+bw.z; vec4 tx=texture2D(dT,oP.zy*dS),ty=texture2D(dT,oP.xz*dS),tz=texture2D(dT,oP.xy*dS); dA=tx*bw.x+ty*bw.y+tz*bw.z; float big=texture2D(dT,(oP.xz+oP.yy*.7)*dS*.13+.37).b; float mid=texture2D(dT,(oP.xz+oP.yy*.6)*dS*.41+.11).b; big=mix(big,mid,.4); vec4 fx=texture2D(dT,oP.zy*dS*3.7+.21),fy=texture2D(dT,oP.xz*dS*3.7+.21),fz=texture2D(dT,oP.xy*dS*3.7+.21); float fb=dot(vec3(fx.b,fy.b,fz.b),bw); dA.b=clamp(dA.b*.68+fb*.32,0.,1.); diffuseColor.rgb*=pow(dA.b*2.,1.15)*mix(.5,1.32,smoothstep(.3,.62,big)); float du=dK*(smoothstep(.75,.0,wY)*.55+smoothstep(.55,1.,normalize(oN).y)*.28)*smoothstep(.3,.6,dA.b*.6+big*.5); diffuseColor.rgb=mix(diffuseColor.rgb,dC*(.35+1.1*dA.b),du*.8);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(roughness*dA.a+du*.4,.05,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=metalness*(1.-du);')
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n vec2 nx=tx.rg*2.-1.+(fx.rg-.5),ny=ty.rg*2.-1.+(fy.rg-.5),nz=tz.rg*2.-1.+(fz.rg-.5); vec3 of=vec3(0.,nx.y,nx.x)*bw.x+vec3(ny.x,0.,ny.y)*bw.y+vec3(nz.x,nz.y,0.)*bw.z; normal=normalize(normal+normalize(normalMatrix*of+1e-5)*length(of)*dN);`);
    }; r.customProgramCacheKey = () => 'real' + !!m.vertexColors; if (k === 'metal' || k === 'wood') metal.add(r);
  } else if (!m.isShaderMaterial && !done.has(m)) { done.add(m); const old = m.onBeforeCompile, key = old.toString() + (m.userData.w || ''), a = m.isSpriteMaterial ? '#include <map_fragment>' : '#include <color_fragment>'; m.onBeforeCompile = (s, g) => { old.call(m, s, g); s.fragmentShader = s.fragmentShader.replace(a, `${a}\n${DEC}`); }; m.customProgramCacheKey = () => key + 'lin'; if (m.isSpriteMaterial || (m.isMeshBasicMaterial && !m.map)) m.fog = false; if (m.emissive && m.emissive.r) m.emissive = lin(m.emissive); m.needsUpdate = true; }
  real.set(m, r); return r;
}
const metal = new Set();
export function realise(root) { const kill = []; root.traverse(o => { if (!o.material || o.userData.keep) return; if (o.material.side === 1 && o.material.isMeshBasicMaterial) { kill.push(o); return; } o.material = Array.isArray(o.material) ? o.material.map(toReal) : toReal(o.material); }); kill.forEach(o => { o.geometry.dispose(); o.removeFromParent(); }); }
export function setEnv(t) { for (const m of metal) if (m.envMap !== t) { const f = !m.envMap; m.envMap = t; if (f) m.needsUpdate = true; } }

// ---- natural moods ----
Object.assign(MOODS, {
  din: { top: '#2c68ad', mid: '#7fb0d8', low: '#dfe6e2', sun: [.6, .72, .5], sunCol: '#ffeccb', sunI: 5.4, sky: '#a9c6ec', ground: '#a88a64', hemI: 1.5, fog: '#cfd8d8', fogN: 22, fogF: 260, cloudTop: '#ffffff', cloudLow: '#a9b4c6', cover: .5, puppet: '#ffffff', bloom: .55, sat: .98, tint: '#fffaf2', ex: .92, dust: '#c79a68', dk: .9 },
  subah: { top: '#3d6fae', mid: '#a5bfd6', low: '#ffdcae', skySun: [.5, .2, -1], sun: [.8, .42, .42], sunCol: '#ffcf8e', sunI: 6, sky: '#b4c8e8', ground: '#a5835f', hemI: 1.25, fog: '#ecd6b6', fogN: 14, fogF: 170, cloudTop: '#fff0d8', cloudLow: '#b5a4b8', cover: .55, puppet: '#fff6ea', bloom: .8, sat: .98, tint: '#fff6ea', ex: .9, dust: '#c99c6a', dk: .9 },
  shaam: { top: '#4a5f88', mid: '#c49a86', low: '#ffbe78', skySun: [-.4, .13, -1], sun: [-.8, .34, .36], sunCol: '#ff9a4a', sunI: 6, sky: '#a8a6bc', ground: '#8a6248', hemI: 1.15, fog: '#e0a07a', fogN: 12, fogF: 160, cloudTop: '#ffd3a0', cloudLow: '#8a7078', cover: .6, puppet: '#ffe9d8', bloom: 1, sat: 1, tint: '#fff2e6', ex: .92, dust: '#b98458', dk: .8 },
  raat: { top: '#060a16', mid: '#121c36', low: '#26344c', skySun: [.4, .5, -1], sun: [-.4, .75, .5], sunCol: '#a9bcf0', sunI: 1.5, sky: '#6e80ae', ground: '#38363f', hemI: .75, fog: '#151d2c', fogN: 10, fogF: 120, cloudTop: '#6f86bc', cloudLow: '#1c2850', cover: .45, puppet: '#dfe2f0', bloom: 1.2, sat: 1.0, tint: '#eaf0ff', ex: 1.15, stars: 1, dust: '#6a5a50', dk: .5 },
  barish: { top: '#4b586c', mid: '#7a8798', low: '#a9b2b8', sun: [.2, .9, .3], sunCol: '#d0dae8', sunI: 1.6, sky: '#a3b2c6', ground: '#4c4a50', hemI: 1.9, fog: '#8f9aa6', fogN: 6, fogF: 80, cloudTop: '#a9b2bf', cloudLow: '#565f70', cover: .95, puppet: '#d3dbea', bloom: .5, sat: .88, tint: '#f0f5ff', ex: .95, rain: 1, dust: '#5a4a3c', dk: .8 },
});
export const linM = M => { const o = { ...M }; for (const k of ['top', 'mid', 'low', 'sunCol', 'sky', 'ground', 'fog', 'cloudTop', 'cloudLow', 'dust']) if (M[k]) o[k] = '#' + lin(M[k]).getHexString(), o['_' + k] = lin(M[k]); return o; };
// ---- sky: gradient, sun, lit cloud heaps from layered noise ----
export function realSky(M, seed = 1) {
  const sd = new V3(...(M.skySun || M.sun)).normalize(), c = k => ({ value: M['_' + k] });
  const m = new THREE.Mesh(new THREE.SphereGeometry(480, 32, 20), new THREE.ShaderMaterial({ side: 1, depthWrite: false, uniforms: { a: c('top'), b: c('mid'), c: c('low'), w: c('cloudTop'), l: c('cloudLow'), sc: c('sunCol'), s: { value: sd }, cv: { value: M.cover == null ? .5 : M.cover }, st: { value: M.stars || 0 }, sg: { value: M.stars ? .35 : 1 }, t: U.time, o: { value: seed * 7.3 } },
    vertexShader: 'varying vec3 p; void main(){p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 p; uniform vec3 a,b,c,w,l,s,sc; uniform float cv,st,t,o,sg; float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);} float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 q){return n(q)*.5+n(q*2.07+3.1)*.25+n(q*4.3+7.)*.13+n(q*8.9)*.07+n(q*18.)*.05;}
    void main(){vec3 d=normalize(p); float y=max(d.y,0.); vec3 k=mix(c,b,smoothstep(0.,.2,y)); k=mix(k,a,smoothstep(.12,.7,y)); float g=max(dot(d,s),0.); vec3 sun=sc*sg*(pow(g,6.)*.35+pow(g,60.)*.9+pow(g,900.)*3.+smoothstep(.9988,.9994,g)*22.); k+=sun;
    vec2 q=d.xz/(d.y+.22)*1.35+o+t*.006; q.y*=1.5; float f=fb(q+fb(q*1.7)*.35); vec2 e=normalize(s.xz+1e-3)*.16; float f2=fb(q+e+fb((q+e)*1.7)*.35); float th=mix(.68,.3,cv); float m=smoothstep(th,th+.17,f)*smoothstep(.0,.13,d.y); float li=clamp(.62+(f-f2)*3.6,0.,1.); vec3 cc=mix(l,w*1.15,li)*(1.-.35*smoothstep(th+.1,th+.4,f)); cc+=sc*sg*pow(g,10.)*.7*(1.-m*.7); k=mix(k,mix(cc,c,smoothstep(.22,.02,d.y)*.7),m*.93);
    if(st>.5){vec2 v=floor(vec2(atan(d.z,d.x)*95.,d.y*150.)); float r=h(v); vec2 e2=fract(vec2(atan(d.z,d.x)*95.,d.y*150.))-.5; k+=step(.985,r)*smoothstep(.2,.0,length(e2))*(.6+.4*sin(t*3.+r*900.))*smoothstep(.02,.3,d.y)*(1.-m)*.8;}
    gl_FragColor=vec4(k,1.);}` })); m.renderOrder = -10; m.userData.keep = 1; m.frustumCulled = false; const g = new THREE.Group(); g.add(m); return g;
}
// ---- characters: the drawing gets volume (relief light from its own shape), cloth weave, rim light ----
export const puppetMat = (tex, M, sit) => new THREE.ShaderMaterial({ transparent: true, side: 2, uniforms: { m: { value: tex }, d: { value: memo('detcloth', DET.cloth) }, L: { value: new V3(0, 0, 1) }, sc: { value: M._sunCol }, sk: { value: M._sky }, gr: { value: M._ground }, si: { value: M.sunI * .235 }, hi: { value: M.hemI * .42 }, pc: { value: lin(M.puppet) }, fc: { value: M._fog }, fg: { value: new THREE.Vector2(M.fogN, M.fogF) }, wk: { value: M.warm || 0 }, off: { value: tex.image.width / 1536 }, pl: { value: [new V3(0, 0, 1), new V3(0, 0, 1), new V3(0, 0, 1)] }, pk: { value: [new THREE.Color(0, 0, 0), new THREE.Color(0, 0, 0), new THREE.Color(0, 0, 0)] } },
  vertexShader: 'varying vec2 u; varying float z; void main(){u=uv; vec4 v=modelViewMatrix*vec4(position,1.); z=-v.z; gl_Position=projectionMatrix*v;}',
  fragmentShader: `varying vec2 u; varying float z; uniform sampler2D m,d; uniform vec3 L,sc,sk,gr,pc,fc; uniform float si,hi,off; uniform vec2 fg; uniform vec3 pl[3],pk[3];
  float H(vec2 q,float l){vec4 c=textureLod(m,q,l); float y=dot(c.rgb,vec3(.3,.6,.1)); return c.a*(.35+.65*smoothstep(.1,.3,y));}
  vec2 G(float r,float l){return vec2(H(u+vec2(r,0.),l)-H(u-vec2(r,0.),l),H(u+vec2(0.,r),l)-H(u-vec2(0.,r),l));}
  void main(){vec4 c=texture2D(m,u); if(c.a<.04)discard; vec3 a=pow(c.rgb/max(1.,1.),vec3(2.2)); float hd=smoothstep(.55,.62,u.y);
  float lo=log2(max(off,.1)); vec2 g=G(.004,max(0.,2.3+lo))*.5+G(.011,3.7+lo)*.85+G(.026,5.+lo)*1.0+G(.05,6.+lo)*.7;
  float wh=smoothstep(.55,.85,min(a.r,min(a.g,a.b)))*smoothstep(.12,.03,max(a.r,max(a.g,a.b))-min(a.r,min(a.g,a.b))); float ink=1.-smoothstep(.015,.06,dot(a,vec3(.33)));
  vec2 w=texture2D(d,u*7.).rg*2.-1.; float wb=texture2D(d,u*7.).b*2., wl=texture2D(d,u*1.7+.3).b*2.; float cl=(1.-hd*.75)*(1.-ink);
  vec3 n=normalize(vec3(-g*1.55+w*.24*cl,.6)); float nl=dot(n,L); vec3 df=vec3(smoothstep(-.3,.95,nl),smoothstep(-.2,.95,nl),smoothstep(-.13,.95,nl))*1.2;
  a*=mix(1.,wb*wl*1.02,.42*cl); a=mix(a,vec3(.055,.034,.026),ink*.55); a=mix(a,a*vec3(1.,.955,.9),hd*wh);
  vec3 am=mix(gr,sk,n.y*.5+.5)*hi+sk*.06; float oc=mix(.55,1.,smoothstep(.03,.28,u.y))*mix(1.,.72,smoothstep(.56,.5,u.y)*smoothstep(.4,.52,u.y));
  vec3 o=a*(am*oc+sc*df*si)*pc; for(int i=0;i<3;i++){float q=dot(n,pl[i]); o+=a*pk[i]*vec3(smoothstep(-.5,1.,q),smoothstep(-.42,1.,q),smoothstep(-.35,1.,q)); o+=pk[i]*pow(1.-n.z,2.)*.35*max(0.,dot(normalize(n.xy+1e-4),pl[i].xy))*(.3+a);} vec3 hv=normalize(L+vec3(0.,0.,1.)); float sp=pow(max(dot(n,hv),0.),42.)*.16*hd+pow(max(dot(n,hv),0.),14.)*.025; o+=sc*si*sp*(1.-ink*.5);
  float ed=pow(1.-n.z,2.2); o+=(sc*si*.55*max(0.,dot(normalize(n.xy+1e-4),normalize(L.xy+vec2(0.,.35))))+sk*.12)*ed*(.25+a); o+=vec3(.02,.014,.012)*ink*.4;
  float f=smoothstep(fg.x,fg.y,z); o=mix(o,fc,f); gl_FragColor=vec4(o,c.a);}` });
// soft smoke / dust sheet: lit puffs made of noise
export const puffTex = () => memo('puffR', () => canvasTex(256, 256, g => { const im = g.createImageData(256, 256); for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const u = (x - 128) / 128, v = (y - 128) / 128, n = pf(x / 256, y / 256, 4, 4, 3, 5), r = Math.hypot(u, v) + (n - .5) * .75, a = ss(.92, .25, r) * (.55 + .6 * n), l = clamp(.72 - v * .3 + (n - .5) * 1.1), i = (y * 256 + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = 120 + l * 135; im.data[i + 3] = clamp(a) * 255; } g.putImageData(im, 0, 0); }));
