// import { baseQueryWithReauth } from "@/store/baseQuery";
// import {
//   IEducationDateFormatted,
//   IGetEducationsResponse,
//   IPostEducationResponse,
// } from "@/types/onboarding/education";
// import { createApi } from "@reduxjs/toolkit/query/react";

// const baseUrl = "survey/educations/";

// export const educationApiSlice = createApi({
//   reducerPath: "onboarding/education/api",
//   baseQuery: baseQueryWithReauth,
//   tagTypes: ["educations"],
//   endpoints(builder) {
//     return {
//       postEducation: builder.mutation<
//         IPostEducationResponse,
//         IEducationDateFormatted
//       >({
//         query: (body) => {
//           delete body.id;

//           return {
//             url: baseUrl,
//             method: "POST",
//             body: body,
//           };
//         },
//         invalidatesTags: ["educations"],
//       }),

//       deleteEducation: builder.mutation<any, string>({
//         query: (id) => {
//           return {
//             url: `${baseUrl}${id}`,
//             method: "DELETE",
//           };
//         },
//         invalidatesTags: ["educations"],
//       }),

//       updateEducation: builder.mutation({
//         query: (body: IEducationDateFormatted) => {
//           const id = body.id;
//           delete body.id;

//           return {
//             url: `${baseUrl}${id}`,
//             method: "PATCH",
//             body: body,
//           };
//         },
//         invalidatesTags: ["educations"],
//       }),

//       getAllEducations: builder.query<IGetEducationsResponse, void>({
//         query: () => ({
//           url: baseUrl,
//           method: "GET",
//         }),
//         providesTags: ["educations"],
//       }),
//     };
//   },
// });

// export const {
//   usePostEducationMutation,
//   useGetAllEducationsQuery,
//   useDeleteEducationMutation,
//   useUpdateEducationMutation,
// } = educationApiSlice;
