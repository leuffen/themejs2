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
      "--nte-navbar-position", "--nte-navbar-top",
      ...(element.matches(".with-shadow, .with-shadow-on-scroll, .style-default")
        ? ["--nte-navbar-shadow"] as const : []),
      ...(element.matches(".with-shadow-on-scroll, .with-transparent-at-top, .with-overlay-at-top")
        ? ["--nte-navbar-scroll-threshold"] as const : []),
      ...(element.matches(".with-overlay-at-top") ? ["--nte-navbar-overlay-offset"] as const : []),
    ],
    styles: {
      "style-default": {
        modifiers: ["default-sticky", "default-border", "default-dark", "default-overlay"],
        variables: ["--brand-height", "--nte-navbar-background", "--nte-navbar-background-at-top"],
      },
      "style-business": {},
    },
  };
};

export default discover;
