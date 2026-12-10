import { describe, it, expect } from "vitest";
import { isoKW, wochenbeginn, tagLabel, auftragsNummer, konflikte, kann, auftraegeFuer, truppfuehrerVorschlag, type Auftrag, type Einsatz, type Mitarbeiter } from "./index";

describe("Kalender", () => {
  it("KW 49/2026 beginnt am 30.11.", () => {
    expect(isoKW("2026-11-30")).toBe(49);
    expect(wochenbeginn("2026-12-03")).toBe("2026-11-30");
    expect(tagLabel("2026-12-07")).toBe("Mo 07.12.");
  });
});

describe("Nummernschema", () => {
  it("Kunde-Sparte-Nummer", () => expect(auftragsNummer("T", "gf", 1187)).toBe("T-GF-1187"));
});

describe("Konflikte", () => {
  const ma: Mitarbeiter[] = [
    { id: "nb", name: "Nadine B.", sparte: "gf", qualifikationen: ["gf"], rollen: ["monteur_gf"], aktiv: true },
    { id: "lf", name: "Lukas F.", sparte: "gf", qualifikationen: ["gf"], rollen: ["monteur_gf"], aktiv: true },
  ];
  const e = (id: string, tf = false, t: Einsatz["taetigkeit"] = "einblasen"): Einsatz => ({ auftragNr: "G-GF-1210", tag: "2026-12-04", mitarbeiterId: id, truppfuehrer: tf, taetigkeit: t });
  it("Einblasen allein = Konflikt", () => {
    expect(konflikte([e("nb", true)], ma, []).map((k) => k.regel)).toEqual(["mindestbesetzung"]);
  });
  it("Zu zweit mit Truppführer = kein Konflikt", () => {
    expect(konflikte([e("nb", true), e("lf")], ma, [])).toEqual([]);
  });
  it("Spleißen allein ist erlaubt", () => {
    expect(konflikte([e("nb", true, "spleissen")], ma, [])).toEqual([]);
  });
  it("Team ohne Truppführer", () => {
    expect(konflikte([e("nb"), e("lf")], ma, []).map((k) => k.regel)).toEqual(["truppfuehrer"]);
  });
  it("Abwesend eingeplant", () => {
    expect(konflikte([e("nb", true, "spleissen")], ma, [{ mitarbeiterId: "nb", tag: "2026-12-04", grund: "Urlaub" }]).map((k) => k.regel)).toEqual(["abwesend"]);
  });
});

describe("Qualifikationen", () => {
  const ma = (id: string, q: Mitarbeiter["qualifikationen"]): Mitarbeiter => ({ id, name: id, sparte: q[0] === "mt" ? "cu" : (q[0] as "tb" | "gf" | "cu"), qualifikationen: q, rollen: [], aktiv: true });
  const auftrag = (nr: string, sparten: Auftrag["sparten"]): Auftrag => ({ nr, kundeId: "t", art: "", sparten, ort: "", status: "geplant", leistungen: [] });
  const kombi = ma("marco", ["cu", "gf"]), mess = ma("andrej", ["mt"]), tb = ma("emre", ["tb"]);
  it("Messtechnik CU schließt Montage CU ein", () => {
    expect(kann(mess, "cu")).toBe(true);
    expect(kann(mess, "gf")).toBe(false);
  });
  it("Kombi-Monteur sieht GF- und CU-Aufträge, Tiefbauer keine", () => {
    const liste = [auftrag("T-GF-1", ["gf"]), auftrag("T-CU-2", ["cu"]), auftrag("W-TB-3", ["tb"])];
    expect(auftraegeFuer(kombi, liste).map((a) => a.nr)).toEqual(["T-GF-1", "T-CU-2"]);
    expect(auftraegeFuer(tb, liste).map((a) => a.nr)).toEqual(["W-TB-3"]);
  });
  it("Messtechniker wird Truppführer", () => {
    expect(truppfuehrerVorschlag([kombi, mess])?.id).toBe("andrej");
  });
  it("Messtechniker allein ist kein Konflikt, Tiefbauer auf CU-Auftrag schon", () => {
    const e = (id: string, tf = false): Einsatz => ({ auftragNr: "T-CU-2", tag: "2026-12-02", mitarbeiterId: id, truppfuehrer: tf, taetigkeit: "standard" });
    const a = [auftrag("T-CU-2", ["cu"])];
    expect(konflikte([e("andrej", true)], [mess, tb], [], undefined, a)).toEqual([]);
    expect(konflikte([e("andrej", true), e("emre")], [mess, tb], [], undefined, a).map((k) => k.regel)).toEqual(["qualifikation"]);
  });
});
