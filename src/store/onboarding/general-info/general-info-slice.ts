import GeneralInfoState from "@/types/onboarding/general-info/general-info-state";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: GeneralInfoState = {
  location: {
    country: "",
    region: "",
    city: "",
  },
  legallyAuthorized: undefined,
  about: "",
};

const generalInfoSlice = createSlice({
  name: "general-info",
  initialState,
  reducers: {
    setCountry(state, action: PayloadAction<string>) {
      state.location.country = action.payload;
    },
    setRegion(state, action: PayloadAction<string>) {
      state.location.region = action.payload;
    },
    setCity(state, action: PayloadAction<string>) {
      state.location.city = action.payload;
    },
    setLegallyAuthorized(state, action: PayloadAction<boolean>) {
      state.legallyAuthorized = action.payload;
    },
    setAbout(state, action: PayloadAction<string>) {
      state.about = action.payload;
    },
  },
});

export const {
  setCountry,
  setRegion,
  setCity,
  setLegallyAuthorized,
  setAbout,
} = generalInfoSlice.actions;
export default generalInfoSlice.reducer;
