import { useState } from "react";
import { QUALIFIKATIONEN, ROLLEN, darfPreiseSehen } from "@kk/core";
import { KUNDEN, LVS, MITARBEITER } from "@kk/demo-data";
import { Reiter, SparteBadge, Tabelle, euro, useRolle, type ModulDef } from "@kk/ui";

function Leistungsverzeichnisse() {
  const preise = darfPreiseSehen(useRolle());
  const [lv, setLv] = useState(LVS[0]!.id);
  const [offen, setOffen] = useState<string | null>(null);
  const aktiv = LVS.find((l) => l.id === lv)!;
  return (
    <div>
      <Reiter aktiv={lv} onWechsel={setLv} reiter={LVS.map((l) => ({ id: l.id, titel: KUNDEN.find((k) => k.id === l.kundeId)?.name ?? l.name }))} />
      <p style={{ marginTop: 0, color: "var(--muted)" }}>{aktiv.name} · {aktiv.version}</p>
      <Tabelle
        zeilen={aktiv.positionen}
        schluessel={(p) => p.nr}
        spalten={[
          { titel: "Pos.", wert: (p) => p.nr },
          {
            titel: "Kurztext / Langtext",
            wert: (p) => (
              <div>
                <a href="#" onClick={(e) => { e.preventDefault(); setOffen(offen === p.nr ? null : p.nr); }}>{offen === p.nr ? "▾" : "▸"} {p.kurztext}</a>
                {offen === p.nr && <div style={{ color: "var(--muted)", marginTop: 4 }}>{p.langtext ?? "Kein Langtext hinterlegt."}</div>}
              </div>
            ),
          },
          { titel: "Einheit", wert: (p) => p.einheit },
          { titel: "Pflichtangaben App", wert: (p) => p.pflichtangaben.join(", ") },
          ...(preise ? [{ titel: "EP", zahl: true, wert: (p: (typeof aktiv.positionen)[number]) => euro(p.ep) }] : []),
        ]}
      />
    </div>
  );
}

function Mitarbeiterliste() {
  return (
    <Tabelle
      zeilen={MITARBEITER}
      schluessel={(m) => m.id}
      spalten={[
        { titel: "Name", wert: (m) => m.name },
        { titel: "Sparte", wert: (m) => <SparteBadge s={m.sparte} /> },
        { titel: "Qualifikationen", wert: (m) => m.qualifikationen.map((q) => QUALIFIKATIONEN[q]).join(", ") },
        { titel: "Rollen", wert: (m) => m.rollen.map((r) => ROLLEN[r]).join(", ") },
        { titel: "Status", wert: (m) => (m.aktiv ? "aktiv" : "inaktiv") },
      ]}
    />
  );
}

export const modul: ModulDef = {
  id: "stammdaten",
  name: "Stammdaten",
  paket: "basis",
  stand: "in_umsetzung",
  bereiche: [
    { id: "lv", titel: "Leistungsverzeichnisse", Ansicht: Leistungsverzeichnisse, rollen: ["chef", "prokurist", "buero"] },
    { id: "mitarbeiter", titel: "Mitarbeiter & Rollen", Ansicht: Mitarbeiterliste, rollen: ["chef", "prokurist"] },
  ],
};
