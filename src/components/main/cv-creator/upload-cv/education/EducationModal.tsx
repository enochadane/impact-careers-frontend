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
import { setCVDetail } from '@/store/main/cv-creator/cv-creator-slice';
import IEducation from '@/types/onboarding/education';
import { stringToDate } from '@/utils/date-utils';
import generateYearList from '@/utils/generate-year-list';
import { useEditResumeMutation } from '@/store/main/cv-creator/cv-creator-api';

const universityOptions = [
  'Harvard University',
  'Stanford University',
  'Massachusetts Institute of Technology (MIT)',
  'University of Oxford',
  'University of Cambridge',
  'University of California, Berkeley',
  'ETH Zurich - Swiss Federal Institute of Technology',
  'University of Tokyo',
  'National University of Singapore (NUS)',
  'Peking University',
  'University of Melbourne',
  'University of Cape Town',
  'McGill University',
  'University of Toronto',
  'University of Sao Paulo',
  'University of Cape Town',
  'Tsinghua University',
  'University of British Columbia',
  'London School of Economics and Political Science (LSE)',
  'University of Sydney',
  'Other',
];

interface EducationModalProps extends ModalProps {
  education: any;
  isEditing: boolean;
  onDelete: () => void;
  editingIndex: number;
}

export default function EducationModal({
  open,
  setOpen,
  education,
  isEditing,
  editingIndex,
}: EducationModalProps) {
  const dispatch = useAppDispatch();

  const [currentEducation, setCurrentEducation] = useState(education);

  useEffect(() => {
    setCurrentEducation(education);
  }, [education]);

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);
  const cvDetailId = useAppSelector((state) => state.cvCreator.cvDetailId);
  const [other, setOther] = useState('');
  const isEducationCompleted = () => {
    if (currentEducation.school === 'Other') {
      return (
        currentEducation.school &&
        other &&
        currentEducation.degree &&
        currentEducation.fieldOfStudy &&
        currentEducation.startDate &&
        currentEducation.startDate &&
        currentEducation.endDate &&
        currentEducation.endDate &&
        currentEducation.description
      );
    } else {
      return (
        currentEducation.school &&
        currentEducation.degree &&
        currentEducation.fieldOfStudy &&
        currentEducation.startDate &&
        currentEducation.startDate &&
        currentEducation.endDate &&
        currentEducation.endDate &&
        currentEducation.description
      );
    }
  };
  const [editResume, { isSuccess, isError, isLoading }] =
    useEditResumeMutation();

  // useEffect(() => {
  //   if (isSuccess) {
  //     toast.success("Successful!");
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
          {isEditing ? 'Edit' : 'Add'} Education
        </div>

        {/* Main Content */}
        <div className='flex-1 px-8 overflow-y-auto font-normal'>
          {/* Field of Study */}
          <div className='my-4'>
            <div className='mb-2'>Field of study</div>
            <div>
              <Input
                placeholder='Enter field of study'
                value={currentEducation.fieldOfStudy}
                onChange={(event) =>
                  setCurrentEducation({
                    ...currentEducation,
                    fieldOfStudy: event.target.value,
                  })
                }
              />
            </div>
          </div>
          {/* School */}
          <div className='my-4'>
            <div className='mb-2'>School</div>
            {isEditing &&
            !universityOptions.includes(currentEducation.school) ? (
              <div>
                <SearchWithDropdown
                  options={['Other', ...universityOptions]}
                  selectedValue='Other'
                  placeholder='Select School'
                  onChoose={(value) => {
                    setCurrentEducation({
                      ...currentEducation,
                      school: value === 'Other' ? '' : value,
                    });
                  }}
                />
                <div className='my-4'>
                  <div>
                    <Input
                      placeholder='Enter School'
                      value={currentEducation.school}
                      onChange={(event) =>
                        setCurrentEducation({
                          ...currentEducation,
                          school: event.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <SearchWithDropdown
                  options={universityOptions.sort()}
                  selectedValue={currentEducation.school}
                  placeholder='Select School'
                  onChoose={(value) =>
                    setCurrentEducation({
                      ...currentEducation,
                      school: value,
                    })
                  }
                />
              </div>
            )}
          </div>
          {currentEducation.school === 'Other' && (
            <div className='my-4'>
              <div>
                <Input
                  placeholder='Enter School'
                  value={other}
                  onChange={(event) => setOther(event.target.value)}
                />
              </div>
            </div>
          )}
          {/* Degree */}
          <div className='my-4'>
            <div className='mb-2'>Degree</div>
            <div>
              <SearchWithDropdown
                options={['Bachelors', 'Masters', 'PhD']}
                selectedValue={currentEducation.degree || ''}
                placeholder='Select degree'
                onChoose={(value) =>
                  setCurrentEducation({
                    ...currentEducation,
                    degree: value,
                  })
                }
              />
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
                    (currentEducation.startDate as string).split(' ')[0] || ''
                  }
                  placeholder='Select month'
                  onChoose={(value) =>
                    setCurrentEducation({
                      ...currentEducation,
                      startDate:
                        value +
                        ' ' +
                        ((currentEducation.startDate as string).split(' ')[1] ||
                          ''),
                    })
                  }
                />
                <SearchWithDropdown
                  options={generateYearList(1995).map((year) =>
                    year.toString()
                  )}
                  selectedValue={
                    (currentEducation.startDate as string).split(' ')[1] || ''
                  }
                  placeholder='Select year'
                  onChoose={(value) =>
                    setCurrentEducation({
                      ...currentEducation,
                      startDate:
                        ((currentEducation.startDate as string).split(' ')[0] ||
                          '') +
                        ' ' +
                        value,
                    })
                  }
                />
              </div>
            </div>
            <div className='flex-1'>
              <div className='mb-2'>End date (or expected)</div>
              <div className='flex gap-2'>
                <SearchWithDropdown
                  options={monthsOfYear}
                  selectedValue={
                    (currentEducation.endDate as string).split(' ')[0] || ''
                  }
                  placeholder='Select month'
                  onChoose={(value) =>
                    setCurrentEducation({
                      ...currentEducation,
                      endDate:
                        value +
                        ' ' +
                        ((currentEducation.endDate as string).split(' ')[1] ||
                          ''),
                    })
                  }
                />
                <SearchWithDropdown
                  options={generateYearList(1995).map((year) =>
                    year.toString()
                  )}
                  selectedValue={
                    (currentEducation.endDate as string).split(' ')[1] || ''
                  }
                  placeholder='Select year'
                  onChoose={(value) =>
                    setCurrentEducation({
                      ...currentEducation,
                      endDate:
                        ((currentEducation.endDate as string).split(' ')[0] ||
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
                value={currentEducation.description}
                onChange={(event) =>
                  setCurrentEducation({
                    ...currentEducation,
                    description: event.target.value,
                  })
                }
                placeholder='Enter education description'
              ></textarea>
              <div className='self-end text-gray-500'>
                {currentEducation.description.length}/1000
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
                  //   dispatch(setShowDeleteEducationModal(true));
                  //   dispatch(setShowEducationModal(false));
                }}
              >
                Delete Education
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
              isEducationCompleted()
                ? 'bg-primary-700 text-white hover:bg-primary-500'
                : 'bg-gray-100 text-gray-400 outline-none cursor-auto'
            }
            `}
              disabled={!isEducationCompleted()}
              onClick={(event) => {
                const updatedEducation = {
                  ...currentEducation,

                  school:
                    currentEducation.school === 'Other'
                      ? other
                      : currentEducation.school,
                };
                if (isEditing) {
                  dispatch(
                    setCVDetail({
                      ...cvDetail,
                      educations: cvDetail.educations.map(
                        (education: any, index: number) =>
                          index == editingIndex ? updatedEducation : education
                      ),
                    })
                  );
                  editResume({
                    resumeId: cvDetailId,
                    body: {
                      ...cvDetail,
                      educations: cvDetail.educations.map(
                        (education, index: number) =>
                          index == editingIndex ? updatedEducation : education
                      ),
                    },
                  });
                } else {
                  dispatch(
                    setCVDetail({
                      ...cvDetail,
                      educations: [...cvDetail.educations, updatedEducation],
                    })
                  );
                  editResume({
                    resumeId: cvDetailId,
                    body: {
                      ...cvDetail,
                      educations: [...cvDetail.educations, updatedEducation],
                    },
                  });
                }
                toast.success('Successful!');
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
