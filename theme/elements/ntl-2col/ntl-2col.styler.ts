import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Alle Kompositionen verwenden die gleiche Nextrap-Basis für Spalten und Ausrichtung.
const discover: DiscoverElement = element => {
  if (!element.matches("ntl-2col")) return undefined;

  return {
    label: "ntl-2col",
    modifiers: [
      "reverse", "reverse-desktop", "reverse-mobile", "breakout-start", "breakout-end",
      "with-justify-top", "with-justify-center", "with-justify-bottom", "with-main-sticky-top",
    ],
    variables: [
      "--cols", "--breakpoint", "--container-width", "--gap", "--gap-mobile",
      "--inner-padding", "--main-sticky-top", "--border", "--border-radius",
    ],
    styles: {
      "style-default": {
        modifiers: [
          "default-open", "default-framed", "default-featured", "default-primary",
          "default-text-first",
        ],
      },
      "style-card": {},
      "style-cta": {},
      "style-faq": {},
      "style-feature": { modifiers: ["surface-secondary"] },
      "style-feature-grid": {},
      "style-form": {},
      "style-hero": {},
      "style-logo-cloud": {},
      "style-saas-hero": {},
      "style-step": {},
      "style-subpage-lead": {},
      "style-subscribe": {},
      "style-testimonial": {
        modifiers: ["testimonial-portrait"],
        variables: ["--testimonial-image-size", "--testimonial-image-size-mobile"],
      },
      "style-video": {},
    },
  };
};

export default discover;
