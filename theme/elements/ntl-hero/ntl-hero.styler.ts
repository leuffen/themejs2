import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Die fünf Styles entsprechen den Mixins in ntl-hero.scss. Slots bleiben unverändert.
const discover: DiscoverElement = element => {
  if (!element.matches("ntl-hero")) return undefined;

  return {
    label: "ntl-hero",
    variables: ["--breakpoint", "--min-height", "--max-height", "--container-width"],
    styles: {
      "style-default": {
        modifiers: ["default-box-overlay"],
        variables: ["--bg-color"],
      },
      "style-image-text": {
        modifiers: ["image-text-glass", "image-text-overlap", "image-text-compact"],
        variables: ["--top-offset"],
      },
      "style-editorial": { variables: ["--bg-color"] },
      "style-campaign": { variables: ["--nt-container-gutter"] },
      "style-dommer": { modifiers: ["dommer-home", "dommer-inner"] },
    },
  };
};

export default discover;
