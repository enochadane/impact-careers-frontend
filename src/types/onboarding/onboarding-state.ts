import IWorkExperience from "./work-experience";

export default interface IOnboardingState {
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
  workHistory: {
    experiences: IWorkExperience[];
    editingExperienceIndex: number;
    modalExperience: IWorkExperience;
    showDeleteModal: boolean;
    showExperienceModal: boolean;
    isModalEditing: boolean;
  };
}
