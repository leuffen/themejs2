const discover = (element) => {
  if (element.matches("nte-navbar > nte-navbar-line:has(> nte-nav)")) {
    return {
      label: "nte-navbar-line (Hauptnavigation)",
      modifiers: ["with-shrink-on-scroll"],
      variables: [
        "--background",
        "--text-color",
        "--height",
        ...element.matches(".with-shrink-on-scroll") ? ["--height-scrolled"] : []
      ]
    };
  }
  if (!element.matches("nte-navbar")) return void 0;
  return {
    label: "nte-navbar",
    modifiers: [
      "with-shadow",
      "with-shadow-on-scroll",
      "with-transparent-at-top",
      "with-overlay-at-top"
    ],
    variables: [
      "--nte-navbar-position",
      "--nte-navbar-top",
      ...element.matches(".with-shadow, .with-shadow-on-scroll, .style-default") ? ["--nte-navbar-shadow"] : [],
      ...element.matches(".with-shadow-on-scroll, .with-transparent-at-top, .with-overlay-at-top") ? ["--nte-navbar-scroll-threshold"] : [],
      ...element.matches(".with-overlay-at-top") ? ["--nte-navbar-overlay-offset"] : []
    ],
    styles: {
      "style-default": {
        modifiers: ["is-sticky", "with-border", "is-dark", "with-overlay"],
        variables: ["--brand-height", "--nte-navbar-background", "--nte-navbar-background-at-top"]
      },
      "style-business": {}
    }
  };
};
export {
  discover as default
};
//# sourceMappingURL=nte-navbar.styler-CwTdZ8aR.js.map
