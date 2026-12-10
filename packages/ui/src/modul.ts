import type { ComponentType } from "react";
import type { Rolle } from "@kk/core";

/** Verkaufspakete. Das Basispaket ist immer enthalten. */
export type Paket = "basis" | "lager" | "fuhrpark" | "controlling" | "arbeitsschutz" | "vzp";
export const PAKETE: Record<Paket, string> = {
  basis: "Basispaket",
  lager: "Lager & Material",
  fuhrpark: "Fuhrpark",
  controlling: "Controlling",
  arbeitsschutz: "Arbeitsschutz",
  vzp: "Verkehrszeichenplanung",
};

export interface Bereich {
  id: string;
  titel: string;
  Ansicht: ComponentType;
  /** Rollen, die den Bereich sehen. Leer = alle Büro-Rollen */
  rollen?: Rolle[];
}

/** Jedes Modul beschreibt sich selbst. Die Oberfläche baut daraus Navigation und Seiten. */
export interface ModulDef {
  id: string;
  name: string;
  paket: Paket;
  /** Stand der Übernahme aus der Vorschau v30 */
  stand: "geplant" | "in_umsetzung" | "fertig";
  bereiche: Bereich[];
}
