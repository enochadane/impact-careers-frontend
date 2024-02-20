import { PayloadAction, createSlice } from "@reduxjs/toolkit";

import IOnboardingState from "@/types/onboarding/onboarding-state";
import IWorkExperience, {
  emptyWorkExperience,
} from "@/types/onboarding/work-experience";
import ICertification, {
  emptyCertification,
} from "@/types/onboarding/certification";
import IEducation, { emptyEducation } from "@/types/onboarding/education";

const initialState: IOnboardingState = {
  currentStep: 5,
  generalInfo: {
    location: {
      country: "",
      region: "",
      city: "",
    },
    legallyAuthorized: undefined,
    about: "",
  },
  skills: [],
  workHistory: {
    experiences: [],
    editingExperienceIndex: 0,
    modalExperience: emptyWorkExperience,
    showDeleteModal: false,
    showExperienceModal: false,
    isModalEditing: false,
  },
  certification: {
    certifications: [],
    editingCertificationIndex: 0,
    modalCertification: emptyCertification,
    showDeleteModal: false,
    showCertificationModal: false,
    isModalEditing: false,
  },
  education: {
    educations: [],
    editingEducationIndex: 0,
    modalEducation: emptyEducation,
    showDeleteModal: false,
    showEducationModal: false,
    isModalEditing: false,
  },
};

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    /**
     * Current step
     */
    stepBack(state) {
      state.currentStep--;
    },
    stepForward(state) {
      state.currentStep++;
    },
    /**
     * General Info
     */
    setCountry(state, action: PayloadAction<string>) {
      state.generalInfo.location.country = action.payload;
    },
    setRegion(state, action: PayloadAction<string>) {
      state.generalInfo.location.region = action.payload;
    },
    setCity(state, action: PayloadAction<string>) {
      state.generalInfo.location.city = action.payload;
    },
    setLegallyAuthorized(state, action: PayloadAction<boolean>) {
      state.generalInfo.legallyAuthorized = action.payload;
    },
    setAbout(state, action: PayloadAction<string>) {
      state.generalInfo.about = action.payload;
    },
    /**
     * Skills
     */
    addSkill(state, action: PayloadAction<string>) {
      state.skills.push(action.payload);
    },
    removeSkill(state, action: PayloadAction<string>) {
      state.skills = state.skills.filter((skill) => skill != action.payload);
    },
    /**
     *  Work History
     */
    addExperience(state) {
      state.workHistory.experiences.push(state.workHistory.modalExperience);
    },
    editExperience(state) {
      state.workHistory.experiences = state.workHistory.experiences.map(
        (experience, index) =>
          index == state.workHistory.editingExperienceIndex
            ? state.workHistory.modalExperience
            : experience
      );
    },
    deleteExperience(state) {
      state.workHistory.experiences = state.workHistory.experiences.filter(
        (experience, index) => index != state.workHistory.editingExperienceIndex
      );
    },
    setEditingExperienceIndex(state, action: PayloadAction<number>) {
      state.workHistory.editingExperienceIndex = action.payload;
    },
    setModalExperience(state, action: PayloadAction<IWorkExperience>) {
      state.workHistory.modalExperience = action.payload;
    },
    setShowDeleteExperienceModal(state, action: PayloadAction<boolean>) {
      state.workHistory.showDeleteModal = action.payload;
    },
    setShowExperienceModal(state, action: PayloadAction<boolean>) {
      state.workHistory.showExperienceModal = action.payload;
    },
    setIsExperienceModalEditing(state, action: PayloadAction<boolean>) {
      state.workHistory.isModalEditing = action.payload;
    },
    /**
     * Certification
     */
    addCertification(state) {
      state.certification.certifications.push(
        state.certification.modalCertification
      );
    },
    editCertification(state) {
      state.certification.certifications =
        state.certification.certifications.map((certification, index) =>
          index == state.certification.editingCertificationIndex
            ? state.certification.modalCertification
            : certification
        );
    },
    deleteCertification(state) {
      state.certification.certifications =
        state.certification.certifications.filter(
          (certification, index) =>
            index != state.certification.editingCertificationIndex
        );
    },
    setEditingCertificationIndex(state, action: PayloadAction<number>) {
      state.certification.editingCertificationIndex = action.payload;
    },
    setModalCertification(state, action: PayloadAction<ICertification>) {
      state.certification.modalCertification = action.payload;
    },
    setShowDeleteCertificationModal(state, action: PayloadAction<boolean>) {
      state.certification.showDeleteModal = action.payload;
    },
    setShowCertificationModal(state, action: PayloadAction<boolean>) {
      state.certification.showCertificationModal = action.payload;
    },
    setIsCertificationModalEditing(state, action: PayloadAction<boolean>) {
      state.certification.isModalEditing = action.payload;
    },
    /**
     * Education
     */
    addEducation(state) {
      state.education.educations.push(state.education.modalEducation);
    },
    editEducation(state) {
      state.education.educations = state.education.educations.map(
        (education, index) =>
          index == state.education.editingEducationIndex
            ? state.education.modalEducation
            : education
      );
    },
    deleteEducation(state) {
      state.education.educations = state.education.educations.filter(
        (education, index) => index != state.education.editingEducationIndex
      );
    },
    setEditingEducationIndex(state, action: PayloadAction<number>) {
      state.education.editingEducationIndex = action.payload;
    },
    setModalEducation(state, action: PayloadAction<IEducation>) {
      state.education.modalEducation = action.payload;
    },
    setShowDeleteEducationModal(state, action: PayloadAction<boolean>) {
      state.education.showDeleteModal = action.payload;
    },
    setShowEducationModal(state, action: PayloadAction<boolean>) {
      state.education.showEducationModal = action.payload;
    },
    setIsEducationModalEditing(state, action: PayloadAction<boolean>) {
      state.education.isModalEditing = action.payload;
    },
  },
});

export const {
  stepBack,
  stepForward,
  setLegallyAuthorized,
  setAbout,
  setCountry,
  setRegion,
  setCity,
  addSkill,
  removeSkill,
  addExperience,
  editExperience,
  deleteExperience,
  setModalExperience,
  setShowDeleteExperienceModal,
  setEditingExperienceIndex,
  setShowExperienceModal,
  setIsExperienceModalEditing,
  addCertification,
  editCertification,
  deleteCertification,
  setModalCertification,
  setShowDeleteCertificationModal,
  setEditingCertificationIndex,
  setShowCertificationModal,
  setIsCertificationModalEditing,
  addEducation,
  editEducation,
  deleteEducation,
  setModalEducation,
  setShowDeleteEducationModal,
  setEditingEducationIndex,
  setShowEducationModal,
  setIsEducationModalEditing,
} = onboardingSlice.actions;
export default onboardingSlice;
