
// Bündelt die globalen Theme-Styles ohne Website-Anpassungen für die Vorschau.
import "./leuffen-tjs2.scss";
import "@leuffen/themejs2";

// Registriert den Profile Switcher ausschließlich für die Demo.
import "@nextrap/nte-theme-switcher";

// Registriert das Spaltenlayout für die Demo über den verlinkten Paket-Entrypoint.
import "@nextrap/ntl-columns";

// Registriert die Icons der Demo; die Glyphenschrift lädt die Komponente bei Bedarf.
import "@nextrap/nte-icon";

// Aktiviert die Formmailer-Erweiterung nur für die Präsentationsseiten, nicht für das Theme global.
import "@leuffen/themejs2/functions/formmailer";


