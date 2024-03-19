import { IUploadedCV, IApplyJobState } from "@/types/main/jobs/apply";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IApplyJobState = {
  currentStep: 0,
  uploadedCV: null,
};

const applyJobSlice = createSlice({
  name: "main/jobs/apply",
  initialState,
  reducers: {
    setCurrentStep(state, action: PayloadAction<number>) {
      state.currentStep = action.payload;
    },
    setUploadedCV(state, action: PayloadAction<IUploadedCV>) {
      state.uploadedCV = action.payload;
    },
  },
});

export const { setCurrentStep, setUploadedCV } = applyJobSlice.actions;
export default applyJobSlice;
