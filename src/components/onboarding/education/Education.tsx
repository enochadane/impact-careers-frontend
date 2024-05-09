"use client";
import { useEffect, useState } from "react";
import { PropagateLoader } from "react-spinners";

import Button from "@/components/common/Button";
import AddItemIcon from "@/components/onboarding/AddItemIcon";
import EducationModal from "@/components/onboarding/education/EducationModal";
import COLORS from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetAllEducationsQuery } from "@/store/onboarding/education-api";
import {
  setParsedResume,
  stepBack,
  stepForward,
} from "@/store/onboarding/onboarding-slice";
import IEducation, { emptyEducation } from "@/types/onboarding/education";
import { parseParsedResumeDate } from "@/utils/date-utils";
import AddIconSvg from "@public/images/onboarding/add-icon.svg";
import Background from "@public/images/onboarding/education-background.svg";

import NavigationButtons from "../NavigationButtons";
import DeleteEducationModal from "./DeleteEducationModal";
import EducationCard from "./EducationCard";

export default function Education() {
  const dispatch = useAppDispatch();

  const parsedResume = useAppSelector((state) => state.onboarding.parsedResume);
  const [educations, setEducations] = useState([] as IEducation[]);
  const [showEducationModal, setShowEducationModal] = useState(false);
  const [isEducationModalEditing, setIsEducationModalEditing] = useState(false);
  const [modalEducation, setModalEducation] = useState(emptyEducation);
  const [showDeleteEducationModal, setShowDeleteEducationModal] =
    useState(false);
  const [disableNextButton, setDisableNextButton] = useState<boolean>(true);

  const {
    data: educationsData,
    isSuccess: isEducationsDataSuccess,
    isLoading: isEducationsDataLoading,
  } = useGetAllEducationsQuery();

  useEffect(() => {
    if (isEducationsDataSuccess && educationsData) {
      if (educationsData.length > 0) {
        setEducations(educationsData);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [educationsData, isEducationsDataSuccess]);

  useEffect(() => {
    setDisableNextButton(
      educations.length == 0 || parsedResume.educations.length > 0,
    );
  }, [educations, parsedResume]);

  const handleAddEducation = () => {
    setShowEducationModal(true);
    setModalEducation({ ...emptyEducation });
    setIsEducationModalEditing(false);
  };

  const handleEditEducation = (education: IEducation) => () => {
    setModalEducation({ ...education });
    setIsEducationModalEditing(true);
    setShowEducationModal(true);
  };

  return (
    <div className="h-full overflow-hidden flex flex-col">
      <div className="flex-1 flex flex-col overflow-hidden">
        <DeleteEducationModal
          open={showDeleteEducationModal}
          setOpen={setShowDeleteEducationModal}
          education={modalEducation}
        />
        <EducationModal
          open={showEducationModal}
          setOpen={setShowEducationModal}
          education={modalEducation}
          isEditing={isEducationModalEditing}
          onDelete={() => {
            setShowDeleteEducationModal(true);
            setShowEducationModal(false);
          }}
        />
        <div className="flex-none w-full flex justify-between pb-2">
          <div className="text-xl font-medium">Add Education Info</div>
          <div>
            <AddItemIcon onClick={() => handleAddEducation()} />
          </div>
        </div>

        {/* Educations */}
        {isEducationsDataLoading ? (
          <div className="mt-5 h-full flex items-center justify-center text-xl">
            <PropagateLoader size={15} color={COLORS.primary[500]} />
          </div>
        ) : (
          <>
            {educations.length > 0 || parsedResume.educations.length > 0 ? (
              <div className="flex-1 overflow-y-scroll pr-2">
                {educations.map((education: IEducation, index: number) => (
                  <EducationCard
                    education={education}
                    key={index}
                    onEdit={handleEditEducation(education)}
                  />
                ))}
                {parsedResume.educations.map((education, index: number) => {
                  const properlyFormattedEducation = {
                    ...education,
                    id: "",
                    startDate: parseParsedResumeDate(education.startDate),
                    endDate: parseParsedResumeDate(education.endDate),
                  };
                  return (
                    <EducationCard
                      education={properlyFormattedEducation}
                      key={index}
                      onEdit={() => {
                        handleEditEducation(properlyFormattedEducation)();
                        dispatch(
                          setParsedResume({
                            ...parsedResume,
                            educations: parsedResume.educations.filter(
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
              <div className="w-full flex-1 flex flex-col items-center justify-center">
                <div>
                  <Background className="w-full" />
                </div>
                <div className="font-light text-gray-600 text-lg tracking-wide text-center">
                  Please add up to 10 education information
                </div>
                <div>
                  <Button
                    className={`mt-3 font-semibold text-md py-3 px-14 ${"bg-primary-700 text-white hover:bg-primary-500"} w-full`}
                    onClick={() => handleAddEducation()}
                  >
                    <div className="flex gap-3 items-center justify-center">
                      <span>Add Education</span>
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
