# Koncepcja strony – SKOT-AQUA

Prywatny szkic nowej strony (koncepcja Witrynowni). To nie jest oficjalna strona SKOT-AQUA.
Strona ma `noindex, nofollow` i nie ma mapy strony.

- Astro 5, czysty CSS, lekki własny JS, czcionka Barlow (@fontsource, lokalnie).
- Dane firmy: `src/data/site.ts`, realizacje: `src/data/realizacje.ts`.
- Zdjęcia: `public/zdjecia/` – lista w `ZDJECIA.md`.
- Formularz: klucz Web3Forms w `site.ts` (`web3formsKey`). Pusty = tryb demo.

## Uruchomienie

```bash
npm install
npm run dev
```

`npm run build` – budowanie (najpierw przygotowuje zdjęcia WebP).

## Publikacja

`.github/workflows/deploy.yml` buduje stronę po każdym pushu do `main`
i publikuje ją na GitHub Pages pod adresem `https://wiktortusznio.github.io/<nazwa-repozytorium>/`.
W ustawieniach repozytorium: Settings → Pages → Source: **GitHub Actions**.
