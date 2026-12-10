import { describe, expect, it } from "vitest";
import { konflikte, lvPosition } from "@kk/core";
import { ABWESENHEITEN, AUFTRAEGE, EINSAETZE, KUNDEN, LVS, MITARBEITER } from "./index";

describe("Beispieldaten", () => {
  it("jede Leistung verweist auf eine vorhandene LV-Position", () => {
    for (const a of AUFTRAEGE) for (const l of a.leistungen) expect(lvPosition(LVS, l.lvId, l.positionNr), `${a.nr} ${l.positionNr}`).toBeDefined();
  });
  it("jeder Auftrag hat einen bekannten Kunden", () => {
    for (const a of AUFTRAEGE) expect(KUNDEN.some((k) => k.id === a.kundeId)).toBe(true);
  });
  it("Einsätze verweisen auf bekannte Mitarbeiter und Aufträge", () => {
    for (const e of EINSAETZE) {
      expect(MITARBEITER.some((m) => m.id === e.mitarbeiterId)).toBe(true);
      expect(AUFTRAEGE.some((a) => a.nr === e.auftragNr)).toBe(true);
    }
  });
  it("Konfliktprüfung läuft auf den Beispieldaten", () => {
    expect(Array.isArray(konflikte(EINSAETZE, MITARBEITER, ABWESENHEITEN, undefined, AUFTRAEGE))).toBe(true);
  });
});
