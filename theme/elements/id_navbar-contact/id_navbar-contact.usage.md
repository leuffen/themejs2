---
description: Eigenständige Kontaktleiste mit fünf Styles, optionaler Anfahrt und Terminbuchung.
---

# Kontaktleiste

Die vorhandene `nte-navbar-line` erhält die feste Frame-ID `navbar-contact`.
Der Frame liegt innerhalb einer `nte-navbar`; die Hauptnavigation und die
Meldungsleiste besitzen eigene Styles. ThemeJS2 und der bestehende
`tj-responsive`-Wrapper müssen geladen sein.

## Styles

| Klasse | Darstellung |
| --- | --- |
| `style-soft-band` | Sanftes Band mit Kontaktwerten und runden Icons. |
| `style-minimal` | Kompakte Textlinks mit unterer Trennlinie; Standard im Medic-Include. |
| `style-overview` | Kontaktgruppen mit Straße und Ort in getrennten Zeilen. |
| `style-split` | Buchung als eigener Abschnitt über die gesamte Zeilenhöhe. |
| `style-chips` | Kompakte Aktionsgruppe am rechten Rand. |

Pro Frame genau eine dieser Klassen setzen. Der Element-Styler erkennt
`nte-navbar-line#navbar-contact` und bietet dieselben fünf Styles an.

## Responsive und Scrollen

Nur die Textgruppen `.contact-copy` tragen `-xl:d-none`: Unter 1200 px
blendet TrunkJS Label und Kontaktdaten aus. Telefon und Anfahrt bleiben als
Iconlinks sichtbar und über `aria-label` benannt. Ab 1200 px erscheinen
die Texte; `xl:is-desktop` aktiviert die zusätzliche Desktop-Geometrie.
Der Terminbutton bleibt sichtbar und kann bei wenig Platz umbrechen.

`with-collapse-on-scroll` nutzt unverändert die vorhandene Navbar-Logik.
Die Höhe wird ausschließlich über die öffentliche Variable `--height`
gesetzt; der Host erhält weder Mindesthöhe noch äußeres Padding oder Border.
Bei längeren Kontaktdaten oder größerer Typografie kann `--height` an der
Instanz angepasst werden.

## Daten und Links

Das Medic-Include verwendet weiterhin `location.phone1`,
`location.phone1_text`, `location.map_link`, `location.street`,
`location.zip` und `location.city`. Die Anfahrt wird nur ausgegeben, wenn
`map_link` und `street` gefüllt sind. Der Terminlink bleibt beim gemeinsamen
Redirect und berücksichtigt über `relative_url` eine konfigurierte Baseurl.

## Beispiel

Vollständiger Ausschnitt für die Kontaktzeile eines Jekyll-Frames. In einer
bestehenden Navbar nur die Kontaktzeile einsetzen; den vorhandenen
`tj-responsive`-Wrapper und die Hauptnavigation weiterverwenden.

```html
<tj-responsive>
  {% assign location = site.data.general.standorte.default %}
  <nte-navbar class="is-sticky">
    {% comment %}Sanftes Band als Standard; mobil bleiben die Kontakticons sichtbar.{% endcomment %}
    <nte-navbar-line id="navbar-contact"
                     class="style-minimal with-collapse-on-scroll xl:is-desktop">
      <a slot="start" href="tel:{{ location.phone1 | escape }}"
         class="contact-phone"
         aria-label="Praxis anrufen: {{ location.phone1_text | default: location.phone1 | escape }}">
        <nte-icon class="contact-icon bi bi-telephone" aria-hidden="true"></nte-icon>
        <span class="contact-copy -xl:d-none">
          <span class="contact-label">Telefon</span>
          <span class="contact-value">{{ location.phone1_text | default: location.phone1 | escape }}</span>
        </span>
      </a>
      <a slot="start" href="mailto:{{ location.email | escape }}" class="d-none">
        <nte-icon class="bi bi-envelope" aria-hidden="true"></nte-icon> {{ location.email | escape }}
      </a>
      {% if location.map_link != blank and location.street != blank %}
      <a slot="start" href="{{ location.map_link | escape }}"
         class="contact-location"
         target="_blank" rel="noopener" aria-label="Anfahrt zur Praxis">
        <nte-icon class="contact-icon bi bi-geo-alt" aria-hidden="true"></nte-icon>
        <span class="contact-copy -xl:d-none">
          <span class="contact-label">Anfahrt</span>
          <span class="contact-value">
            <span class="contact-street">{{ location.street | escape }}</span>
            <span class="contact-city">{{ location.zip | escape }} {{ location.city | escape }}</span>
          </span>
        </span>
      </a>
      {% endif %}
      <a slot="end" href="{{ '/misc/termin-redirect.html' | relative_url }}"
         class="contact-booking btn btn-primary btn-sm">
        <nte-icon class="bi bi-calendar-check" aria-hidden="true"></nte-icon> Termin online buchen
      </a>
    </nte-navbar-line>
  </nte-navbar>
</tj-responsive>
```
