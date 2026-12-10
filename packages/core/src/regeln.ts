import { kann, passtZu, type Auftrag, type Einsatz, type Mitarbeiter, type Datum, type Abwesenheit } from "./typen";

/** Einstellbare Grenzwerte (Stammdaten > Grenzwerte) */
export interface Grenzwerte {
  mindestbesetzungEinblasen: number;
}
export const STANDARD_GRENZWERTE: Grenzwerte = { mindestbesetzungEinblasen: 2 };

/** Alle Einsätze eines Auftrags an einem Tag = das Team */
export const team = (einsaetze: Einsatz[], auftragNr: string, tag: Datum) =>
  einsaetze.filter((e) => e.auftragNr === auftragNr && e.tag === tag);

export interface Konflikt {
  regel: "mindestbesetzung" | "truppfuehrer" | "abwesend" | "doppelbelegung" | "qualifikation";
  auftragNr: string;
  tag: Datum;
  text: string;
  mitarbeiterId?: string;
}

/**
 * Prüft den Plan gegen die Regeln. Erweiterbar: jede Regel liefert Konflikte, die Plantafel zeigt sie in der Konfliktliste.
 */
export function konflikte(
  einsaetze: Einsatz[],
  mitarbeiter: Mitarbeiter[],
  abwesenheiten: Abwesenheit[],
  g: Grenzwerte = STANDARD_GRENZWERTE,
  auftraege: Auftrag[] = [],
): Konflikt[] {
  const out: Konflikt[] = [];
  const ma = (id: string) => mitarbeiter.find((m) => m.id === id);
  const gruppen = new Map<string, Einsatz[]>();
  for (const e of einsaetze) {
    const k = `${e.auftragNr}|${e.tag}`;
    gruppen.set(k, [...(gruppen.get(k) ?? []), e]);
  }
  for (const [, t] of gruppen) {
    const { auftragNr, tag } = t[0]!;
    const blaeser = t.filter((e) => e.taetigkeit === "einblasen" && !!ma(e.mitarbeiterId) && kann(ma(e.mitarbeiterId)!, "gf"));
    if (blaeser.length > 0 && blaeser.length < g.mindestbesetzungEinblasen)
      out.push({ regel: "mindestbesetzung", auftragNr, tag, text: `Mindestbesetzung Einblasen: ${blaeser.length} von ${g.mindestbesetzungEinblasen} GF-Monteuren` });
    if (t.length > 1 && !t.some((e) => e.truppfuehrer))
      out.push({ regel: "truppfuehrer", auftragNr, tag, text: "Kein Truppführer festgelegt" });
    const a = auftraege.find((x) => x.nr === auftragNr);
    if (a)
      for (const e of t) {
        const m = ma(e.mitarbeiterId);
        if (m && !passtZu(m, a))
          out.push({ regel: "qualifikation", auftragNr, tag, mitarbeiterId: m.id, text: `Qualifikation fehlt: ${m.name}` });
      }
  }
  for (const e of einsaetze) {
    const a = abwesenheiten.find((x) => x.mitarbeiterId === e.mitarbeiterId && x.tag === e.tag);
    if (a) out.push({ regel: "abwesend", auftragNr: e.auftragNr, tag: e.tag, mitarbeiterId: e.mitarbeiterId, text: `Eingeplant trotz Abwesenheit (${a.grund})` });
  }
  const proTag = new Map<string, Einsatz[]>();
  for (const e of einsaetze) {
    const k = `${e.mitarbeiterId}|${e.tag}`;
    proTag.set(k, [...(proTag.get(k) ?? []), e]);
  }
  for (const [, l] of proTag)
    if (l.length > 1)
      for (const e of l.slice(1))
        out.push({ regel: "doppelbelegung", auftragNr: e.auftragNr, tag: e.tag, mitarbeiterId: e.mitarbeiterId, text: "Mitarbeiter am selben Tag mehrfach eingeplant" });
  return out.sort((a, b) => a.tag.localeCompare(b.tag));
}

/** Summe der Leistungen eines Auftrags in Euro */
export function auftragsSumme(a: Auftrag, ep: (lvId: string, nr: string) => number): number {
  return a.leistungen.reduce((s, l) => s + l.menge * ep(l.lvId, l.positionNr), 0);
}

/** Vorschlag Truppführer: ein Messtechniker CU führt den Trupp, sonst der erste Eingeplante */
export function truppfuehrerVorschlag(team: Mitarbeiter[]): Mitarbeiter | undefined {
  return team.find((m) => m.qualifikationen.includes("mt")) ?? team[0];
}
