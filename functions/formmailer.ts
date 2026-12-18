import "@trunkjs/form";
import { registerFormPreset } from "@trunkjs/form";
import { sleep } from "@trunkjs/browser-utils";
import { MicxFormmailerApi } from "@micx/lib-js";
import { Feedback } from "@nextrap/nte-feedback";

// Stellt die vom Layout gesetzte Formmailer-Konfiguration typsicher bereit.
declare global {
  interface Window {
    micx_subscription: string;
    micx_endpoint: string;
  }
}

// Zeigt während der Übermittlung einen mehrstufigen Feedback-Zustand an und liefert eine Abbruchfunktion zurück.
function showFormmailerProgress(): () => void {
  let stopped = false;

  void Feedback.loading({ title: "Bitte warten...", message: "Die Übertragung wird gestartet" });

  void (async () => {
    await sleep(5000);
    if (stopped) return;

    await Feedback.progress({
      progress: 0,
      mock: true,
      title: "Übertragung gestartet...",
      mockDuration: 10000,
      mockMessages: [
        "Eine sichere Verbindung wird hergestellt …",
        "Verschlüsselte Übertragung der Nachricht …",
        "Warten auf Empfangsbestätigung …",
      ],
    });
  })();

  return () => {
    stopped = true;
    Feedback.close();
  };
}

// Registriert die optionale Micx-Übermittlung für alle tj-form-Formulare der einbindenden Website.
registerFormPreset({
  // Zeigt pro ungültigem Absendeversuch eine Meldung mit den betroffenen Feldern.
  onInvalidSubmit({ invalidElements }) {
    const fieldNames = (controls: HTMLElement[]) => [...new Set(controls.map((control) => {
      // Lange Feldtexte wie die Datenschutzerklärung gehören nicht in die Fehlerübersicht.
      const label = [control.getAttribute("aria-label"), control.getAttribute("label")]
        .map((text) => text?.trim())
        .find((text) => text && text.length <= 60);
      const name = control.getAttribute("name")?.trim().replaceAll("_", " ");
      return label || (name ? name.charAt(0).toUpperCase() + name.slice(1) : "Pflichtfeld");
    }))].join(", ");
    const missing = invalidElements.filter((control: HTMLElement & { validity?: ValidityState; value?: unknown }) => {
      if (control.validity) return control.validity.valueMissing;
      const { value } = control;
      return control.hasAttribute("required") && (value == null || value === "" || value === false
        || (Array.isArray(value) && value.length === 0));
    });
    const incorrect = invalidElements.filter((control) => !missing.includes(control));
    const messages = [];
    if (missing.length) messages.push(`Sie haben nicht alle erforderlichen Felder ausgefüllt. Es fehlen: ${fieldNames(missing)}.`);
    if (incorrect.length) messages.push(`Bitte prüfen Sie folgende Felder: ${fieldNames(incorrect)}.`);
    return Feedback.alert({ title: "Bitte prüfen Sie Ihre Eingaben", message: messages.join(" ") });
  },
  async onSubmit(formContext) {
    let cancelProgress: (() => void) | undefined;

    try {
      cancelProgress = showFormmailerProgress();
      await sleep(2000);

      const api = new MicxFormmailerApi(window.micx_subscription, window.micx_endpoint);
      await api.sendData(formContext.value);
      cancelProgress?.();

      formContext.getElements().forEach((element) => element.setAttribute("disabled", "true"));
      if (formContext.submitter) {
        const e = document.createElement("span");
        e.innerText = "Nachricht erfolgreich übermittelt";
        e.classList.add("tj-form-submit-success");
        formContext.submitter.replaceWith(e);
      }

      await Feedback.success({
        title: "Nachricht übermittelt",
        message: "Vielen Dank. Ihre Nachricht wurde erfolgreich übermittelt.",
        autoClose: false,
      });
    } catch (error) {
      cancelProgress?.();
      console.error("Form submission error:", error);
      await Feedback.error({
        title: "Fehler bei der Übermittlung",
        message: "Die Nachricht konnte nicht übermittelt werden.",
        details: String(error),
        autoClose: false,
      });
    }
  },
});
