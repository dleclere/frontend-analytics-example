import React from "react";
import { Link } from "react-router-dom";
import { NavigationEvents } from "../analytics/domain-events";
import { useAnalytics } from "../hooks/useAnalytics";

const HomePage: React.FC = () => {
  const { trackEvent } = useAnalytics();

  return (
    <div style={styles.container}>
      <section style={styles.hero}>
        <h1 style={styles.heading}>Frontend Analytics Example</h1>
        <p style={styles.sub}>
          A demo application showing how to integrate <strong>Google Analytics</strong> and{" "}
          <strong>AWS CloudWatch RUM</strong> with React, React Router, and Redux — using
          domain events and user journey tracking.
        </p>
        <div style={styles.actions}>
          <Link
            to="/products"
            style={styles.primary}
            onClick={() => trackEvent(NavigationEvents.ctaClicked("hero_browse", "homepage"))}
          >
            Browse Products
          </Link>
          <Link
            to="/analytics-dashboard"
            style={styles.secondary}
            onClick={() => trackEvent(NavigationEvents.ctaClicked("hero_dashboard", "homepage"))}
          >
            View Analytics Dashboard
          </Link>
        </div>
      </section>

      <section style={styles.features}>
        <Feature title="Google Analytics 4" desc="Automatic page views, custom events, and user identification via gtag.js." />
        <Feature title="CloudWatch RUM" desc="Real user monitoring with performance, error, and HTTP telemetries." />
        <Feature title="Domain Events" desc="Business-level events (auth, cart, checkout) decoupled from UI code." />
        <Feature title="Journey Tracking" desc="Multi-step user journeys tracked from start to completion." />
        <Feature title="Redux Middleware" desc="Analytics events emitted automatically when Redux actions dispatch." />
        <Feature title="Console Provider" desc="All events logged to the console during local development." />
      </section>
    </div>
  );
};

const Feature: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
  <div style={styles.featureCard}>
    <h3 style={{ margin: "0 0 8px" }}>{title}</h3>
    <p style={{ margin: 0, color: "#555" }}>{desc}</p>
  </div>
);

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 960, margin: "0 auto", padding: 24 },
  hero: { textAlign: "center", padding: "48px 0" },
  heading: { fontSize: 36, margin: 0 },
  sub: { fontSize: 18, color: "#555", maxWidth: 640, margin: "16px auto" },
  actions: { display: "flex", gap: 16, justifyContent: "center", marginTop: 24 },
  primary: {
    padding: "12px 24px",
    background: "#6c63ff",
    color: "#fff",
    borderRadius: 6,
    textDecoration: "none",
    fontWeight: 600,
  },
  secondary: {
    padding: "12px 24px",
    border: "2px solid #6c63ff",
    color: "#6c63ff",
    borderRadius: 6,
    textDecoration: "none",
    fontWeight: 600,
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: 20,
    marginTop: 40,
  },
  featureCard: {
    padding: 20,
    border: "1px solid #e0e0e0",
    borderRadius: 8,
    background: "#fafafa",
  },
};

export default HomePage;
