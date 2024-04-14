// "use client";

// import { useEffect } from "react";
// import toast from "react-hot-toast";
// import { PulseLoader } from "react-spinners";

// import Button from "@/components/common/Button";
// import Modal, { ModalProps } from "@/components/common/Modal";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// // import { useDeleteCertificationMutation } from "@/store/onboarding/certifications/certifications-api";
// import {
//   deleteCertification as deleteCertificationState,
//   setShowDeleteCertificationModal,
// } from "@/store/main/cv-creator/certifications/certifications-slice";

// export default function DeleteCertificationModal({
//   open,
//   setOpen,
// }: ModalProps) {
//   const dispatch = useAppDispatch();

//   const certification = useAppSelector(
//     (state) => state.cvCertifications.modalCertification
//   );

//   // const [
//   //   deleteCertification,
//   //   {
//   //     isSuccess: isDeleteCertificationSuccess,
//   //     isError: isDeleteCertificationError,
//   //     isLoading: isDeleteCertificationLoading,
//   //   },
//   // ] = useDeleteCertificationMutation();

//   // useEffect(() => {
//   //   if (isDeleteCertificationSuccess) {
//   //     dispatch(deleteCertificationState());
//   //     dispatch(setShowDeleteCertificationModal(false));
//   //     toast.success("Certification deleted");
//   //   }
//   //   if (isDeleteCertificationError) {
//   //     dispatch(setShowDeleteCertificationModal(false));
//   //     toast.error("Couldn't delete");
//   //   }
//   //   // eslint-disable-next-line react-hooks/exhaustive-deps
//   // }, [isDeleteCertificationSuccess, isDeleteCertificationError]);

