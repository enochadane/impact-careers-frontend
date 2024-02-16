import { configureStore } from "@reduxjs/toolkit";

import onboardingSlice from "./onboarding/onboarding-slice";
import authSlice from "./auth/auth-slice";

import { authApiSlice } from "./auth/auth-api";

export const store = configureStore({
  reducer: {
    onboarding: onboardingSlice.reducer,
    auth: authSlice.reducer,
    [authApiSlice.reducerPath]: authApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(authApiSlice.middleware);
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
