import { baseQueryWithReauth } from "@/store/baseQuery";
import IWorkExperience, {
  IGetExperiencesResponse,
  IWorkExperienceResponse,
} from "@/types/onboarding/work-history";
import {
  convertMonthNameToNumber,
  dateToMonthYearFormat,
} from "@/utils/date-utils";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "survey/work-history";

function formatResponseToLocal(
  workHistory: IWorkExperienceResponse
): IWorkExperience {
  return {
    ...workHistory,
    startDate: dateToMonthYearFormat(new Date(workHistory.startDate)),
    endDate: dateToMonthYearFormat(new Date(workHistory.endDate)),
  };
}

function formatLocalToRequest(
  workHistory: IWorkExperience
): IWorkExperienceResponse {
  return {
    ...workHistory,
    startDate: new Date(
      parseInt(workHistory.startDate.year),
      convertMonthNameToNumber(workHistory.startDate.month)
    ),
    endDate: new Date(
      parseInt(workHistory.endDate.year),
      convertMonthNameToNumber(workHistory.endDate.month)
    ),
  };
}

export const workHistoryApiSlice = createApi({
  reducerPath: "onboarding/work-history/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["work-history"],
  endpoints(builder) {
    return {
      addExperience: builder.mutation<void, IWorkExperience>({
        query: (body: IWorkExperience) => {
          return {
            url: baseUrl,
            method: "POST",
            body: formatLocalToRequest(body),
          };
        },
        invalidatesTags: ["work-history"],
      }),

      deleteExperience: builder.mutation<any, string>({
        query: (id) => {
          return {
            url: `${baseUrl}/${id}`,
            method: "DELETE",
          };
        },
        invalidatesTags: ["work-history"],
      }),

      editExperience: builder.mutation<void, IWorkExperience>({
        query: (body) => {
          return {
            url: `${baseUrl}/${body.id}`,
            method: "PATCH",
            body: formatLocalToRequest(body),
          };
        },
        invalidatesTags: ["work-history"],
      }),

      getAllExperiences: builder.query<IWorkExperience[], void>({
        query: () => ({
          url: baseUrl,
          method: "GET",
        }),
        providesTags: ["work-history"],
        transformResponse: (response) =>
          (response as IGetExperiencesResponse).workHistories.map(
            formatResponseToLocal
          ),
      }),
    };
  },
});

export const {
  useAddExperienceMutation,
  useGetAllExperiencesQuery,
  useDeleteExperienceMutation,
  useEditExperienceMutation,
} = workHistoryApiSlice;
