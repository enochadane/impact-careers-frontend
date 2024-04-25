import { emptyResumeDetail, IResumeDetail } from "@/types/main/cv-creator";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  currentStep: 0,
  cvDetailId: "",
  cvDetail: emptyResumeDetail,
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
    setCVDetailId(state, action: PayloadAction<string>) {
      state.cvDetailId = action.payload;
    },
    setCVDetail(state, action: PayloadAction<IResumeDetail>) {
      state.cvDetail = action.payload;
    },
  },
});

export const {
  stepBack,
  stepForward,
  setCurrentStep,
  setCVDetailId,
  setCVDetail,
} = cvCreatorSlice.actions;
export default cvCreatorSlice;
