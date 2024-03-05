import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { getCookie } from "@/utils/cookie";
import { ISkillsUpdateRequest } from "@/types/onboarding/skills";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const skillsApiSlice = createApi({
  reducerPath: "onboarding/skills/api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BACKEND_URL}/api/`,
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
      getSkills: builder.query({
        query: () => ({
          url: "survey/skills",
          method: "GET",
        }),
      }),

      updateSkills: builder.mutation({
        query: (body: ISkillsUpdateRequest) => {
          return {
            url: "survey/skills",
            method: "PATCH",
            body: body,
          };
        },
      }),

      getSkillsOptions: builder.query({
        query: () => ({
          url: "skills",
          method: "GET",
        }),
      }),
    };
  },
});

export const {
  useGetSkillsQuery,
  useUpdateSkillsMutation,
  useGetSkillsOptionsQuery,
} = skillsApiSlice;
