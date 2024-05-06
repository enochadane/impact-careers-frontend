"use client";

import { Fragment, useState } from "react";

import { Popover, Transition } from "@headlessui/react";
import Button from "@/components/common/Button";
import { cn } from "@/utils/cn";
import ClearSearchSvgIcon from "@public/images/main/cv-creator/clear.svg";
import FilterSvgIcon from "@public/images/main/cv-creator/filter.svg";
import SearchSvgIcon from "@public/images/main/cv-creator/search.svg";
import DropdownSvgIcon from "@public/images/main/profile/dropdown.svg";

export default function Search() {
  const [focused, setFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="flex flex-row gap-2 md:gap-5 w-full items-center">
      <div className="flex-1 relative w-full">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
          <svg
            className="w-5 h-5 text-gray-600"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
            />
          </svg>
        </div>
        <input
          type="text"
          className={cn(
            focused ? "ring-primary-500" : "ring-gray-300",
            "px-10 w-full outline-none ring-[1px] rounded-md h-12",
          )}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search by title"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="">
        <Filter />
      </div>

      <Button
        className={cn(
          "hidden md:block outline-none",
          searchTerm.length > 0 ? "text-primary-700" : "text-gray-500",
        )}
        onClick={() => setSearchTerm("")}
      >
        <ClearSearchSvgIcon />
      </Button>

      <Button
        className={cn(
          "py-2 px-2 rounded-lg outline-none hidden md:block",
          searchTerm.length > 0
            ? "text-white bg-primary-700"
            : "bg-gray-100 text-gray-500",
        )}
      >
        <SearchSvgIcon />
      </Button>
    </div>
  );
}

function Filter() {
  return (
    <Popover className="relative text-gray-500">
      {({ open }) => (
        <>
          <Popover.Button className="outline-none ring-0 border-0">
            <div
              className={cn(
                "flex justify-between items-center rounded-md h-12 px-2 md:px-4 gap-3 md:gap-5 border-[1px] border-gray-300",
                open && "border-primary-500",
              )}
            >
              <div className="flex items-center gap-2">
                <div className="hidden md:block">
                  <FilterSvgIcon />
                </div>
                <div className="">Status</div>
              </div>
              <div
                className={cn(
                  "transition-all ease-in-out duration-500",
                  open ? "rotate-180" : "rotate-0",
                )}
              >
                <DropdownSvgIcon />
              </div>
            </div>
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
            <Popover.Panel className="z-50 absolute mt-3 right-1 bg-white rounded-md shadow-lg">
              <div className="rounded-lg py-4 px-2 space-y-2 text-nowrap">
                <div className="hover:bg-primary-100 p-2 pr-10 cursor-pointer rounded-md">
                  Completed
                </div>
                <div className="hover:bg-primary-100 p-2 pr-10 cursor-pointer rounded-md">
                  In progress
                </div>
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}
