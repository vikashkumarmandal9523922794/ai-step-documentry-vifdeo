// Albania Part 3 ricks reel: the $1,000 deposit, the empty warehouse, the money chain
export const FPS = 30;
export const OLD_TOTAL = 720;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {"deposit": 0, "empty": 195, "chain": 330};
export const SHOT_REAL: Record<string, number> = {"deposit": 0, "empty": 6.5, "chain": 11.0};
export const WORDS_REAL = WORDS;
export const END_REAL = 24.0;
export const VOICE_END = 24.0;
export const WARP: [number, number][] = [[0, 0], [24.0, 24.0]];
export const warp = (t: number) => t;
