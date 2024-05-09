import EditItemIcon from "@/components/onboarding/EditItemIcon";
import IWorkExperience from "@/types/onboarding/work-history";

export default function ExperienceCard({
  experience,
  onEdit,
}: {
  experience: IWorkExperience;
  onEdit: () => void;
}) {
  return (
    <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
      <div className="w-full flex justify-between mb-4">
        <div className="font-medium text-lg">{experience.jobTitle}</div>
        <div>
          <EditItemIcon onClick={onEdit} />
        </div>
      </div>
      <div className="font-medium my-1">
        {experience.companyName} {" - "} {experience.employmentType}
      </div>
      <div className="font-normal text-gray-600">
        {experience.startDate.month} {experience.startDate.year} {" - "}
        {experience.endDate.month} {experience.endDate.year}
      </div>
      <div className="mt-2">{experience.description}</div>
      {experience.id.length == 0 && (
        <div className="text-red-500 italic mt-5">
          This experience is not saved
        </div>
      )}
    </div>
  );
}
