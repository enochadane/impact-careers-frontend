"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import toast from "react-hot-toast";
import ReactPaginate from "react-paginate";
import { SyncLoader } from "react-spinners";

import JobDetail from "@/components/main/jobs/JobDetail";
import JobItem from "@/components/main/jobs/JobItem";
import Search from "@/components/main/jobs/Search";
import NavPage from "@/components/main/NavPage";
import {
  useGetJobsQuery,
  useGetSavedJobsQuery,
  usePostSaveJobMutation,
  useGetRecommendedJobsQuery,
} from "@/store/main/jobs/jobs-api";
import { IJobResponse } from "@/types/main/jobs/jobs";
import { cn } from "@/utils/cn";
import NextLabelSvgIcon from "@public/images/main/jobs/nextLabel.svg";
import NoSavedJobsSvgIcon from "@public/images/main/jobs/no-saved-jobs.svg";
import PreviousLabelSvgIcon from "@public/images/main/jobs/previousLabel.svg";

export default function Jobs() {
  return (
    <Suspense>
      <JobsSuspended />
    </Suspense>
  );
}

function JobsSuspended() {
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPageCount, setTotalPageCount] = useState(3);
  const [selected, setSelected] = useState<IJobResponse | null>();

  const tab = useSearchParams().get("tab") || "feed";

  const { data: jobsData, isSuccess: isJobsDataSuccess } =
    useGetJobsQuery(pageNumber);

  const [saveJob, { isSuccess: isSaveJobSuccess, isError: isSaveJobError }] =
    usePostSaveJobMutation();

  const {
    data: savedJobsData,
    isSuccess: isSavedJobsDataSuccess,
    isLoading: isSavedJobsDataLoading,
  } = useGetSavedJobsQuery();

  const {
    data: recommendedJobsData,
    isSuccess: isRecommendedJobsDataSuccess,
    isLoading: isRecommendedJobsDataLoading,
  } = useGetRecommendedJobsQuery();

  useEffect(() => {
    if (isJobsDataSuccess && jobsData && tab == "feed") {
      setTotalPageCount(jobsData.totalCount / 10);
    }
  }, [jobsData, isJobsDataSuccess, tab]);

  useEffect(() => {
    if (isSaveJobSuccess) {
      toast.success("Added to Saved vacancies!");
    } else if (isSaveJobError) {
      toast.error("An error happened while saving vacancy!");
    }
  }, [isSaveJobSuccess, isSaveJobError]);

  useEffect(() => {
    if (isSavedJobsDataSuccess && savedJobsData && tab == "saved") {
      setTotalPageCount(savedJobsData.savedJobs.length / 10);
    }
  }, [savedJobsData, isSavedJobsDataSuccess, tab]);

  const jobsToDisplay =
    tab == "feed"
      ? jobsData?.jobs
      : tab == "saved"
      ? savedJobsData?.savedJobs.map((job) => job.job)
      : recommendedJobsData?.recommendedJobs.map((job) => job.job);

  return (
    <div className="space-y-5 px-5 md:px-10">
      <div className="text-2xl font-semibold">Jobs</div>
      <Search />

      <div className="flex gap-4 border-b-2 border-grap-500 text-nowrap overflow-x-auto hideScrollbar">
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

      <div className="font-medium text-lg">
        {tab == "feed" ? (
          <>Feed</>
        ) : tab == "saved" ? (
          <>Saved vacancies</>
        ) : (
          <div>
            <div>Recommended vacancies</div>
            <div className="text-gray-500 text-base font-normal">
              Suggested based on your profile info
            </div>
          </div>
        )}
      </div>
      <div className="flex gap-0 lg:gap-5">
        <div
          className={cn(
            "flex-1 space-y-10 overflow-hidden",
            selected && "w-0 h-0 lg:h-fit lg:w-1/2"
          )}
        >
          {jobsToDisplay && jobsToDisplay.length > 0 ? (
            jobsToDisplay.map((job, key) => (
              <JobItem
                key={key}
                selected={selected && job.id == selected.id ? true : false}
                job={job}
                onClick={() => {
                  setSelected((prevState) =>
                    prevState && prevState.id == job.id ? null : job
                  );
                }}
                onBookmark={() => saveJob(job.id)}
              />
            ))
          ) : (
            <>
              {tab == "feed" ||
              isSavedJobsDataLoading ||
              isRecommendedJobsDataLoading ? (
                <div className="min-h-[500px] min-w-full flex items-center justify-center">
                  <SyncLoader color="#4ac55e" />
                </div>
              ) : (
                <div className="text-gray-500 space-y-10 flex flex-col items-center justify-center min-h-[500px]">
                  <NoSavedJobsSvgIcon />
                  No {tab == "saved" ? "saved" : "recommeded"} vacancies
                </div>
              )}
            </>
          )}

          <div className="w-fit mt-20 mx-auto">
            <ReactPaginate
              className="flex items-center text-lg text-gray-500 gap-1"
              breakLabel="..."
              nextLabel={<NextLabelSvgIcon />}
              initialPage={0}
              onPageChange={(selected) => setPageNumber(selected.selected + 1)}
              pageClassName="w-10 h-10 flex items-center justify-center"
              activeClassName="border-[1px] rounded-md border-primary-500"
              nextClassName="ml-2"
              previousClassName="mr-2"
              pageRangeDisplayed={3}
              pageCount={totalPageCount}
              previousLabel={<PreviousLabelSvgIcon />}
              renderOnZeroPageCount={null}
            />
          </div>
        </div>

        <div
          className={cn(
            "flex-none transition-all duration-700 ease-in-out translate-x-[100rem] invisible h-0 w-0 overflow-hidden",
            selected && "translate-x-0 visible block h-auto w-full lg:w-1/2"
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
