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
  addEducation,
  editEducation,
  setModalEducation,
  setShowDeleteEducationModal,
  setShowEducationModal,
} from "@/store/onboarding/onboarding-slice";

export default function EducationModal({ open, setOpen }: ModalProps) {
  const dispatch = useAppDispatch();

  const currentEducation = useAppSelector(
    (state) => state.onboarding.education.modalEducation
  );
  const isEditing = useAppSelector(
    (state) => state.onboarding.education.isModalEditing
  );

  const isEducationCompleted = () => {
    return (
      currentEducation.school &&
      currentEducation.degree &&
      currentEducation.fieldOfStudy &&
      currentEducation.startDate.month &&
      currentEducation.startDate.year &&
      currentEducation.endDate.month &&
      currentEducation.endDate.year &&
      currentEducation.grade &&
      currentEducation.description
    );
  };

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="pt-2">
        {/* Header */}
        <div className="px-8 py-4 font-medium text-2xl mb-4 border-b-[1px] border-gray-200 flex items-center">
          {isEditing ? "Edit" : "Add"} Education
        </div>

        {/* Main Content */}
        <div className="px-8 max-h-[550px] overflow-y-auto font-normal">
          {/* School */}
          <div className="my-4">
            <div className="mb-2">School</div>
            <div>
              <SearchWithDropdown
                options={[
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
                  // Add more as needed
                ].sort()}
                selectedValue={currentEducation.school}
                placeholder="Select school"
                onChoose={(value) =>
                  dispatch(
                    setModalEducation({
                      ...currentEducation,
                      school: value,
                    })
                  )
                }
              />
            </div>
          </div>

          {/* Degree */}
          <div className="my-4">
            <div className="mb-2">Degree</div>
            <div>
              <SearchWithDropdown
                options={["Bachelors", "Masters", "PhD"]}
                selectedValue={currentEducation.degree}
                placeholder="Select degree"
                onChoose={(value) =>
                  dispatch(
                    setModalEducation({
                      ...currentEducation,
                      degree: value,
                    })
                  )
                }
              />
            </div>
          </div>

          {/* Field of Study */}
          <div className="my-4">
            <div className="mb-2">Field of study</div>
            <div>
              <Input
                placeholder="Enter field of study"
                value={currentEducation.fieldOfStudy}
                onChange={(event) =>
                  dispatch(
                    setModalEducation({
                      ...currentEducation,
                      fieldOfStudy: event.target.value,
                    })
                  )
                }
              />
            </div>
          </div>

          {/* Start and End Date */}
          <div className="flex justify-between gap-6 my-4">
            <div className="flex-1">
              <div className="mb-2">Start date</div>
              <div className="flex gap-2">
                <SearchWithDropdown
                  options={monthsOfYear}
                  selectedValue={currentEducation.startDate.month}
                  placeholder="Select month"
                  onChoose={(value) =>
                    dispatch(
                      setModalEducation({
                        ...currentEducation,
                        startDate: {
                          ...currentEducation.startDate,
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
                  selectedValue={currentEducation.startDate.year}
                  placeholder="Select year"
                  onChoose={(value) =>
                    dispatch(
                      setModalEducation({
                        ...currentEducation,
                        startDate: {
                          ...currentEducation.startDate,
                          year: value,
                        },
                      })
                    )
                  }
                />
              </div>
            </div>
            <div className="flex-1">
              <div className="mb-2">End date (or expected)</div>
              <div className="flex gap-2">
                <SearchWithDropdown
                  options={monthsOfYear}
                  selectedValue={currentEducation.endDate.month}
                  placeholder="Select month"
                  onChoose={(value) =>
                    dispatch(
                      setModalEducation({
                        ...currentEducation,
                        endDate: {
                          ...currentEducation.endDate,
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
                  selectedValue={currentEducation.endDate.year}
                  placeholder="Select year"
                  onChoose={(value) =>
                    dispatch(
                      setModalEducation({
                        ...currentEducation,
                        endDate: {
                          ...currentEducation.endDate,
                          year: value,
                        },
                      })
                    )
                  }
                />
              </div>
            </div>
          </div>

          {/* Grade */}
          <div className="my-4">
            <div className="mb-2">Grade</div>
            <div>
              <Input
                placeholder="Enter grade amount"
                value={currentEducation.grade}
                type="number"
                onChange={(event) =>
                  dispatch(
                    setModalEducation({
                      ...currentEducation,
                      grade: event.target.value,
                    })
                  )
                }
              />
            </div>
          </div>

          <div className="">
            <div className="my-4">Description</div>
            <div className="flex flex-col gap-1 w-full">
              <textarea
                rows={7}
                className="border-2 border-gray-200 outline-none p-3 rounded-md w-full"
                value={currentEducation.description}
                onChange={(event) =>
                  dispatch(
                    setModalEducation({
                      ...currentEducation,
                      description: event.target.value,
                    })
                  )
                }
                placeholder="Enter education description"
              ></textarea>
              <div className="self-end text-gray-500">
                {currentEducation.description.length}/1000
              </div>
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
                  dispatch(setShowDeleteEducationModal(true));
                  dispatch(setShowEducationModal(false));
                }}
              >
                Delete Education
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
              isEducationCompleted()
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            }
            `}
              disabled={!isEducationCompleted()}
              onClick={(event) => {
                if (isEditing) {
                  dispatch(editEducation());
                  toast.success("Edits saved successfully");
                  dispatch(setShowEducationModal(false));
                } else {
                  dispatch(addEducation());
                  toast.success("Saved successfully");
                  dispatch(setShowEducationModal(false));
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
