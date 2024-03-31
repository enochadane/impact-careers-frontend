import { IJobResponse } from "@/types/main/jobs/jobs";
import LocationIcon from "@public/images/main/jobs/location.svg";
import SalaryIcon from "@public/images/main/jobs/salary.svg";

import Chip from "./Chip";

export default function Tags({ job }: { job?: IJobResponse }) {
  return (
    <div className="flex gap-2 flex-wrap">
      <Chip>New Startup Opportunity</Chip>
      <Chip>Low Experience Requirement</Chip>
      <Chip>XYZ Certification</Chip>
      <Chip>
        <div className="flex gap-2 items-center font-medium">
          <LocationIcon />
          {job?.location}
        </div>
      </Chip>
      <Chip>
        <div className="flex gap-2 items-center font-medium">
          <SalaryIcon />
          {job?.salary || "Unspecified Pay"}
        </div>
      </Chip>
    </div>
  );
}
