import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentStep: -1,
};

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    setCurrentStep(state, action: PayloadAction<number>) {
      state.currentStep = action.payload;
    },
    stepBack(state) {
      state.currentStep--;
    },
    stepForward(state) {
      state.currentStep++;
    },
  },
});

export const { stepBack, stepForward, setCurrentStep } =
  onboardingSlice.actions;
export default onboardingSlice;