//   return (
//     <Modal open={open} setOpen={setOpen}>
//       <div className="flex flex-col items-center justify-center p-12">
//         <div>
//           <svg
//             width="100"
//             height="102"
//             viewBox="0 0 100 102"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M59.7401 85.9171C59.7133 85.8366 59.6865 85.7561 59.6558 85.6757C59.6252 85.5952 59.6022 85.5109 59.5715 85.4305C59.5409 85.35 59.5179 85.2696 59.4872 85.1891C59.4566 85.1087 59.4336 85.0244 59.403 84.9439C59.3723 84.8635 59.3493 84.783 59.3187 84.7025C59.288 84.6221 59.265 84.5378 59.2344 84.4573L59.1501 84.216C59.1233 84.1317 59.0926 84.0512 59.0658 83.9708L58.9815 83.7294C58.9547 83.6451 58.924 83.5647 58.8972 83.4842L58.8129 83.2428C58.7861 83.1585 58.7555 83.0781 58.7286 82.9976L58.6482 82.7409C58.6214 82.6566 58.5907 82.5762 58.5639 82.4957L58.4758 82.2544C58.449 82.1701 58.4221 82.0896 58.3915 82.0091C58.3608 81.9287 58.3379 81.8482 58.3072 81.7678C58.2766 81.6873 58.2536 81.603 58.2229 81.5226C58.1923 81.4421 58.1693 81.3617 58.1386 81.2812C56.8896 77.4806 53.0277 74.6914 48.7788 74.6914C44.6602 74.6914 41.078 77.0898 39.5838 80.469C39.5454 80.5456 39.511 80.6261 39.4765 80.7027L39.373 80.9402C39.3347 81.0168 39.3002 81.0935 39.2658 81.1739C39.2313 81.2544 39.193 81.331 39.1585 81.4076L39.055 81.6414C39.0167 81.7218 38.9822 81.7984 38.9478 81.8789C38.9133 81.9593 38.875 82.0321 38.8405 82.1126C38.806 82.193 38.7677 82.2658 38.7332 82.3463L38.6298 82.58C38.5914 82.6566 38.557 82.7371 38.5225 82.8137C38.488 82.8903 38.4497 82.9708 38.4152 83.0474L38.3118 83.285C38.2735 83.3616 38.239 83.4382 38.2045 83.5187C38.17 83.5991 38.1317 83.6758 38.0972 83.7524L37.9938 83.9861C37.9555 84.0665 37.921 84.1432 37.8865 84.2236C37.852 84.3041 37.8137 84.3769 37.7792 84.4573L37.6758 84.691C37.6375 84.7677 37.603 84.8481 37.5685 84.9248C37.534 85.0014 37.4957 85.0818 37.4612 85.1623C36.8039 86.5622 36.4662 88.0907 36.4727 89.6372C36.4727 95.8056 41.7982 100.848 48.3842 100.848C54.8284 100.848 60.4336 95.8056 60.4336 89.6372C60.4324 88.4612 60.2262 87.2943 59.8244 86.1891C59.7976 86.078 59.7708 85.9975 59.7401 85.9171Z"
//               fill="#263238"
//             />
//             <path
//               d="M50.6236 1.05859C30.8657 1.05859 17.4141 12.6865 17.4141 29.6438V31.1763C17.4176 31.4295 17.4865 31.6775 17.614 31.8963C17.7416 32.1152 17.9234 32.2974 18.142 32.4253C18.2247 32.5048 18.3144 32.5766 18.4102 32.6398C18.4932 32.7205 18.5844 32.7924 18.6822 32.8544C18.7652 32.9351 18.8564 33.007 18.9542 33.0689C19.0365 33.1505 19.1278 33.2225 19.2263 33.2835C19.3079 33.3641 19.3978 33.4361 19.4944 33.498C19.5774 33.58 19.6685 33.6532 19.7665 33.7164C19.8505 33.796 19.9415 33.8678 20.0385 33.931C20.1217 34.0114 20.2129 34.0833 20.3105 34.1455C20.3924 34.226 20.4822 34.2978 20.5787 34.3601C20.6687 34.4468 20.7676 34.5239 20.8737 34.59C20.9518 34.6611 21.0351 34.7264 21.1227 34.7853C21.2067 34.8649 21.2978 34.9367 21.3948 34.9999C21.4774 35.0794 21.5672 35.1513 21.6629 35.2145C21.747 35.294 21.838 35.3658 21.935 35.429C22.0182 35.5095 22.1093 35.5813 22.207 35.6436C22.2889 35.724 22.3787 35.7959 22.4752 35.8581C22.5584 35.9386 22.6496 36.0104 22.7472 36.0727C22.8291 36.1531 22.9189 36.225 23.0154 36.2872C23.0994 36.3668 23.1904 36.4386 23.2874 36.5018C23.3693 36.5822 23.4592 36.6541 23.5556 36.7163C23.9983 37.1058 24.5759 37.3066 25.1647 37.2757L37.4861 37.7354C38.7543 37.7354 39.4439 37.1607 39.4439 35.8926V34.6283C39.4439 29.5595 43.5894 25.9926 50.1715 25.9926C56.1598 25.9926 60.1903 29.2147 60.1903 34.1685C60.1904 34.733 60.1365 35.2962 60.0294 35.8504C53.8457 43.9574 37.7505 47.532 37.7505 63.2671V67.0524C37.7505 68.5849 38.5895 69.4316 40.1335 69.4316H54.9683C56.5008 69.4316 57.3513 68.5925 57.3513 67.0524V64.5276C57.3513 51.7771 82.4347 51.6353 82.4347 28.3756C82.4347 11.9854 69.9601 1.05859 50.6236 1.05859Z"
//               fill="#263238"
//             />
//             <path
//               d="M37.7314 67.0598V63.2745C37.7314 43.7963 62.3934 42.9687 62.3934 29.0842C62.3934 23.0576 57.4893 19.1228 50.2022 19.1228C42.214 19.1228 37.1759 23.4675 37.1759 29.632V31.1646C37.1759 32.6971 36.333 33.4097 34.7928 33.4097L19.7972 32.8465C18.3988 32.8465 17.418 32.1454 17.418 31.1646V29.632C17.418 12.6748 30.8696 1.04688 50.6275 1.04688C69.964 1.04688 82.4271 11.9737 82.4271 28.3716C82.4271 51.6312 57.3437 51.773 57.3437 64.5235V67.0483C57.3437 68.5808 56.5009 69.4275 54.9607 69.4275H40.1145C38.5705 69.439 37.7314 68.6 37.7314 67.0598ZM36.4709 89.6375C36.4709 83.473 41.9343 78.4272 48.5203 78.4272C54.8266 78.4272 60.4317 83.473 60.4317 89.6375C60.4317 95.8021 54.8151 100.829 48.3824 100.829C41.7887 100.829 36.4709 95.7867 36.4709 89.6375Z"
//               fill="#86EFAC"
//               stroke="#263238"
//               strokeWidth="2"
//               strokeMiterlimit="10"
//             />
//           </svg>
//         </div>
//         <div className="mt-6 font-semibold text-2xl">
//           Delete this certificate/award?
//         </div>
//         <div className="text-gray-500">This action cannot be undone</div>
//         <div className="flex justify-between gap-6 mt-6">
//           <Button
//             className="flex-1 mt-3 min-w-max py-3 px-14 border-primary-700 text-primary-700 text-md font-semibold"
//             onClick={() => {
//               setOpen(false);
//             }}
//           >
//             Cancel
//           </Button>
//           <Button
//             className={`flex-1 mt-3 min-w-max font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-500`}
//             onClick={() => {
//               dispatch(deleteCertificationState());
//               dispatch(setShowDeleteCertificationModal(false));
//             }}
//           >
//             {false ? (
//               <PulseLoader size={12} color="white" />
//             ) : (
//               <span>Delete</span>
//             )}
//           </Button>
//         </div>
//       </div>
//     </Modal>
//   );
// }
