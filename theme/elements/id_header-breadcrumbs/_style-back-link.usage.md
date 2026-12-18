---
description: Rücklink mit Seitentitel.
---

# Rücklink mit Seitentitel

Ersetzt die sichtbare Pfadliste durch den Link zur vorhandenen Elternseite und eine H1.

Für kurze Formularpfade und tiefe Detailseiten mit direktem Rückweg.

## Verwendung

Im [vollständigen Breadcrumb-Beispiel](_breadcrumbs.usage.md) die Klasse
`style-soft-band` auf dem vorhandenen `header#header-breadcrumbs` durch
`style-back-link` ersetzen; alle Strukturklassen und Inhalte beibehalten.

Mobil stehen Link und Titel untereinander; ab `lg:is-desktop` nebeneinander, mit kompakterem Titel.

Der Link verwendet die Seitenhierarchie, niemals `history.back()`.

Der Element-Styler bietet diesen Style am Breadcrumb-Header an.
Keine zusätzlichen Modifier oder CSS-Variablen erforderlich.
