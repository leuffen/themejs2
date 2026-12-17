import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Die gemeinsame Glasbox und die Panels einzelner Kompositionen nutzen eigene Tokens.
const discover: DiscoverElement = element => {
  const hero = element.parentElement?.closest("ntl-hero");
  if (!hero) return undefined;

  if (element.matches(".hero-box")) {
    return { label: ".hero-box", variables: ["--nt-border-radius", "--nt-space-4", "--nt-space-6"] };
  }
  if (element.matches(".box") && hero.matches(".style-image-text, .style-dommer")) {
    return { label: ".box", variables: ["--nt-primary", "--nt-text-on-primary"] };
  }
  if (element.matches(".hero-copy") && hero.matches(".style-campaign")) {
    return { label: ".hero-copy", variables: ["--nt-header", "--nt-primary"] };
  }
  return undefined;
};

export default discover;
