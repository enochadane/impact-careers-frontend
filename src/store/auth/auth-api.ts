import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import OtpRequest from "@/types/auth/otp-request";
import SignupRequest from "@/types/auth/signup-request";
import LoginRequest from "@/types/auth/login-request";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const authApiSlice = createApi({
  reducerPath: "auth/api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BACKEND_URL}/api/auth/`,
  }),

  endpoints(builder) {
    return {
      signupUser: builder.mutation({
        query: (body: SignupRequest) => {
          return {
            url: "signup",
            method: "POST",
            body,
          };
        },
      }),

      verifySignupOtp: builder.mutation({
        query: (body: OtpRequest) => {
          return {
            url: "signup/verify-otp",
            method: "POST",
            body,
          };
        },
      }),

      loginUser: builder.mutation({
        query: (body: LoginRequest) => {
          return { url: "signin", method: "POST", body };
        },
      }),

      verifyLoginOtp: builder.mutation({
        query: (body: OtpRequest) => {
          return { url: "signin/verify-otp", method: "POST", body };
        },
      }),
    };
  },
});

export const {
  useSignupUserMutation,
  useVerifySignupOtpMutation,
  useLoginUserMutation,
  useVerifyLoginOtpMutation,
} = authApiSlice;
