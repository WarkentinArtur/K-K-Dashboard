/* Beispieldaten, abgeleitet aus der Vorschau v30. Automatisch erzeugt, nur für Vorschau und Tests. */
import type { Abwesenheit, Auftrag, Einsatz, Kunde, Leistungsverzeichnis, Mitarbeiter } from "@kk/core";

export const KUNDEN: (Kunde & { lvId: string })[] = [
 {
  "id": "telekom",
  "name": "Telekom",
  "kuerzel": "T",
  "lvId": "telekom",
  "referenzName": "Kunden-Auftragsnr."
 },
 {
  "id": "telekom-störung",
  "name": "Telekom Störung",
  "kuerzel": "T",
  "lvId": "telekom-störung",
  "referenzName": "Kunden-Auftragsnr."
 },
 {
  "id": "westnetz",
  "name": "Westnetz",
  "kuerzel": "W",
  "lvId": "westnetz",
  "referenzName": "Kunden-Auftragsnr."
 },
 {
  "id": "greenfiber",
  "name": "Greenfiber",
  "kuerzel": "G",
  "lvId": "greenfiber",
  "referenzName": "Kunden-Auftragsnr."
 },
 {
  "id": "k-k-eigenausbau",
  "name": "K&K Eigenausbau",
  "kuerzel": "E",
  "lvId": "eigenausbau",
  "referenzName": "Interne Projektnr."
 }
];

