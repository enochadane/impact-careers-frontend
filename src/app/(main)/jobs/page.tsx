"use client";

import { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import { SyncLoader } from "react-spinners";

import JobDetail from "@/components/main/jobs/JobDetail";
import JobItem from "@/components/main/jobs/JobItem";
import Search from "@/components/main/jobs/Search";
import NavPage from "@/components/main/NavPage";
import { useAppDispatch } from "@/store/hooks";
import { useGetJobsQuery } from "@/store/main/jobs/jobs-api";
import { setCurrentPage } from "@/store/main/main-slice";
import { IJobResponse } from "@/types/main/jobs/jobs";
import { cn } from "@/utils/cn";
import NextLabelSvgIcon from "@public/images/main/jobs/nextLabel.svg";
import PreviousLabelSvgIcon from "@public/images/main/jobs/previousLabel.svg";

export default function Jobs() {
  const dispatch = useAppDispatch();

  dispatch(setCurrentPage("jobs"));

  const [pageNumber, setPageNumber] = useState(1);
  const [totalPageCount, setTotalPageCount] = useState(3);

  const tab = "feed" as string;

  const [selected, setSelected] = useState<IJobResponse | null>();

  const { data: jobsData, isSuccess: isJobsDataSuccess } =
    useGetJobsQuery(pageNumber);

  useEffect(() => {
    if (isJobsDataSuccess && jobsData) {
      setTotalPageCount(jobsData.totalCount / 10);
    }
  }, [jobsData, isJobsDataSuccess]);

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
      <div className="font-medium text-lg">Feed</div>
      <div className="flex gap-0 lg:gap-5">
        <div
          className={cn(
            "flex-1 space-y-10 overflow-hidden",
            selected && "w-0 h-0 lg:h-fit lg:w-1/2"
          )}
        >
          {jobsData ? (
            jobsData.jobs.map((job, key) => (
              <JobItem
                key={key}
                selected={selected && job.id == selected.id ? true : false}
                job={job}
                onClick={() => {
                  setSelected((prevState) =>
                    prevState && prevState.id == job.id ? null : job
                  );
                }}
              />
            ))
          ) : (
            <div className="min-h-[500px] min-w-full flex items-center justify-center">
              <SyncLoader color="#4ac55e" />
            </div>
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
