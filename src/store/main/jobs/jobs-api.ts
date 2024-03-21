import { baseQueryWithReauth } from "@/store/baseQuery";
import { IGetJobsResponse } from "@/types/main/jobs/jobs";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "jobs/";

export const jobsApiSlice = createApi({
  reducerPath: "main/jobs/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["jobs"],
  endpoints(builder) {
    return {
      getJobs: builder.query<IGetJobsResponse[], void>({
        query: () => ({
          url: baseUrl,
          method: "GET",
        }),
        providesTags: ["jobs"],
      }),
    };
  },
});

export const { useGetJobsQuery } = jobsApiSlice;
