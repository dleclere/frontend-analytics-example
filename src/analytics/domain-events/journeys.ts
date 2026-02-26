// ---------------------------------------------------------------------------
// Journey definitions
//
// Journeys model multi-step user flows that span multiple pages or actions.
// The JourneyManager tracks active journeys and emits analytics events at
// each transition.
// ---------------------------------------------------------------------------
import { analytics } from "../analytics-manager";
import { Journey, JourneyStep } from "../types";

let counter = 0;
function nextId(prefix: string): string {
  return `${prefix}-${Date.now()}-${++counter}`;
}

class JourneyManager {
  private active = new Map<string, Journey>();

  /** Start a new named journey and notify providers. */
  start(name: string, metadata?: Record<string, unknown>): Journey {
    const journey: Journey = {
      id: nextId(name),
      name,
      startedAt: Date.now(),
      steps: [],
    };
    this.active.set(journey.id, journey);
    analytics.trackJourneyStart(journey);

    // Automatically record the first step
    this.step(journey.id, "started", metadata);
    return journey;
  }

  /** Record a step within an active journey. */
  step(journeyId: string, stepName: string, metadata?: Record<string, unknown>): void {
    const journey = this.active.get(journeyId);
    if (!journey) {
      console.warn(`[Journeys] No active journey with id "${journeyId}"`);
      return;
    }

    const step: JourneyStep = { name: stepName, timestamp: Date.now(), metadata };
    journey.steps.push(step);
    analytics.trackJourneyStep(journey, step);
  }

  /** Mark a journey as complete. */
  complete(journeyId: string, metadata?: Record<string, unknown>): void {
    const journey = this.active.get(journeyId);
    if (!journey) {
      console.warn(`[Journeys] No active journey with id "${journeyId}"`);
      return;
    }

    this.step(journeyId, "completed", metadata);
    journey.completedAt = Date.now();
    analytics.trackJourneyComplete(journey);
    this.active.delete(journeyId);
  }

  /** Abandon / cancel a journey. */
  abandon(journeyId: string, reason?: string): void {
    const journey = this.active.get(journeyId);
    if (!journey) return;

    this.step(journeyId, "abandoned", { reason });
    journey.completedAt = Date.now();
    analytics.trackJourneyComplete(journey);
    this.active.delete(journeyId);
  }

  /** Retrieve a running journey (e.g. to persist its id across pages). */
  get(journeyId: string): Journey | undefined {
    return this.active.get(journeyId);
  }
}

export const journeys = new JourneyManager();

// ── Pre-defined journey names ───────────────────────────────────────────────

export const JourneyNames = {
  ONBOARDING: "onboarding",
  CHECKOUT: "checkout",
  PRODUCT_DISCOVERY: "product-discovery",
} as const;
