import { baseQueryWithReauth } from "@/store/baseQuery";
import IGeneralInfo, {
  IGeneralInfoRequest,
  IGetGeneralInfoResponse,
} from "@/types/onboarding/general-info";
import { createApi } from "@reduxjs/toolkit/query/react";

const baseUrl = "survey/general-info";

function fromLocalToRequest(generalInfo: IGeneralInfo): IGeneralInfoRequest {
  return {
    legallyAuthorized: generalInfo.legallyAuthorized!,
    bio: generalInfo.about,
    currentCountry: generalInfo.location.country,
    currentRegion: generalInfo.location.region,
    currentCity: generalInfo.location.city,
  };
}

export const generalInfoApiSlice = createApi({
  reducerPath: "onboarding/general-info/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["general-info"],
  endpoints(builder) {
    return {
      createGeneralInfo: builder.mutation<any, IGeneralInfo>({
        query: (body) => {
          return {
            url: baseUrl,
            method: "POST",
            body: fromLocalToRequest(body),
          };
        },
        invalidatesTags: ["general-info"],
      }),
      getGeneralInfo: builder.query<IGeneralInfo, void>({
        query: () => ({
          url: baseUrl,
          method: "GET",
        }),
        providesTags: ["general-info"],
        transformResponse: (response) => {
          const resp = (response as IGetGeneralInfoResponse).generalInfo;
          return {
            location: {
              country: resp.currentCountry,
              region: resp.currentRegion,
              city: resp.currentCity,
            },
            legallyAuthorized: resp.legallyAuthorized,
            about: resp.bio,
          };
        },
      }),
      editGeneralInfo: builder.mutation<any, IGeneralInfo>({
        query: (body) => {
          return {
            url: baseUrl,
            method: "PATCH",
            body: fromLocalToRequest(body),
          };
        },
        invalidatesTags: ["general-info"],
      }),
    };
  },
});

export const {
  useCreateGeneralInfoMutation,
  useGetGeneralInfoQuery,
  useEditGeneralInfoMutation,
} = generalInfoApiSlice;
