export default interface IEducation {
  id?: string;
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
  description: string;
}

export const emptyEducation: IEducation = {
  id: "",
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

  description: "",
};

export interface IEducationDateFormatted {
  id?: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startDate: Date;
  endDate: Date;
  description: string;
}
export interface IGetEducationsResponse {
  educations: IEducationDateFormatted[];
}

export interface IPostEducationResponse {
  education: IEducationDateFormatted;
}

export interface IEditEducationResponse {
  updatedEducation: IEducationDateFormatted;
}
