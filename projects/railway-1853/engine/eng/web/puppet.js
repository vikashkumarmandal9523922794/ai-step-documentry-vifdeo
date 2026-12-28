// 2D cartoon puppet: drawn on a canvas, placed as a flat card in the 3D world.
// Canvas is 1536x1536, the feet stand at y=1490, 1 unit = 1 px.
export const PW = 1536, PH = 1536, FOOT = 1490;
const INK = '#2a1a17', T = Math.PI * 2, HD = 205;           // HD = head radius
const lerp = (a, b, k) => a + (b - a) * k;
export const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16); const f = c => Math.max(0, Math.min(255, Math.round(k < 0 ? c * (1 + k) : c + (255 - c) * k))); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };

// pose: arm angles [shoulder, elbow] in radians, 0 = hanging down, + = outward / up. legs [hip, knee]
export const POSES = {
  stand: { L: [.28, -.12], R: [.28, -.12] },
  talk: { L: [.35, 1.5], R: [.25, -.1] },
  explain: { L: [.7, 1.4], R: [.7, 1.4] },
  point: { L: [.25, -.1], R: [1.5, .05] },
  up: { L: [2.5, .35], R: [2.5, .35] },
  hips: { L: [1.0, -2.0], R: [1.0, -2.0] },
  think: { L: [.5, -1.6], R: [.5, 2.1] },
  cry: { L: [.9, 1.95], R: [.9, 1.95] },
  fold: { L: [.55, -1.95], R: [.55, -1.95] },
  carry: { L: [.75, -1.35], R: [.75, -1.35] },
  laugh: { L: [.8, -1.9], R: [1.7, .7] },
  hammer: { L: [1.2, -.6], R: [2.4, .3] },
  sit: { L: [.35, -.5], R: [.35, -.5], sit: 1 },
  pray: { L: [.62, -2.35], R: [.62, -2.35] }, wave: { L: [.25, -.1], R: [2.2, .75] }, pointL: { L: [1.55, .05], R: [.7, -1.7] }, pointUpL: { L: [2.05, .1], R: [.3, -.1] },
  raise: { L: [.3, -.1], R: [2.3, .5] }, write: { L: [.55, -1.5], R: [.75, -1.15] }, hold: { L: [.25, -.1], R: [.75, 1.3] }, aim: { L: [1.1, .3], R: [1.35, .1] }, shake: { L: [.2, -.1], R: [1.15, .35] }, shakeL: { L: [1.15, .35], R: [.2, -.1] }, bow: { L: [.35, -.9], R: [.35, -.9] },
};
const A = { nose: 0 }; const t2 = w => (w._t || 0) * 3;

function ball(c, x, y, rx, ry, col, dark, lw) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, T); c.fillStyle = col; c.fill();
  c.save(); c.clip(); const g = c.createRadialGradient(x - rx * .3, y - ry * .35, rx * .25, x - rx * .1, y - ry * .1, rx * 1.3);
  g.addColorStop(0, 'rgba(255,255,255,.0)'); g.addColorStop(.62, 'rgba(0,0,0,0)'); g.addColorStop(1, dark); c.fillStyle = g; c.fillRect(x - rx, y - ry, rx * 2, ry * 2); c.restore();
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, T); c.lineWidth = lw * .42; c.strokeStyle = INK; c.stroke();
}
const stroke = (c, lw, col = INK) => { c.lineWidth = col === INK && lw < 26 ? lw * .42 : lw; c.strokeStyle = col; c.lineCap = c.lineJoin = 'round'; c.stroke(); };
function limb(c, pts, w, col) { c.beginPath(); c.moveTo(...pts[0]); c.quadraticCurveTo(...pts[1], ...pts[2]); stroke(c, w + 27); if (col) { c.beginPath(); c.moveTo(...pts[0]); c.quadraticCurveTo(...pts[1], ...pts[2]); stroke(c, w + 17, col); } }

