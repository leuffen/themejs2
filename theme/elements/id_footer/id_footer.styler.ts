import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Nur der Website-Frame, keine Footer-Slots der Layouts.
const discover: DiscoverElement = element => {
  if (!element.matches("footer#footer")) return undefined;

  return {
    label: "#footer",
    variables: ["--footer-background", "--footer-text-color", "--footer-border", "--footer-gap"],
    styles: {
      "style-default": {},
      "style-medic": {},
      "style-osman": {},
      "style-raven": {},
      "style-leuffen": {},
    },
  };
};

export default discover;
