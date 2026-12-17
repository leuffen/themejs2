import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Alle Kompositionen verwenden die gleiche Nextrap-Basis für Spalten und Ausrichtung.
const discover: DiscoverElement = element => {
  if (!element.matches("ntl-2col")) return undefined;

  return {
    label: "ntl-2col",
    exclusiveModifiers: [
      ["reverse", "reverse-desktop", "reverse-mobile"],
      ["breakout-start", "breakout-end"],
      ["with-justify-top", "with-justify-center", "with-justify-bottom"],
      ["default-open", "default-framed", "default-featured", "default-primary"],
    ],
    modifiers: [
      "reverse", "reverse-desktop", "reverse-mobile", "breakout-start", "breakout-end",
      "with-justify-top", "with-justify-center", "with-justify-bottom", "with-main-sticky-top",
    ],
    variables: [
      "--cols", "--breakpoint", "--container-width", "--gap", "--gap-mobile",
      "--inner-padding", "--border", "--border-radius",
      ...(element.matches(".with-main-sticky-top") ? ["--main-sticky-top"] as const : []),
    ],
    styles: {
      "style-default": {
        variables: ["--background", "--wrapper-shadow"],
        modifiers: [
          "default-open", "default-framed", "default-featured", "default-primary",
          ...(element.querySelector(':scope > p[slot="aside"].auto') ? ["default-text-first"] : []),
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
