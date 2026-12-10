# Architektur

## Ziel

Die Software wird an K&K und später an weitere Firmen verkauft. Deshalb ist nichts firmenspezifisch fest eingebaut: Nummernschema, Grenzwerte, Pakete, Farben und Stammdaten kommen aus den Einstellungen. Jede Firma erhält eine eigene Datenbank.

## Pakete und Module

| Paket | Module |
|---|---|
| Basispaket (immer enthalten) | Aufträge, Disposition, Monteur-App, Prüfung & Abrechnung, Personal (Zeit und Urlaub), Stammdaten & Rollen |
| Zusatzpakete | Lager & Material, Fuhrpark, Controlling, Arbeitsschutz, Verkehrszeichenplanung (auch einzeln) |
| Schnittstellen | je Kunde (Telekom, Westnetz, DATEV, Etikettendrucker, Telematik) |

Technisch ist jedes Modul ein eigener Ordner unter `modules/`. Ein Modul beschreibt sich selbst (`ModulDef` in `packages/ui/src/modul.ts`): Name, Paket, Stand und seine Bereiche mit den Rollen, die sie sehen. Die Web-Oberfläche baut daraus die Navigation. Ist ein Paket nicht freigeschaltet, verschwinden seine Module.

## Schichten

```
apps/web, apps/mobile      Oberflächen (Browser für Chef/Büro, App für Monteure)
        │
modules/*                  Fachmodule, je eines pro Ordner
        │
packages/ui                gemeinsame Bausteine und Gestaltung
packages/core              Fachlogik ohne Oberfläche, gilt auch für Server und App
packages/demo-data         Beispieldaten für Vorschau und Tests
```

Regeln, die überall gelten müssen (z. B. Mindestbesetzung Einblasen, Monteure sehen keine Preise), liegen in `packages/core` und sind mit Tests abgesichert. Oberflächen rufen sie nur auf.

## Nächste Ausbaustufen

1. Server mit PostgreSQL und PostGIS, Anmeldung und Berechtigungen je Rolle, Mandantentrennung.
2. Module einzeln aus der Vorschau v30 übernehmen, je Modul ein eigener Arbeitsstrang (Branch).
3. Monteur-App als React-Native-App (Android und iPhone), offlinefähig, Abgleich per VPN.

## Arbeitsweise

- Jedes Modul arbeitet nur in seinem Ordner. Änderungen an `packages/core` oder `packages/ui` betreffen alle Module und werden abgestimmt.
- Neue Fachregeln bekommen einen Test in `packages/core`.
- Jeder Import funktioniert am PC auch per Drag & Drop.
- Oberflächentexte sind sachlich und knapp. Bestätigungen verschwinden nach 5 Sekunden, Fehlermeldungen bleiben bis zum Schließen.
