import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "@/store/baseQuery";
import {
  IGetJobsResponse,
  IGetSavedJobsResponse,
  IGetRecommededJobsResponse,
  IJobResponse,
} from "@/types/main/jobs/jobs";
import { QueryStringObj } from "@/utils/misc";
import { objectToQueryString } from "@/utils/misc";

const baseUrl = "jobs";

export const jobsApiSlice = createApi({
  reducerPath: "main/jobs/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["jobs", "saved-jobs", "recommended-jobs"],
  endpoints(builder) {
    return {
      getJobs: builder.query<IGetJobsResponse, QueryStringObj>({
        query: (filters) => ({
          url: `${baseUrl}?${objectToQueryString(filters)}`,
          method: "GET",
        }),
        providesTags: ["jobs"],
      }),
      getRecommendedJobs: builder.query<IGetRecommededJobsResponse, number>({
        query: (page) => ({
          url: `${baseUrl}/recommended?page=${page}&pageSize=10`,
          method: "GET",
        }),
        providesTags: ["jobs"],
      }),
      getSavedJobs: builder.query<IGetSavedJobsResponse, number>({
        query: (page) => ({
          url: `${baseUrl}/saved?page=${page}&pageSize=10`,
          method: "GET",
        }),
        providesTags: ["saved-jobs"],
      }),
      postSaveJob: builder.mutation<void, string>({
        query: (id) => ({
          url: `${baseUrl}/saved/${id}`,
          method: "POST",
        }),
        invalidatesTags: ["saved-jobs"],
      }),
      getJobDetail: builder.query<IJobResponse, string>({
        query: (id) => ({
          url: `${baseUrl}/${id}`,
          method: "GET",
        }),
        transformResponse: (response: { job: IJobResponse }) => response.job,
      }),
    };
  },
});

export const {
  useGetJobsQuery,
  useGetSavedJobsQuery,
  useGetRecommendedJobsQuery,
  usePostSaveJobMutation,
  useGetJobDetailQuery,
} = jobsApiSlice;
