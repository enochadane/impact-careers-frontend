// "use client";

// import { useEffect } from "react";
// import toast from "react-hot-toast";

// import Button from "@/components/common/Button";
// import Input from "@/components/common/Input";
// import Modal, { ModalProps } from "@/components/common/Modal";
// import SearchWithDropdown from "@/components/common/SearchWithDropdown";
// import monthsOfYear from "@/constants/months-of-year";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// // import {
// //   usePostCertificationMutation,
// //   useUpdateCertificationMutation,
// // } from "@/store/onboarding/certifications/certifications-api";
// import {
//   addCertification,
//   editCertification,
//   setModalCertification,
//   setShowCertificationModal,
//   setShowDeleteCertificationModal,
// } from "@/store/main/cv-creator/certifications/certifications-slice";
// import ICertification, {
//   ICertificationDateFormatted,
//   IPostCertificationResponse,
// } from "@/types/onboarding/certification";
// import { stringToDate } from "@/utils/date-utils";
// import generateYearList from "@/utils/generate-year-list";

// import { PulseLoader } from "react-spinners";
// export default function CertificationModal({ open, setOpen }: ModalProps) {
//   const dispatch = useAppDispatch();

//   const currentCertification = useAppSelector(
//     (state) => state.cvCertifications.modalCertification
//   );
//   const isEditing = useAppSelector(
//     (state) => state.cvCertifications.isModalEditing
//   );

//   const isCertificationCompleted = () => {
//     return (
//       currentCertification.title &&
//       currentCertification.issuingOrganization &&
//       currentCertification.issueDate.month &&
//       currentCertification.issueDate.year &&
//       currentCertification.expirationDate.month &&
//       currentCertification.expirationDate.year &&
//       currentCertification.credentialId &&
//       currentCertification.credentialUrl
//     );
//   };

//   const certificationDateFormatter = (
//     certification: ICertification
//   ): ICertificationDateFormatted => {
//     return {
//       ...certification,
//       issueDate: stringToDate(
//         certification.issueDate.month,
//         certification.issueDate.year
//       ),
//       expirationDate: stringToDate(
//         certification.expirationDate.month,
//         certification.expirationDate.year
//       ),
//     };
//   };

//   // const [
//   //   postCertification,
//   //   {
//   //     data: postCertificationData,
//   //     isSuccess: isPostCertificationSuccess,
//   //     isError: isPostCertificationError,
//   //     isLoading: isPostCertificationLoading,
//   //   },
//   // ] = usePostCertificationMutation();

//   // const [
//   //   updateCertification,
//   //   {
//   //     isSuccess: isUpdateCertificationSuccess,
//   //     isError: isUpdateCertificationError,
//   //     isLoading: isUpdateCertificationLoading,
//   //   },
//   // ] = useUpdateCertificationMutation();

//   // useEffect(() => {
//   //   if (isPostCertificationSuccess) {
//   //     if (postCertificationData) {
//   //       const data = (postCertificationData as IPostCertificationResponse)
//   //         .certification;
//   //       dispatch(addCertification({ ...currentCertification, id: data.id }));
//   //     }
//   //     toast.success("Added successfully!");
//   //     dispatch(setShowCertificationModal(false));
//   //   }
//   //   if (isPostCertificationError) {
//   //     toast.error("Error adding certification");
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [
//   //   isPostCertificationError,
//   //   isPostCertificationSuccess,
//   //   postCertificationData,
//   // ]);

//   // useEffect(() => {
//   //   if (isUpdateCertificationSuccess) {
//   //     dispatch(editCertification({ ...currentCertification }));
//   //     toast.success("Edited successfully!");
//   //     dispatch(setShowCertificationModal(false));
//   //   }
//   //   if (isUpdateCertificationError) {
//   //     toast.error("Error editing certification");
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [isUpdateCertificationSuccess, isUpdateCertificationError]);

//   return (
//     <Modal open={open} setOpen={setOpen}>
//       <div className="pt-2 overflow-hidden flex flex-col h-[550px] md:h-[630px] lg:h-[700px]">
//         {/* Header */}
//         <div className="px-8 py-4 font-medium text-2xl mb-4 border-b-[1px] border-gray-200 flex items-center">
//           {isEditing ? "Edit" : "Add"} Certificate or Award
//         </div>

//         {/* Main Content */}
//         <div className="px-8 max-h-[550px] overflow-y-auto font-normal">
//           {/* Title */}
//           <div className="my-4">
//             <div className="mb-2">Title</div>
//             <div>
//               <Input
//                 placeholder="Enter certificate/award title"
//                 value={currentCertification.title}
//                 onChange={(event) =>
//                   dispatch(
//                     setModalCertification({
//                       ...currentCertification,
//                       title: event.target.value,
//                     })
//                   )
//                 }
//               />
//             </div>
//           </div>

//           {/* Issuing organization */}
//           <div className="my-4">
//             <div className="mb-2">Issuing organization</div>
//             <div>
//               <Input
//                 placeholder="Enter organization name"
//                 value={currentCertification.issuingOrganization}
//                 onChange={(event) =>
//                   dispatch(
//                     setModalCertification({
//                       ...currentCertification,
//                       issuingOrganization: event.target.value,
//                     })
//                   )
//                 }
//               />
//             </div>
//           </div>

