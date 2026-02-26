import { useCallback } from "react";
import { analytics } from "../analytics";
import { DomainEvent } from "../analytics/types";

/**
 * Convenience hook for firing analytics events from components.
 */
export function useAnalytics() {
  const trackEvent = useCallback((event: DomainEvent) => {
    analytics.trackEvent(event);
  }, []);

  return { trackEvent };
}
