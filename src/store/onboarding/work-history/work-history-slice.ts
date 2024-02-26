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

const workHistorySlice = createSlice({
  name: "onboarding/work-history",
  initialState,
  reducers: {
    addExperience(state) {
      state.experiences.push(state.modalExperience);
    },
    editExperience(state) {
      state.experiences = state.experiences.map((experience, index) =>
        index == state.editingExperienceIndex
          ? state.modalExperience
          : experience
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
  addExperience,
  editExperience,
  deleteExperience,
  setModalExperience,
  setShowDeleteExperienceModal,
  setEditingExperienceIndex,
  setShowExperienceModal,
  setIsExperienceModalEditing,
} = workHistorySlice.actions;
export default workHistorySlice;
