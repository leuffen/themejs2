import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Bietet die Breadcrumb-Kompositionen am eigenständigen Breadcrumb-Frame an.
const discover: DiscoverElement = element => {
  if (!element.matches("header#header-breadcrumbs")) return undefined;

  return {
    label: "#header-breadcrumbs",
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
