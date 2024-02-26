export default interface IGeneralInfo {
  location: {
    country: string;
    region: string;
    city: string;
  };
  legallyAuthorized: boolean | undefined;
  about: string;
}

export interface IGeneralInfoResponse {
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
