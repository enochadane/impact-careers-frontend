"use client";

import { useState } from "react";

import JobDetail from "@/components/main/jobs/JobDetail";
import JobItem from "@/components/main/jobs/JobItem";
import Search from "@/components/main/jobs/Search";
import NavPage from "@/components/main/NavPage";
import { cn } from "@/utils/cn";

export default function Jobs() {
  const [showDetail, setShowDetail] = useState(false);
  const [selected, setSelected] = useState(-1);

  return (
    <div className="w-full space-y-5">
      <div className="text-2xl font-semibold">Jobs</div>
      <Search />
      <div className="flex gap-4 border-b-2 border-grap-500">
        <NavPage text="Feed" url="?tab=jobs" active={true} />
        <NavPage text="Recommended vacancies" url="?tab=recommended" />
        <NavPage text="Saved vacancies" url="?tab=saved" />
      </div>
      <div className="font-medium text-lg">Feed</div>
      <div className="flex flex-row gap-5">
        <div className="flex-1 space-y-10">
          {Array.from({ length: 5 }, (_, index) => index + 1).map((_, key) => (
            <div
              onClick={() => {
                setShowDetail(true);
                setSelected(key);
              }}
              key={key}
              className="hover:cursor-pointer"
            >
              <JobItem key={key} selected={key == selected} />
            </div>
          ))}
        </div>

        <div
          className={cn(
            "flex-none transition-all duration-700 ease-in-out translate-x-[100rem] invisible relative h-0 w-0",
            showDetail && "translate-x-0 visible block h-auto w-1/2"
          )}
        >
          <JobDetail
            onClose={() => {
              setShowDetail(false);
              setSelected(-1);
            }}
          />
        </div>
      </div>
    </div>
  );
}
