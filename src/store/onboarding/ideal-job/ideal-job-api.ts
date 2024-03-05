import IIdealJob from "@/types/onboarding/ideal-job";
import { getCookie } from "@/utils/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const idealJobApiSlice = createApi({
  reducerPath: "onboarding/ideal-job/api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BACKEND_URL}/api/survey/ideal-job/`,
    prepareHeaders: (headers) => {
      const token = getCookie("accessToken");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),

  endpoints(builder) {
    return {
      postIdealJob: builder.mutation({
        query: (body: IIdealJob) => {
          return {
            url: "",
            method: "POST",
            body: body,
          };
        },
      }),

      updateIdealJob: builder.mutation({
        query: (body: IIdealJob) => {
          return {
            url: "",
            method: "PATCH",
            body: body,
          };
        },
      }),

      getIdealJob: builder.query({
        query: () => ({
          url: "",
          method: "GET",
        }),
      }),
    };
  },
});

export const {
  usePostIdealJobMutation,
  useGetIdealJobQuery,
  useUpdateIdealJobMutation,
} = idealJobApiSlice;
