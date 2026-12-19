const weekdays = [
  "Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"
];

export class LeuffenTableHighlighter extends HTMLElement {
  static observedAttributes = ["class"];

  private readonly observer = new MutationObserver(records => {
    if (records.some(record => record.target !== this.toggle)) {
      this.refresh();
    }
  });
  private readonly toggle = document.createElement("button");
  private readonly today = document.createElement("span");
  private rows: HTMLTableRowElement[] = [];
  private midnight?: number;
  private expanded = false;

  constructor() {
    super();
    this.today.className = "today-label";
    this.today.textContent = " (heute)";
    this.toggle.type = "button";
    this.toggle.className = "week-toggle";
    this.toggle.addEventListener("click", () => {
      this.expanded = !this.expanded;
      this.updateVisibility();
      if (this.expanded && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        for (const row of this.rows) {
          if (!row.classList.contains("is-today")) {
            row.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
          }
        }
      }
    });
  }

  connectedCallback() {
    this.refresh();
  }

  disconnectedCallback() {
    this.observer.disconnect();
    window.clearTimeout(this.midnight);
    this.clearMarkers();
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this.expanded = false;
      this.refresh();
    }
  }

  private clearMarkers() {
    this.today.remove();
    this.toggle.remove();
    for (const row of this.rows) {
      row.classList.remove("is-today", "is-other-day");
    }
    this.rows = [];
  }

  private refresh() {
    // Eigene Beschriftungen dürfen die Inhaltserkennung nicht erneut auslösen.
    this.observer.disconnect();
    this.clearMarkers();
    const now = new Date();
    const name = weekdays[now.getDay()];
    const day = new RegExp("^(" + name + "s?|" + name.slice(0, 2) + ")[.:]?$", "i");
    const table = this.querySelector("table");
    if (table) {
      const rows = Array.from(table.tBodies).flatMap(body => Array.from(body.rows));
      const matches = rows.filter(row => day.test(row.cells[0]?.textContent?.trim() ?? ""));
      if (matches.length) {
        this.rows = rows;
        matches.forEach(row => row.classList.add("is-today"));
        if (this.classList.contains("is-today-only") || this.classList.contains("is-highlighted")) {
          matches[0].cells[0].append(this.today);
        }
        if (this.classList.contains("is-today-only") && matches.length < rows.length) {
          this.updateVisibility();
          table.after(this.toggle);
        }
      }
    }

    // Auch nachträglich eingesetzte Tabellen und Änderungen im CMS erfassen.
    this.observer.observe(this, { childList: true, subtree: true, characterData: true });
    window.clearTimeout(this.midnight);
    const next = new Date(now);
    next.setHours(24, 0, 0, 0);
    this.midnight = window.setTimeout(() => this.refresh(), next.getTime() - now.getTime());
  }

  private updateVisibility() {
    for (const row of this.rows) {
      row.classList.toggle("is-other-day", !this.expanded && !row.classList.contains("is-today"));
    }
    this.toggle.setAttribute("aria-expanded", String(this.expanded));
    this.toggle.textContent = this.expanded ? "Nur heute anzeigen" : "Ganze Woche anzeigen";
  }
}

customElements.define("leuffen-table-highlighter", LeuffenTableHighlighter);
