"use client";

import { useEffect, useState } from "react";
import { PropagateLoader } from "react-spinners";

import ProgressIndicator from "@/components/onboarding/ProgressIndicator";
import COLORS from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetAllQuery as useGetAllOnboardingInfoQuery } from "@/store/onboarding/onboarding-api";
import { setCurrentStep } from "@/store/onboarding/onboarding-slice";
import NextButtonSvgIcon from "@public/images/main/cv-creator/next-button.svg";

import Certifications from "./certifications/Certifications";
import CheckCV from "./check-cv/CheckCV";
import Education from "./education/Education";
import GeneralInfo from "./general-info/GeneralInfo";
import Skills from "./skills/Skills";
import WorkHistory from "./work-history/WorkHistory";

const Steps = [
  GeneralInfo,
  WorkHistory,
  Education,
  Skills,
  Certifications,
  CheckCV,
];

export default function UploadCV({ onFinish }: { onFinish: () => void }) {
  const currentStep = useAppSelector((state) => state.cvCreator.currentStep);

  const Step = Steps[currentStep];

  return (
    <div className={`flex justify-center`}>
      {false ? (
        <div className="h-full flex items-center">
          <PropagateLoader size={15} color={COLORS.primary[500]} />
        </div>
      ) : (
        <div className="w-[90%] pt-8 pb-2 flex flex-col h-full">
          <div className="-ml-8 flex-none flex gap-3 cursor-pointer" onClick={onFinish}>
            <div>
              <NextButtonSvgIcon />
            </div>
            <div className="text-2xl font-medium">Upload CV </div>
          </div>

          <div className="flex flex-col justify-between items-stretch">
            <div className="flex-none md:flex md:justify-center mt-6 hidden">
              <ProgressIndicator currentStep={currentStep} />
            </div>
            <div className="mt-8">
              <Step onFinish={onFinish} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
