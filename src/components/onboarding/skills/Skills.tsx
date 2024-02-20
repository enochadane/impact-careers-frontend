"use client";

import Chips from "../Chips";
import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addSkill, removeSkill } from "@/store/onboarding/onboarding-slice";

const suggestedSkills = [
  "Prototyping",
  "Design Systems",
  "Graphic Design",
  "User-centered Design",
  "Writing",
  "Wireframing",
  "Paper Prototyping",
];

export default function Skills() {
  const dispatch = useAppDispatch();

  const skills = useAppSelector((state) => state.onboarding.skills);

  return (
    <div>
      <div className="text-xl font-medium">Add Skills</div>
      <div className="mt-6">
        <div className="mb-2">Skill</div>
        <div>
          <SearchWithDropdown
            placeholder="Enter Skill"
            selectedValue=""
            onChoose={(newSkill) => dispatch(addSkill(newSkill))}
            options={[
              "Software Engineer",
              "Frontend Developer",
              "Backend Developer",
              "Graphics Designer",
              "Translator",
              "Video Editor",
            ]}
            showIcon={false}
          />
        </div>
      </div>
      <div className="mt-10">
        <div className={`font-medium mb-3 ${skills.length > 0 && "hidden"}`}>
          Suggested Skills
        </div>
        <div
          className={`flex flex-wrap gap-2 ${
            skills.length > 0 &&
            "rounded-md w-full bg-[#fafafa] border-[1px] p-2"
          }`}
        >
          {(skills.length > 0 ? skills : suggestedSkills).map(
            (skill, index) => {
              return (
                <Chips
                  key={index}
                  showDeleteIcon={skills.length > 0}
                  deleteChip={() => dispatch(removeSkill(skill))}
                >
                  {skill}
                </Chips>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}
