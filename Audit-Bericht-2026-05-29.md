# Audit & Fehleranalyse — Verkaufs-Website St. Valentin
**Stand: 29. Mai 2026 · vollständige Überarbeitung (Fehler, Technik, Inhalt, Design)**

---

## Kurzfazit

Die Seite war bereits sehr gut. Das Audit hat trotzdem **mehrere echte Schwachstellen** gefunden — vor allem bei Ladegeschwindigkeit, Auffindbarkeit (SEO), Barrierefreiheit und zwei inhaltlichen Ungenauigkeiten. Alle wurden behoben. Zusätzlich wurden Inhalte geschärft und neue, verkaufsfördernde Elemente ergänzt.

Das Wichtigste in einem Satz: **Die Fotos waren ~5,5 MB schwer — jetzt ~1,9 MB (plus moderne WebP-Versionen ~0,8 MB).** Das ist auf dem Handy der größte Hebel, ob jemand auf der Seite bleibt oder abspringt.

---

## 1 · Behobene Fehler & Schwachstellen

### Performance (Ladezeit)
- **Bilder drastisch verkleinert.** Galerie- und Hero-Fotos lagen bei 400–800 KB pro Bild (Summe ~5,5 MB). Jetzt aus den Originalen neu komprimiert: ~135–290 KB als JPG **plus** WebP-Varianten (~40–125 KB). Originale bleiben unangetastet im Ordner *Foto für Homepage*.
- **WebP mit JPG-Fallback** für alle 13 Bilder über `<picture>` — moderne Browser laden die kleinere WebP-Datei, ältere bekommen automatisch das JPG.
- **Bildmaße (`width`/`height`) ergänzt** → kein „Springen" des Layouts beim Laden (besserer CLS-Wert).
- **Hero-Bild wird vorab geladen** (`preload` + `fetchpriority="high"`) → schnellerer erster Bildeindruck (LCP).
- **Lucide-Icons auf feste Version `0.460.0` gepinnt** (vorher `@latest`) → die Seite kann nicht durch ein unkontrolliertes Icon-Update brechen.

### SEO & Teilen (WhatsApp/Social)
- **Eigenes Vorschaubild `og-image.jpg` (1200×630, 93 KB)** erstellt. Vorher wurde ein 560-KB-Hochformatbild als Vorschau missbraucht — beim Teilen sah das schlecht aus.
- **Vorschau-Daten vervollständigt:** `og:site_name`, Bildmaße, Bild-Alternativtext, `twitter:description`.
- **`canonical`-Link, `robots`-Meta, `author`** ergänzt.
- **Strukturierte Daten erweitert** (schema.org `Apartment`): Geo-Koordinaten, Ausstattung (Balkon, Laubengang, Tiefgarage, Keller, Lift, barrierefrei, Gasfernwärme), Haustiere erlaubt, Verfügbarkeit.
- **FAQ als `FAQPage`-Strukturdaten** ergänzt → Chance auf erweiterte Google-Treffer (aufklappbare Fragen direkt in der Suche).
- **`sitemap.xml` und `robots.txt`** neu angelegt.
- **App-Icons** (`apple-touch-icon`, Favicon-PNG/ICO, `site.webmanifest`) ergänzt — sauberes Symbol beim Speichern auf dem Homescreen.

### Barrierefreiheit
- **Sichtbarer Tastatur-Fokus** für alle Links/Buttons/Aufklapper (`:focus-visible`) — vorher gab es **keinen**; Tastatur-Nutzer sahen nicht, wo sie sind.
- **Akzentfarbe für Fließtext abgedunkelt** (`#a6471a`) → erfüllt jetzt den Kontrast-Standard WCAG AA (5,9:1 statt 3,9:1). Betrifft Hervorhebungen und die farbigen Eckdaten-Werte.
- **Lightbox (Bildvorschau) korrigiert:** `aria-hidden` wird nun korrekt umgeschaltet, der Fokus bleibt in der Vorschau gefangen und springt beim Schließen zurück.
- **Menü tastaturtauglich:** Fokus springt beim Öffnen ins Menü, bleibt darin gefangen, kehrt mit Escape zum Button zurück.

### Inhalt & Fakten
- **Bahnhof-Distanz korrigiert.** Einleitung sagte „in fünf Minuten", die POI-Liste „800 m" (= ~10 Gehminuten). Vereinheitlicht zu „rund zehn Gehminuten (fünf mit dem Rad)".
- **Neubau-Preisvergleich belegt & präzisiert.** „ab 450.000 €" → **„ab rund 430.000 € (~5.200 €/m²)"**, gestützt auf reale lokale Neubaupreise (siehe Recherche). Damit ist der Vergleich glaubwürdig und nachprüfbar.

