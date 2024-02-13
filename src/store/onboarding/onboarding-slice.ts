import { createSlice } from "@reduxjs/toolkit";

import GeneralInfo from "@/components/onboarding/GeneralInfo";
import Skills from "@/components/onboarding/skills/Skills";
import WorkHistory from "@/components/onboarding/WorkHistory";
import Certifications from "@/components/onboarding/Certifications";
import Education from "@/components/onboarding/Education";
import IdealJob from "@/components/onboarding/IdealJob";

const initialState = {
  currentStep: 0,
  components: [
    GeneralInfo,
    Skills,
    WorkHistory,
    Certifications,
    Education,
    IdealJob,
  ],
};

const onboardingSlice = createSlice({
  name: "general-info",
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
export default onboardingSlice.reducer;
