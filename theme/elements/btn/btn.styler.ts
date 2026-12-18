import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

const roles = [
  "primary", "accent", "secondary", "tertiary", "success", "danger", "warning", "info", "light", "dark",
];
const appearances = [
  ...roles.map(role => `btn-${role}`),
  ...roles.map(role => `btn-outline-${role}`),
  "btn-neutral", "btn-link", "btn-text",
];
const sizes = ["btn-sm", "btn-lg", "btn-xl", "btn-xxl"];

const discover: DiscoverElement = element => {
  if (!element.matches(".btn")) return undefined;
  const size = sizes.find(modifier => element.classList.contains(modifier));

  return {
    label: ".btn",
    modifiers: [...appearances, ...sizes, "btn-lead", "btn-glow", "btn-glow-on-view"],
    exclusiveModifiers: [appearances, sizes],
    variables: [
      "--btn-bg", "--btn-bg-hover", "--btn-bg-active", "--btn-txt", "--nt-border-radius",
      `--nt-${size ?? "btn"}-padding-y`,
      ...(element.matches(".btn-glow") ? ["--btn-glow-color", "--btn-glow-duration"] as const : []),
      ...(element.matches(".btn-glow-on-view") ? ["--btn-glow-on-view-delay"] as const : []),
    ],
  };
};

export default discover;
