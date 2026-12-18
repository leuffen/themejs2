const discover = (element) => {
  if (element.matches('nte-card > nte-icon[slot="header"]')) {
    return { label: "nte-icon", variables: ["--nte-icon-size"] };
  }
  if (!element.matches("nte-card")) return void 0;
  const modifiers = [
    "is-highlighted",
    "with-image-background",
    "aside",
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
    "--border-radius"
  ];
  const parent = element.parentElement;
  const hasImage = element.matches('[data-card-regions~="image"], :has(> [slot="image"])');
  const imageBackground = element.classList.contains("with-image-background");
  if (imageBackground) modifiers.splice(modifiers.indexOf("with-image-bleed"), 1);
  if (hasImage && !imageBackground && !parent?.matches("ntl-card-row.style-stories")) {
    variables.push("--image-aspect-ratio");
  }
  if (imageBackground || hasImage && element.matches(".with-image-overlay")) {
    variables.push("--overlay-background");
  }
  if (imageBackground) variables.push("--nt-text");
  if (element.matches(".style-default") || parent?.matches("ntl-card-grid.style-default, ntl-card-row:is(.style-default, .style-ribbon, .style-pricing)")) {
    variables.push("--card-shadow");
  }
  if (parent?.matches("ntl-card-row")) {
    if (!parent.matches('[mode="mobile"]')) variables.unshift("--cols");
    if (parent.matches(".style-pricing, .style-stories")) modifiers.push("is-featured");
  }
  return {
    label: "nte-card",
    suggestions: { "--image-aspect-ratio": ["1 / 1", "4 / 3", "3 / 2", "16 / 9"] },
    modifiers,
    exclusiveModifiers: [
      ["with-image-background", "with-image-overlay"],
      ["with-image-background", "with-image-fullsize"],
      ["with-image-background", "with-image-bleed"]
    ],
    variables,
    styles: element.classList.contains("style-parent") ? void 0 : { "style-default": {} }
  };
};
export {
  discover as default
};
//# sourceMappingURL=nte-card.styler-AJPHIb2v.js.map
