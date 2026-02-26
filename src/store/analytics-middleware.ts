// ---------------------------------------------------------------------------
// Redux middleware that automatically emits domain events when specific
// actions are dispatched.  This keeps analytics concerns out of components
// and slice reducers.
// ---------------------------------------------------------------------------
import { Middleware } from "@reduxjs/toolkit";
import { analytics } from "../analytics";
import { CartEvents, CheckoutEvents, AuthEvents } from "../analytics/domain-events";
import { addToCart, removeFromCart, updateQuantity, CartItem } from "./slices/cart-slice";
import { startCheckout, completeCheckout } from "./slices/checkout-slice";
import { login, logout } from "./slices/auth-slice";

// Use Middleware without RootState to avoid circular reference (store imports middleware, middleware imports store)
export const analyticsMiddleware: Middleware = (storeApi) => (next) => (action) => {
  // Let the action hit the reducer first so state is up-to-date
  const result = next(action);
  const state = storeApi.getState();

  // ── Cart events ───────────────────────────────────────────────────────
  if (addToCart.match(action)) {
    const { id, name, price, quantity } = action.payload;
    analytics.trackEvent(CartEvents.addedToCart(id, name, quantity, price));
  }

  if (removeFromCart.match(action)) {
    const item = state.cart.items.find((i: CartItem) => i.id === action.payload);
    analytics.trackEvent(CartEvents.removedFromCart(action.payload, item?.name ?? "unknown"));
  }

  if (updateQuantity.match(action)) {
    analytics.trackEvent(CartEvents.quantityChanged(action.payload.id, action.payload.quantity));
  }

  // ── Checkout events ───────────────────────────────────────────────────
  if (startCheckout.match(action)) {
    const total = state.cart.items.reduce((sum: number, i: CartItem) => sum + i.price * i.quantity, 0);
    analytics.trackEvent(CheckoutEvents.started(total, state.cart.items.length));
  }

  if (completeCheckout.match(action)) {
    analytics.trackEvent(CheckoutEvents.purchaseCompleted(action.payload.orderId, action.payload.total));
  }

  // ── Auth events ───────────────────────────────────────────────────────
  if (login.match(action)) {
    analytics.trackEvent(AuthEvents.loginSuccess("email"));
    analytics.setUser(action.payload.id, { email: action.payload.email });
  }

  if (logout.match(action)) {
    analytics.trackEvent(AuthEvents.logout());
  }

  return result;
};
