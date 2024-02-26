"use client";

import { useEffect, useState } from "react";

import Button from "@/components/common/Button";
import AddItemIcon from "@/components/onboarding/AddItemIcon";
import Background from "@/components/onboarding/work-history/Background";
import ExperienceModal from "@/components/onboarding/work-history/ExperienceModal";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { stepBack, stepForward } from "@/store/onboarding/onboarding-slice";
import { useGetAllExperiencesQuery } from "@/store/onboarding/work-history/work-history-api";
import {
  setEditingExperienceIndex,
  setExperiences,
  setIsExperienceModalEditing,
  setModalExperience,
  setShowDeleteExperienceModal,
  setShowExperienceModal,
} from "@/store/onboarding/work-history/work-history-slice";
import IWorkExperience, {
  emptyWorkExperience,
  IGetExperiencesResponse,
} from "@/types/onboarding/work-history";

import NavigationButtons from "../NavigationButtons";
import DeleteExperienceModal from "./DeleteExperienceModal";
import ExperienceCard from "./ExperienceCard";
import monthsOfYear from "@/constants/months-of-year";
import Spinner from "@/components/common/Spinner";

export default function WorkHistory() {
  const dispatch = useAppDispatch();

  const experiences = useAppSelector((state) => state.workHistory.experiences);
  const showExperienceModal = useAppSelector(
    (state) => state.workHistory.showExperienceModal
  );
  const showDeleteModal = useAppSelector(
    (state) => state.workHistory.showDeleteModal
  );

  const [disableNextButton, setDisableNextButton] = useState<boolean>(true);

  const {
    data: experiencesData,
    isSuccess: isExperiencesDataSuccess,
    isError: isExperiencesDataError,
    isLoading: isExperiencesDataLoading,
  } = useGetAllExperiencesQuery({});

  const dateToMonthYearFormat = (date: Date) => {
    date = new Date(date);
    console.log("date here is ", date);
    return {
      month: monthsOfYear[date.getMonth()],
      year: date.getFullYear().toString(),
    };
  };

  useEffect(() => {
    if (isExperiencesDataSuccess) {
      const experiences = (
        experiencesData as IGetExperiencesResponse
      ).workHistories.map((experience) => {
        return {
          ...experience,
          startDate: dateToMonthYearFormat(experience.startDate),
          endDate: dateToMonthYearFormat(experience.endDate),
        };
      });
      dispatch(setExperiences(experiences));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [experiencesData, isExperiencesDataSuccess]);

  useEffect(() => {
    setDisableNextButton(experiences.length == 0);
  }, [experiences]);

  const handleAddExperience = () => {
    dispatch(setShowExperienceModal(true));
    dispatch(setModalExperience({ ...emptyWorkExperience }));
    dispatch(setIsExperienceModalEditing(false));
  };

  const handleEditExperience =
    (experience: IWorkExperience, index: number) => () => {
      dispatch(setEditingExperienceIndex(index));
      dispatch(setModalExperience({ ...experience }));
      dispatch(setIsExperienceModalEditing(true));
      dispatch(setShowExperienceModal(true));
    };

  return (
    <div className="h-full overflow-hidden flex flex-col">
      <div className="flex-1 flex flex-col overflow-hidden">
        <DeleteExperienceModal
          open={showDeleteModal}
          setOpen={(value: boolean) =>
            dispatch(setShowDeleteExperienceModal(value))
          }
        />
        <ExperienceModal
          open={showExperienceModal}
          setOpen={(value: boolean) => dispatch(setShowExperienceModal(value))}
        />
        <div className="flex-none w-full flex justify-between pb-2">
          <div className="text-xl font-medium">Add Work History</div>
          <div>
            <AddItemIcon onClick={() => handleAddExperience()} />
          </div>
        </div>

        {/* Experiences */}
        {isExperiencesDataLoading ? (
          <div className="mt-5 h-full flex items-center justify-center text-xl">
            <Spinner size={3} />
          </div>
        ) : (
          <>
            {experiences.length > 0 ? (
              <div className="flex-1 overflow-y-scroll pr-2">
                {experiences.map(
                  (experience: IWorkExperience, index: number) => (
                    <ExperienceCard
                      experience={experience}
                      key={index}
                      onEdit={handleEditExperience(experience, index)}
                    />
                  )
                )}
              </div>
            ) : (
              <div className="w-full flex-1 flex flex-col items-center justify-center">
                <div className="">
                  <Background className="w-full" />
                </div>
                <div className="font-light text-gray-600 text-lg tracking-wide">
                  Please add upto 10 experiences
                </div>
                <div>
                  <Button
                    className={`mt-3 font-semibold text-md py-3 px-14 ${"bg-primary-700 text-white hover:bg-primary-500"} w-full`}
                    onClick={() => handleAddExperience()}
                    endIcon={
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g clipPath="url(#clip0_6197_3085)">
                          <path
                            d="M23 11H13V1C13 0.734784 12.8946 0.48043 12.7071 0.292893C12.5196 0.105357 12.2652 0 12 0V0C11.7348 0 11.4804 0.105357 11.2929 0.292893C11.1054 0.48043 11 0.734784 11 1V11H1C0.734784 11 0.48043 11.1054 0.292893 11.2929C0.105357 11.4804 0 11.7348 0 12H0C0 12.2652 0.105357 12.5196 0.292893 12.7071C0.48043 12.8946 0.734784 13 1 13H11V23C11 23.2652 11.1054 23.5196 11.2929 23.7071C11.4804 23.8946 11.7348 24 12 24C12.2652 24 12.5196 23.8946 12.7071 23.7071C12.8946 23.5196 13 23.2652 13 23V13H23C23.2652 13 23.5196 12.8946 23.7071 12.7071C23.8946 12.5196 24 12.2652 24 12C24 11.7348 23.8946 11.4804 23.7071 11.2929C23.5196 11.1054 23.2652 11 23 11Z"
                            fill="white"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_6197_3085">
                            <rect width="24" height="24" fill="white" />
                          </clipPath>
                        </defs>
                      </svg>
                    }
                  >
                    Add Experience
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
