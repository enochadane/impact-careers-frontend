// "use client";

// import { useEffect, useState } from "react";
// import { PropagateLoader } from "react-spinners";

// import Button from "@/components/common/Button";

// import AddItemIcon from "../AddItemIcon";
// import ExperienceModal from "./ExperienceModal";
// import COLORS from "@/constants/colors";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// import {
//   setEditingExperienceIndex,
//   setExperiences,
//   setIsExperienceModalEditing,
//   setModalExperience,
//   setShowDeleteExperienceModal,
//   setShowExperienceModal,
// } from "@/store/main/cv-creator/work-history/work-history-slice";
// // import { stepBack, stepForward } from "@/store/onboarding/onboarding-slice";
// import {
//   stepForward,
//   stepBack,
// } from "@/store/main/cv-creator/cv-creator-slice";
// // import { useGetAllExperiencesQuery } from "@/store/onboarding/work-history/work-history-api";
// import IWorkExperience, {
//   emptyWorkExperience,
// } from "@/types/onboarding/work-history";
// import { dateToMonthYearFormat } from "@/utils/date-utils";
// import AddIconSvg from "@public/images/onboarding/add-icon.svg";
// import Background from "@public/images/onboarding/work-history-background.svg";

// import NavigationButtons from "../NavigationButtons";
// import DeleteExperienceModal from "./DeleteExperienceModal";
// import ExperienceCard from "./ExperienceCard";

// export default function WorkHistory() {
//   const dispatch = useAppDispatch();

//   const experiences = useAppSelector(
//     (state) => state.cvWorkHistory.experiences
//   );
//   const showExperienceModal = useAppSelector(
//     (state) => state.cvWorkHistory.showExperienceModal
//   );
//   const showDeleteModal = useAppSelector(
//     (state) => state.cvWorkHistory.showDeleteModal
//   );

//   const [disableNextButton, setDisableNextButton] = useState<boolean>(true);

//   // const {
//   //   data: experiencesData,
//   //   isSuccess: isExperiencesDataSuccess,
//   //   isLoading: isExperiencesDataLoading,
//   // } = useGetAllExperiencesQuery();

//   // useEffect(() => {
//   //   if (isExperiencesDataSuccess) {
//   //     const experiences = experiencesData.workHistories.map((experience) => {
//   //       return {
//   //         ...experience,
//   //         startDate: dateToMonthYearFormat(experience.startDate),
//   //         endDate: dateToMonthYearFormat(experience.endDate),
//   //       };
//   //     });
//   //     dispatch(setExperiences(experiences));
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [experiencesData, isExperiencesDataSuccess]);

//   useEffect(() => {
//     setDisableNextButton(experiences.length == 0);
//   }, [experiences]);

//   const handleAddExperience = () => {
//     dispatch(setShowExperienceModal(true));
//     dispatch(setModalExperience({ ...emptyWorkExperience }));
//     dispatch(setIsExperienceModalEditing(false));
//   };

//   const handleEditExperience =
//     (experience: IWorkExperience, index: number) => () => {
//       dispatch(setEditingExperienceIndex(index));
//       dispatch(setModalExperience({ ...experience }));
//       dispatch(setIsExperienceModalEditing(true));
//       dispatch(setShowExperienceModal(true));
//     };

//   return (
//     <div className="h-full overflow-hidden flex flex-col">
//       <div className="flex-1 flex flex-col overflow-hidden">
//         <DeleteExperienceModal
//           open={showDeleteModal}
//           setOpen={(value: boolean) =>
//             dispatch(setShowDeleteExperienceModal(value))
//           }
//         />
//         <ExperienceModal
//           open={showExperienceModal}
//           setOpen={(value: boolean) => dispatch(setShowExperienceModal(value))}
//         />
//         <div className="flex-none w-full flex justify-between pb-2">
//           <div className="text-xl font-medium">Work History</div>
//           <div>
//             <AddItemIcon onClick={() => handleAddExperience()} />
//           </div>
//         </div>

//         {/* Experiences */}
//         {false ? (
//           <div className="mt-5 h-full flex items-center justify-center text-xl">
//             <PropagateLoader size={15} color={COLORS.primary[500]} />
//           </div>
//         ) : (
//           <>
//             {experiences.length > 0 ? (
//               <div className="flex-1 overflow-y-scroll pr-2">
//                 {experiences.map(
//                   (experience: IWorkExperience, index: number) => (
//                     <ExperienceCard
//                       experience={experience}
//                       key={index}
//                       onEdit={handleEditExperience(experience, index)}
//                     />
//                   )
//                 )}
//               </div>
//             ) : (
//               <div className="w-full flex-1 overflow-y-scroll flex flex-col items-center justify-center">
//                 <div className="">
//                   <Background className="w-full" />
//                 </div>
//                 <div className="font-light text-gray-600 text-lg tracking-wide text-center">
//                   Please add upto 10 experiences
//                 </div>
//                 <div>
//                   <Button
//                     className={`mt-3 font-semibold text-md py-3 px-14 ${"bg-primary-700 text-white hover:bg-primary-500"} w-full`}
//                     onClick={() => handleAddExperience()}
//                   >
//                     <div className="flex gap-3 items-center justify-center">
//                       <span>Add Experience</span>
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
