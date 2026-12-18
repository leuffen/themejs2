import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Optionen folgen dem vorhandenen Inhalt und dem tatsächlich wirksamen Layout.
const discover: DiscoverElement = element => {
  if (!element.matches("ntl-hero")) return undefined;

  const background = element.querySelector(':scope > [slot="bg"]');
  const box = element.querySelector(":scope > .hero-box");
  const imageHidden = !!background && element.matches(
    '.is-image-hidden-mobile:is([mode="mobile"], [mode="tablet"])',
  );
  const imageModifiers = background ? ["is-image-hidden-mobile"] : [];
  const stacked = imageHidden || (box && (!background ||
    element.matches(':is([mode="mobile"], [mode="tablet"]):not(.with-box-overlay)')));
  const sizing: `--${string}`[] = ["--container-width"];
  if (!stacked) sizing.push("--min-height", "--max-height");
  if (background && !imageHidden) sizing.push("--bg-color");

  const transitionModifiers = box && background ? [
    "with-curve", "with-stripes", "with-tiles", "with-box-overlay", "is-compact",
    ...(element.matches(".with-curve") ? ["is-concave", "is-wave"] : []),
    ...(element.matches(".with-stripes") ? ["is-vertical"] : []),
    ...(element.matches(":is(.with-curve, .with-stripes, .with-tiles):not(.with-box-overlay)")
      ? ["with-reveal"] : []),
    ...(element.matches(".with-stripes:not(.with-tiles, .with-box-overlay)")
      ? ["with-motion"] : []),
  ] : [];

  const geometry: `--${string}`[] = [];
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
      ["with-reveal", "with-box-overlay"],
    ],
    styles: {
      "style-default": {
        modifiers: [
          ...transitionModifiers, ...imageModifiers,
          ...(background ? ["with-background-fade"] : []),
        ],
        variables: [...sizing, ...geometry],
      },
      "style-image-text": {
        modifiers: ["with-glass", "is-overlapping", "is-compact", ...imageModifiers],
        variables: imageHidden ? ["--container-width"] : ["--container-width", "--top-offset"],
      },
      "style-editorial": {
        modifiers: imageModifiers,
        variables: imageHidden ? ["--container-width"] :
          ["--min-height", "--max-height", "--container-width", "--bg-color"],
      },
      "style-campaign": {
        modifiers: imageModifiers,
        variables: ["--nt-container-gutter"],
      },
    },
  };
};

export default discover;
