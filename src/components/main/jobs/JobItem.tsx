import Image from "next/image";
import { Fragment } from "react";

import { IJobResponse } from "@/types/main/jobs/jobs";
import { cn } from "@/utils/cn";
import { timeAgo } from "@/utils/date-utils";
import { Popover, Transition } from "@headlessui/react";
import BookmarkSvgIcon from "@public/images/main/jobs/bookmark.svg";
import HideJobSvgIcon from "@public/images/main/jobs/hide-job.svg";
import OptionsSvgIcon from "@public/images/main/jobs/options.svg";

import Tags from "./Tags";

export default function JobItem({
  selected,
  job,
  onClick,
  onBookmark,
}: {
  selected: boolean;
  job: IJobResponse;
  onClick: () => void;
  onBookmark: () => void;
}) {
  return (
    <div
      className={cn(
        "space-y-5 py-2 pl-2 border-l-4 border-white transition duration-300 ease-linear",
        selected && " border-primary-700"
      )}
    >
      <div className="flex justify-between">
        <div className="flex gap-5 cursor-pointer flex-1" onClick={onClick}>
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

        <div className="flex gap-5 items-center flex-none">
          <div className="hidden md:block">{timeAgo(job.time)}</div>
          <div
            className="hidden md:block hover:cursor-pointer"
            onClick={onBookmark}
          >
            <BookmarkSvgIcon />
          </div>
          <div>
            <Options />
          </div>
        </div>
      </div>
      <Tags job={job} />
    </div>
  );
}

function Options() {
  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button className="outline-none ring-0 border-0">
            <OptionsSvgIcon />
          </Popover.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <Popover.Panel className="absolute mt-3 right-1 bg-white">
              <div className="rounded-lg shadow-lg ring-1 ring-black/5 px-4 py-4">
                <div className="text-gray-500 hover:text-primary-700 hover:cursor-pointer flex items-center gap-3 text-nowrap">
                  <HideJobSvgIcon />
                  <div>Hide jobs from this company</div>
                </div>
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}
