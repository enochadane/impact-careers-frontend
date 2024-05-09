import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "@/store/baseQuery";
import { IResume, IResumeDetail } from "@/types/main/cv-creator";

const fillEmpty = (response: any) => {
  return {
    skills: response.skills || [],
    educations:
      response.educations.map((ed: any) => ({
        school: ed.school || "",
        degree: ed.degree || "",
        fieldOfStudy: ed.fieldOfStudy || "",
        startDate: ed.startDate || "",
        endDate: ed.endDate || "",
        description: ed.description || "",
      })) || [],
    workHistories:
      response.workHistories.map((wk: any) => ({
        jobTitle: wk.jobTitle || "",
        companyName: wk.companyName || "",
        industry: wk.industry || "",
        employmentType: wk.employmentType || "",
        locationType: wk.locationType || "",
        startDate: wk.startDate || "",
        endDate: wk.endDate || "",
        description: wk.description || "",
      })) || [],
    certifications:
      response.certifications.map((cert: any) => ({
        title: cert.title || "",
        issuingOrganization: cert.issuingOrganization || "",
        issueDate: cert.issueDate || "",
        expirationDate: cert.expirationDate || "",
        credentialId: cert.credentialId || "",
        credentialUrl: cert.credentialUrl || "",
      })) || [],
    generalInfo: {
      name: response.generalInfo.name || "",
      email: response.generalInfo.email || "",
      bio: response.generalInfo.bio || "",
      currentCountry: response.generalInfo.currentCountry || "",
      currentRegion: response.generalInfo.currentRegion || "",
      currentCity: response.generalInfo.currentCity || "",
    },
  };
};

export const cvCreatorApiSlice = createApi({
  reducerPath: "main/cv-creator/api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["resumes", "resume"],
  endpoints(builder) {
    return {
      getAllResumes: builder.query<IResume[], void>({
        query: () => ({
          url: `resume/all`,
          method: "GET",
        }),
        providesTags: ["resumes"],
      }),

      getResume: builder.query<IResumeDetail, string>({
        query: (resumeId) => ({
          url: `resume/json-resume/${resumeId}`,
          method: "GET",
        }),
        providesTags: (result, error, resumeId) => [
          { type: "resume", id: resumeId },
        ],
        transformResponse: (response: any) => {
          return fillEmpty(
            typeof response.jsonResume.json == "string"
              ? JSON.parse(response.jsonResume.json)
              : response.jsonResume.json,
          );
        },
      }),

      editResume: builder.mutation<
        void,
        { resumeId: string; body: IResumeDetail }
      >({
        query: (req) => {
          console.log("request body is", req);
          return {
            url: `resume/json-resume/${req.resumeId}`,
            method: "PATCH",
            body: { json: req.body },
          };
        },
        invalidatesTags: (result, error, req) => [
          { type: "resume", id: req.resumeId },
        ],
      }),

      generateResume: builder.mutation<void, void>({
        query: () => ({
          url: `resume/generate`,
          method: "GET",
        }),
        invalidatesTags: ["resumes"],
      }),

      parseResume: builder.mutation<IResumeDetail, string>({
        query: (cv) => ({
          url: "resume/parse-json",
          method: "POST",
          body: { base64String: cv },
        }),
      }),
      generateResumeForJob: builder.mutation<IResume, string>({
        query: (jobId) => ({
          url: `resume/generate/${jobId}`,
          method: "GET",
        }),
        invalidatesTags: ["resumes"],
      }),
    };
  },
});

export const {
  useGenerateResumeMutation,
  useGetAllResumesQuery,
  useGetResumeQuery,
  useEditResumeMutation,
  useParseResumeMutation,
  useGenerateResumeForJobMutation,
} = cvCreatorApiSlice;
