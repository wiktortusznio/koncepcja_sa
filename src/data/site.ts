// Wszystkie dane firmy w jednym miejscu. Komponenty niczego nie mają na sztywno.
// Źródło: obecna strona skot-aqua.pl (fakty z briefu).

export type ProfilId = 'kanalizacja' | 'ziemne';

export const site = {
  nazwa: 'SKOT-AQUA',
  nazwaLogo: { czesc1: 'SKOT', czesc2: 'AQUA' },
  odRoku: 2007,
  opisMeta:
    'SKOT-AQUA z Psar: obsługa sieci kanalizacyjnych (czyszczenie, inspekcja TV, separatory, wywóz nieczystości) i kompleksowe roboty ziemne. Od 2007 roku.',

  // Koncepcja – obowiązkowe oznaczenia
  koncepcja: {
    wlaczona: true,
    tekst: 'Wstępna koncepcja nowej strony przygotowana przez Witrynownię. To nie jest oficjalna strona SKOT-AQUA.',
    link: 'https://witrynownia.com',
  },

  kontakt: {
    email: 'biuro@skot-aqua.pl',
    adres: { ulica: 'ul. Szkolna 94', miejscowosc: 'Psary', kraj: 'PL' },
    mapyUrl: 'https://www.google.com/maps/search/?api=1&query=SKOT-AQUA%2C+ul.+Szkolna+94%2C+Psary',
    // [DO UZUPEŁNIENIA] podmienić na dokładny link „Opinia” z obecnej strony
    googleOpinieUrl: 'https://www.google.com/maps/search/?api=1&query=SKOT-AQUA+Psary',
  },

  telefony: {
    kanalizacja: { etykieta: 'Kanalizacja', numer: '605 608 005', tel: '+48605608005' },
    ziemne: { etykieta: 'Roboty ziemne', numer: '693 033 333', tel: '+48693033333' },
  },

  // Formularz: pusty klucz = tryb demo (nic nie wysyła)
  web3formsKey: '',

  // Flagi sekcji
  sekcje: {
    pilne: true,
    kanalizacja: true,
    ziemne: true,
    zezwolenia: true,
    realizacje: true,
    dlaKogo: true,
    referencje: true,
    faq: true,
  },

  atuty: [
    'Terminowo, zgodnie z potrzebami inwestora i obowiązującym prawem',
    'Doświadczona, przeszkolona kadra przestrzegająca zasad BHP',
    'Firmy i instytucje decydują się na stałą współpracę',
  ],

  // Liczniki – tylko prawdziwe wartości
  liczby: [
    { wartosc: 2007, przed: 'od ', po: '', opis: 'roku na rynku' },
    { wartosc: 13, przed: '', po: '', opis: 'gmin i miast z zezwoleniem na wywóz nieczystości' },
    { wartosc: 10, przed: '4–', po: ' m³', opis: 'pojemność beczkowozów' },
    { wartosc: 100, przed: 'ponad ', po: ' bar', opis: 'ciśnienie wody w czyszczeniu WUKO' },
  ],
};

// Profile w hero (przełącznik)
export const profile: Record<ProfilId, {
  nazwa: string;
  tytul: string;
  opis: string;
  uslugi: string[];
  zdjecie: string;
  zdjecieAlt: string;
  kotwica: string;
}> = {
  kanalizacja: {
    nazwa: 'Kanalizacja',
    tytul: 'Obsługa sieci kanalizacyjnych',
    opis: 'Czyścimy, udrażniamy i sprawdzamy kamerą kanalizację – od instalacji w domu po sieci miejskie. Wywozimy nieczystości płynne beczkowozami 4–10 m³.',
    uslugi: [
      'Czyszczenie i udrażnianie (WUKO, mechanicznie, chemicznie)',
      'Inspekcja TV kamerą z zapisem obrazu',
      'Osadniki i separatory tłuszczu i skrobi',
      'Wywóz nieczystości płynnych z szamb',
    ],
    zdjecie: 'hero-kanalizacja',
    zdjecieAlt: 'Samochód WUKO podczas czyszczenia kanalizacji',
    kotwica: '#kanalizacja',
  },
  ziemne: {
    nazwa: 'Roboty ziemne',
    tytul: 'Kompleksowe roboty ziemne',
    opis: 'Wykopy, przyłącza wod-kan i gaz, wyburzenia i niwelacje terenu. Sprzedajemy i dowozimy piasek, ziemię i kruszywa w całej Polsce.',
    uslugi: [
      'Wykopy pod budynki, fundamenty i przyłącza',
      'Przyłącza i sieci wod-kan oraz gaz – projekt i wykonawstwo',
      'Wyburzenia, rozbiórki i niwelacje terenu',
      'Piasek, ziemia i kruszywa z dowozem',
    ],
    zdjecie: 'hero-ziemne',
    zdjecieAlt: 'Koparka podczas wykonywania wykopu',
    kotwica: '#roboty-ziemne',
  },
};

