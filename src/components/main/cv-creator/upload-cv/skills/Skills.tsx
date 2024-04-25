"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";

import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCVDetail,
  stepBack,
  stepForward,
} from "@/store/main/cv-creator/cv-creator-slice";

import { ISkillsOption } from "@/types/onboarding/skills";
import toggleValueInArray from "@/utils/toggleValueInArray";
import { useEditResumeMutation } from "@/store/main/cv-creator/cv-creator-api";
import AddItemIcon from "../AddItemIcon";
import NavigationButtons from "../NavigationButtons";
import EditItemIcon from "../EditItemIcon";
import Input from "@/components/common/Input";

const suggestedSkills = [
  "Adobe Creative Suite",
  "Layout and Composition",
  "Branding and Identity",
  "Communication and Collaboration",
  "Time Management",
  "Adaptability and Creativity",
  "Adobe Creative Suite",
  "Layout and Composition",
];

export default function Skills() {
  const dispatch = useAppDispatch();

  const [currentSkill, setCurrentSkill] = useState("");

  const [skillsOptions, setSkillsOptions] = useState<ISkillsOption[]>([]);

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);
  const cvDetailId = useAppSelector((state) => state.cvCreator.cvDetailId);

  const [editResume, { isSuccess, isError, isLoading }] =
    useEditResumeMutation();

  useEffect(() => {
    if (isSuccess) {
      toast.success("Successful!");
      dispatch(stepForward());
    }
    if (isError) {
      toast.error("An error occured!");
    }
  }, [isSuccess, isError]);

  return (
    <div className="w-full h-full overflow-hidden flex flex-col">
      <div className="flex-1 space-y-5">
        <div className="text-xl font-medium">Skills</div>
        <div className="mt-6">
          <div className="mb-2">Skill</div>
          <div className="flex items-center gap-5">
            <Input
              placeholder="Enter your skill"
              value={currentSkill}
              onChange={(event) => setCurrentSkill(event.target.value)}
            />
            <AddItemIcon
              onClick={() => {
                dispatch(
                  setCVDetail({
                    ...cvDetail,
                    skills: toggleValueInArray(cvDetail.skills, currentSkill),
                  })
                );
                setCurrentSkill("");
              }}
            />
          </div>
        </div>

        {/* The skills */}
        <div className="space-y-3">
          {cvDetail.skills.map((skill, index) => (
            <SkillCard text={skill} key={index} />
          ))}
        </div>

        <div className="space-y-5">
          <div className="font-medium">Suggested skills</div>
          <div className="space-y-3">
            {suggestedSkills.map((skill, index) => (
              <SuggestedSkill
                text={skill}
                onClick={() => {
                  dispatch(
                    setCVDetail({
                      ...cvDetail,
                      skills: toggleValueInArray(cvDetail.skills, skill),
                    })
                  );
                }}
                key={index}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex-none">
        <NavigationButtons
          isInProgress={isLoading}
          hideBackButton={false}
          disableNextButton={false}
          onBackClick={() => dispatch(stepBack())}
          onNextClick={() => {
            editResume({ resumeId: cvDetailId, body: cvDetail });
            dispatch(stepForward());
          }}
        />
      </div>
    </div>
  );
}

function SkillCard({ text }: { text: string }) {
  return (
    <div className="border-[1px] py-3 px-4 rounded-md flex justify-between items-center gap-3">
      <div>{text}</div>
      <EditItemIcon onClick={() => {}} />
    </div>
  );
}

function SuggestedSkill({
  text,
  onClick,
}: {
  text: string;
  onClick: () => void;
}) {
  return (
    <div
      className="flex gap-3 items-center border-[1px] rounded-md px-4 py-3 hover:border-primary-500 cursor-pointer"
      onClick={onClick}
    >
      <div>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11 5H7V1C7 0.734784 6.89464 0.48043 6.70711 0.292893C6.51957 0.105357 6.26522 0 6 0C5.73478 0 5.48043 0.105357 5.29289 0.292893C5.10536 0.48043 5 0.734784 5 1V5H1C0.734784 5 0.48043 5.10536 0.292893 5.29289C0.105357 5.48043 0 5.73478 0 6C0 6.26522 0.105357 6.51957 0.292893 6.70711C0.48043 6.89464 0.734784 7 1 7H5V11C5 11.2652 5.10536 11.5196 5.29289 11.7071C5.48043 11.8946 5.73478 12 6 12C6.26522 12 6.51957 11.8946 6.70711 11.7071C6.89464 11.5196 7 11.2652 7 11V7H11C11.2652 7 11.5196 6.89464 11.7071 6.70711C11.8946 6.51957 12 6.26522 12 6C12 5.73478 11.8946 5.48043 11.7071 5.29289C11.5196 5.10536 11.2652 5 11 5Z"
            fill="#A1A1AA"
          />
        </svg>
      </div>
      <div>{text}</div>
    </div>
  );
}
