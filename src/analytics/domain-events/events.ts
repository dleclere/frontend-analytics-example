// ---------------------------------------------------------------------------
// Domain event definitions
//
// Domain events represent meaningful user interactions at a business level,
// rather than raw UI events.  Each factory function returns a DomainEvent
// that any analytics provider can consume.
// ---------------------------------------------------------------------------
import { DomainEvent } from "../types";

// ── Authentication ──────────────────────────────────────────────────────────

export const AuthEvents = {
  signUpStarted: (): DomainEvent => ({
    category: "auth",
    action: "sign_up_started",
    label: "User began the sign-up flow",
  }),

  signUpCompleted: (method: string): DomainEvent => ({
    category: "auth",
    action: "sign_up_completed",
    label: method,
    metadata: { method },
  }),

  loginSuccess: (method: string): DomainEvent => ({
    category: "auth",
    action: "login_success",
    label: method,
    metadata: { method },
  }),

  loginFailure: (reason: string): DomainEvent => ({
    category: "auth",
    action: "login_failure",
    label: reason,
    metadata: { reason },
  }),

  logout: (): DomainEvent => ({
    category: "auth",
    action: "logout",
  }),
};

// ── Product / Catalog ───────────────────────────────────────────────────────

export const ProductEvents = {
  viewed: (productId: string, productName: string): DomainEvent => ({
    category: "product",
    action: "product_viewed",
    label: productName,
    metadata: { product_id: productId },
  }),

  searched: (query: string, resultsCount: number): DomainEvent => ({
    category: "product",
    action: "product_searched",
    label: query,
    value: resultsCount,
    metadata: { query, results_count: resultsCount },
  }),

  filtered: (filterType: string, filterValue: string): DomainEvent => ({
    category: "product",
    action: "product_filtered",
    label: `${filterType}:${filterValue}`,
    metadata: { filter_type: filterType, filter_value: filterValue },
  }),
};

// ── Cart / Checkout ─────────────────────────────────────────────────────────

export const CartEvents = {
  addedToCart: (productId: string, productName: string, quantity: number, price: number): DomainEvent => ({
    category: "cart",
    action: "added_to_cart",
    label: productName,
    value: price * quantity,
    metadata: { product_id: productId, quantity, price },
  }),

  removedFromCart: (productId: string, productName: string): DomainEvent => ({
    category: "cart",
    action: "removed_from_cart",
    label: productName,
    metadata: { product_id: productId },
  }),

  quantityChanged: (productId: string, newQuantity: number): DomainEvent => ({
    category: "cart",
    action: "quantity_changed",
    value: newQuantity,
    metadata: { product_id: productId },
  }),
};

export const CheckoutEvents = {
  started: (cartTotal: number, itemCount: number): DomainEvent => ({
    category: "checkout",
    action: "checkout_started",
    value: cartTotal,
    metadata: { item_count: itemCount, cart_total: cartTotal },
  }),

  shippingCompleted: (): DomainEvent => ({
    category: "checkout",
    action: "shipping_completed",
  }),

  paymentCompleted: (paymentMethod: string): DomainEvent => ({
    category: "checkout",
    action: "payment_completed",
    label: paymentMethod,
    metadata: { payment_method: paymentMethod },
  }),

  purchaseCompleted: (orderId: string, total: number): DomainEvent => ({
    category: "checkout",
    action: "purchase_completed",
    label: orderId,
    value: total,
    metadata: { order_id: orderId, total },
  }),

  abandoned: (step: string, cartTotal: number): DomainEvent => ({
    category: "checkout",
    action: "checkout_abandoned",
    label: step,
    value: cartTotal,
    metadata: { step, cart_total: cartTotal },
  }),
};

// ── Navigation / Engagement ─────────────────────────────────────────────────

export const NavigationEvents = {
  ctaClicked: (ctaName: string, location: string): DomainEvent => ({
    category: "navigation",
    action: "cta_clicked",
    label: ctaName,
    metadata: { location },
  }),

  featureInteraction: (featureName: string, interactionType: string): DomainEvent => ({
    category: "engagement",
    action: "feature_interaction",
    label: `${featureName}:${interactionType}`,
    metadata: { feature: featureName, interaction: interactionType },
  }),
};
