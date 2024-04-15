"use client";

import { PropagateLoader } from "react-spinners";

import ProgressIndicator from "@/components/onboarding/ProgressIndicator";
import COLORS from "@/constants/colors";
import { useAppSelector } from "@/store/hooks";
import NextButtonSvgIcon from "@public/images/main/cv-creator/next-button.svg";

// import Certifications from "./certifications/Certifications";
import CheckCV from "./check-cv/CheckCV";
// import Education from "./education/Education";
import GeneralInfo from "./general-info/GeneralInfo";
import Skills from "./skills/Skills";
// import WorkHistory from "./work-history/WorkHistory";

const Steps = [
  GeneralInfo,
  // WorkHistory,
  () => <></>,
  // Education,
  () => <></>,
  Skills,
  // Certifications,
  () => <></>,
  CheckCV,
];

export default function UploadCV({ onFinish }: { onFinish: () => void }) {
  const currentStep = useAppSelector((state) => state.cvCreator.currentStep);

  const Step = Steps[currentStep];

  return (
    <div>
      {false ? (
        <div className="h-full flex items-center">
          <PropagateLoader size={15} color={COLORS.primary[500]} />
        </div>
      ) : (
        <div className="w-full">
          <div className="flex items-center gap-3">
            <div
              className="-ml-3 cursor-pointer text-gray-600 hover:text-primary-500 hover:bg-gray-100"
              onClick={onFinish}
            >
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
