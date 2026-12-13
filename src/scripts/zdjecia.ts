// Odczyt listy zdjęć przygotowanej przez scripts/zdjecia.mjs
import fs from 'node:fs';
import path from 'node:path';

export interface Zdjecie {
  oryginal: string;
  w: number;
  h: number;
  warianty: { w: number; plik: string }[];
}

let cache: Record<string, Zdjecie> | null = null;

export function zdjecie(nazwa: string): Zdjecie | null {
  if (!cache) {
    try {
      const p = path.join(process.cwd(), 'src', 'data', 'zdjecia.generated.json');
      cache = JSON.parse(fs.readFileSync(p, 'utf8'));
    } catch {
      cache = {};
    }
  }
  return cache?.[nazwa] ?? null;
}
