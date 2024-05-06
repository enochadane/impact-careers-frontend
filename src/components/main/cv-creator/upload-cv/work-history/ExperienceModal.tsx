'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { PulseLoader } from 'react-spinners';

import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Modal, { ModalProps } from '@/components/common/Modal';
import SearchWithDropdown from '@/components/common/SearchWithDropdown';
import monthsOfYear from '@/constants/months-of-year';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
// import {
//   usePostExperienceMutation,
//   useUpdateExperienceMutation,
// } from "@/store/onboarding/work-history/work-history-api";
// import {
//   addExperience,
//   editExperience,
//   setModalExperience,
//   setShowDeleteExperienceModal,
//   setShowExperienceModal,
// } from "@/store/main/cv-creator/work-history/work-history-slice";
import IWorkExperience from '@/types/onboarding/work-history';
import { stringToDate } from '@/utils/date-utils';
import generateYearList from '@/utils/generate-year-list';
import { useEditResumeMutation } from '@/store/main/cv-creator/cv-creator-api';
import { setCVDetail } from '@/store/main/cv-creator/cv-creator-slice';

const industryOptions = [
  'Software Engineering',
  'Graphic Design',
  'Translation and Localization',
  'Marketing and Advertising',
  'Healthcare and Medicine',
  'Education and Training',
  'Financial Services',
  'Hospitality and Tourism',
  'Real Estate and Property Management',
  'Automotive Industry',
  'Fashion and Apparel',
  'Entertainment and Media',
  'Information Technology (IT) Consulting',
  'Environmental Services',
  'Legal Services',
  'Manufacturing and Production',
  'Renewable Energy',
  'Food and Beverage',
  'Retail and E-commerce',
  'Agriculture and Farming',
  'Other',
];

type WH = {
  jobTitle: string;
  companyName: string;
  industry: string;
  employmentType: string;
  locationType: string;
  startDate: string;
  endDate: string;
  description: string;
};

interface ExperienceModalProps extends ModalProps {
  experience: any;
  isEditing: boolean;
  onDelete: () => void;
  editingIndex?: number;
}

