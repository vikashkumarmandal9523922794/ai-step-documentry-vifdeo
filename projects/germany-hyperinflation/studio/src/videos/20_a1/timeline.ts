// Albania Part 1 3D reel clock (independent shots, each cut into the doc edit at its VO slot)
export const FPS = 30;
export const OLD_TOTAL = 1728;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {"q_out": 0, "q_in": 168, "promise": 330, "shut": 438, "angry": 642, "india": 900, "family": 1128};
export const SHOT_REAL: Record<string, number> = {"q_out": 0, "q_in": 5.6, "promise": 11.0, "shut": 14.6, "angry": 21.4, "india": 30.0, "family": 37.6};
export const WORDS_REAL = WORDS;
export const END_REAL = 57.6;
export const VOICE_END = 57.6;
export const WARP: [number, number][] = [[0, 0], [57.6, 57.6]];
export const warp = (t: number) => t;
