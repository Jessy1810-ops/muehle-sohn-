# Mühlen Sohn Produktberater

Präsentations-App für Kundentermine vor Ort mit zwei Bereichen:

- **FLUITEX® Fluidisiergewebe** – Überblick, Luftdurchlässigkeitsrechner, Kalkulation Zuschnitte (nach Kalkulationstabelle Vers. 6.5), Produktpalette, technische Daten, Vorteile, Testergebnisse
- **Wellpappengurte** – Überblick, V-PER (neue Obergurt-Generation), Produktpalette, technische Daten, Zubehör, Studien, Belastungsrechner, Service

Beim Öffnen wählt man die Branche; danach kann über die Reiter oben gewechselt werden.

## Luftdurchlässigkeitsrechner (FLUITEX®)

Nachbildung des Mühlen-Sohn-Rechenschiebers:

1. Eingabe Luftvolumenstrom (m³/m²/h, l/dm²/min, cf/sf/min, cc/cm²/min) und Druckverlust (mmWS, bar, mbar, Pa, inch Water)
2. Umrechnung auf den Widerstand bei der Referenz-Luftmenge 400 m³/m²/h:
   `Widerstand = Druckverlust × 400 / Luftvolumenstrom`
3. Zuordnung zum Gewebetyp nach den Farbbereichen des Rechenschiebers (abgelesen, ca.):

| Widerstand bei 400 m³/m²/h | Typ | Kennfaden |
|---|---|---|
| < 250 mmWS | E 150 | ohne |
| 250 – 560 mmWS | E 350 | grün |
| 560 – 1.000 mmWS | E 800 | schwarz |
| 1.000 – 1.400 mmWS | E 1200 | rot |
| ≥ 1.400 mmWS | E 1600 | blau |

Die Empfehlung ersetzt keine Prüfung durch Mühlen Sohn.

## Nutzung

- **Lokal:** `index.html` im Browser öffnen (funktioniert ohne Server).
- **GitHub Pages:** Inhalt dieses Ordners in ein Repository hochladen → *Settings → Pages → Branch `main` / Root* aktivieren. Danach ist die App unter `https://<benutzer>.github.io/<repo>/` erreichbar, kann auf Tablet/Smartphone „Zum Home-Bildschirm hinzugefügt“ werden und funktioniert nach dem ersten Aufruf auch offline.

## Struktur

```
index.html            App (HTML/CSS/JS, Bilder eingebettet, keine externen Abhängigkeiten)
Muehlen-Sohn-Produktberater.html  Einzeldatei-Version ohne PDF-Links
docs/                 Broschüren als PDF
manifest.webmanifest  App-Manifest (Home-Bildschirm)
sw.js                 Offline-Cache
icon.svg              App-Icon
```

Quelle aller Produktdaten: Broschüren „FLUITEX® Fluidisiergewebe“ (12/2025) und „Wellpappengurte“ (03/2024) sowie Flyer „V-PER“.
