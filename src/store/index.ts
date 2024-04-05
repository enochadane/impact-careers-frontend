import { configureStore } from "@reduxjs/toolkit";

import { authApiSlice } from "./auth/auth-api";
import authSlice from "./auth/auth-slice";
import { userApiSlice } from "./auth/user-api";
import cvCertificationsSlice from "./main/cv-creator/certifications/certifications-slice";
import { cvCreatorApiSlice } from "./main/cv-creator/cv-creator-api";
import cvCreatorSlice from "./main/cv-creator/cv-creator-slice";
import cvEducationSlice from "./main/cv-creator/education/education-slice";
import cvSkillsSlice from "./main/cv-creator/skills/skills-slice";
import cvWorkHistorySlice from "./main/cv-creator/work-history/work-history-slice";
import applyJobSlice from "./main/jobs/apply/apply-slice";
import filtersSlice from "./main/jobs/filters/filters-slice";
import { jobsApiSlice } from "./main/jobs/jobs-api";
import mainSlice from "./main/main-slice";
import { certificationsApiSlice } from "./onboarding/certifications/certifications-api";
import certificationsSlice from "./onboarding/certifications/certifications-slice";
import { educationApiSlice } from "./onboarding/education/education-api";
import educationSlice from "./onboarding/education/education-slice";
import { generalInfoApiSlice } from "./onboarding/general-info/general-info-api";
import generalInfoSlice from "./onboarding/general-info/general-info-slice";
import { idealJobApiSlice } from "./onboarding/ideal-job/ideal-job-api";
import idealJobSlice from "./onboarding/ideal-job/ideal-job-slice";
import onboardingApiSlice from "./onboarding/onboarding-api";
import onboardingSlice from "./onboarding/onboarding-slice";
import { skillsApiSlice } from "./onboarding/skills/skills-api";
import skillsSlice from "./onboarding/skills/skills-slice";
import { workHistoryApiSlice } from "./onboarding/work-history/work-history-api";
import workHistorySlice from "./onboarding/work-history/work-history-slice";

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    onboarding: onboardingSlice.reducer,
    generalInfo: generalInfoSlice.reducer,
    workHistory: workHistorySlice.reducer,
    skills: skillsSlice.reducer,
    certifications: certificationsSlice.reducer,
    education: educationSlice.reducer,
    idealJob: idealJobSlice.reducer,
    jobsfilters: filtersSlice.reducer,
    applyjob: applyJobSlice.reducer,
    cvCreator: cvCreatorSlice.reducer,
    cvWorkHistory: cvWorkHistorySlice.reducer,
    cvEducation: cvEducationSlice.reducer,
    cvCertifications: cvCertificationsSlice.reducer,
    cvSkills: cvSkillsSlice.reducer,
    [authApiSlice.reducerPath]: authApiSlice.reducer,
    [userApiSlice.reducerPath]: userApiSlice.reducer,
    [onboardingApiSlice.reducerPath]: onboardingApiSlice.reducer,
    [generalInfoApiSlice.reducerPath]: generalInfoApiSlice.reducer,
    [skillsApiSlice.reducerPath]: skillsApiSlice.reducer,
    [workHistoryApiSlice.reducerPath]: workHistoryApiSlice.reducer,
    [certificationsApiSlice.reducerPath]: certificationsApiSlice.reducer,
    [educationApiSlice.reducerPath]: educationApiSlice.reducer,
    [idealJobApiSlice.reducerPath]: idealJobApiSlice.reducer,
    [jobsApiSlice.reducerPath]: jobsApiSlice.reducer,
    [mainSlice.reducerPath]: mainSlice.reducer,
    [cvCreatorApiSlice.reducerPath]: cvCreatorApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(
      authApiSlice.middleware,
      userApiSlice.middleware,
      onboardingApiSlice.middleware,
      generalInfoApiSlice.middleware,
      skillsApiSlice.middleware,
      workHistoryApiSlice.middleware,
      certificationsApiSlice.middleware,
      educationApiSlice.middleware,
      idealJobApiSlice.middleware,
      jobsApiSlice.middleware,
      cvCreatorApiSlice.middleware
    );
  },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
