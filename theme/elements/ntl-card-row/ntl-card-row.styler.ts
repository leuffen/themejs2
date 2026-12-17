import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Die Reihe steuert das Raster und den mobilen Flow. Einzelkarten haben eigene Optionen.
const discover: DiscoverElement = element => {
  if (!element.matches("ntl-card-row")) return undefined;

  const variables: `--${string}`[] = [
    "--breakpoint", "--container-width", "--gutter-y", "--region-gap", "--row-inner-padding",
    "--container-background", "--container-border", "--container-border-radius",
  ];
  if (!element.matches('[mode="mobile"]')) {
    variables.push("--cols", "--gutter-x", "--min-width", "--max-width");
  }
  if (element.matches(".with-horizontal-flow")) {
    variables.push("--visible-cols-mobile", "--horizontal-flow-gap", "--horizontal-flow-snap");
  }

  const cards: `--${string}`[] = ["--card-background", "--card-border", "--card-radius", "--card-shadow"];
  if (element.querySelector(':scope > nte-card:is([data-card-regions~="image"], :has(> [slot="image"]))')) {
    cards.unshift("--card-image-aspect-ratio");
  }

  return {
    label: "ntl-card-row",
    modifiers: element.matches(".style-footer")
      ? ["with-horizontal-flow"] : ["with-horizontal-flow", "footer-separators"],
    variables,
    suggestions: { "--card-image-aspect-ratio": ["1 / 1", "4 / 3", "3 / 2", "16 / 9"] },
    styles: {
      "style-default": {
        variables: cards,
        modifiers: ["default-content-only", "default-separated", "default-featured"],
      },
      "style-ribbon": {
        modifiers: ["ribbon-dark", "ribbon-content-only", "ribbon-overlap"],
        variables: [...cards, "--item-separator-color"],
      },
      "style-footer": {},
      "style-feature-list": {},
      "style-metrics": { modifiers: ["metrics-dark"] },
      "style-pricing": {},
      "style-stories": {},
      "style-testimonial": { modifiers: ["testimonial-dark", "testimonial-list"] },
      "style-timeline": {},
      "style-tool-gallery": {},
    },
  };
};

export default discover;
