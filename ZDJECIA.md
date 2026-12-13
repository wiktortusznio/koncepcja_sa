# Zdjęcia – SKOT-AQUA (koncepcja)

Wgraj pliki do folderu `public/zdjecia/` **dokładnie pod tymi nazwami**.
Format: JPG (może być też PNG lub WebP – ważna jest nazwa przed kropką).
Przy budowaniu strony zdjęcia są same zamieniane na WebP 800 i 1600 px.
Małe zdjęcia nie są rozciągane: na kartach pokazują się w naturalnym rozmiarze,
a w tle nagłówka są lekko rozmyte i przyciemnione, żeby nie było widać pikseli.
Dopóki pliku nie ma, w jego miejscu jest granatowa zaślepka z nazwą pliku.

| Plik | Proporcje | Najlepiej min. | Co ma przedstawiać | Gdzie |
|---|---|---|---|---|
| hero-kanalizacja.jpg | poziome 16:9 lub szersze | 1600 px | samochód WUKO / czyszczenie kanalizacji | tło nagłówka (profil Kanalizacja) |
| hero-ziemne.jpg | poziome 16:9 lub szersze | 1600 px | koparka / wykop | tło nagłówka (profil Roboty ziemne) |
| inspekcja-tv.jpg | 16:10 | 800 px | kamera inspekcyjna, obraz z inspekcji | karta „Inspekcja kanalizacji TV” |
| osadniki.jpg | 16:10 | 800 px | czyszczenie osadnika / separatora | karta „Osadniki i separatory” |
| beczkowoz.jpg | 16:10 | 800 px | beczkowóz | karta „Wywóz nieczystości płynnych” |
| wykopy.jpg | 16:9 | 800 px | wykop, koparka przy pracy | karta „Wykopy” |
| przylacza.jpg | 16:9 | 800 px | rury przyłącza w wykopie | karta „Przyłącza i sieci” |
| wyburzenia.jpg | 16:9 | 800 px | rozbiórka budynku | karta „Wyburzenia i niwelacje” |
| kruszywa.jpg | 16:9 | 800 px | piasek / kruszywo, wywrotka | karta „Materiały sypkie” |
| real-wodociag-psary.jpg | 4:3 | 600 px | przebudowa wodociągu w Psarach | Realizacje |
| real-pszok.jpg | 4:3 | 600 px | budowa PSZOK w Gminie Psary | Realizacje |
| real-stacja-cisnienia.jpg | 4:3 | 600 px | stacja podnoszenia ciśnienia, Góra Siewierska | Realizacje |
| real-kanalizacja-saczow.jpg | 4:3 | 600 px | kanalizacja sanitarna w Sączowie | Realizacje |
| kratka-przed.jpg + kratka-po.jpg | te same wymiary | 600 px | wpust uliczny przed i po czyszczeniu | suwak przed/po w karcie „Czyszczenie” |

## Logo
Wgraj plik z „logo” w nazwie (np. `skot-aqua-logo.png` lub `.svg`, najlepiej na przezroczystym tle)
do `public/` albo `public/zdjecia/`. Zastąpi logo tekstowe w nagłówku i stopce bez zmian w kodzie.

## Stan (13.12.2026)
- Logo: wgrane (`public/zdjecia/skot-aqua.logo.png`).
- Brakuje: **osadniki.jpg** – karta „Osadniki i separatory” pokazuje na razie ikonę zamiast zdjęcia.
  Po wgraniu pliku pod tą nazwą zdjęcie pojawi się samo.
- Wgrane zdjęcia mają tylko 256×128 px (PSZOK i stacja 480×250). Strona pokazuje je bez rozciągania,
  ale lepiej wyglądałyby oryginały min. 800 px szerokości – wystarczy podmienić pliki pod tymi samymi nazwami.

Kadr jest przycinany do proporcji z tabeli – ważny element trzymaj bliżej środka.
