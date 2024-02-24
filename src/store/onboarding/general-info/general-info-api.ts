import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { getCookie } from "@/utils/cookie";
import { IGeneralInfoRequest } from "@/types/onboarding/general-info";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const generalInfoApiSlice = createApi({
  reducerPath: "onboarding/general-info/api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BACKEND_URL}/api/survey/general-info`,
    prepareHeaders: (headers) => {
      const token = getCookie("jwtToken");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),

  endpoints(builder) {
    return {
      setGeneralInfo: builder.mutation({
        query: (body: IGeneralInfoRequest) => {
          return {
            url: "",
            method: "POST",
            body: body,
          };
        },
      }),

      getGeneralInfo: builder.query({
        query: () => ({
          url: "",
          method: "GET",
        }),
      }),

      updateGeneralInfo: builder.mutation({
        query: (body: IGeneralInfoRequest) => {
          return {
            url: "",
            method: "PATCH",
            body: body,
          };
        },
      }),
    };
  },
});

export const {
  useSetGeneralInfoMutation,
  useGetGeneralInfoQuery,
  useUpdateGeneralInfoMutation,
} = generalInfoApiSlice;
