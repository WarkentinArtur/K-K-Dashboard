import { Platzhalter, type ModulDef } from "@kk/ui";

export const modul: ModulDef = {
  id: "fuhrpark",
  name: "Fuhrpark",
  paket: "fuhrpark",
  stand: "geplant",
  bereiche: [
    { id: "fuhrpark", titel: "Fuhrpark", rollen: ["chef", "prokurist", "buero"], Ansicht: () => <Platzhalter titel="Fuhrpark" punkte={["Dienstwagen, Sprinter, Baumaschinen", "Prüftermine HU, Wartung, UVV mit Erinnerung", "Führerscheinkontrolle"]} /> },
  ],
};
