// "use client";

// import { useEffect } from "react";
// import toast from "react-hot-toast";
// import { PulseLoader } from "react-spinners";

// import Button from "@/components/common/Button";
// import Modal, { ModalProps } from "@/components/common/Modal";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// // import { useDeleteEducationMutation } from "@/store/onboarding/education/education-api";
// import {
//   deleteEducation as deleteEducationState,
//   setShowDeleteEducationModal,
// } from "@/store/main/cv-creator/education/education-slice";
// import Background from "@public/images/onboarding/delete-education-modal.svg";

// export default function DeleteEducationModal({ open, setOpen }: ModalProps) {
//   const dispatch = useAppDispatch();

//   const education = useAppSelector((state) => state.education.modalEducation);

//   // const [
//   //   deleteEducation,
//   //   {
//   //     isSuccess: isDeleteEducationSuccess,
//   //     isError: isDeleteEducationError,
//   //     isLoading: isDeleteEducationLoading,
//   //   },
//   // ] = useDeleteEducationMutation();

//   // useEffect(() => {
//   //   if (isDeleteEducationSuccess) {
//   //     dispatch(deleteEducationState());
//   //     dispatch(setShowDeleteEducationModal(false));
//   //     toast.success("Education deleted");
//   //   }
//   //   if (isDeleteEducationError) {
//   //     dispatch(setShowDeleteEducationModal(false));
//   //     toast.error("Couldn't delete");
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [isDeleteEducationSuccess, isDeleteEducationError]);

//   return (
//     <Modal open={open} setOpen={setOpen}>
//       <div className="flex flex-col items-center justify-center p-12">
//         <div>
//           <Background />
//         </div>
//         <div className="mt-6 font-semibold text-2xl">
//           Delete this education?
//         </div>
//         <div className="text-gray-500">This action cannot be undone</div>
//         <div className="flex justify-between gap-6 mt-6">
//           <Button
//             className="mt-3 py-3 px-14 border-primary-700 text-primary-700 text-md font-semibold"
//             onClick={() => {
//               setOpen(false);
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             className={`mt-3 w-full font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-500`}
//             onClick={() => {
//               dispatch(deleteEducationState());
//               dispatch(setShowDeleteEducationModal(false));
//             }}
//           >
//             {false ? (
//               <PulseLoader color="white" size={12} />
//             ) : (
//               <span>Delete</span>
//             )}
//           </Button>
//         </div>
//       </div>
//     </Modal>
//   );
// }
