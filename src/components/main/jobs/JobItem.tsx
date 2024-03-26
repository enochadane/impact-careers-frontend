import { formatDistanceToNow } from "date-fns";
import Image from "next/image";

import { IJobResponse } from "@/types/main/jobs/jobs";
import { cn } from "@/utils/cn";
import BookmarkIcon from "@public/images/main/jobs/bookmark.svg";
import OptionsIcon from "@public/images/main/jobs/options.svg";

import Chip from "./Chip";
import Tags from "./Tags";

export default function JobItem({
  selected,
  job,
}: {
  selected: boolean;
  job: IJobResponse;
}) {
  const timeAgo = (date: Date) => {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  };

  return (
    <div
      className={cn(
        "space-y-5 py-2 pl-2 border-l-4 border-white transition duration-300 ease-linear",
        selected && " border-primary-700"
      )}
    >
      <div className="flex justify-between">
        <div className="flex gap-5">
          <div>
            <Image
              src="/images/main/jobs/job-item.png"
              alt=""
              width={50}
              height={50}
            />
          </div>
          <div>
            <div>{job.title}</div>
            <div>{job.companyName}</div>
          </div>
        </div>

        <div className="flex gap-5 items-center">
          <div>{timeAgo(job.time)}</div>
          <div>
            <BookmarkIcon />
          </div>
          <div>
            <OptionsIcon />
          </div>
        </div>
      </div>
      <Tags job={job} />
    </div>
  );
}
