import IEducation, { emptyEducation } from "@/types/onboarding/education";
import IOnboardingState from "@/types/onboarding/onboarding-state";

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IOnboardingState = {
  currentStep: 0,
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
