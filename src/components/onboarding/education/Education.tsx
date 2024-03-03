"use client";
import { useEffect, useState } from "react";

import Button from "@/components/common/Button";
import PropagateLoader from "@/components/common/PropagateLoader";
import AddItemIcon from "@/components/onboarding/AddItemIcon";
import Background from "@/components/onboarding/education/Background";
import EducationModal from "@/components/onboarding/education/EducationModal";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetAllEducationsQuery } from "@/store/onboarding/education/education-api";
import {
  setEditingEducationIndex,
  setEducations,
  setIsEducationModalEditing,
  setModalEducation,
  setShowDeleteEducationModal,
  setShowEducationModal,
} from "@/store/onboarding/education/education-slice";
import { stepBack, stepForward } from "@/store/onboarding/onboarding-slice";
import IEducation, {
  emptyEducation,
  IGetEducationsResponse,
} from "@/types/onboarding/education";
import { dateToMonthYearFormat } from "@/utils/date-utils";

import NavigationButtons from "../NavigationButtons";
import DeleteEducationModal from "./DeleteEducationModal";
import EducationCard from "./EducationCard";

export default function Education() {
  const dispatch = useAppDispatch();

  const educations = useAppSelector((state) => state.education.educations);
  const showEducationModal = useAppSelector(
    (state) => state.education.showEducationModal
  );
  const showDeleteModal = useAppSelector(
    (state) => state.education.showDeleteModal
  );

  const [disableNextButton, setDisableNextButton] = useState<boolean>(true);

  const {
    data: educationsData,
    isSuccess: isEducationsDataSuccess,
    isError: isEducationsDataError,
    isLoading: isEducationsDataLoading,
  } = useGetAllEducationsQuery({});

  useEffect(() => {
    if (isEducationsDataSuccess) {
      const educations = (
        educationsData as IGetEducationsResponse
      ).educations.map((education) => {
        return {
          id: education.id,
          school: education.school,
          degree: education.degree,
          fieldOfStudy: education.fieldOfStudy,
          description: education.description,
          startDate: dateToMonthYearFormat(education.startDate),
          endDate: dateToMonthYearFormat(education.endDate),
        };
      });
      dispatch(setEducations(educations));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [educationsData, isEducationsDataSuccess]);

  useEffect(() => {
    setDisableNextButton(educations.length == 0);
  }, [educations]);

  const handleAddEducation = () => {
    dispatch(setShowEducationModal(true));
    dispatch(setModalEducation({ ...emptyEducation }));
    dispatch(setIsEducationModalEditing(false));
  };

  const handleEditEducation = (education: IEducation, index: number) => () => {
    dispatch(setEditingEducationIndex(index));
    dispatch(setModalEducation({ ...education }));
    dispatch(setIsEducationModalEditing(true));
    dispatch(setShowEducationModal(true));
  };

  return (
    <div className="h-full overflow-hidden flex flex-col">
      <div className="flex-1 flex flex-col overflow-hidden">
        <DeleteEducationModal
          open={showDeleteModal}
          setOpen={(value: boolean) =>
            dispatch(setShowDeleteEducationModal(value))
          }
        />
        <EducationModal
          open={showEducationModal}
          setOpen={(value: boolean) => dispatch(setShowEducationModal(value))}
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
            <PropagateLoader size={15} />
          </div>
        ) : (
          <>
            {" "}
            {educations.length > 0 ? (
              <div className="flex-1 overflow-y-scroll pr-2">
                {educations.map((education: IEducation, index: number) => (
                  <EducationCard
                    education={education}
                    key={index}
                    onEdit={handleEditEducation(education, index)}
                  />
                ))}
              </div>
            ) : (
              <div className="w-full flex-1 flex flex-col items-center justify-center">
                <div>
                  <Background className="w-full" />
                </div>
                <div className="font-light text-gray-600 text-lg tracking-wide">
                  Please add up to 10 education information
                </div>
                <div>
                  <Button
                    className={`mt-3 font-semibold text-md py-3 px-14 ${"bg-primary-700 text-white hover:bg-primary-500"} w-full`}
                    onClick={() => handleAddEducation()}
                    // endIcon={
                    //   <svg
                    //     width="16"
                    //     height="16"
                    //     viewBox="0 0 24 24"
                    //     fill="none"
                    //     xmlns="http://www.w3.org/2000/svg"
                    //   >
                    //     <g clipPath="url(#clip0_6197_3085)">
                    //       <path
                    //         d="M23 11H13V1C13 0.734784 12.8946 0.48043 12.7071 0.292893C12.5196 0.105357 12.2652 0 12 0V0C11.7348 0 11.4804 0.105357 11.2929 0.292893C11.1054 0.48043 11 0.734784 11 1V11H1C0.734784 11 0.48043 11.1054 0.292893 11.2929C0.105357 11.4804 0 11.7348 0 12H0C0 12.2652 0.105357 12.5196 0.292893 12.7071C0.48043 12.8946 0.734784 13 1 13H11V23C11 23.2652 11.1054 23.5196 11.2929 23.7071C11.4804 23.8946 11.7348 24 12 24C12.2652 24 12.5196 23.8946 12.7071 23.7071C12.8946 23.5196 13 23.2652 13 23V13H23C23.2652 13 23.5196 12.8946 23.7071 12.7071C23.8946 12.5196 24 12.2652 24 12C24 11.7348 23.8946 11.4804 23.7071 11.2929C23.5196 11.1054 23.2652 11 23 11Z"
                    //         fill="white"
                    //       />
                    //     </g>
                    //     <defs>
                    //       <clipPath id="clip0_6197_3085">
                    //         <rect width="24" height="24" fill="white" />
                    //       </clipPath>
                    //     </defs>
                    //   </svg>
                    // }
                  >
                    Add Education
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