export const kanalizacja = {
  uslugi: [
    {
      id: 'czyszczenie',
      ikona: 'rura',
      tytul: 'Czyszczenie i udrażnianie',
      tekst: 'Kanalizacja techniczna, sanitarna i deszczowa, wpusty uliczne, studzienki i instalacje domowe. Usuwamy też korzenie z kanałów.',
      wyrozniona: true,
    },
    {
      id: 'inspekcja',
      ikona: 'kamera',
      tytul: 'Inspekcja kanalizacji TV',
      tekst: 'Kamera z rejestracją obrazu pokazuje nieszczelności, pęknięcia, napływ wód gruntowych i przyczyny zatorów.',
      zdjecie: 'inspekcja-tv',
      zdjecieAlt: 'Kamera do inspekcji kanalizacji',
    },
    {
      id: 'separatory',
      ikona: 'separator',
      tytul: 'Osadniki i separatory',
      tekst: 'Czyszczenie separatorów tłuszczu i skrobi (restauracje, bary, stołówki), zbiorników i basenów ppoż. Wywóz osadów, składowanie lub utylizacja zgodnie z ustawą o odpadach.',
      zdjecie: 'osadniki',
      zdjecieAlt: 'Czyszczenie osadnika',
    },
    {
      id: 'wywoz',
      ikona: 'beczkowoz',
      tytul: 'Wywóz nieczystości płynnych',
      tekst: 'Szamba i zbiorniki bezodpływowe. Beczkowozy 4–10 m³. Ścieki trafiają do kilku oczyszczalni, więc duże zbiorniki opróżniamy szybciej.',
      zdjecie: 'beczkowoz',
      zdjecieAlt: 'Beczkowóz do wywozu nieczystości płynnych',
    },
    {
      id: 'renowacja',
      ikona: 'renowacja',
      tytul: 'Monitoring i renowacja bezwykopowa',
      tekst: 'Monitoring, czyszczenie i bezwykopowa renowacja systemów kanalizacyjnych i urządzeń ochrony środowiska. Sprzedaż maszyn, urządzeń i akcesoriów do czyszczenia i monitoringu kanalizacji.',
    },
  ],
  // Suwak przed/po – pokazuje się, gdy oba pliki są w public/zdjecia/
  przedPo: {
    przed: 'kratka-przed',
    po: 'kratka-po',
    tytul: 'Wpust uliczny przed i po czyszczeniu',
    altPrzed: 'Zabrudzona kratka wpustu ulicznego przed czyszczeniem',
    altPo: 'Kratka wpustu ulicznego po czyszczeniu',
  },
  metody: [
    {
      id: 'hydrodynamiczna',
      nazwa: 'Hydro\u00addynamiczna',
      podtytul: 'samochody WUKO',
      tekst: 'Samochody WUKO czyszczą kanały, wpusty uliczne i studzienki strumieniem wody pod ciśnieniem ponad 100 bar.',
    },
    {
      id: 'mechaniczna',
      nazwa: 'Mechaniczna',
      podtytul: 'sprężyna z obrotową końcówką',
      tekst: 'Do instalacji wewnętrznych o średnicy do 150 mm, także tam, gdzie jest dużo kolan.',
    },
    {
      id: 'chemiczna',
      nazwa: 'Chemiczna',
      podtytul: 'środki chemiczne',
      tekst: 'Trzecia metoda czyszczenia i udrażniania – z użyciem środków chemicznych.',
    },
  ],
};

export const ziemne = {
  uslugi: [
    {
      id: 'wykopy',
      ikona: 'koparka',
      tytul: 'Wykopy',
      lista: [
        'pod budynki, piwnice i fundamenty',
        'pod przyłącza wod-kan i gaz',
        'przepychy',
        'wynajem maszyn z operatorem',
        'transport sprzętu, wywóz gruzu i ziemi',
      ],
      zdjecie: 'wykopy',
      zdjecieAlt: 'Wykop pod fundamenty',
    },
    {
      id: 'przylacza',
      ikona: 'przylacze',
      tytul: 'Przyłącza i sieci',
      podtytul: 'projekt i wykonawstwo',
      lista: [
        'sieci wodociągowo-kanalizacyjne',
        'przyłącza wodociągowe, kanalizacji sanitarnej i opadowej, gazowe',
        'przydomowe oczyszczalnie biologiczne',
        'szamba i zbiorniki na deszczówkę',
        'instalacje wod-kan i gaz',
      ],
      zdjecie: 'przylacza',
      zdjecieAlt: 'Układanie rur przyłącza w wykopie',
    },
    {
      id: 'wyburzenia',
      ikona: 'wyburzenie',
      tytul: 'Wyburzenia i niwelacje',
      lista: [
        'mechaniczne wyburzenia i rozbiórki budynków',
        'niwelacje terenu i prace ziemne',
        'prace demontażowe, wywóz gruzu i ziemi',
        'wykwalifikowani operatorzy, BHP, nadzór uprawnionych specjalistów',
      ],
      zdjecie: 'wyburzenia',
      zdjecieAlt: 'Maszyna podczas rozbiórki budynku',
    },
    {
      id: 'materialy',
      ikona: 'piasek',
      tytul: 'Materiały sypkie z dowozem',
      podtytul: 'sprzedaż i transport w całej Polsce, z rozładunkiem',
      lista: [
        'piasek: murarski, tynkarski, pod posadzki i kostkę, na zasypkę',
        'ziemia',
        'kruszywa',
      ],
      zdjecie: 'kruszywa',
      zdjecieAlt: 'Pryzmy piasku i kruszywa',
    },
  ],
};

