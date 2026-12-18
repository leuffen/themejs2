---
description: Gemeinsame Struktur und responsive Basis der fünf Breadcrumb-Header.
---

# Breadcrumb-Header

Der bestehende Include `layout/header/breadcrumbs.html` liefert einen
semantischen Pfad, den Link zum letzten vorhandenen Vorfahren und den
Seitentitel. Alle Teile bleiben im DOM, damit der Styler ausschließlich
die eine `style-*`-Klasse auf `header#header-breadcrumbs` wechseln muss.

Theme-Basis und `nte-icon` kommen aus `@leuffen/themejs2`; das vorhandene
`tj-responsive` im Website-Frame aktiviert `lg:is-desktop` ab 992 px.
Keine zweite Runtime-Registrierung und keine zusätzlichen Wrapper nötig.

## Vollständiges Markup

Statisches Beispiel für eine Services-Unterseite; der Jekyll-Include
ermittelt URLs und Labels aus den vorhandenen Seiten und berücksichtigt
`baseurl` sowie `demo_navigation_root`.

```html
<!-- Ein gemeinsames Markup unterstützt alle fünf Kompositionen. -->
<header id="header-breadcrumbs" class="style-soft-band container-fluid:lg:container px-0 py-4 lg:is-desktop">
  <nav class="breadcrumbs" aria-label="Brotkrümelnavigation">
    <ol class="breadcrumb-list" role="list">
      <li class="breadcrumb-item">
        <a class="breadcrumb-link" href="/">
          <nte-icon class="breadcrumb-home bi bi-house" aria-hidden="true"></nte-icon>
          <span>Startseite</span>
        </a>
      </li>
      <li class="breadcrumb-item breadcrumb-current" aria-current="page">
        <span class="breadcrumb-separator" aria-hidden="true">›</span>
        <span>Services</span>
      </li>
    </ol>
    <a class="breadcrumb-back" href="/" aria-label="Übergeordnete Seite: Startseite">
      <nte-icon class="bi bi-arrow-left" aria-hidden="true"></nte-icon>
      <span>Startseite</span>
    </a>
  </nav>
  <h1 class="breadcrumb-title">Services</h1>
</header>
```

## Styles

| Klasse | Darstellung |
| --- | --- |
| `style-minimal` | Rahmenloser Pfad in Inhaltsbreite. |
| `style-soft-band` | Sanftes Markenband mit Haus-Icon; Include-Default. |
| `style-segments` | Verbundene, umbrechbare Segmente. |
| `style-page-heading` | Vollständiger Pfad über dem Seitentitel. |
| `style-back-link` | Elternlink und Seitentitel; Desktop nebeneinander. |

Es gilt genau eine `style-*`-Klasse. Der bisherige `style-default` gehört
zum separaten Bild-/Titel-Header und wird hier nicht zusätzlich gesetzt.
Der Styler erkennt den eigenständigen Frame `header#header-breadcrumbs`.
Gespeicherte Auswahlen im URL-Parameter `nte-styles` können den
Include-Default übersteuern.

## Mobile und Accessibility

Die Basis verwendet die normale Textgröße, umbrechbare Ebenen und
mindestens `2.75rem` hohe Links. Ohne Modusklasse bleibt sie mobil;
`is-desktop` verkleinert die Pfadschrift auf den vorhandenen Small-Token.
Es gibt keine neuen Breakpoints, Media Queries oder Resize-Listener.

`breadcrumb-title`, `breadcrumb-back` und `breadcrumb-home` werden
nur in den passenden Styles angezeigt. `display: none` entfernt die
inaktiven Alternativen aus der Bedienung und dem Accessibility Tree.
Die aktuelle Seite ist unverlinkt; Trenner und Icons sind dekorativ.
Lange Labels bleiben vollständig und dürfen innerhalb einer Ebene umbrechen.

## Linkauflösung

Der Rücklink verwendet den letzten tatsächlich gefundenen Vorfahren,
sonst die Startseite; fehlende Zwischenebenen erzeugen keine Links.
Auf der Startseite wird kein Rücklink auf dieselbe Seite ausgegeben.
Vorfahren mit derselben URL wie die aktuelle Seite werden übersprungen.
Der bereits aufgelöste `brand_url` wird nicht erneut mit `relative_url`
bearbeitet. Labels werden erst bei der HTML-Ausgabe escaped.
