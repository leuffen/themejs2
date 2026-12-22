import "@nextrap/nte-calendar";
import "@nextrap/nte-input";
import { Feedback } from "@nextrap/nte-feedback";
import { HTMLDirectives } from "@trunkjs/html-directives";

interface Hours {
  _features?: { appointments?: boolean; appointment_reasons?: string[] };
  json?: { dayOfWeek: string | number; from: string; till: string; reasons?: string[] }[];
  vacation?: { type?: string; is_closed?: boolean; from?: string; till?: string; closed_from?: string; closed_till?: string }[];
}

const MAX_SELECTIONS = 3;
const DEFAULT_LEAD_WORKDAYS = 2;
const dateLabel = new Intl.DateTimeFormat("de-DE", { dateStyle: "full", timeZone: "UTC" });
const dayMs = 86400000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
const clock = (s: string) => /^([01]?\d|2[0-3]):[0-5]\d$/.test(s) ? s.padStart(5, "0") : "";

// Kalendertage in der Praxis-Zeitzone, unabhängig von Sommerzeit und Endgerät.
const practiceDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" });
const todayInBerlin = () => Date.parse(practiceDate.format(new Date()));

function schedule(hours: Hours, reason: string, days: number, lead: number, today = todayInBerlin()) {
  const closures = (hours.vacation ?? []).filter(v => (v.type ?? "vacation") === "vacation" && v.is_closed);
  const result = new Map<string, string[]>();
  // 1 bedeutet nächster Öffnungstag. Ab 2 zählen nur vollständig verstrichene Praxistage.
  const skippedDays = lead === 1 ? 0 : lead;
  let workdays = 0;
  for (let i = 1; i <= days; i++) {
    const time = today + i * dayMs;
    const day = iso(time);
    if (closures.some(v => {
      const from = v.closed_from || v.from, till = v.closed_till || v.till;
      return from && till && from <= day && day <= till;
    })) continue;
    // Ein geöffneter Tag zählt nur einmal, unabhängig von Grund und Mittagspause.
    let open = false;
    const slots = new Set<string>();
    for (const row of hours.json ?? []) {
      if (String(row.dayOfWeek) !== String(new Date(time).getUTCDay())) continue;
      const from = clock(row.from), till = clock(row.till);
      if (!from || from >= till) continue;
      open = true;
      if (row.reasons?.length && !row.reasons.includes(reason)) continue;
      slots.add(from + " – " + till + " Uhr");
    }
    if (open) workdays++;
    if (workdays > skippedDays && slots.size) result.set(day, [...slots]);
  }
  return result;
}

HTMLDirectives.controllers.terminplanung = directive => {
  const hours: Hours = (window as Window & { openhours?: Hours }).openhours ?? {};
  const { calendar, reason, form, proposals, contact } = directive.refs as {
    calendar: HTMLElementTagNameMap["nte-calendar"];
    reason: HTMLElementTagNameMap["nte-input"];
    form: HTMLElement;
    proposals: HTMLElement;
    contact: HTMLElement;
  };
  const config = hours._features;
  const reasons = config?.appointments ? [...new Set(config.appointment_reasons ?? [])] : [];
  const today = todayInBerlin();
  // Ab morgen vollständig ausgesparte Praxistage. Do + 2 bei Mo–Fr ergibt Di.
  const configuredLead = Number(directive.dataset["leadWorkdays"]);
  const lead = Number.isSafeInteger(configuredLead) && configuredLead > 0
    ? configuredLead : DEFAULT_LEAD_WORKDAYS;
  const days = Number(directive.dataset["days"]) || 90;
  calendar.start = iso(today + dayMs);
  calendar.end = iso(today + days * dayMs);
  calendar.maxSelections = MAX_SELECTIONS;
  const state = directive.reactive({
    reasons, reason: "", limit: MAX_SELECTIONS, available: 0,
    selected: [] as { date: string; label: string; slots: string[]; time: string }[],
    error: "",
  });
  reason.value = "";
  calendar.value = [];
  calendar.availableDates = [];
  let slots = new Map<string, string[]>();
  directive.on(reason, "change", () => {
    const selectedReason = String(reason.value ?? "");
    state.reason = selectedReason;
    state.error = "";
    slots = reasons.includes(selectedReason) ? schedule(hours, selectedReason, days, lead) : new Map();
    state.selected = [];
    calendar.value = [];
    calendar.availableDates = [...slots.keys()];
    state.available = slots.size;
  });
  directive.on(calendar, "nte-calendar-limit", () => {
    const count = state.limit === 1 ? "einen Wunschtag" : state.limit === 3 ? "drei Wunschtage" : state.limit + " Wunschtage";
    void Feedback.info("Sie haben bereits " + count + " ausgewählt. " +
      "Klicken Sie erneut auf einen ausgewählten Tag, um ihn abzuwählen.");
  });

  function updateProposals() {
    state.error = "";
    state.selected = calendar.value.map(date => ({
      date, label: dateLabel.format(Date.parse(date)), slots: slots.get(date) ?? [],
      time: state.selected.find(day => day.date === date)?.time ?? "",
    }));
  }

  directive.on(calendar, "change", () => {
    updateProposals();
    if (state.selected.length !== state.limit) return;
    // Erst nach dem Rendern der x-for-Zeilen zur Auswahl scrollen.
    requestAnimationFrame(() => {
      if (directive.data !== state || state.selected.length !== state.limit) return;
      proposals.scrollIntoView({
        block: "center",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    });
  });
  directive.on(proposals, "change", event => {
    const input = event.target as HTMLElementTagNameMap["nte-input"];
    const day = state.selected.find(item => item.date === input.dataset["date"]);
    if (!day) return;
    const wasComplete = state.selected.every(item => item.time);
    day.time = String(input.value ?? "");
    if (wasComplete || !state.selected.every(item => item.time)) return;
    requestAnimationFrame(() => {
      if (directive.data !== state || !state.selected.length || !state.selected.every(item => item.time)) return;
      contact.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    });
  });
  directive.on(proposals, "click", event => {
    const button = event.target instanceof Element ? event.target.closest("[data-remove-date]") : null;
    const date = button?.closest("nte-input")?.getAttribute("data-date");
    if (!date) return;
    calendar.value = calendar.value.filter(day => day !== date);
    updateProposals();
  });
  // Nur aktuelle, zum Grund passende Vorschläge an den Formmailer übergeben.
  directive.on(form, "tj-form-submit", event => {
    // Bei länger geöffneten Formularen den Vorlauf erneut prüfen.
    const validSlots = schedule(hours, state.reason, days, lead);
    const requests: string[] = [];
    for (const { date, label, time } of state.selected) {
      if (validSlots.get(date)?.includes(time)) requests.push(label + ": " + time);
    }
    if (!requests.length || requests.length !== calendar.value.length || requests.length > state.limit
        || !reasons.includes(state.reason) || reason.value !== state.reason) {
      event.preventDefault();
      state.error = "Bitte wählen Sie für jeden Wunschtag ein gültiges Zeitfenster.";
      return;
    }
    const { value } = (event as CustomEvent<{ value: Record<string, unknown> }>).detail;
    value["Wunschtermine"] = requests.join(";\n");
  });
  form.hidden = false;
};
