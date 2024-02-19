"use client";

import Image from "next/image";
import Link from "next/link";

import ProgressIndicator from "@/components/onboarding/ProgressIndicator";
import NavigationButtons from "@/components/onboarding/NavigationButtons";

import { useAppDispatch } from "@/store/hooks";
import { useAppSelector } from "@/store/hooks";
import { stepBack, stepForward } from "@/store/onboarding/onboarding-slice";

import GeneralInfo from "@/components/onboarding/general-info/GeneralInfo";
import Skills from "@/components/onboarding/skills/Skills";
import WorkHistory from "@/components/onboarding/work-history/WorkHistory";
import Certifications from "@/components/onboarding/certifications/Certifications";
import Education from "@/components/onboarding/education/Education";
import IdealJob from "@/components/onboarding/ideal-job/IdealJob";

export default function OnboardingPage() {
  const dispatch = useAppDispatch();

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
    <div className="flex justify-center h-screen S-Regular">
      <div className="w-[90%] mt-8 flex flex-col min-h-[95%]">
        <div>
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

        <div className="flex-1 w-full flex flex-col justify-between items-stretch h-full">
          <div className="flex-1 h-full">
            <div className="flex justify-center mt-6">
              <ProgressIndicator currentStep={currentStep} />
            </div>
            <div className="w-full mt-10 flex-1">
              <Step />
            </div>
          </div>
          <div className="flex flex-col p-6">
            <NavigationButtons
              hideBack={currentStep == 0}
              hideForward={currentStep == 5}
              onBackClick={() => dispatch(stepBack())}
              onForwardClick={() => dispatch(stepForward())}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
