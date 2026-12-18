import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Die gleiche Button-Gruppe ist im Hero und in Inhaltskarten einstellbar.
const discover: DiscoverElement = element => {
  if (element.matches(".hero-button-bar")) {
    return { label: ".hero-button-bar", modifiers: ["is-desktop"], variables: ["--nt-space-3"] };
  }
  if (element.matches(".hero-button-bar > p > .btn")) {
    return {
      label: ".btn",
      variables: ["--btn-bg", "--btn-txt", "--nt-btn-padding-y", "--nt-border-radius"],
    };
  }
  if (element.matches(".hero-button-bar > p > .btn > nte-icon")) {
    return { label: "nte-icon", variables: ["--nte-icon-size"] };
  }
  return undefined;
};

export default discover;
