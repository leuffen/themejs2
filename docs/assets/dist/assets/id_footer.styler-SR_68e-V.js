const discover = (element) => {
  if (!element.matches("footer#footer")) return void 0;
  return {
    label: "#footer",
    variables: ["--footer-background", "--footer-text-color", "--footer-border", "--footer-gap"],
    styles: {
      "style-default": {},
      "style-medic": {},
      "style-osman": {},
      "style-raven": {},
      "style-leuffen": {}
    }
  };
};
export {
  discover as default
};
//# sourceMappingURL=id_footer.styler-SR_68e-V.js.map
