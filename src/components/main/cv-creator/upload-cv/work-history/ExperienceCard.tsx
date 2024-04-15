// import IWorkExperience from "@/types/onboarding/work-history";
// import EditItemIcon from "@/components/onboarding/EditItemIcon";

// interface ExperienceCardProps extends React.ComponentProps<"div"> {
//   /**
//    * Work experience
//    */
//   experience: IWorkExperience;

//   /**
//    * On Edit
//    */
//   onEdit: () => void;
// }

// export default function ExperienceCard({
//   experience,
//   onEdit,
// }: ExperienceCardProps) {
//   return (
//     <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
//       <div className="w-full flex justify-between mb-4">
//         <div className="font-medium text-lg">{experience.jobTitle}</div>
//         <div>
//           <EditItemIcon onClick={onEdit} />
//         </div>
//       </div>
//       <div className="font-medium my-1">
//         {experience.companyName} {" - "} {experience.employmentType}
//       </div>
//       <div className="font-normal text-gray-600">
//         {experience.startDate.month} {experience.startDate.year} {" - "}
//         {experience.endDate.month} {experience.endDate.year}
//       </div>
//       <div className="mt-2">{experience.description}</div>
//     </div>
//   );
// }
