"use client";

import { Fragment, useState } from "react";

import { cn } from "@/utils/cn";
import { Popover, Transition } from "@headlessui/react";
import FilterSvgIcon from "@public/images/main/cv-creator/filter.svg";
import DropdownSvgIcon from "@public/images/main/profile/dropdown.svg";
import ClearSearchSvgIcon from "@public/images/main/cv-creator/clear.svg";
import SearchSvgIcon from "@public/images/main/cv-creator/search.svg";

export default function Search() {
  const [focused, setFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="flex gap-5 w-full items-center">
      <div className="flex-1 relative">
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
            "pl-10 pr-10 py-3 w-full outline-none ring-[1px] rounded-md"
          )}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search by title"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <Filter />

      <ClearSearchSvgIcon />

      <div className="py-2 px-2 rounded-lg bg-gray-100">
        <SearchSvgIcon />
      </div>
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
                "flex justify-between items-center rounded-md py-2 px-4 min-w-[200px] border-[1px] border-gray-300",
                open && "border-primary-500"
              )}
            >
              <div className="flex gap-3">
                <FilterSvgIcon />
                <div>Status</div>
              </div>
              <div className={cn("transition-all ease-in-out duration-500", open ? "rotate-180" : "rotate-0")}><DropdownSvgIcon /></div>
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
            <Popover.Panel className="absolute mt-3 right-1 bg-white rounded-md shadow-lg">
              <div className="min-w-[200px] rounded-lg py-4 px-2 space-y-1">
                <div className="hover:bg-primary-100 py-2 px-3 cursor-pointer rounded-md">
                  Completed
                </div>
                <div className="hover:bg-primary-100 py-2 px-3 cursor-pointer rounded-md">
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
