import LocationIcon from "@public/images/main/jobs/location.svg";
import SalaryIcon from "@public/images/main/jobs/salary.svg";

import Chip from "./Chip";
import { IGetJobsResponse } from "@/types/main/jobs/jobs";

export default function Tags({ job }: { job?: IGetJobsResponse }) {
  return (
    <div className="flex gap-2 flex-wrap">
      <Chip>Remote</Chip>
      {/* <Chip>New Startup Opportunity</Chip> */}
      {/* <Chip>Low Experience Requirement</Chip> */}
      {/* <Chip>XYZ Certification</Chip> */}
      <Chip>
        <div className="flex gap-2 items-center">
          <LocationIcon />
          {/* London, UK */}
          {job?.location}
        </div>
      </Chip>
      <Chip>
        <div className="flex gap-2 items-center">
          <SalaryIcon />
          {/* $70.000 a year */}
          {job?.salary || "Unspecified Pay"}
        </div>
      </Chip>
    </div>
  );
}
