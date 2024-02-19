export default interface IWorkExperience {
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
