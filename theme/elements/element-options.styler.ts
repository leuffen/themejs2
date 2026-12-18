import type { DiscoverElement, ElementStyles } from "@nextrap/nte-theme-switcher";

// Statische Optionen ohne eigene Kontextlogik. Nur den jeweiligen Host auswählen.
type Options = Omit<ElementStyles, "label"> & {
  exclusiveModifiers?: readonly (readonly string[])[];
};

const options: Record<string, Options> = {
  "table": {
    styles: {
      "style-default": {},
      "style-open-hours": {
        modifiers: ["is-compact", "with-dividers"],
        variables: ["--open-hours-cell-padding-y", "--open-hours-divider-color"],
      },
      "style-timeline": { modifiers: ["is-horizontal"] },
    },
  },
  "ul": {
    styles: {
      "style-default": {},
      "style-specialties": { modifiers: ["is-horizontal"] },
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
      "style-default": { modifiers: ["with-details-end", "with-marker-start", "with-marker-plus"] },
      "style-faq": { modifiers: ["with-details-end"] },
      "style-process": { modifiers: ["with-details-end", "with-marker-start", "with-marker-plus"] },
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
      "style-default": { modifiers: ["with-hoverlabel"] },
    },
  },
  "nte-nav": {
    exclusiveModifiers: [["is-horizontal", "is-vertical"]],
    styles: {
      "style-default": { modifiers: ["is-horizontal", "is-vertical", "is-dark", "is-compact"] },
    },
  },
  "nte-offcanvas": {
    styles: {
      "style-default": { modifiers: ["is-full-width"] },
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
  if (element.matches("table.table")) return undefined;
  // Listen verwenden die vorhandene Klassen-API, ohne eine zweite Style-Familie.
  if (element.matches("ul.list")) {
    return {
      label: ".list",
      modifiers: ["list-status-plain", "list-status-circle", "list-item-tick", "list-item-cross"],
      exclusiveModifiers: [
        ["list-status-plain", "list-status-circle"],
        ["list-item-tick", "list-item-cross"],
      ],
      variables: ["--list-status-indicator-color", "--list-status-indicator-size"],
    };
  }
  const definition = options[key];
  if (!definition) return undefined;
  return { label: key, ...definition };
};

export default discover;
