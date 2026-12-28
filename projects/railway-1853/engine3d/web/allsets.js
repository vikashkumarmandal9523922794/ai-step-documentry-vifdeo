import { office, station } from './sets.js';
import { board, treasury, parlour, table, dark, ticket, coach, tent, works } from './sets2.js';
import { village, dhaba, sea, london, river, ghat, viad } from './sets3.js';
export const SETDEF = { office, station, board, treasury, parlour, table, dark, ticket, coach3: () => coach(0), coach1: () => coach(1), tent, works, village: () => village(0), dryv: () => village(1), dhaba, sea, london, river, ghat, viad };
