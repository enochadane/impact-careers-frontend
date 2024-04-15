"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PulseLoader } from "react-spinners";

import Button from "@/components/common/Button";
import Modal, { ModalProps } from "@/components/common/Modal";
import {
  useAddExperienceMutation,
  useEditExperienceMutation,
} from "@/store/onboarding/work-history-api";
import IWorkExperience from "@/types/onboarding/work-history";
import { isMonthYearLessThanOrEqualTo } from "@/utils/date-utils";
import generateYearList from "@/utils/generate-year-list";

import { ChooseDate, ChooseOption, TextField } from "../modal-components";

const industryOptions = [
  "Software Engineering",
  "Graphic Design",
  "Translation and Localization",
  "Marketing and Advertising",
  "Healthcare and Medicine",
  "Education and Training",
  "Financial Services",
  "Hospitality and Tourism",
  "Real Estate and Property Management",
  "Automotive Industry",
  "Fashion and Apparel",
  "Entertainment and Media",
  "Information Technology (IT) Consulting",
  "Environmental Services",
  "Legal Services",
  "Manufacturing and Production",
  "Renewable Energy",
  "Food and Beverage",
  "Retail and E-commerce",
  "Agriculture and Farming",
];

interface ExperienceModalProps extends ModalProps {
  experience: IWorkExperience;
  isEditing: boolean;
  onDelete: () => void;
}

