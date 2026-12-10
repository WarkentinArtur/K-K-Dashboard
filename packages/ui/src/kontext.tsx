import { createContext, useContext } from "react";
import type { Rolle } from "@kk/core";

/** Aktuell angemeldete Rolle. In der Vorschau umschaltbar, später aus der Anmeldung. */
export const RolleKontext = createContext<Rolle>("buero");
export const useRolle = () => useContext(RolleKontext);

export function Platzhalter({ titel, punkte }: { titel: string; punkte: string[] }) {
  return (
    <div className="kk-karte">
      <h2>{titel}</h2>
      <p style={{ color: "var(--muted)", marginTop: 0 }}>Status: in Vorbereitung. Funktionsumfang laut Vorschau v30:</p>
      <ul>{punkte.map((p) => <li key={p}>{p}</li>)}</ul>
    </div>
  );
}
