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
const discover = (element) => {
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
export {
  discover as default
};
//# sourceMappingURL=btn.styler-TXEfNLEf.js.map
