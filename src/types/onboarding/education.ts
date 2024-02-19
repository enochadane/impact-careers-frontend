export default interface IEducation {
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: {
    month: string;
    year: string;
  };
  endDate: {
    month: string;
    year: string;
  };
  grade: string;
  description: string;
}

export const emptyEducation: IEducation = {
  school: "",
  degree: "",
  fieldOfStudy: "",
  startDate: {
    month: "",
    year: "",
  },
  endDate: {
    month: "",
    year: "",
  },
  grade: "",
  description: "",
};
