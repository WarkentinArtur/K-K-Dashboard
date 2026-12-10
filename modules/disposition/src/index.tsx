import { useMemo, useState } from "react";
import { QUALIFIKATIONEN, arbeitstage, isoKW, konflikte, plusTage, tagLabel, wochenbeginn, type Einsatz } from "@kk/core";
import { ABWESENHEITEN, AUFTRAEGE, EINSAETZE, MITARBEITER, START_MONTAG } from "@kk/demo-data";
import { Button, Platzhalter, type ModulDef } from "@kk/ui";

const name = (id?: string) => MITARBEITER.find((m) => m.id === id)?.name ?? id ?? "";

function Konfliktliste({ einsaetze }: { einsaetze: Einsatz[] }) {
  const liste = useMemo(() => konflikte(einsaetze, MITARBEITER, ABWESENHEITEN, undefined, AUFTRAEGE), [einsaetze]);
  if (!liste.length) return null;
  return (
    <div className="kk-karte" style={{ marginBottom: 16, borderColor: "var(--warn)" }}>
      <strong>Konflikte ({liste.length})</strong>
      <ul style={{ margin: "8px 0 0", paddingLeft: 18 }}>
        {liste.map((k, i) => (
          <li key={i}>{tagLabel(k.tag)} · {k.auftragNr}{k.mitarbeiterId ? ` · ${name(k.mitarbeiterId)}` : ""}: {k.text}</li>
        ))}
      </ul>
    </div>
  );
}

function Wochenplan() {
  const [montag, setMontag] = useState(START_MONTAG);
  const tage = arbeitstage(montag);
  return (
    <div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 16 }}>
        <Button onClick={() => setMontag(plusTage(montag, -7))}>◀</Button>
        <strong style={{ minWidth: 190, textAlign: "center" }}>KW {isoKW(montag)} · {tagLabel(tage[0]!)} – {tagLabel(tage[4]!)}</strong>
        <Button onClick={() => setMontag(plusTage(montag, 7))}>▶</Button>
        <Button onClick={() => setMontag(START_MONTAG)}>Heute</Button>
        <input type="date" value={montag} onChange={(e) => e.target.value && setMontag(wochenbeginn(e.target.value))} />
      </div>
      <Konfliktliste einsaetze={EINSAETZE} />
      <table className="kk-tab">
        <thead>
          <tr><th>Mitarbeiter</th>{tage.map((t) => <th key={t}>{tagLabel(t)}</th>)}</tr>
        </thead>
        <tbody>
          {MITARBEITER.map((m) => (
            <tr key={m.id}>
              <td>{m.name} <span className="kk-badge">{m.qualifikationen.map((q) => QUALIFIKATIONEN[q]).join(" + ")}</span></td>
              {tage.map((t) => {
                const ab = ABWESENHEITEN.find((a) => a.mitarbeiterId === m.id && a.tag === t);
                const e = EINSAETZE.filter((x) => x.mitarbeiterId === m.id && x.tag === t);
                return (
                  <td key={t} style={ab ? { background: "var(--surface-2)", color: "var(--muted)" } : undefined}>
                    {ab ? ab.grund : e.map((x) => <div key={x.auftragNr}>{x.truppfuehrer ? "★ " : ""}{x.auftragNr}</div>)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const modul: ModulDef = {
  id: "disposition",
  name: "Disposition",
  paket: "basis",
  stand: "in_umsetzung",
  bereiche: [
    { id: "plantafel", titel: "Plantafel", Ansicht: Wochenplan, rollen: ["chef", "prokurist", "buero"] },
    {
      id: "neu-zur-dispo", titel: "Neu zur Disposition", rollen: ["prokurist", "buero"],
      Ansicht: () => <Platzhalter titel="Neu zur Disposition" punkte={["Liste je zuständiger Person mit Zähler", "Zuweisen-Dialog als Plantafel mit Wochennavigation", "Teams beliebiger Größe, Truppführer ★", "Gekoppelte Termine Tiefbau + GF"]} />,
    },
  ],
};
