import IEducation from "./education";
import ICertification from "./certification";
import IWorkExperience from "./work-history";
import IGeneralInfo from "./general-info";

export default interface IOnboardingState {
  currentStep: number;

  education: {
    educations: IEducation[];
    editingEducationIndex: number;
    modalEducation: IEducation;
    showDeleteModal: boolean;
    showEducationModal: boolean;
    isModalEditing: boolean;
  };
}
