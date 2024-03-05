import { baseQueryWithReauth } from "@/store/baseQuery";
import {
  IGeneralInfoRequest,
  IGeneralInfoResponse,
} from "@/types/onboarding/general-info";
import { createApi } from "@reduxjs/toolkit/query/react";

export const generalInfoApiSlice = createApi({
  reducerPath: "onboarding/general-info/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["general-info"],
  endpoints(builder) {
    const url = "survey/general-info";
    return {
      setGeneralInfo: builder.mutation<any, IGeneralInfoRequest>({
        query: (body) => {
          return {
            url,
            method: "POST",
            body: body,
          };
        },
        invalidatesTags: ["general-info"],
      }),

      getGeneralInfo: builder.query<IGeneralInfoResponse, void>({
        query: () => ({
          url,
          method: "GET",
        }),
        providesTags: ["general-info"],
      }),

      updateGeneralInfo: builder.mutation<any, IGeneralInfoRequest>({
        query: (body: IGeneralInfoRequest) => {
          return {
            url,
            method: "PATCH",
            body: body,
          };
        },
        invalidatesTags: ["general-info"],
      }),
    };
  },
});

export const {
  useSetGeneralInfoMutation,
  useGetGeneralInfoQuery,
  useUpdateGeneralInfoMutation,
} = generalInfoApiSlice;
