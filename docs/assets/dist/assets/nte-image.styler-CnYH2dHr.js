const discover = (element) => {
  if (!element.matches("nte-image")) return void 0;
  return {
    label: "nte-image",
    modifiers: element.matches(".slideshow") ? ["with-zoom-pan", "no-indicators"] : ["with-zoom-pan"],
    variables: element.matches(".with-zoom-pan") ? ["--zoom-pan-duration"] : [],
    suggestions: { "--zoom-pan-duration": ["5s", "8s", "12s"] }
  };
};
export {
  discover as default
};
//# sourceMappingURL=nte-image.styler-CnYH2dHr.js.map
