"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PulseLoader } from "react-spinners";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Modal, { ModalProps } from "@/components/common/Modal";
import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import monthsOfYear from "@/constants/months-of-year";
import {
  useAddCertificationMutation,
  useEditCertificationMutation,
} from "@/store/onboarding/certifications/certifications-api";
import { IMonthYear } from "@/types/onboarding";
import ICertification from "@/types/onboarding/certification";
import { isMonthYearLessThanOrEqualTo } from "@/utils/date-utils";
import generateYearList from "@/utils/generate-year-list";
import { isValidUrl } from "@/utils/url-validator";

interface ICertificationModalProps extends ModalProps {
  certification: ICertification;
  isEditing: boolean;
  onDelete: () => void;
}

export default function CertificationModal({
  open,
  setOpen,
  certification,
  isEditing,
  onDelete,
}: ICertificationModalProps) {
  const [currentCertification, setCurrentCertification] =
    useState(certification);

  const issueDatePassingExpirationDate = () => {
    return (
      currentCertification.issueDate.month.length > 0 &&
      currentCertification.issueDate.year.length > 0 &&
      currentCertification.expirationDate.month.length > 0 &&
      currentCertification.expirationDate.year.length > 0 &&
      !isMonthYearLessThanOrEqualTo(
        currentCertification.issueDate,
        currentCertification.expirationDate
      )
    );
  };

  const isCertificationCompleted = () => {
    return (
      currentCertification.title &&
      currentCertification.issuingOrganization &&
      currentCertification.issueDate.month &&
      currentCertification.issueDate.year &&
      currentCertification.expirationDate.month &&
      currentCertification.expirationDate.year &&
      currentCertification.credentialId &&
      currentCertification.credentialUrl &&
      isValidUrl(currentCertification.credentialUrl) &&
      !issueDatePassingExpirationDate()
    );
  };

  const [
    addCertification,
    {
      data: addCertificationData,
      isSuccess: isAddCertificationSuccess,
      isError: isAddCertificationError,
      isLoading: isAddCertificationLoading,
    },
  ] = useAddCertificationMutation();

  const [
    editCertification,
    {
      isSuccess: isEditCertificationSuccess,
      isError: isEditCertificationError,
      isLoading: isEditCertificationLoading,
    },
  ] = useEditCertificationMutation();

  useEffect(() => {
    if (isAddCertificationSuccess && addCertificationData) {
      toast.success("Added successfully!");
      setOpen(false);
    } else if (isAddCertificationError) {
      toast.error("Error adding certification");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isAddCertificationSuccess,
    isAddCertificationLoading,
    addCertificationData,
  ]);

  useEffect(() => {
    if (isEditCertificationSuccess) {
      toast.success("Edited successfully!");
      setOpen(false);
    } else if (isEditCertificationError) {
      toast.error("Error editing certification");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditCertificationSuccess, isEditCertificationError]);

  useEffect(() => {
    setCurrentCertification(certification);
  }, [certification]);

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="py-2 overflow-hidden flex flex-col h-[550px] md:h-[630px] lg:h-[680px]">
        <div className="px-8 py-4 font-medium text-2xl mb-4 border-b-[1px] border-gray-200 flex items-center">
          {isEditing ? "Edit" : "Add"} Certificate or Award
        </div>

        <div className="px-8 max-h-[550px] overflow-y-auto font-normal space-y-4">
          <TextField
            title="Title"
            placeholder="Enter certificate/award title"
            inputValue={currentCertification.title}
            onChange={(newTitle) =>
              setCurrentCertification((prevState) => ({
                ...prevState,
                title: newTitle,
              }))
            }
          />

          <TextField
            title="Issuing organization"
            placeholder="Enter organization name"
            inputValue={currentCertification.issuingOrganization}
            onChange={(newIssuingOrganization) =>
              setCurrentCertification((prevState) => ({
                ...prevState,
                issuingOrganization: newIssuingOrganization,
              }))
            }
          />

          <div className="space-y-1">
            <div className="flex flex-col md:flex-row justify-between gap-6">
              <ChooseDate
                title={"Issue date"}
                date={currentCertification.issueDate}
                onChange={(newIssueDate) =>
                  setCurrentCertification((prevState) => ({
                    ...prevState,
                    issueDate: newIssueDate,
                  }))
                }
              />
              <ChooseDate
                title={"Expiration date"}
                date={currentCertification.expirationDate}
                onChange={(newExpirationDate) =>
                  setCurrentCertification((prevState) => ({
                    ...prevState,
                    expirationDate: newExpirationDate,
                  }))
                }
                yearOptions={generateYearList(
                  parseInt(currentCertification.issueDate.year),
                  2035
                )
                  .reverse()
                  .map((year) => year.toString())}
              />
            </div>
            {issueDatePassingExpirationDate() && (
              <div className="text-red-500 text-sm italic">
                Issue date must be before the Expiration Date
              </div>
            )}
          </div>

          <TextField
            title="Credential ID"
            placeholder="Enter credential ID"
            inputValue={currentCertification.credentialId}
            onChange={(newCredentialId) =>
              setCurrentCertification((prevState) => ({
                ...prevState,
                credentialId: newCredentialId,
              }))
            }
          />

          <div className="space-y-1">
            <TextField
              title="Credential URL"
              placeholder="Enter credential URL"
              inputValue={currentCertification.credentialUrl}
              onChange={(newCredentialUrl) =>
                setCurrentCertification((prevState) => ({
                  ...prevState,
                  credentialUrl: newCredentialUrl,
                }))
              }
            />
            {currentCertification.credentialUrl.length > 0 &&
              !isValidUrl(currentCertification.credentialUrl) && (
                <div className="text-red-500 text-sm italic">
                  Invalid url format
                </div>
              )}
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-between items-center p-4">
          <div className="flex-1">
            {isEditing && (
              <Button
                className={`mt-3 ml-4 font-semibold text-md hidden md:block outline-none ${" text-primary-900 "}`}
                onClick={onDelete}
              >
                Delete Certificate
              </Button>
            )}
          </div>

          <div className="flex-1 w-full  flex justify-between items-center gap-2 md:gap-6">
            <Button
              className="flex-1 mt-3 py-3 px-7 md:px-14 border-primary-700 text-primary-700 text-md font-semibold h-[50px]"
              onClick={() => {
                setOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button
              className={`flex-1 mt-3 font-semibold text-md py-3 px-7 md:px-14 text-nowrap h-[50px]
            ${
              isCertificationCompleted()
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            }
            `}
              disabled={!isCertificationCompleted()}
              onClick={(event) => {
                if (isEditing) {
                  editCertification(currentCertification);
                } else {
                  addCertification(currentCertification);
                }
              }}
            >
              {isAddCertificationLoading || isEditCertificationLoading ? (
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

function ChooseDate({
  title,
  date,
  onChange,
  monthOptions = monthsOfYear,
  yearOptions = generateYearList(1995).map((year) => year.toString()),
}: {
  title: string;
  date: IMonthYear;
  onChange: (newDate: IMonthYear) => void;
  monthOptions?: string[];
  yearOptions?: string[];
}) {
  return (
    <div className="flex-1">
      <div className="mb-2">{title}</div>
      <div className="flex gap-2">
        <SearchWithDropdown
          options={monthOptions}
          selectedValue={date.month}
          placeholder="Select month"
          onChoose={(month) => onChange({ ...date, month })}
        />
        <SearchWithDropdown
          options={yearOptions}
          selectedValue={date.year}
          placeholder="Select year"
          onChoose={(year) => onChange({ ...date, year })}
        />
      </div>
    </div>
  );
}

function TextField({
  title,
  placeholder,
  inputValue,
  onChange,
}: {
  title: string;
  placeholder: string;
  inputValue: string;
  onChange: (newText: string) => void;
}) {
  return (
    <div className="space-y-2">
      <div>{title}</div>
      <div>
        <Input
          placeholder={placeholder}
          value={inputValue}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
}
