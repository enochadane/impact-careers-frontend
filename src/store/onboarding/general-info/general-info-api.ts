import { baseQueryWithReauth } from "@/store/baseQuery";
import { IGeneralInfoRequest } from "@/types/onboarding/general-info";
import { getCookie } from "@/utils/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const generalInfoApiSlice = createApi({
  reducerPath: "onboarding/general-info/api",
  baseQuery: baseQueryWithReauth,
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
          url: "survey/general-info",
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
