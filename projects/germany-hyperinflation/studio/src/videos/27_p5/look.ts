// TEMPLATE light story: [start seconds, 'day' | 'golden' | 'workshop'] and an optional practical-lit interior.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [300, 'golden'], [468, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (f: number) => f < 300 ? 0 : f < 468 ? 0.85 : 0.15;
export const STORE_FX = false;
/** Albania 1996-97: every painted sign of the shared kits, renamed (engine draw.ts reads this) */
export const SIGNS: Record<string, string> = {
  'BÄCKEREI': 'FOUNDATION', 'BROT  ·  KUCHEN  ·  MEHL': 'DEPOSITS  ·  50% A MONTH', 'BERLIN': 'TIRANA', 'BROT & BRÖTCHEN': 'INVEST TODAY', 'FRISCH GEBACKEN': 'DOUBLE YOUR MONEY',
  'BROT': 'JAN', 'MILCH': 'FEB', 'EIER': 'MAR', 'KOHLE': 'APR', 'MARK ↑': '+50%', 'HEUTE': 'RETURNS', 'WILLKOMMEN': 'WELCOME',
  'KAFFEE': 'INVEST', 'FRISCH GERÖSTET': 'SAFE · FAST · SURE', 'FRISCHES BROT': 'GET RICH', 'TÄGLICH': 'IN ONE YEAR', 'EISKALT': 'ALBANIA', 'LIMONADE': '1996',
  'IN GOD WE TRUST': 'TRUST US', 'ALL OTHERS PAY CASH': 'YOUR MONEY IS SAFE', 'BERLINER ZEITUNG': 'GAZETA', 'HÜTE & STOFFE': 'TAILOR', 'SCHUHE': 'SHOES',
  'KAUFHAUS': 'STORE', 'HOTEL KAISERHOF': 'HOTEL TIRANA', 'HOTEL ADLER': 'HOTEL ARBERIA', 'KONDITOREI': 'BAKERY', 'EISENWAREN': 'HARDWARE', 'MÖBEL': 'FURNITURE',
  'SCHREIBWAREN': 'STATIONERY', 'WÄSCHEREI': 'LAUNDRY', 'WERKSTATT': 'WORKSHOP', 'WARENHAUS': 'MARKET', 'BÜCHER': 'BOOKS', 'BLUMEN': 'FLOWERS', 'BILLIG': 'CHEAP',
  'KRIEG!': 'CRISIS!', 'FIRST NATIONAL BANK': 'STATE BANK', 'DRUG STORE': 'PHARMACY', 'KINO': 'CINEMA'};
