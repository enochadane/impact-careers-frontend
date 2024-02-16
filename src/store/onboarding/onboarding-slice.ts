import { PayloadAction, createSlice } from "@reduxjs/toolkit";

import OnboardingState from "@/types/onboarding/onboarding-state";

const initialState: OnboardingState = {
  currentStep: 0,
  generalInfo: {
    location: {
      country: "",
      region: "",
      city: "",
    },
    legallyAuthorized: undefined,
    about: "",
  },
  skills: [],
};

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    // Current step
    stepBack(state) {
      state.currentStep--;
    },
    stepForward(state) {
      state.currentStep++;
    },
    // General Info
    setCountry(state, action: PayloadAction<string>) {
      state.generalInfo.location.country = action.payload;
    },
    setRegion(state, action: PayloadAction<string>) {
      state.generalInfo.location.region = action.payload;
    },
    setCity(state, action: PayloadAction<string>) {
      state.generalInfo.location.city = action.payload;
    },
    setLegallyAuthorized(state, action: PayloadAction<boolean>) {
      state.generalInfo.legallyAuthorized = action.payload;
    },
    setAbout(state, action: PayloadAction<string>) {
      state.generalInfo.about = action.payload;
    },
    // Skills
    addSkill(state, action: PayloadAction<string>) {
      state.skills.push(action.payload);
    },
    removeSkill(state, action: PayloadAction<string>) {
      state.skills = state.skills.filter((skill) => skill != action.payload);
    },
  },
});

export const {
  stepBack,
  stepForward,
  setLegallyAuthorized,
  setAbout,
  setCountry,
  setRegion,
  setCity,
  addSkill, removeSkill
} = onboardingSlice.actions;
export default onboardingSlice;
