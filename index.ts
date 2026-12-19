import "@trunkjs/loader";
import "@trunkjs/content-pane";
import "@trunkjs/responsive";



// Registriert die im Theme verwendeten Web Components; die gemeinsame Sass-API liegt in theme/index.scss.
import "@nextrap/nte-navbar";
import "@nextrap/nte-nav";
import "@nextrap/nte-burger";
import "@nextrap/nte-offcanvas";
import "@nextrap/nte-feedback";
import "@trunkjs/element-relocator";
import "@trunkjs/form";
import "@nextrap/nte-input";
import "@nextrap/nte-card";
import "@nextrap/nte-downloads";
import "@nextrap/nte-image";
import "@nextrap/nte-icon";

// Registriert projektspezifische Custom Elements für den zentralen Theme-Entry.
import "./src/elements/progress-bar";
import "./src/elements/leuffen-table-highlighter";

import "@micx/lib-js";
import "@leuffen/announcements";

// Registriert die Layout- und Inhaltskomponenten, die Theme-Seiten direkt verwenden.
import "@nextrap/ntl-2col";
import "@nextrap/ntl-columns";
import "@nextrap/ntl-hero";
import "@nextrap/ntl-image-gallery";
import "@nextrap/nte-share-btn";
import "@nextrap/nte-slider";
import "@nextrap/ntl-card-row";
import "@nextrap/ntl-card-grid";
import "@nextrap/nte-accordion";
import "@nextrap/nte-consent-blocker";
//import "@nextrap/ntl-footer";
import "@nextrap/nte-parallax-bg";



// Hält den Abschluss des zentralen Komponenten-Entrys für künftige allgemeine Features sichtbar.

