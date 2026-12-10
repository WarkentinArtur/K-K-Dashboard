/** Fachliche Grundtypen. Gelten für Web, App und Server gleichermaßen. */

export type Sparte = "tb" | "cu" | "gf";
export const SPARTEN: Record<Sparte, string> = { tb: "Tiefbau", cu: "Montage Kupfer", gf: "Montage GF" };

export type Rolle = "chef" | "prokurist" | "buero" | "lager" | "monteur" | "tiefbauer";

/** ISO-Datum JJJJ-MM-TT */
export type Datum = string;

export interface Kunde {
  id: string;
  name: string;
  /** Kürzel für das Nummernschema, z. B. "T" für Telekom */
  kuerzel: string;
  /** Bezeichnung der Kunden-Auftragsnummer, z. B. "SM-Nummer" */
  referenzName?: string;
}

export interface LvPosition {
  nr: string;
  kurztext: string;
  /** Ausführliche Leistungsbeschreibung aus dem LV */
  langtext?: string;
  einheit: string;
  /** Einheitspreis in Euro (nur für Rollen mit Preisrecht sichtbar) */
  ep: number;
  pauschaleInklKleinmaterial: boolean;
  /** Was die Monteur-App beim Erfassen abfragt */
  pflichtangaben: string[];
}

export interface Leistungsverzeichnis {
  id: string;
  kundeId: string;
  name: string;
  version: string;
  positionen: LvPosition[];
}

export interface Mitarbeiter {
  id: string;
  name: string;
  sparte: Sparte;
  rollen: Rolle[];
  aktiv: boolean;
}

export type AuftragsStatus = "neu" | "geplant" | "in_arbeit" | "fertig" | "archiviert";

export interface Leistung {
  lvId: string;
  positionNr: string;
  menge: number;
  /** Gesetzt, wenn die Leistung nachträglich vom Büro ergänzt wurde */
  nachtraeglich?: string;
}

export interface Auftrag {
  nr: string;
  kundeId: string;
  kundenAuftragsNr?: string;
  art: string;
  sparten: Sparte[];
  ort: string;
  frist?: Datum;
  status: AuftragsStatus;
  zustaendig?: string;
  leistungen: Leistung[];
}

export type Taetigkeit = "einblasen" | "spleissen" | "standard";

/** Ein Einsatz: ein Mitarbeiter an einem Tag auf einem Auftrag. Ein Team = alle Einsätze mit gleichem Auftrag und Tag. */
export interface Einsatz {
  auftragNr: string;
  tag: Datum;
  mitarbeiterId: string;
  truppfuehrer: boolean;
  beginn?: string;
  ende?: string;
  taetigkeit: Taetigkeit;
}

export interface Abwesenheit {
  mitarbeiterId: string;
  tag: Datum;
  grund: "Urlaub" | "krank" | "Schule" | "sonstiges";
}

/** Rollen, die Preise und Summen sehen. Monteure und Tiefbauer sehen keine Preise. */
export const PREIS_ROLLEN: Rolle[] = ["chef", "prokurist", "buero"];
export const darfPreiseSehen = (r: Rolle) => PREIS_ROLLEN.includes(r);
export const ROLLEN: Record<Rolle, string> = {
  chef: "Chef", prokurist: "Prokurist", buero: "Büro", lager: "Lager", monteur: "Monteur", tiefbauer: "Tiefbauer",
};
