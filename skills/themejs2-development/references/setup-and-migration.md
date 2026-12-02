# Setup und Migration

## Gemeinsame API

```scss
@use "@leuffen/themejs2" as themejs;
:where(:root) {
  @include themejs.theme();
}
```

In Jekyll setzt `theme_profile: raven` die Body-Klasse; `layout:` wählt
unabhängig den Frame. Beispiele: `variant-osman`, `variant-mueller`,
`variant-raven`, `variant-epraxis`, `variant-unify`, `variant-dommer`.
Ohne Variant gilt die gemeinsame Basis. Nutze die tatsächliche Layout-Kette.

Alte Theme-Imports und `all.scss` entfallen. Consumer auf den gemeinsamen Entry
umstellen, `theme-*` durch `variant-*` ersetzen. Hero-Bildpanels verwenden
`style-image-text`, redaktionelle Heroes `style-editorial`, Kampagnen
`style-campaign`; das frühere Raven-Zweispalten-Hero heißt `style-hero`.
Weitere Zuordnungen stehen in den Element-Sidecars.

## Lokale Entwicklung

Projekt verwendet [Kickstart](https://nfra.infracamp.org/). Im Repository-Root
`kickstart` ausführen; im Container `npm install` und `kick dev`.

Release, Build und statische Auslieferung: [Framework § 7](framework/7_Repository-Entwicklung.md).

## Weitere Quellen

- [Theme-Architektur](../../../docs/_theme-architecture.md)
- [Best Practices](../../../BEST_PRACTICE.md)
- [Includes](../../../README_INCLUDES.md)
- [Demo](../../../docs/index.md)
- [XD Design EPraxis Theme](https://xd.adobe.com/view/7290d634-af00-4094-ae0f-fd4c6d63d1ab-27c3/screen/1244a5ba-fac0-4dd7-bede-fbb3413d2c11/)

## Lokale Anpassungen ohne Legacy CSS

Verwende für layoutspezifische Einzelwerte vorhandene Utility-Klassen und
Style-Attribute einschließlich der TrunkJS-Responsive-Syntax. Eine neue
wiederverwendbare Klasse benötigt eine funktionale Lücke, eine allgemein
brauchbare Funktion, nachvollziehbare Wiederverwendung und keine
unbeabsichtigten Seiteneffekte oder Abhängigkeit von der Klassenreihenfolge.
Beachte die verbindlichen [Element-Regeln](framework/2_Theme.md).
