export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseDateKey(key: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (Number.isNaN(d.getTime())) return null;
  if (toDateKey(d) !== key) return null;
  return d;
}

export function formatDateRu(key: string): string {
  const d = parseDateKey(key);
  if (!d) return key;
  return new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(d);
}

export function addDays(key: string, days: number): string {
  const d = parseDateKey(key);
  if (!d) return key;
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

export function diffDays(startKey: string, endKey: string): number | null {
  const a = parseDateKey(startKey);
  const b = parseDateKey(endKey);
  if (!a || !b) return null;
  const ms = b.setHours(12, 0, 0, 0) - a.setHours(12, 0, 0, 0);
  return Math.round(ms / 86400000);
}

export function isEndAfterStart(startKey: string, endKey: string): boolean {
  const diff = diffDays(startKey, endKey);
  return diff !== null && diff >= 0;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

export function daysInMonth(year: number, month1to12: number): number {
  return new Date(year, month1to12, 0).getDate();
}
