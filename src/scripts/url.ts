// Helper ścieżek – uwzględnia podkatalog (BASE_URL), np. /koncepcja_sa/
export function url(sciezka = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${sciezka.replace(/^\//, '')}`;
}
