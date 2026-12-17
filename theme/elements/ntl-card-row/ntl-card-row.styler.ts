import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Die Reihe steuert das Raster und den mobilen Flow. Einzelkarten haben eigene Optionen.
const discover: DiscoverElement = element => {
  if (!element.matches("ntl-card-row")) return undefined;

  return {
    label: "ntl-card-row",
    modifiers: ["with-horizontal-flow", "footer-separators"],
    variables: [
      "--cols", "--breakpoint", "--container-width", "--gutter-x", "--gutter-y",
      "--region-gap", "--row-inner-padding", "--min-width", "--max-width",
      "--visible-cols-mobile", "--horizontal-flow-gap", "--horizontal-flow-snap",
    ],
    styles: {
      "style-default": {
        modifiers: ["default-content-only", "default-separated", "default-featured"],
      },
      "style-ribbon": {
        modifiers: ["ribbon-dark", "ribbon-content-only", "ribbon-overlap"],
        variables: ["--item-separator-color"],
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
