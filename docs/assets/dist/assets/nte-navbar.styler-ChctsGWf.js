const discover = (element) => {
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
      "--nte-navbar-shadow",
      "--nte-navbar-scroll-threshold",
      "--nte-navbar-overlay-offset"
    ],
    styles: {
      "style-default": {
        modifiers: ["default-sticky", "default-border", "default-dark", "default-overlay"],
        variables: ["--brand-height", "--nte-navbar-background"]
      },
      "style-business": {}
    }
  };
};
export {
  discover as default
};
//# sourceMappingURL=nte-navbar.styler-ChctsGWf.js.map
