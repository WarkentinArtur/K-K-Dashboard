import { Platzhalter, type ModulDef } from "@kk/ui";

/** Die Verkehrszeichenplanung liegt als eigenständiges Werkzeug unter /verkehrszeichenplanung und wird später hier eingebunden. */
export const modul: ModulDef = {
  id: "vzp",
  name: "Verkehrszeichenplanung",
  paket: "vzp",
  stand: "geplant",
  bereiche: [
    { id: "vzp", titel: "Verkehrszeichenplanung", rollen: ["chef", "prokurist", "buero"], Ansicht: () => <Platzhalter titel="Verkehrszeichenplanung" punkte={["NRW, RSA 21", "Karte mit Luftbild, ALKIS, NWSIB", "Baufeld zeichnen, automatischer Vorschlag", "Schilder per Drag & Drop aus dem VZ-Katalog"]} /> },
  ],
};
