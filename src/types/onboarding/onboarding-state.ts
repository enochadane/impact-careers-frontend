export default interface OnboardingState {
  currentStep: number;
  generalInfo: {
    location: {
      country: string;
      region: string;
      city: string;
    };
    legallyAuthorized: boolean | undefined;
    about: string;
  };
  skills: string[];
}