export const LVS: Leistungsverzeichnis[] = [
 {
  "id": "telekom",
  "kundeId": "telekom",
  "name": "LV Telekom FTTH 2026 (Beispiel)",
  "version": "Version 3 · gültig ab 01.01.2026",
  "positionen": [
   {
    "nr": "4.1.10",
    "kurztext": "Mikrokabel einblasen",
    "einheit": "m",
    "ep": 2.4,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "Metrierung Anfang/Ende",
     "Foto",
     "Trommel-Scan"
    ],
    "langtext": "Einblasen von Mikrokabel in vorhandenes Mikrorohr mittels Einblasgerät, einschließlich Vorhalten von Gerät und Kompressor, Prüfen des Rohrs auf Durchgängigkeit und Dichtheit, Dokumentation der Anfangs- und Endmetrierung. Abrechnung nach eingeblasener Länge."
   },
   {
    "nr": "4.2.15",
    "kurztext": "HA gespleißt inkl. Messung",
    "einheit": "Stk",
    "ep": 185,
    "pauschaleInklKleinmaterial": true,
    "pflichtangaben": [
     "Spleiße",
     "WE",
     "OTDR-Haken"
    ],
    "langtext": "Herstellen eines Hausanschlusses: Spleißen der Fasern im HÜP einschließlich Spleißschutz und Ablage, OTDR-Messung je Faser und Übergabe des Messprotokolls. Einschließlich Kleinmaterial."
   },
   {
    "nr": "2.3.01",
    "kurztext": "Grube unbefestigt",
    "einheit": "m³",
    "ep": 118,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "L × B × T",
     "Foto",
     "Zollstock-Foto"
    ],
    "langtext": "Herstellen einer Baugrube in unbefestigter Oberfläche, Bodenklasse 3–5, einschließlich Aushub, seitlicher Lagerung, Wiederverfüllen und Verdichten. Abrechnung nach Aufmaß L × B × T."
   },
   {
    "nr": "2.3.05",
    "kurztext": "Oberfläche Pflaster wiederherstellen",
    "einheit": "m²",
    "ep": 64,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "Fläche",
     "Foto vorher/nachher"
    ],
    "langtext": "Wiederherstellen von Pflasterflächen im ursprünglichen Verband, einschließlich Bettung, Verfugen und Abrütteln. Abrechnung nach Fläche."
   },
   {
    "nr": "1.1.20",
    "kurztext": "Graben Gehweg inkl. Verfüllung",
    "einheit": "m",
    "ep": 42.5,
    "pauschaleInklKleinmaterial": true,
    "pflichtangaben": [
     "Länge",
     "Foto"
    ],
    "langtext": "Herstellen eines Leitungsgrabens im Gehweg, Grabentiefe bis 0,60 m, einschließlich Aushub, Verfüllen und Verdichten in Lagen sowie Abtransport überschüssigen Bodens."
   }
  ]
 },
 {
  "id": "westnetz",
  "kundeId": "westnetz",
  "name": "LV Westnetz Glasfaser (Beispiel)",
  "version": "Version 2 · gültig ab 01.04.2026",
  "positionen": [
   {
    "nr": "02.03.110",
    "kurztext": "Kopfloch/Grube in Asphalt",
    "einheit": "m³",
    "ep": 142,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "L × B × T",
     "Foto",
     "Zollstock-Foto",
     "Adresse"
    ],
    "langtext": "Herstellen eines Kopflochs bzw. einer Baugrube in Asphaltoberfläche, einschließlich Schneiden der Asphaltdecke, Aushub, Verfüllen und Verdichten. Abrechnung nach Aufmaß."
   },
   {
    "nr": "02.05.010",
    "kurztext": "Oberfläche Asphalt wiederherstellen",
    "einheit": "m²",
    "ep": 96,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "Fläche",
     "Foto"
    ],
    "langtext": "Wiederherstellen der Asphaltoberfläche in vorhandener Schichtstärke, einschließlich Anspritzen und Fugenverguss. Abrechnung nach Fläche."
   },
   {
    "nr": "01.02.020",
    "kurztext": "Graben Gehweg",
    "einheit": "m",
    "ep": 38.5,
    "pauschaleInklKleinmaterial": true,
    "pflichtangaben": [
     "Länge",
     "Foto"
    ],
    "langtext": "Herstellen eines Leitungsgrabens im Gehweg nach Vorgabe Westnetz, einschließlich Aushub, Sandbettung, Verfüllen und Verdichten."
   },
   {
    "nr": "03.01.005",
    "kurztext": "Mikrorohrverband 8x7 einlegen",
    "einheit": "m",
    "ep": 4.2,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "Länge",
     "Trommel-Scan"
    ],
    "langtext": "Einlegen eines Mikrorohrverbands 8x7 in den vorbereiteten Graben, einschließlich Abschluss der Rohrenden und Dokumentation der Trommelnummer."
   }
  ]
 },
 {
  "id": "greenfiber",
  "kundeId": "greenfiber",
  "name": "LV Greenfiber (Beispiel)",
  "version": "Version 1 · gültig ab 01.06.2026",
  "positionen": [
   {
    "nr": "GF-10",
    "kurztext": "Hausanschluss komplett",
    "einheit": "Stk",
    "ep": 410,
    "pauschaleInklKleinmaterial": true,
    "pflichtangaben": [
     "Fotos HÜP",
     "Spleiße",
     "WE"
    ],
    "langtext": "Kompletter Hausanschluss: Montage HÜP, Einführung, Spleißen aller Fasern, Messung und Dokumentation je Wohneinheit."
   },
   {
    "nr": "GF-20",
    "kurztext": "Einblasen Mikrokabel",
    "einheit": "m",
    "ep": 2.1,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "Metrierung",
     "Trommel-Scan"
    ],
    "langtext": "Einblasen von Mikrokabel in vorhandenes Mikrorohr einschließlich Gerätevorhaltung. Abrechnung nach eingeblasener Länge."
   }
  ]
 },
 {
  "id": "eigenausbau",
  "kundeId": "k-k-eigenausbau",
  "name": "K&K Eigenausbau · interne Leistungen (Beispiel)",
  "version": "intern · für die Nachkalkulation",
  "positionen": [
   {
    "nr": "E-1.01",
    "kurztext": "Graben Gehweg inkl. Verfüllung",
    "einheit": "m",
    "ep": 36,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "Länge",
     "Foto"
    ],
    "langtext": "Interne Leistung für die Nachkalkulation: Graben im Gehweg einschließlich Verfüllung."
   },
   {
    "nr": "E-1.05",
    "kurztext": "Grube unbefestigt",
    "einheit": "m³",
    "ep": 95,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "L × B × T",
     "Foto"
    ],
    "langtext": "Interne Leistung für die Nachkalkulation: Grube in unbefestigter Oberfläche."
   },
   {
    "nr": "E-2.01",
    "kurztext": "Mikrorohrverband verlegen",
    "einheit": "m",
    "ep": 3.1,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "Länge",
     "Trommel-Scan"
    ],
    "langtext": "Interne Leistung für die Nachkalkulation: Verlegen eines Mikrorohrverbands."
   },
   {
    "nr": "E-3.01",
    "kurztext": "Hausanschluss GF komplett",
    "einheit": "Stk",
    "ep": 320,
    "pauschaleInklKleinmaterial": true,
    "pflichtangaben": [
     "HÜP",
     "Spleiße",
     "WE"
    ],
    "langtext": "Interne Leistung für die Nachkalkulation: Hausanschluss GF komplett."
   }
  ]
 },
 {
  "id": "telekom-störung",
  "kundeId": "telekom-störung",
  "name": "LV Telekom Störungsdienst Kupfer (Beispiel)",
  "version": "Version 5 · gültig ab 01.01.2026",
  "positionen": [
   {
    "nr": "ST 1.01",
    "kurztext": "Fehlereingrenzung / Messung je Einsatz",
    "einheit": "psch",
    "ep": 95,
    "pauschaleInklKleinmaterial": true,
    "pflichtangaben": [
     "Messart",
     "Ergebnis",
     "Foto Messgerät"
    ],
    "langtext": "Eingrenzen des Fehlers mit geeignetem Messverfahren je Einsatz, einschließlich Anfahrt und Dokumentation des Messergebnisses mit Foto des Messgeräts."
   },
   {
    "nr": "ST 2.10",
    "kurztext": "Baugrube bis 1,5 m³",
    "einheit": "psch",
    "ep": 310,
    "pauschaleInklKleinmaterial": true,
    "pflichtangaben": [
     "L × B × T",
     "Foto",
     "Zollstock-Foto",
     "Oberfläche"
    ],
    "langtext": "Herstellen einer Baugrube bis 1,5 m³ zur Fehlerbeseitigung, einschließlich Aushub, Wiederverfüllen, Verdichten und vorläufiger Oberflächenherstellung. Pauschal je Grube."
   },
   {
    "nr": "ST 2.11",
    "kurztext": "Mehrvolumen je m³",
    "einheit": "m³",
    "ep": 128,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "L × B × T",
     "Foto"
    ],
    "langtext": "Mehrvolumen über 1,5 m³ je Baugrube. Abrechnung nach Aufmaß je angefangenem m³."
   },
   {
    "nr": "ST 3.20",
    "kurztext": "Kabelstrecke auswechseln",
    "einheit": "m",
    "ep": 18.5,
    "pauschaleInklKleinmaterial": false,
    "pflichtangaben": [
     "Länge",
     "Kabeltyp",
     "Foto"
    ],
    "langtext": "Auswechseln einer schadhaften Kabelstrecke, einschließlich Einziehen des neuen Kabels und Rückbau des Altkabels. Abrechnung nach Länge."
   },
   {
    "nr": "ST 3.40",
    "kurztext": "Verbindungsmuffe montieren",
    "einheit": "psch",
    "ep": 240,
    "pauschaleInklKleinmaterial": true,
    "pflichtangaben": [
     "Muffentyp",
     "DA",
     "Foto vorher/nachher"
    ],
    "langtext": "Montage einer Verbindungsmuffe einschließlich Spleißen bzw. Verbinden aller Adern, Prüfung und Dokumentation (Muffentyp, Doppeladern, Fotos vorher/nachher)."
   }
  ]
 }
];

