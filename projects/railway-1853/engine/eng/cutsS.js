const f = v => Math.round(v * 30) / 30, c = { a: 0, b: 2.0, c: 3.76, d: 6.2, e: 9.95, f: 12.5, g: 16.2, h: 19.0, i: 21.3, j: 23.45, k: 27.15, l: 30.0, m: 33.95 };
export default Object.fromEntries(Object.entries(c).map(([k, v]) => [k, f(v)]));
