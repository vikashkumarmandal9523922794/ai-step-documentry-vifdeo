// Part 1 3D reel clock (independent of the voice: each shot is cut into the edit at its VO slot)
export const FPS = 30;
export const OLD_TOTAL = 1734;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {"bakery": 0, "kid": 282, "hans": 624, "family": 933, "paperboy": 1182, "bond": 1287, "slump": 1578};
export const SHOT_REAL: Record<string, number> = {"bakery": 0, "kid": 9.4, "hans": 20.8, "family": 31.1, "paperboy": 39.4, "bond": 42.9, "slump": 52.6};
export const WORDS_REAL = WORDS;
export const END_REAL = 57.8;
export const VOICE_END = 57.8;
export const WARP: [number, number][] = [[0, 0], [57.8, 57.8]];
export const warp = (t: number) => t;
