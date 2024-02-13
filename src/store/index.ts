import { configureStore } from "@reduxjs/toolkit";

import generalInfoSlice from "./onboarding/general-info/general-info-slice";
import onboardingSlice from "./onboarding/onboarding-slice";
import skillsSlice from "./onboarding/skills/skills-slice";
import userSlice from "./auth/user-slice";
import { authApiSlice } from "./auth/auth-api";

export const store = configureStore({
  reducer: {
    generalInfo: generalInfoSlice,
    onboarding: onboardingSlice,
    skills: skillsSlice,
    user: userSlice,
    [authApiSlice.reducerPath]: authApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(authApiSlice.middleware);
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
