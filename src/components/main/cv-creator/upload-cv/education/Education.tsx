// "use client";
// import { useEffect, useState } from "react";
// import { PropagateLoader } from "react-spinners";

// import Button from "@/components/common/Button";
// import COLORS from "@/constants/colors";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// import {
//   stepBack,
//   stepForward,
// } from "@/store/main/cv-creator/cv-creator-slice";
// // import { useGetAllEducationsQuery } from "@/store/onboarding/education/education-api";
// import {
//   setEditingEducationIndex,
//   setEducations,
//   setIsEducationModalEditing,
//   setModalEducation,
//   setShowDeleteEducationModal,
//   setShowEducationModal,
// } from "@/store/main/cv-creator/education/education-slice";
// import IEducation, { emptyEducation } from "@/types/onboarding/education";
// import { dateToMonthYearFormat } from "@/utils/date-utils";
// import AddIconSvg from "@public/images/onboarding/add-icon.svg";
// import Background from "@public/images/onboarding/education-background.svg";

// import AddItemIcon from "../AddItemIcon";
// import NavigationButtons from "../NavigationButtons";
// import DeleteEducationModal from "./DeleteEducationModal";
// import EducationCard from "./EducationCard";
// import EducationModal from "./EducationModal";

// export default function Education() {
//   const dispatch = useAppDispatch();

//   const educations = useAppSelector((state) => state.cvEducation.educations);
//   const showEducationModal = useAppSelector(
//     (state) => state.cvEducation.showEducationModal
//   );
//   const showDeleteModal = useAppSelector(
//     (state) => state.cvEducation.showDeleteModal
//   );

//   const [disableNextButton, setDisableNextButton] = useState<boolean>(true);

//   // const {
//   //   data: educationsData,
//   //   isSuccess: isEducationsDataSuccess,
//   //   isLoading: isEducationsDataLoading,
//   // } = useGetAllEducationsQuery();

//   // useEffect(() => {
//   //   if (isEducationsDataSuccess) {
//   //     const educations = educationsData.educations.map((education) => {
//   //       return {
//   //         id: education.id,
//   //         school: education.school,
//   //         degree: education.degree,
//   //         fieldOfStudy: education.fieldOfStudy,
//   //         description: education.description,
//   //         startDate: dateToMonthYearFormat(education.startDate),
//   //         endDate: dateToMonthYearFormat(education.endDate),
//   //       };
//   //     });
//   //     dispatch(setEducations(educations));
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [educationsData, isEducationsDataSuccess]);

//   useEffect(() => {
//     setDisableNextButton(educations.length == 0);
//   }, [educations]);

//   const handleAddEducation = () => {
//     dispatch(setShowEducationModal(true));
//     dispatch(setModalEducation({ ...emptyEducation }));
//     dispatch(setIsEducationModalEditing(false));
//   };

//   const handleEditEducation = (education: IEducation, index: number) => () => {
//     dispatch(setEditingEducationIndex(index));
//     dispatch(setModalEducation({ ...education }));
//     dispatch(setIsEducationModalEditing(true));
//     dispatch(setShowEducationModal(true));
//   };

//   return (
//     <div className="h-full overflow-hidden flex flex-col">
//       <div className="flex-1 flex flex-col overflow-hidden">
//         <DeleteEducationModal
//           open={showDeleteModal}
//           setOpen={(value: boolean) =>
//             dispatch(setShowDeleteEducationModal(value))
//           }
//         />
//         <EducationModal
//           open={showEducationModal}
//           setOpen={(value: boolean) => dispatch(setShowEducationModal(value))}
//         />
//         <div className="flex-none w-full flex justify-between pb-2">
//           <div className="text-xl font-medium">Education Info</div>
//           <div>
//             <AddItemIcon onClick={() => handleAddEducation()} />
//           </div>
//         </div>

//         {/* Educations */}
//         {false ? (
//           <div className="mt-5 h-full flex items-center justify-center text-xl">
//             <PropagateLoader size={15} color={COLORS.primary[500]} />
//           </div>
//         ) : (
//           <>
//             {educations.length > 0 ? (
//               <div className="flex-1 overflow-y-scroll pr-2">
//                 {educations.map((education: IEducation, index: number) => (
//                   <EducationCard
//                     education={education}
//                     key={index}
//                     onEdit={handleEditEducation(education, index)}
//                   />
//                 ))}
//               </div>
//             ) : (
//               <div className="w-full flex-1 flex flex-col items-center justify-center">
//                 <div>
//                   <Background className="w-full" />
//                 </div>
//                 <div className="font-light text-gray-600 text-lg tracking-wide text-center">
//                   Please add up to 10 education information
//                 </div>
//                 <div>
//                   <Button
//                     className={`mt-3 font-semibold text-md py-3 px-14 ${"bg-primary-700 text-white hover:bg-primary-500"} w-full`}
//                     onClick={() => handleAddEducation()}
//                   >
//                     <div className="flex gap-3 items-center justify-center">
//                       <span>Add Education</span>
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
