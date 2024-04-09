"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import Certifications from "@/components/onboarding/certifications/Certifications";
import Education from "@/components/onboarding/education/Education";
import GeneralInfo from "@/components/onboarding/general-info/GeneralInfo";
import IdealJob from "@/components/onboarding/ideal-job/IdealJob";
import ProgressIndicator from "@/components/onboarding/ProgressIndicator";
import Skills from "@/components/onboarding/skills/Skills";
import WorkHistory from "@/components/onboarding/work-history/WorkHistory";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetAllQuery as useGetAllOnboardingInfoQuery } from "@/store/onboarding/onboarding-api";
import { setCurrentStep } from "@/store/onboarding/onboarding-slice";
import { PropagateLoader } from "react-spinners";
import COLORS from "@/constants/colors";

const Steps = [
  GeneralInfo,
  Skills,
  WorkHistory,
  Certifications,
  Education,
  IdealJob,
];

export default function OnboardingPage() {
  const dispatch = useAppDispatch();
  const currentStep = useAppSelector((state) => state.onboarding.currentStep);
  const [screenHeight, setScreenHeight] = useState<number>();

  const Step = currentStep != -1 ? Steps[currentStep] : () => <></>;

  const {
    data: generalInfoData,
    isSuccess: isGeneralInfoDataSuccess,
    isLoading: isGeneralInfoDataLoading,
  } = useGetAllOnboardingInfoQuery();

  useEffect(() => {
    if (isGeneralInfoDataSuccess && generalInfoData) {
      dispatch(setCurrentStep(generalInfoData.survey.completionStatus));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generalInfoData, isGeneralInfoDataSuccess]);

  useEffect(() => {
    function handleResize() {
      const chromeHeight = window.outerHeight - window.innerHeight;
      const newScreenHeight = window.outerHeight - chromeHeight;
      setScreenHeight(newScreenHeight);
    }

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className={`flex justify-center w-[100vw] h-[100vh] overflow-hidden`}
      style={{ height: screenHeight }}
    >
      {isGeneralInfoDataLoading || currentStep == -1 ? (
        <div className="h-full flex items-center">
          <PropagateLoader size={15} color={COLORS.primary[500]} />
        </div>
      ) : (
        <div className="w-[90%] pt-8 pb-2 flex flex-col h-full overflow-hidden">
          <div className="flex-none">
            <Link
              href="/"
              className="flex gap-4 items-center justify-start w-fit"
            >
              <Image
                src="/images/logo.svg"
                alt="Impact Careers logo"
                width={40}
                height={40}
              ></Image>
              <div className="text-[20px] font-medium">Impact Careers</div>
            </Link>
          </div>

          <div className="flex-1 w-full flex flex-col justify-between items-stretch h-full overflow-hidden">
            <div className="flex-none md:flex md:justify-center mt-6 hidden">
              <ProgressIndicator currentStep={currentStep} />
            </div>
            <div className="flex-1 w-full mt-10 h-full overflow-hidden">
              <Step />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
