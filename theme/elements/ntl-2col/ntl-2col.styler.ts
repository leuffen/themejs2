import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Alle Kompositionen verwenden die gleiche Nextrap-Basis für Spalten und Ausrichtung.
const discover: DiscoverElement = element => {
  if (!element.matches("ntl-2col")) return undefined;

  return {
    label: "ntl-2col",
    exclusiveModifiers: [
      ["is-reversed", "is-reversed-desktop", "is-reversed-mobile"],
      ["with-breakout-start", "with-breakout-end"],
      ["is-aligned-top", "is-centered", "is-aligned-bottom"],
      ["is-open", "with-frame", "is-featured", "is-primary"],
    ],
    modifiers: [
      "is-reversed", "is-reversed-desktop", "is-reversed-mobile", "with-breakout-start", "with-breakout-end",
      "is-aligned-top", "is-centered", "is-aligned-bottom", "with-main-sticky-top",
    ],
    variables: [
      "--cols", "--breakpoint", "--container-width", "--gap", "--gap-mobile",
      "--inner-padding", "--border", "--border-radius",
      ...(element.matches(".with-main-sticky-top") ? ["--main-sticky-top"] as const : []),
    ],
    styles: {
      "style-default": {
        variables: ["--background", "--wrapper-shadow", "--aside-aspect-ratio", "--aside-aspect-ratio-mobile"],
        modifiers: [
          "is-open", "with-frame", "is-featured", "is-primary",
          ...(element.querySelector(':scope > p[slot="aside"].auto') ? ["is-text-first"] : []),
        ],
      },
      "style-card": {},
      "style-cta": {},
      "style-faq": {},
      "style-feature": { modifiers: ["is-secondary"] },
      "style-feature-grid": {},
      "style-form": {},
      "style-hero": {},
      "style-logo-cloud": {},
      "style-saas-hero": {},
      "style-step": {},
      "style-subpage-lead": {},
      "style-subscribe": {},
      "style-testimonial": {
        modifiers: ["with-portrait"],
        variables: ["--testimonial-image-size", "--testimonial-image-size-mobile"],
      },
      "style-video": {},
    },
  };
};

export default discover;
