export default interface IGeneralInfo {
  location: {
    country: string;
    region: string;
    city: string;
  };
  legallyAuthorized: boolean | undefined;
  about: string;
}

export const emptyGeneralInfo: IGeneralInfo = {
  location: {
    country: "",
    region: "",
    city: "",
  },
  legallyAuthorized: undefined,
  about: "",
};

export interface IGetGeneralInfoResponse {
  generalInfo: {
    legallyAuthorized: boolean;
    bio: string;
    currentCountry: string;
    currentRegion: string;
    currentCity: string;
  };
}

export interface IGeneralInfoRequest {
  legallyAuthorized: boolean;
  bio: string;
  currentCountry: string;
  currentRegion: string;
  currentCity: string;
}
