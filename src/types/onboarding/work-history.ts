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
  jobTitle: "Hello",
  companyName: "Hello",
  industry: "Hello",
  employmentType: "Hello",
  locationType: "Hello",
  startDate: {
    month: "Hello",
    year: "Hello",
  },
  endDate: {
    month: "Hello",
    year: "Hello",
  },
  description: "Hello",
};
