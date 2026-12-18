---
description: Breadcrumb im Seitenkopf.
---

# Breadcrumb im Seitenkopf

Der vollständige Pfad steht über der H1 aus `page.title`.

Für Serviceübersichten und Leistungsdetailseiten mit eigener Titelhierarchie.

## Verwendung

Im [vollständigen Breadcrumb-Beispiel](_breadcrumbs.usage.md) die Klasse
`style-soft-band` auf dem vorhandenen `header#header-breadcrumbs` durch
`style-page-heading` ersetzen; alle Strukturklassen und Inhalte beibehalten.

Mobil verwendet der Titel `--nt-fs-h2`, ab `lg:is-desktop` den Token `--nt-fs-h1`.

Der Pfad nutzt weiterhin `nav_title → short_title → title`; die H1 zeigt den vollständigen Seitentitel.

Der Element-Styler bietet diesen Style am Breadcrumb-Header an.
Keine zusätzlichen Modifier oder CSS-Variablen erforderlich.
