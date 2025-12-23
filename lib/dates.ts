// lib/dates.ts
export function getCreditDate(item: any): Date | null {
  const raw = item.release_date || item.first_air_date;
  if (!raw) return null;
  return new Date(raw);
}
