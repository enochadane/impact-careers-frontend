import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentStep: 0,
};

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    stepBack(state) {
      state.currentStep--;
    },
    stepForward(state) {
      state.currentStep++;
    },
  },
});

export const { stepBack, stepForward } = onboardingSlice.actions;
export default onboardingSlice;
