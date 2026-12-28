const c = (a, b, o) => ({ dur: 2, track: false, mood: 'room', a, b: a, ap: .015, sr: 5, focus: [a[3], a[4], a[5]], ...o });
export default { size: [1920, 1080], fps: 30, shots: [
 c([0, 1.9, 3.4, 0, 1.1, -1, 42], 0, { set: 'board', b: [0, 1.9, 3.4, 0, 1.1, -1, 42], lamp: [0, 1.3, -.5], lampI: 2, cast: ['inv1','inv2','inv3','inv4','vakil','padri'].map((n, i) => ({ n, at: [i % 2 ? 1.02 : -1.02, 0, -1.7 + Math.floor(i / 2) * 1.2], ry: i % 2 ? -1.57 : 1.57, up: { sit: .52, smile: .1, brow: .5 } })) }),
 c([1.7, 1.7, 1.9, 0, .8, -1.2, 40], 0, { set: 'treasury', anim: 'rain', lamp: [-1.4, 1.5, .2], lampI: 2.4 }),
 c([0, 1.5, 1.4, 0, .9, -1.2, 36], 0, { set: 'treasury', doc: 2, lamp: [-1.4, 1.5, .2], lampI: 2.4 }),
 c([.9, 1.35, 2.4, 0, 1.0, -.2, 38], 0, { set: 'parlour', lamp: [.9, .7, -1.9], lampI: 3, cast: [{ n: 'hart', at: [0, 0, -.72], up: { sit: .46 } }] }),
 c([0, 1.7, 1.2, 0, 0, 0, 44], 0, { set: 'table', mood: 'desk', lamp: [-1.1, .6, -.5], lampI: 1.4 }),
 c([0, 1.5, 5, 0, 1.0, 0, 38], 0, { set: 'dark', mood: 'beam', heap: [1.4, .4], cast: [{ n: 'gov', at: [-.6, 0, 0] }, { n: 'govOld', at: [.4, 0, 0] }] }),
 c([-1.6, 1.6, 2.4, 0, 1.3, -.8, 38], 0, { set: 'ticket', mood: 'morning', tk: 0, pay: 0, cast: [{ n: 'govOld', at: [-.1, 0, -.2], ry: 2.6 }, { n: 'pota', at: [.65, 0, .1], ry: 2.9 }, { n: 'clerk', at: [.1, .05, -1.75] }] }),
 c([.3, 1.5, 2.6, 0, 1.0, -1.5, 50], 0, { set: 'coach3', mood: 'morning' }),
 c([.3, 1.5, 2.2, 0, 1.0, -1.5, 46], 0, { set: 'coach1', mood: 'morning', lamp: [0, 1.7, -1.2], lampI: 1.4 }),
 c([.2, 1.5, 1.6, .05, .9, -.8, 38], 0, { set: 'tent', who: 1, lamp: [-.7, 1.35, -.9], lampI: 1.6 }),
 c([-1.2, 1.9, 5, 1.6, 1.4, -2, 44], 0, { set: 'works', lamp: [4, 1.8, -.9], lampI: 9, cast: [{ n: 'x:mistri:1', at: [2.6, 0, -1.0] }] }),
].map(s => ({ ...s, b: s.a })) };
