/// <reference types="vite/client" />

// Bündelt die globalen Theme-Styles ohne Website-Anpassungen für die Vorschau.
import "./leuffen-tjs2.scss";
import "@leuffen/themejs2";

// Registriert Profilwahl und Element-Styler ausschließlich für die Demo.
import "@nextrap/nte-theme-switcher";
import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Registriert das Spaltenlayout für die Demo über den verlinkten Paket-Entrypoint.
import "@nextrap/ntl-columns";

// Registriert die Icons der Demo; die Glyphenschrift lädt die Komponente bei Bedarf.
import "@nextrap/nte-icon";

// Aktiviert die Formmailer-Erweiterung nur für die Präsentationsseiten, nicht für das Theme global.
import "@leuffen/themejs2/functions/formmailer";
import "@leuffen/themejs2/functions/terminplanung";

// Nur der im HTML eingesetzte Styler fordert die Definitionen an.
window.elementStylerLoader = () =>
  import.meta.glob<{ default: DiscoverElement }>("../../theme/elements/**/*.styler.ts");
