import { configureStore } from "@reduxjs/toolkit";

import { authApiSlice } from "./auth/auth-api";
import authSlice from "./auth/auth-slice";
import { userApiSlice } from "./auth/user-api";
import { certificationsApiSlice } from "./onboarding/certifications/certifications-api";
import certificationsSlice from "./onboarding/certifications/certifications-slice";
import { generalInfoApiSlice } from "./onboarding/general-info/general-info-api";
import generalInfoSlice from "./onboarding/general-info/general-info-slice";
import onboardingSlice from "./onboarding/onboarding-slice";
import { skillsApiSlice } from "./onboarding/skills/skills-api";
import skillsSlice from "./onboarding/skills/skills-slice";
import { workHistoryApiSlice } from "./onboarding/work-history/work-history-api";
import workHistorySlice from "./onboarding/work-history/work-history-slice";

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    onboarding: onboardingSlice.reducer,
    generalInfo: generalInfoSlice.reducer,
    workHistory: workHistorySlice.reducer,
    skills: skillsSlice.reducer,
    certifications: certificationsSlice.reducer,
    [authApiSlice.reducerPath]: authApiSlice.reducer,
    [userApiSlice.reducerPath]: userApiSlice.reducer,
    [generalInfoApiSlice.reducerPath]: generalInfoApiSlice.reducer,
    [skillsApiSlice.reducerPath]: skillsApiSlice.reducer,
    [workHistoryApiSlice.reducerPath]: workHistoryApiSlice.reducer,
    [certificationsApiSlice.reducerPath]: certificationsApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(
      authApiSlice.middleware,
      userApiSlice.middleware,
      generalInfoApiSlice.middleware,
      skillsApiSlice.middleware,
      workHistoryApiSlice.middleware,
      certificationsApiSlice.middleware
    );
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
