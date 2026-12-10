import { Platzhalter, type ModulDef } from "@kk/ui";

export const modul: ModulDef = {
  id: "personal",
  name: "Personal",
  paket: "basis",
  stand: "geplant",
  bereiche: [
    { id: "personal", titel: "Zeiten & Urlaub", rollen: ["chef", "prokurist", "buero"], Ansicht: () => <Platzhalter titel="Zeiten & Urlaub" punkte={["Zeiterfassung mit Zuschlägen, Auslöse, Schlechtwetter", "Truppführer stempelt für den Trupp", "Urlaubsplanung Monat, Quartal, Jahr mit Export Excel und PDF", "Änderungsprotokoll, DATEV-Export"]} /> },
  ],
};
