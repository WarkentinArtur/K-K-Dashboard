import type { Sparte } from "./typen";

/** Nummernschema für K&K-Auftragsnummern: Kunde-Sparte-laufende Nummer, z. B. T-GF-1187. Pro Firma einstellbar. */
export interface Nummernschema {
  trenner: string;
  mitSparte: boolean;
  stellen: number;
}
export const STANDARD_SCHEMA: Nummernschema = { trenner: "-", mitSparte: true, stellen: 4 };

export function auftragsNummer(kundenKuerzel: string, sparte: Sparte, laufend: number, s: Nummernschema = STANDARD_SCHEMA): string {
  const teile = [kundenKuerzel];
  if (s.mitSparte) teile.push(sparte.toUpperCase());
  teile.push(String(laufend).padStart(s.stellen, "0"));
  return teile.join(s.trenner);
}
