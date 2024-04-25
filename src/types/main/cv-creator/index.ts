export interface IResume {
  id: string;
  userId: string;
  pdfPath: string;
}

export interface IResumeDetail {
  skills: string[];
  educations: {
    school: string;
    degree: string;
    fieldOfStudy: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];
  workHistories: {
    jobTitle: string;
    companyName: string;
    industry: string;
    employmentType: string;
    locationType: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];
  certifications: {
    title: string;
    issuingOrganization: string;
    issueDate: string;
    expirationDate: string;
    credentialId: string;
    credentialUrl: string;
  }[];
  generalInfo: {
    name: string;
    email: string;
    bio: string;
    currentCountry: string;
    currentRegion: string;
    currentCity: string;
  };
}

export const emptyResumeDetail: IResumeDetail = {
  skills: [],
  educations: [],
  workHistories: [],
  certifications: [],
  generalInfo: {
    name: "",
    email: "",
    bio: "",
    currentCountry: "",
    currentRegion: "",
    currentCity: "",
  },
};
