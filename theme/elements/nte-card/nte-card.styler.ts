import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Die Reihe legt die Komposition fest. Ihre erzeugten Cards behalten style-parent.
const discover: DiscoverElement = element => {
  if (element.matches('nte-card > nte-icon[slot="header"]')) {
    return { label: "nte-icon", variables: ["--nte-icon-size"] };
  }
  if (!element.matches("nte-card")) return undefined;

  const modifiers = [
    "with-image-fullsize", "with-image-overlay", "with-image-bleed",
    "with-header-bleed", "with-content-bleed", "with-footer-bleed",
  ];
  const variables: `--${string}`[] = [
    "--inner-padding", "--gap", "--background-color", "--border", "--border-radius",
  ];

  // Nur direkte Kinder können Breite und Hervorhebung ihrer Reihe überschreiben.
  const parent = element.parentElement;
  const hasImage = element.matches('[data-card-regions~="image"], :has(> [slot="image"])');
  const supportsImageBackground = element.matches(".style-default") ||
    !!parent?.matches("ntl-card-row.style-default:not(.is-featured)");
  const imageBackground = supportsImageBackground &&
    element.classList.contains("with-image-background");
  if (supportsImageBackground) modifiers.push("with-image-background");
  if (imageBackground) modifiers.splice(modifiers.indexOf("with-image-bleed"), 1);
  if (hasImage && !imageBackground && !parent?.matches("ntl-card-row.style-stories")) {
    variables.push("--image-aspect-ratio");
  }
  if (imageBackground || (hasImage && element.matches(".with-image-overlay"))) {
    variables.push("--overlay-background");
  }
  if (imageBackground) variables.push("--nt-text");
  if (element.matches(".style-default") ||
      parent?.matches("ntl-card-grid.style-default, ntl-card-row:is(.style-default, .style-ribbon, .style-pricing)")) {
    variables.push("--card-shadow");
  }
  if (parent?.matches("ntl-card-row")) {
    if (!parent.matches('[mode="mobile"]')) variables.unshift("--cols");
    modifiers.push("is-highlighted");
    if (parent.matches(".style-default")) modifiers.push("aside");
    if (parent.matches(".style-pricing, .style-stories")) modifiers.push("is-featured");
  }

  return {
    label: "nte-card",
    suggestions: { "--image-aspect-ratio": ["1 / 1", "4 / 3", "3 / 2", "16 / 9"] },
    modifiers,
    exclusiveModifiers: [
      ["with-image-background", "with-image-overlay"],
      ["with-image-background", "with-image-fullsize"],
    ],
    variables,
    styles: element.classList.contains("style-parent") ? undefined : { "style-default": {} },
  };
};

export default discover;
