# VÉRUNE — Interior Atelier

Ein vollständiger, responsiver Next.js-Kundenentwurf für ein erfundenes Interior-Design-Atelier. Die Bildsprache verbindet warmen Minimalismus, Olivgrün, Walnuss, Leinen und Travertin.

## Lokal starten

Voraussetzung: Node.js **20.9 oder neuer** und npm.

```bash
npm install
npm run dev
```

Die Website ist unter **http://localhost:3000** erreichbar. Für eine reproduzierbare Installation nach dem Klonen kann `npm ci` verwendet werden. Es werden keine API-Schlüssel oder externen Dienste benötigt.

## Enthalten

- Vollständig gestaltete Startseite mit Leistungen, Atelier, Ablauf, Journal und FAQ.
- Eigener 22-sekündiger Full-HD-Hero-Film mit 60 fps und ruhiger, subpixelgenauer Kamerabewegung mit Wiedergabesteuerung, großem Film-Dialog und Rücksicht auf reduzierte Bewegung.
- Fünf eigens generierte, lokal gespeicherte Interior-Visualisierungen im WebP-Format.
- Filterbares Portfolio und drei ausgearbeitete Projektseiten.
- Journalübersicht und drei vollständige Artikel.
- Zweistufiger Projektbrief mit Leistungsvorauswahl, Pflichtfeldprüfung, Bearbeitung und echtem Textdatei-Download.
- Mobile Navigation mit Tastatursteuerung und Fokusbegrenzung, responsive Ansichten, individuelle 404-Seite.
- Lokale Schriftarten, individuelle Metadaten und SVG-Favicon.
- Transparente Entwurfshinweise auf Impressums- und Datenschutzseite.

## Wichtige Einordnung

**Alle Unternehmens- und Projektdaten sowie Preise sind fiktiv.** Die Adresse `bonjour@verune.example` ist bewusst nicht erreichbar. Es gibt keinen echten E-Mail-Versand, keine Buchung und keine Bezahlung. Der Projektbrief verarbeitet Angaben nur im flüchtigen Browserzustand und erstellt auf Wunsch eine lokale Datei; er übermittelt keine Daten an einen Server. Die Oberfläche benennt dies ausdrücklich.

Die Bilder zeigen mit KI erzeugte Wohnkonzepte. Der Film wurde aus diesen Originalbildern mit langsamen digitalen Kamerabewegungen und Überblendungen komponiert; er enthält keine Live-Aufnahmen und kein generativ erzeugtes Bewegtbild. Keine Bilder oder Videos der Inspirationsseiten wurden übernommen.

Die Website ist als Kundenpräsentation fertig. Für einen realen Geschäftsbetrieb müssen echte Unternehmensdaten, rechtliche Texte und gegebenenfalls ein Versanddienst ergänzt werden. `metadataBase` in `app/layout.tsx` zeigt für die lokale Ausführung auf `http://localhost:3000` und sollte bei einem späteren Hosting auf die tatsächliche Website-URL geändert werden. Der Entwurf ist bewusst auf `noindex` gesetzt.

## Produktion und Prüfungen

```bash
npm run build
npm start
npm run typecheck
```

Browserprüfungen:

```bash
npx playwright install chromium
npm test
```

Die Tests prüfen Video und Film-Dialog, Projektfilter, mobile Navigation, Tastaturverhalten, Formularvalidierung und Download, reduzierte Bewegung, alle Inhaltsseiten in drei Bildschirmbreiten sowie automatisierte WCAG-A/AA-Prüfungen der Startseite und des Formulars mit axe-core. Eine vorhandene Chromium-Installation lässt sich optional über `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` auswählen.

## Inhalte bearbeiten

| Bereich                     | Datei                         |
| --------------------------- | ----------------------------- |
| Startseite und Leistungen   | `app/page.tsx`                |
| Projekt- und Journalinhalte | `lib/content.ts`              |
| Gestaltung und Breakpoints  | `app/globals.css`             |
| Navigation und Footer       | `components/chrome.tsx`       |
| Anfrageablauf               | `components/contact-form.tsx` |
| Bildwelt und Herkunft       | `public/images/README.md`     |
| Hero-Film                   | `public/video/hero.mp4`       |
| End-to-End-Tests            | `tests/website.spec.ts`       |

Der Film kann mit installiertem FFmpeg inklusive libx264 neu gerendert werden:

```bash
python3 scripts/render-film.py
```

Manrope und Cormorant Garamond werden lokal ausgeliefert. Die zugehörigen SIL-Open-Font-Lizenzen liegen unter `public/fonts/`.

## Gestalterische Referenzen

Die vom Auftrag genannten Seiten von Westwing, Bolia, Zimmermanns, B&K und Studio R sowie das Pinterest-Moodboard dienten als Inspiration für Informationsaufbau und Atmosphäre. Marke, Texte, Layout und Bildmaterial wurden eigenständig für diesen Entwurf entwickelt.
