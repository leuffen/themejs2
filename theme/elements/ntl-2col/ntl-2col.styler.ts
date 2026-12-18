import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Alle Kompositionen verwenden die gleiche Nextrap-Basis für Spalten und Ausrichtung.
const discover: DiscoverElement = element => {
  if (element.matches('ntl-2col.style-flowline > nte-icon:not([slot]), ntl-2col.style-flowline > nte-icon[slot=""]')) {
    return { label: "nte-icon", variables: ["--nte-icon-size", "--nt-primary"] };
  }
  if (!element.matches("ntl-2col")) return undefined;
  const flowline = element.matches(".style-flowline");
  const mobile = element.matches(
    ".is-mobile, :not(.is-tablet, .is-desktop, [mode='tablet'], [mode='desktop'])",
  );

  return {
    label: "ntl-2col",
    exclusiveModifiers: flowline ? [] : [
      ["is-reversed", "is-reversed-desktop", "is-reversed-mobile"],
      ["with-breakout-start", "with-breakout-end"],
      ["is-aligned-top", "is-centered", "is-aligned-bottom"],
      ["is-open", "with-frame", "is-featured", "is-primary"],
    ],
    modifiers: flowline ? [] : [
      "is-reversed", "is-reversed-desktop", "is-reversed-mobile", "with-breakout-start", "with-breakout-end",
      "is-aligned-top", "is-centered", "is-aligned-bottom", "with-main-sticky-top",
    ],
    variables: flowline ? [
      "--breakpoint", "--gap", "--inner-padding", "--border", "--border-radius",
      ...(!mobile ? ["--container-width"] as const : []),
    ] : [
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
      "style-flowline": { variables: ["--background"] },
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