export const MITARBEITER: Mitarbeiter[] = [
 {
  "id": "dariusz-k",
  "name": "Dariusz K.",
  "sparte": "tb",
  "qualifikationen": [
   "tb"
  ],
  "rollen": [
   "tiefbauer"
  ],
  "aktiv": true
 },
 {
  "id": "sven-m",
  "name": "Sven M.",
  "sparte": "tb",
  "qualifikationen": [
   "tb"
  ],
  "rollen": [
   "tiefbauer"
  ],
  "aktiv": true
 },
 {
  "id": "emre-y",
  "name": "Emre Y.",
  "sparte": "tb",
  "qualifikationen": [
   "tb"
  ],
  "rollen": [
   "tiefbauer"
  ],
  "aktiv": true
 },
 {
  "id": "tobias-w",
  "name": "Tobias W.",
  "sparte": "tb",
  "qualifikationen": [
   "tb"
  ],
  "rollen": [
   "tiefbauer"
  ],
  "aktiv": true
 },
 {
  "id": "hakan-s",
  "name": "Hakan S. (Aushilfe)",
  "sparte": "tb",
  "qualifikationen": [
   "tb"
  ],
  "rollen": [
   "tiefbauer"
  ],
  "aktiv": true
 },
 {
  "id": "nadine-b",
  "name": "Nadine B.",
  "sparte": "gf",
  "qualifikationen": [
   "gf"
  ],
  "rollen": [
   "monteur_gf"
  ],
  "aktiv": true
 },
 {
  "id": "lukas-f",
  "name": "Lukas F.",
  "sparte": "gf",
  "qualifikationen": [
   "gf"
  ],
  "rollen": [
   "monteur_gf"
  ],
  "aktiv": true
 },
 {
  "id": "andrej-p",
  "name": "Andrej P.",
  "sparte": "cu",
  "qualifikationen": [
   "mt"
  ],
  "rollen": [
   "messtechniker_cu"
  ],
  "aktiv": true
 },
 {
  "id": "marco-h",
  "name": "Marco H.",
  "sparte": "cu",
  "qualifikationen": [
   "cu",
   "gf"
  ],
  "rollen": [
   "monteur_cu",
   "monteur_gf"
  ],
  "aktiv": true
 }
];

