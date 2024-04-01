import { baseQueryWithReauth } from "@/store/baseQuery";
import {
  ISkillsOptionsResponse,
  ISkillsUpdateRequest,
} from "@/types/onboarding/skills";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "survey/skills";

export const skillsApiSlice = createApi({
  reducerPath: "onboarding/skills/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Skills"],
  endpoints(builder) {
    return {
      getSkills: builder.query<ISkillsOptionsResponse, void>({
        query: () => ({
          url: baseUrl,
          method: "GET",
        }),
        providesTags: ["Skills"],
      }),

      updateSkills: builder.mutation<any, ISkillsUpdateRequest>({
        query: (body) => {
          return {
            url: baseUrl,
            method: "PATCH",
            body: body,
          };
        },
        invalidatesTags: ["Skills"],
      }),

      getSkillsOptions: builder.query<ISkillsOptionsResponse, void>({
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
