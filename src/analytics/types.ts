// ---------------------------------------------------------------------------
// Core analytics types
// ---------------------------------------------------------------------------

/** Every domain event must specify a category and action at minimum. */
export interface DomainEvent {
  /** High-level category, e.g. "checkout", "product", "auth" */
  category: string;
  /** Specific action, e.g. "add_to_cart", "purchase_complete" */
  action: string;
  /** Optional human-readable label */
  label?: string;
  /** Optional numeric value associated with the event */
  value?: number;
  /** Arbitrary metadata bag */
  metadata?: Record<string, unknown>;
}

/** Represents a user journey that spans multiple page views / interactions. */
export interface Journey {
  id: string;
  name: string;
  startedAt: number;
  steps: JourneyStep[];
  completedAt?: number;
}

export interface JourneyStep {
  name: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

/** The contract every analytics provider must implement. */
export interface AnalyticsProvider {
  name: string;
  initialize(): void;
  trackPageView(path: string, title?: string): void;
  trackEvent(event: DomainEvent): void;
  trackJourneyStart(journey: Journey): void;
  trackJourneyStep(journey: Journey, step: JourneyStep): void;
  trackJourneyComplete(journey: Journey): void;
  setUser(userId: string, traits?: Record<string, unknown>): void;
}
