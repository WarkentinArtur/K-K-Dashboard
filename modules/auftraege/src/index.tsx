import { useState } from "react";
import { SPARTEN, auftragsSumme, darfPreiseSehen, epAus, lvPosition, type Auftrag, type Sparte } from "@kk/core";
import { AUFTRAEGE, KUNDEN, LVS } from "@kk/demo-data";
import { Reiter, SparteBadge, Tabelle, euro, useRolle, Platzhalter, type ModulDef } from "@kk/ui";

const STATUS: Record<Auftrag["status"], string> = { neu: "Neu", geplant: "Geplant", in_arbeit: "In Arbeit", fertig: "Fertig", archiviert: "Archiviert" };
const kundeName = (id: string) => KUNDEN.find((k) => k.id === id)?.name ?? id;
const datum = (d?: string) => (d ? d.split("-").reverse().join(".") : "–");

function AuftragDetail({ a }: { a: Auftrag }) {
  const preise = darfPreiseSehen(useRolle());
  const [offen, setOffen] = useState<string | null>(null);
  return (
    <div className="kk-karte" style={{ marginTop: 16 }}>
      <h3>{a.nr} · {a.art}</h3>
      <p style={{ marginTop: 0, color: "var(--muted)" }}>
        {kundeName(a.kundeId)} · Kunden-Auftragsnr. {a.kundenAuftragsNr ?? "–"} · {a.ort} · Frist {datum(a.frist)} · Disposition {a.zustaendig ?? "–"}
      </p>
      <Tabelle
        zeilen={a.leistungen}
        schluessel={(l) => l.lvId + l.positionNr}
        spalten={[
          { titel: "Pos.", wert: (l) => l.positionNr },
          {
            titel: "Leistung",
            wert: (l) => {
              const p = lvPosition(LVS, l.lvId, l.positionNr);
              const k = l.lvId + l.positionNr;
              return (
                <div>
                  {p?.kurztext ?? "Unbekannte Position"}
                  {p?.langtext && (
                    <button className="kk-btn" style={{ marginLeft: 8, padding: "0 6px", fontSize: 12 }} onClick={() => setOffen(offen === k ? null : k)}>
                      {offen === k ? "▾" : "▸"} Langtext
                    </button>
                  )}
                  {offen === k && <div style={{ color: "var(--muted)", marginTop: 4 }}>{p?.langtext}</div>}
                </div>
              );
            },
          },
          { titel: "Menge", zahl: true, wert: (l) => `${l.menge.toLocaleString("de-DE")} ${lvPosition(LVS, l.lvId, l.positionNr)?.einheit ?? ""}` },
          ...(preise ? [{ titel: "Betrag", zahl: true, wert: (l: Auftrag["leistungen"][number]) => euro(l.menge * (lvPosition(LVS, l.lvId, l.positionNr)?.ep ?? 0)) }] : []),
        ]}
      />
    </div>
  );
}

function Auftragsliste() {
  const preise = darfPreiseSehen(useRolle());
  const [sparte, setSparte] = useState<Sparte | "alle">("alle");
  const [gewaehlt, setGewaehlt] = useState<string | null>(null);
  const zeilen = AUFTRAEGE.filter((a) => sparte === "alle" || a.sparten.includes(sparte));
  const a = AUFTRAEGE.find((x) => x.nr === gewaehlt);
  return (
    <div>
      <Reiter
        aktiv={sparte}
        onWechsel={setSparte}
        reiter={[{ id: "alle" as const, titel: "Alle" }, ...(Object.keys(SPARTEN) as Sparte[]).map((s) => ({ id: s, titel: SPARTEN[s] }))]}
      />
      <Tabelle
        zeilen={zeilen}
        schluessel={(z) => z.nr}
        spalten={[
          { titel: "K&K-Nr.", wert: (z) => <a href="#" onClick={(e) => { e.preventDefault(); setGewaehlt(z.nr); }}>{z.nr}</a> },
          { titel: "Kunde", wert: (z) => kundeName(z.kundeId) },
          { titel: "Art", wert: (z) => z.art },
          { titel: "Sparte", wert: (z) => z.sparten.map((s) => <SparteBadge key={s} s={s} />) },
          { titel: "Ort", wert: (z) => z.ort },
          { titel: "Frist", wert: (z) => datum(z.frist) },
          { titel: "Status", wert: (z) => <span className="kk-badge">{STATUS[z.status]}</span> },
          ...(preise ? [{ titel: "Auftragswert", zahl: true, wert: (z: Auftrag) => euro(auftragsSumme(z, epAus(LVS))) }] : []),
        ]}
      />
      {a && <AuftragDetail a={a} />}
    </div>
  );
}

export const modul: ModulDef = {
  id: "auftraege",
  name: "Aufträge",
  paket: "basis",
  stand: "in_umsetzung",
  bereiche: [
    { id: "auftraege", titel: "Aufträge", Ansicht: Auftragsliste, rollen: ["chef", "prokurist", "buero"] },
    {
      id: "auftrag-anlegen", titel: "Auftrag anlegen", rollen: ["prokurist", "buero"],
      Ansicht: () => <Platzhalter titel="Auftrag anlegen" punkte={["Kunde und LV wählen", "Unterlagen per Drag & Drop auslesen (Excel, CSV, GBGS, PDF)", "K&K-Nr. automatisch nach Nummernschema", "Zuständig für Disposition"]} />,
    },
  ],
};
