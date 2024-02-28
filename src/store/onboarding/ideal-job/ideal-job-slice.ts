import IIdealJob, { emptyIdealJob } from "@/types/onboarding/ideal-job";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState: IIdealJob = emptyIdealJob;

const idealJobSlice = createSlice({
  name: "onboarding/ideal-job",
  initialState,
  reducers: {
    setIdealJob(state, action: PayloadAction<IIdealJob>) {
      state = action.payload;
      return state;
    },
  },
});

export const { setIdealJob } = idealJobSlice.actions;
export default idealJobSlice;
