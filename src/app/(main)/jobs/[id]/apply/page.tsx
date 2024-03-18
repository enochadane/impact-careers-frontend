"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import AddCV from "@/components/main/jobs/apply/AddCV";
import CheckDetails from "@/components/main/jobs/apply/CheckDetails";
import CoverLetter from "@/components/main/jobs/apply/CoverLetter";
import JobDetail from "@/components/main/jobs/apply/JobDetail";
import ProgressIndicator from "@/components/main/jobs/apply/ProgressIndicator";
import Tags from "@/components/main/jobs/Tags";
import { cn } from "@/utils/cn";
import GoBackSvgIcon from "@public/images/main/jobs/apply/go-back.svg";

export default function ApplyJob() {
  const router = useRouter();

  return (
    <div className="space-y-8 mt-6">
      <div
        className="font-semibold text-2xl flex gap-3 cursor-pointer"
        onClick={() => router.push("/jobs")}
      >
        <GoBackSvgIcon />
        <div>Apply</div>
      </div>
      <div className="flex gap-8">
        <div className="w-full space-y-8">
          {/* w-1/2 */}

          {/* Job detail at the top */}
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

          <div className="w-full flex justify-center">
            <ProgressIndicator currentStep={2} />
          </div>
          <div>
            {/* <AddCV /> */}
            {/* <CoverLetter /> */}
            <CheckDetails />
          </div>
        </div>
        {/* <div className="w-1/2">
          <JobDetail onClose={() => {}} />
        </div> */}
      </div>
    </div>
  );
}
