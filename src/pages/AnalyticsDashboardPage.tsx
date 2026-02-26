import React from "react";

/**
 * A visual reference page that explains the analytics architecture.
 * In a real app this might render charts – here it documents the
 * domain events and journeys that are tracked.
 */
const AnalyticsDashboardPage: React.FC = () => {
  return (
    <div style={styles.container}>
      <h1>Analytics Architecture</h1>
      <p style={styles.intro}>
        This page documents the domain events and user journeys tracked across
        the application. Open your browser console to see events logged in
        real-time by the <strong>ConsoleAnalyticsProvider</strong>.
      </p>

      {/* Providers */}
      <Section title="Registered Providers">
        <Table
          headers={["Provider", "Purpose", "Configuration"]}
          rows={[
            ["Google Analytics 4", "Page views, custom events, user identification", "REACT_APP_GA_MEASUREMENT_ID"],
            [
              "AWS CloudWatch RUM",
              "Real user monitoring – performance, errors, HTTP telemetry",
              "REACT_APP_CW_RUM_APP_ID + REACT_APP_CW_RUM_IDENTITY_POOL_ID",
            ],
            ["Console (dev)", "Logs all events to the browser console", "Always active"],
          ]}
        />
      </Section>

      {/* Domain Events */}
      <Section title="Domain Events">
        <h3 style={styles.subhead}>Authentication</h3>
        <Table
          headers={["Event", "Trigger"]}
          rows={[
            ["auth.sign_up_started", "User opens sign-up form"],
            ["auth.sign_up_completed", "Successful registration"],
            ["auth.login_success", "Successful login"],
            ["auth.login_failure", "Failed login attempt"],
            ["auth.logout", "User logs out"],
          ]}
        />

        <h3 style={styles.subhead}>Product</h3>
        <Table
          headers={["Event", "Trigger"]}
          rows={[
            ["product.product_viewed", "Product detail page loaded"],
            ["product.product_searched", "User searches catalog (>2 chars)"],
            ["product.product_filtered", "User changes category filter"],
          ]}
        />

        <h3 style={styles.subhead}>Cart</h3>
        <Table
          headers={["Event", "Trigger"]}
          rows={[
            ["cart.added_to_cart", "Item added to cart (via Redux middleware)"],
            ["cart.removed_from_cart", "Item removed from cart"],
            ["cart.quantity_changed", "Quantity updated"],
          ]}
        />

        <h3 style={styles.subhead}>Checkout</h3>
        <Table
          headers={["Event", "Trigger"]}
          rows={[
            ["checkout.checkout_started", "User begins checkout flow"],
            ["checkout.shipping_completed", "Shipping step submitted"],
            ["checkout.payment_completed", "Payment step submitted"],
            ["checkout.purchase_completed", "Order placed successfully"],
            ["checkout.checkout_abandoned", "User leaves checkout"],
          ]}
        />

        <h3 style={styles.subhead}>Navigation</h3>
        <Table
          headers={["Event", "Trigger"]}
          rows={[
            ["navigation.cta_clicked", "CTA button or link clicked"],
            ["engagement.feature_interaction", "Interaction with a specific feature"],
          ]}
        />
      </Section>

      {/* Journeys */}
      <Section title="User Journeys">
        <Table
          headers={["Journey", "Steps", "Description"]}
          rows={[
            [
              "product-discovery",
              "started → searched → filtered → (completed | abandoned)",
              "Tracks how users explore the product catalog",
            ],
            [
              "checkout",
              "started → shipping_completed → payment_completed → completed",
              "End-to-end checkout funnel with abandonment detection",
            ],
          ]}
        />
      </Section>

      {/* Integration Points */}
      <Section title="Integration Points">
        <Table
          headers={["Layer", "Mechanism"]}
          rows={[
            ["React Components", "useAnalytics() hook fires domain events directly"],
            ["React Router", "usePageTracking() hook auto-tracks route changes"],
            ["Redux", "analyticsMiddleware intercepts actions and emits events"],
            ["Journeys", "JourneyManager tracks multi-step flows across pages"],
          ]}
        />
      </Section>
    </div>
  );
};

// ── Helper components ─────────────────────────────────────────────────────

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section style={styles.section}>
    <h2 style={styles.sectionTitle}>{title}</h2>
    {children}
  </section>
);

const Table: React.FC<{ headers: string[]; rows: string[][] }> = ({ headers, rows }) => (
  <table style={styles.table}>
    <thead>
      <tr>
        {headers.map((h) => (
          <th key={h} style={styles.th}>
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, i) => (
        <tr key={i}>
          {row.map((cell, j) => (
            <td key={j} style={styles.td}>
              <code style={j === 0 ? styles.code : undefined}>{cell}</code>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 960, margin: "0 auto", padding: 24 },
  intro: { color: "#555", fontSize: 16, lineHeight: 1.6 },
  section: { marginTop: 32 },
  sectionTitle: { borderBottom: "2px solid #6c63ff", paddingBottom: 8 },
  subhead: { margin: "20px 0 8px", color: "#333" },
  table: { width: "100%", borderCollapse: "collapse", marginBottom: 12 },
  th: { textAlign: "left", padding: "8px 12px", background: "#f5f5f5", fontSize: 13, color: "#555" },
  td: { padding: "8px 12px", borderBottom: "1px solid #eee", fontSize: 14 },
  code: { background: "#f0f0f0", padding: "2px 6px", borderRadius: 3, fontSize: 13 },
};

export default AnalyticsDashboardPage;
