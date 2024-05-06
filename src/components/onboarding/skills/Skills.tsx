"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import { useAppDispatch } from "@/store/hooks";
import { stepBack, stepForward } from "@/store/onboarding/onboarding-slice";
import {
  useGetSkillsOptionsQuery,
  useGetSkillsQuery,
  useUpdateSkillsMutation,
} from "@/store/onboarding/skills-api";
import { ISkillsOption } from "@/types/onboarding/skills";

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

export default function Skills() {
  const dispatch = useAppDispatch();

  const [skills, setSkills] = useState([] as string[]);
  const [disableNextButton, setDisableNextButton] = useState<boolean>(true);
  const [skillsOptions, setSkillsOptions] = useState<ISkillsOption[]>([]);

  const { data: skillsOptionsData, isSuccess: isSkillsOptionsDataSuccess } =
    useGetSkillsOptionsQuery();

  const {
    data: skillsData,
    isSuccess: isSkillsDataSucess,
    isLoading: isSkillsDataLoading,
  } = useGetSkillsQuery();

  const [
    updateSkills,
    {
      isSuccess: isUpdateSkillsSucess,
      isError: isUpdateSkillsError,
      isLoading: isUpdateSkillsLoading,
    },
  ] = useUpdateSkillsMutation();

  useEffect(() => {
    if (isUpdateSkillsSucess) {
      toast.success("Saved successfully!");
      dispatch(stepForward());
    } else if (isUpdateSkillsError) {
      toast.error("Error saving your data!");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isUpdateSkillsError, isUpdateSkillsSucess]);

  useEffect(() => {
    if (isSkillsDataSucess && skillsData) {
      setSkills(skillsData.skills.map((skill) => skill.name));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skillsData, isSkillsDataSucess]);

  useEffect(() => {
    if (isSkillsOptionsDataSuccess) {
      setSkillsOptions(skillsOptionsData.skills);
    }
  }, [skillsOptionsData, isSkillsOptionsDataSuccess]);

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
                if (!skills.includes(newSkill))
                  setSkills([...skills, newSkill]);
              }}
              options={skillsOptions.map((skill) => skill.name)}
              showIcon={false}
            />
          </div>
        </div>

        <div className="mt-10">
          <div
            className={`font-medium mb-3 ${
              (skills.length > 0 || isSkillsDataLoading) && "hidden"
            }`}
          >
            Suggested Skills
          </div>
          {isSkillsDataLoading ? (
            <div className="mt-5 h-full flex items-center justify-center text-xl"></div>
          ) : (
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
                      deleteChip={() =>
                        setSkills((skills) =>
                          skills.filter((el) => el != skill),
                        )
                      }
                    >
                      {skill}
                    </Chips>
                  );
                },
              )}
            </div>
          )}
        </div>
      </div>
      <div className="flex-none">
        <NavigationButtons
          isInProgress={isUpdateSkillsLoading}
          hideBackButton={false}
          disableNextButton={disableNextButton}
          onBackClick={() => dispatch(stepBack())}
          onNextClick={() => {
            const data = {
              skillIds: skills.map(
                (name) =>
                  skillsOptions.filter((option) => option.name == name)[0].id,
              ),
            };
            updateSkills(data);
          }}
        />
      </div>
    </div>
  );
}
