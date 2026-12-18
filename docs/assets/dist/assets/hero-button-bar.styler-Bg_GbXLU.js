const discover = (element) => {
  if (element.matches(".hero-button-bar")) {
    return { label: ".hero-button-bar", modifiers: ["is-desktop"], variables: ["--nt-space-3"] };
  }
  if (element.matches(".hero-button-bar > p > .btn > nte-icon")) {
    return { label: "nte-icon", variables: ["--nte-icon-size"] };
  }
  return void 0;
};
export {
  discover as default
};
//# sourceMappingURL=hero-button-bar.styler-Bg_GbXLU.js.map
