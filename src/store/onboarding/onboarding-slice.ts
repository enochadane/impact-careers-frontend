import { PayloadAction, createSlice } from "@reduxjs/toolkit";

import IOnboardingState from "@/types/onboarding/onboarding-state";
import IWorkExperience, {
  emptyWorkExperience,
} from "@/types/onboarding/work-experience";

const initialState: IOnboardingState = {
  currentStep: 0,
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
    setShowDeleteModal(state, action: PayloadAction<boolean>) {
      state.workHistory.showDeleteModal = action.payload;
    },
    setShowExperienceModal(state, action: PayloadAction<boolean>) {
      state.workHistory.showExperienceModal = action.payload;
    },
    setIsModalEditing(state, action: PayloadAction<boolean>) {
      state.workHistory.isModalEditing = action.payload;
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
  setShowDeleteModal,
  setEditingExperienceIndex,
  setShowExperienceModal,
  setIsModalEditing,
} = onboardingSlice.actions;
export default onboardingSlice;