export default function ExperienceModal({
  open,
  setOpen,
  experience,
  isEditing,
  onDelete,
}: ExperienceModalProps) {
  const [currentExperience, setCurrentExperience] = useState(experience);

  const startDatePassingEndDate = () => {
    return (
      currentExperience.startDate.month.length > 0 &&
      currentExperience.startDate.year.length > 0 &&
      currentExperience.endDate.month.length > 0 &&
      currentExperience.endDate.year.length > 0 &&
      !isMonthYearLessThanOrEqualTo(
        currentExperience.startDate,
        currentExperience.endDate
      )
    );
  };

  const isExperienceCompleted = () => {
    return (
      currentExperience.jobTitle &&
      currentExperience.companyName &&
      currentExperience.industry &&
      currentExperience.employmentType &&
      currentExperience.locationType &&
      currentExperience.startDate.month &&
      currentExperience.startDate.year &&
      currentExperience.endDate.month &&
      currentExperience.endDate.year &&
      currentExperience.description &&
      !startDatePassingEndDate()
    );
  };

  const [
    addExperience,
    {
      data: addExperienceData,
      isSuccess: isAddExperienceSuccess,
      isError: isAddExperienceError,
      isLoading: isAddExperienceLoading,
    },
  ] = useAddExperienceMutation();

  const [
    editExperience,
    {
      isSuccess: isEditExperienceSuccess,
      isError: isEditExperienceError,
      isLoading: isEditExperienceLoading,
    },
  ] = useEditExperienceMutation();

  useEffect(() => {
    if (isAddExperienceSuccess) {
      toast.success("Added successfully!");
      setOpen(false);
    } else if (isAddExperienceError) {
      toast.error("Error adding work experience");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAddExperienceSuccess, isAddExperienceError]);

  useEffect(() => {
    if (isEditExperienceSuccess) {
      toast.success("Edited successfully!");
      setOpen(false);
    } else if (isEditExperienceError) {
      toast.error("Error editing work experience");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditExperienceSuccess, isEditExperienceError]);

  useEffect(() => {
    setCurrentExperience(experience);
  }, [experience]);

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="pt-2 overflow-hidden flex flex-col h-[550px] md:h-[630px] lg:h-[700px]">
        {/* Header */}
        <div className="flex-none px-8 py-4 font-medium text-2xl mb-4 border-b-[1px] border-gray-200 flex items-center">
          {isEditing ? "Edit" : "Add"} Experience
        </div>

        {/* Main Content */}
        <div className="flex-1 px-8 overflow-y-auto font-normal space-y-4">
          <TextField
            title="Job title"
            placeholder="Enter Job Title"
            inputValue={currentExperience.jobTitle}
            onChange={(newJobTitle) =>
              setCurrentExperience((prevState) => ({
                ...prevState,
                jobTitle: newJobTitle,
              }))
            }
          />

          <TextField
            title="Company name"
            placeholder="Enter company name"
            inputValue={currentExperience.companyName}
            onChange={(newCompanyName) =>
              setCurrentExperience((prevState) => ({
                ...prevState,
                companyName: newCompanyName,
              }))
            }
          />

          <ChooseOption
            title="Industry"
            options={industryOptions}
            selectedValue={currentExperience.industry}
            placeholder="Select Industry"
            onChoose={(newIndustry) =>
              setCurrentExperience((prevState) => ({
                ...prevState,
                industry: newIndustry,
              }))
            }
          />

          {/* Employment and location type */}
          <div className="flex flex-col md:flex-row justify-between gap-6 my-4">
            <ChooseOption
              title="Employment type"
              options={["Full-time", "Part-time"]}
              selectedValue={currentExperience.employmentType}
              placeholder="Select employment type"
              onChoose={(newEmploymentType) =>
                setCurrentExperience((prevState) => ({
                  ...prevState,
                  employmentType: newEmploymentType,
                }))
              }
            />
            <ChooseOption
              title="Location type"
              options={["On-site", "Remote", "Hybrid"]}
              selectedValue={currentExperience.locationType}
              placeholder="Select location type"
              onChoose={(newLocationType) =>
                setCurrentExperience((prevState) => ({
                  ...prevState,
                  locationType: newLocationType,
                }))
              }
            />
          </div>

          <div>
            <div className="flex flex-col md:flex-row justify-between gap-6 my-4">
              <ChooseDate
                title="Start date"
                date={currentExperience.startDate}
                onChange={(newStartDate) =>
                  setCurrentExperience((prevState) => ({
                    ...prevState,
                    startDate: newStartDate,
                  }))
                }
              />

              <ChooseDate
                title="End date"
                date={currentExperience.endDate}
                onChange={(newEndDate) =>
                  setCurrentExperience((prevState) => ({
                    ...prevState,
                    endDate: newEndDate,
                  }))
                }
                yearOptions={generateYearList(
                  parseInt(currentExperience.startDate.year),
                  2035
                )
                  .reverse()
                  .map((year) => year.toString())}
              />
            </div>

            {startDatePassingEndDate() && (
              <div className="text-red-500 text-sm italic">
                Start date must be before the End date
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div>Description</div>
            <div className="flex flex-col gap-1 w-full">
              <textarea
                rows={7}
                className="border-2 border-gray-200 outline-none p-3 rounded-md w-full"
                value={currentExperience.description}
                onChange={(event) =>
                  setCurrentExperience((prevState) => ({
                    ...prevState,
                    description: event.target.value,
                  }))
                }
                placeholder="Enter experience description"
              ></textarea>
              <div className="self-end text-gray-500">
                {currentExperience.description.length}/1000
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex-none flex justify-between items-center p-4">
          <div className="flex-1">
            {isEditing && (
              <Button
                className={`mt-3 ml-4 font-semibold text-md hidden md:block outline-none ${" text-primary-900 "}`}
                onClick={onDelete}
              >
                Delete Experience
              </Button>
            )}
          </div>

          <div className="flex-1 w-full  flex justify-between items-center gap-2 md:gap-6">
            <Button
              className="flex-1 mt-3 py-3 px-7 md:px-14 border-primary-700 text-primary-700 text-md font-semibold h-[50px]"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className={`flex-1 mt-3 font-semibold text-md py-3 px-7 md:px-14 text-nowrap h-[50px]
            ${
              isExperienceCompleted()
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            }
            `}
              disabled={!isExperienceCompleted()}
              onClick={(event) => {
                if (isEditing) {
                  editExperience(currentExperience);
                } else {
                  addExperience(currentExperience);
                }
              }}
            >
              {isAddExperienceLoading || isEditExperienceLoading ? (
                <PulseLoader color="white" size={13} />
              ) : (
                <>Save {isEditing && "Edits"}</>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
