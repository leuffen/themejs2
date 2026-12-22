const roles = [
  "primary",
  "accent",
  "secondary",
  "tertiary",
  "success",
  "danger",
  "warning",
  "info",
  "light",
  "dark"
];
const appearances = [
  ...roles.map((role) => `btn-${role}`),
  ...roles.map((role) => `btn-outline-${role}`),
  "btn-neutral",
  "btn-link",
  "btn-text"
];
const sizes = ["btn-sm", "btn-lg", "btn-xl", "btn-xxl"];
const discover$d = (element) => {
  if (!element.matches(".btn")) return void 0;
  const size = sizes.find((modifier) => element.classList.contains(modifier));
  return {
    label: ".btn",
    modifiers: [...appearances, ...sizes, "btn-lead", "btn-glow", "btn-glow-on-view"],
    exclusiveModifiers: [appearances, sizes],
    variables: [
      "--btn-bg",
      "--btn-bg-hover",
      "--btn-bg-active",
      "--btn-txt",
      "--nt-border-radius",
      `--nt-${size ?? "btn"}-padding-y`,
      ...element.matches(".btn-glow") ? ["--btn-glow-color", "--btn-glow-duration"] : [],
      ...element.matches(".btn-glow-on-view") ? ["--btn-glow-on-view-delay"] : []
    ]
  };
};
const btn_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$d
}, Symbol.toStringTag, { value: "Module" }));
const options = {
  "table": {
    styles: {
      "style-default": {},
      "style-open-hours": {
        modifiers: ["is-compact", "with-dividers"],
        variables: ["--open-hours-cell-padding-y", "--open-hours-divider-color"]
      },
      "style-timeline": { modifiers: ["is-horizontal"] }
    }
  },
  "ul": {
    styles: {
      "style-default": {},
      "style-specialties": { modifiers: ["is-horizontal"] }
    }
  },
  "leuffen-announcements": {
    styles: {
      "style-banner": {},
      "style-default": {},
      "style-single-line": {},
      "style-full-output-box": {}
    }
  },
  ".leuffen-footer": {
    styles: {
      "style-light": {},
      "style-dark": {}
    }
  },
  "nte-accordion-item": {
    styles: {
      "style-default": {},
      "style-summary-end": {}
    }
  },
  "nte-accordion": {
    styles: {
      "style-default": { modifiers: ["with-details-end", "with-marker-start", "with-marker-plus"] },
      "style-faq": { modifiers: ["with-details-end"] },
      "style-process": { modifiers: ["with-details-end", "with-marker-start", "with-marker-plus"] }
    }
  },
  "nte-download": {
    styles: {
      "style-default": {},
      "style-card": {},
      "style-preview": {},
      "style-featured": {}
    }
  },
  "nte-downloads": {
    styles: {
      "style-default": {},
      "style-cards": {},
      "style-preview": {},
      "style-featured": {}
    }
  },
  "nte-input": {
    styles: {
      "style-default": { modifiers: ["with-hoverlabel"] }
    }
  },
  "nte-nav": {
    exclusiveModifiers: [["is-horizontal", "is-vertical"]],
    styles: {
      "style-default": { modifiers: ["is-horizontal", "is-vertical", "is-dark", "is-compact"] }
    }
  },
  "nte-offcanvas": {
    styles: {
      "style-default": { modifiers: ["is-full-width"] }
    }
  },
  "ntl-image-gallery": {
    modifiers: ["with-zoom", "with-motion", "with-grayscale", "with-lightbox"],
    styles: {
      "style-default": {},
      "style-masonry": {},
      "style-bento": {},
      "style-justified": {}
    }
  }
};
const discover$c = (element) => {
  const key = element.matches("header#header") ? "#header" : element.matches(".leuffen-footer") ? ".leuffen-footer" : element.localName;
  if (!Object.prototype.hasOwnProperty.call(options, key)) return void 0;
  if (element.matches("table.table")) return void 0;
  if (element.matches("ul.list")) {
    return {
      label: ".list",
      modifiers: ["list-status-plain", "list-status-circle", "list-item-tick", "list-item-cross"],
      exclusiveModifiers: [
        ["list-status-plain", "list-status-circle"],
        ["list-item-tick", "list-item-cross"]
      ],
      variables: ["--list-status-indicator-color", "--list-status-indicator-size"]
    };
  }
  const definition = options[key];
  if (!definition) return void 0;
  return { label: key, ...definition };
};
const elementOptions_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$c
}, Symbol.toStringTag, { value: "Module" }));
const discover$b = (element) => {
  if (element.matches(".hero-button-bar")) {
    return { label: ".hero-button-bar", modifiers: ["is-desktop"], variables: ["--nt-space-3"] };
  }
  if (element.matches(".hero-button-bar > p > .btn > nte-icon")) {
    return { label: "nte-icon", variables: ["--nte-icon-size"] };
  }
  return void 0;
};
const heroButtonBar_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$b
}, Symbol.toStringTag, { value: "Module" }));
const discover$a = (element) => {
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
const id_footer_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$a
}, Symbol.toStringTag, { value: "Module" }));
const discover$9 = (element) => {
  if (!element.matches("header#header-breadcrumbs")) return void 0;
  return {
    label: "#header-breadcrumbs",
    styles: {
      "style-minimal": {},
      "style-soft-band": {},
      "style-segments": {},
      "style-page-heading": {},
      "style-back-link": {}
    }
  };
};
const id_headerBreadcrumbs_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$9
}, Symbol.toStringTag, { value: "Module" }));
const discover$8 = (element) => {
  if (!element.matches("nte-navbar-line#navbar-contact")) return void 0;
  return {
    label: "#navbar-contact",
    variables: ["--background"],
    styles: {
      "style-soft-band": {},
      "style-minimal": {},
      "style-overview": {},
      "style-split": {},
      "style-chips": {}
    }
  };
};
const id_navbarContact_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$8
}, Symbol.toStringTag, { value: "Module" }));
const discover$7 = (element) => {
  if (element.matches("leuffen-table-highlighter")) {
    return {
      label: "leuffen-table-highlighter",
      modifiers: ["is-today-only", "is-highlighted"]
    };
  }
  return void 0;
};
const leuffenTableHighlighter_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$7
}, Symbol.toStringTag, { value: "Module" }));
const discover$6 = (element) => {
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
const nteCard_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$6
}, Symbol.toStringTag, { value: "Module" }));
const discover$5 = (element) => {
  if (!element.matches("nte-image")) return void 0;
  return {
    label: "nte-image",
    modifiers: element.matches(".slideshow") ? ["with-zoom-pan", "no-indicators"] : ["with-zoom-pan"],
    variables: element.matches(".with-zoom-pan") ? ["--zoom-pan-duration"] : [],
    suggestions: { "--zoom-pan-duration": ["5s", "8s", "12s"] }
  };
};
const nteImage_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$5
}, Symbol.toStringTag, { value: "Module" }));
const discover$4 = (element) => {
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
const nteNavbar_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$4
}, Symbol.toStringTag, { value: "Module" }));
const discover$3 = (element) => {
  if (element.matches('ntl-2col.style-flowline > nte-icon:not([slot]), ntl-2col.style-flowline > nte-icon[slot=""]')) {
    return { label: "nte-icon", variables: ["--nte-icon-size", "--nt-primary"] };
  }
  if (!element.matches("ntl-2col")) return void 0;
  const flowline = element.matches(".style-flowline");
  const mobile = element.matches(
    ".is-mobile, :not(.is-tablet, .is-desktop, [mode='tablet'], [mode='desktop'])"
  );
  return {
    label: "ntl-2col",
    exclusiveModifiers: flowline ? [] : [
      ["is-reversed", "is-reversed-desktop", "is-reversed-mobile"],
      ["with-breakout-start", "with-breakout-end"],
      ["is-aligned-top", "is-centered", "is-aligned-bottom"],
      ["is-open", "with-frame", "is-featured", "is-primary"]
    ],
    modifiers: flowline ? [] : [
      "is-reversed",
      "is-reversed-desktop",
      "is-reversed-mobile",
      "with-breakout-start",
      "with-breakout-end",
      "is-aligned-top",
      "is-centered",
      "is-aligned-bottom",
      "with-main-sticky-top"
    ],
    variables: flowline ? [
      "--breakpoint",
      "--gap",
      "--inner-padding",
      "--border",
      "--border-radius",
      ...!mobile ? ["--container-width"] : []
    ] : [
      "--cols",
      "--breakpoint",
      "--container-width",
      "--gap",
      "--gap-mobile",
      "--inner-padding",
      "--border",
      "--border-radius",
      ...element.matches(".with-main-sticky-top") ? ["--main-sticky-top"] : []
    ],
    styles: {
      "style-default": {
        variables: ["--background", "--wrapper-shadow", "--aside-aspect-ratio", "--aside-aspect-ratio-mobile"],
        modifiers: [
          "is-open",
          "with-frame",
          "is-featured",
          "is-primary",
          ...element.querySelector(':scope > p[slot="aside"].auto') ? ["is-text-first"] : []
        ]
      },
      "style-card": {},
      "style-cta": {},
      "style-faq": {},
      "style-feature": { modifiers: ["is-secondary"] },
      "style-feature-grid": {},
      "style-flowline": { variables: ["--background"] },
      "style-form": {},
      "style-hero": {},
      "style-logo-cloud": {},
      "style-saas-hero": {},
      "style-step": {},
      "style-subpage-lead": {},
      "style-subscribe": {},
      "style-testimonial": {
        modifiers: ["with-portrait"],
        variables: ["--testimonial-image-size", "--testimonial-image-size-mobile"]
      },
      "style-video": {}
    }
  };
};
const ntl2col_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$3
}, Symbol.toStringTag, { value: "Module" }));
const discover$2 = (element) => {
  if (!element.matches("ntl-card-row")) return void 0;
  const variables = [
    "--breakpoint",
    "--container-width",
    "--gutter-y",
    "--region-gap",
    "--row-inner-padding",
    "--container-background",
    "--container-border",
    "--container-border-radius"
  ];
  if (!element.matches('[mode="mobile"]')) {
    variables.push("--cols", "--gutter-x", "--min-width", "--max-width");
  }
  if (element.matches(".with-horizontal-flow")) {
    variables.push("--visible-cols-mobile", "--horizontal-flow-gap", "--horizontal-flow-snap");
  }
  const cards = ["--card-background", "--card-border", "--card-radius", "--card-shadow"];
  const imageCards = element.querySelectorAll(
    ':scope > nte-card:is([data-card-regions~="image"], :has(> [slot="image"]))'
  );
  if (Array.from(imageCards).some(
    (card) => !card.classList.contains("with-image-background")
  )) {
    cards.unshift("--card-image-aspect-ratio");
  }
  return {
    label: "ntl-card-row",
    modifiers: element.matches(".style-footer") ? ["with-horizontal-flow"] : ["with-horizontal-flow", "with-footer-separators"],
    variables,
    suggestions: { "--card-image-aspect-ratio": ["1 / 1", "4 / 3", "3 / 2", "16 / 9"] },
    styles: {
      "style-default": {
        variables: cards,
        modifiers: ["is-content-only", "with-item-separators", "is-featured"]
      },
      "style-ribbon": {
        modifiers: ["is-dark", "is-transparent", "is-content-only", "is-overlapping"],
        variables: [...cards, "--item-separator-color"]
      },
      "style-footer": {},
      "style-feature-list": {},
      "style-metrics": { modifiers: ["is-dark"] },
      "style-pricing": { variables: cards },
      "style-stories": {},
      "style-testimonial": { modifiers: ["is-dark", "is-list"] },
      "style-timeline": {},
      "style-tool-gallery": {}
    }
  };
};
const ntlCardRow_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$2
}, Symbol.toStringTag, { value: "Module" }));
const discover$1 = (element) => {
  const hero = element.parentElement;
  if (!hero?.matches("ntl-hero")) return void 0;
  if (element.matches(".hero-box")) {
    const transition = hero.matches(".style-default:is(.with-curve, .with-stripes, .with-tiles):not(.with-box-overlay)");
    const imageHidden = hero.matches('.is-image-hidden-mobile:is([mode="mobile"], [mode="tablet"])') && !!hero.querySelector(':scope > [slot="bg"]');
    const transitionDesktop = transition && hero.matches('[mode="desktop"]') && !!hero.querySelector(':scope > [slot="bg"]');
    return {
      label: ".hero-box",
      variables: [
        "--hero-box-background",
        "--hero-box-color",
        "--hero-box-padding",
        ...!transitionDesktop ? ["--hero-box-border", "--hero-box-shadow", "--hero-box-radius"] : [],
        ...!imageHidden && (!transition || transitionDesktop) ? ["--hero-box-width"] : []
      ]
    };
  }
  if (element.matches(".box") && hero.matches(".style-image-text")) {
    return { label: ".box", variables: ["--nt-primary", "--nt-text-on-primary"] };
  }
  if (element.matches(".hero-copy") && hero.matches(".style-campaign")) {
    return { label: ".hero-copy", variables: ["--nt-header", "--nt-primary"] };
  }
  return void 0;
};
const heroBox_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover$1
}, Symbol.toStringTag, { value: "Module" }));
const discover = (element) => {
  if (!element.matches("ntl-hero")) return void 0;
  const background = element.querySelector(':scope > [slot="bg"]');
  const box = element.querySelector(":scope > .hero-box");
  const imageHidden = !!background && element.matches(
    '.is-image-hidden-mobile:is([mode="mobile"], [mode="tablet"])'
  );
  const imageModifiers = background ? ["is-image-hidden-mobile"] : [];
  const stacked = imageHidden || box && (!background || element.matches(':is([mode="mobile"], [mode="tablet"]):not(.with-box-overlay)'));
  const sizing = ["--container-width"];
  if (!stacked) sizing.push("--min-height", "--max-height");
  if (background && !imageHidden) sizing.push("--bg-color");
  const transitionModifiers = box && background ? [
    "with-curve",
    "with-stripes",
    "with-tiles",
    "with-box-overlay",
    "is-compact",
    ...element.matches(".with-curve") ? ["is-concave", "is-wave"] : [],
    ...element.matches(".with-stripes") ? ["is-vertical"] : [],
    ...element.matches(":is(.with-curve, .with-stripes, .with-tiles):not(.with-box-overlay)") ? ["with-reveal"] : [],
    ...element.matches(".with-stripes:not(.with-tiles, .with-box-overlay)") ? ["with-motion"] : []
  ] : [];
  const geometry = [];
  if (box && background && element.matches('[mode="desktop"]:not(.with-box-overlay)')) {
    if (element.matches(".with-stripes:not(.with-tiles)")) {
      geometry.push("--hero-stripe-width", "--hero-stripe-gap");
      if (!element.classList.contains("is-vertical")) geometry.push("--hero-stripe-slant");
    }
    if (element.classList.contains("with-tiles")) geometry.push("--hero-tile-size");
  }
  if (background && element.matches('.with-background-fade[mode="desktop"]')) {
    geometry.push("--hero-background-fade-height");
  }
  return {
    label: "ntl-hero",
    variables: ["--breakpoint"],
    exclusiveModifiers: [
      ["with-glass", "is-overlapping"],
      ["with-curve", "with-stripes", "with-tiles", "with-box-overlay"],
      ["is-concave", "is-wave", "with-stripes", "with-tiles", "with-box-overlay"],
      ["is-vertical", "with-curve", "with-tiles", "with-box-overlay"],
      ["with-motion", "with-curve", "with-tiles", "with-box-overlay"],
      ["with-reveal", "with-box-overlay"]
    ],
    styles: {
      "style-default": {
        modifiers: [
          ...transitionModifiers,
          ...imageModifiers,
          ...background ? ["with-background-fade"] : []
        ],
        variables: [...sizing, ...geometry]
      },
      "style-image-text": {
        modifiers: ["with-glass", "is-overlapping", "is-compact", ...imageModifiers],
        variables: imageHidden ? ["--container-width"] : ["--container-width", "--top-offset"]
      },
      "style-editorial": {
        modifiers: imageModifiers,
        variables: imageHidden ? ["--container-width"] : ["--min-height", "--max-height", "--container-width", "--bg-color"]
      },
      "style-campaign": {
        modifiers: imageModifiers,
        variables: ["--nt-container-gutter"]
      }
    }
  };
};
const ntlHero_styler = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: discover
}, Symbol.toStringTag, { value: "Module" }));
export {
  id_headerBreadcrumbs_styler as a,
  btn_styler as b,
  id_navbarContact_styler as c,
  nteImage_styler as d,
  elementOptions_styler as e,
  nteNavbar_styler as f,
  ntl2col_styler as g,
  heroButtonBar_styler as h,
  id_footer_styler as i,
  ntlCardRow_styler as j,
  heroBox_styler as k,
  leuffenTableHighlighter_styler as l,
  ntlHero_styler as m,
  nteCard_styler as n
};
//# sourceMappingURL=stylers-DG0a9XGh.js.map