export default function ExperienceModal({
  open,
  setOpen,
  experience,
  isEditing,
  onDelete,
  editingIndex = -1,
}: ExperienceModalProps) {
  const dispatch = useAppDispatch();

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);
  const cvDetailId = useAppSelector((state) => state.cvCreator.cvDetailId);

  const [currentExperience, setCurrentExperience] = useState(experience);
  const [other, setOther] = useState('');

  useEffect(() => {
    setCurrentExperience(experience);
  }, [experience]);

  const isExperienceCompleted = () => {
    if (currentExperience.industry === 'Other') {
      return (
        currentExperience.jobTitle &&
        currentExperience.companyName &&
        currentExperience.industry &&
        other &&
        currentExperience.employmentType &&
        currentExperience.locationType &&
        currentExperience.startDate &&
        currentExperience.endDate &&
        currentExperience.description
      );
    } else {
      return (
        currentExperience.jobTitle &&
        currentExperience.companyName &&
        currentExperience.industry &&
        currentExperience.employmentType &&
        currentExperience.locationType &&
        currentExperience.startDate &&
        currentExperience.endDate &&
        currentExperience.description
      );
    }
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
      <div className='pt-2 overflow-hidden flex flex-col h-[550px] md:h-[630px] lg:h-[700px]'>
        {/* Header */}
        <div className='flex-none px-8 py-4 font-medium text-2xl mb-4 border-b-[1px] border-gray-200 flex items-center'>
          {isEditing ? 'Edit' : 'Add'} Experience
        </div>

        {/* Main Content */}
        <div className='flex-1 px-8 overflow-y-auto font-normal'>
          {/* Job Title */}
          <div className='my-4'>
            <div className='mb-2'>Job title</div>
            <div>
              <Input
                placeholder='Enter Job Title'
                value={currentExperience.jobTitle}
                onChange={(event) =>
                  setCurrentExperience({
                    ...currentExperience,
                    jobTitle: event.target.value,
                  })
                }
                autoFocus={false}
              />
            </div>
          </div>

          {/* Company Name */}
          <div className='my-4'>
            <div className='mb-2'>Company name</div>
            <div>
              <Input
                placeholder='Enter company name'
                value={currentExperience.companyName}
                onChange={(event) =>
                  setCurrentExperience({
                    ...currentExperience,
                    companyName: event.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Industry */}
          <div className='my-4'>
            <div className='mb-2'>Industry</div>
            {isEditing &&
            !industryOptions.includes(currentExperience.industry) ? (
              <div>
                <SearchWithDropdown
                  options={['Other', ...industryOptions]}
                  selectedValue='Other'
                  placeholder='Select Industry'
                  onChoose={(value) => {
                    setCurrentExperience({
                      ...currentExperience,
                      industry: value === 'Other' ? '' : value,
                    });
                  }}
                />
                <div className='my-4'>
                  <div>
                    <Input
                      placeholder='Enter Industry'
                      value={currentExperience.industry}
                      onChange={(event) =>
                        setCurrentExperience({
                          ...currentExperience,
                          industry: event.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <SearchWithDropdown
                  options={industryOptions}
                  selectedValue={currentExperience.industry}
                  placeholder='Select Industry'
                  onChoose={(value) =>
                    setCurrentExperience({
                      ...currentExperience,
                      industry: value,
                    })
                  }
                />
              </div>
            )}
          </div>
          {currentExperience.industry === 'Other' && (
            <div className='my-4'>
              <div>
                <Input
                  placeholder='Enter Industry'
                  value={other}
                  onChange={(event) => setOther(event.target.value)}
                />
              </div>
            </div>
          )}
          {/* Employment and location type */}
          <div className='flex flex-col md:flex-row justify-between gap-6 my-4'>
            <div className='flex-1'>
              <div className='mb-2'>Employment type</div>
              <div>
                <SearchWithDropdown
                  options={['Full-time', 'Part-time']}
                  selectedValue={currentExperience.employmentType}
                  placeholder='Select employment type'
                  onChoose={(value) =>
                    setCurrentExperience({
                      ...currentExperience,
                      employmentType: value,
                    })
                  }
                />
              </div>
            </div>
            <div className='flex-1'>
              <div className='mb-2'>Location type</div>
              <div>
                <SearchWithDropdown
                  options={['On-site', 'Remote', 'Hybrid']}
                  selectedValue={currentExperience.locationType}
                  placeholder='Select location type'
                  onChoose={(value) =>
                    setCurrentExperience({
                      ...currentExperience,
                      locationType: value,
                    })
                  }
                />
              </div>
            </div>
          </div>

          {/* Start and End Date */}
          <div className='flex flex-col md:flex-row justify-between gap-6 my-4'>
            <div className='flex-1'>
              <div className='mb-2'>Start date</div>
              <div className='flex gap-2'>
                <SearchWithDropdown
                  options={monthsOfYear}
                  selectedValue={
                    (currentExperience.startDate as string).split(' ')[0] || ''
                  }
                  placeholder='Select month'
                  onChoose={(value) =>
                    setCurrentExperience({
                      ...currentExperience,
                      startDate:
                        value +
                        ' ' +
                        ((currentExperience.startDate as string).split(
                          ' '
                        )[1] || ''),
                    })
                  }
                />
                <SearchWithDropdown
                  options={generateYearList(1995).map((year) =>
                    year.toString()
                  )}
                  selectedValue={
                    (currentExperience.startDate as string).split(' ')[1] || ''
                  }
                  placeholder='Select year'
                  onChoose={(value) =>
                    setCurrentExperience({
                      ...currentExperience,
                      startDate:
                        ((currentExperience.startDate as string).split(
                          ' '
                        )[0] || '') +
                        ' ' +
                        value,
                    })
                  }
                />
              </div>
            </div>
            <div className='flex-1'>
              <div className='mb-2'>End date</div>
              <div className='flex gap-2'>
                <SearchWithDropdown
                  options={monthsOfYear}
                  selectedValue={
                    (currentExperience.endDate as string).split(' ')[0] || ''
                  }
                  placeholder='Select month'
                  onChoose={(value) =>
                    setCurrentExperience({
                      ...currentExperience,
                      endDate:
                        value +
                        ' ' +
                        ((currentExperience.endDate as string).split(' ')[1] ||
                          ''),
                    })
                  }
                />
                <SearchWithDropdown
                  options={generateYearList(1995).map((year) =>
                    year.toString()
                  )}
                  selectedValue={
                    (currentExperience.endDate as string).split(' ')[1] || ''
                  }
                  placeholder='Select year'
                  onChoose={(value) =>
                    setCurrentExperience({
                      ...currentExperience,
                      endDate:
                        ((currentExperience.endDate as string).split(' ')[0] ||
                          '') +
                        ' ' +
                        value,
                    })
                  }
                />
              </div>
            </div>
          </div>

          <div className=''>
            <div className='my-4'>Description</div>
            <div className='flex flex-col gap-1 w-full'>
              <textarea
                rows={7}
                className='border-2 border-gray-200 outline-none p-3 rounded-md w-full'
                value={currentExperience.description}
                onChange={(event) =>
                  setCurrentExperience({
                    ...currentExperience,
                    description: event.target.value,
                  })
                }
                placeholder='Enter experience description'
              ></textarea>
              <div className='self-end text-gray-500'>
                {currentExperience.description.length}/1000
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className='flex-none flex justify-between items-center p-4'>
          <div className='flex-1'>
            {isEditing && (
              <Button
                className={`mt-3 ml-4 font-semibold text-md hidden md:block outline-none ${' text-primary-900 '}`}
                onClick={() => {
                  onDelete();
                  //   dispatch(setShowDeleteExperienceModal(true));
                  //   dispatch(setShowExperienceModal(false));
                }}
              >
                Delete Experience
              </Button>
            )}
          </div>

          <div className='flex-1 w-full  flex justify-between items-center gap-2 md:gap-6'>
            <Button
              className='flex-1 mt-3 py-3 px-7 md:px-14 border-primary-700 text-primary-700 text-md font-semibold h-[50px]'
              onClick={() => {
                setOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button
              className={`flex-1 mt-3 font-semibold text-md py-3 px-7 md:px-14 text-nowrap h-[50px]
            ${
              isExperienceCompleted()
                ? 'bg-primary-700 text-white hover:bg-primary-500'
                : 'bg-gray-100 text-gray-400 outline-none cursor-auto'
            }
            `}
              disabled={!isExperienceCompleted()}
              onClick={(event) => {
                const updatedExperience = {
                  ...currentExperience,
                  // Update industry to otherIndustry if industry is 'Other'
                  industry:
                    currentExperience.industry === 'Other'
                      ? other
                      : currentExperience.industry,
                };
                if (isEditing) {
                  dispatch(
                    setCVDetail({
                      ...cvDetail,
                      workHistories: cvDetail.workHistories.map(
                        (workHistory: WH, index: number) =>
                          index == editingIndex
                            ? (updatedExperience as WH)
                            : workHistory
                      ) as WH[],
                    })
                  );

                  editResume({
                    resumeId: cvDetailId,
                    body: {
                      ...cvDetail,
                      workHistories: cvDetail.workHistories.map(
                        (workHistory: WH, index: number) =>
                          index == editingIndex
                            ? (updatedExperience as WH)
                            : workHistory
                      ) as WH[],
                    },
                  });
                } else {
                  dispatch(
                    setCVDetail({
                      ...cvDetail,
                      workHistories: [
                        ...cvDetail.workHistories,
                        updatedExperience,
                      ],
                    })
                  );

                  editResume({
                    resumeId: cvDetailId,
                    body: {
                      ...cvDetail,
                      workHistories: [
                        ...cvDetail.workHistories,
                        updatedExperience,
                      ],
                    },
                  });
                }
                toast.success('Added successfully!');
                setOpen(false);
              }}
            >
              {isLoading ? (
                <PulseLoader color='white' size={13} />
              ) : (
                <>Save {isEditing && 'Edits'}</>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
