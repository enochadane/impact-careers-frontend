import { configureStore } from '@reduxjs/toolkit';

import { authApiSlice } from './auth/auth-api';
import authSlice from './auth/auth-slice';
import { userApiSlice } from './auth/user-api';
import { generalInfoApiSlice } from './onboarding/general-info/general-info-api';
import generalInfoSlice from './onboarding/general-info/general-info-slice';
import onboardingSlice from './onboarding/onboarding-slice';

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    onboarding: onboardingSlice.reducer,
    generalInfo: generalInfoSlice.reducer,
    [authApiSlice.reducerPath]: authApiSlice.reducer,
    [userApiSlice.reducerPath]: userApiSlice.reducer,
    [generalInfoApiSlice.reducerPath]: generalInfoApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(
      authApiSlice.middleware,
      userApiSlice.middleware,
      generalInfoApiSlice.middleware
    );
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
