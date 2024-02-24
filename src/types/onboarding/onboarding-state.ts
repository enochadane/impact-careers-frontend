import IEducation from "./education";
import ICertification from "./certification";
import IWorkExperience from "./work-experience";
import IGeneralInfo from "./general-info";

export default interface IOnboardingState {
  currentStep: number;

  skills: string[];
  workHistory: {
    experiences: IWorkExperience[];
    editingExperienceIndex: number;
    modalExperience: IWorkExperience;
    showDeleteModal: boolean;
    showExperienceModal: boolean;
    isModalEditing: boolean;
  };
  certification: {
    certifications: ICertification[];
    editingCertificationIndex: number;
    modalCertification: ICertification;
    showDeleteModal: boolean;
    showCertificationModal: boolean;
    isModalEditing: boolean;
  };
  education: {
    educations: IEducation[];
    editingEducationIndex: number;
    modalEducation: IEducation;
    showDeleteModal: boolean;
    showEducationModal: boolean;
    isModalEditing: boolean;
  };
}
