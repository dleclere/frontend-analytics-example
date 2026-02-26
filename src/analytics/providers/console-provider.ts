// ---------------------------------------------------------------------------
// Console provider – logs all analytics events to the browser console.
// Useful during local development when GA / CW-RUM are not configured.
// ---------------------------------------------------------------------------
import { AnalyticsProvider, DomainEvent, Journey, JourneyStep } from "../types";

const STYLE = "color: #6c63ff; font-weight: bold;";

export class ConsoleAnalyticsProvider implements AnalyticsProvider {
  name = "console";

  initialize(): void {
    console.info("%c[Analytics:Console] Provider initialized", STYLE);
  }

  trackPageView(path: string, title?: string): void {
    console.info("%c[Analytics:Console] Page view", STYLE, { path, title });
  }

  trackEvent(event: DomainEvent): void {
    console.info("%c[Analytics:Console] Event", STYLE, event);
  }

  trackJourneyStart(journey: Journey): void {
    console.info("%c[Analytics:Console] Journey started", STYLE, journey.name, journey.id);
  }

  trackJourneyStep(journey: Journey, step: JourneyStep): void {
    console.info(
      "%c[Analytics:Console] Journey step",
      STYLE,
      `${journey.name} → ${step.name}`,
      step.metadata
    );
  }

  trackJourneyComplete(journey: Journey): void {
    const durationMs = (journey.completedAt ?? Date.now()) - journey.startedAt;
    console.info(
      "%c[Analytics:Console] Journey complete",
      STYLE,
      journey.name,
      `${journey.steps.length} steps in ${durationMs}ms`
    );
  }

  setUser(userId: string, traits?: Record<string, unknown>): void {
    console.info("%c[Analytics:Console] Identify user", STYLE, userId, traits);
  }
}
