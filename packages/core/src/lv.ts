import type { Leistungsverzeichnis, LvPosition } from "./typen";

export const lvPosition = (lvs: Leistungsverzeichnis[], lvId: string, nr: string): LvPosition | undefined =>
  lvs.find((l) => l.id === lvId)?.positionen.find((p) => p.nr === nr);

/** Einheitspreis-Funktion für auftragsSumme; unbekannte Positionen zählen 0 */
export const epAus = (lvs: Leistungsverzeichnis[]) => (lvId: string, nr: string) => lvPosition(lvs, lvId, nr)?.ep ?? 0;
