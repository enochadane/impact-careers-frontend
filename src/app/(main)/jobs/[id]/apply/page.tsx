"use client";

import { useRouter } from "next/navigation";

import AddCV from "@/components/main/jobs/apply/AddCV";
import JobDetail from "@/components/main/jobs/apply/JobDetail";
import ProgressIndicator from "@/components/main/jobs/apply/ProgressIndicator";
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
        <div className="w-1/2 space-y-8">
          <ProgressIndicator currentStep={0} />
          <div>
            <AddCV />
          </div>
        </div>
        <div className="w-1/2">
          <JobDetail onClose={() => {}} />
        </div>
      </div>
    </div>
  );
}
