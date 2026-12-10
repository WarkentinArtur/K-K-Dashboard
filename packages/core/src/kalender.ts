import type { Datum } from "./typen";

const WT = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"] as const;

export const alsDatum = (d: Datum): Date => {
  const [j, m, t] = d.split("-").map(Number);
  return new Date(Date.UTC(j!, m! - 1, t!));
};
export const alsIso = (d: Date): Datum => d.toISOString().slice(0, 10);
export const plusTage = (d: Datum, n: number): Datum => {
  const x = alsDatum(d);
  x.setUTCDate(x.getUTCDate() + n);
  return alsIso(x);
};

/** Kalenderwoche nach ISO 8601 */
export function isoKW(d: Datum): number {
  const t = alsDatum(d);
  const wt = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - wt);
  const jahresbeginn = Date.UTC(t.getUTCFullYear(), 0, 1);
  return Math.ceil(((t.getTime() - jahresbeginn) / 864e5 + 1) / 7);
}

/** Montag der Woche, in der d liegt */
export function wochenbeginn(d: Datum): Datum {
  const wt = alsDatum(d).getUTCDay() || 7;
  return plusTage(d, 1 - wt);
}

/** Arbeitstage Mo–Fr der Woche */
export const arbeitstage = (montag: Datum): Datum[] => [0, 1, 2, 3, 4].map((i) => plusTage(montag, i));

/** "Mo 07.12." */
export function tagLabel(d: Datum): string {
  const x = alsDatum(d);
  return `${WT[x.getUTCDay()]} ${String(x.getUTCDate()).padStart(2, "0")}.${String(x.getUTCMonth() + 1).padStart(2, "0")}.`;
}
