import Image from "next/image";

import BookmarkIcon from "@public/images/main/jobs/bookmark.svg";
import Tags from "./Tags";
import OptionsIcon from "@public/images/main/jobs/options.svg";
import { cn } from "@/utils/cn";
import Chip from "./Chip";

export default function JobItem({ selected }: { selected: boolean }) {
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
            <div>DevOps Engineer</div>
            <div>Archo</div>
          </div>
        </div>

        <div className="flex gap-5 items-center">
          <div>2 hours ago</div>
          <div>
            <BookmarkIcon />
          </div>
          <div>
            <OptionsIcon />
          </div>
        </div>
      </div>
      <Tags />
    </div>
  );
}
