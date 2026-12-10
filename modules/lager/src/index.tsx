import { Platzhalter, type ModulDef } from "@kk/ui";

export const modul: ModulDef = {
  id: "lager",
  name: "Lager & Material",
  paket: "lager",
  stand: "geplant",
  bereiche: [
    { id: "lager", titel: "Lager & Material", rollen: ["chef", "prokurist", "buero", "lager"], Ansicht: () => <Platzhalter titel="Lager & Material" punkte={["Wareneingang mit Lieferschein-Auslesung", "Trommeln mit QR-Etikett und Etikettendruck", "Entnahme und Rückgabe mit Metrierung", "Verschnitt-Abgleich und Materialkatalog je Auftraggeber"]} /> },
  ],
};
