# K&K Betriebsplattform

Arbeitsstand der klickbaren Vorschau und der Zusatzmodule. Die Vorschau ist eine einzelne HTML-Datei ohne Server; alle Daten sind Beispieldaten und werden nicht gespeichert.

## Inhalt

| Ordner | Inhalt |
|---|---|
| `vorschau/kk-betriebsplattform.html` | Aktueller Stand der Vorschau (v29): Chef, Büro (Prüfung & Freigabe, Plantafel, Aufträge, Auftrag anlegen, Lager), Personal, Stammdaten, Monteur-App |
| `vorschau/versionen/` | Frühere Stände v15 bis v29 |
| `verkehrszeichenplanung/` | Modul Verkehrszeichenplanung (NRW, RSA 21): Demo (`vzp-demo-v5.html`, Quelle `src.html`), Live-Karte (`KK-Verkehrszeichenplanung-Live.html`, Quelle `live-src.html`), Verkehrszeichenliste, Beispielplan |
| `tests/` | Automatische Oberflächentests (Playwright) für die Vorschau |

## Vorschau öffnen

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
