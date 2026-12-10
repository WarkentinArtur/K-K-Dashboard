import { Platzhalter, type ModulDef } from "@kk/ui";

export const modul: ModulDef = {
  id: "pruefung",
  name: "Prüfung & Abrechnung",
  paket: "basis",
  stand: "geplant",
  bereiche: [
    { id: "pruefung", titel: "Prüfung & Abrechnung", rollen: ["chef", "prokurist", "buero"], Ansicht: () => <Platzhalter titel="Prüfung & Abrechnung" punkte={["LV-Vorschläge aus Stichpunkten und Maßen, lokal ohne Online-KI", "Langtext je Position aufklappbar", "Rückfrage an den Monteur mit Verlauf", "Freigabe an den Chef mit Benachrichtigung", "Auftragsdokument als PDF und Excel mit allen Nachweisen"]} /> },
  ],
};
