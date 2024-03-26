import { IJobResponse, IJobsState } from "@/types/main/jobs/jobs";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IJobsState = {
  detailJob: null,
};

const jobsSlice = createSlice({
  name: "main/jobs",
  initialState,
  reducers: {
    setDetailJob(state, action: PayloadAction<IJobResponse | null>) {
      state.detailJob = action.payload;
    },
  },
});

export const { setDetailJob } = jobsSlice.actions;
export default jobsSlice;
