import EditItemIcon from "@/components/onboarding/EditItemIcon";
import IEducation from "@/types/onboarding/education";

export default function EducationCard({
  education,
  onEdit,
}: {
  education: any;
  onEdit: () => void;
}) {
  return (
    <div className="w-full p-6 my-6 border-2 rounded-md bg-[#FAFAFA]">
      <div className="w-full flex justify-between mb-4">
        <div className="font-medium text-lg">{education.school}</div>
        <div>
          <EditItemIcon onClick={onEdit} />
        </div>
      </div>
      <div className="font-medium my-1">
        {education.degree} degree - {education.fieldOfStudy}
      </div>
      <div className="font-normal text-gray-600">
        {education.startDate} {" - "}
        {education.endDate}
      </div>
      <div className="mt-2">{education.description}</div>
    </div>
  );
}
