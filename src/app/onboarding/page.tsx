"use client";

import Image from "next/image";
import Link from "next/link";

import LineTo from "react-lineto";

import Step, { StepStatus } from "@/components/onboarding/Step";

import NavigationButtons from "@/components/onboarding/NavigationButtons";

import Button from "@/components/common/Button";

import GeneralInfo from "@/components/onboarding/GeneralInfo";
import Skills from "@/components/onboarding/skills/Skills";

import { useAppDispatch } from "@/store/hooks";
import { useAppSelector } from "@/store/hooks";

import { stepBack, stepForward } from "@/store/onboarding/onboarding-slice";

export default function OnboardingPage() {
  const dispatch = useAppDispatch();

  const step = useAppSelector(
    (state) => state.onboarding.currentStep
  ) as number;

  const Cmp = useAppSelector((state) => state.onboarding.components)[step];

  return (
    <div className="flex justify-center h-screen">
      <div className="w-[90%] mt-8 flex flex-col min-h-[95%]">
        <div>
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
        </div>

        <div className="flex-1 w-full flex flex-col justify-between items-stretch h-full">
          <div className="flex-1 h-full">
            <div className="flex justify-center mt-6">
              <div className="flex justify-between items-center min-w-[80%] max-w-[95%]">
                <Step
                  status={
                    step == 0
                      ? StepStatus.inProgress
                      : step > 0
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
                  borderColor={step < 1 ? "#ced2d9" : "#54c764"}
                  fromAnchor="150% 50%"
                  toAnchor="-50% 50%"
                />
                <Step
                  status={
                    step == 1
                      ? StepStatus.inProgress
                      : step > 1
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
                  borderColor={step < 2 ? "#ced2d9" : "#54c764"}
                  fromAnchor="150% 50%"
                  toAnchor="-50% 50%"
                />
                <Step
                  status={
                    step == 2
                      ? StepStatus.inProgress
                      : step > 2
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
                  borderColor={step < 3 ? "#ced2d9" : "#54c764"}
                  fromAnchor="150% 50%"
                  toAnchor="-50% 50%"
                />
                <Step
                  status={
                    step == 3
                      ? StepStatus.inProgress
                      : step > 3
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
                  borderColor={step < 4 ? "#ced2d9" : "#54c764"}
                  fromAnchor="150% 50%"
                  toAnchor="-50% 50%"
                />
                <Step
                  status={
                    step == 4
                      ? StepStatus.inProgress
                      : step > 4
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
                  borderColor={step < 5 ? "#ced2d9" : "#54c764"}
                  fromAnchor="150% 50%"
                  toAnchor="-50% 50%"
                />
                <Step
                  status={
                    step == 5
                      ? StepStatus.inProgress
                      : step > 5
                      ? StepStatus.completed
                      : StepStatus.notStarted
                  }
                  text="Ideal Job"
                  end={true}
                  id="ideal-job"
                />
              </div>
            </div>
            <div className="w-full mt-10 flex-1">
              <Cmp />
            </div>
          </div>
          <div className="flex flex-col mb-10">
            <NavigationButtons
              hideBack={step == 0}
              hideForward={step == 5}
              onBackClick={() => dispatch(stepBack())}
              onForwardClick={() => dispatch(stepForward())}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
