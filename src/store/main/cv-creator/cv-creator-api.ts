import { baseQueryWithReauth } from "@/store/baseQuery";
import {} from "@/types/main/jobs/jobs";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "jobs";

export const cvCreatorApiSlice = createApi({
  reducerPath: "main/cv-creator/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [],
  endpoints(builder) {
    return {
      enhanceResume: builder.mutation({
        query: (file: string) => ({
          url: `resume/enhance`,
          method: "POST",
          body: {
            parsedResume: file,
          },
        }),
        invalidatesTags: [],
      }),
    };
  },
});

export const { useEnhanceResumeMutation } = cvCreatorApiSlice;
