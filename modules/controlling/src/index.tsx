import { Platzhalter, type ModulDef } from "@kk/ui";

export const modul: ModulDef = {
  id: "controlling",
  name: "Controlling",
  paket: "controlling",
  stand: "geplant",
  bereiche: [
    { id: "controlling", titel: "Controlling", rollen: ["chef", "prokurist"], Ansicht: () => <Platzhalter titel="Controlling" punkte={["Kennzahlen-Übersicht", "Leistung je Mitarbeiter", "Nachkalkulation und Marge je Auftrag"]} /> },
  ],
};
