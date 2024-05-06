"use client";

import dynamic from "next/dynamic";

import ProgressCircle from "@/components/onboarding/ProgressCircle";
import { StepStatus } from "@/types/onboarding/step-status";

const LineTo = dynamic(() => import("react-lineto"), {
  ssr: false,
});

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
        text="General Info"
        start={true}
        id="general-info"
      />
      <LineTo
        from="general-info"
        to="skills"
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
        text="Skills"
        id="skills"
      />
      <LineTo
        from="skills"
        to="work-history"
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
        text="Work History"
        id="work-history"
      />
      <LineTo
        from="work-history"
        to="certifications"
        delay={0}
        borderWidth={2}
        borderColor={currentStep < 3 ? "#ced2d9" : "#54c764"}
        fromAnchor="150% 50%"
        toAnchor="-50% 50%"
      />
      <ProgressCircle
        status={
          currentStep == 3
            ? StepStatus.inProgress
            : currentStep > 3
              ? StepStatus.completed
              : StepStatus.notStarted
        }
        text="Certifications"
        id="certifications"
      />
      <LineTo
        from="certifications"
        to="education"
        delay={0}
        borderWidth={2}
        borderColor={currentStep < 4 ? "#ced2d9" : "#54c764"}
        fromAnchor="150% 50%"
        toAnchor="-50% 50%"
      />
      <ProgressCircle
        status={
          currentStep == 4
            ? StepStatus.inProgress
            : currentStep > 4
              ? StepStatus.completed
              : StepStatus.notStarted
        }
        text="Education"
        id="education"
      />
      <LineTo
        from="education"
        to="ideal-job"
        delay={0}
        borderWidth={2}
        borderColor={currentStep < 5 ? "#ced2d9" : "#54c764"}
        fromAnchor="150% 50%"
        toAnchor="-50% 50%"
      />
      <ProgressCircle
        status={
          currentStep == 5
            ? StepStatus.inProgress
            : currentStep > 5
              ? StepStatus.completed
              : StepStatus.notStarted
        }
        text="Ideal Job"
        end={true}
        id="ideal-job"
      />
    </div>
  );
}
