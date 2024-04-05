import { baseQueryWithReauth } from "@/store/baseQuery";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "jobs";

export interface IEnhancedResume {
  id: string;
  userId: string;
  pdfPath: string;
}

export const cvCreatorApiSlice = createApi({
  reducerPath: "main/cv-creator/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["resumes"],
  endpoints(builder) {
    return {
      getAllEnhancedResumes: builder.query<IEnhancedResume[], void>({
        query: () => ({
          url: `resume/all`,
          method: "GET",
        }),
        providesTags: ["resumes"],
      }),

      // getResumePdf: builder.query<File, string>({
      //   query: (filePath) => ({
      //     url: `resume/getPdf/${encodeURIComponent(filePath)}`,
      //     method: "GET",
      //   }),
      // }),

      enhanceResume: builder.mutation({
        query: (file: string) => ({
          url: `resume/enhance`,
          method: "POST",
          body: {
            parsedResume: file,
          },
        }),
        invalidatesTags: ["resumes"],
      }),
    };
  },
});

export const {
  useEnhanceResumeMutation,
  useGetAllEnhancedResumesQuery,
  // useGetResumePdfQuery,
} = cvCreatorApiSlice;
