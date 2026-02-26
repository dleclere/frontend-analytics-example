// ---------------------------------------------------------------------------
// Google Analytics 4 (gtag.js) provider
// ---------------------------------------------------------------------------
import { AnalyticsProvider, DomainEvent, Journey, JourneyStep } from "../types";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const GA_MEASUREMENT_ID = process.env.REACT_APP_GA_MEASUREMENT_ID ?? "";

export class GoogleAnalyticsProvider implements AnalyticsProvider {
  name = "google-analytics";

  initialize(): void {
    if (!GA_MEASUREMENT_ID) {
      console.warn("[GA] REACT_APP_GA_MEASUREMENT_ID is not set – skipping initialization.");
      return;
    }

    // Inject the gtag.js script
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: false });

    console.info("[GA] Initialized with measurement ID", GA_MEASUREMENT_ID);
  }

  trackPageView(path: string, title?: string): void {
    if (!window.gtag) return;
    window.gtag("event", "page_view", {
      page_path: path,
      page_title: title ?? document.title,
    });
  }

  trackEvent(event: DomainEvent): void {
    if (!window.gtag) return;
    window.gtag("event", event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
      ...event.metadata,
    });
  }

  trackJourneyStart(journey: Journey): void {
    this.trackEvent({
      category: "journey",
      action: "journey_start",
      label: journey.name,
      metadata: { journey_id: journey.id },
    });
  }

  trackJourneyStep(journey: Journey, step: JourneyStep): void {
    this.trackEvent({
      category: "journey",
      action: "journey_step",
      label: `${journey.name}:${step.name}`,
      metadata: { journey_id: journey.id, ...step.metadata },
    });
  }

  trackJourneyComplete(journey: Journey): void {
    const durationMs = (journey.completedAt ?? Date.now()) - journey.startedAt;
    this.trackEvent({
      category: "journey",
      action: "journey_complete",
      label: journey.name,
      value: durationMs,
      metadata: {
        journey_id: journey.id,
        steps_count: journey.steps.length,
        duration_ms: durationMs,
      },
    });
  }

  setUser(userId: string, traits?: Record<string, unknown>): void {
    if (!window.gtag) return;
    window.gtag("config", GA_MEASUREMENT_ID, { user_id: userId });
    if (traits) {
      window.gtag("set", "user_properties", traits);
    }
  }
}
