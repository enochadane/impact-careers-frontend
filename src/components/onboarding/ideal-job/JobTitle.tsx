import Input from "@/components/common/Input";
import IIdealJob from "@/types/onboarding/ideal-job";

export default function JobTitle({
  idealJob,
  onChange,
}: {
  idealJob: IIdealJob;
  onChange: (x: string) => void;
}) {
  return (
    <div className="my-4">
      <div className="mb-2">Job title</div>
      <div>
        <Input
          placeholder="Enter Job Title"
          value={idealJob.jobTitle}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
}
