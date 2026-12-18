import type { DiscoverElement } from "@nextrap/nte-theme-switcher";

const discover: DiscoverElement = element => {
  if (element.matches("leuffen-table-highlighter")) {
    return {
      label: "leuffen-table-highlighter",
      modifiers: ["is-today-only", "is-highlighted"]
    };
  }
  return undefined;
};

export default discover;
