"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ReactPaginate from "react-paginate";
import { SyncLoader } from "react-spinners";

import JobDetail from "@/components/main/jobs/JobDetail";
import JobItem from "@/components/main/jobs/JobItem";
import Search from "@/components/main/jobs/Search";
import NavPage from "@/components/main/NavPage";
import { useAppDispatch } from "@/store/hooks";
import { useGetJobsQuery } from "@/store/main/jobs/jobs-api";
import { setDetailJob } from "@/store/main/jobs/jobs-slice";
import { setCurrentPage } from "@/store/main/main-slice";
import { IJobResponse } from "@/types/main/jobs/jobs";
import { cn } from "@/utils/cn";

export default function Jobs() {
  const dispatch = useAppDispatch();

  dispatch(setCurrentPage("jobs"));

  const [pageNumber, setPageNumber] = useState(1);
  const [totalPageCount, setTotalPageCount] = useState(1);

  const tab = "feed" as string;

  const [selected, setSelected] = useState<IJobResponse | null>();

  const {
    data: jobsData,
    isSuccess: isJobsDataSuccess,
    isLoading: isJobsDataLoading,
  } = useGetJobsQuery(pageNumber);

  useEffect(() => {
    if (isJobsDataSuccess && jobsData) {
      setTotalPageCount(jobsData.totalCount / 10);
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
            jobsData.jobs.slice(pageNumber == 1 ? 1 : 0).map((job, key) => (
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

          <div className="w-fit mt-20 mx-auto">
            <ReactPaginate
              className="flex items-center text-lg text-gray-500 gap-1"
              breakLabel="..."
              nextLabel={
                <svg
                  width="10"
                  height="16"
                  viewBox="0 0 8 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.90127 4.88006L2.31127 0.29006C2.12391 0.103809 1.87045 -0.000732422 1.60627 -0.000732422C1.34208 -0.000732422 1.08863 0.103809 0.901267 0.29006C0.807539 0.383023 0.733145 0.493624 0.682376 0.615483C0.631607 0.737343 0.605469 0.868048 0.605469 1.00006C0.605469 1.13207 0.631607 1.26278 0.682376 1.38464C0.733145 1.5065 0.807539 1.6171 0.901267 1.71006L5.50127 6.29006C5.595 6.38302 5.66939 6.49362 5.72016 6.61548C5.77093 6.73734 5.79707 6.86805 5.79707 7.00006C5.79707 7.13207 5.77093 7.26278 5.72016 7.38464C5.66939 7.5065 5.595 7.6171 5.50127 7.71006L0.901267 12.2901C0.712963 12.477 0.606649 12.7312 0.605711 12.9965C0.604773 13.2619 0.70929 13.5168 0.896268 13.7051C1.08325 13.8934 1.33737 13.9997 1.60273 14.0006C1.8681 14.0016 2.12296 13.897 2.31127 13.7101L6.90127 9.12006C7.46307 8.55756 7.77863 7.79506 7.77863 7.00006C7.77863 6.20506 7.46307 5.44256 6.90127 4.88006Z"
                    fill="#3ba34a"
                  />
                </svg>
              }
              initialPage={0}
              onPageChange={(selected) => setPageNumber(selected.selected + 1)}
              pageClassName="w-10 h-10 flex items-center justify-center"
              activeClassName="border-[1px] rounded-md border-primary-500"
              nextClassName="ml-2"
              previousClassName="mr-2"
              pageRangeDisplayed={3}
              pageCount={totalPageCount}
              previousLabel={
                <svg
                  width="8"
                  height="14"
                  viewBox="0 0 8 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.09986 7.71006C3.00613 7.6171 2.93174 7.5065 2.88097 7.38464C2.8302 7.26278 2.80406 7.13207 2.80406 7.00006C2.80406 6.86805 2.8302 6.73734 2.88097 6.61548C2.93174 6.49362 3.00613 6.38302 3.09986 6.29006L7.68986 1.71006C7.78359 1.6171 7.85798 1.5065 7.90875 1.38464C7.95952 1.26278 7.98566 1.13207 7.98566 1.00006C7.98566 0.868048 7.95952 0.737343 7.90875 0.615483C7.85798 0.493624 7.78359 0.383023 7.68986 0.29006C7.5025 0.103809 7.24905 -0.000732422 6.98486 -0.000732422C6.72067 -0.000732422 6.46722 0.103809 6.27986 0.29006L1.68986 4.88006C1.12806 5.44256 0.8125 6.20506 0.8125 7.00006C0.8125 7.79506 1.12806 8.55756 1.68986 9.12006L6.27986 13.7101C6.46612 13.8948 6.71752 13.999 6.97986 14.0001C7.11147 14.0008 7.24193 13.9756 7.36377 13.9258C7.4856 13.8761 7.59642 13.8027 7.68986 13.7101C7.78359 13.6171 7.85798 13.5065 7.90875 13.3846C7.95952 13.2628 7.98566 13.1321 7.98566 13.0001C7.98566 12.868 7.95952 12.7373 7.90875 12.6155C7.85798 12.4936 7.78359 12.383 7.68986 12.2901L3.09986 7.71006Z"
                    fill="#3ba34a"
                  />
                </svg>
              }
              renderOnZeroPageCount={null}
            />
          </div>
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