// Zezwolenia na wywóz nieczystości płynnych (13 gmin i miast).
// x, y – położenie na schematycznej mapce (przybliżone, poglądowe).
export const zezwolenia = {
  miejscowosci: [
    { nazwa: 'Psary', typ: 'gmina', x: 178, y: 155, etykieta: 'prawo', siedziba: true },
    { nazwa: 'Bobrowniki', typ: 'gmina', x: 99, y: 155, etykieta: 'gora' },
    { nazwa: 'Mierzęcice', typ: 'gmina', x: 199, y: 89, etykieta: 'prawo' },
    { nazwa: 'Będzin', typ: 'miasto', x: 199, y: 205, etykieta: 'prawo' },
    { nazwa: 'Bytom', typ: 'miasto', x: 50, y: 189, etykieta: 'dol' },
    { nazwa: 'Czeladź', typ: 'miasto', x: 160, y: 222, etykieta: 'lewo' },
    { nazwa: 'Dąbrowa Górnicza', typ: 'miasto', x: 245, y: 230, etykieta: 'prawo' },
    { nazwa: 'Katowice', typ: 'miasto', x: 121, y: 289, etykieta: 'lewo' },
    { nazwa: 'Jaworzno', typ: 'miasto', x: 298, y: 352, etykieta: 'lewo' },
    { nazwa: 'Siewierz', typ: 'miasto', x: 270, y: 56, etykieta: 'prawo' },
    { nazwa: 'Siemianowice Śląskie', typ: 'miasto', x: 128, y: 248, etykieta: 'lewo' },
    { nazwa: 'Sosnowiec', typ: 'miasto', x: 180, y: 262, etykieta: 'prawo' },
    { nazwa: 'Wojkowice', typ: 'miasto', x: 135, y: 180, etykieta: 'lewo' },
  ],
  dopisek: 'Roboty ziemne oraz sprzedaż i transport materiałów sypkich – na terenie całej Polski.',
};

export const dlaKogo = [
  {
    ikona: 'gmina',
    tytul: 'Gminy i wodociągi',
    tekst: 'Budujemy i przebudowujemy sieci wodociągowe i kanalizacyjne, czyścimy i sprawdzamy kamerą istniejące kanały.',
  },
  {
    ikona: 'koparka',
    tytul: 'Inwestorzy i firmy budowlane',
    tekst: 'Wykonujemy wykopy, przyłącza, wyburzenia i niwelacje, wynajmujemy maszyny z operatorem i dowozimy kruszywa.',
  },
  {
    ikona: 'separator',
    tytul: 'Restauracje, bary, stołówki',
    tekst: 'Czyścimy separatory tłuszczu i skrobi, a osady wywozimy i utylizujemy zgodnie z ustawą o odpadach.',
  },
  {
    ikona: 'dom',
    tytul: 'Domy jednorodzinne',
    tekst: 'Opróżniamy szamba, usuwamy zatory, robimy przyłącza, montujemy szamba i przydomowe oczyszczalnie.',
  },
];

export const faq = [
  {
    pytanie: 'Jakie pojemności mają beczkowozy?',
    odpowiedz: 'Od 4 do 10 m³. Ścieki wozimy do kilku oczyszczalni, dzięki czemu duże zbiorniki opróżniamy w krótszym czasie.',
  },
  {
    pytanie: 'Jakimi metodami czyścicie kanalizację?',
    odpowiedz: 'Hydrodynamiczną (samochody WUKO, woda pod ciśnieniem ponad 100 bar), mechaniczną (sprężyna z obrotową końcówką – instalacje wewnętrzne do 150 mm) i chemiczną. Usuwamy też korzenie z kanałów.',
  },
  {
    pytanie: 'Gdzie macie zezwolenie na wywóz nieczystości płynnych?',
    odpowiedz: 'Gminy Bobrowniki, Mierzęcice i Psary oraz miasta Będzin, Bytom, Czeladź, Dąbrowa Górnicza, Katowice, Jaworzno, Siewierz, Siemianowice Śląskie, Sosnowiec i Wojkowice.',
  },
  {
    pytanie: 'Czy sprzedajecie piasek z dowozem?',
    odpowiedz: 'Tak. Sprzedajemy i transportujemy piasek (murarski, tynkarski, pod posadzki i kostkę, na zasypkę), ziemię i kruszywa w całej Polsce – z rozładunkiem.',
  },
  {
    pytanie: 'Czy możecie znaleźć przyczynę powtarzających się zatorów?',
    odpowiedz: 'Tak – inspekcja TV kamerą z rejestracją obrazu pokazuje pęknięcia, nieszczelności, napływ wód gruntowych i miejsca, w których tworzą się zatory.',
  },
];
