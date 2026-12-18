import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

const discover: DiscoverElement = element => {
  if (!element.matches("nte-image")) return undefined;

  return {
    label: "nte-image",
    modifiers: element.matches(".slideshow")
      ? ["with-zoom-pan", "no-indicators"]
      : ["with-zoom-pan"],
    variables: element.matches(".with-zoom-pan") ? ["--zoom-pan-duration"] : [],
    suggestions: { "--zoom-pan-duration": ["5s", "8s", "12s"] },
  };
};

export default discover;
