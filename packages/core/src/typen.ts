/** Fachliche Grundtypen. Gelten für Web, App und Server gleichermaßen. */

export type Sparte = "tb" | "cu" | "gf";
export const SPARTEN: Record<Sparte, string> = { tb: "Tiefbau", cu: "Montage Kupfer", gf: "Montage GF" };

export type Rolle = "chef" | "prokurist" | "buero" | "lager" | "monteur_gf" | "monteur_cu" | "messtechniker_cu" | "tiefbauer";

/** Qualifikationen je Mitarbeiter (Mehrfachauswahl in den Stammdaten). Messtechnik CU schließt Montage CU ein. */
export type Qualifikation = "tb" | "gf" | "cu" | "mt";
export const QUALIFIKATIONEN: Record<Qualifikation, string> = { tb: "Tiefbau", gf: "Montage GF", cu: "Montage CU", mt: "Messtechnik CU" };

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
  /** Hauptsparte, bestimmt Farbe und Sortierung */
  sparte: Sparte;
  qualifikationen: Qualifikation[];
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
  chef: "Chef", prokurist: "Prokurist", buero: "Büro", lager: "Lager",
  monteur_gf: "Monteur GF", monteur_cu: "Monteur CU", messtechniker_cu: "Messtechniker CU", tiefbauer: "Tiefbauer",
};

/** Rollen, die in der Monteur-App arbeiten */
export const APP_ROLLEN: Rolle[] = ["monteur_gf", "monteur_cu", "messtechniker_cu", "tiefbauer"];

/** Darf der Mitarbeiter in dieser Sparte eingesetzt werden? */
export const kann = (m: Pick<Mitarbeiter, "qualifikationen">, s: Sparte): boolean =>
  m.qualifikationen.includes(s) || (s === "cu" && m.qualifikationen.includes("mt"));

/** Passt der Mitarbeiter zu mindestens einer Sparte des Auftrags? */
export const passtZu = (m: Pick<Mitarbeiter, "qualifikationen">, a: Pick<Auftrag, "sparten">): boolean => a.sparten.some((s) => kann(m, s));

/** Aufträge, die ein Mitarbeiter in der App sieht: alle, deren Sparte er kann */
export const auftraegeFuer = <A extends Pick<Auftrag, "sparten">>(m: Pick<Mitarbeiter, "qualifikationen">, auftraege: A[]): A[] =>
  auftraege.filter((a) => passtZu(m, a));
