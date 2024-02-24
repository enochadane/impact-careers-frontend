import { PayloadAction, createSlice } from "@reduxjs/toolkit";

import IGeneralInfo from "@/types/onboarding/general-info";

const initialState: IGeneralInfo = {
  location: {
    country: "",
    region: "",
    city: "",
  },
  legallyAuthorized: undefined,
  about: "",
};

const generalInfoSlice = createSlice({
  name: "onboarding/general-info",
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
  setLegallyAuthorized,
  setAbout,
  setCountry,
  setRegion,
  setCity,
} = generalInfoSlice.actions;
export default generalInfoSlice;
