export default interface IWorkExperience {
  id: string;
  jobTitle: string;
  companyName: string;
  industry: string;
  employmentType: string;
  locationType: string;
  startDate: {
    month: string;
    year: string;
  };
  endDate: {
    month: string;
    year: string;
  };
  description: string;
}

export const emptyWorkExperience: IWorkExperience = {
  id: "",
  jobTitle: "",
  companyName: "",
  industry: "",
  employmentType: "",
  locationType: "",
  startDate: {
    month: "",
    year: "",
  },
  endDate: {
    month: "",
    year: "",
  },
  description: "",
};

export interface IWorkExperienceDateFormated {
  id: string;
  jobTitle: string;
  companyName: string;
  industry: string;
  employmentType: string;
  locationType: string;
  startDate: Date;
  endDate: Date;
  description: string;
}

export interface IGetExperiencesResponse {
  workHistories: IWorkExperienceDateFormated[];
}

export interface IPostExperienceResponse {
  workHistory: IWorkExperienceDateFormated;
}

export interface IEditExperienceResponse {
  updatedWorkHistory: IWorkExperienceDateFormated;
}
