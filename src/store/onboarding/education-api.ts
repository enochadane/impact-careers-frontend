import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "@/store/baseQuery";
import IEducation, {
  IEducationResponse,
  IGetEducationsResponse,
} from "@/types/onboarding/education";
import {
  convertMonthNameToNumber,
  dateToMonthYearFormat,
} from "@/utils/date-utils";

const baseUrl = "survey/educations";

function formatResponseToLocal(education: IEducationResponse): IEducation {
  return {
    ...education,
    startDate: dateToMonthYearFormat(new Date(education.startDate)),
    endDate: dateToMonthYearFormat(new Date(education.endDate)),
  };
}

function formatLocalToRequest(education: IEducation): IEducationResponse {
  return {
    school: education.school,
    degree: education.degree,
    fieldOfStudy: education.fieldOfStudy,
    description: education.fieldOfStudy,
    startDate: new Date(
      parseInt(education.startDate.year),
      convertMonthNameToNumber(education.startDate.month),
    ),
    endDate: new Date(
      parseInt(education.endDate.year),
      convertMonthNameToNumber(education.endDate.month),
    ),
  };
}

export const educationApiSlice = createApi({
  reducerPath: "onboarding/education/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["educations"],
  endpoints(builder) {
    return {
      addEducation: builder.mutation<void, IEducation>({
        query: (body) => {
          return {
            url: baseUrl,
            method: "POST",
            body: formatLocalToRequest(body),
          };
        },
        invalidatesTags: ["educations"],
      }),
      deleteEducation: builder.mutation<void, string>({
        query: (id) => {
          return {
            url: `${baseUrl}/${id}`,
            method: "DELETE",
          };
        },
        invalidatesTags: ["educations"],
      }),
      editEducation: builder.mutation<void, IEducation>({
        query: (body) => {
          return {
            url: `${baseUrl}/${body.id}`,
            method: "PATCH",
            body: formatLocalToRequest(body),
          };
        },
        invalidatesTags: ["educations"],
      }),
      getAllEducations: builder.query<IEducation[], void>({
        query: () => ({
          url: baseUrl,
          method: "GET",
        }),
        providesTags: ["educations"],
        transformResponse: (response) =>
          (response as IGetEducationsResponse).educations.map(
            formatResponseToLocal,
          ),
      }),
    };
  },
});

export const {
  useAddEducationMutation,
  useGetAllEducationsQuery,
  useDeleteEducationMutation,
  useEditEducationMutation,
} = educationApiSlice;
