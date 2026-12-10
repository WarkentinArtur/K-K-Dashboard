# K&K Betriebsplattform

Modulare Software für Tiefbau, Kupfer- und Glasfasermontage. Das Repository enthält zwei Teile:

1. **Grundgerüst der echten Software** (`packages/`, `modules/`, `apps/`): sauber getrennte Module in TypeScript und React. Daraus wird eine eigene Vorschau gebaut. Aufbau siehe [docs/ARCHITEKTUR.md](docs/ARCHITEKTUR.md).
2. **Klickbare Vorschau v31** (`vorschau/`): der bisherige Entwurf als einzelne HTML-Datei. Sie bleibt die Vorlage für Details, bis die Module übernommen sind.

Alle Daten sind Beispieldaten und werden nicht gespeichert.

## Inhalt

| Ordner | Inhalt |
|---|---|
| `packages/core` | Fachlogik ohne Oberfläche: Typen, Kalender, Nummernschema, Regeln (Konfliktprüfung), LV-Hilfen |
| `packages/ui` | Gemeinsame Oberflächen-Bausteine und Gestaltung (Farben, Tabellen, Reiter, Meldungen) |
| `packages/demo-data` | Beispieldaten aus der Vorschau v30 |
| `modules/*` | Je Modul ein Ordner (Aufträge, Disposition, Prüfung & Abrechnung, Personal, Stammdaten, Lager, Fuhrpark, Controlling, Arbeitsschutz, Verkehrszeichenplanung) |
| `apps/web` | Web-Oberfläche für Chef und Büro; Navigation nach freigeschalteten Paketen und Rolle |
| `apps/mobile` | Monteur-App (React Native, in Vorbereitung) |
| `vorschau/kk-betriebsplattform.html` | Aktueller Stand der Vorschau (v31): Chef, Büro (Prüfung & Freigabe, Plantafel, Aufträge, Auftrag anlegen, Lager), Personal, Stammdaten, Monteur-App |
| `vorschau/versionen/` | Frühere Stände v15 bis v31 |
| `verkehrszeichenplanung/` | Modul Verkehrszeichenplanung (NRW, RSA 21): Demo (`vzp-demo-v5.html`, Quelle `src.html`), Live-Karte (`KK-Verkehrszeichenplanung-Live.html`, Quelle `live-src.html`), Verkehrszeichenliste, Beispielplan |
| `tests/` | Automatische Oberflächentests (Playwright) für die Vorschau |

## Grundgerüst starten

Benötigt Node.js 20 oder neuer.

```
npm install
npm test          # Tests der Fachlogik und Beispieldaten
npm run typecheck # Typprüfung
npm run dev       # Web-Oberfläche lokal starten
npm run build     # Vorschau als einzelne Datei: apps/web/dist/index.html
```

## Vorschau v30 öffnen

`vorschau/kk-betriebsplattform.html` im Browser öffnen. Einstieg über die Reiter oben (Chef, Büro, Monteur-App, Personal, Stammdaten).

## Stand v29 (08.12.2026)

- Plantafel: Team-Einsätze (beliebig viele Mitarbeiter, ★ Truppführer), Zuweisen-Fenster als Plantafel mit Wochennavigation, Wochenplan nach Mitarbeitern oder nach Aufträgen, Konfliktliste mit „Lösen“ (Mindestbesetzung Einblasen, fehlender Truppführer)
- Meldungen: Bestätigungen schließbar und nach 5 Sekunden ausgeblendet, Fehler bleiben bis zum Schließen
- Aufträge: anlegen (Import per Drag & Drop), Leistungen ergänzen, nicht baubar / Kabelstopp mit gekoppeltem Termin Tiefbau + GF, Archiv mit Abschluss-PDF, Freigabe zur Abrechnung mit Export PDF/Excel
- Monteur-App: In Arbeit / Für dich disponiert, Zeiterfassung auf Auftrag, Truppführer stempelt für den Trupp, Material entnehmen und zurückbuchen

## Tests

Benötigen Node.js und Playwright. Für die Export-Tests (t20, t20b) die Bibliotheken jsPDF, jspdf-autotable und SheetJS unter `tests/libs/` ablegen.

```
node tests/t29.js
```
