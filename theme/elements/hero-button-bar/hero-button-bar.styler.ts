import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Andere Button-Gruppen auf der Seite bleiben außerhalb der Hero-Vorschau.
const discover: DiscoverElement = element => {
  if (element.matches("ntl-hero .hero-button-bar")) {
    return { label: ".hero-button-bar", modifiers: ["is-desktop"], variables: ["--nt-space-3"] };
  }
  if (element.matches("ntl-hero .hero-button-bar > p > .btn")) {
    return {
      label: ".btn",
      variables: ["--btn-bg", "--btn-txt", "--nt-btn-padding-y", "--nt-border-radius"],
    };
  }
  if (element.matches("ntl-hero .hero-button-bar > p > .btn > nte-icon")) {
    return { label: "nte-icon", variables: ["--nte-icon-size"] };
  }
  return undefined;
};

export default discover;
