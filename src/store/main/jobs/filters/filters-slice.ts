import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import IFilters, { emptyFilters } from "@/types/main/jobs/filters";

const initialState: IFilters = emptyFilters;

const filtersSlice = createSlice({
  name: "main/jobs/filters",
  initialState,
  reducers: {
    updateFilters(state, action: PayloadAction<IFilters>) {
      state = action.payload;
      return state;
    },
  },
});

export const { updateFilters } = filtersSlice.actions;
export default filtersSlice;
