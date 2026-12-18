const discover = (element) => {
  const hero = element.parentElement?.closest("ntl-hero");
  if (!hero) return void 0;
  if (element.matches(".hero-box")) {
    return { label: ".hero-box", variables: ["--nt-border-radius", "--nt-space-4", "--nt-space-6"] };
  }
  if (element.matches(".box") && hero.matches(".style-image-text, .style-dommer")) {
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
//# sourceMappingURL=hero-box.styler-DD8Skw2S.js.map
