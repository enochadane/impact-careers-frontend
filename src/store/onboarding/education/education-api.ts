import { IEducationDateFormatted } from "@/types/onboarding/education";
import { getCookie } from "@/utils/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const educationApiSlice = createApi({
  reducerPath: "onboarding/education/api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BACKEND_URL}/api/survey/educations/`,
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
      postEducation: builder.mutation({
        query: (body: IEducationDateFormatted) => {
          delete body.id;

          return {
            url: "",
            method: "POST",
            body: body,
          };
        },
      }),

      deleteEducation: builder.mutation({
        query: (id: string) => {
          return {
            url: `${id}`,
            method: "DELETE",
          };
        },
      }),

      updateEducation: builder.mutation({
        query: (body: IEducationDateFormatted) => {
          const id = body.id;
          delete body.id;
          console.log("the body is", body);
          return {
            url: `${id}`,
            method: "PATCH",
            body: body,
          };
        },
      }),

      getAllEducations: builder.query({
        query: () => ({
          url: "",
          method: "GET",
        }),
      }),
    };
  },
});

export const {
  usePostEducationMutation,
  useGetAllEducationsQuery,
  useDeleteEducationMutation,
  useUpdateEducationMutation,
} = educationApiSlice;
