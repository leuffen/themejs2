import type { DiscoverElement, ElementStyles } from "@nextrap/nte-theme-switcher";

// Statische Optionen ohne eigene Kontextlogik. Nur den jeweiligen Host auswählen.
type Options = Omit<ElementStyles, "label"> & {
  exclusiveModifiers?: readonly (readonly string[])[];
};

const options: Record<string, Options> = {
  "#header": {
    styles: {
      "style-default": {},
    },
  },
  "table": {
    styles: {
      "style-default": {},
      "style-open-hours": { modifiers: ["open-hours-compact", "open-hours-dividers"] },
      "style-timeline": { modifiers: ["timeline-horizontal"] },
    },
  },
  "ul": {
    styles: {
      "style-default": {},
      "style-specialties": { modifiers: ["specialties-horizontal"] },
    },
  },
  "leuffen-announcements": {
    styles: {
      "style-banner": {},
      "style-default": {},
      "style-single-line": {},
      "style-full-output-box": {},
    },
  },
  ".leuffen-footer": {
    styles: {
      "style-light": {},
      "style-dark": {},
    },
  },
  "nte-accordion-item": {
    styles: {
      "style-summary-end": {},
    },
  },
  "nte-accordion": {
    styles: {
      "style-default": { modifiers: ["details-end", "marker-start", "marker-plus"] },
      "style-faq": { modifiers: ["details-end"] },
      "style-process": { modifiers: ["details-end", "marker-start", "marker-plus"] },
    },
  },
  "nte-consent-blocker": {
    styles: {
      "style-default": {},
    },
  },
  "nte-download": {
    styles: {
      "style-default": {},
      "style-card": {},
      "style-preview": {},
      "style-featured": {},
    },
  },
  "nte-downloads": {
    styles: {
      "style-default": {},
      "style-cards": {},
      "style-preview": {},
      "style-featured": {},
    },
  },
  "nte-input": {
    styles: {
      "style-default": { modifiers: ["hoverlabel"] },
    },
  },
  "nte-nav": {
    exclusiveModifiers: [["nav-horizontal", "nav-vertical"]],
    styles: {
      "style-default": { modifiers: ["nav-horizontal", "nav-vertical", "default-dark", "default-compact"] },
    },
  },
  "nte-offcanvas": {
    styles: {
      "style-default": { modifiers: ["default-full-width"] },
    },
  },
  "nte-slider": {
    styles: {
      "style-editorial": {},
    },
  },
  "ntl-card-grid": {
    styles: {
      "style-default": {},
    },
  },
  "ntl-columns": {
    styles: {
      "style-default": {},
    },
  },
  "ntl-image-gallery": {
    modifiers: ["with-zoom", "with-motion", "with-grayscale", "with-lightbox"],
    styles: {
      "style-default": {},
      "style-masonry": {},
      "style-bento": {},
      "style-justified": {},
    },
  },
  "tj-content-pane": {
    styles: {
      "style-default": {},
    },
  },
};

const discover: DiscoverElement = element => {
  const key = element.matches("header#header") ? "#header"
    : element.matches(".leuffen-footer") ? ".leuffen-footer" : element.localName;
  if (!Object.hasOwn(options, key)) return undefined;
  if (element.matches("ul.list, table.table")) return undefined;
  const definition = options[key];
  if (!definition) return undefined;
  const styles = definition.styles ?? {};
  const names = Object.keys(styles);
  // Kein Panel für ein Element ohne veränderbare Optionen.
  if (names.length === 1 && element.classList.contains(names[0]!) &&
      !styles[names[0]!]?.modifiers?.length && !definition.modifiers?.length) return undefined;
  return { label: key, ...definition };
};

export default discover;
