import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

import {
  IOtpRequest,
  ISignupRequest,
  ILoginRequest,
  ISignupResponse,
  IOtpResponse,
} from "@/types/auth";

export const authApiSlice = createApi({
  reducerPath: "auth/api",
  baseQuery: baseQuery,
  endpoints(builder) {
    return {
      signupUser: builder.mutation<ISignupResponse, ISignupRequest>({
        query: (body) => {
          return {
            url: "auth/signup",
            method: "POST",
            body,
          };
        },
      }),

      verifySignupOtp: builder.mutation<IOtpResponse, IOtpRequest>({
        query: (body: IOtpRequest) => {
          return {
            url: "auth/signup/verify-otp",
            method: "POST",
            body,
          };
        },
      }),

      loginUser: builder.mutation<any, ILoginRequest>({
        query: (body) => {
          return { url: "auth/signin", method: "POST", body };
        },
      }),

      verifyLoginOtp: builder.mutation<IOtpResponse, IOtpRequest>({
        query: (body) => {
          return { url: "auth/signin/verify-otp", method: "POST", body };
        },
      }),

      getGoogleSigninLink: builder.query<string, void>({
        query: () => {
          return {
            url: `auth/google`,
            method: "GET",
          };
        },
        transformResponse: (response: { url: string }) => response.url,
      }),

      googleSignin: builder.query<IOtpResponse, string>({
        query: (code) => {
          return {
            url: `auth/google/callback?code=${encodeURIComponent(code)}`,
            method: "GET",
          };
        },
      }),

      getLinkedinSigninLink: builder.query<string, void>({
        query: () => {
          return {
            url: `auth/linkedin`,
            method: "GET",
          };
        },
        transformResponse: (response: { url: string }) => response.url,
      }),

      linkedinSignin: builder.query<IOtpResponse, string>({
        query: (code) => {
          return {
            url: `auth/linkedin/callback?code=${encodeURIComponent(code)}`,
            method: "GET",
          };
        },
      }),

      getFacebookSigninLink: builder.query<string, void>({
        query: () => {
          return {
            url: `auth/facebook`,
            method: "GET",
          };
        },
        transformResponse: (response: { url: string }) => response.url,
      }),

      facebookSignin: builder.query<IOtpResponse, string>({
        query: (code) => {
          return {
            url: `auth/facebook/callback?code=${encodeURIComponent(code)}`,
            method: "GET",
          };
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
  useGetFacebookSigninLinkQuery,
  useGoogleSigninQuery,
  useGetGoogleSigninLinkQuery,
  useLinkedinSigninQuery,
  useFacebookSigninQuery,
  useGetLinkedinSigninLinkQuery,
} = authApiSlice;
