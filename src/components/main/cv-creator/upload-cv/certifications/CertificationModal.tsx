"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import Modal, { ModalProps } from "@/components/common/Modal";
import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import monthsOfYear from "@/constants/months-of-year";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

import ICertification from "@/types/onboarding/certification";
import { stringToDate } from "@/utils/date-utils";
import generateYearList from "@/utils/generate-year-list";
import { useEditResumeMutation } from "@/store/main/cv-creator/cv-creator-api";
import { PulseLoader } from "react-spinners";
import { setCVDetail } from "@/store/main/cv-creator/cv-creator-slice";

interface CertiricationModalProps extends ModalProps {
  certification: any;
  isEditing: boolean;
  onDelete: () => void;
  editingIndex?: number;
}

export default function CertificationModal({
  open,
  setOpen,
  isEditing,
  editingIndex,
  certification,
}: CertiricationModalProps) {
  const dispatch = useAppDispatch();

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);
  const cvDetailId = useAppSelector((state) => state.cvCreator.cvDetailId);

  const [currentCertification, setCurrentCertification] =
    useState(certification);

  useEffect(() => {
    setCurrentCertification(certification);
  }, [certification]);

  const isCertificationCompleted = () => {
    return (
      currentCertification.title &&
      currentCertification.issuingOrganization &&
      currentCertification.issueDate &&
      currentCertification.expirationDate &&
      currentCertification.credentialId &&
      currentCertification.credentialUrl
    );
  };

  const [editResume, { isSuccess, isError, isLoading }] =
    useEditResumeMutation();

  // useEffect(() => {
  //   if (isSuccess) {
  //     toast.success("Added successfully!");
  //     setOpen(false);
  //   }
  //   if (isError) {
  //     toast.error("An error occured!");
  //   }
  // }, [isSuccess, isError]);

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="pt-2 overflow-hidden flex flex-col h-[550px] md:h-[630px] lg:h-[700px]">
        {/* Header */}
        <div className="px-8 py-4 font-medium text-2xl mb-4 border-b-[1px] border-gray-200 flex items-center">
          {isEditing ? "Edit" : "Add"} Certificate or Award
        </div>

        {/* Main Content */}
        <div className="px-8 max-h-[550px] overflow-y-auto font-normal">
          {/* Title */}
          <div className="my-4">
            <div className="mb-2">Title</div>
            <div>
              <Input
                placeholder="Enter certificate/award title"
                value={currentCertification.title}
                onChange={(event) =>
                  setCurrentCertification({
                    ...currentCertification,
                    title: event.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Issuing organization */}
          <div className="my-4">
            <div className="mb-2">Issuing organization</div>
            <div>
              <Input
                placeholder="Enter organization name"
                value={currentCertification.issuingOrganization}
                onChange={(event) =>
                  setCurrentCertification({
                    ...currentCertification,
                    issuingOrganization: event.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Issue and Expiration Date */}
          <div className="flex flex-col md:flex-row justify-between gap-6 my-4">
            <div className="flex-1">
              <div className="mb-2">Issue date</div>
              <div className="flex gap-2">
                <SearchWithDropdown
                  options={monthsOfYear}
                  selectedValue={
                    (currentCertification.issueDate as string).split(" ")[0] ||
                    ""
                  }
                  placeholder="Select month"
                  onChoose={(value) =>
                    setCurrentCertification({
                      ...currentCertification,
                      issueDate:
                        value +
                        " " +
                        ((currentCertification.issueDate as string).split(
                          " "
                        )[1] || ""),
                    })
                  }
                />
                <SearchWithDropdown
                  options={generateYearList(1995).map((year) =>
                    year.toString()
                  )}
                  selectedValue={
                    (currentCertification.issueDate as string).split(" ")[1] ||
                    ""
                  }
                  placeholder="Select year"
                  onChoose={(value) =>
                    setCurrentCertification({
                      ...currentCertification,
                      issueDate:
                        ((currentCertification.issueDate as string).split(
                          " "
                        )[0] || "") +
                        " " +
                        value,
                    })
                  }
                />
              </div>
            </div>
            <div className="flex-1">
              <div className="mb-2">Expiration date</div>
              <div className="flex gap-2">
                <SearchWithDropdown
                  options={monthsOfYear}
                  selectedValue={
                    (currentCertification.expirationDate as string).split(
                      " "
                    )[0] || ""
                  }
                  placeholder="Select month"
                  onChoose={(value) =>
                    setCurrentCertification({
                      ...currentCertification,
                      expirationDate:
                        value +
                        " " +
                        ((currentCertification.expirationDate as string).split(
                          " "
                        )[1] || ""),
                    })
                  }
                />
                <SearchWithDropdown
                  options={generateYearList(1995).map((year) =>
                    year.toString()
                  )}
                  selectedValue={
                    (currentCertification.expirationDate as string).split(
                      " "
                    )[1] || ""
                  }
                  placeholder="Select year"
                  onChoose={(value) =>
                    setCurrentCertification({
                      ...currentCertification,
                      expirationDate:
                        ((currentCertification.expirationDate as string).split(
                          " "
                        )[0] || "") +
                        " " +
                        value,
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* Credential ID */}
          <div className="my-4">
            <div className="mb-2">Credential ID</div>
            <div>
              <Input
                placeholder="Enter credential ID"
                value={currentCertification.credentialId}
                onChange={(event) =>
                  setCurrentCertification({
                    ...currentCertification,
                    credentialId: event.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Credential URL */}
          <div className="my-4">
            <div className="mb-2">Credential URL</div>
            <div>
              <Input
                placeholder="Enter credential URL"
                value={currentCertification.credentialUrl}
                onChange={(event) =>
                  setCurrentCertification({
                    ...currentCertification,
                    credentialUrl: event.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-between items-center p-4">
          <div className="flex-1">
            {isEditing && (
              <Button
                className={`mt-3 ml-4 font-semibold text-md hidden md:block outline-none ${" text-primary-900 "}`}
                onClick={() => {
                  //   dispatch(setShowDeleteCertificationModal(true));
                  //   dispatch(setShowCertificationModal(false));
                }}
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
                  dispatch(
                    setCVDetail({
                      ...cvDetail,
                      certifications: cvDetail.certifications.map(
                        (certification, index: number) =>
                          index == editingIndex
                            ? currentCertification
                            : certification
                      ),
                    })
                  );

                  editResume({
                    resumeId: cvDetailId,
                    body: {
                      ...cvDetail,
                      certifications: cvDetail.certifications.map(
                        (certification, index: number) =>
                          index == editingIndex
                            ? currentCertification
                            : certification
                      ),
                    },
                  });
                } else {
                  dispatch(
                    setCVDetail({
                      ...cvDetail,
                      certifications: [
                        ...cvDetail.certifications,
                        currentCertification,
                      ],
                    })
                  );

                  editResume({
                    resumeId: cvDetailId,
                    body: {
                      ...cvDetail,
                      certifications: [
                        ...cvDetail.certifications,
                        currentCertification,
                      ],
                    },
                  });
                }
                toast.success("Added successfully!");
                setOpen(false);
              }}
            >
              {isLoading ? (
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
