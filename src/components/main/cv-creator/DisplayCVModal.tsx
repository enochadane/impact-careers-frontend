// "use client";

// import { Document, Page, pdfjs } from "react-pdf";

// import Button from "@/components/common/Button";
// import Modal, { ModalProps } from "@/components/common/Modal";
// import { cn } from "@/utils/cn";
// import { IResume } from "@/store/main/cv-creator/cv-creator-api";
// import { useEffect } from "react";

// interface DisplayCVModalProps extends ModalProps {
//   resume: IResume;
// }

// const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

// export default function DisplayCVModal({
//   open,
//   setOpen,
//   resume,
// }: DisplayCVModalProps) {
//   const version = pdfjs.version;
//   pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${version}/pdf.worker.min.js`;

//   /*


//   */

//   return (
//     <Modal open={open} setOpen={setOpen}>
//       {resume && <Wrapped resume={resume} setOpen={setOpen} />}
//     </Modal>
//   );
// }

// const Wrapped = ({
//   resume,
//   setOpen,
// }: {
//   resume: IResume;
//   setOpen: (x: boolean) => void;
// }) => {
//   return (
//     <div className="py-12 px-8 flex flex-col items-center gap-3">
//       <div className="text-3xl font-medium shadow-lg w-full text-center pb-5">
//         Enhanced Resume
//       </div>
//       <div className="max-h-[500px] overflow-y-auto px-2">
//         <Document
//           file={`${BACKEND_URL}/api/resume/getPdf/${encodeURIComponent(
//             resume.pdfPath
//           )}`}
//         >
//           <Page
//             pageNumber={1}
//             renderTextLayer={false}
//             renderAnnotationLayer={false}
//           />
//         </Document>
//       </div>

//       <Button
//         className={cn(
//           "mt-3 flex-1 font-semibold text-md py-3 bg-primary-700 text-white hover:bg-primary-500 outline-none min-w-[35%]"
//         )}
//         onClick={() => setOpen(false)}
//       >
//         Close
//       </Button>
//     </div>
//   );
// };
