// ---------------------------------------------------------------------------
// AnalyticsManager – fan-out to all registered providers
// ---------------------------------------------------------------------------
import { AnalyticsProvider, DomainEvent, Journey, JourneyStep } from "./types";

class AnalyticsManager {
  private providers: AnalyticsProvider[] = [];

  register(provider: AnalyticsProvider): void {
    this.providers.push(provider);
  }

  initialize(): void {
    this.providers.forEach((p) => p.initialize());
  }

  trackPageView(path: string, title?: string): void {
    this.providers.forEach((p) => p.trackPageView(path, title));
  }

  trackEvent(event: DomainEvent): void {
    this.providers.forEach((p) => p.trackEvent(event));
  }

  trackJourneyStart(journey: Journey): void {
    this.providers.forEach((p) => p.trackJourneyStart(journey));
  }

  trackJourneyStep(journey: Journey, step: JourneyStep): void {
    this.providers.forEach((p) => p.trackJourneyStep(journey, step));
  }

  trackJourneyComplete(journey: Journey): void {
    this.providers.forEach((p) => p.trackJourneyComplete(journey));
  }

  setUser(userId: string, traits?: Record<string, unknown>): void {
    this.providers.forEach((p) => p.setUser(userId, traits));
  }
}

export const analytics = new AnalyticsManager();
