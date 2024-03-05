import { ICertificationDateFormatted } from "@/types/onboarding/certification";
import { getCookie } from "@/utils/cookie";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const certificationsApiSlice = createApi({
  reducerPath: "onboarding/certifications/api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BACKEND_URL}/api/survey/certifications/`,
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
      postCertification: builder.mutation({
        query: (body: ICertificationDateFormatted) => {
          return {
            url: "",
            method: "POST",
            body: body,
          };
        },
      }),

      deleteCertification: builder.mutation({
        query: (id: string) => {
          return {
            url: `${id}`,
            method: "DELETE",
          };
        },
      }),

      updateCertification: builder.mutation({
        query: (body: ICertificationDateFormatted) => {
          return {
            url: `${body.id}`,
            method: "PATCH",
            body: body,
          };
        },
      }),

      getAllCertifications: builder.query({
        query: () => ({
          url: "",
          method: "GET",
        }),
      }),
    };
  },
});

export const {
  usePostCertificationMutation,
  useDeleteCertificationMutation,
  useUpdateCertificationMutation,
  useGetAllCertificationsQuery,
} = certificationsApiSlice;
