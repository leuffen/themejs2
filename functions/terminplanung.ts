import "@nextrap/nte-calendar";
import "@nextrap/nte-input";
import { Feedback } from "@nextrap/nte-feedback";
import "@trunkjs/html-directives";
import { defineReactiveScope } from "@trunkjs/scope";

interface Hours {
  _features?: { appointments?: boolean; appointment_reasons?: string[]; max_selections?: number };
  json?: { dayOfWeek: string | number; from: string; till: string; reasons?: string[] }[];
  vacation?: { type?: string; is_closed?: boolean; from?: string; till?: string; closed_from?: string; closed_till?: string }[];
}

const dateLabel = new Intl.DateTimeFormat("de-DE", { dateStyle: "full", timeZone: "UTC" });
const dayMs = 86400000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
const clock = (s: string) => /^([01]?\d|2[0-3]):[0-5]\d$/.test(s) ? s.padStart(5, "0") : "";

// Kalendertage in der Praxis-Zeitzone, unabhängig von Sommerzeit und Endgerät.
function schedule(hours: Hours, reason: string, start: number, days: number) {
  const closures = (hours.vacation ?? []).filter(v => (v.type ?? "vacation") === "vacation" && v.is_closed);
  const result = new Map<string, string[]>();
  for (let i = 0; i < days; i++) {
    const time = start + i * dayMs;
    const day = iso(time);
    if (closures.some(v => {
      const from = v.closed_from || v.from, till = v.closed_till || v.till;
      return from && till && from <= day && day <= till;
    })) continue;
    const slots = new Set<string>();
    for (const row of hours.json ?? []) {
      if (String(row.dayOfWeek) !== String(new Date(time).getUTCDay())) continue;
      if (row.reasons?.length && !row.reasons.includes(reason)) continue;
      const from = clock(row.from), till = clock(row.till);
      if (from && from < till) slots.add(from + " – " + till + " Uhr");
    }
    if (slots.size) result.set(day, [...slots]);
  }
  return result;
}

function init(controller: HTMLElementTagNameMap["tj-html-directives"], hours: Hours) {
  const config = hours._features;
  const reasons = config?.appointments ? [...new Set(config.appointment_reasons ?? [])] : [];
  const calendar = controller.querySelector("nte-calendar")!;
  const reason = controller.querySelector<HTMLElementTagNameMap["nte-input"]>("[name=termingrund]")!;
  const form = controller.querySelector("tj-form")!;
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
  const start = Date.parse(today) + dayMs;
  const days = Number(controller.dataset["days"]) || 90;
  calendar.start = iso(start);
  calendar.end = iso(start + (days - 1) * dayMs);
  calendar.maxSelections = config?.max_selections || 3;
  const state = defineReactiveScope({
    reasons, reason: "", limit: calendar.maxSelections, available: 0,
    selected: [] as { date: string; label: string; slots: string[] }[],
    error: "",
  });
  controller.data = state;
  let slots = new Map<string, string[]>();
  reason.addEventListener("change", () => {
    const selectedReason = String(reason.value ?? "");
    state.reason = selectedReason;
    state.error = "";
    slots = reasons.includes(selectedReason) ? schedule(hours, selectedReason, start, days) : new Map();
    state.selected = [];
    calendar.value = [];
    calendar.availableDates = [...slots.keys()];
    state.available = slots.size;
  });
  const proposals = controller.querySelector<HTMLElement>("[data-proposals]")!;
  calendar.addEventListener("nte-calendar-limit", () => {
    const count = state.limit === 1 ? "einen Termin" : state.limit === 3 ? "drei Termine" : state.limit + " Termine";
    void Feedback.info("Sie haben bereits " + count + " ausgewählt. " +
      "Klicken Sie auf einen vorhandenen Termin, um ihn wieder abzuwählen.");
  });

  function updateProposals() {
    state.error = "";
    state.selected = calendar.value.map(date => ({
      date, label: dateLabel.format(Date.parse(date)), slots: slots.get(date) ?? [],
    }));
  }

  calendar.addEventListener("change", () => {
    updateProposals();
    if (state.selected.length !== state.limit) return;
    // Erst nach dem Rendern der x-for-Zeilen zur Auswahl scrollen.
    requestAnimationFrame(() => {
      if (state.selected.length !== state.limit) return;
      proposals.scrollIntoView({
        block: "center",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    });
  });
  proposals.addEventListener("click", event => {
    const button = event.target instanceof Element ? event.target.closest("[data-remove-date]") : null;
    const date = button?.closest("nte-input")?.getAttribute("data-date");
    if (!date) return;
    calendar.value = calendar.value.filter(day => day !== date);
    updateProposals();
  });
  // Nur aktuelle, zum Grund passende Vorschläge an den Formmailer übergeben.
  form.addEventListener("tj-form-submit", event => {
    const requests: string[] = [];
    for (const date of calendar.value) {
      const slot = controller.querySelector<HTMLElementTagNameMap["nte-input"]>('nte-input[data-date="' + date + '"]')?.value;
      if (typeof slot === "string" && slots.get(date)?.includes(slot)) requests.push(dateLabel.format(Date.parse(date)) + ", " + slot);
    }
    if (!requests.length || requests.length !== calendar.value.length || requests.length > state.limit
        || !reasons.includes(state.reason) || reason.value !== state.reason) {
      event.preventDefault();
      state.error = "Bitte wählen Sie für jeden Wunschtag ein gültiges Zeitfenster.";
      return;
    }
    const { value } = (event as CustomEvent<{ value: Record<string, unknown> }>).detail;
    value["Wunschtermine"] = requests.join("\n");
  });
  controller.removeAttribute("disabled");
  controller.hidden = false;
}

function activate() {
  const hours = (window as Window & { openhours?: Hours }).openhours ?? {};
  document.querySelectorAll("tj-html-directives").forEach(controller => {
    if (controller.hasAttribute("data-terminplanung")) init(controller, hours);
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", activate, { once: true });
else activate();
