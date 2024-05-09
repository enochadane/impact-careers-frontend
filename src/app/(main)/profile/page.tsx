"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import NavPage from "@/components/main/NavPage";
import Certifications from "@/components/onboarding/certifications/Certifications";
import Education from "@/components/onboarding/education/Education";
import IdealJob from "@/components/onboarding/ideal-job/IdealJob";
import Skills from "@/components/onboarding/skills/Skills";
import WorkHistory from "@/components/onboarding/work-history/WorkHistory";
import GeneralInfo from "@/components/profile/generalInfo";
export default function Profile() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      {" "}
      <ProfileContent />
    </Suspense>
  );
}

function ProfileContent() {
  const tab = useSearchParams().get("tab") || "General info";

  return (
    <div className="space-y-5 bg-[#FAFAFA] px-5 md:px-10">
      <div className="text-2xl font-semibold">Profile Info</div>
      <div className="flex gap-4 border-b-2 border-grap-500 text-nowrap overflow-x-auto hideScrollbar">
        <NavPage
          text="General info"
          url="?tab=General%20info"
          active={tab === "General info"}
        />
        <NavPage text="Skills" url="?tab=Skills" active={tab === "Skills"} />
        <NavPage
          text="Work history"
          url="?tab=Work%20history"
          active={tab === "Work history"}
        />
        <NavPage
          text="Certifications"
          url="?tab=Certifications"
          active={tab === "Certifications"}
        />
        <NavPage
          text="Education"
          url="?tab=Education"
          active={tab === "Education"}
        />
        <NavPage
          text="Ideal job"
          url="?tab=Ideal%20job"
          active={tab === "Ideal job"}
        />
      </div>
      <div className="font-medium text-lg">
        {tab === "General info" ? (
          <GeneralInfo />
        ) : tab === "Skills" ? (
          <div>
            <Skills />
          </div>
        ) : tab === "Work history" ? (
          <div>
            <WorkHistory />
          </div>
        ) : tab === "Education" ? (
          <div>
            <Education />
          </div>
        ) : tab === "Certifications" ? (
          <div>
            <Certifications />
          </div>
        ) : (
          <div>
            <IdealJob />
          </div>
        )}
      </div>
    </div>
  );
}
