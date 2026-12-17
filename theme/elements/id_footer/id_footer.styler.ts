import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Nur der Website-Frame, keine Footer-Slots der Layouts.
const discover: DiscoverElement = element => {
  if (!element.matches("footer#footer")) return undefined;

  const groups = element.querySelector(":scope > .footer-groups");
  return {
    label: "#footer",
    variables: ["--footer-background", "--footer-text-color", "--footer-border", "--footer-gap"],
    styles: {
      "style-default": { modifiers: groups ? ["default-compact"] : [] },
      "style-raven": {},
    },
  };
};

export default discover;
