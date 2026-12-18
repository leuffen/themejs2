import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

// Bietet die Kontaktstyles ausschließlich an der oberen Kontaktzeile an.
const discover: DiscoverElement = element => {
  if (!element.matches("nte-navbar-line#navbar-contact")) return undefined;

  return {
    label: "#navbar-contact",
    variables: ["--background"],
    styles: {
      "style-soft-band": {},
      "style-minimal": {},
      "style-overview": {},
      "style-split": {},
      "style-chips": {},
    },
  };
};

export default discover;
