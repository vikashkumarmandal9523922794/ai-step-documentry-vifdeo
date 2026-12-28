const c = (a, o) => ({ dur: 2, track: false, mood: 'noon', a, b: a, ap: .01, sr: 12, focus: [a[3], a[4], a[5]], ...o });
export default { size: [1920, 1080], fps: 30, shots: [
 c([2.6, 1.7, 5.2, -1.6, 1.3, -3, 44], { set: 'village', mood: 'morning', cast: [{ n: 'gov', at: [-1.6, 0, -1.2], ry: .3 }, { n: 'ruk', at: [-2.5, 0, -1.4], ry: .5 }, { n: 'beta', at: [-.7, 0, -.7], ry: .2 }] }),
 c([8, 4.5, 9, 0, 1, -4, 46], { set: 'village', mood: 'golden', sr: 16 }),
 c([2.6, 1.7, 5.2, -1.6, 1.3, -3, 44], { set: 'dryv', mood: 'dry', cast: [{ n: 'gov', at: [-1.6, 0, -1.2] }] }),
 c([.4, 1.8, 4.6, .1, 1.3, -2, 46], { set: 'dhaba', bowl: 1, cast: [{ n: 'dhabe', at: [-.9, 0, -2.4] }] }),
 c([9, 2.6, 15, 0, 3.4, 0, 44], { set: 'sea', mood: 'sea', sr: 14 }),
 c([-7, 1.7, 3.4, 2, 3, -7, 46], { set: 'london', mood: 'night', lamp: [-4, 3.5, -4.2], lampI: 14, lampFog: .1, sr: 18 }),
 c([1.8, 1.9, 4.2, -.6, .9, -4, 46], { set: 'river', mood: 'noon', throw_: [-.9, 1.1, .1], cast: [{ n: 'inv3', at: [-1.1, .16, .5], ry: 3.0 }] }),
 c([5.6, 1.5, 3.2, 3.6, .8, -.3, 42], { set: 'river', mood: 'noon', wall: 1 }),
 c([4, 2.2, 7.5, -.5, 2.6, -3, 48], { set: 'ghat', mood: 'morning', sr: 14, cast: [{ n: 'gov', at: [.6, 0, .4] }, { n: 'sakha', at: [1.5, 0, .2] }] }),
 c([4, 2.2, 7.5, -.5, 2.6, -3, 48], { set: 'ghat', mood: 'night', sr: 14, blast: .4, lamp: [1.3, 1.9, -1.9], lampI: 9, cast: [{ n: 'gov', at: [2.6, 0, .4] }] }),
 c([26, 5, 27, 0, -1.5, 0, 46], { set: 'viad', mood: 'noon', sr: 40, sz: 0, via: lt => 4 + lt * 4 }),
] };
