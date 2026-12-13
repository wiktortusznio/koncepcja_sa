// Lekki skrypt strony – bez bibliotek.
const ruchOgraniczony = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Nawigacja ---------- */
function nawigacja() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const tekst = document.querySelector<HTMLElement>('[data-burger-tekst]');
  if (!nav || !burger || !menu) return;

  const ustaw = (otwarte: boolean) => {
    burger.setAttribute('aria-expanded', String(otwarte));
    menu.classList.toggle('otwarte', otwarte);
    if (tekst) tekst.textContent = otwarte ? 'Zamknij menu' : 'Otwórz menu';
  };
  burger.addEventListener('click', () => ustaw(burger.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => ustaw(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { ustaw(false); burger.focus(); }
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', () => ustaw(false));

  // „Zadzwoń” – lista dwóch numerów
  const zBtn = document.querySelector<HTMLButtonElement>('[data-zadzwon-btn]');
  const zLista = document.getElementById('lista-tel');
  const zBox = document.querySelector<HTMLElement>('[data-zadzwon]');
  if (zBtn && zLista && zBox) {
    const pokaz = (tak: boolean) => { zBtn.setAttribute('aria-expanded', String(tak)); zLista.hidden = !tak; };
    zBtn.addEventListener('click', () => pokaz(zLista.hidden));
    document.addEventListener('click', (e) => { if (!zBox.contains(e.target as Node)) pokaz(false); });
    zBox.addEventListener('keydown', (e) => { if (e.key === 'Escape') { pokaz(false); zBtn.focus(); } });
    zBox.addEventListener('focusout', (e) => { if (!zBox.contains(e.relatedTarget as Node)) pokaz(false); });
  }

  const cien = () => nav.classList.toggle('przewiniety', window.scrollY > 8);
  cien();
  window.addEventListener('scroll', cien, { passive: true });

  // Podświetlenie aktywnej sekcji w menu
  const linki = [...menu.querySelectorAll<HTMLAnchorElement>('[data-menu-link]')];
  const sekcje = linki
    .map((a) => document.getElementById(a.hash.slice(1)))
    .filter((s): s is HTMLElement => !!s);
  if ('IntersectionObserver' in window && sekcje.length) {
    const io = new IntersectionObserver((wpisy) => {
      wpisy.forEach((w) => {
        if (w.isIntersecting) {
          linki.forEach((a) => a.setAttribute('aria-current', String(a.hash === '#' + w.target.id)));
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sekcje.forEach((s) => io.observe(s));
  }
}

/* ---------- Zakładki (wspólne: przełącznik w hero i metody) ---------- */
function zakladki(lista: HTMLElement, poZmianie?: (tab: HTMLButtonElement) => void) {
  const taby = [...lista.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const wybierz = (tab: HTMLButtonElement, fokus = false) => {
    taby.forEach((t) => {
      const aktywna = t === tab;
      t.setAttribute('aria-selected', String(aktywna));
      t.tabIndex = aktywna ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls')!);
      if (panel) {
        if (panel.classList.contains('hero__panel')) {
          panel.classList.toggle('aktywny', aktywna);
          panel.toggleAttribute('inert', !aktywna);
        } else {
          panel.hidden = !aktywna;
        }
      }
    });
    if (fokus) tab.focus();
    poZmianie?.(tab);
  };
  taby.forEach((t, i) => {
    t.addEventListener('click', () => wybierz(t));
    t.addEventListener('keydown', (e) => {
      let n = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % taby.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + taby.length) % taby.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = taby.length - 1;
      if (n >= 0) { e.preventDefault(); wybierz(taby[n], true); }
    });
  });
  // Stan początkowy
  const start = taby.find((t) => t.getAttribute('aria-selected') === 'true') ?? taby[0];
  wybierz(start);
}

function hero() {
  const h = document.querySelector<HTMLElement>('[data-hero]');
  const lista = h?.querySelector<HTMLElement>('[role="tablist"]');
  if (!h || !lista) return;
  zakladki(lista, (tab) => {
    const id = tab.dataset.tab!;
    h.dataset.profil = id;
    h.querySelectorAll<HTMLElement>('[data-tlo]').forEach((t) => t.classList.toggle('aktywne', t.dataset.tlo === id));
  });
}

function metody() {
  document.querySelectorAll<HTMLElement>('[data-zakladki]').forEach((l) => zakladki(l));
}

/* ---------- Wyszukiwarka miejscowości ---------- */
const normalizuj = (s: string) =>
  s.toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\b(gmina|gm\.|miasto|m\.)\s*/g, '')
    .replace(/[^a-z\s-]/g, '')
    .replace(/[\s-]+/g, ' ')
    .trim();

function wyszukiwarka() {
  const form = document.querySelector<HTMLFormElement>('[data-szukaj]');
  if (!form) return;
  const pole = form.querySelector<HTMLInputElement>('input')!;
  const wynik = form.querySelector<HTMLElement>('[data-wynik]')!;
  const szTak = form.querySelector<HTMLElement>('[data-szablon-tak]')!;
  const szNie = form.querySelector<HTMLElement>('[data-szablon-nie]')!;
  const podpowiedz = wynik.innerHTML;
  const miejsca: { nazwa: string; typ: string }[] = JSON.parse(form.dataset.miejscowosci || '[]');
  const punkty = document.querySelectorAll<SVGGElement>('[data-pkt]');
  const chipy = document.querySelectorAll<HTMLElement>('[data-miejsce]');

  const podswietl = (nazwy: string[]) => {
    punkty.forEach((p) => p.classList.toggle('trafienie', nazwy.includes(p.dataset.pkt!)));
    chipy.forEach((c) => c.classList.toggle('trafienie', nazwy.includes(c.dataset.miejsce!)));
  };

  const pokaz = (szablon: HTMLElement, tytul: string, opis = '') => {
    const el = szablon.firstElementChild!.cloneNode(true) as HTMLElement;
    el.querySelector('[data-pole="tytul"]')!.textContent = tytul;
    const o = el.querySelector('[data-pole="opis"]');
    if (o) o.textContent = opis;
    wynik.replaceChildren(el);
  };

  const sprawdz = (pelne: boolean) => {
    const q = normalizuj(pole.value);
    if (!q) { wynik.innerHTML = podpowiedz; podswietl([]); return; }
    const dokladne = miejsca.filter((m) => normalizuj(m.nazwa) === q);
    const czesciowe = miejsca.filter((m) => normalizuj(m.nazwa).split(' ').some((s) => s.startsWith(q)) || normalizuj(m.nazwa).startsWith(q));
    const trafione = dokladne.length ? dokladne : czesciowe;

    if (trafione.length === 1 && (dokladne.length || q.length >= 3)) {
      const m = trafione[0];
      podswietl([m.nazwa]);
      pokaz(szTak, `Tak – ${m.typ === 'gmina' ? 'gmina' : 'miasto'} ${m.nazwa} jest na liście.`, 'Mamy tu zezwolenie na wywóz nieczystości płynnych.');
    } else if (trafione.length > 1) {
      podswietl(trafione.map((m) => m.nazwa));
      pokaz(szTak, `Pasuje: ${trafione.map((m) => m.nazwa).join(', ')}.`, 'Dopisz pełną nazwę, aby sprawdzić.');
    } else if (q.length >= 3 || pelne) {
      podswietl([]);
      pokaz(szNie, `Nie widzimy „${pole.value.trim()}” na liście zezwoleń.`);
    } else {
      podswietl([]);
      wynik.innerHTML = podpowiedz;
    }
  };

  let czas: number | undefined;
  pole.addEventListener('input', () => { clearTimeout(czas); czas = window.setTimeout(() => sprawdz(false), 180); });
  form.addEventListener('submit', (e) => { e.preventDefault(); clearTimeout(czas); sprawdz(true); });
}

/* ---------- Filtr realizacji ---------- */
function filtr() {
  const grupa = document.querySelector<HTMLElement>('[data-filtr]');
  if (!grupa) return;
  const info = document.querySelector<HTMLElement>('[data-filtr-info]');
  const btny = [...grupa.querySelectorAll<HTMLButtonElement>('[data-kat]')];
  const elementy = [...document.querySelectorAll<HTMLElement>('[data-kategoria]')];
  btny.forEach((b) => b.addEventListener('click', () => {
    const kat = b.dataset.kat!;
    btny.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    let ile = 0;
    elementy.forEach((el) => {
      const pokaz = kat === '*' || el.dataset.kategoria === kat;
      el.classList.toggle('ukryte', !pokaz);
      if (pokaz) { ile++; el.classList.add('widoczne'); }
    });
    if (info) info.textContent = `Pokazano realizacje: ${ile}.`;
  }));
}

/* ---------- Suwak przed/po ---------- */
function przedPo() {
  document.querySelectorAll<HTMLElement>('[data-przedpo]').forEach((el) => {
    const suwak = el.querySelector<HTMLInputElement>('input[type="range"]');
    if (!suwak) return;
    const ustaw = () => {
      el.style.setProperty('--poz', `${suwak.value}%`);
      suwak.setAttribute('aria-valuetext', `${100 - Number(suwak.value)}% po czyszczeniu`);
    };
    suwak.addEventListener('input', ustaw);
    ustaw();
  });
}

/* ---------- Pojawianie się sekcji i liczniki ---------- */
function pojawianie() {
  const el = document.querySelectorAll<HTMLElement>('.pojaw');
  if (ruchOgraniczony || !('IntersectionObserver' in window)) { el.forEach((e) => e.classList.add('widoczne')); return; }
  const io = new IntersectionObserver((wpisy) => {
    wpisy.forEach((w) => { if (w.isIntersecting) { w.target.classList.add('widoczne'); io.unobserve(w.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  el.forEach((e) => io.observe(e));
}

function liczniki() {
  const el = document.querySelectorAll<HTMLElement>('[data-licznik]');
  if (ruchOgraniczony || !('IntersectionObserver' in window)) return;
  const animuj = (e: HTMLElement) => {
    const cel = Number(e.dataset.licznik);
    if (cel > 999) return; // rok pokazujemy od razu
    const start = performance.now();
    const czas = 1100;
    const krok = (t: number) => {
      const p = Math.min(1, (t - start) / czas);
      e.textContent = String(Math.round(cel * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(krok);
    };
    requestAnimationFrame(krok);
  };
  const io = new IntersectionObserver((wpisy) => {
    wpisy.forEach((w) => { if (w.isIntersecting) { animuj(w.target as HTMLElement); io.unobserve(w.target); } });
  }, { threshold: 0.6 });
  el.forEach((e) => io.observe(e));
}

/* ---------- Formularz ---------- */
function formularz() {
  const f = document.querySelector<HTMLFormElement>('[data-formularz]');
  if (!f) return;
  const kom = f.querySelector<HTMLElement>('[data-komunikat]')!;
  const klucz = f.dataset.klucz || '';
  const telKan = f.dataset.telKan;
  const telZiem = f.dataset.telZiem;
  const telefony = `kanalizacja <a href="tel:${f.dataset.telKanHref}">${telKan}</a>, roboty ziemne <a href="tel:${f.dataset.telZiemHref}">${telZiem}</a>`;

  const pola: { el: HTMLInputElement | HTMLTextAreaElement; ok: (v: string, el: HTMLInputElement | HTMLTextAreaElement) => boolean }[] = [
    { el: f.querySelector('#f-imie')!, ok: (v) => v.trim().length >= 2 },
    { el: f.querySelector('#f-tel')!, ok: (v) => v.replace(/\D/g, '').length >= 9 },
    { el: f.querySelector('#f-email')!, ok: (v) => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
    { el: f.querySelector('#f-miejsc')!, ok: (v) => v.trim().length >= 2 },
    { el: f.querySelector('#f-opis')!, ok: (v) => v.trim().length >= 5 },
    { el: f.querySelector('#f-zgoda')!, ok: (_v, el) => (el as HTMLInputElement).checked },
  ];

  const sprawdzPole = (p: (typeof pola)[number]) => {
    const dobry = p.ok(p.el.value, p.el);
    const blad = document.getElementById(`${p.el.id}-blad`);
    p.el.setAttribute('aria-invalid', String(!dobry));
    if (blad) {
      blad.hidden = dobry;
      if (!dobry) p.el.setAttribute('aria-describedby', blad.id); else p.el.removeAttribute('aria-describedby');
    }
    return dobry;
  };
  pola.forEach((p) => p.el.addEventListener('blur', () => { if (p.el.getAttribute('aria-invalid')) sprawdzPole(p); }));
  pola.forEach((p) => p.el.addEventListener('change', () => { if (p.el.getAttribute('aria-invalid')) sprawdzPole(p); }));

  const komunikat = (html: string, typ: 'sukces' | 'blad' | '') => {
    kom.className = `formularz__komunikat ${typ}`;
    kom.innerHTML = html;
  };

  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const wyniki = pola.map(sprawdzPole);
    const pierwszyZly = pola[wyniki.indexOf(false)];
    if (pierwszyZly) {
      pierwszyZly.el.focus();
      komunikat('<p>Uzupełnij zaznaczone pola.</p>', 'blad');
      return;
    }
    const dane = new FormData(f);
    if (dane.get('botcheck')) return; // honeypot

    if (!klucz) {
      komunikat(`<p><strong>To wersja pokazowa – zapytanie nie zostało wysłane.</strong> Zadzwoń: ${telefony}.</p>`, 'sukces');
      return;
    }

    const btn = f.querySelector<HTMLButtonElement>('[type="submit"]')!;
    btn.disabled = true;
    komunikat('<p>Wysyłanie…</p>', '');
    try {
      dane.append('access_key', klucz);
      dane.delete('zgoda');
      const odp = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: dane });
      const json = await odp.json();
      if (!json.success) throw new Error(json.message);
      f.reset();
      pola.forEach((p) => p.el.removeAttribute('aria-invalid'));
      komunikat('<p><strong>Dziękujemy! Zapytanie zostało wysłane.</strong> Odezwiemy się najszybciej, jak to możliwe.</p>', 'sukces');
    } catch {
      komunikat(`<p>Nie udało się wysłać formularza. Zadzwoń: ${telefony}.</p>`, 'blad');
    } finally {
      btn.disabled = false;
    }
  });
}

/* ---------- Informacja o cookies (nieblokująca) ---------- */
function ciastka() {
  const box = document.querySelector<HTMLElement>('[data-ciastka]');
  if (!box) return;
  let zapisane = false;
  try { zapisane = localStorage.getItem('sa-info-ok') === '1'; } catch { /* brak dostępu */ }
  if (zapisane) return;
  box.hidden = false;
  box.querySelector('[data-ciastka-ok]')?.addEventListener('click', () => {
    box.hidden = true;
    try { localStorage.setItem('sa-info-ok', '1'); } catch { /* brak dostępu */ }
  });
}

nawigacja();
hero();
metody();
wyszukiwarka();
filtr();
przedPo();
pojawianie();
liczniki();
formularz();
ciastka();