//           {/* Issue and Expiration Date */}
//           <div className="flex flex-col md:flex-row justify-between gap-6 my-4">
//             <div className="flex-1">
//               <div className="mb-2">Issue date</div>
//               <div className="flex gap-2">
//                 <SearchWithDropdown
//                   options={monthsOfYear}
//                   selectedValue={currentCertification.issueDate.month}
//                   placeholder="Select month"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalCertification({
//                         ...currentCertification,
//                         issueDate: {
//                           ...currentCertification.issueDate,
//                           month: value,
//                         },
//                       })
//                     )
//                   }
//                 />
//                 <SearchWithDropdown
//                   options={generateYearList(1995).map((year) =>
//                     year.toString()
//                   )}
//                   selectedValue={currentCertification.issueDate.year}
//                   placeholder="Select year"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalCertification({
//                         ...currentCertification,
//                         issueDate: {
//                           ...currentCertification.issueDate,
//                           year: value,
//                         },
//                       })
//                     )
//                   }
//                 />
//               </div>
//             </div>
//             <div className="flex-1">
//               <div className="mb-2">Expiration date</div>
//               <div className="flex gap-2">
//                 <SearchWithDropdown
//                   options={
//                     currentCertification.issueDate.year &&
//                     currentCertification.issueDate.month
//                       ? monthsOfYear
//                       : []
//                   }
//                   selectedValue={currentCertification.expirationDate.month}
//                   placeholder="Select month"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalCertification({
//                         ...currentCertification,
//                         expirationDate: {
//                           ...currentCertification.expirationDate,
//                           month: value,
//                         },
//                       })
//                     )
//                   }
//                 />
//                 <SearchWithDropdown
//                   options={
//                     currentCertification.issueDate.year &&
//                     currentCertification.issueDate.month
//                       ? generateYearList(
//                           parseInt(currentCertification.issueDate.year)
//                         ).map((year) => year.toString())
//                       : []
//                   }
//                   selectedValue={currentCertification.expirationDate.year}
//                   placeholder="Select year"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalCertification({
//                         ...currentCertification,
//                         expirationDate: {
//                           ...currentCertification.expirationDate,
//                           year: value,
//                         },
//                       })
//                     )
//                   }
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Credential ID */}
//           <div className="my-4">
//             <div className="mb-2">Credential ID</div>
//             <div>
//               <Input
//                 placeholder="Enter credential ID"
//                 value={currentCertification.credentialId}
//                 onChange={(event) =>
//                   dispatch(
//                     setModalCertification({
//                       ...currentCertification,
//                       credentialId: event.target.value,
//                     })
//                   )
//                 }
//               />
//             </div>
//           </div>

//           {/* Credential URL */}
//           <div className="my-4">
//             <div className="mb-2">Credential URL</div>
//             <div>
//               <Input
//                 placeholder="Enter credential URL"
//                 value={currentCertification.credentialUrl}
//                 onChange={(event) =>
//                   dispatch(
//                     setModalCertification({
//                       ...currentCertification,
//                       credentialUrl: event.target.value,
//                     })
//                   )
//                 }
//               />
//             </div>
//           </div>
//         </div>

//         {/* Footer Buttons */}
//         <div className="flex justify-between items-center p-4">
//           <div className="flex-1">
//             {isEditing && (
//               <Button
//                 className={`mt-3 ml-4 font-semibold text-md hidden md:block outline-none ${" text-primary-900 "}`}
//                 onClick={() => {
//                   dispatch(setShowDeleteCertificationModal(true));
//                   dispatch(setShowCertificationModal(false));
//                 }}
//               >
//                 Delete Certificate
//               </Button>
//             )}
//           </div>

//           <div className="flex-1 w-full  flex justify-between items-center gap-2 md:gap-6">
//             <Button
//               className="flex-1 mt-3 py-3 px-7 md:px-14 border-primary-700 text-primary-700 text-md font-semibold h-[50px]"
//               onClick={() => {
//                 setOpen(false);
//               }}
//             >
//               Cancel
//             </Button>
//             <Button
//               className={`flex-1 mt-3 font-semibold text-md py-3 px-7 md:px-14 text-nowrap h-[50px]
//             ${
//               isCertificationCompleted()
//                 ? "bg-primary-700 text-white hover:bg-primary-500"
//                 : "bg-gray-100 text-gray-400 outline-none cursor-auto"
//             }
//             `}
//               disabled={!isCertificationCompleted()}
//               onClick={(event) => {
//                 if (isEditing) {
//                   // updateCertification(
//                   //   certificationDateFormatter(currentCertification)
//                   // );
//                   dispatch(editCertification({ ...currentCertification }));
//                 } else {
//                   // postCertification(
//                   //   certificationDateFormatter(currentCertification)
//                   // );
//                   dispatch(addCertification({ ...currentCertification }));
//                 }
//                 dispatch(setShowCertificationModal(false));
//               }}
//             >
//               {false ? (
//                 <PulseLoader color="white" size={13} />
//               ) : (
//                 <>Save {isEditing && "Edits"}</>
//               )}
//             </Button>
//           </div>
//         </div>
//       </div>
//     </Modal>
//   );
// }
