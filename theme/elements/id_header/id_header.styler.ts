import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Bietet die Breadcrumb-Kompositionen nur am passenden Website-Header an.
const discover: DiscoverElement = element => {
  if (!element.matches("header#header") ||
      !element.querySelector(":scope > nav.breadcrumbs")) return undefined;

  return {
    label: "#header · Breadcrumbs",
    styles: {
      "style-minimal": {},
      "style-soft-band": {},
      "style-segments": {},
      "style-page-heading": {},
      "style-back-link": {},
    },
  };
};

export default discover;
