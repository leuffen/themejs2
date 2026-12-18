const discover = (element) => {
  if (!element.matches("nte-card")) return void 0;
  const modifiers = [
    "with-image-fullsize",
    "with-image-overlay",
    "with-image-bleed",
    "with-header-bleed",
    "with-content-bleed",
    "with-footer-bleed"
  ];
  const variables = [
    "--inner-padding",
    "--gap",
    "--background-color",
    "--border",
    "--border-radius",
    "--image-aspect-ratio",
    "--overlay-background"
  ];
  const parent = element.parentElement;
  if (parent?.matches("ntl-card-row")) {
    variables.unshift("--cols");
    modifiers.push("highlight");
    if (parent.matches(".style-default")) modifiers.push("aside");
    if (parent.matches(".style-pricing, .style-stories")) modifiers.push("is-featured");
  }
  return {
    label: "nte-card",
    modifiers,
    variables,
    styles: element.classList.contains("style-parent") ? void 0 : { "style-default": {} }
  };
};
export {
  discover as default
};
//# sourceMappingURL=nte-card.styler-C-ik2pmx.js.map
