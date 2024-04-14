import { baseQueryWithReauth } from "@/store/baseQuery";
import ICertification, {
  ICertificationResponse,
  IGetCertificationsResponse,
} from "@/types/onboarding/certification";
import {
  convertMonthNameToNumber,
  convertMonthNumberToName,
} from "@/utils/date-utils";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "survey/certifications";

function formatCertificationResponseToLocal(
  certification: ICertificationResponse
): ICertification {
  const issueDate = new Date(certification.issueDate),
    expirationDate = new Date(certification.expirationDate);

  return {
    ...certification,
    issueDate: {
      month: convertMonthNumberToName(issueDate.getMonth()),
      year: issueDate.getFullYear().toString(),
    },
    expirationDate: {
      month: convertMonthNumberToName(expirationDate.getMonth()),
      year: expirationDate.getFullYear().toString(),
    },
  };
}

function formatLocalToCertificationResponse(
  certification: ICertification
): ICertificationResponse {
  return {
    ...certification,
    issueDate: new Date(
      parseInt(certification.issueDate.year),
      convertMonthNameToNumber(certification.issueDate.month)
    ),
    expirationDate: new Date(
      parseInt(certification.expirationDate.year),
      convertMonthNameToNumber(certification.expirationDate.month)
    ),
  };
}

export const certificationsApiSlice = createApi({
  reducerPath: "onboarding/certifications/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["certifications"],
  endpoints(builder) {
    return {
      addCertification: builder.mutation<void, ICertification>({
        query: (body) => {
          return {
            url: baseUrl,
            method: "POST",
            body: formatLocalToCertificationResponse(body),
          };
        },
        invalidatesTags: ["certifications"],
      }),

      deleteCertification: builder.mutation<any, string>({
        query: (id) => {
          return {
            url: `${baseUrl}/${id}`,
            method: "DELETE",
          };
        },
        invalidatesTags: ["certifications"],
      }),

      editCertification: builder.mutation<void, ICertification>({
        query: (body) => {
          return {
            url: `${baseUrl}/${body.id}`,
            method: "PATCH",
            body: formatLocalToCertificationResponse(body),
          };
        },
        invalidatesTags: ["certifications"],
      }),

      getAllCertifications: builder.query<ICertification[], void>({
        query: () => ({
          url: baseUrl,
          method: "GET",
        }),
        providesTags: ["certifications"],
        transformResponse: (response) =>
          (response as IGetCertificationsResponse).certifications.map(
            formatCertificationResponseToLocal
          ),
      }),
    };
  },
});

export const {
  useAddCertificationMutation,
  useDeleteCertificationMutation,
  useEditCertificationMutation,
  useGetAllCertificationsQuery,
} = certificationsApiSlice;
