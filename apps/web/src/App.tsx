import { useEffect, useMemo, useState } from "react";
import { ROLLEN, type Rolle } from "@kk/core";
import { MeldungenProvider, PAKETE, RolleKontext, useMeldung, type Paket } from "@kk/ui";
import { MODULE } from "./module";
import "./app.css";

const STAND = { geplant: "geplant", in_umsetzung: "in Umsetzung", fertig: "fertig" } as const;

function Einstellungen(p: { aktiv: Set<Paket>; setAktiv: (s: Set<Paket>) => void }) {
  const melde = useMeldung();
  return (
    <div className="kk-karte">
      <h2>Einstellungen · Pakete</h2>
      <p style={{ marginTop: 0, color: "var(--muted)" }}>Das Basispaket ist immer enthalten. Zusatzpakete werden je Firma freigeschaltet.</p>
      {(Object.keys(PAKETE) as Paket[]).map((k) => (
        <label key={k} style={{ display: "block", padding: "4px 0" }}>
          <input
            type="checkbox"
            checked={p.aktiv.has(k)}
            disabled={k === "basis"}
            onChange={(e) => {
              const n = new Set(p.aktiv);
              if (e.target.checked) n.add(k); else n.delete(k);
              p.setAktiv(n);
              melde(`${PAKETE[k]} ${e.target.checked ? "freigeschaltet" : "deaktiviert"}`);
            }}
          />{" "}
          {PAKETE[k]}
        </label>
      ))}
      <h3 style={{ marginTop: 24 }}>Module</h3>
      <table className="kk-tab">
        <thead><tr><th>Modul</th><th>Paket</th><th>Stand</th></tr></thead>
        <tbody>
          {MODULE.map((m) => <tr key={m.id}><td>{m.name}</td><td>{PAKETE[m.paket]}</td><td>{STAND[m.stand]}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

const leseHash = () => location.hash.replace(/^#\/?/, "");

export function App() {
  const [rolle, setRolle] = useState<Rolle>("buero");
  const [aktiv, setAktiv] = useState<Set<Paket>>(new Set(Object.keys(PAKETE) as Paket[]));
  const [seite, setSeite] = useState(leseHash() || "auftraege");
  useEffect(() => {
    const f = () => setSeite(leseHash());
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);

  const navi = useMemo(
    () =>
      MODULE.filter((m) => aktiv.has(m.paket))
        .map((m) => ({ m, bereiche: m.bereiche.filter((b) => !b.rollen || b.rollen.includes(rolle)) }))
        .filter((x) => x.bereiche.length),
    [aktiv, rolle],
  );
  const alle = navi.flatMap((x) => x.bereiche);
  const darfEinstellungen = rolle === "chef" || rolle === "prokurist";
  const bereich = alle.find((b) => b.id === seite);

  return (
    <RolleKontext.Provider value={rolle}>
      <MeldungenProvider>
        <header className="kopf">
          <strong>K&amp;K Betriebsplattform</strong>
          <span className="kk-badge">Grundgerüst · Vorschau</span>
          <label style={{ marginLeft: "auto" }}>
            Rolle{" "}
            <select value={rolle} onChange={(e) => setRolle(e.target.value as Rolle)}>
              {(Object.keys(ROLLEN) as Rolle[]).map((r) => <option key={r} value={r}>{ROLLEN[r]}</option>)}
            </select>
          </label>
        </header>
        <div className="rahmen">
          <nav className="navi">
            {navi.map(({ m, bereiche }) => (
              <div key={m.id}>
                <div className="navi-gruppe">{m.name}</div>
                {bereiche.map((b) => <a key={b.id} href={`#${b.id}`} className={b.id === seite ? "aktiv" : ""}>{b.titel}</a>)}
              </div>
            ))}
            {darfEinstellungen && (
              <div>
                <div className="navi-gruppe">System</div>
                <a href="#einstellungen" className={seite === "einstellungen" ? "aktiv" : ""}>Einstellungen</a>
              </div>
            )}
          </nav>
          <main className="inhalt">
            {seite === "einstellungen" && darfEinstellungen ? (
              <Einstellungen aktiv={aktiv} setAktiv={setAktiv} />
            ) : bereich ? (
              <bereich.Ansicht />
            ) : (
              <div className="kk-leer">
                {rolle === "monteur" || rolle === "tiefbauer"
                  ? "Monteure und Tiefbauer arbeiten in der Monteur-App (Android und iPhone)."
                  : "Bitte links einen Bereich wählen."}
              </div>
            )}
          </main>
        </div>
      </MeldungenProvider>
    </RolleKontext.Provider>
  );
}
