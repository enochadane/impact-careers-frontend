// "use client";

// import Image from "next/image";
// import { useEffect, useState } from "react";
// import { PulseLoader } from "react-spinners";

// import Button from "@/components/common/Button";
// import Modal, { ModalProps } from "@/components/common/Modal";
// import { useEnhanceResumeMutation } from "@/store/main/cv-creator/cv-creator-api";
// import { cn } from "@/utils/cn";
// import CheckCVSvgIcon from "@public/images/main/cv-creator/check-cv.svg";
// import CVUploadedSuccessfullySvgIcon from "@public/images/main/cv-creator/cv-uploaded.svg";
// import DeleteCVSvgIcon from "@public/images/main/jobs/apply/delete-cv.svg";
// import UploadCVSvgIcon from "@public/images/main/jobs/apply/upload-cv.svg";

// // Function to convert a file to a Base64-encoded string
// function fileToBase64(file: File): Promise<string> {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.onload = () => {
//       if (typeof reader.result === "string") {
//         resolve(reader.result);
//       } else {
//         reject(new Error("Failed to read file as Base64"));
//       }
//     };
//     reader.onerror = () => {
//       reject(new Error("Error occurred while reading file"));
//     };
//     reader.readAsDataURL(file);
//   });
// }

// interface UploadCVModalProps extends ModalProps {
//   onCheckCV: () => void;
// }

// export default function UploadCVModal({
//   open,
//   setOpen,
//   onCheckCV,
// }: UploadCVModalProps) {
//   const [uploadedCV, setUploadedCV] = useState<File | null>(); // file chosen from local
//   const [fileUploaded, setFileUploaded] = useState(false); // file uploaded to remote

//   const [
//     enhanceResume,
//     { isSuccess: cvUploadedSuccessfully, isLoading: cvUploading },
//   ] = useEnhanceResumeMutation();

//   useEffect(() => {
//     if (cvUploadedSuccessfully) setFileUploaded(true);
//   }, [cvUploadedSuccessfully]);

//   return (
//     <Modal open={open} setOpen={setOpen}>
//       <div className="py-10 px-12 min-w-[350px]">
//         {!fileUploaded ? (
//           <div className="flex flex-col gap-3 items-center justify-center">
//             <div className="font-semibold text-2xl">Upload your CV</div>
//             {uploadedCV ? (
//               <UploadedCV
//                 uploadedCV={uploadedCV}
//                 onDelete={() => setUploadedCV(null)}
//               />
//             ) : (
//               <DragDropFile setUploadedCV={setUploadedCV} />
//             )}

//             <div className="flex gap-6 w-full">
//               <Button
//                 className="mt-3 flex-1 py-3  border-primary-700 text-primary-700 font-semibold"
//                 onClick={() => {
//                   setOpen(false);
//                 }}
//               >
//                 Cancel
//               </Button>
//               <Button
//                 className={cn(
//                   "mt-3 flex-1 font-semibold text-md py-3 ",
//                   uploadedCV
//                     ? "bg-primary-700 text-white hover:bg-primary-500"
//                     : "bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
//                 )}
//                 onClick={async () => {
//                   enhanceResume(await fileToBase64(uploadedCV!));
//                 }}
//               >
//                 {cvUploading ? (
//                   <PulseLoader color="white" size={12}/>
//                 ) : (
//                   <div className="flex items-center gap-3">Upload</div>
//                 )}
//               </Button>
//             </div>
//           </div>
//         ) : (
//           <CVUploadedSuccessfully
//             onCheckCV={() => (
//               onCheckCV(), setFileUploaded(false), setUploadedCV(null)
//             )}
//           />
//         )}
//       </div>
//     </Modal>
//   );
// }

// function DragDropFile({
//   setUploadedCV,
// }: {
//   setUploadedCV: (file: File) => void;
// }) {
//   return (
//     <div className="w-full">
//       <label htmlFor="upload-cv">
//         <div className="space-y-3 flex flex-col justify-center items-center py-10 border-dashed border-[2px] rounded-md cursor-pointer text-gray-400">
//           <UploadCVSvgIcon />
//           <div>Import or drag your CV</div>
//           <input
//             type="file"
//             hidden
//             id="upload-cv"
//             accept="application/pdf"
//             max={1}
//             onChange={(event) => {
//               setUploadedCV(event.target.files![0]);
//             }}
//           />
//         </div>
//       </label>
//     </div>
//   );
// }

// function UploadedCV({
//   uploadedCV,
//   onDelete,
// }: {
//   uploadedCV: File;
//   onDelete: () => void;
// }) {
//   return (
//     <div className="w-full rounded-md flex justify-between items-center px-5 py-3">
//       <div className="flex gap-5">
//         <Image
//           src="/images/main/jobs/apply/image 3.png"
//           width={45}
//           height={45}
//           alt="cv thumbnail"
//         />
//         <div className="flex flex-col">
//           <div className="font-medium">
//             {uploadedCV.name.split(".").slice(0, -1).join()}
//           </div>
//           <div className="text-gray-500">
//             {(
//               uploadedCV.size / (uploadedCV.size >= 10 ** 6 ? 10 ** 6 : 1000)
//             ).toFixed(1)}{" "}
//             {uploadedCV.size >= 10 ** 6 ? "MB" : "KB"}
//           </div>
//         </div>
//       </div>
//       <div className="cursor-pointer" onClick={onDelete}>
//         <DeleteCVSvgIcon />
//       </div>
//     </div>
//   );
// }

// function CVUploadedSuccessfully({ onCheckCV }: { onCheckCV: () => void }) {
//   return (
//     <div className="flex flex-col items-center space-y-6 text-center">
//       <CVUploadedSuccessfullySvgIcon />
//       <div className="space-y-2 flex flex-col items-center    ">
//         <div className="font-semibold text-2xl">We populated your CV</div>
//         <div className="text-gray-500">
//           You can check it or add extra information
//         </div>
//       </div>
//       <Button
//         className={cn(
//           "font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-500bg-primary-700  hover:bg-primary-500"
//         )}
//         onClick={onCheckCV}
//       >
//         <>Check CV</>
//         <CheckCVSvgIcon />
//       </Button>
//     </div>
//   );
// }
