import LocationIcon from "@public/images/main/jobs/location.svg";
import SalaryIcon from "@public/images/main/jobs/salary.svg";

import Chip from "./Chip";

export default function Tags() {
  return (
    <div className="flex gap-2 flex-wrap">
      <Chip>Remote</Chip>
      <Chip>New Startup Opportunity</Chip>
      <Chip>Low Experience Requirement</Chip>
      <Chip>XYZ Certification</Chip>
      <Chip>
        <div className="flex gap-2 items-center">
          <LocationIcon />
          London, UK
        </div>
      </Chip>
      <Chip>
        <div className="flex gap-2 items-center">
          <SalaryIcon />
          $70.000 a year
        </div>
      </Chip>
    </div>
  );
}
