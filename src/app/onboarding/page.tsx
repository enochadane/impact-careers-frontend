"use client";

import Image from "next/image";
import Link from "next/link";

import ProgressIndicator from "@/components/onboarding/ProgressIndicator";
import NavigationButtons from "@/components/onboarding/NavigationButtons";

import { useAppSelector } from "@/store/hooks";

import GeneralInfo from "@/components/onboarding/general-info/GeneralInfo";
import Skills from "@/components/onboarding/skills/Skills";
import WorkHistory from "@/components/onboarding/work-history/WorkHistory";
import Certifications from "@/components/onboarding/certifications/Certifications";
import Education from "@/components/onboarding/education/Education";
import IdealJob from "@/components/onboarding/ideal-job/IdealJob";

export default function OnboardingPage() {
  const currentStep = useAppSelector(
    (state) => state.onboarding.currentStep
  ) as number;

  const Steps = [
    GeneralInfo,
    Skills,
    WorkHistory,
    Certifications,
    Education,
    IdealJob,
  ];

  const Step = Steps[currentStep];

  return (
    <div className="flex justify-center h-screen w-screen overflow-hidden">
      <div className="w-[90%] mt-8 flex flex-col h-full">
        <div className="flex-none">
          <Link
            href="/"
            className="flex gap-4 items-center justify-start w-fit"
          >
            <Image
              src="/images/logo.svg"
              alt="Impact AI logo"
              width={40}
              height={40}
            ></Image>
            <div className="text-[20px] font-medium">Impact AI</div>
          </Link>
        </div>

        <div className="flex-1 w-full flex flex-col justify-between items-stretch h-full overflow-hidden">
          <div className="flex-none flex justify-center mt-6">
            <ProgressIndicator currentStep={currentStep} />
          </div>
          <div className="flex-1 w-full mt-10 overflow-hidden">
            <Step />
          </div>
        </div>
      </div>
    </div>
  );
}
