import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Die gemeinsame Glasbox und die Panels einzelner Kompositionen nutzen eigene Tokens.
const discover: DiscoverElement = element => {
  const hero = element.parentElement;
  if (!hero?.matches("ntl-hero")) return undefined;

  if (element.matches(".hero-box, ntl-hero.style-dommer > .box")) {
    return {
      label: ".hero-box",
      variables: [
        "--hero-box-background", "--hero-box-color", "--hero-box-border", "--hero-box-shadow",
        "--hero-box-radius", "--hero-box-width", "--hero-box-padding",
      ],
    };
  }
  if (element.matches(".box") && hero.matches(".style-image-text")) {
    return { label: ".box", variables: ["--nt-primary", "--nt-text-on-primary"] };
  }
  if (element.matches(".hero-copy") && hero.matches(".style-campaign")) {
    return { label: ".hero-copy", variables: ["--nt-header", "--nt-primary"] };
  }
  return undefined;
};

export default discover;
