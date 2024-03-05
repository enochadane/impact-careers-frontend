import IIdealJob from "@/types/onboarding/ideal-job";

import Checkbox from "./Checkbox";

export default function EmploymentType({
  idealJob,
  onChange,
}: {
  idealJob: IIdealJob;
  onChange: (x: string) => void;
}) {
  return (
    <div className="my-4">
      <div className="">Employment Type</div>
      <div className="w-[60%] flex flex-col justify-start mt-3 gap-4">
        <div className="flex flex-col md:flex-row gap-4">
          <Checkbox
            label="Full-time"
            checked={idealJob.employmentType == "full-time"}
            onClick={() => onChange("full-time")}
          />
          <Checkbox
            label="Part-time"
            checked={idealJob.employmentType == "part-time"}
            onClick={() => onChange("part-time")}
          />
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <Checkbox
            label="Hourly Job"
            checked={idealJob.employmentType == "hourly"}
            onClick={() => onChange("hourly")}
          />
          <Checkbox
            label="Flexible Schedule"
            checked={idealJob.employmentType == "flexible"}
            onClick={() => onChange("flexible")}
          />
        </div>
      </div>
    </div>
  );
}