export const AUFTRAEGE: Auftrag[] = [
 {
  "nr": "T-GF-1187",
  "kundeId": "telekom",
  "kundenAuftragsNr": "SM 4471-2051",
  "art": "FTTH Neubau · Montage",
  "sparten": [
   "gf",
   "tb"
  ],
  "ort": "Gummersbach, Kaiserstraße 100–124",
  "frist": "2026-12-20",
  "status": "in_arbeit",
  "zustaendig": "Jana K.",
  "leistungen": [
   {
    "lvId": "telekom",
    "positionNr": "4.1.10",
    "menge": 3120
   },
   {
    "lvId": "telekom",
    "positionNr": "4.2.15",
    "menge": 64
   }
  ]
 },
 {
  "nr": "T-GF-1252",
  "kundeId": "telekom",
  "kundenAuftragsNr": "SM 4471-2051",
  "art": "HA-Montage",
  "sparten": [
   "gf"
  ],
  "ort": "Gummersbach, Kaiserstraße 116",
  "frist": "2026-12-11",
  "status": "in_arbeit",
  "zustaendig": "Jana K.",
  "leistungen": [
   {
    "lvId": "telekom",
    "positionNr": "4.1.10",
    "menge": 96
   },
   {
    "lvId": "telekom",
    "positionNr": "4.2.15",
    "menge": 1
   }
  ]
 },
 {
  "nr": "T-GF-1245",
  "kundeId": "telekom",
  "kundenAuftragsNr": "SM 4469-0733",
  "art": "HA-Montage",
  "sparten": [
   "gf",
   "tb"
  ],
  "ort": "Steinenbrück, Am Hang 3",
  "frist": "2026-12-04",
  "status": "fertig",
  "zustaendig": "Jana K.",
  "leistungen": [
   {
    "lvId": "telekom",
    "positionNr": "4.1.10",
    "menge": 72
   },
   {
    "lvId": "telekom",
    "positionNr": "4.2.15",
    "menge": 1
   },
   {
    "lvId": "telekom",
    "positionNr": "2.3.01",
    "menge": 0.96
   },
   {
    "lvId": "telekom",
    "positionNr": "2.3.05",
    "menge": 1.2
   }
  ]
 },
 {
  "nr": "W-TB-1203",
  "kundeId": "westnetz",
  "kundenAuftragsNr": "WN-P-2026-0388",
  "art": "Tiefbau Trasse",
  "sparten": [
   "tb"
  ],
  "ort": "Dieringhausen, Vollmerhauser Str.",
  "frist": "2026-12-18",
  "status": "in_arbeit",
  "zustaendig": "Sabine R.",
  "leistungen": [
   {
    "lvId": "westnetz",
    "positionNr": "02.03.110",
    "menge": 31.4
   },
   {
    "lvId": "westnetz",
    "positionNr": "02.05.010",
    "menge": 48.6
   },
   {
    "lvId": "westnetz",
    "positionNr": "01.02.020",
    "menge": 212
   },
   {
    "lvId": "westnetz",
    "positionNr": "03.01.005",
    "menge": 186
   }
  ]
 },
 {
  "nr": "W-GF-1238",
  "kundeId": "westnetz",
  "kundenAuftragsNr": "WN-P-2026-0412",
  "art": "HA-Montage",
  "sparten": [
   "gf"
  ],
  "ort": "Dieringhausen, Bahnhofstraße 12",
  "frist": "2026-12-18",
  "status": "geplant",
  "zustaendig": "Jana K.",
  "leistungen": [
   {
    "lvId": "westnetz",
    "positionNr": "03.01.005",
    "menge": 18
   }
  ]
 },
 {
  "nr": "G-GF-1210",
  "kundeId": "greenfiber",
  "kundenAuftragsNr": "GFN-B-2026-094",
  "art": "FTTH Neubau · Montage",
  "sparten": [
   "gf"
  ],
  "ort": "Derschlag, Kölner Straße",
  "frist": "2027-01-31",
  "status": "in_arbeit",
  "zustaendig": "Jana K.",
  "leistungen": [
   {
    "lvId": "greenfiber",
    "positionNr": "GF-10",
    "menge": 58
   },
   {
    "lvId": "greenfiber",
    "positionNr": "GF-20",
    "menge": 4120
   }
  ]
 },
 {
  "nr": "T-TB-1224",
  "kundeId": "telekom",
  "kundenAuftragsNr": "SM 4468-1190",
  "art": "Tiefbau Hausanschlüsse",
  "sparten": [
   "tb"
  ],
  "ort": "Bernberg, Am Wäldchen",
  "frist": "2026-12-10",
  "status": "in_arbeit",
  "zustaendig": "Sabine R.",
  "leistungen": [
   {
    "lvId": "telekom",
    "positionNr": "2.3.01",
    "menge": 44.5
   },
   {
    "lvId": "telekom",
    "positionNr": "2.3.05",
    "menge": 61
   },
   {
    "lvId": "telekom",
    "positionNr": "1.1.20",
    "menge": 96
   }
  ]
 },
 {
  "nr": "E-TB-1231",
  "kundeId": "k-k-eigenausbau",
  "kundenAuftragsNr": "EA-2026-03",
  "art": "Eigenausbau (GU)",
  "sparten": [
   "tb",
   "gf"
  ],
  "ort": "Lantenbach, Ortskern",
  "frist": "2027-04-30",
  "status": "in_arbeit",
  "zustaendig": "Sabine R.",
  "leistungen": [
   {
    "lvId": "eigenausbau",
    "positionNr": "E-1.01",
    "menge": 640
   },
   {
    "lvId": "eigenausbau",
    "positionNr": "E-2.01",
    "menge": 610
   },
   {
    "lvId": "eigenausbau",
    "positionNr": "E-3.01",
    "menge": 14
   }
  ]
 },
 {
  "nr": "T-TB-1256",
  "kundeId": "telekom",
  "kundenAuftragsNr": "SM 4472-0318",
  "art": "Tiefbau Hausanschluss",
  "sparten": [
   "tb"
  ],
  "ort": "Niederseßmar, Talstraße 4",
  "frist": "2027-01-15",
  "status": "geplant",
  "zustaendig": "Sabine R.",
  "leistungen": [
   {
    "lvId": "telekom",
    "positionNr": "1.1.20",
    "menge": 14
   },
   {
    "lvId": "telekom",
    "positionNr": "2.3.01",
    "menge": 1.2
   }
  ]
 },
 {
  "nr": "T-CU-88412",
  "kundeId": "telekom-störung",
  "kundenAuftragsNr": "TS-26-0088412",
  "art": "Störung Kupfer",
  "sparten": [
   "cu"
  ],
  "ort": "Gummersbach, Hindenburgstraße",
  "frist": "2026-12-02",
  "status": "fertig",
  "zustaendig": "Markus D.",
  "leistungen": [
   {
    "lvId": "telekom-störung",
    "positionNr": "ST 1.01",
    "menge": 1
   },
   {
    "lvId": "telekom-störung",
    "positionNr": "ST 2.10",
    "menge": 1
   },
   {
    "lvId": "telekom-störung",
    "positionNr": "ST 3.40",
    "menge": 1
   }
  ]
 },
 {
  "nr": "T-CU-88430",
  "kundeId": "telekom-störung",
  "kundenAuftragsNr": "TS-26-0088430",
  "art": "Störung Kupfer",
  "sparten": [
   "cu"
  ],
  "ort": "Niederseßmar, Talstraße",
  "frist": "2026-12-01",
  "status": "in_arbeit",
  "zustaendig": "Markus D.",
  "leistungen": [
   {
    "lvId": "telekom-störung",
    "positionNr": "ST 1.01",
    "menge": 1
   },
   {
    "lvId": "telekom-störung",
    "positionNr": "ST 2.10",
    "menge": 1
   },
   {
    "lvId": "telekom-störung",
    "positionNr": "ST 3.20",
    "menge": 12
   },
   {
    "lvId": "telekom-störung",
    "positionNr": "ST 3.40",
    "menge": 1
   }
  ]
 },
 {
  "nr": "T-CU-88455",
  "kundeId": "telekom-störung",
  "kundenAuftragsNr": "TS-26-0088455",
  "art": "Störung Kupfer",
  "sparten": [
   "cu"
  ],
  "ort": "Bielstein, Hauptstraße 22",
  "frist": "2026-12-03",
  "status": "geplant",
  "zustaendig": "Markus D.",
  "leistungen": [
   {
    "lvId": "telekom-störung",
    "positionNr": "ST 1.01",
    "menge": 1
   }
  ]
 },
 {
  "nr": "T-GF-71204",
  "kundeId": "telekom",
  "kundenAuftragsNr": "TS-26-0071204",
  "art": "Störung GF",
  "sparten": [
   "gf"
  ],
  "ort": "Gummersbach, Moltkestraße 9",
  "frist": "2026-12-02",
  "status": "neu",
  "zustaendig": "Jana K.",
  "leistungen": [
   {
    "lvId": "telekom",
    "positionNr": "4.2.15",
    "menge": 1
   }
  ]
 }
];

