// "use client";

// import { useEffect } from "react";
// import toast from "react-hot-toast";
// import { PulseLoader } from "react-spinners";

// import Button from "@/components/common/Button";
// import Input from "@/components/common/Input";
// import Modal, { ModalProps } from "@/components/common/Modal";
// import SearchWithDropdown from "@/components/common/SearchWithDropdown";
// import monthsOfYear from "@/constants/months-of-year";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// // import {
// //   usePostExperienceMutation,
// //   useUpdateExperienceMutation,
// // } from "@/store/onboarding/work-history/work-history-api";
// import {
//   addExperience,
//   editExperience,
//   setModalExperience,
//   setShowDeleteExperienceModal,
//   setShowExperienceModal,
// } from "@/store/main/cv-creator/work-history/work-history-slice";
// import IWorkExperience, {
//   IWorkExperienceDateFormated,
// } from "@/types/onboarding/work-history";
// import { stringToDate } from "@/utils/date-utils";
// import generateYearList from "@/utils/generate-year-list";

// const industryOptions = [
//   "Software Engineering",
//   "Graphic Design",
//   "Translation and Localization",
//   "Marketing and Advertising",
//   "Healthcare and Medicine",
//   "Education and Training",
//   "Financial Services",
//   "Hospitality and Tourism",
//   "Real Estate and Property Management",
//   "Automotive Industry",
//   "Fashion and Apparel",
//   "Entertainment and Media",
//   "Information Technology (IT) Consulting",
//   "Environmental Services",
//   "Legal Services",
//   "Manufacturing and Production",
//   "Renewable Energy",
//   "Food and Beverage",
//   "Retail and E-commerce",
//   "Agriculture and Farming",
// ];

// export default function ExperienceModal({ open, setOpen }: ModalProps) {
//   const dispatch = useAppDispatch();

//   const currentExperience = useAppSelector(
//     (state) => state.cvWorkHistory.modalExperience
//   );
//   const isEditing = useAppSelector((state) => state.cvWorkHistory.isModalEditing);

//   const isExperienceCompleted = () => {
//     return (
//       currentExperience.jobTitle &&
//       currentExperience.companyName &&
//       currentExperience.industry &&
//       currentExperience.employmentType &&
//       currentExperience.locationType &&
//       currentExperience.startDate.month &&
//       currentExperience.startDate.year &&
//       currentExperience.endDate.month &&
//       currentExperience.endDate.year &&
//       currentExperience.description
//     );
//   };

//   const experienceDateFormatter = (
//     experience: IWorkExperience
//   ): IWorkExperienceDateFormated => {
//     return {
//       ...experience,
//       startDate: stringToDate(
//         experience.startDate.month,
//         experience.startDate.year
//       ),
//       endDate: stringToDate(experience.endDate.month, experience.endDate.year),
//     };
//   };

//   // const [
//   //   postExperience,
//   //   {
//   //     data: postExperienceData,
//   //     isSuccess: isPostExperienceSuccess,
//   //     isError: isPostExperienceError,
//   //     isLoading: isPostExperienceLoading,
//   //   },
//   // ] = usePostExperienceMutation();

//   // const [
//   //   updateExperience,
//   //   {
//   //     isSuccess: isUpdateExperienceSuccess,
//   //     isError: isUpdateExperienceError,
//   //     isLoading: isUpdateExperienceLoading,
//   //   },
//   // ] = useUpdateExperienceMutation();

//   // useEffect(() => {
//   //   if (isPostExperienceSuccess) {
//   //     if (postExperienceData) {
//   //       const data = postExperienceData.workHistory;
//   //       dispatch(addExperience({ ...currentExperience, id: data.id }));
//   //     }
//   //     toast.success("Added successfully!");
//   //     dispatch(setShowExperienceModal(false));
//   //   }
//   //   if (isPostExperienceError) {
//   //     toast.error("Error adding work experience");
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [isPostExperienceError, isPostExperienceSuccess, postExperienceData]);

//   // useEffect(() => {
//   //   if (isUpdateExperienceSuccess) {
//   //     dispatch(editExperience({ ...currentExperience }));
//   //     toast.success("Edited successfully!");
//   //     dispatch(setShowExperienceModal(false));
//   //   }
//   //   if (isUpdateExperienceError) {
//   //     toast.error("Error editing work experience");
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [isUpdateExperienceSuccess, isUpdateExperienceError]);

//   return (
//     <Modal open={open} setOpen={setOpen}>
//       <div className="pt-2 overflow-hidden flex flex-col h-[550px] md:h-[630px] lg:h-[700px]">
//         {/* Header */}
//         <div className="flex-none px-8 py-4 font-medium text-2xl mb-4 border-b-[1px] border-gray-200 flex items-center">
//           {isEditing ? "Edit" : "Add"} Experience
//         </div>

//         {/* Main Content */}
//         <div className="flex-1 px-8 overflow-y-auto font-normal">
//           {/* Job Title */}
//           <div className="my-4">
//             <div className="mb-2">Job title</div>
//             <div>
//               <Input
//                 placeholder="Enter Job Title"
//                 value={currentExperience.jobTitle}
//                 onChange={(event) =>
//                   dispatch(
//                     setModalExperience({
//                       ...currentExperience,
//                       jobTitle: event.target.value,
//                     })
//                   )
//                 }
//               />
//             </div>
//           </div>

