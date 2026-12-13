# koncepcja_sa
Zasady pracy nad stronami Witrynowni (CLAUDE.md)
Budujesz strony internetowe dla małych i średnich firm w ramach Witrynowni (witrynownia.com).
Właściciel nie jest programistą: pisz krótko i po polsku, bez żargonu. Komunikacja, commity
i treści stron – po polsku. Jeśli brief mówi „pracuj od razu”, nie czekaj na akceptację planu.
Rodzaje projektów
Strona klienta – prawdziwa strona dla płacącego klienta.
Koncepcja – prywatny szkic strony dla istniejącej firmy, którą chcę pozyskać jako klienta.
Demo do portfolio – strona dla fikcyjnej marki.
Strona Witrynowni – moja własna strona.
Brief zawsze mówi, który to typ. Jeśli nie mówi – zapytaj.
Technologia
Astro 5.x, czysty CSS, lekki własny JS. Bez frameworków (React, Tailwind) i ciężkich bibliotek
animacji bez wyraźnej prośby.
Czcionki przez `@fontsource/\*` (hostowane lokalnie, nie Google Fonts z CDN – RODO).
Wszystkie dane firmy w `src/data/site.ts` (nazwa, kontakt, adres, godziny, usługi, ceny,
flagi sekcji). Realizacje w osobnym pliku danych. Nic na sztywno w komponentach.
Linki i ścieżki zawsze przez helper uwzględniający `import.meta.env.BASE\_URL`
(strona działa pod podkatalogiem GitHub Pages i pod własną domeną).
Publikacja: `.github/workflows/deploy.yml` (build na push do `main`; `SITE` i `BASE\_PATH`
w workflow). Jeśli nie możesz wypchnąć pliku z `.github/workflows/`, zapisz go jako
`deploy-workflow.yml` i napisz, że trzeba go dodać ręcznie.
Hosting: koncepcje i dema – GitHub Pages. Strony klientów – Cloudflare Pages / Netlify
albo hosting klienta (GitHub Pages nie służy do stron komercyjnych). Przy własnej domenie
`BASE\_PATH` = `/` i plik `public/CNAME`.
Formularze: Web3Forms, klucz w `site.ts`; pusty klucz = tryb demo (nic nie wysyła,
komunikat z numerem telefonu). Walidacja, komunikat sukcesu i błędu, honeypot,
zgoda RODO i link do polityki prywatności.
Bezpieczne zmiany na istniejących stronach
Przy każdej aktualizacji strony, która już działa (strona klienta, strona Witrynowni):
Przed zmianami utwórz tag punktu powrotu na `main` (np. `wersja-3`).
Pracuj na osobnej gałęzi, otwórz Pull Request z opisem i zrzutami. Nie łącz z `main` sam.
Nowe sekcje włączaj flagami w `site.ts`.
Aktualizuj CHANGELOG.md i sekcję „Jak cofnąć” w README.
Nie zmieniaj domeny, CNAME, kluczy formularzy ani adresów istniejących podstron bez prośby.
Koncepcje dla istniejących firm (typ 2) – zasady obowiązkowe
Pasek na górze i dopisek w stopce: „Wstępna koncepcja nowej strony przygotowana przez
Witrynownię. To nie jest oficjalna strona [FIRMA].” z linkiem do witrynownia.com.
`noindex, nofollow`, bez sitemap, neutralna nazwa repozytorium (np. `koncepcja-xx`).
Tylko fakty z briefu (z obecnej strony firmy). Nie wymyślaj liczb, lat, klientów, nagród,
opinii, cytatów ani zakresu prac. Teksty możesz przeredagować bez zmiany sensu.
Ten sam klimat, tylko odświeżony: zachowaj jasność/ciemność tła, kolory marki
i charakter obecnej strony firmy. Zmieniaj układ, typografię, czytelność i działanie
na telefonie. Właściciel ma pomyśleć: „to nasza strona, tylko w końcu porządna”.
Sekcje bez prawdziwej treści pomijaj zamiast wypełniać zaślepkami.
Logotypy innych firm i organizacji tylko tekstem (logo wymaga zgody).
Demo do portfolio (typ 3)
W stopce i meta opisie: „Projekt koncepcyjny – marka fikcyjna”. Dane kontaktowe wyraźnie
przykładowe. `noindex`.
Uczciwość (wszystkie typy)
Braki oznaczaj `\[DO UZUPEŁNIENIA]` (wyróżnione wizualnie), jak najrzadziej.
Nigdy fałszywych opinii, ocen, liczników „zostały 3 sztuki”, fałszywych odliczań czasu,
logotypów klientów bez zgody ani statystyk bez źródła. Przekreślona cena tylko, jeśli jest
prawdziwą ceną regularną.
Projektowanie: ma wyglądać na zrobione na zamówienie, nie z AI
Najpierw telefon (od 360 px), potem komputer. Na telefonie główna akcja (zadzwoń /
zapytaj / zarezerwuj / kup) zawsze pod ręką.
Każda strona ma własny charakter dopasowany do firmy i branży. Unikaj:
rozmytych kolorowych plam w tle, nagłówków pojawiających się literka po literce,
wszystkich sekcji w schemacie „mały napis + nagłówek + 3 identyczne karty”,
generycznych ikon i emoji, stockowych ludzików, glassmorphismu bez powodu.
Różnicuj układy sekcji (asymetria, tekst obok obrazu, rytm jasnych i ciemnych bloków).
Spójny system: zmienne CSS (kolory, odstępy, promienie, cienie), maks. 2 kroje pisma.
Interaktywność tak, chaos nie: każdy ruch ma powód i dotyczy treści (przełączniki, filtry,
suwak przed/po, liczniki, kalkulatory, hover). Bez intro, migotania i wielu przewijanych
pasków naraz (maks. jeden na stronie). Animacje tylko na transform/opacity.
Pełna obsługa `prefers-reduced-motion`.
Dostępność: kontrast min. WCAG AA, widoczny focus, obsługa klawiaturą, etykiety pól,
sensowne `alt`, `lang="pl"`, link „Przejdź do treści”, ARIA w menu/akordeonach/sliderach.
Zdjęcia
`public/zdjecia/`, WebP, rozmiary ok. 800 i 1600 px, `width`/`height`, lazy loading
poza pierwszym ekranem. Nie rozciągaj małych zdjęć na całą szerokość.
Gdy zdjęć brak: zaślepki z tłem zastępczym + plik `ZDJECIA.md` z listą plików
(nazwa, proporcje, co ma przedstawiać; dla demo także prompt do Gemini po angielsku).
Po wgraniu plików pod tymi nazwami mają się pojawić bez zmian w kodzie.
Nie pobieraj zdjęć z internetu sam.
SEO
Unikalny `<title>` i `meta description` na każdej podstronie, jeden `<h1>`, logiczne nagłówki.
Open Graph, canonical, favicon, dane strukturalne schema.org (typ firmy, adres, godziny,
usługi; Breadcrumbs na podstronach).
Strony prawdziwe: sitemap i robots.txt. Koncepcje i dema: noindex.
Zanim powiesz, że skończone
`npm run build` bez błędów i ostrzeżeń.
Zrzuty ekranu (Playwright) 390 px i 1440 px; obejrzyj i popraw (przepełnienia, odstępy,
czytelność, brak poziomego przewijania na 360 px).
Sprawdź linki wewnętrzne i działanie pod podkatalogiem.
Podsumowanie po polsku: co zrobiono, adres strony, co jest `\[DO UZUPEŁNIENIA]`,
co mam zrobić ja (np. zdjęcia, kliknięcia na GitHu
