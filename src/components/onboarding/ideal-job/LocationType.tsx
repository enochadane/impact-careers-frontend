import IIdealJob from "@/types/onboarding/ideal-job";

import Checkbox from "./Checkbox";

export default function LocationType({
  idealJob,
  onChange,
}: {
  idealJob: IIdealJob;
  onChange: (x: string) => void;
}) {
  return (
    <div className="my-4">
      <div className="">Location Type</div>
      <div className="w-[60%] flex flex-col justify-start mt-3 gap-4">
        <div className="flex flex-col md:flex-row gap-4">
          <Checkbox
            label="On-site"
            checked={idealJob.locationType == "on-site"}
            onClick={() => onChange("on-site")}
          />
          <Checkbox
            label="Remote"
            checked={idealJob.locationType == "remote"}
            onClick={() => onChange("remote")}
          />
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <Checkbox
            label="Hybrid"
            checked={idealJob.locationType == "hybrid"}
            onClick={() => onChange("hybrid")}
          />
          <Checkbox
            label="Relocation"
            checked={idealJob.locationType == "relocation"}
            onClick={() => onChange("relocation")}
          />
        </div>
      </div>
    </div>
  );
}