//           {/* Company Name */}
//           <div className="my-4">
//             <div className="mb-2">Company name</div>
//             <div>
//               <Input
//                 placeholder="Enter company name"
//                 value={currentExperience.companyName}
//                 onChange={(event) =>
//                   dispatch(
//                     setModalExperience({
//                       ...currentExperience,
//                       companyName: event.target.value,
//                     })
//                   )
//                 }
//               />
//             </div>
//           </div>

//           {/* Industry */}
//           <div className="my-4">
//             <div className="mb-2">Industry</div>
//             <div>
//               <SearchWithDropdown
//                 options={industryOptions}
//                 selectedValue={currentExperience.industry}
//                 placeholder="Select Industry"
//                 onChoose={(value) =>
//                   dispatch(
//                     setModalExperience({
//                       ...currentExperience,
//                       industry: value,
//                     })
//                   )
//                 }
//               />
//             </div>
//           </div>

//           {/* Employment and location type */}
//           <div className="flex flex-col md:flex-row justify-between gap-6 my-4">
//             <div className="flex-1">
//               <div className="mb-2">Employment type</div>
//               <div>
//                 <SearchWithDropdown
//                   options={["Full-time", "Part-time"]}
//                   selectedValue={currentExperience.employmentType}
//                   placeholder="Select employment type"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalExperience({
//                         ...currentExperience,
//                         employmentType: value,
//                       })
//                     )
//                   }
//                 />
//               </div>
//             </div>
//             <div className="flex-1">
//               <div className="mb-2">Location type</div>
//               <div>
//                 <SearchWithDropdown
//                   options={["On-site", "Remote", "Hybrid"]}
//                   selectedValue={currentExperience.locationType}
//                   placeholder="Select location type"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalExperience({
//                         ...currentExperience,
//                         locationType: value,
//                       })
//                     )
//                   }
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Start and End Date */}
//           <div className="flex flex-col md:flex-row justify-between gap-6 my-4">
//             <div className="flex-1">
//               <div className="mb-2">Start date</div>
//               <div className="flex gap-2">
//                 <SearchWithDropdown
//                   options={monthsOfYear}
//                   selectedValue={currentExperience.startDate.month}
//                   placeholder="Select month"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalExperience({
//                         ...currentExperience,
//                         startDate: {
//                           ...currentExperience.startDate,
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
//                   selectedValue={currentExperience.startDate.year}
//                   placeholder="Select year"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalExperience({
//                         ...currentExperience,
//                         startDate: {
//                           ...currentExperience.startDate,
//                           year: value,
//                         },
//                       })
//                     )
//                   }
//                 />
//               </div>
//             </div>
//             <div className="flex-1">
//               <div className="mb-2">End date</div>
//               <div className="flex gap-2">
//                 <SearchWithDropdown
//                   options={
//                     currentExperience.startDate.month &&
//                     currentExperience.startDate.year
//                       ? monthsOfYear
//                       : []
//                   }
//                   selectedValue={currentExperience.endDate.month}
//                   placeholder="Select month"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalExperience({
//                         ...currentExperience,
//                         endDate: {
//                           ...currentExperience.endDate,
//                           month: value,
//                         },
//                       })
//                     )
//                   }
//                 />
//                 <SearchWithDropdown
//                   options={
//                     currentExperience.startDate.month &&
//                     currentExperience.startDate.year
//                       ? generateYearList(
//                           parseInt(currentExperience.startDate.year)
//                         ).map((year) => year.toString())
//                       : []
//                   }
//                   selectedValue={currentExperience.endDate.year}
//                   placeholder="Select year"
//                   onChoose={(value) =>
//                     dispatch(
//                       setModalExperience({
//                         ...currentExperience,
//                         endDate: {
//                           ...currentExperience.endDate,
//                           year: value,
//                         },
//                       })
//                     )
//                   }
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="">
//             <div className="my-4">Description</div>
//             <div className="flex flex-col gap-1 w-full">
//               <textarea
//                 rows={7}
//                 className="border-2 border-gray-200 outline-none p-3 rounded-md w-full"
//                 value={currentExperience.description}
//                 onChange={(event) =>
//                   dispatch(
//                     setModalExperience({
//                       ...currentExperience,
//                       description: event.target.value,
//                     })
//                   )
//                 }
//                 placeholder="Enter experience description"
//               ></textarea>
//               <div className="self-end text-gray-500">
//                 {currentExperience.description.length}/1000
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer Buttons */}
//         <div className="flex-none flex justify-between items-center p-4">
//           <div className="flex-1">
//             {isEditing && (
//               <Button
//                 className={`mt-3 ml-4 font-semibold text-md hidden md:block outline-none ${" text-primary-900 "}`}
//                 onClick={() => {
//                   dispatch(setShowDeleteExperienceModal(true));
//                   dispatch(setShowExperienceModal(false));
//                 }}
//               >
//                 Delete Experience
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
//               isExperienceCompleted()
//                 ? "bg-primary-700 text-white hover:bg-primary-500"
//                 : "bg-gray-100 text-gray-400 outline-none cursor-auto"
//             }
//             `}
//               disabled={!isExperienceCompleted()}
//               onClick={(event) => {
//                 if (isEditing) {
//                   // updateExperience(experienceDateFormatter(currentExperience));
//                   dispatch(editExperience({ ...currentExperience }))
//                 } else {
//                   dispatch(
//                     addExperience({
//                       ...currentExperience,
//                       id: currentExperience.id,
//                     })
//                   );
//                   // postExperience(experienceDateFormatter(currentExperience));
//                 }
//                 dispatch(setShowExperienceModal(false));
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
