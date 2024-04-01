import IWorkExperience, {
  emptyWorkExperience,
} from "@/types/onboarding/work-history";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  experiences: [] as IWorkExperience[],
  editingExperienceIndex: 0,
  modalExperience: emptyWorkExperience,
  showDeleteModal: false,
  showExperienceModal: false,
  isModalEditing: false,
};

const cvWorkHistorySlice = createSlice({
  name: "cv-creator/work-history",
  initialState,
  reducers: {
    setExperiences(state, action: PayloadAction<IWorkExperience[]>) {
      state.experiences = action.payload;
    },
    addExperience(state, action: PayloadAction<IWorkExperience>) {
      state.experiences.push(action.payload);
    },
    editExperience(state, action: PayloadAction<IWorkExperience>) {
      state.experiences = state.experiences.map((experience, index) =>
        index == state.editingExperienceIndex ? action.payload : experience
      );
    },
    deleteExperience(state) {
      state.experiences = state.experiences.filter(
        (experience, index) => index != state.editingExperienceIndex
      );
    },
    setEditingExperienceIndex(state, action: PayloadAction<number>) {
      state.editingExperienceIndex = action.payload;
    },
    setModalExperience(state, action: PayloadAction<IWorkExperience>) {
      state.modalExperience = action.payload;
    },
    setShowDeleteExperienceModal(state, action: PayloadAction<boolean>) {
      state.showDeleteModal = action.payload;
    },
    setShowExperienceModal(state, action: PayloadAction<boolean>) {
      state.showExperienceModal = action.payload;
    },
    setIsExperienceModalEditing(state, action: PayloadAction<boolean>) {
      state.isModalEditing = action.payload;
    },
  },
});

export const {
  setExperiences,
  addExperience,
  editExperience,
  deleteExperience,
  setModalExperience,
  setShowDeleteExperienceModal,
  setEditingExperienceIndex,
  setShowExperienceModal,
  setIsExperienceModalEditing,
} = cvWorkHistorySlice.actions;
export default cvWorkHistorySlice;
