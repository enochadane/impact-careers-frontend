"use client";

import { useEffect, useState } from "react";
import { PropagateLoader } from "react-spinners";

import Button from "@/components/common/Button";
import AddItemIcon from "@/components/onboarding/AddItemIcon";
import ExperienceModal from "@/components/onboarding/work-history/ExperienceModal";
import COLORS from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setParsedResume,
  stepBack,
  stepForward,
} from "@/store/onboarding/onboarding-slice";
import { useGetAllExperiencesQuery } from "@/store/onboarding/work-history-api";
import IWorkExperience, {
  emptyWorkExperience,
} from "@/types/onboarding/work-history";
import { parseParsedResumeDate } from "@/utils/date-utils";
import AddIconSvg from "@public/images/onboarding/add-icon.svg";
import Background from "@public/images/onboarding/work-history-background.svg";

import NavigationButtons from "../NavigationButtons";
import DeleteExperienceModal from "./DeleteExperienceModal";
import ExperienceCard from "./ExperienceCard";

export default function WorkHistory() {
  const dispatch = useAppDispatch();

  const parsedResume = useAppSelector((state) => state.onboarding.parsedResume);
  const [experiences, setExperiences] = useState([] as IWorkExperience[]);
  const [showExperienceModal, setShowExperienceModal] = useState(false);
  const [isExperienceModalEditing, setIsExperienceModalEditing] =
    useState(false);
  const [modalExperience, setModalExperience] =
    useState<IWorkExperience>(emptyWorkExperience);
  const [showDeleteExperienceModal, setShowDeleteExperienceModal] =
    useState(false);
  const [disableNextButton, setDisableNextButton] = useState<boolean>(true);

  const {
    data: experiencesData,
    isSuccess: isExperiencesDataSuccess,
    isLoading: isExperiencesDataLoading,
  } = useGetAllExperiencesQuery();

  useEffect(() => {
    if (isExperiencesDataSuccess && experiencesData) {
      setExperiences(experiencesData);
      // ...parsedResume.workHistories.map((experience) => ({
      //   ...experience,
      //   id: "",
      //   startDate: parseParsedResumeDate(experience.startDate),
      //   endDate: parseParsedResumeDate(experience.endDate),
      // })),
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [experiencesData, isExperiencesDataSuccess]);

  useEffect(() => {
    setDisableNextButton(
      experiences.length == 0 || parsedResume.workHistories.length > 0, // one not saved experience
    );
  }, [experiences, parsedResume]);

  const handleAddExperience = () => {
    setShowExperienceModal(true);
    setModalExperience({ ...emptyWorkExperience });
    setIsExperienceModalEditing(false);
  };

  const handleEditExperience = (experience: IWorkExperience) => () => {
    setModalExperience({ ...experience });
    setIsExperienceModalEditing(true);
    setShowExperienceModal(true);
  };

  return (
    <div className="h-full overflow-hidden flex flex-col">
      <div className="flex-1 flex flex-col overflow-hidden">
        <DeleteExperienceModal
          open={showDeleteExperienceModal}
          setOpen={setShowDeleteExperienceModal}
          experience={modalExperience}
        />
        <ExperienceModal
          open={showExperienceModal}
          setOpen={setShowExperienceModal}
          experience={modalExperience}
          isEditing={isExperienceModalEditing}
          onDelete={() => {
            setShowDeleteExperienceModal(true);
            setShowExperienceModal(false);
          }}
        />
        <div className="flex-none w-full flex justify-between pb-2">
          <div className="text-xl font-medium">Add Work History</div>
          <div>
            <AddItemIcon onClick={() => handleAddExperience()} />
          </div>
        </div>

        {isExperiencesDataLoading ? (
          <div className="mt-5 h-full flex items-center justify-center text-xl">
            <PropagateLoader size={15} color={COLORS.primary[500]} />
          </div>
        ) : (
          <>
            {experiences.length > 0 || parsedResume.workHistories.length > 0 ? (
              <div className="flex-1 overflow-y-scroll pr-2">
                {experiences.map((experience, index) => (
                  <ExperienceCard
                    experience={experience}
                    key={index}
                    onEdit={handleEditExperience(experience)}
                  />
                ))}
                {/* Display parsed resumes experiences if one */}
                {parsedResume.workHistories.map((experience, index) => {
                  const properlyFormattedExperience = {
                    ...experience,
                    id: "",
                    startDate: parseParsedResumeDate(experience.startDate),
                    endDate: parseParsedResumeDate(experience.endDate),
                  };
                  return (
                    <ExperienceCard
                      experience={properlyFormattedExperience}
                      key={index}
                      onEdit={() => {
                        handleEditExperience({
                          ...properlyFormattedExperience,
                        })();
                        dispatch(
                          setParsedResume({
                            ...parsedResume,
                            workHistories: parsedResume.workHistories.filter(
                              (_, idx) => idx != index,
                            ),
                          }),
                        );
                      }}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="w-full flex-1 overflow-y-scroll flex flex-col items-center justify-center">
                <div className="">
                  <Background className="w-full" />
                </div>
                <div className="font-light text-gray-600 text-lg tracking-wide text-center">
                  Please add upto 10 experiences
                </div>
                <div>
                  <Button
                    className={`mt-3 font-semibold text-md py-3 px-14 ${"bg-primary-700 text-white hover:bg-primary-500"} w-full`}
                    onClick={() => handleAddExperience()}
                  >
                    <div className="flex gap-3 items-center justify-center">
                      <span>Add Experience</span>
                      <AddIconSvg />
                    </div>
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <div className="flex-none">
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
