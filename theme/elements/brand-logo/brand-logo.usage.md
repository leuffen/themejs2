---
description: Gemeinsames Logo für Navbar und Ladebildschirm.
---

Das Jekyll-Fragment `fragments/logo.html` verwendet `.brand-logo-element`
für das Bildlogo und die Textvariante. In der Navbar erhält das Fragment
`href`; der Loader bindet es ohne Link ein.

```liquid
{% include fragments/logo.html href=brand_url %}
{% include fragments/logo.html fetchpriority="high" %}
```

Die Styles kommen aus dem regulären ThemeJS2-Build. Ein lokaler Logo-Import
ist nicht erforderlich, sobald die ausgelieferte Theme-CSS diese Regeln enthält.
