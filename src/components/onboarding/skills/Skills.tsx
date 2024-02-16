import { useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";

import SearchWithDropdown from "../SearchWithDropdown";

import Chips from "./Chips";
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
  const [input, setInput] = useState<string>("");

  const dispatch = useAppDispatch();

  const skills = useAppSelector((state) => state.onboarding.skills);

  // Event handler function for handling key press
  const handleKeyPress = (event: any) => {
    if (event.key === "Enter") {
      // Perform the desired action here
      console.log("Enter key pressed!");
      // You can access the input value from state if needed: inputValue
      dispatch(addSkill(event.target.value));
      setInput("");
    }
  };

  return (
    <div>
      <div className="text-lg font-semibold">Add Skills</div>
      <div className="mt-6">
        <div className="mb-2">Skill</div>
        <div>
          <SearchWithDropdown
            placeholder="Enter Skill"
            selectedValue={input}
            onChange={(newSkill) => {
              setInput(newSkill);
            }}
            options={[
              "Software Engineer",
              "Frontend Developer",
              "Backend Developer",
              "Graphics Designer",
              "Translator",
              "Video Editor",
            ]}
            showIcon={false}
            handleKeyPress={handleKeyPress}
          />
        </div>
      </div>
      <div className="mt-10">
        <div className={`font-semibold mb-3 ${skills.length > 0 && "hidden"}`}>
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
