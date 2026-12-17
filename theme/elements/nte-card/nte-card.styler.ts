import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Die Reihe legt die Komposition fest. Ihre erzeugten Cards behalten style-parent.
const discover: DiscoverElement = element => {
  if (!element.matches("nte-card")) return undefined;

  const modifiers = [
    "with-image-fullsize", "with-image-overlay", "with-image-bleed",
    "with-header-bleed", "with-content-bleed", "with-footer-bleed",
  ];
  const variables: `--${string}`[] = [
    "--inner-padding", "--gap", "--background-color", "--border", "--border-radius",
    "--image-aspect-ratio", "--overlay-background",
  ];

  // Nur direkte Kinder können Breite und Hervorhebung ihrer Reihe überschreiben.
  const parent = element.parentElement;
  if (parent?.matches("ntl-card-row")) {
    variables.unshift("--cols");
    modifiers.push("highlight");
    if (parent.matches(".style-default")) modifiers.push("aside");
    if (parent.matches(".style-pricing, .style-stories")) modifiers.push("is-featured");
  }

  return {
    label: "nte-card",
    modifiers,
    variables,
    styles: element.classList.contains("style-parent") ? undefined : { "style-default": {} },
  };
};

export default discover;
