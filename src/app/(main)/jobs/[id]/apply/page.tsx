"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import AddCV from "@/components/main/jobs/apply/AddCV";
import CheckDetails from "@/components/main/jobs/apply/CheckDetails";
import CoverLetter from "@/components/main/jobs/apply/CoverLetter";
import JobDetail from "@/components/main/jobs/apply/JobDetail";
import ProgressIndicator from "@/components/main/jobs/apply/ProgressIndicator";
import Tags from "@/components/main/jobs/Tags";
import { useAppSelector } from "@/store/hooks";
import { cn } from "@/utils/cn";
import GoBackSvgIcon from "@public/images/main/cv-creator/next-button.svg";

export default function ApplyJob() {
  const router = useRouter();
  const currentStep = useAppSelector((state) => state.applyjob.currentStep);

  return (
    <div className="space-y-8 mt-3 px-5 md:px-10">
      <div className="font-semibold text-2xl flex gap-3">
        <div
          className="-ml-3 cursor-pointer text-gray-600 hover:text-primary-500 hover:bg-gray-100"
          onClick={() => router.push("/jobs")}
        >
          <GoBackSvgIcon />
        </div>
        <div>Apply</div>
      </div>
      <div className="flex gap-8">
        <div className={cn("space-y-8", currentStep == 2 ? "w-full" : "w-1/2")}>
          {/* Job detail at the top */}
          {currentStep == 2 && (
            <div className="space-y-5 mx-5">
              <div className="flex justify-between">
                <div className="flex gap-5">
                  <div>
                    <Image
                      src="/images/main/jobs/job-item.png"
                      alt=""
                      width={50}
                      height={50}
                    />
                  </div>
                  <div>
                    <div className="font-medium text-lg">DevOps Engineer</div>
                    <div>Archo</div>
                  </div>
                </div>
              </div>

              <Tags />
            </div>
          )}

          <div className="w-full flex justify-center">
            <ProgressIndicator currentStep={currentStep} />
          </div>
          <div>
            {currentStep == 0 ? (
              <AddCV />
            ) : currentStep == 1 ? (
              <CoverLetter />
            ) : (
              <CheckDetails />
            )}
          </div>
        </div>
        {currentStep != 2 && (
          <div className="w-1/2">
            <JobDetail onClose={() => {}} />
          </div>
        )}
      </div>
    </div>
  );
}
