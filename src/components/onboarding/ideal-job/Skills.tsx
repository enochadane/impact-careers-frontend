import { useEffect, useState } from "react";

import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import { useAppSelector } from "@/store/hooks";
import { useGetSkillsOptionsQuery } from "@/store/onboarding/skills/skills-api";
import IIdealJob from "@/types/onboarding/ideal-job";
import {
  ISkillsOption,
  ISkillsOptionsResponse,
} from "@/types/onboarding/skills";

import Chips from "../Chips";

const skillsOptions = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Graphics Designer",
  "Translator",
  "Video Editor",
];

export default function Skills({
  idealJob,
  skillsOptions,
  onSelect,
  onRemove,
}: {
  idealJob: IIdealJob;
  skillsOptions: ISkillsOption[],
  onSelect: (x: string) => void;
  onRemove: (x: string) => void;
}) {

  return (
    <div className="my-4">
      <div className="">Skills</div>
      <div className="mt-2">
        <div className="mb-2">Skill</div>
        <div>
          <SearchWithDropdown
            placeholder="Enter Skill"
            selectedValue=""
            onChoose={(value) => onSelect(value)}
            options={skillsOptions.map((skill) => skill.name)}
            showIcon={false}
          />
        </div>
      </div>
      <div className="mt-4">
        <div
          className={`flex flex-wrap gap-2 ${
            idealJob.skills.length > 0 &&
            "rounded-md w-full bg-[#fafafa] border-[1px] p-2"
          }`}
        >
          {idealJob.skills.map((skill, index) => {
            return (
              <Chips
                key={index}
                showDeleteIcon={idealJob.skills.length > 0}
                deleteChip={() => onRemove(skill)}
              >
                {skill}
              </Chips>
            );
          })}
        </div>
      </div>
    </div>
  );
}
