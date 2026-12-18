---
layout: default
title: Hero-Übergänge im Vergleich
layout_override:
  header: none
---

# Hero-Übergänge im Vergleich
{: layout=".container" }

Sechs Formen mit identischem Bild und Textaufbau. Darunter folgen drei
Beispiele für Bildaufbau und Abstandsmotion und ein Beispiel mit ausgeblendetem Bild auf
schmalen Ansichten. Innenbogen und bewegte Streifen zeigen außerdem
einen Hintergrund-Fade unter folgenden Cards. Die Auswahl erfolgt über
die Hero-Modifier im Styler.

Die Übergänge gelten auf Desktop. In Mobile und Tablet stehen Bild und
Text normalerweise untereinander; `is-image-hidden-mobile` lässt den
Bildbereich entfallen. Bei reduzierter Bewegung bleiben alle Beispiele
statisch. `with-reveal` startet beim ersten Anzeigen; ohne native
CSS-Trigger-Unterstützung bereits beim Rendern. Zum erneuten Vergleichen
kann der Modifier im Styler aus- und wieder eingeschaltet werden.

---
{: layout="2;ntl-hero.with-curve.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Kurve nach außen" }

Ruhiger, nach außen gebogener Übergang vom Text zum Bild.

---
{: layout="2;ntl-hero.with-curve.is-concave.with-background-fade.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" section-style="--hero-box-background: var(--nt-primary-subtle);" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Innenbogen mit Background Fade" }

Die konkave Kante läuft unter den Cards weiter. Bild und getönte Fläche
blenden gemeinsam aus, ohne Bruch am unteren Hero-Rand.

---
{: layout="2;ntl-card-row" section-style="--cols: 6;" }

### Informationen im Überblick
{: .header }

Die Cards bleiben im normalen Seitenfluss. Dahinter setzt sich der
Innenbogen bis zum Ende des Bildauslaufs fort.

### Farbfläche ohne Bild
{: .header section-class="with-image-background is-highlighted"
   section-style="--overlay-background: linear-gradient(135deg, color-mix(in srgb, var(--nt-primary) 88%, transparent), color-mix(in srgb, var(--nt-dark) 92%, transparent));" }

Diese Card verwendet nur das farbige Overlay. Ihre Hervorhebung baut sich
erst bei vollständiger Sichtbarkeit auf, sofern der Browser die
CSS-Sichtbarkeitstrigger unterstützt.

---
{: layout="2;ntl-hero.with-curve.is-wave.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Weiche Welle" }

Eine S-förmige Kante mit weich auslaufendem Übergang.

---
{: layout="2;ntl-hero.with-stripes.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Schräge Streifen" }

Die Fläche bleibt links vollständig deckend. Auf die erste Streifenkante folgen 10 Pixel Bild, 6 Pixel Band, 10 Pixel Bild und 12 Pixel Band.

---
{: layout="2;ntl-hero.with-stripes.is-vertical.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Senkrechte Streifen" }

Dieselben festen Breiten und Abstände mit senkrechten Streifen.

---
{: layout="2;ntl-hero.with-tiles.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Schachbrett" }

Deckende Fläche und sichtbares Bild wechseln sich in Quadraten ab: 12 × 12, 24 × 24 und 48 × 48 Pixel.

---
{: layout="2;ntl-hero.with-stripes.with-reveal.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Streifen mit Bildaufbau" }

Das Bild wird einmalig aufgebaut; danach bleibt dieser Hero ruhig.

---
{: layout="2;ntl-hero.with-stripes.with-reveal.with-motion.with-background-fade.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Bewegte Streifen mit Background Fade" }

Nach dem Aufbau schwanken die Abstände zwischen 6 und 16 Pixeln. Die
linke Fläche und alle Streifen reichen bis zum Ende des Hintergrund-Fade.

---
{: layout="2;ntl-card-row" section-style="--cols: 6;" }

### Durchgehende Streifen
{: .header }

Auch unterhalb des Hero bleiben die Bandkanten durchgehend. Die linke
Fläche verdeckt das Bild bis zur ersten Streifenkante.

### Ruhiger Inhalt
{: .header }

Die Abstände der Streifen bewegen sich. Text und Cards bleiben an ihrem
Platz; auf schmalen Ansichten entfällt der verlängerte Hintergrund.

---
{: layout="2;ntl-hero.with-tiles.with-reveal.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Schachbrett mit Bildaufbau" }

Das Bild wird einmalig aufgebaut. Das klare Schachbrett bleibt dabei unverändert.

---
{: layout="2;ntl-hero.with-curve.is-image-hidden-mobile.is-compact" }

![Blauer Farbverlauf als Hintergrund für den Formenvergleich](https://cdn.leuffen.de//leu-stock/v2/103/51-23_gfedcba/AdobeStock_615106897.webp)
{: slot="bg" }

---
{: layout="2.5;.hero-box" }

## Raum für klare Inhalte
{: layout="3" .kicker-line data-kicker="Bild auf schmalen Ansichten ausblenden" }

In Mobile und Tablet bleibt nur diese Textbox. Auf Desktop ist das Bild sichtbar.


---
{: layout="2;.container" }

## Eigenständige Card
{: layout="3;nte-card.is-highlighted.with-image-background" .header
   section-style="--overlay-background: rgb(20 45 70 / 85%);" }

Overlay und Hervorhebung funktionieren hier ohne Card-Row und ohne Bild.
Mit nativen CSS-Sichtbarkeitstriggern kommt die Card erst bei vollständiger
Sichtbarkeit leicht nach vorne und baut dabei ihren Schatten auf.
Bei reduzierter Bewegung oder fehlender Unterstützung bleibt sie statisch
hervorgehoben.
