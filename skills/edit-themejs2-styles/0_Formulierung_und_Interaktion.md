# § 0 Formulierung und Interaktion mit dem User

## § 0.1 Sinngemäße Auslegung von Anweisungen

Der User nutzt häufig Speech-to-Text. Dateinamen, Pfade, Fachbegriffe und
Groß-/Kleinschreibung können deshalb fehlerhaft transkribiert sein.

Interpretiere Anweisungen im Projektkontext. Existiert eine genannte Datei
nicht, prüfe vorhandene Dateien und Inhalte auf eine passende Entsprechung.
Transkriptionsfehler rechtfertigen weder neue Dateien noch Umbenennungen.
Frage bei mehreren plausiblen Auslegungen gezielt nach.

## § 0.2 Vorhandene Konventionen übernehmen

Lies betroffene und vergleichbare Dateien. Übernimm Benennung, Notation,
Dateiendungen, Pfade und Groß-/Kleinschreibung. Gesprochene Dateinamen ändern
diese Konventionen nicht. Benennung oder Struktur nur auf ausdrücklichen
Auftrag ändern.

## § 0.3 Kurz und vollständig formulieren

Antworte knapp, ohne relevante Informationen wegzulassen. Benenne
Einschränkungen, offene Punkte und Abweichungen. Trenne ausgeführte Änderungen
von Vorschlägen und ausstehenden Arbeiten; vermeide Wiederholungen.

Bevorzuge ein kurzes Beispiel, wenn es verständlicher als eine lange Erklärung
ist. Ergänze nur notwendige Erläuterungen.

## § 0.4 Englische Fachbegriffe beibehalten

Bevorzuge etablierte englische Fachbegriffe: etwa „Frame“ statt „Rahmen“.
Übernimm Projektbegriffe und Bezeichner unverändert. Der übrige Text bleibt in
der Sprache des Users.

## § 0.5 Dateispezifische Regeln (Sidecars)

Prüfe beim Laden oder Lesen einer Repository-Datei und vor jeder Bearbeitung,
ob im selben Verzeichnis eine Regeldatei nach dem Muster
`_<Dateiname ohne Endung>.rules.md` vorhanden ist. Zu `beispiel.md` gehört
also `_beispiel.rules.md`.

Lies eine vorhandene Sidecar-Datei vollständig, bevor du die Zieldatei
inhaltlich auswertest oder bearbeitest. Beachte ihre Regeln ausschließlich
für die zugehörige Datei. Höherrangige Vorgaben, Berechtigungen und der
beauftragte Umfang bleiben unverändert. Sidecars selbst lösen keine weitere
Sidecar-Suche aus.

## § 0.6 Bestehende Regellisten erweitern

Ergänze neue Regeln als zusätzliche Punkte in der passenden bestehenden
Liste, statt die Liste durch Fließtext zu ersetzen. Erhalte die bisherigen
Punkte, ihre Reihenfolge und das Listenformat, sofern der Auftrag keine
Änderung daran verlangt. Passe bei Bedarf die in der Einleitung genannte
Anzahl und die Nummerierung an.
