export default interface IFilters {
  locationType: string[];
  employmentType: string[];
  careerLevel: string[];
  education: string[];
  salarayRange: {
    min: number;
    max: number;
  };
  jobCategory: string[];
}

export const emptyFilters: IFilters = {
  locationType: [],
  employmentType: [],
  careerLevel: [],
  education: [],
  salarayRange: {
    min: 0,
    max: 5000,
  },
  jobCategory: [],
};
