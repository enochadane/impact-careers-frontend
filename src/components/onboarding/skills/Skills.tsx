"use client";

import { useEffect, useState } from "react";

import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { stepBack, stepForward } from "@/store/onboarding/onboarding-slice";
import { addSkill, removeSkill } from "@/store/onboarding/skills/skills-slice";

import Chips from "../Chips";
import NavigationButtons from "../NavigationButtons";

const suggestedSkills = [
  "Prototyping",
  "Design Systems",
  "Graphic Design",
  "User-centered Design",
  "Writing",
  "Wireframing",
  "Paper Prototyping",
];

const skillsOptions = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Graphics Designer",
  "Translator",
  "Video Editor",
  "UI/UX Designer",
  "Full Stack Developer",
  "Data Scientist",
  "Digital Marketer",
  "Content Writer",
  "Project Manager",
  "Sales Representative",
  "Customer Support Specialist",
  "Social Media Manager",
  "SEO Specialist",
  "Mobile App Developer",
  "Quality Assurance Analyst",
  "Business Analyst",
  "Financial Analyst",
  "Other",
];

export default function Skills() {
  const dispatch = useAppDispatch();

  const skills = useAppSelector((state) => state.skills.skills);
  const [disableNextButton, setDisableNextButton] = useState<boolean>(true);

  useEffect(() => {
    setDisableNextButton(skills.length == 0);
  }, [skills]);

  return (
    <div className="w-full h-full overflow-hidden flex flex-col">
      <div className="flex-1">
        <div className="text-xl font-medium">Add Skills</div>
        <div className="mt-6">
          <div className="mb-2">Skill</div>
          <div>
            <SearchWithDropdown
              placeholder="Enter Skill"
              selectedValue=""
              onChoose={(newSkill) => {
                if (!skills.includes(newSkill)) dispatch(addSkill(newSkill));
              }}
              options={skillsOptions}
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
      <div className="flex-none pb-6 mb-5">
        <NavigationButtons
          isInProgress={false}
          hideBackButton={false}
          disableNextButton={disableNextButton}
          onBackClick={() => dispatch(stepBack())}
          onNextClick={() => dispatch(stepForward())}
        />
      </div>
    </div>
  );
}
