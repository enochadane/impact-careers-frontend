// import IEducation, { emptyEducation } from "@/types/onboarding/education";
// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// const initialState = {
//   educations: [
//     {
//       id: "1",
//       school: "Addis Ababa University",
//       degree: "Bachelors",
//       fieldOfStudy: "Software Engineering",
//       startDate: {
//         month: "05",
//         year: "1991",
//       },
//       endDate: {
//         month: "02",
//         year: "1995",
//       },
//       description: "I graduated from AAU with SWE BSc",
//     },
//   ] as IEducation[],
//   editingEducationIndex: 0,
//   modalEducation: emptyEducation,
//   showDeleteModal: false,
//   showEducationModal: false,
//   isModalEditing: false,
// };

// const cvEducationSlice = createSlice({
//   name: "onboarding/education",
//   initialState,
//   reducers: {
//     setEducations(state, action: PayloadAction<IEducation[]>) {
//       state.educations = action.payload;
//     },
//     addEducation(state, action: PayloadAction<IEducation>) {
//       state.educations.push(action.payload);
//     },
//     editEducation(state, action: PayloadAction<IEducation>) {
//       state.educations = state.educations.map((education, index) =>
//         index == state.editingEducationIndex ? action.payload : education
//       );
//     },
//     deleteEducation(state) {
//       state.educations = state.educations.filter(
//         (education, index) => index != state.editingEducationIndex
//       );
//     },
//     setEditingEducationIndex(state, action: PayloadAction<number>) {
//       state.editingEducationIndex = action.payload;
//     },
//     setModalEducation(state, action: PayloadAction<IEducation>) {
//       state.modalEducation = action.payload;
//     },
//     setShowDeleteEducationModal(state, action: PayloadAction<boolean>) {
//       state.showDeleteModal = action.payload;
//     },
//     setShowEducationModal(state, action: PayloadAction<boolean>) {
//       state.showEducationModal = action.payload;
//     },
//     setIsEducationModalEditing(state, action: PayloadAction<boolean>) {
//       state.isModalEditing = action.payload;
//     },
//   },
// });

// export const {
//   setEducations,
//   addEducation,
//   editEducation,
//   deleteEducation,
//   setModalEducation,
//   setShowDeleteEducationModal,
//   setEditingEducationIndex,
//   setShowEducationModal,
//   setIsEducationModalEditing,
// } = cvEducationSlice.actions;
// export default cvEducationSlice;
