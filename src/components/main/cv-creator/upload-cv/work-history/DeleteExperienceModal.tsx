// "use client";

// import { useEffect } from "react";
// import toast from "react-hot-toast";
// import { PulseLoader } from "react-spinners";

// import Button from "@/components/common/Button";
// import Modal, { ModalProps } from "@/components/common/Modal";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// // import { useDeleteExperienceMutation } from "@/store/onboarding/work-history/work-history-api";
// import {
//   deleteExperience as deleteExperienceState,
//   setShowDeleteExperienceModal,
// } from "@/store/main/cv-creator/work-history/work-history-slice";
// import Background from "@public/images/onboarding/delete-experience-modal.svg";

// export default function DeleteExperienceModal({ open, setOpen }: ModalProps) {
//   const dispatch = useAppDispatch();
//   const experience = useAppSelector(
//     (state) => state.workHistory.modalExperience
//   );

//   // const [
//   //   deleteExperience,
//   //   {
//   //     isSuccess: isDeleteExperienceSuccess,
//   //     isError: isDeleteExperienceError,
//   //     isLoading: isDeleteExperienceLoading,
//   //   },
//   // ] = useDeleteExperienceMutation();

//   // useEffect(() => {
//   //   if (isDeleteExperienceSuccess) {
//   //     dispatch(deleteExperienceState());
//   //     dispatch(setShowDeleteExperienceModal(false));
//   //     toast.success("Experience deleted");
//   //   }
//   //   if (isDeleteExperienceError) {
//   //     dispatch(setShowDeleteExperienceModal(false));
//   //     toast.error("Couldn't delete");
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [isDeleteExperienceSuccess, isDeleteExperienceError]);

//   return (
//     <Modal open={open} setOpen={setOpen}>
//       <div className="flex flex-col items-center justify-center p-12">
//         <div>
//           <Background />
//         </div>
//         <div className="mt-6 font-semibold text-2xl">
//           Delete this experience?
//         </div>
//         <div className="text-gray-500">This action cannot be undone</div>
//         <div className="flex justify-between gap-6 mt-6">
//           <Button
//             className="mt-3 py-3 px-14 border-primary-700 text-primary-700 text-md font-semibold h-[50px]"
//             onClick={() => {
//               setOpen(false);
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             className={`mt-3 font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-500 h-[50px]`}
//             onClick={() => {
//               dispatch(deleteExperienceState());
//               dispatch(setShowDeleteExperienceModal(false));
//             }}
//           >
//             {false ? (
//               <PulseLoader color="white" size={13} />
//             ) : (
//               <span>Delete</span>
//             )}
//           </Button>
//         </div>
//       </div>
//     </Modal>
//   );
// }
