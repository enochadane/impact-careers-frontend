// import ICertification, {
//   emptyCertification,
// } from "@/types/onboarding/certification";
// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// const initialState = {
//   certifications: [
//     {
//       id: "1",
//       title: "ML Specialization",
//       issuingOrganization: "Coursera",
//       issueDate: {
//         month: "10",
//         year: "2021",
//       },
//       expirationDate: {
//         month: "09",
//         year: "2030",
//       },
//       credentialId: "398dje83",
//       credentialUrl: "https://coursera.com/ml",
//     },
//   ] as ICertification[],
//   editingCertificationIndex: 0,
//   modalCertification: emptyCertification,
//   showDeleteModal: false,
//   showCertificationModal: false,
//   isModalEditing: false,
// };

// const cvCertificationsSlice = createSlice({
//   name: "onboarding/certifications",
//   initialState,
//   reducers: {
//     setCertifications(state, action: PayloadAction<ICertification[]>) {
//       state.certifications = action.payload;
//     },
//     addCertification(state, action: PayloadAction<ICertification>) {
//       state.certifications.push(action.payload);
//     },
//     editCertification(state, action: PayloadAction<ICertification>) {
//       state.certifications = state.certifications.map((certification, index) =>
//         index == state.editingCertificationIndex
//           ? action.payload
//           : certification
//       );
//     },
//     deleteCertification(state) {
//       state.certifications = state.certifications.filter(
//         (certification, index) => index != state.editingCertificationIndex
//       );
//     },
//     setEditingCertificationIndex(state, action: PayloadAction<number>) {
//       state.editingCertificationIndex = action.payload;
//     },
//     setModalCertification(state, action: PayloadAction<ICertification>) {
//       state.modalCertification = action.payload;
//     },
//     setShowDeleteCertificationModal(state, action: PayloadAction<boolean>) {
//       state.showDeleteModal = action.payload;
//     },
//     setShowCertificationModal(state, action: PayloadAction<boolean>) {
//       state.showCertificationModal = action.payload;
//     },
//     setIsCertificationModalEditing(state, action: PayloadAction<boolean>) {
//       state.isModalEditing = action.payload;
//     },
//   },
// });

// export const {
//   setCertifications,
//   addCertification,
//   editCertification,
//   deleteCertification,
//   setModalCertification,
//   setShowDeleteCertificationModal,
//   setEditingCertificationIndex,
//   setShowCertificationModal,
//   setIsCertificationModalEditing,
// } = cvCertificationsSlice.actions;
// export default cvCertificationsSlice;
