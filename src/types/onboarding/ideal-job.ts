export default interface IIdealJob {
  jobTitle: string;
  preferredIndustry: string;
  employmentType: string;
  locationType: string;
  preferredCompensation: string;
  preferredCountry: string;
  preferredRegion: string;
  preferredCity: string;
  skills: any[];
  desiredResponsibilities: string[];
  additionalComments: string;
}

export const emptyIdealJob: IIdealJob = {
  jobTitle: "",
  preferredIndustry: "",
  employmentType: "",
  locationType: "",
  preferredCompensation: "",
  preferredCountry: "",
  preferredRegion: "",
  preferredCity: "",
  skills: [],
  desiredResponsibilities: [],
  additionalComments: "",
};

export interface IIdealJobResponse {
  idealJob: IIdealJob;
}
