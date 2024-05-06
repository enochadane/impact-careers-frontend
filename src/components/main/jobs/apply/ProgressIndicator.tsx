"use client";

import dynamic from "next/dynamic";

const LineTo = dynamic(() => import("react-lineto"), {
  ssr: false,
});

import ProgressCircle from "@/components/onboarding/ProgressCircle";
import { StepStatus } from "@/types/onboarding/step-status";

export default function ProgressIndicator({
  currentStep,
}: {
  currentStep: number;
}) {
  return (
    <div className="flex justify-between items-center min-w-[80%] max-w-[95%]">
      <ProgressCircle
        status={
          currentStep == 0
            ? StepStatus.inProgress
            : currentStep > 0
              ? StepStatus.completed
              : StepStatus.notStarted
        }
        text="Add CV"
        start={true}
        id="add-cv"
      />
      <LineTo
        from="add-cv"
        to="cover-letter"
        delay={0}
        borderWidth={2}
        borderColor={currentStep < 1 ? "#ced2d9" : "#54c764"}
        fromAnchor="150% 50%"
        toAnchor="-50% 50%"
      />
      <ProgressCircle
        status={
          currentStep == 1
            ? StepStatus.inProgress
            : currentStep > 1
              ? StepStatus.completed
              : StepStatus.notStarted
        }
        text="Cover Letter"
        id="cover-letter"
      />
      <LineTo
        from="cover-letter"
        to="check-details"
        delay={0}
        borderWidth={2}
        borderColor={currentStep < 2 ? "#ced2d9" : "#54c764"}
        fromAnchor="150% 50%"
        toAnchor="-50% 50%"
      />
      <ProgressCircle
        status={
          currentStep == 2
            ? StepStatus.inProgress
            : currentStep > 2
              ? StepStatus.completed
              : StepStatus.notStarted
        }
        text="Check Details"
        id="check-details"
      />
    </div>
  );
}
