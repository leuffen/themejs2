/// <reference types="vite/client" />

// Bündelt die globalen Theme-Styles ohne Website-Anpassungen für die Vorschau.
import "./leuffen-tjs2.scss";
import "@leuffen/themejs2";

// Registriert den Profile Switcher ausschließlich für die Demo.
import "@nextrap/nte-theme-switcher";
import type { DiscoverElement, NteThemeSwitcherElement } from "@nextrap/nte-theme-switcher";

// Registriert das Spaltenlayout für die Demo über den verlinkten Paket-Entrypoint.
import "@nextrap/ntl-columns";

// Registriert die Icons der Demo; die Glyphenschrift lädt die Komponente bei Bedarf.
import "@nextrap/nte-icon";

// Aktiviert die Formmailer-Erweiterung nur für die Präsentationsseiten, nicht für das Theme global.
import "@leuffen/themejs2/functions/formmailer";

// Erst mit dem Demo-Switcher alle Sidecars parallel laden. Pro Element gilt der erste Treffer.
async function enableElementStyler() {
  const switcher = document.querySelector<NteThemeSwitcherElement>("nte-theme-switcher");
  if (!switcher) return;

  const modules = import.meta.glob<{ default: DiscoverElement }>(
    "../../theme/elements/**/*.styler.ts"
  );
  const providers = await Promise.all(Object.values(modules).map(load => load()));
  switcher.discover = element => {
    for (const provider of providers) {
      const definition = provider.default(element);
      if (definition) return definition;
    }
    return undefined;
  };
}

// Auch bei vorzeitig geladenem Demo-Bundle auf das Body-Markup warten.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", enableElementStyler, { once: true });
} else {
  void enableElementStyler();
}
