// Albania Part 4 ricks reel: the rush, Ilir at the closed door in the snow, anger at night, empty government, home at night
export const FPS = 30;
export const OLD_TOTAL = 825;
export const WORDS: [string, number, number][] = [];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = {"rush": 0, "door": 117, "ilirsad": 288, "protest": 501, "nogov": 573, "night": 654};
export const SHOT_REAL: Record<string, number> = {"rush": 0, "door": 3.9, "ilirsad": 9.6, "protest": 16.7, "nogov": 19.1, "night": 21.8};
export const WORDS_REAL = WORDS;
export const END_REAL = 27.5;
export const VOICE_END = 27.5;
export const WARP: [number, number][] = [[0, 0], [27.5, 27.5]];
export const warp = (t: number) => t;
