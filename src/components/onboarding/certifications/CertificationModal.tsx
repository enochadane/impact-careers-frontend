"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Modal, { ModalProps } from "@/components/common/Modal";
import {
  useAddCertificationMutation,
  useEditCertificationMutation,
} from "@/store/onboarding/certifications-api";
import ICertification from "@/types/onboarding/certification";
import { isMonthYearLessThanOrEqualTo } from "@/utils/date-utils";
import generateYearList from "@/utils/generate-year-list";
import { isValidUrl } from "@/utils/url-validator";

import { ChooseDate, FooterButtons, TextField } from "../modal-components";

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
        currentCertification.expirationDate,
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
                  2035,
                )
                  .reverse()
                  .map((year) => year.toString())}
              />
            </div>
            {issueDatePassingExpirationDate() && (
              <div className="text-red-500 text-sm italic">
                Issue date must be before the Expiration date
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

        <FooterButtons
          isEditing={isEditing}
          onDelete={onDelete}
          onCancel={() => setOpen(false)}
          onSave={() => {
            if (isEditing) {
              editCertification(currentCertification);
            } else {
              addCertification(currentCertification);
            }
          }}
          deleteButtonText="Delete Certificate"
          formIsCompleted={isCertificationCompleted() as boolean}
          isLoading={isAddCertificationLoading || isEditCertificationLoading}
        />
      </div>
    </Modal>
  );
}
