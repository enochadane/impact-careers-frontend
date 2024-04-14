// "use client";

// import ICertification from "@/types/onboarding/certification";
// import EditItemIcon from "@/components/onboarding/EditItemIcon";

// interface CertificationCardProps extends React.ComponentProps<"div"> {
//   /**
//    * Certification
//    */
//   certification: ICertification;

//   /**
//    * On Edit
//    */
//   onEdit: () => void;
// }

// export default function CertificationCard({
//   certification,
//   onEdit,
// }: CertificationCardProps) {
//   return (
//     <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
//       <div className="w-full flex justify-between mb-4">
//         <div className="font-medium text-lg">{certification.title}</div>
//         <div>
//           <EditItemIcon onClick={onEdit} />
//         </div>
//       </div>
//       <div className="font-medium my-1">
//         {certification.issuingOrganization} {" - "} {certification.credentialId}
//       </div>
//       <div className="font-normal text-gray-600">
//         {certification.issueDate.month} {certification.issueDate.year} {" - "}
//         {certification.expirationDate.month} {certification.expirationDate.year}
//       </div>
//       <div className="mt-2">{certification.credentialUrl}</div>
//     </div>
//   );
// }