export const EINSAETZE: Einsatz[] = [
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-11-30",
  "mitarbeiterId": "dariusz-k",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-TB-1224",
  "tag": "2026-12-02",
  "mitarbeiterId": "dariusz-k",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-TB-1224",
  "tag": "2026-12-03",
  "mitarbeiterId": "dariusz-k",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-GF-1187",
  "tag": "2026-12-04",
  "mitarbeiterId": "dariusz-k",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-11-30",
  "mitarbeiterId": "sven-m",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-12-02",
  "mitarbeiterId": "sven-m",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-TB-1224",
  "tag": "2026-12-03",
  "mitarbeiterId": "sven-m",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-TB-1224",
  "tag": "2026-12-04",
  "mitarbeiterId": "sven-m",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-TB-1224",
  "tag": "2026-11-30",
  "mitarbeiterId": "emre-y",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-12-02",
  "mitarbeiterId": "emre-y",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-TB-1256",
  "tag": "2026-12-03",
  "mitarbeiterId": "emre-y",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-GF-1187",
  "tag": "2026-12-04",
  "mitarbeiterId": "emre-y",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-12-02",
  "mitarbeiterId": "tobias-w",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-12-03",
  "mitarbeiterId": "tobias-w",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-TB-1224",
  "tag": "2026-12-02",
  "mitarbeiterId": "hakan-s",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-GF-1187",
  "tag": "2026-12-04",
  "mitarbeiterId": "hakan-s",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-GF-1187",
  "tag": "2026-11-30",
  "mitarbeiterId": "nadine-b",
  "truppfuehrer": true,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "G-GF-1210",
  "tag": "2026-12-02",
  "mitarbeiterId": "nadine-b",
  "truppfuehrer": true,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "G-GF-1210",
  "tag": "2026-12-03",
  "mitarbeiterId": "nadine-b",
  "truppfuehrer": true,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "G-GF-1210",
  "tag": "2026-12-04",
  "mitarbeiterId": "nadine-b",
  "truppfuehrer": true,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "G-GF-1210",
  "tag": "2026-12-02",
  "mitarbeiterId": "lukas-f",
  "truppfuehrer": false,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "G-GF-1210",
  "tag": "2026-12-03",
  "mitarbeiterId": "lukas-f",
  "truppfuehrer": false,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "T-CU-88412",
  "tag": "2026-11-30",
  "mitarbeiterId": "andrej-p",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-CU-88455",
  "tag": "2026-12-03",
  "mitarbeiterId": "andrej-p",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-CU-88430",
  "tag": "2026-11-30",
  "mitarbeiterId": "marco-h",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-CU-88455",
  "tag": "2026-12-03",
  "mitarbeiterId": "marco-h",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "G-GF-1210",
  "tag": "2026-12-10",
  "mitarbeiterId": "nadine-b",
  "truppfuehrer": true,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "G-GF-1210",
  "tag": "2026-12-10",
  "mitarbeiterId": "lukas-f",
  "truppfuehrer": false,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "G-GF-1210",
  "tag": "2026-12-11",
  "mitarbeiterId": "nadine-b",
  "truppfuehrer": true,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "G-GF-1210",
  "tag": "2026-12-11",
  "mitarbeiterId": "lukas-f",
  "truppfuehrer": false,
  "taetigkeit": "einblasen"
 },
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-12-07",
  "mitarbeiterId": "dariusz-k",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-12-07",
  "mitarbeiterId": "sven-m",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-12-08",
  "mitarbeiterId": "dariusz-k",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "W-TB-1203",
  "tag": "2026-12-08",
  "mitarbeiterId": "sven-m",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-TB-1256",
  "tag": "2026-12-08",
  "mitarbeiterId": "emre-y",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-TB-1256",
  "tag": "2026-12-08",
  "mitarbeiterId": "tobias-w",
  "truppfuehrer": false,
  "taetigkeit": "standard"
 },
 {
  "auftragNr": "T-CU-88455",
  "tag": "2026-12-10",
  "mitarbeiterId": "andrej-p",
  "truppfuehrer": true,
  "taetigkeit": "standard"
 }
];

export const ABWESENHEITEN: Abwesenheit[] = [
 {
  "mitarbeiterId": "tobias-w",
  "tag": "2026-11-30",
  "grund": "krank"
 },
 {
  "mitarbeiterId": "lukas-f",
  "tag": "2026-11-30",
  "grund": "Urlaub"
 },
 {
  "mitarbeiterId": "lukas-f",
  "tag": "2026-12-07",
  "grund": "Urlaub"
 },
 {
  "mitarbeiterId": "lukas-f",
  "tag": "2026-12-08",
  "grund": "Urlaub"
 },
 {
  "mitarbeiterId": "lukas-f",
  "tag": "2026-12-09",
  "grund": "Urlaub"
 },
 {
  "mitarbeiterId": "marco-h",
  "tag": "2026-12-16",
  "grund": "Urlaub"
 },
 {
  "mitarbeiterId": "marco-h",
  "tag": "2026-12-17",
  "grund": "Urlaub"
 }
];

/** Montag der ersten Beispielwoche (KW 49/2026) */
export const START_MONTAG = "2026-11-30";
