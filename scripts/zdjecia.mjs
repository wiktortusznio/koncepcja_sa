// Przygotowanie zdjęć przed budowaniem strony.
// Szuka plików w public/zdjecia/ (jpg, jpeg, png, webp), robi z nich WebP
// w szerokościach 800 i 1600 px (bez powiększania małych zdjęć)
// i zapisuje listę wymiarów do src/data/zdjecia.generated.json.
// Dzięki temu po wgraniu zdjęcia pod właściwą nazwą pojawia się ono na stronie
// bez żadnych zmian w kodzie.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const src = path.join(root, 'public', 'zdjecia');
const out = path.join(src, '_webp');
const manifestPath = path.join(root, 'src', 'data', 'zdjecia.generated.json');
const SZEROKOSCI = [800, 1600];

fs.mkdirSync(out, { recursive: true });
const manifest = {};
const pliki = fs.existsSync(src)
  ? fs.readdirSync(src).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  : [];

for (const plik of pliki) {
  const nazwa = plik.replace(/\.[^.]+$/, '');
  const wejscie = path.join(src, plik);
  try {
    const meta = await sharp(wejscie).metadata();
    const w = meta.width ?? 0;
    const h = meta.height ?? 0;
    const warianty = [];
    for (const docelowa of SZEROKOSCI) {
      const szer = Math.min(docelowa, w);
      if (warianty.some((v) => v.w === szer)) continue;
      const nazwaWyj = `${nazwa}-${szer}.webp`;
      const wyjscie = path.join(out, nazwaWyj);
      if (!fs.existsSync(wyjscie) || fs.statSync(wyjscie).mtimeMs < fs.statSync(wejscie).mtimeMs) {
        await sharp(wejscie).rotate().resize({ width: szer, withoutEnlargement: true }).webp({ quality: 78 }).toFile(wyjscie);
      }
      warianty.push({ w: szer, plik: `_webp/${nazwaWyj}` });
    }
    manifest[nazwa] = { oryginal: plik, w, h, warianty };
  } catch (e) {
    console.warn(`[zdjecia] Pominięto ${plik}: ${e.message}`);
  }
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`[zdjecia] Znalezione zdjęcia: ${Object.keys(manifest).length}`);
