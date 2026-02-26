import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../store";
import { completeCheckout, resetCheckout } from "../store/slices/checkout-slice";
import { clearCart, CartItem } from "../store/slices/cart-slice";
import { CheckoutEvents } from "../analytics/domain-events";
import { journeys, JourneyNames } from "../analytics/domain-events/journeys";
import { useAnalytics } from "../hooks/useAnalytics";

const CheckoutPage: React.FC = () => {
  const { step, orderId } = useAppSelector((s) => s.checkout);
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();
  const { trackEvent } = useAnalytics();

  const total = items.reduce((sum: number, i: CartItem) => sum + i.price * i.quantity, 0);

  // Journey tracking
  const journeyIdRef = useRef<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const j = journeys.start(JourneyNames.CHECKOUT, { cart_total: total, item_count: items.length });
    journeyIdRef.current = j.id;
    return () => {
      if (journeyIdRef.current && journeys.get(journeyIdRef.current)) {
        journeys.abandon(journeyIdRef.current, "navigated_away");
        trackEvent(CheckoutEvents.abandoned("checkout", total));
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const advanceStep = (stepName: string) => {
    if (journeyIdRef.current) {
      journeys.step(journeyIdRef.current, stepName);
    }
    setCurrentStep((s) => s + 1);
  };

  const handleComplete = () => {
    const fakeOrderId = `ORD-${Date.now()}`;
    dispatch(completeCheckout({ orderId: fakeOrderId, total }));
    dispatch(clearCart());

    if (journeyIdRef.current) {
      journeys.complete(journeyIdRef.current, { order_id: fakeOrderId, total });
      journeyIdRef.current = null; // prevent abandon on unmount
    }
  };

  if (step === "complete" && orderId) {
    return (
      <div style={styles.container}>
        <div style={styles.success}>
          <h1>Order Confirmed!</h1>
          <p>
            Order <strong>{orderId}</strong> has been placed.
          </p>
          <Link
            to="/products"
            style={styles.link}
            onClick={() => dispatch(resetCheckout())}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1>Checkout</h1>

      {/* Progress bar */}
      <div style={styles.progress}>
        {["Shipping", "Payment", "Review"].map((label, i) => (
          <div key={label} style={{ ...styles.stepDot, background: i < currentStep ? "#6c63ff" : "#ddd" }}>
            {label}
          </div>
        ))}
      </div>

      {currentStep === 1 && (
        <div style={styles.card}>
          <h2>Shipping Information</h2>
          <input placeholder="Full name" style={styles.input} />
          <input placeholder="Address" style={styles.input} />
          <input placeholder="City" style={styles.input} />
          <button
            style={styles.btn}
            onClick={() => {
              trackEvent(CheckoutEvents.shippingCompleted());
              advanceStep("shipping_completed");
            }}
          >
            Continue to Payment
          </button>
        </div>
      )}

      {currentStep === 2 && (
        <div style={styles.card}>
          <h2>Payment</h2>
          <input placeholder="Card number" style={styles.input} />
          <div style={{ display: "flex", gap: 12 }}>
            <input placeholder="MM/YY" style={{ ...styles.input, flex: 1 }} />
            <input placeholder="CVC" style={{ ...styles.input, flex: 1 }} />
          </div>
          <button
            style={styles.btn}
            onClick={() => {
              trackEvent(CheckoutEvents.paymentCompleted("credit_card"));
              advanceStep("payment_completed");
            }}
          >
            Continue to Review
          </button>
        </div>
      )}

      {currentStep === 3 && (
        <div style={styles.card}>
          <h2>Review Order</h2>
          <ul>
            {items.map((i: CartItem) => (
              <li key={i.id}>
                {i.name} x{i.quantity} — ${(i.price * i.quantity).toFixed(2)}
              </li>
            ))}
          </ul>
          <p style={{ fontWeight: 700, fontSize: 20 }}>Total: ${total.toFixed(2)}</p>
          <button style={styles.btn} onClick={handleComplete}>
            Place Order
          </button>
        </div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 600, margin: "0 auto", padding: 24 },
  progress: { display: "flex", justifyContent: "space-between", margin: "24px 0" },
  stepDot: {
    flex: 1,
    textAlign: "center",
    padding: "8px 0",
    color: "#fff",
    borderRadius: 4,
    margin: "0 4px",
    fontSize: 13,
    fontWeight: 600,
  },
  card: { border: "1px solid #e0e0e0", borderRadius: 8, padding: 24, background: "#fff" },
  input: {
    display: "block",
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 6,
    border: "1px solid #ccc",
    fontSize: 14,
    boxSizing: "border-box",
  },
  btn: {
    width: "100%",
    padding: 14,
    background: "#6c63ff",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    fontSize: 16,
    cursor: "pointer",
    marginTop: 8,
  },
  success: { textAlign: "center", padding: 48 },
  link: { color: "#6c63ff", fontWeight: 600, textDecoration: "none" },
};

export default CheckoutPage;
