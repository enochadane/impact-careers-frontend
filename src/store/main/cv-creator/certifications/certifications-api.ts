// import { baseQueryWithReauth } from "@/store/baseQuery";
// import {
//   ICertificationDateFormatted,
//   IEditCertificationResponse,
//   IGetCertificationsResponse,
//   IPostCertificationResponse,
// } from "@/types/onboarding/certification";
// import { createApi } from "@reduxjs/toolkit/query/react";

// const baseUrl = "survey/certifications/";

// export const certificationsApiSlice = createApi({
//   reducerPath: "onboarding/certifications/api",
//   baseQuery: baseQueryWithReauth,
//   tagTypes: ["certifications"],
//   endpoints(builder) {
//     return {
//       postCertification: builder.mutation<
//         IPostCertificationResponse,
//         ICertificationDateFormatted
//       >({
//         query: (body) => {
//           return {
//             url: baseUrl,
//             method: "POST",
//             body: body,
//           };
//         },
//         invalidatesTags: ["certifications"],
//       }),

//       deleteCertification: builder.mutation<any, string>({
//         query: (id) => {
//           return {
//             url: `${baseUrl}${id}`,
//             method: "DELETE",
//           };
//         },
//         invalidatesTags: ["certifications"],
//       }),

//       updateCertification: builder.mutation<
//         IEditCertificationResponse,
//         ICertificationDateFormatted
//       >({
//         query: (body) => {
//           return {
//             url: `${baseUrl}${body.id}`,
//             method: "PATCH",
//             body: body,
//           };
//         },
//         invalidatesTags: ["certifications"],
//       }),

//       getAllCertifications: builder.query<IGetCertificationsResponse, void>({
//         query: () => ({
//           url: baseUrl,
//           method: "GET",
//         }),
//         providesTags: ["certifications"],
//       }),
//     };
//   },
// });

// export const {
//   usePostCertificationMutation,
//   useDeleteCertificationMutation,
//   useUpdateCertificationMutation,
//   useGetAllCertificationsQuery,
// } = certificationsApiSlice;
