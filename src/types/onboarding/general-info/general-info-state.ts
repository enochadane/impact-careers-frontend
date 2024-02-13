export default interface GeneralInfoState {
  location: {
    country: string;
    region: string;
    city: string;
  };
  legallyAuthorized: boolean | undefined;
  about: string;
}
