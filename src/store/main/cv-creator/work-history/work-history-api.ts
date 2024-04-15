// import { baseQueryWithReauth } from "@/store/baseQuery";
// import {
//   IEditExperienceResponse,
//   IGetExperiencesResponse,
//   IPostExperienceResponse,
//   IWorkExperienceDateFormated,
// } from "@/types/onboarding/work-history";
// import { createApi } from "@reduxjs/toolkit/query/react";

// const baseUrl = "survey/work-history/";

// export const workHistoryApiSlice = createApi({
//   reducerPath: "onboarding/work-history/api",
//   baseQuery: baseQueryWithReauth,
//   tagTypes: ["work-history"],
//   endpoints(builder) {
//     return {
//       postExperience: builder.mutation<
//         IPostExperienceResponse,
//         IWorkExperienceDateFormated
//       >({
//         query: (body: IWorkExperienceDateFormated) => {
//           return {
//             url: baseUrl,
//             method: "POST",
//             body: body,
//           };
//         },
//         invalidatesTags: ["work-history"],
//       }),

//       deleteExperience: builder.mutation<any, string>({
//         query: (id) => {
//           return {
//             url: `${baseUrl}${id}`,
//             method: "DELETE",
//           };
//         },
//         invalidatesTags: ["work-history"],
//       }),

//       updateExperience: builder.mutation<
//         IEditExperienceResponse,
//         IWorkExperienceDateFormated
//       >({
//         query: (body) => {
//           return {
//             url: `${baseUrl}${body.id}`,
//             method: "PATCH",
//             body: body,
//           };
//         },
//         invalidatesTags: ["work-history"],
//       }),

//       getAllExperiences: builder.query<IGetExperiencesResponse, void>({
//         query: () => ({
//           url: baseUrl,
//           method: "GET",
//         }),
//         providesTags: ["work-history"],
//       }),
//     };
//   },
// });

// export const {
//   usePostExperienceMutation,
//   useGetAllExperiencesQuery,
//   useDeleteExperienceMutation,
//   useUpdateExperienceMutation,
// } = workHistoryApiSlice;
