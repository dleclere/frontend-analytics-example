# Frontend Analytics Example

A demo React application showing how to integrate **Google Analytics 4** and **AWS CloudWatch RUM** using domain events and user journey tracking.

## Tech Stack

- **React 18** + TypeScript
- **React Router v6** – client-side routing with automatic page-view tracking
- **Redux Toolkit** – state management with an analytics middleware
- **Google Analytics 4** – page views, custom events, user identification (gtag.js)
- **AWS CloudWatch RUM** – real user monitoring (performance, errors, HTTP telemetry)

## Quick Start

```bash
npm install
npm start          # http://localhost:3000
```

No external analytics credentials are required to run locally — the **ConsoleAnalyticsProvider** logs every event to the browser console so you can see them in DevTools.

## Configuration

Copy `.env.example` to `.env` and fill in the values you need:

| Variable | Description |
|---|---|
| `REACT_APP_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID (e.g. `G-XXXXXXXXXX`) |
| `REACT_APP_CW_RUM_APP_ID` | CloudWatch RUM application ID |
| `REACT_APP_CW_RUM_IDENTITY_POOL_ID` | Cognito identity pool for unauthenticated access |
| `REACT_APP_CW_RUM_REGION` | AWS region (default `us-east-1`) |
| `REACT_APP_CW_RUM_APP_VERSION` | App version sent to RUM (default `1.0.0`) |
| `REACT_APP_CW_RUM_GUEST_ROLE_ARN` | IAM role ARN for guest access |
| `REACT_APP_CW_RUM_ENDPOINT` | Optional custom RUM endpoint |

Providers gracefully no-op when their env vars are missing.

## Architecture

```
src/
├── analytics/
│   ├── types.ts                   # Core interfaces (DomainEvent, Journey, AnalyticsProvider)
│   ├── analytics-manager.ts       # Fan-out manager – dispatches to all registered providers
│   ├── providers/
│   │   ├── google-analytics.ts    # GA4 via gtag.js
│   │   ├── cloudwatch-rum.ts      # AWS CloudWatch RUM via aws-rum-web
│   │   └── console-provider.ts    # Logs to browser console (always active)
│   └── domain-events/
│       ├── events.ts              # Domain event factories (Auth, Product, Cart, Checkout, Navigation)
│       └── journeys.ts            # JourneyManager for multi-step user flows
├── store/
│   ├── index.ts                   # Redux store with analytics middleware
│   ├── analytics-middleware.ts    # Auto-emits domain events on Redux actions
│   └── slices/                    # auth, cart, checkout slices
├── hooks/
│   ├── usePageTracking.ts         # Auto page-view on route change
│   └── useAnalytics.ts           # Convenience hook for firing events from components
├── pages/                         # Home, Products, Product Detail, Cart, Checkout, Login, Analytics Dashboard
├── components/                    # Navbar, ProductCard
└── data/products.ts               # Sample product data
```

## Analytics Integration Points

| Layer | Mechanism |
|---|---|
| **React Components** | `useAnalytics()` hook fires domain events directly |
| **React Router** | `usePageTracking()` hook automatically tracks route changes |
| **Redux** | `analyticsMiddleware` intercepts actions and emits events |
| **Journeys** | `JourneyManager` tracks multi-step flows across pages |

## Domain Events

### Authentication
| Event | Trigger |
|---|---|
| `auth.sign_up_started` | User opens sign-up form |
| `auth.sign_up_completed` | Successful registration |
| `auth.login_success` | Successful login |
| `auth.login_failure` | Failed login attempt |
| `auth.logout` | User logs out |

### Product
| Event | Trigger |
|---|---|
| `product.product_viewed` | Product detail page loaded |
| `product.product_searched` | User searches catalog (>2 chars) |
| `product.product_filtered` | User changes category filter |

### Cart (via Redux middleware)
| Event | Trigger |
|---|---|
| `cart.added_to_cart` | Item added to cart |
| `cart.removed_from_cart` | Item removed from cart |
| `cart.quantity_changed` | Quantity updated |

### Checkout
| Event | Trigger |
|---|---|
| `checkout.checkout_started` | User begins checkout flow |
| `checkout.shipping_completed` | Shipping step submitted |
| `checkout.payment_completed` | Payment step submitted |
| `checkout.purchase_completed` | Order placed successfully |
| `checkout.checkout_abandoned` | User leaves checkout without completing |

### Navigation
| Event | Trigger |
|---|---|
| `navigation.cta_clicked` | CTA button or link clicked |
| `engagement.feature_interaction` | Interaction with a specific feature |

## User Journeys

| Journey | Steps | Description |
|---|---|---|
| `product-discovery` | started → searched → filtered → (completed \| abandoned) | Tracks how users explore the product catalog |
| `checkout` | started → shipping → payment → review → (completed \| abandoned) | End-to-end checkout funnel with abandonment detection |

Journeys are automatically started when users enter the relevant pages and are abandoned if they navigate away before completing.

## Adding a New Analytics Provider

Implement the `AnalyticsProvider` interface and register it in `src/index.tsx`:

```typescript
import { AnalyticsProvider, DomainEvent, Journey, JourneyStep } from "./analytics/types";

class MyProvider implements AnalyticsProvider {
  name = "my-provider";
  initialize() { /* ... */ }
  trackPageView(path: string, title?: string) { /* ... */ }
  trackEvent(event: DomainEvent) { /* ... */ }
  trackJourneyStart(journey: Journey) { /* ... */ }
  trackJourneyStep(journey: Journey, step: JourneyStep) { /* ... */ }
  trackJourneyComplete(journey: Journey) { /* ... */ }
  setUser(userId: string, traits?: Record<string, unknown>) { /* ... */ }
}

// In src/index.tsx:
analytics.register(new MyProvider());
```

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Run dev server on port 3000 |
| `npm run build` | Production build to `build/` |
| `npm test` | Run tests |
