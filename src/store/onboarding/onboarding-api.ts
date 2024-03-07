import {
  CompletionStatus,
  IGetAllOnboardingResponse,
} from "@/types/onboarding";
import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQueryWithReauth } from "../baseQuery";

const baseUrl = "/survey/";

const onboardingApiSlice = createApi({
  reducerPath: "onboarding/api",
  baseQuery: baseQueryWithReauth,
  endpoints(builder) {
    return {
      getAll: builder.query<IGetAllOnboardingResponse, void>({
        query: () => {
          return { url: baseUrl };
        },
        transformResponse: (response: IGetAllOnboardingResponse) => ({
          ...response,
          survey: {
            ...response.survey,
            completionStatus:
              CompletionStatus[
                response.survey
                  .completionStatus as unknown as keyof typeof CompletionStatus
              ],
          },
        }),
      }),
    };
  },
});

export const { useGetAllQuery } = onboardingApiSlice;

export default onboardingApiSlice;