// who: { skin, body:'kurta|hoodie|vest|coat|saree|shirt', color, color2, legs, hair:'bowl|short|bald|bun|long|curly', hairColor, hat:'cap|topi|turban|helmet|police|straw', hatColor, beard:0..1, mustache, glasses, fat, kid }
// s: { pose, face, talk:0..1, look:[x,y], turn:-1..1, back, walk:phase|null, t, hold, swing }
export function drawPuppet(c, who, s) {
  const Q = s.q || 1; c.setTransform(Q, 0, 0, Q, 0, 0); c.clearRect(0, 0, PW, PH);
  who._t = s.t; const t = s.t || 0, fat = who.fat || 0, P = typeof s.pose === 'object' ? s.pose : POSES[s.pose || 'stand'], sit = P.sit || 0;
  const skin = who.skin || '#fbf8f2', limbC = who.limb || '#2a1c22', col = who.color || '#d9a520', col2 = who.color2 || shade(col, -.35);
  const turn = s.back ? 0 : (s.turn || 0), w = s.walk, br = Math.sin(t * 2.6 + (who.seed || 0)) * 3;
  const bob = w != null ? -Math.abs(Math.sin(w)) * 20 : br, cx = PW / 2;
  const hipY = (sit ? FOOT - 175 : FOOT - 330) + bob, bw = 128 + fat * 88, bh = 370, topY = hipY - bh + 25, headY = topY - HD + 52;
  c.save(); if (s.lean) { c.translate(cx, FOOT); c.rotate(s.lean); c.translate(-cx, -FOOT); }
  if (s.squash) { c.translate(cx, FOOT); c.scale(1 + s.squash * .5, 1 - s.squash); c.translate(-cx, -FOOT); }
  // legs
  const legC = who.legs || ({ vest: who.pants, shirt: who.pants, kurta: '#e2d6bd', coat: shade(col, -.45), saree: shade(col, -.3) })[who.body] || limbC, robe = who.body === 'saree' || who.body === 'kurta' || who.body === 'coat';
  for (const sd of [-1, 1]) {
    const a = w != null ? Math.sin(w + (sd > 0 ? Math.PI : 0)) * .55 : 0, hx = cx + sd * (52 + fat * 22), lift = w != null ? Math.max(0, Math.cos(w + (sd > 0 ? Math.PI : 0))) * 55 : 0;
    const fx = sit ? hx + sd * 10 : hx + Math.sin(a) * 210, fy = FOOT - 14 - lift, dir = s.dir || (turn >= 0 ? 1 : -1);
    limb(c, [[hx, hipY - 30], [sit ? hx + sd * 16 : hx + Math.sin(a) * 150 + (w != null ? lift * .7 * dir : 0), sit ? hipY + 60 : (hipY + fy) / 2], [fx, fy]], 20, legC);
    c.beginPath(); c.ellipse(fx + (w != null || Math.abs(turn) > .4 ? 20 * dir : sd * 16), fy + 6, 42, 20, 0, 0, T); c.fillStyle = who.shoes || '#5a3524'; c.fill(); stroke(c, 10);
  }
  // arms
  const armL = 168, hand = {}, arm = (k) => {
    const sd = k === 'L' ? -1 : 1; let [a1, a2] = P[k]; if (w != null && !P.keep) { a1 = .3 + Math.sin(w + (sd > 0 ? 0 : Math.PI)) * .35 * sd; a2 = .3; }
    if (s.swing != null && k === 'R') { a1 = lerp(2.15, 1.2, s.swing); a2 = lerp(.45, .1, s.swing); } if (s.swing != null && k === 'L') { a1 = .9; a2 = .55; }
    a1 += Math.sin(t * 2.1 + sd) * .025; const sx = cx + sd * (bw * .66), sy = topY + 92;
    const ex = sx + sd * Math.sin(a1) * armL, ey = sy + Math.cos(a1) * armL, hx = ex + sd * Math.sin(a1 + a2) * armL, hy = ey + Math.cos(a1 + a2) * armL;
    c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(hx, hy); stroke(c, 50); const sl = who.sleeve || (who.body === 'vest' ? skin : col);
    if (sl) { c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.lineTo(lerp(ex, hx, .97), lerp(ey, hy, .97)); stroke(c, 40, shade(sl.startsWith('#') ? sl : '#888888', -.06)); }
    hand[k] = [hx, hy, a1 + a2, sd];
  };
  const front = s.back ? [] : ['cry', 'think', 'fold', 'carry', 'talk', 'explain', 'laugh', 'pray', 'hold', 'aim', 'bow', 'write'].includes(s.pose) ? ['L', 'R'] : s.swing != null || s.hold ? ['R'] : [];
  const doHand = k => { const [x, y, a, sd] = hand[k]; if (s.hold && k === (s.holdL ? 'L' : 'R')) heldItem(c, s.hold, x, y, a, sd, t, s.swing, s); c.beginPath(); c.arc(x, y, 31, 0, T); c.fillStyle = who.glove || skin; c.fill(); stroke(c, 11); };
  for (const k of ['L', 'R']) if (!front.includes(k)) { arm(k); doHand(k); }
  // body
  const hem = robe ? 78 : 0, bot = hipY + 12 + (sit ? Math.min(hem, 40) : hem), flare = who.body === 'saree' ? 42 : robe ? 24 : 0;
  const body = () => { c.beginPath(); c.moveTo(cx - bw * .5, topY + 20); c.bezierCurveTo(cx - bw * .8, topY + 40, cx - bw * .95 - fat * 25, topY + bh * .55, cx - bw * .92 - flare - fat * 12, bot - 30); c.quadraticCurveTo(cx - bw * .9 - flare, bot + 6, cx - bw * .6, bot + 6); c.lineTo(cx + bw * .6, bot + 6); c.quadraticCurveTo(cx + bw * .9 + flare, bot + 6, cx + bw * .92 + flare + fat * 12, bot - 30); c.bezierCurveTo(cx + bw * .95 + fat * 25, topY + bh * .55, cx + bw * .8, topY + 40, cx + bw * .5, topY + 20); c.closePath(); };
  body(); c.fillStyle = col; c.fill(); c.save(); body(); c.clip(); const ox = turn * 26;
  if (who.body === 'vest') { c.fillStyle = who.pants || '#3d6fa8'; c.fillRect(0, hipY - 62, PW, 200); c.fillStyle = shade(who.pants || '#3d6fa8', -.35); c.fillRect(0, hipY - 66, PW, 12); c.beginPath(); c.ellipse(cx + ox, topY + 10, bw * .62, 62, 0, 0, T); c.fillStyle = skin; c.fill(); stroke(c, 14, who.color2 || '#3d6fa8'); }
  if (who.body === 'hoodie') { c.beginPath(); c.moveTo(cx - 70 + ox, hipY - 30); c.lineTo(cx - 52 + ox, hipY - 112); c.lineTo(cx + 52 + ox, hipY - 112); c.lineTo(cx + 70 + ox, hipY - 30); c.closePath(); c.fillStyle = shade(col, -.2); c.fill(); stroke(c, 7, col2); c.beginPath(); c.arc(cx + ox, topY + 42, 74, .25, Math.PI - .25); stroke(c, 9, col2); for (const d of [-22, 22]) { c.beginPath(); c.moveTo(cx + d + ox, topY + 112); c.lineTo(cx + d * 1.15 + ox, topY + 178); stroke(c, 8, '#fff7e0'); } }
  if (s.back && (who.body === 'kurta' || who.body === 'shirt') && who.pants) { c.fillStyle = who.pants; c.fillRect(0, hipY - 45, PW, 300); c.fillStyle = shade(who.pants, -.4); c.fillRect(0, hipY - 52, PW, 12); }
  if (!s.back && (who.body === 'kurta' || who.body === 'shirt')) { c.beginPath(); c.moveTo(cx - 48 + ox, topY + 20); c.lineTo(cx + ox, topY + 92); c.lineTo(cx + 48 + ox, topY + 20); c.fillStyle = skin; c.fill(); stroke(c, 8, col2); c.beginPath(); c.moveTo(cx + ox, topY + 92); c.lineTo(cx + ox, who.body === 'kurta' ? topY + 215 : bot); stroke(c, 7, col2); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(cx + ox + 12, topY + 118 + i * 36, 6, 0, T); c.fillStyle = col2; c.fill(); } if (who.pants) { c.fillStyle = who.pants; c.fillRect(0, hipY - 45, PW, 300); c.fillStyle = shade(who.pants, -.4); c.fillRect(0, hipY - 52, PW, 12); } }
  if (who.body === 'coat') { c.fillStyle = shade(col, -.4); c.fillRect(0, hipY - 78, PW, 34); c.fillStyle = '#e4b93c'; c.fillRect(cx - 24 + ox, hipY - 84, 48, 46); if (!s.back) for (let i = 0; i < 4; i++) for (const d of [-34, 34]) { c.beginPath(); c.arc(cx + d + ox, topY + 82 + i * 52, 9, 0, T); c.fillStyle = '#f0c84a'; c.fill(); stroke(c, 4); } c.beginPath(); c.moveTo(cx - 60 + ox, topY + 20); c.lineTo(cx + ox, topY + 70); c.lineTo(cx + 60 + ox, topY + 20); stroke(c, 9, col2); }
  if (who.body === 'saree') { c.beginPath(); c.moveTo(cx + bw * .7, topY); c.quadraticCurveTo(cx + 10, topY + 150, cx - bw * 1.1, topY + 210); c.lineTo(cx - bw * 1.1, topY + 300); c.quadraticCurveTo(cx + 40, topY + 230, cx + bw * 1.2, topY + 40); c.closePath(); c.fillStyle = shade(col, .18); c.fill(); stroke(c, 8, col2); c.fillStyle = col2; c.fillRect(0, bot - 48, PW, 22); for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(cx + i * 20, topY + 270); c.lineTo(cx + i * 36, bot); stroke(c, 4, 'rgba(0,0,0,.22)'); } }
  // soft cloth shade + a few pen hatches
  const g = c.createLinearGradient(cx - bw * 1.1, 0, cx + bw * 1.15, 0); g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(.45, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(25,5,40,.1)'); c.fillStyle = g; c.fillRect(0, topY - 20, PW, 800);
  const g2 = c.createLinearGradient(0, topY + 20, 0, topY + 120); g2.addColorStop(0, 'rgba(25,5,40,.4)'); g2.addColorStop(1, 'rgba(25,5,40,0)'); c.fillStyle = g2; c.fillRect(0, topY, PW, 130);
  for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(cx + bw * .62 + i * 9, topY + 190 + i * 22); c.lineTo(cx + bw * .82 + i * 9, topY + 150 + i * 22); stroke(c, 3, 'rgba(20,5,30,.28)'); }
  c.restore(); body(); stroke(c, 17);
  // head
  const tilt = (s.tilt || 0) + Math.sin(t * 1.7 + (who.seed || 0)) * .015, hx = cx + turn * 14, hy = headY;
  c.save(); c.translate(hx, hy + HD); c.rotate(tilt); c.translate(-hx, -hy - HD);
  if (!s.back && (who.hair === 'long' || who.hair === 'bun')) { c.beginPath(); if (who.hair === 'bun') c.arc(hx - turn * 40, hy - HD - 20, 62, 0, T); else { c.moveTo(hx - HD - 14, hy - 40); c.quadraticCurveTo(hx - HD - 50, hy + 210, hx - 120, hy + 260); c.lineTo(hx + 120, hy + 260); c.quadraticCurveTo(hx + HD + 50, hy + 210, hx + HD + 14, hy - 40); } c.fillStyle = who.hairColor || '#2b1c1c'; c.fill(); stroke(c, 14); }
  ball(c, hx, hy, HD, HD * .97, skin, 'rgba(95,85,125,.12)', 19);
  if (s.back) { c.save(); c.beginPath(); c.arc(hx, hy, HD, 0, T); c.clip(); if (who.hair !== 'bald') { c.fillStyle = who.hairColor || '#2b1c1c'; c.fillRect(hx - HD, hy - HD, HD * 2, HD * 1.74); } c.restore(); c.beginPath(); c.arc(hx, hy, HD, 0, T); stroke(c, 19); }
  else { face(c, hx, hy, s, who, t, turn); }
  hair(c, hx, hy, who, turn, s.back);
  c.restore();
  for (const k of front) { arm(k); doHand(k); }
  c.restore();
}
function hair(c, x, y, who, turn, back) {
  const h = who.hair || 'short', hc = who.hairColor || '#2b1c1c', R = HD + 6, sh = turn * 34;
  const fill = () => { c.fillStyle = hc; c.fill(); stroke(c, 15); };
  const gloss = () => { c.beginPath(); c.arc(x - 10, y - 6, R - 48, -2.35, -1.75); stroke(c, 15, 'rgba(255,255,255,.35)'); };
  if (!back && !who.hat || h === 'bald' || who.hat && !back) {
    if (h === 'bowl') { c.beginPath(); c.arc(x, y, R, Math.PI - .12, .12); c.quadraticCurveTo(x + R * .86 + sh * .3, y - 60, x + R * .55 + sh, y - 74); c.quadraticCurveTo(x + sh, y - 118, x - R * .55 + sh, y - 74); c.quadraticCurveTo(x - R * .86 + sh * .3, y - 60, x - R, y + 24); c.closePath(); fill(); if (!who.hat) { c.beginPath(); c.moveTo(x + 4, y - R + 6); c.quadraticCurveTo(x - 4, y - R - 78, x + 58, y - R - 66); stroke(c, 24); gloss(); } }
    if (h === 'short' || h === 'curly') { c.beginPath(); c.arc(x, y, R, Math.PI + .1, -.1); const n = 6; for (let i = 0; i <= n; i++) { const u = i / n, px = x + R * .93 - u * R * 1.86, up = Math.sin(u * Math.PI); c.quadraticCurveTo(px + 34 + sh * up, y - 60 - up * 34, px + sh * up * .7, y - 88 - up * 40); } c.closePath(); fill(); if (!who.hat) gloss(); }
    if (h === 'bun' || h === 'long') { for (const sd of [-1, 1]) { c.beginPath(); c.moveTo(x + sh * .8, y - R + 4); c.quadraticCurveTo(x + sd * R * .95, y - R * .92, x + sd * (R + 6), y + 48); c.quadraticCurveTo(x + sd * R * .78, y - 62, x + sh * .8, y - R * .52); c.closePath(); fill(); } }
    if (h === 'bald' && !who.clean) for (const sd of [-1, 1]) { c.beginPath(); for (const [dx, dy, r] of [[0, 0, 40], [14, 40, 34], [8, -36, 32]]) { c.moveTo(x + sd * (R - 6 + dx) + r, y + 10 + dy); c.arc(x + sd * (R - 6 + dx), y + 10 + dy, r, 0, T); } stroke(c, 24); c.fillStyle = who.hairColor || '#8d8790'; c.fill(); }
  }
  const hat = who.hat, k = who.hatColor || '#d8453a'; if (!hat) return;
  const by = y - 82;
  if (hat === 'turban') { const sh2 = () => { c.beginPath(); c.moveTo(x - R * .98, by + 24); c.bezierCurveTo(x - R * 1.32, by - 190, x - R * .4, by - 232, x, by - 222); c.bezierCurveTo(x + R * .6, by - 236, x + R * 1.32, by - 176, x + R * .98, by + 24); c.quadraticCurveTo(x, by - 34, x - R * .98, by + 24); c.closePath(); }; sh2(); c.fillStyle = k; c.fill(); c.save(); sh2(); c.clip(); for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - R * 1.3, by + 20 - i * 44); c.quadraticCurveTo(x, by - 70 - i * 42, x + R * 1.3, by - 34 - i * 26); stroke(c, 8, shade(k, -.35)); } const g = c.createLinearGradient(x - R, 0, x + R * 1.2, 0); g.addColorStop(.4, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(30,0,40,.4)'); c.fillStyle = g; c.fillRect(x - 400, by - 300, 800, 400); c.restore(); sh2(); stroke(c, 17); }
  else if (hat === 'fez') { c.beginPath(); c.moveTo(x - R * .66, by + 4); c.lineTo(x - R * .5, by - 178); c.quadraticCurveTo(x, by - 204, x + R * .5, by - 178); c.lineTo(x + R * .66, by + 4); c.quadraticCurveTo(x, by - 40, x - R * .66, by + 4); c.closePath(); c.fillStyle = k; c.fill(); stroke(c, 17); c.beginPath(); c.moveTo(x, by - 192); c.quadraticCurveTo(x + R * .55, by - 200, x + R * .62, by - 96 + Math.sin(t2(who)) * 6); stroke(c, 9); c.beginPath(); c.moveTo(x + R * .62, by - 100); c.lineTo(x + R * .56, by - 44); c.moveTo(x + R * .62, by - 100); c.lineTo(x + R * .68, by - 44); stroke(c, 9); }
  else if (hat === 'karakul') { c.beginPath(); c.moveTo(x - R * .84, by + 8); c.lineTo(x - R * .74, by - 128); c.quadraticCurveTo(x - R * .1, by - 178, x + R * .74, by - 128); c.lineTo(x + R * .84, by + 8); c.quadraticCurveTo(x, by - 40, x - R * .84, by + 8); c.closePath(); c.fillStyle = k; c.fill(); stroke(c, 17); for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(x - R * .6 + (i % 6) * R * .24, by - 92 + (i > 5 ? 40 : 0) - Math.sin((i % 6) / 5 * 3.1) * 16, 11, 0, 4.2); stroke(c, 5, shade(k, .25)); } }
  else if (hat === 'topi') { c.beginPath(); c.moveTo(x - R * .86, by + 6); c.quadraticCurveTo(x - R * .8, by - 118, x - 20, by - 128); c.quadraticCurveTo(x + R * .84, by - 118, x + R * .86, by + 6); c.quadraticCurveTo(x, by - 44, x - R * .86, by + 6); c.closePath(); c.fillStyle = k; c.fill(); stroke(c, 17); c.beginPath(); c.moveTo(x - R * .82, by - 28); c.quadraticCurveTo(x, by - 82, x + R * .82, by - 28); stroke(c, 7, shade(k, -.25)); }
  else if (hat === 'straw' || hat === 'cap') { c.beginPath(); c.arc(x, by + 16, R * .86, Math.PI + .05, -.05); c.closePath(); c.fillStyle = k; c.fill(); stroke(c, 17); c.beginPath(); if (hat === 'straw') c.ellipse(x, by + 14, R * 1.42, 36, 0, 0, T); else c.ellipse(x + (turn >= 0 ? 96 : -96), by + 18, R * .8, 28, 0, 0, T); c.fillStyle = shade(k, -.15); c.fill(); stroke(c, 16); }
  else if (hat === 'helmet') { c.beginPath(); c.arc(x, by + 26, R * 1.06, Math.PI, 0); c.quadraticCurveTo(x, by + 62, x - R * 1.06, by + 26); c.closePath(); c.fillStyle = k; c.fill(); stroke(c, 18); c.beginPath(); c.arc(x - 20, by + 20, R * .78, -2.4, -1.7); stroke(c, 14, 'rgba(255,255,255,.35)'); }
  else if (hat === 'police') { c.beginPath(); c.moveTo(x - R * .9, by + 10); c.lineTo(x - R * 1.22, by - 130); c.quadraticCurveTo(x, by - 216, x + R * 1.22, by - 130); c.lineTo(x + R * .9, by + 10); c.quadraticCurveTo(x, by + 40, x - R * .9, by + 10); c.closePath(); c.fillStyle = k; c.fill(); stroke(c, 18); c.beginPath(); c.moveTo(x - R * .92, by - 14); c.quadraticCurveTo(x, by + 20, x + R * .92, by - 14); stroke(c, 38, who.hatBand || '#c62a2a'); c.beginPath(); c.arc(x + sh * .7, by - 12, 26, 0, T); c.fillStyle = '#f2c53d'; c.fill(); stroke(c, 7); c.beginPath(); c.ellipse(x + sh, by + 42, R * .8, 24, 0, 0, Math.PI); c.fillStyle = INK; c.fill(); }
}
function face(c, x, y, s, who, t, turn) {
  const f = s.face || 'normal', fx = x + turn * 62, ex = 74 * (1 - Math.abs(turn) * .22), ey = y + 6, look = s.look || [turn * .6, 0];
  const bl = ((t * .9 + (who.seed || 0) * .37) % 3.1) < .11 ? .1 : 1, blush = f === 'happy' || f === 'grin' || f === 'laugh' || who.blush;
  if (blush) for (const sd of [-1, 1]) { c.beginPath(); c.ellipse(fx + sd * 118, ey + 54, 32, 18, 0, 0, T); c.fillStyle = 'rgba(245,110,120,.45)'; c.fill(); }
  for (const sd of [-1, 1]) {
    const px = fx + sd * ex; c.beginPath();
    if (f === 'happy' || f === 'laugh') { c.arc(px, ey + 14, 27, Math.PI * 1.12, Math.PI * 1.88); stroke(c, 12); }
    else if (f === 'closed' || f === 'sleep' || f === 'proud' || f === 'pain') { c.arc(px, ey - 12, 27, Math.PI * .15, Math.PI * .85); stroke(c, 12); }
    else if (f === 'squint' || f === 'effort') { c.moveTo(px + sd * 26, ey - 22); c.lineTo(px - sd * 20, ey); c.lineTo(px + sd * 26, ey + 22); stroke(c, 12); }
    else if (f === 'shock' || f === 'scared') { c.arc(px, ey, 38, 0, T); c.fillStyle = '#fff'; c.fill(); stroke(c, 9); c.beginPath(); c.arc(px + look[0] * 14, ey + look[1] * 14, 9, 0, T); c.fillStyle = INK; c.fill(); }
    else { const half = f === 'bored' || f === 'smug' || f === 'angry'; c.save(); if (half) { c.beginPath(); c.rect(px - 40, ey - 6, 80, 60); c.clip(); c.beginPath(); } c.ellipse(px + look[0] * 14, ey + look[1] * 14, 19, 27 * bl, 0, 0, T); c.fillStyle = INK; c.fill(); if (bl === 1) { c.beginPath(); c.arc(px + look[0] * 14 - 6, ey + look[1] * 14 - 10, 7, 0, T); c.fillStyle = '#fff'; c.fill(); } c.restore(); if (half) { c.beginPath(); c.moveTo(px - 30, ey - 6); c.lineTo(px + 30, ey - 6); stroke(c, 10); } }
    const b = { angry: [.38, -4], sad: [-.35, -12], cry: [-.4, -10], pain: [-.35, -8], shock: [0, -40], scared: [-.3, -26], bored: [0, 2], effort: [.35, 0], squint: [.25, 0] }[f] || [0, -12];
    c.save(); c.translate(px, ey - 54 + b[1]); c.rotate(-sd * b[0]); c.beginPath(); c.moveTo(-28, 4); c.quadraticCurveTo(0, -8, 28, 4); stroke(c, who.brow || 11, who.browColor || INK); c.restore();
    if (f === 'cry') { for (let i = 0; i < 1; i++) { c.beginPath(); c.moveTo(px - 11, ey + 26); c.lineTo(px - 13 + Math.sin(t * 9 + sd) * 3, ey + 152); c.lineTo(px + 13, ey + 152); c.lineTo(px + 11, ey + 26); c.closePath(); c.fillStyle = 'rgba(120,200,245,.85)'; c.fill(); const d = (t * 1.7 + (sd > 0 ? .5 : 0)) % 1; c.beginPath(); c.ellipse(px, ey + 40 + d * 110, 7, 14, 0, 0, T); c.fillStyle = '#fff'; c.fill(); } }
  }
  if (f === 'scared' || s.sweat) for (const sd of [-1, 1]) { const d = (t * 1.3 + sd * .2 + 1) % 1; c.save(); c.globalAlpha = 1 - d; c.translate(x + sd * (HD + 18), y - 96 + d * 50); c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(20, 6, 0, 20); c.quadraticCurveTo(-20, 6, 0, -26); c.fillStyle = '#8fd3f5'; c.fill(); stroke(c, 6); c.restore(); }
  if (who.glasses) { for (const sd of [-1, 1]) { c.beginPath(); c.arc(fx + sd * ex, ey, 50, 0, T); stroke(c, 10); } c.beginPath(); c.moveTo(fx - ex + 50, ey); c.lineTo(fx + ex - 50, ey); stroke(c, 10); }
  // beard, mouth, moustache
  const mx = fx, my = y + 98, bd = who.beard == null ? 0 : who.beard; if (bd > 0) { const L = 60 + bd * 165; c.beginPath(); c.moveTo(x - HD + 10, y + 40); c.quadraticCurveTo(x - HD * .78, y + 100 + L * .5, mx, y + 128 + L); c.quadraticCurveTo(x + HD * .78, y + 100 + L * .5, x + HD - 10, y + 40); c.quadraticCurveTo(mx + 120, my - 40, mx, my - 32); c.quadraticCurveTo(mx - 120, my - 40, x - HD + 10, y + 40); c.closePath(); c.fillStyle = who.beardColor || who.hairColor || '#2b1c1c'; c.fill(); stroke(c, 13); }
  const tk = s.talk || 0, mc = bd > 0 ? '#fff' : INK, open = (w, h) => { c.beginPath(); c.moveTo(mx - w, my - 6); c.quadraticCurveTo(mx, my - 14, mx + w, my - 6); c.quadraticCurveTo(mx + w * .8, my + h, mx, my + h); c.quadraticCurveTo(mx - w * .8, my + h, mx - w, my - 6); c.closePath(); c.fillStyle = '#7b1f2c'; c.fill(); c.save(); c.clip(); c.fillStyle = '#fff'; c.fillRect(mx - w, my - 20, w * 2, 20 + h * .16); c.beginPath(); c.ellipse(mx, my + h, w * .6, h * .4, 0, 0, T); c.fillStyle = '#ef6d7c'; c.fill(); c.restore(); stroke(c, 10); };
  if (tk > .12) open(26 + tk * 16, 12 + tk * 44);
  else if (f === 'grin' || f === 'laugh') open(58, f === 'laugh' ? 58 + Math.sin(t * 18) * 8 : 44);
  else if (f === 'shock') { c.beginPath(); c.ellipse(mx, my + 14, 20, 28, 0, 0, T); c.fillStyle = '#7b1f2c'; c.fill(); stroke(c, 10); }
  else if (f === 'cry' || f === 'scared') { c.beginPath(); for (let i = 0; i <= 24; i++) { const u = i / 24; c.lineTo(mx - 48 + u * 96, my + 8 + Math.sin(u * 15 + t * 14) * 8); } stroke(c, 11, mc); }
  else if (f === 'effort') { c.beginPath(); c.roundRect(mx - 40, my - 12, 80, 34, 10); c.fillStyle = '#fff'; c.fill(); stroke(c, 9); for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(mx + i * 20, my - 12); c.lineTo(mx + i * 20, my + 22); stroke(c, 5); } }
  else { c.beginPath(); if (f === 'sad' || f === 'angry' || f === 'pain') c.arc(mx, my + 34, 36, Math.PI * 1.2, Math.PI * 1.8); else if (f === 'bored' || f === 'sleep') { c.moveTo(mx - 24, my); c.lineTo(mx + 24, my); } else if (f === 'smug') { c.moveTo(mx - 30, my + 6); c.quadraticCurveTo(mx + 10, my + 18, mx + 38, my - 14); } else c.arc(mx, my - 26, 38, Math.PI * .2, Math.PI * .8); stroke(c, 11, mc); }
  if (who.mustache) { const m = my - 36; c.beginPath(); c.moveTo(mx, m - 14); c.bezierCurveTo(mx + 34, m - 32, mx + 84, m - 12, mx + 92, m + 14); c.bezierCurveTo(mx + 60, m + 20, mx + 26, m + 18, mx, m + 6); c.bezierCurveTo(mx - 26, m + 18, mx - 60, m + 20, mx - 92, m + 14); c.bezierCurveTo(mx - 84, m - 12, mx - 34, m - 32, mx, m - 14); c.closePath(); c.fillStyle = who.mustacheColor || who.hairColor || '#2b1c1c'; c.fill(); stroke(c, 10); }
  if (who.bindi) { c.beginPath(); c.arc(x + turn * 74, y - 62, 13, 0, T); c.fillStyle = '#d6203a'; c.fill(); }
}
function heldItem(c, kind, x, y, a, sd, t, sw, s_ = {}) {
  c.save(); c.translate(x, y); const st = (col, lw = 13) => { c.fillStyle = col; c.fill(); stroke(c, lw); };
  if (kind === 'hammer') { c.rotate(sw != null ? lerp(-.45, 1.5, sw) : sd * .5); c.beginPath(); c.roundRect(-14, -250, 28, 310, 10); st('#a86a35'); c.beginPath(); c.roundRect(-84, -306, 168, 88, 14); st('#7d8798', 15); c.beginPath(); c.moveTo(-64, -288); c.lineTo(50, -288); stroke(c, 10, 'rgba(255,255,255,.45)'); }
  else if (kind === 'stick') { c.beginPath(); c.roundRect(-12, -170, 24, 460, 10); st('#9a6a3a'); }
  else if (kind === 'phone') { c.beginPath(); c.roundRect(-38, -100, 76, 130, 14); st('#222a3a'); c.beginPath(); c.roundRect(-27, -88, 54, 100, 6); c.fillStyle = '#7fd4ff'; c.fill(); }
  else if (kind === 'lantern') { c.beginPath(); c.roundRect(-46, 30, 92, 122, 16); st('#ffd65c'); c.beginPath(); c.roundRect(-54, 14, 108, 26, 8); st('#5b4a3a'); c.beginPath(); c.roundRect(-54, 140, 108, 26, 8); st('#5b4a3a'); }
  else if (kind === 'money') { c.rotate(-.3 * sd); for (let i = 0; i < 3; i++) { c.beginPath(); c.roundRect(-20 + i * 14, -110 + i * 6, 74, 128, 6); st('#72c07a', 9); } }
  else if (kind === 'paper') { c.beginPath(); c.rect(-90, -130, 180, 150); st('#f3ead0', 11); for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-66, -104 + i * 24); c.lineTo(66, -104 + i * 24); stroke(c, 7, '#8d8577'); } }
  else if (kind === 'gun') { c.rotate(sd * 1.15); c.beginPath(); c.roundRect(-14, -330, 26, 330, 8); st('#3a3640', 10); c.beginPath(); c.moveTo(-20, -60); c.lineTo(22, -60); c.lineTo(40, 170); c.lineTo(-30, 170); c.closePath(); st('#8a5530', 11); if (s_.flash) { c.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * T, r = i % 2 ? 40 : 110; c.lineTo(Math.cos(a) * r, -390 + Math.sin(a) * r); } c.closePath(); st('#ffd23a', 9); } }
  else if (kind === 'placard') { c.beginPath(); c.roundRect(-10, -300, 20, 420, 6); st('#9a6a3a', 9); const PWd = s_.pw || 360; c.beginPath(); c.roundRect(-PWd / 2, -470, PWd, 210, 10); st(s_.pbg || '#fff6df', 12); c.fillStyle = s_.pfg || '#1f6a3c'; c.textAlign = 'center'; c.textBaseline = 'middle'; let z = 84; const L = String(s_.ptext || '').split('\n'); c.font = `800 ${z}px Mont, PopDev, sans-serif`; while (Math.max(...L.map(q => c.measureText(q).width)) > PWd - 40) { z -= 2; c.font = `800 ${z}px Mont, PopDev, sans-serif`; } L.forEach((q, i) => c.fillText(q, 0, -365 + (i - (L.length - 1) / 2) * z * 1.15)); }
  else if (kind === 'flag') { c.beginPath(); c.roundRect(-10, -520, 20, 640, 6); st('#9a6a3a', 9); c.beginPath(); c.moveTo(10, -510); for (let i = 0; i <= 10; i++) c.lineTo(10 + i * 30, -510 + Math.sin(i * .7 - t * 7) * 14 * i / 10); for (let i = 10; i >= 0; i--) c.lineTo(10 + i * 30, -310 + Math.sin(i * .7 - t * 7) * 14 * i / 10); c.closePath(); st(s_.pbg || '#fff', 11); }
  else if (kind === 'candle') { c.beginPath(); c.roundRect(-13, -84, 26, 96, 6); st('#fff3d8', 9); c.beginPath(); const fl = 1 + Math.sin(t * 15) * .12; c.ellipse(0, -112, 14, 28 * fl, 0, 0, T); st('#ffb52e', 8); }
  else if (kind === 'pointer') { c.rotate(sd * 1.35); c.beginPath(); c.roundRect(-8, -330, 16, 340, 8); st('#c79a5a', 8); }
  else if (kind === 'sword') { c.rotate(sd * .3); c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(-34, -180, 40, -330); c.quadraticCurveTo(10, -170, 14, 0); c.closePath(); st('#dfe6ee', 10); c.beginPath(); c.roundRect(-40, -12, 80, 22, 8); st('#e4b93c', 9); }
  else if (kind === 'news') { c.rotate(-.12 * sd); c.beginPath(); c.rect(-120, -150, 240, 190); st('#efe7d2', 11); c.fillStyle = INK; c.textAlign = 'center'; c.font = '800 44px Mont, PopDev'; c.fillText(s_.ptext || 'NEWS', 0, -104); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-98, -66 + i * 25); c.lineTo(98, -66 + i * 25); stroke(c, 6, '#9b9484'); } }
  else if (kind === 'medal') { c.beginPath(); c.moveTo(-34, -20); c.lineTo(-12, 70); c.lineTo(12, 70); c.lineTo(34, -20); c.closePath(); st('#c8322a', 9); c.beginPath(); c.arc(0, 98, 44, 0, T); st('#f2c53d', 11); c.beginPath(); c.arc(0, 98, 22, 0, T); stroke(c, 8, '#a8741a'); }
  else if (kind === 'book') { c.rotate(-.1 * sd); c.beginPath(); c.roundRect(-110, -170, 220, 260, 10); st(s_.pbg || '#a8321f', 12); c.fillStyle = '#ffe9b0'; c.textAlign = 'center'; c.font = '800 46px Mont, PopDev'; String(s_.ptext || 'BOOK').split('\n').forEach((q, i) => c.fillText(q, 0, -70 + i * 54)); }
  else if (kind === 'pencil') { c.rotate(-.5 + Math.sin(t * 13) * .12); c.beginPath(); c.roundRect(-10, -120, 20, 130, 5); st('#f0b429', 8); }
  else if (kind === 'chai') { c.beginPath(); c.moveTo(-34, -50); c.lineTo(34, -50); c.lineTo(24, 26); c.lineTo(-24, 26); c.closePath(); st('#c98a4b', 10); }
  c.restore();
}
