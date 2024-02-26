import IEducation from "./education";
import ICertification from "./certification";
import IWorkExperience from "./work-history";
import IGeneralInfo from "./general-info";

export default interface IOnboardingState {
  currentStep: number;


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
