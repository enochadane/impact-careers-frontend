import { Fragment } from "react";

import { IEnhancedResume } from "@/store/main/cv-creator/cv-creator-api";
import { cn } from "@/utils/cn";
import { Popover, Transition } from "@headlessui/react";
import CompletedCVSvgIcon from "@public/images/main/cv-creator/completed-cv.svg";
import InprogressCVSvgIcon from "@public/images/main/cv-creator/inprogress-cv.svg";
import OptionsSvgIcon from "@public/images/main/jobs/options.svg";

export default function CVItem({
  onClick,
  inprogress = false,
  resume,
}: {
  resume: IEnhancedResume;
  inprogress?: boolean;
  onClick: () => void;
}) {
  return (
    <div className="space-y-5 py-2 pl-2 pr-5 shadow-sm border-[1px] rounded-md border-white transition duration-300 ease-linear hover:border-primary-500">
      <div className="flex justify-between">
        <div className="flex gap-5 cursor-pointer flex-1" onClick={onClick}>
          {inprogress ? <InprogressCVSvgIcon /> : <CompletedCVSvgIcon />}
          <div>
            <div className="font-medium ">Resume {resume.id}</div>
            <div className="text-gray-500 text-sm">Last edit 07/12/2023</div>
          </div>
        </div>

        <div className="flex gap-5 items-center flex-none">
          <div
            className={cn(
              "px-4 py-0.5 rounded-3xl font-semibold hidden md:block",
              inprogress
                ? "bg-yellow-100 text-yellow-600"
                : "bg-primary-100 text-primary-700"
            )}
          >
            {inprogress ? "In progress" : "Completed"}
          </div>
          <div>
            <Options />
          </div>
        </div>
      </div>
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
