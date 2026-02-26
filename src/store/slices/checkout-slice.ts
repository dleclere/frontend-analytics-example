import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type CheckoutStep = "idle" | "shipping" | "payment" | "review" | "complete";

interface CheckoutState {
  step: CheckoutStep;
  orderId: string | null;
}

const initialState: CheckoutState = {
  step: "idle",
  orderId: null,
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    startCheckout(state) {
      state.step = "shipping";
      state.orderId = null;
    },
    nextStep(state) {
      const order: CheckoutStep[] = ["idle", "shipping", "payment", "review", "complete"];
      const idx = order.indexOf(state.step);
      if (idx < order.length - 1) {
        state.step = order[idx + 1];
      }
    },
    completeCheckout(state, action: PayloadAction<{ orderId: string; total: number }>) {
      state.step = "complete";
      state.orderId = action.payload.orderId;
    },
    resetCheckout(state) {
      state.step = "idle";
      state.orderId = null;
    },
  },
});

export const { startCheckout, nextStep, completeCheckout, resetCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;