### Technik & Stabilität
- Theme-Farbe der Browser-Leiste an den hellen Seitenanfang angepasst (war schwarz).
- `<picture>`-Wrapper so eingebunden, dass das bestehende Layout/CSS unverändert greift (`display: contents`).
- **Druck-Stylesheet** ergänzt — beim Ausdrucken/„als PDF speichern" entsteht ein sauberes Exposé (alle FAQ/Impressum-Aufklapper öffnen automatisch, dunkle Flächen werden hell, Navigation/Buttons ausgeblendet).

---

## 2 · Neue & verbesserte Elemente (Verkaufswirkung)

- **Energieausweis-Skala (A++ → G)** in den Eckdaten: visuelle Effizienzleiste mit hervorgehobener Klasse C, HWB 54 / fGEE 1,15 und Hinweis auf die gesetzliche Vorlagepflicht. Käufer suchen aktiv danach — und es ist in Österreich Pflicht, HWB & fGEE im Inserat zu nennen.
- **Neue FAQ „Welche Kaufnebenkosten kommen auf mich zu?"** — mit korrekten österreichischen Werten (3,5 % Grunderwerbsteuer, 1,1 % Grundbuch, ~1–2 % Notar/Treuhand, keine Maklerprovision). Schafft Vertrauen und hilft bei der Budgetplanung.
- **Neue FAQ „Wie hoch sind die Betriebskosten?"** — ehrlich formuliert ohne erfundene Zahl (genaue Aufstellung bei Besichtigung).

---

## 3 · Recherche-Ergebnisse (im Internet geprüft)

- **Marktpreis bestätigt den Vergleich:** Vergleichbare **Neubauwohnungen in St. Valentin** kosten real 428.700 € (82 m²) bis 559.900 € — also rund **5.200 €/m²**. Der Durchschnittspreis im Bezirk Amstetten liegt bei ~2.495 €/m² (inkl. Altbestand). Eine 72-m²-Bestandswohnung mit Laubengang, Tiefgarage, Keller und Möbeln deutlich unter Neubau zu positionieren ist gut belegt.
- **Energieausweis-Pflicht bestätigt:** In Österreich müssen HWB und fGEE bereits im Inserat stehen (EAVG 2012); Verstoß bis 1.500 € Strafe. → erfüllt, jetzt sogar prominent dargestellt.
- **Privatverkauf rechtlich bestätigt:** Notar/Vertragserrichter ist Pflicht, üblich ist Treuhandabwicklung; Mängel müssen ehrlich kommuniziert werden. → deckt sich mit dem FAQ-Text.
- **Lage-Angaben plausibel:** Eurospar (Werkstraße 34), Energy Fitness (Langenharterstraße 13), Bahnhof als Knotenpunkt mit Stundentakt nach Linz/Wien/Amstetten bestätigt.

---

## 4 · Was du noch selbst erledigen solltest

1. **Finale Domain eintragen.** Ich habe überall einen klar markierten Platzhalter `https://DEINE-DOMAIN.at/` gesetzt. Ersetzen in: `index.html` (4×: canonical, og:url, 2× strukturierte Daten), `sitemap.xml`, `robots.txt`. (Im `index.html` mit Strg+F nach `DEINE-DOMAIN` suchen.)
2. **Optional: echte Betriebskosten-Zahl** in der neuen FAQ ergänzen, falls du sie konkret nennen willst.
3. **Vor dem Live-Gang testen:** einmal am Handy öffnen, Galerie/Lightbox antippen, Menü prüfen, „drucken" testen.

---

## 5 · Geänderte & neue Dateien

| Datei | Änderung |
| --- | --- |
| `index.html` | SEO/Meta, Open Graph, Icons, gepinnte Icon-Version, Bilder als `<picture>`, Energieausweis, 2 neue FAQ, Fakten-Korrekturen, 2 JSON-LD-Blöcke |
| `styles.css` | Fokus-Stile, kontraststarke Akzentfarbe, Energieausweis-Stile, Druck-Stylesheet |
| `script.js` | Lightbox-/Menü-Barrierefreiheit (aria, Fokus-Falle), Druck-Aufklapp-Logik |
| `images/` | Alle Fotos neu optimiert + WebP, `og-image.jpg`, App-Icons |
| `site.webmanifest`, `robots.txt`, `sitemap.xml` | neu |

*Hinweis: Die älteren Anleitungen `README.md` und `FOTOS-AKTUALISIEREN.md` bleiben als Hilfe erhalten; maßgeblich für den aktuellen Stand ist dieser Bericht.*
