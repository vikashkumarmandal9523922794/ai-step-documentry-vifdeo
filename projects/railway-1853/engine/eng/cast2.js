import { cast, A, cls } from './kit.js';
Object.assign(cast, {
  vakil1: { body: 'coat', color: '#2b2b38', color2: '#ffffff', hair: 'short', mustache: 1, glasses: 1, seed: 31 },
  vakil2: { body: 'coat', color: '#2b2b38', color2: '#ffffff', hair: 'short', hat: 'turban', hatColor: '#f6f1e2', mustache: 1, seed: 32 },
  guruji: { body: 'coat', color: '#8a6a3c', color2: '#e9dcc0', hair: 'short', hairColor: '#8d8790', glasses: 1, mustache: 1, mustacheColor: '#8d8790', seed: 33 },
  sipahi: { body: 'coat', color: '#b79a5c', color2: '#6b4a2a', hair: 'short', mustache: 1, hat: 'police', hatColor: '#c8322a', seed: 34 },
  fauji: { body: 'coat', color: '#8d7f52', color2: '#5d5230', hair: 'short', mustache: 1, hat: 'turban', hatColor: '#8d7f52', seed: 35 },
  garib: { body: 'vest', color: '#d8cfb8', color2: '#8a7f68', pants: '#b9a988', hair: 'short', mustache: 1, seed: 36 },
  just1: { body: 'coat', color: '#5a7a4a', color2: '#e9e2c8', hair: 'short', hat: 'turban', hatColor: '#e4b93c', mustache: 1, seed: 37 },
  just2: { body: 'kurta', color: '#e9d9b0', color2: '#8a7038', hair: 'short', mustache: 1, seed: 38 },
});
export const P = (x0, z0, x1, z1, t0, t1, end = {}) => ({ path: [[0, x0, z0], [t0, x0, z0], [t1, x1, z1]], keys: [{ t: t1, path: null, at: [x1, z1], ...end }] });
// a crowd walking towards the camera
export const crowd = (list, dz = 2.6, T = 9) => list.map(([who, x, z, o = {}], i) => ({ who, path: [[0, x, z - dz], [T, x, z]], back: 0, turn: 0, face: i % 2 ? 'happy' : 'effort', ...o }));
export const session = (city, col = '#e2892c') => ({ set: 'sabha', setOpts: { banner: `CONGRESS SESSION · ${city}`, cloth: col, stripe: '#e8a24c', bbg: '#7a2f1f' }, shadowR: 11 });
export { A, cls };
