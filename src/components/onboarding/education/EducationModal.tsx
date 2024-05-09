"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Modal, { ModalProps } from "@/components/common/Modal";
import {
  useAddEducationMutation,
  useEditEducationMutation,
} from "@/store/onboarding/education-api";
import IEducation from "@/types/onboarding/education";
import { isMonthYearLessThanOrEqualTo } from "@/utils/date-utils";
import generateYearList from "@/utils/generate-year-list";

import {
  ChooseDate,
  ChooseOption,
  Description,
  FooterButtons,
  TextField,
} from "../modal-components";

const universityOptions = [
  "Harvard University",
  "Stanford University",
  "Massachusetts Institute of Technology (MIT)",
  "University of Oxford",
  "University of Cambridge",
  "University of California, Berkeley",
  "ETH Zurich - Swiss Federal Institute of Technology",
  "University of Tokyo",
  "National University of Singapore (NUS)",
  "Peking University",
  "University of Melbourne",
  "University of Cape Town",
  "McGill University",
  "University of Toronto",
  "University of Sao Paulo",
  "University of Cape Town",
  "Tsinghua University",
  "University of British Columbia",
  "London School of Economics and Political Science (LSE)",
  "University of Sydney",
  "Other",
];

interface EducationModalProps extends ModalProps {
  education: IEducation;
  isEditing: boolean;
  onDelete: () => void;
}

export default function EducationModal({
  open,
  setOpen,
  education,
  isEditing,
  onDelete,
}: EducationModalProps) {
  const [currentEducation, setCurrentEducation] = useState(education);

  if (currentEducation.id?.length == 0) {
    // if education is from parsed resume
    isEditing = false;
  }

  const startDatePassingEndDate = () => {
    return (
      currentEducation.startDate.month.length > 0 &&
      currentEducation.startDate.year.length > 0 &&
      currentEducation.endDate.month.length > 0 &&
      currentEducation.endDate.year.length > 0 &&
      !isMonthYearLessThanOrEqualTo(
        currentEducation.startDate,
        currentEducation.endDate,
      )
    );
  };

  const isEducationCompleted = () => {
    return (
      currentEducation.school &&
      currentEducation.degree &&
      currentEducation.fieldOfStudy &&
      currentEducation.startDate.month &&
      currentEducation.startDate.year &&
      currentEducation.endDate.month &&
      currentEducation.endDate.year &&
      currentEducation.description &&
      !startDatePassingEndDate()
    );
  };

  const [
    addEducation,
    {
      isSuccess: isAddEducationSuccess,
      isError: isAddEducationError,
      isLoading: isAddEducationLoading,
    },
  ] = useAddEducationMutation();

  const [
    editEducation,
    {
      isSuccess: isEditEducationSuccess,
      isError: isEditEducationError,
      isLoading: isEditEducationLoading,
    },
  ] = useEditEducationMutation();

  useEffect(() => {
    if (isAddEducationSuccess) {
      toast.success("Added successfully!");
      setOpen(false);
    } else if (isAddEducationError) {
      toast.error("Error adding  Education");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAddEducationError, isAddEducationSuccess]);

  useEffect(() => {
    if (isEditEducationSuccess) {
      toast.success("Edited successfully!");
      setOpen(false);
    } else if (isEditEducationError) {
      toast.error("Error editing education");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditEducationSuccess, isEditEducationError]);

  useEffect(() => {
    setCurrentEducation(education);
  }, [education]);

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="py-2 overflow-hidden flex flex-col h-[550px] md:h-[630px] lg:h-[700px]">
        {/* Header */}
        <div className="flex-none px-8 py-4 font-medium text-2xl mb-4 border-b-[1px] border-gray-200 flex items-center">
          {isEditing ? "Edit" : "Add"} Education
        </div>

        {/* Main Content */}
        <div className="flex-1 px-8 overflow-y-auto font-normal space-y-4">
          <ChooseOption
            title="School"
            options={universityOptions.sort()}
            selectedValue={currentEducation.school}
            placeholder="Select school"
            onChoose={(newSchool) =>
              setCurrentEducation((prevState) => ({
                ...prevState,
                school: newSchool,
              }))
            }
          />

          <ChooseOption
            title="Degree"
            options={["Bachelors", "Masters", "PhD"]}
            selectedValue={currentEducation.degree}
            placeholder="Select degree"
            onChoose={(newDegree) =>
              setCurrentEducation((prevState) => ({
                ...prevState,
                degree: newDegree,
              }))
            }
          />

          <TextField
            title="Field of study"
            placeholder="Enter field of study"
            inputValue={currentEducation.fieldOfStudy}
            onChange={(newFieldOfStudy) =>
              setCurrentEducation((prevState) => ({
                ...prevState,
                fieldOfStudy: newFieldOfStudy,
              }))
            }
          />

          <div>
            <div className="flex flex-col md:flex-row justify-between gap-6 my-4">
              <ChooseDate
                title="Start date"
                date={currentEducation.startDate}
                onChange={(newStartDate) =>
                  setCurrentEducation((prevState) => ({
                    ...prevState,
                    startDate: newStartDate,
                  }))
                }
              />

              <ChooseDate
                title="End date (or expected)"
                date={currentEducation.endDate}
                onChange={(newEndDate) =>
                  setCurrentEducation((prevState) => ({
                    ...prevState,
                    endDate: newEndDate,
                  }))
                }
                yearOptions={generateYearList(
                  parseInt(currentEducation.startDate.year),
                  2035,
                )
                  .reverse()
                  .map((year) => year.toString())}
              />
            </div>
            {startDatePassingEndDate() && (
              <div className="text-red-500 text-sm italic">
                Start date must be before End date
              </div>
            )}
          </div>

          <Description
            title="Description"
            inputValue={currentEducation.description}
            onChange={(newDescription) =>
              setCurrentEducation((prevState) => ({
                ...prevState,
                description: newDescription,
              }))
            }
            placeholder="Enter education description"
          />
        </div>

        <FooterButtons
          isEditing={isEditing}
          onDelete={onDelete}
          onCancel={() => setOpen(false)}
          onSave={() => {
            if (isEditing) {
              editEducation(currentEducation);
            } else {
              addEducation(currentEducation);
            }
          }}
          deleteButtonText="Delete Education"
          formIsCompleted={isEducationCompleted() as boolean}
          isLoading={isAddEducationLoading || isEditEducationLoading}
        />
      </div>
    </Modal>
  );
}
