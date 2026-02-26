// ---------------------------------------------------------------------------
// AWS CloudWatch RUM provider
// ---------------------------------------------------------------------------
import { AwsRum, AwsRumConfig } from "aws-rum-web";
import { AnalyticsProvider, DomainEvent, Journey, JourneyStep } from "../types";

const CW_RUM_APP_ID = process.env.REACT_APP_CW_RUM_APP_ID ?? "";
const CW_RUM_APP_VERSION = process.env.REACT_APP_CW_RUM_APP_VERSION ?? "1.0.0";
const CW_RUM_REGION = process.env.REACT_APP_CW_RUM_REGION ?? "us-east-1";
const CW_RUM_IDENTITY_POOL_ID = process.env.REACT_APP_CW_RUM_IDENTITY_POOL_ID ?? "";
const CW_RUM_ENDPOINT = process.env.REACT_APP_CW_RUM_ENDPOINT; // optional custom endpoint
const CW_RUM_GUEST_ROLE_ARN = process.env.REACT_APP_CW_RUM_GUEST_ROLE_ARN ?? "";

export class CloudWatchRumProvider implements AnalyticsProvider {
  name = "cloudwatch-rum";
  private rum: AwsRum | null = null;

  initialize(): void {
    if (!CW_RUM_APP_ID || !CW_RUM_IDENTITY_POOL_ID) {
      console.warn(
        "[CW-RUM] REACT_APP_CW_RUM_APP_ID or REACT_APP_CW_RUM_IDENTITY_POOL_ID is not set – skipping initialization."
      );
      return;
    }

    try {
      const config: AwsRumConfig = {
        sessionSampleRate: 1,
        identityPoolId: CW_RUM_IDENTITY_POOL_ID,
        guestRoleArn: CW_RUM_GUEST_ROLE_ARN,
        endpoint: CW_RUM_ENDPOINT,
        telemetries: ["performance", "errors", "http"],
        allowCookies: true,
        enableXRay: true,
      };

      this.rum = new AwsRum(CW_RUM_APP_ID, CW_RUM_APP_VERSION, CW_RUM_REGION, config);
      console.info("[CW-RUM] Initialized for app", CW_RUM_APP_ID);
    } catch (err) {
      console.error("[CW-RUM] Failed to initialize:", err);
    }
  }

  trackPageView(path: string, title?: string): void {
    if (!this.rum) return;
    this.rum.recordPageView({ pageId: path, pageTags: title ? [title] : undefined });
  }

  trackEvent(event: DomainEvent): void {
    if (!this.rum) return;
    this.rum.recordEvent(`${event.category}.${event.action}`, {
      label: event.label,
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
    if (!this.rum) return;
    // CW RUM doesn't have a first-class setUser – record as a custom event
    this.rum.recordEvent("user.identify", { userId, ...traits });
  }
}
