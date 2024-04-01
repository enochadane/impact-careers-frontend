import IIdealJob from "@/types/onboarding/ideal-job";

import Checkbox from "./Checkbox";

export default function Compensation({
  idealJob,
  onChange,
}: {
  idealJob: IIdealJob;
  onChange: (x: string) => void;
}) {
  return (
    <div className="my-4">
      <div className="">Preferred Compensation</div>
      <div className="w-[50%] mt-3 flex flex-col justify-between gap-4">
        <Checkbox
          label="Full-time"
          checked={idealJob.preferredCompensation == "full-time"}
          onClick={() => onChange("full-time")}
        />
        <Checkbox
          label="Part-time"
          checked={idealJob.preferredCompensation == "part-time"}
          onClick={() => onChange("part-time")}
        />
      </div>
    </div>
  );
}
