const discover = (element) => {
  if (element.matches("ntl-hero .hero-button-bar")) {
    return { label: ".hero-button-bar", modifiers: ["desktop"], variables: ["--nt-space-3"] };
  }
  if (element.matches("ntl-hero .hero-button-bar > p > .btn")) {
    return {
      label: ".btn",
      variables: ["--btn-bg", "--btn-txt", "--nt-btn-padding-y", "--nt-border-radius"]
    };
  }
  if (element.matches("ntl-hero .hero-button-bar > p > .btn > nte-icon")) {
    return { label: "nte-icon", variables: ["--nte-icon-size"] };
  }
  return void 0;
};
export {
  discover as default
};
//# sourceMappingURL=hero-button-bar.styler-B7XMo7QR.js.map
