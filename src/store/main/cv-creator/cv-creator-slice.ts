import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  currentStep: -1,
};

const cvCreatorSlice = createSlice({
  name: "cv-creator",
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

export const { stepBack, stepForward, setCurrentStep } = cvCreatorSlice.actions;
export default cvCreatorSlice;
