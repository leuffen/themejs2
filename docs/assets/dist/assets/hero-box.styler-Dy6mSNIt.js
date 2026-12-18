const discover = (element) => {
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
export {
  discover as default
};
//# sourceMappingURL=hero-box.styler-Dy6mSNIt.js.map
