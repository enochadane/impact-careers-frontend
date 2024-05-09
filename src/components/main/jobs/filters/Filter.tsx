import { useState } from "react";

import { cn } from "@/utils/cn";
import ArrowUpIcon from "@public/images/main/jobs/filters/arrow-up.svg";

export default function Filter({
  title,
  selected = 0,
  children,
}: {
  title: string;
  selected?: number;
  children: React.ReactNode;
}) {
  const [showContent, setShowContent] = useState(false);

  return (
    <div className="space-y-4 job-filter">
      <div
        className="flex justify-between items-center text-[17px] font-medium cursor-pointer"
        onClick={() => setShowContent((prevState) => !prevState)}
      >
        <div className="flex items-center gap-3">
          <div>{title}</div>
          <div
            className={cn(
              "text-xs bg-gray-100 rounded-md px-2 py-1",
              selected == 0 && "hidden",
            )}
          >
            {selected}
          </div>
        </div>
        <div
          className={cn(
            "transition-transform duration-500",
            !showContent && "rotate-180 transform translate-x-1/4",
          )}
        >
          <ArrowUpIcon />
        </div>
      </div>
      <div
        className={cn(
          "max-h-[150px] px-3 overflow-hidden hover:overflow-y-auto transition-all duration-500 ease-in-out",
          !showContent && "max-h-0",
        )}
      >
        {children}
      </div>
    </div>
  );
}
