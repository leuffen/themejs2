import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Scrollzustände setzt die Navbar selbst. Nur die konfigurierbaren Klassen anbieten.
const discover: DiscoverElement = element => {
  if (!element.matches("nte-navbar")) return undefined;

  return {
    label: "nte-navbar",
    modifiers: [
      "with-shadow", "with-shadow-on-scroll", "with-transparent-at-top", "with-overlay-at-top",
    ],
    variables: [
      "--nte-navbar-position", "--nte-navbar-top", "--nte-navbar-shadow",
      "--nte-navbar-scroll-threshold", "--nte-navbar-overlay-offset",
    ],
    styles: {
      "style-default": {
        modifiers: ["default-sticky", "default-border", "default-dark", "default-overlay"],
        variables: ["--brand-height", "--nte-navbar-background"],
      },
      "style-business": {},
    },
  };
};

export default discover;
