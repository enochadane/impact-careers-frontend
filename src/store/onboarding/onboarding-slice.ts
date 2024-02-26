import ICertification, {
  emptyCertification,
} from "@/types/onboarding/certification";
import IEducation, { emptyEducation } from "@/types/onboarding/education";
import IOnboardingState from "@/types/onboarding/onboarding-state";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IOnboardingState = {
  currentStep: 2,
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
     * Common
     */
    stepBack(state) {
      state.currentStep--;
    },
    stepForward(state) {
      state.currentStep++;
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
