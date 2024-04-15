import { baseQueryWithReauth } from "@/store/baseQuery";
import IIdealJob, { IIdealJobResponse } from "@/types/onboarding/ideal-job";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "survey/ideal-job/";

export const idealJobApiSlice = createApi({
  reducerPath: "onboarding/ideal-job/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["ideal-job"],
  endpoints(builder) {
    return {
      postIdealJob: builder.mutation<IIdealJobResponse, IIdealJob>({
        query: (body) => {
          return {
            url: baseUrl,
            method: "POST",
            body: body,
          };
        },
        invalidatesTags: ["ideal-job"],
      }),

      updateIdealJob: builder.mutation<IIdealJobResponse, IIdealJob>({
        query: (body) => {
          return {
            url: baseUrl,
            method: "PATCH",
            body: body,
          };
        },
        invalidatesTags: ["ideal-job"],
      }),

      getIdealJob: builder.query<IIdealJobResponse, void>({
        query: () => ({
          url: baseUrl,
          method: "GET",
        }),
        providesTags: ["ideal-job"],
      }),
    };
  },
});

export const {
  usePostIdealJobMutation,
  useGetIdealJobQuery,
  useUpdateIdealJobMutation,
} = idealJobApiSlice;
