export { analytics } from "./analytics-manager";
export { GoogleAnalyticsProvider } from "./providers/google-analytics";
export { CloudWatchRumProvider } from "./providers/cloudwatch-rum";
export { ConsoleAnalyticsProvider } from "./providers/console-provider";
export type {
  DomainEvent,
  Journey,
  JourneyStep,
  AnalyticsProvider,
} from "./types";
