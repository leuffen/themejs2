import type { DiscoverElement, ElementStyles } from "@nextrap/nte-theme-switcher";

// Statische Optionen ohne eigene Kontextlogik. Nur den jeweiligen Host auswählen.
type Options = Omit<ElementStyles, "label"> & {
  exclusiveModifiers?: readonly (readonly string[])[];
};

const options: Record<string, Options> = {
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
      "style-default": {},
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
  "ntl-image-gallery": {
    modifiers: ["with-zoom", "with-motion", "with-grayscale", "with-lightbox"],
    styles: {
      "style-default": {},
      "style-masonry": {},
      "style-bento": {},
      "style-justified": {},
    },
  },
};

const discover: DiscoverElement = element => {
  const key = element.matches("header#header") ? "#header"
    : element.matches(".leuffen-footer") ? ".leuffen-footer" : element.localName;
  if (!Object.prototype.hasOwnProperty.call(options, key)) return undefined;
  if (element.matches("ul.list, table.table")) return undefined;
  const definition = options[key];
  if (!definition) return undefined;
  return { label: key, ...definition };
};

export default discover;
