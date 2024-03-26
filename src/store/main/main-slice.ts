import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  currentPage: "jobs",
};

const mainSlice = createSlice({
  name: "main",
  initialState,
  reducers: {
    setCurrentPage(state, action: PayloadAction<string>) {
      state.currentPage = action.payload;
    },
  },
});

export const { setCurrentPage } = mainSlice.actions;
export default mainSlice;
