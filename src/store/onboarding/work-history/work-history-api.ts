import IWorkExperience, {
  IWorkExperienceDateFormated,
} from "@/types/onboarding/work-history";
import { getCookie } from "@/utils/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const workHistoryApiSlice = createApi({
  reducerPath: "onboarding/work-history/api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BACKEND_URL}/api/survey/work-history/`,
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
      postExperience: builder.mutation({
        query: (body: IWorkExperienceDateFormated) => {
          return {
            url: "",
            method: "POST",
            body: body,
          };
        },
      }),

      deleteExperience: builder.mutation({
        query: (id: string) => {
          return {
            url: `${id}`,
            method: "DELETE",
          };
        },
      }),

      updateExperience: builder.mutation({
        query: (body: IWorkExperienceDateFormated) => {
          return {
            url: `${body.id}`,
            method: "PATCH",
            body: body,
          };
        },
      }),

      getAllExperiences: builder.query({
        query: () => ({
          url: "",
          method: "GET",
        }),
      }),
    };
  },
});

export const {
  usePostExperienceMutation,
  useGetAllExperiencesQuery,
  useDeleteExperienceMutation,
  useUpdateExperienceMutation,
} = workHistoryApiSlice;
