import { PayloadAction, createSlice } from "@reduxjs/toolkit";

import { emptyResumeDetail, IResumeDetail } from "@/types/main/cv-creator";

const initialState = {
  currentStep: -1,
  parsedResume: emptyResumeDetail,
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
    setParsedResume(state, action: PayloadAction<IResumeDetail>) {
      state.parsedResume = action.payload;
    },
  },
});

export const { stepBack, stepForward, setCurrentStep, setParsedResume } =
  onboardingSlice.actions;
export default onboardingSlice;
