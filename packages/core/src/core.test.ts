import { describe, it, expect } from "vitest";
import { isoKW, wochenbeginn, tagLabel, auftragsNummer, konflikte, type Einsatz, type Mitarbeiter } from "./index";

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
    { id: "nb", name: "Nadine B.", sparte: "gf", rollen: ["monteur"], aktiv: true },
    { id: "lf", name: "Lukas F.", sparte: "gf", rollen: ["monteur"], aktiv: true },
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
