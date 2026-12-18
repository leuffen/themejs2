const discover = (element) => {
  if (!element.matches("ntl-2col")) return void 0;
  return {
    label: "ntl-2col",
    modifiers: [
      "reverse",
      "reverse-desktop",
      "reverse-mobile",
      "breakout-start",
      "breakout-end",
      "with-justify-top",
      "with-justify-center",
      "with-justify-bottom",
      "with-main-sticky-top"
    ],
    variables: [
      "--cols",
      "--breakpoint",
      "--container-width",
      "--gap",
      "--gap-mobile",
      "--inner-padding",
      "--main-sticky-top",
      "--border",
      "--border-radius"
    ],
    styles: {
      "style-default": {
        modifiers: [
          "default-open",
          "default-framed",
          "default-featured",
          "default-primary",
          "default-text-first"
        ]
      },
      "style-card": {},
      "style-cta": {},
      "style-faq": {},
      "style-feature": { modifiers: ["surface-secondary"] },
      "style-feature-grid": {},
      "style-form": {},
      "style-hero": {},
      "style-logo-cloud": {},
      "style-saas-hero": {},
      "style-step": {},
      "style-subpage-lead": {},
      "style-subscribe": {},
      "style-testimonial": {
        modifiers: ["testimonial-portrait"],
        variables: ["--testimonial-image-size", "--testimonial-image-size-mobile"]
      },
      "style-video": {}
    }
  };
};
export {
  discover as default
};
//# sourceMappingURL=ntl-2col.styler-eCOu7U6L.js.map
