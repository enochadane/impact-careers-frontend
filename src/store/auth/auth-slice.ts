import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { KeyValuePair } from "@/types";
import { IAuthState } from "@/types/auth";

const initialState: IAuthState = {
  signup: {
    role: "",
    firstName: "",
    lastName: "",
    email: "",
    companyName: "",
    position: "",
    agreedToTerms: false,
  },
  login: {
    email: "",
    rememberMe: false,
  },
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    updateSignup(state, action: PayloadAction<KeyValuePair>) {
      state.signup = { ...state.signup, ...action.payload };
    },
    updateLogin(state, action: PayloadAction<KeyValuePair>) {
      state.login = { ...state.login, ...action.payload };
    },
  },
});

export const { updateSignup, updateLogin } = authSlice.actions;
export default authSlice;
