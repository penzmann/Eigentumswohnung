# Fotos aktualisieren — Kurzanleitung

Drei Szenarien — je nachdem was du vorhast, der passende Weg.

---

## Szenario 1 · Bestehendes Foto ersetzen (einfachster Weg)

Du hast ein **besseres** Foto vom gleichen Raum (z. B. neues Wohnzimmer-Foto).

1. **Foto optimieren** (siehe unten).
2. Datei **exakt gleich benennen** wie das alte. Liste der vergebenen Namen:

   | Stelle auf der Website | Dateiname im Ordner `images/` |
   | --- | --- |
   | Hero (oben) + Galerie #1 | `Wohnzimmer.jpg` |
   | Galerie #2 + Highlight | `Laubengang.jpg` |
   | Galerie · Küche Haupt | `Küche.jpg` |
   | Galerie · Tischlerverbau | `Wohnzimmerverbau.jpg` |
   | Galerie · Schlafzimmer | `Schlafzimmer.jpg` |
   | Galerie · Vorraum | `Vorraum.jpg` |
   | Galerie · Bad | `Bad.jpg` |
   | Galerie · Küche Detail | `Küche 1.jpg` |
   | Galerie · Tiefgarage | `Tiefgarage.jpg` |
   | Galerie · Kellerabteil | `Kellerabteil.jpg` |
   | Grundriss-Sektion | `Grundriss.jpg` |

3. Die alte Datei im Ordner `images/` mit der neuen **überschreiben**.
4. Browser-Cache leeren (`Strg + F5` bzw. `Cmd + Shift + R`) — fertig.

**Keine HTML-Änderung nötig.** Das Foto erscheint überall, wo es vorher war.

---

## Szenario 2 · Komplett neues Foto hinzufügen

Du hast ein zusätzliches Foto (z. B. „Esszimmer.jpg") und willst es in die Galerie aufnehmen.

1. **Foto optimieren** und in `images/` ablegen (z. B. `Esszimmer.jpg`).
2. `index.html` öffnen, Bereich `<!-- GALERIE -->` suchen.
3. Letzten `<figure class="gallery__item">`-Block kopieren und direkt darunter einfügen:

   ```html
   <figure class="gallery__item" data-index="10">
     <img src="images/Esszimmer.jpg" alt="Esszimmer mit großem Tisch" loading="lazy" />
     <div class="gallery__overlay">
       <span class="gallery__num">11</span>
       <div class="gallery__info">
         <span class="gallery__title">Esszimmer</span>
         <span class="gallery__sub">kurze Beschreibung</span>
       </div>
       <span class="gallery__expand"><i data-lucide="expand"></i></span>
     </div>
   </figure>
   ```

4. **Drei Stellen anpassen** im neuen Block:
   - `data-index="10"` → fortlaufende Nummer (zählt ab 0; bei 11. Foto: 10)
   - `src="images/DEINNAME.jpg"` → echter Dateiname
   - `alt="…"` → kurze, ehrliche Bildbeschreibung (wichtig für SEO + Screen Reader)
   - `<span class="gallery__num">11</span>` → fortlaufende Anzeige (zählt ab 1)
   - Titel & Sub-Text anpassen

5. **Lightbox-Counter aktualisieren**: weiter unten im HTML steht
   ```html
   <span id="lightbox-total">10</span>
   ```
   → auf `11` (neue Gesamtzahl) ändern.

6. Speichern, hochladen, fertig.

---

## Szenario 3 · Foto reihenfolge ändern oder umbenennen

Wenn du **nur die Reihenfolge** in der Galerie ändern willst:

- Verschiebe in `index.html` ganze `<figure>`-Blöcke nach oben oder unten.
- **Wichtig**: Danach die `data-index`- und `gallery__num`-Werte fortlaufend neu durchnummerieren (0, 1, 2 … bzw. 01, 02, 03 …).

Wenn du einen **Dateinamen ändern** willst (z. B. „Bad.jpg" → „Badezimmer.jpg"):

- Datei umbenennen im `images/`-Ordner.
- In `index.html` mit `Strg + F` nach `images/Bad.jpg` suchen und durch `images/Badezimmer.jpg` ersetzen.

---

## Foto-Optimierung (Pflicht!)

Die Originalfotos aus der Kamera sind 4–5 MB groß — das macht die Seite langsam.
**Vor dem Einpflegen** komprimieren auf:

| Foto-Typ | Auflösung | Dateigröße max. | Format |
| --- | --- | --- | --- |
| Hero (`Wohnzimmer.jpg`) | 2400 × 1500 px | 350 KB | JPG |
| Galerie-Fotos | 1600 × 1200 px | 250 KB | JPG |
| Grundriss | 1600 × 2100 px | 250 KB | JPG oder PNG |

**Empfohlene Tools (gratis, im Browser):**

- **[Squoosh.app](https://squoosh.app)** — sehr genau steuerbar, JPEG-Qualität 75–80 reicht.
- **[TinyJPG](https://tinypng.com)** — einfach Foto reinziehen, fertig.

---

## Häufige Fehler — bitte vermeiden

| ❌ Falsch | ✅ Richtig |
| --- | --- |
| 5 MB Original direkt einpflegen | Vorher komprimieren auf < 350 KB |
| Datei in `Foto für Homepage/` ablegen | Datei nach `images/` legen |
| `.heic`, `.png` für Fotos | `.jpg` für Fotos, `.png` nur für Grundriss/Logos |
| Datei umbenennen ohne HTML zu ändern | Entweder gleicher Name lassen — oder HTML mit anpassen |
| Großbuchstaben am Anfang vergessen | `Wohnzimmer.jpg` (mit großem W) — Linux/GitHub Pages ist case-sensitive |

---

## Schnelltest nach dem Upload

1. Im Browser `Strg + F5` (Hard-Reload, ignoriert Cache).
2. Hero-Foto prüfen (oberer Bildbereich).
3. Galerie durchscrollen, jedes Foto öffnet sich per Klick im Lightbox.
4. Auf dem Handy testen (Browser-DevTools → Mobile-Ansicht oder einfach selbst öffnen).

Wenn etwas fehlt: meist falsch geschriebener Dateiname (Groß-/Kleinschreibung) oder Foto im falschen Ordner.

---

*Letzte Aktualisierung: Mai 2026*
