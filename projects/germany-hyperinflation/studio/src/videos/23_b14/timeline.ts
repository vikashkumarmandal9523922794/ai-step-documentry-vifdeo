// Albania Part 1 ricks reel v14: 50% every month coin stacks + "2 of every 3"
export const FPS = 30;
export const OLD_TOTAL = 270;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {"coins": 0, "trio": 120};
export const SHOT_REAL: Record<string, number> = {"coins": 0, "trio": 4.0};
export const WORDS_REAL = WORDS;
export const END_REAL = 9.0;
export const VOICE_END = 9.0;
export const WARP: [number, number][] = [[0, 0], [9, 9]];
export const warp = (t: number) => t;
