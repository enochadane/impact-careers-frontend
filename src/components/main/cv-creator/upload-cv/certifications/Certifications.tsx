// "use client";

// import { useEffect, useState } from "react";
// import { PropagateLoader } from "react-spinners";

// import Button from "@/components/common/Button";
// import COLORS from "@/constants/colors";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// // import { useGetAllCertificationsQuery } from "@/store/onboarding/certifications/certifications-api";
// import {
//   setCertifications,
//   setEditingCertificationIndex,
//   setIsCertificationModalEditing,
//   setModalCertification,
//   setShowCertificationModal,
//   setShowDeleteCertificationModal,
// } from "@/store/main/cv-creator/certifications/certifications-slice";
// import {
//   stepBack,
//   stepForward,
// } from "@/store/main/cv-creator/cv-creator-slice";
// import ICertification, {
//   emptyCertification,
// } from "@/types/onboarding/certification";
// import { dateToMonthYearFormat } from "@/utils/date-utils";
// import AddIconSvg from "@public/images/onboarding/add-icon.svg";
// import Background from "@public/images/onboarding/certifications-background.svg";

// import AddItemIcon from "../AddItemIcon";
// import NavigationButtons from "../NavigationButtons";
// import CertificationCard from "./CertificationCard";
// import CertificationModal from "./CertificationModal";
// import DeleteCertificationModal from "./DeleteCertificationModal";

// export default function Certifications() {
//   const dispatch = useAppDispatch();

//   const certifications = useAppSelector(
//     (state) => state.cvCertifications.certifications
//   );
//   const showCertificationModal = useAppSelector(
//     (state) => state.cvCertifications.showCertificationModal
//   );
//   const showDeleteModal = useAppSelector(
//     (state) => state.cvCertifications.showDeleteModal
//   );
//   const [disableNextButton, setDisableNextButton] = useState<boolean>(true);

//   // const {
//   //   data: certificationsData,
//   //   isSuccess: isCertificationsDataSuccess,
//   //   isLoading: isCertificationsDataLoading,
//   // } = useGetAllCertificationsQuery();

//   // useEffect(() => {
//   //   if (isCertificationsDataSuccess) {
//   //     const certifications = certificationsData.certifications.map(
//   //       (certification) => {
//   //         return {
//   //           ...certification,
//   //           issueDate: dateToMonthYearFormat(certification.issueDate),
//   //           expirationDate: dateToMonthYearFormat(certification.expirationDate),
//   //         };
//   //       }
//   //     );
//   //     dispatch(setCertifications(certifications));
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [certificationsData, isCertificationsDataSuccess]);

//   useEffect(() => {
//     setDisableNextButton(certifications.length == 0);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [certifications]);

//   const handleAddCertification = () => {
//     dispatch(setShowCertificationModal(true));
//     dispatch(setModalCertification({ ...emptyCertification }));
//     dispatch(setIsCertificationModalEditing(false));
//   };

//   const handleEditCertification =
//     (certification: ICertification, index: number) => () => {
//       dispatch(setEditingCertificationIndex(index));
//       dispatch(setModalCertification({ ...certification }));
//       dispatch(setIsCertificationModalEditing(true));
//       dispatch(setShowCertificationModal(true));
//     };

//   return (
//     <div className="h-full overflow-hidden flex flex-col">
//       <div className="flex-1 flex flex-col overflow-hidden">
//         <DeleteCertificationModal
//           open={showDeleteModal}
//           setOpen={(value: boolean) =>
//             dispatch(setShowDeleteCertificationModal(value))
//           }
//         />
//         <CertificationModal
//           open={showCertificationModal}
//           setOpen={(value: boolean) =>
//             dispatch(setShowCertificationModal(value))
//           }
//         />
//         <div className="w-full flex justify-between">
//           <div className="text-xl font-medium">
//             Certifications and Awards
//           </div>
//           <div>
//             <AddItemIcon onClick={() => handleAddCertification()} />
//           </div>
//         </div>

//         {/* Certifications */}
//         {false ? (
//           <div className="mt-5 h-full flex items-center justify-center text-xl">
//             <PropagateLoader size={15} color={COLORS.primary[500]} />
//           </div>
//         ) : (
//           <>
//             {certifications.length > 0 ? (
//               <div className="flex-1 overflow-y-scroll pr-2">
//                 {certifications.map(
//                   (certification: ICertification, index: number) => (
//                     <CertificationCard
//                       certification={certification}
//                       key={index}
//                       onEdit={handleEditCertification(certification, index)}
//                     />
//                   )
//                 )}
//               </div>
//             ) : (
//               <div className="w-full flex-1 flex flex-col items-center justify-center">
//                 <div>
//                   <Background className="w-full" />
//                 </div>
//                 <div className="font-light text-gray-600 text-lg tracking-wide text-center">
//                   Please add up to 10 certifications / awards
//                 </div>
//                 <div>
//                   <Button
//                     className={`mt-3 font-semibold text-md py-3 px-14 ${"bg-primary-700 text-white hover:bg-primary-500"} w-full`}
//                     onClick={() => handleAddCertification()}
//                   >
//                     <div className="flex gap-3 items-center justify-center">
//                       <span>Add Certification</span>
//                       <AddIconSvg />
//                     </div>
//                   </Button>
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       <div className="flex-none">
//         <NavigationButtons
//           isInProgress={false}
//           hideBackButton={false}
//           disableNextButton={disableNextButton}
//           onBackClick={() => dispatch(stepBack())}
//           onNextClick={() => dispatch(stepForward())}
//         />
//       </div>
//     </div>
//   );
// }
