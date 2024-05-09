"use client";

import { useState } from "react";

import Button from "@/components/common/Button";
import { cn } from "@/utils/cn";
import { QueryStringObj } from "@/utils/misc";
import ClearSearchIcon from "@public/images/main/jobs/clear-search.svg";

import Filter from "./filters/Filters";

export default function Search({
  onSearch,
}: {
  onSearch: (obj: QueryStringObj) => void;
}) {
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
        <div
          className={cn(
            "absolute inset-y-0 end-3 flex items-center ps-3",
            searchTerm.length == 0 && "hidden",
          )}
          onClick={() => setSearchTerm("")}
        >
          <ClearSearchIcon />
        </div>
        <input
          type="text"
          className={cn(
            focused ? "ring-primary-500" : "ring-gray-300",
            "pl-10 pr-10 py-3 w-full outline-none ring-[1px] rounded-md",
          )}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search job title or keyword"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="flex-none">
        <Filter onShowResult={onSearch} />
      </div>

      <div className="flex-none hidden md:block">
        <Button
          className={cn(
            "w-full font-semibold text-md h-[48px] min-w-[170px] outline-none ",
            searchTerm.length > 0
              ? "bg-primary-700 text-white hover:bg-primary-500"
              : "bg-gray-100 text-gray-400",
          )}
          disabled={searchTerm.length == 0}
          onClick={() => onSearch({ title: searchTerm })}
        >
          Search
        </Button>
      </div>
    </div>
  );
}
