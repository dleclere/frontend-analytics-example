import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { analytics } from "../analytics";

/**
 * Automatically tracks page views on every route change.
 * Drop this into the component tree once (e.g. inside <App />).
 */
export function usePageTracking(): void {
  const location = useLocation();

  useEffect(() => {
    analytics.trackPageView(location.pathname + location.search);
  }, [location]);
}
