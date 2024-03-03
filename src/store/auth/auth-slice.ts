import { KeyValuePair } from "@/types";
import { IAuthState } from "@/types/auth";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IAuthState = {
  token: "",
  signup: {
    role: "",
    firstName: "",
    lastName: "",
    email: "",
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
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
    },
    updateSignup(state, action: PayloadAction<KeyValuePair>) {
      state.signup = { ...state.signup, ...action.payload };
    },
    updateLogin(state, action: PayloadAction<KeyValuePair>) {
      state.login = { ...state.login, ...action.payload };
    },
  },
});

export const { setToken, updateSignup, updateLogin } = authSlice.actions;
export default authSlice;
