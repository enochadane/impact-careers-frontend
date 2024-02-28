"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import PropagateLoader from "@/components/common/PropagateLoader";
import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { stepBack, stepForward } from "@/store/onboarding/onboarding-slice";
import {
  useGetSkillsOptionsQuery,
  useGetSkillsQuery,
  useUpdateSkillsMutation,
} from "@/store/onboarding/skills/skills-api";
import {
  addSkill,
  removeSkill,
  setSkills,
} from "@/store/onboarding/skills/skills-slice";
import {
  ISkillsOption,
  ISkillsOptionsResponse,
} from "@/types/onboarding/skills";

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

  const skills = useAppSelector((state) => state.skills.skills);
  const [disableNextButton, setDisableNextButton] = useState<boolean>(true);
  const [skillsOptions, setSkillsOptions] = useState<ISkillsOption[]>([]);

  const {
    data: skillsOptionsData,
    isSuccess: skillsOptionsDataLoadedSuccessfully,
  } = useGetSkillsOptionsQuery({});

  const {
    data: skillsData,
    isSuccess: skillsDataLoadedSuccessfully,
    isLoading: isSkillsDataLoading,
  } = useGetSkillsQuery({});

  const [
    updateSkills,
    {
      isSuccess: isSkillsUpdateSuccess,
      isError: isSkillsUpdateFail,
      isLoading: isUpdating,
    },
  ] = useUpdateSkillsMutation();

  useEffect(() => {
    if (isSkillsUpdateSuccess) {
      toast.success("Saved successfully!");
      dispatch(stepForward());
    }
    if (isSkillsUpdateFail) {
      toast.error("Error saving your data!");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSkillsUpdateFail, isSkillsUpdateSuccess]);

  useEffect(() => {
    if (skillsDataLoadedSuccessfully && skills.length == 0) {
      const data = (skillsData as ISkillsOptionsResponse).skills.map(
        (skill) => skill.name
      );
      dispatch(setSkills(data));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skillsData, skillsDataLoadedSuccessfully]);

  useEffect(() => {
    if (skillsOptionsDataLoadedSuccessfully) {
      setSkillsOptions((skillsOptionsData as ISkillsOptionsResponse).skills);
    }
  }, [skillsOptionsData, skillsOptionsDataLoadedSuccessfully]);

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
            <div className="mt-5 h-full flex items-center justify-center text-xl">
              <PropagateLoader size={15} />
            </div>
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
                      deleteChip={() => dispatch(removeSkill(skill))}
                    >
                      {skill}
                    </Chips>
                  );
                }
              )}
            </div>
          )}
        </div>
      </div>
      <div className="flex-none">
        <NavigationButtons
          isInProgress={isUpdating}
          hideBackButton={false}
          disableNextButton={disableNextButton}
          onBackClick={() => dispatch(stepBack())}
          onNextClick={() => {
            const data = {
              skillIds: skills.map(
                (name) =>
                  skillsOptions.filter((option) => option.name == name)[0].id
              ),
            };
            updateSkills(data);
          }}
        />
      </div>
    </div>
  );
}
