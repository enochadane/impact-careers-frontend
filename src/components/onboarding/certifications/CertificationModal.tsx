"use client";

import toast from "react-hot-toast";

import Modal, { ModalProps } from "@/components/common/Modal";
import Button from "@/components/common/Button";
import Input from "@/components/common/Input";
import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import monthsOfYear from "@/constants/months-of-year";
import generateYearList from "@/utils/generate-year-list";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addCertification,
  editCertification,
  setModalCertification,
  setShowDeleteCertificationModal,
  setShowCertificationModal,
} from "@/store/onboarding/onboarding-slice";

export default function CertificationModal({ open, setOpen }: ModalProps) {
  const dispatch = useAppDispatch();

  const currentCertification = useAppSelector(
    (state) => state.onboarding.certification.modalCertification
  );
  const isEditing = useAppSelector(
    (state) => state.onboarding.certification.isModalEditing
  );

  const isCertificationCompleted = () => {
    return (
      currentCertification.title &&
      currentCertification.issuingOrganization &&
      currentCertification.issueDate.month &&
      currentCertification.issueDate.year &&
      currentCertification.expirationDate.month &&
      currentCertification.expirationDate.year &&
      currentCertification.credentialId &&
      currentCertification.credentialUrl
    );
  };

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="pt-2">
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
                  dispatch(
                    setModalCertification({
                      ...currentCertification,
                      title: event.target.value,
                    })
                  )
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
                  dispatch(
                    setModalCertification({
                      ...currentCertification,
                      issuingOrganization: event.target.value,
                    })
                  )
                }
              />
            </div>
          </div>

          {/* Issue and Expiration Date */}
          <div className="flex justify-between gap-6 my-4">
            <div className="flex-1">
              <div className="mb-2">Issue date</div>
              <div className="flex gap-2">
                <SearchWithDropdown
                  options={monthsOfYear}
                  selectedValue={currentCertification.issueDate.month}
                  placeholder="Select month"
                  onChoose={(value) =>
                    dispatch(
                      setModalCertification({
                        ...currentCertification,
                        issueDate: {
                          ...currentCertification.issueDate,
                          month: value,
                        },
                      })
                    )
                  }
                />
                <SearchWithDropdown
                  options={generateYearList(1995).map((year) =>
                    year.toString()
                  )}
                  selectedValue={currentCertification.issueDate.year}
                  placeholder="Select year"
                  onChoose={(value) =>
                    dispatch(
                      setModalCertification({
                        ...currentCertification,
                        issueDate: {
                          ...currentCertification.issueDate,
                          year: value,
                        },
                      })
                    )
                  }
                />
              </div>
            </div>
            <div className="flex-1">
              <div className="mb-2">Expiration date</div>
              <div className="flex gap-2">
                <SearchWithDropdown
                  options={monthsOfYear}
                  selectedValue={currentCertification.expirationDate.month}
                  placeholder="Select month"
                  onChoose={(value) =>
                    dispatch(
                      setModalCertification({
                        ...currentCertification,
                        expirationDate: {
                          ...currentCertification.expirationDate,
                          month: value,
                        },
                      })
                    )
                  }
                />
                <SearchWithDropdown
                  options={generateYearList(1995).map((year) =>
                    year.toString()
                  )}
                  selectedValue={currentCertification.expirationDate.year}
                  placeholder="Select year"
                  onChoose={(value) =>
                    dispatch(
                      setModalCertification({
                        ...currentCertification,
                        expirationDate: {
                          ...currentCertification.expirationDate,
                          year: value,
                        },
                      })
                    )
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
                  dispatch(
                    setModalCertification({
                      ...currentCertification,
                      credentialId: event.target.value,
                    })
                  )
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
                  dispatch(
                    setModalCertification({
                      ...currentCertification,
                      credentialUrl: event.target.value,
                    })
                  )
                }
              />
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-between items-center p-4">
          <div>
            {isEditing && (
              <Button
                className={`mt-3 ml-4 font-semibold text-md  outline-none ${" text-primary-900 "}`}
                onClick={() => {
                  dispatch(setShowDeleteCertificationModal(true));
                  dispatch(setShowCertificationModal(false));
                }}
              >
                Delete Certificate
              </Button>
            )}
          </div>

          <div className="flex justify-between gap-6 min-w-max">
            <Button
              className="mt-3 py-3 px-14 border-primary-700 text-primary-700 text-md font-semibold"
              onClick={() => {
                setOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button
              className={`mt-3 w-full font-semibold text-md py-3 px-14
            ${
              isCertificationCompleted()
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            }
            `}
              disabled={!isCertificationCompleted()}
              onClick={(event) => {
                if (isEditing) {
                  dispatch(editCertification());
                  toast.success("Edits saved successfully");
                  dispatch(setShowCertificationModal(false));
                } else {
                  dispatch(addCertification());
                  toast.success("Saved successfully");
                  dispatch(setShowCertificationModal(false));
                }
              }}
            >
              Save {isEditing && "Edits"}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
