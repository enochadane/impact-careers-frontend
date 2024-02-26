import AuthState from "@/types/auth/auth-state";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: AuthState = {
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
    // Signup
    setSignupRole(state, action: PayloadAction<string>) {
      state.signup.role = action.payload;
    },
    setSignupFirstName(state, action: PayloadAction<string>) {
      state.signup.firstName = action.payload;
    },
    setSignupLastName(state, action: PayloadAction<string>) {
      state.signup.lastName = action.payload;
    },
    setSignupEmail(state, action: PayloadAction<string>) {
      state.signup.email = action.payload;
    },
    setSignupAgreedToTerms(state, action: PayloadAction<boolean>) {
      state.signup.agreedToTerms = action.payload;
    },
    // Login
    setLoginEmail(state, action: PayloadAction<string>) {
      state.login.email = action.payload;
    },
    setLoginRememberMe(state, action: PayloadAction<boolean>) {
      state.login.rememberMe = action.payload;
    },
  },
});

export const {
  setToken,
  setSignupRole,
  setSignupFirstName,
  setSignupLastName,
  setSignupEmail,
  setSignupAgreedToTerms,
  setLoginEmail,
  setLoginRememberMe,
} = authSlice.actions;
export default authSlice;
