// import IEducation from "@/types/onboarding/education";
// import EditItemIcon from "@/components/onboarding/EditItemIcon";

// interface EducationCardProps extends React.ComponentProps<"div"> {
//   /**
//    * Education
//    */
//   education: IEducation;

//   /**
//    * On Edit
//    */
//   onEdit: () => void;
// }

// export default function EducationCard({
//   education,
//   onEdit,
// }: EducationCardProps) {
//   return (
//     <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
//       <div className="w-full flex justify-between mb-4">
//         <div className="font-medium text-lg">{education.school}</div>
//         <div>
//           <EditItemIcon onClick={onEdit} />
//         </div>
//       </div>
//       <div className="font-medium my-1">
//         {education.degree} degree - {education.fieldOfStudy}
//       </div>
//       <div className="font-normal text-gray-600">
//         {education.startDate.month} {education.startDate.year} {" - "}
//         {education.endDate.month} {education.endDate.year}
//       </div>
//       <div className="mt-2">{education.description}</div>
//     </div>
//   );
// }
