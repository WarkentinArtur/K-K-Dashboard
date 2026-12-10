import { Platzhalter, type ModulDef } from "@kk/ui";

export const modul: ModulDef = {
  id: "arbeitsschutz",
  name: "Arbeitsschutz",
  paket: "arbeitsschutz",
  stand: "geplant",
  bereiche: [
    { id: "arbeitsschutz", titel: "Unterweisungen", rollen: ["chef", "prokurist", "buero"], Ansicht: () => <Platzhalter titel="Unterweisungen" punkte={["Unterweisungen je Mitarbeiter zuweisen", "Lesen und Unterschreiben in der App", "Archiv und BG-Export"]} /> },
  ],
};
