"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";

import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  stepBack,
  stepForward,
} from "@/store/main/cv-creator/cv-creator-slice";
// import {
//   useGetSkillsOptionsQuery,
//   useGetSkillsQuery,
//   useUpdateSkillsMutation,
// } from "@/store/onboarding/skills/skills-api";
import {
  addSkill,
  removeSkill,
  setSkills,
} from "@/store/main/cv-creator/skills/skills-slice";
import { ISkillsOption } from "@/types/onboarding/skills";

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

  const skills = useAppSelector((state) => state.cvSkills.skills);
  const [disableNextButton, setDisableNextButton] = useState<boolean>(true);
  const [skillsOptions, setSkillsOptions] = useState<ISkillsOption[]>([]);

  // const {
  //   data: skillsOptionsData,
  //   isSuccess: skillsOptionsDataLoadedSuccessfully,
  // } = useGetSkillsOptionsQuery();

  // const {
  //   data: skillsData,
  //   isSuccess: skillsDataLoadedSuccessfully,
  //   isLoading: isSkillsDataLoading,
  // } = useGetSkillsQuery();

  // const [
  //   updateSkills,
  //   {
  //     isSuccess: isSkillsUpdateSuccess,
  //     isError: isSkillsUpdateFail,
  //     isLoading: isUpdating,
  //   },
  // ] = useUpdateSkillsMutation();

  // useEffect(() => {
  //   if (isSkillsUpdateSuccess) {
  //     toast.success("Saved successfully!");
  //     dispatch(stepForward());
  //   }
  //   if (isSkillsUpdateFail) {
  //     toast.error("Error saving your data!");
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [isSkillsUpdateFail, isSkillsUpdateSuccess]);

  // useEffect(() => {
  //   if (skillsDataLoadedSuccessfully) {
  //     const data = skillsData.skills.map((skill) => skill.name);
  //     dispatch(setSkills(data));
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [skillsData, skillsDataLoadedSuccessfully]);

  // useEffect(() => {
  //   if (skillsOptionsDataLoadedSuccessfully) {
  //     setSkillsOptions(skillsOptionsData.skills);
  //   }
  // }, [skillsOptionsData, skillsOptionsDataLoadedSuccessfully]);

  useEffect(() => {
    setDisableNextButton(skills.length == 0);
  }, [skills]);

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
                dispatch(addSkill(currentSkill));
                setCurrentSkill("");
              }}
            />
          </div>
        </div>

        {/* The skills */}
        <div className="space-y-3">
          {skills.map((skill, index) => (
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
                  dispatch(addSkill(skill));
                }}
                key={index}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex-none">
        <NavigationButtons
          isInProgress={false}
          hideBackButton={false}
          disableNextButton={disableNextButton}
          onBackClick={() => dispatch(stepBack())}
          onNextClick={() => {
            dispatch(stepForward())
            // const data = {
            //   skillIds: skills.map(
            //     (name) =>
            //       skillsOptions.filter((option) => option.name == name)[0].id
            //   ),
            // };
            // updateSkills(data);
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
    <div className="flex gap-3 items-center border-[1px] rounded-md px-4 py-3 hover:border-primary-500 cursor-pointer" onClick={onClick}>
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
