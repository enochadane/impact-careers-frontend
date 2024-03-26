"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SyncLoader } from "react-spinners";

import JobDetail from "@/components/main/jobs/JobDetail";
import JobItem from "@/components/main/jobs/JobItem";
import Search from "@/components/main/jobs/Search";
import NavPage from "@/components/main/NavPage";
import { useAppDispatch } from "@/store/hooks";
import { useGetJobsQuery } from "@/store/main/jobs/jobs-api";
import { setDetailJob } from "@/store/main/jobs/jobs-slice";
import { IJobResponse } from "@/types/main/jobs/jobs";
import { cn } from "@/utils/cn";

export default function Jobs() {
  const dispatch = useAppDispatch();

  const tab = "feed" as string;

  const [selected, setSelected] = useState<IJobResponse | null>();

  const {
    data: jobsData,
    isSuccess: isJobsDataSuccess,
    isLoading: isJobsDataLoading,
  } = useGetJobsQuery();

  useEffect(() => {
    if (isJobsDataSuccess && jobsData) {
      console.log(jobsData);
      console.log(typeof jobsData);
    }
  }, [jobsData, isJobsDataSuccess]);

  return (
    <div className="space-y-5">
      <div className="text-2xl font-semibold">Jobs</div>
      <Search />
      <div className="flex gap-4 border-b-2 border-grap-500">
        <NavPage text="Feed" url="?tab=feed" active={!tab || tab == "feed"} />
        <NavPage
          text="Recommended vacancies"
          url="?tab=recommended"
          active={tab == "recommended"}
        />
        <NavPage
          text="Saved vacancies"
          url="?tab=saved"
          active={tab == "saved"}
        />
      </div>
      <div className="font-medium text-lg">Feed</div>
      <div className="flex gap-5">
        <div className="flex-1 space-y-10">
          {jobsData ? (
            jobsData.jobs.slice(1, 11).map((job, key) => (
              <div
                onClick={() => {
                  setSelected(job);
                }}
                key={key}
                className="hover:cursor-pointer"
              >
                <JobItem
                  key={key}
                  selected={selected && job.id == selected.id ? true : false}
                  job={job}
                />
              </div>
            ))
          ) : (
            <div className="min-h-[500px] min-w-full flex items-center justify-center">
              <SyncLoader color="#4ac55e" />
            </div>
          )}
        </div>

        <div
          className={cn(
            "flex-none transition-all duration-700 ease-in-out translate-x-[100rem] invisible h-0 w-0 overflow-hidden",
            selected && "translate-x-0 visible block h-auto w-1/2"
          )}
        >
          {selected && (
            <JobDetail
              onClose={() => {
                setSelected(null);
              }}
              job={selected}
            />
          )}
        </div>
      </div>
    </div>
  );
}
