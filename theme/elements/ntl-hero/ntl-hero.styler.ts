import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Die gestapelte Box wächst mit ihrem Inhalt und hat keine Viewport-Höhe.
const discover: DiscoverElement = element => {
  if (!element.matches("ntl-hero")) return undefined;

  const background = element.querySelector(':scope > [slot="bg"]');
  const box = element.querySelector(":scope > .hero-box");
  const stacked = box && (!background ||
    element.matches(':is([mode="mobile"], [mode="tablet"]):not(.default-box-overlay)'));
  const sizing: `--${string}`[] = ["--container-width"];
  if (!stacked) sizing.push("--min-height", "--max-height");
  if (background) sizing.push("--bg-color");

  return {
    label: "ntl-hero",
    variables: ["--breakpoint"],
    exclusiveModifiers: [["image-text-glass", "image-text-overlap"]],
    styles: {
      "style-default": {
        modifiers: box && background ? ["default-box-overlay", "default-compact"] : [],
        variables: sizing,
      },
      "style-image-text": {
        modifiers: ["image-text-glass", "image-text-overlap", "image-text-compact"],
        variables: ["--container-width", "--top-offset"],
      },
      "style-editorial": { variables: ["--min-height", "--max-height", "--container-width", "--bg-color"] },
      "style-campaign": { variables: ["--nt-container-gutter"] },
    },
  };
};

export default discover;
