import { baseQueryWithReauth } from "@/store/baseQuery";
import {
  IGetJobsResponse,
  IGetSavedJobsResponse,
} from "@/types/main/jobs/jobs";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "jobs/";

export const jobsApiSlice = createApi({
  reducerPath: "main/jobs/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["jobs", "saved-jobs"],
  endpoints(builder) {
    return {
      getJobs: builder.query<IGetJobsResponse, number>({
        query: (page) => ({
          url: `${baseUrl}?page=${page}`,
          method: "GET",
        }),
        providesTags: ["jobs"],
      }),
      getSavedJobs: builder.query<IGetSavedJobsResponse, void>({
        query: () => ({
          url: `users/saved-jobs`,
          method: "GET",
        }),
        providesTags: ["saved-jobs"],
      }),
      postSaveJob: builder.mutation<void, string>({
        query: (id) => ({
          url: `users/saved-jobs/${id}`,
          method: "POST",
        }),
        invalidatesTags: ["saved-jobs"],
      }),
    };
  },
});

export const { useGetJobsQuery, useGetSavedJobsQuery, usePostSaveJobMutation } =
  jobsApiSlice;
