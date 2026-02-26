import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App";
import { store } from "./store";

// ── Analytics bootstrap ─────────────────────────────────────────────────────
import { analytics, GoogleAnalyticsProvider, CloudWatchRumProvider, ConsoleAnalyticsProvider } from "./analytics";

// Always register the console provider so events are visible during development.
analytics.register(new ConsoleAnalyticsProvider());

// Register production providers – they gracefully no-op when env vars are missing.
analytics.register(new GoogleAnalyticsProvider());
analytics.register(new CloudWatchRumProvider());

analytics.initialize();
// ─────────────────────────────────────────────────────────────────────────────

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
