import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { SPARTEN, type Sparte } from "@kk/core";

export function Button(p: { children: ReactNode; onClick?: () => void; primaer?: boolean; disabled?: boolean; title?: string }) {
  return (
    <button className={"kk-btn" + (p.primaer ? " primaer" : "")} onClick={p.onClick} disabled={p.disabled} title={p.title}>
      {p.children}
    </button>
  );
}

export function SparteBadge({ s }: { s: Sparte }) {
  return <span className={`kk-badge ${s}`}>{SPARTEN[s]}</span>;
}

export function Reiter<T extends string>(p: { reiter: { id: T; titel: string }[]; aktiv: T; onWechsel: (id: T) => void }) {
  return (
    <div className="kk-reiter" role="tablist">
      {p.reiter.map((r) => (
        <button key={r.id} role="tab" aria-selected={r.id === p.aktiv} onClick={() => p.onWechsel(r.id)}>
          {r.titel}
        </button>
      ))}
    </div>
  );
}

export interface Spalte<Z> {
  titel: string;
  wert: (z: Z) => ReactNode;
  zahl?: boolean;
}
export function Tabelle<Z>(p: { spalten: Spalte<Z>[]; zeilen: Z[]; schluessel: (z: Z) => string; leer?: string }) {
  if (!p.zeilen.length) return <div className="kk-leer">{p.leer ?? "Keine Einträge"}</div>;
  return (
    <table className="kk-tab">
      <thead>
        <tr>{p.spalten.map((s) => <th key={s.titel} className={s.zahl ? "zahl" : undefined}>{s.titel}</th>)}</tr>
      </thead>
      <tbody>
        {p.zeilen.map((z) => (
          <tr key={p.schluessel(z)}>
            {p.spalten.map((s) => <td key={s.titel} className={s.zahl ? "zahl" : undefined}>{s.wert(z)}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------- Meldungen: grün verschwindet nach 5 s (Hover pausiert), rot bleibt bis × ---------- */

export const MELDUNG_DAUER_MS = 5000;
interface Meldung { id: number; text: string; fehler: boolean }
const MeldungKontext = createContext<(text: string, fehler?: boolean) => void>(() => {});
export const useMeldung = () => useContext(MeldungKontext);

function MeldungZeile({ m, weg }: { m: Meldung; weg: () => void }) {
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (m.fehler || hover) return;
    const t = setTimeout(weg, MELDUNG_DAUER_MS);
    return () => clearTimeout(t);
  }, [hover, m.fehler, weg]);
  return (
    <div className={"kk-msg " + (m.fehler ? "fehler" : "ok")} role={m.fehler ? "alert" : "status"}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <span>{m.text}</span>
      <button aria-label="Schließen" onClick={weg}>×</button>
    </div>
  );
}

export function MeldungenProvider({ children }: { children: ReactNode }) {
  const [liste, setListe] = useState<Meldung[]>([]);
  const zaehler = useRef(0);
  const zeige = useCallback((text: string, fehler = false) => {
    zaehler.current += 1;
    const id = zaehler.current;
    setListe((l) => [...l, { id, text, fehler }]);
  }, []);
  return (
    <MeldungKontext.Provider value={zeige}>
      {children}
      <div className="kk-meldungen">
        {liste.map((m) => <MeldungZeile key={m.id} m={m} weg={() => setListe((l) => l.filter((x) => x.id !== m.id))} />)}
      </div>
    </MeldungKontext.Provider>
  );
}

export const euro = (n: number) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
