import { useEffect } from "react";
import toast from "react-hot-toast";
import { PulseLoader } from "react-spinners";

import Button from "@/components/common/Button";
import Modal, { ModalProps } from "@/components/common/Modal";
import { useGenerateResumeForJobMutation } from "@/store/main/cv-creator/cv-creator-api";
import { IJobResponse } from "@/types/main/jobs/jobs";
import Background from "@public/images/onboarding/delete-education-modal.svg";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

interface CreateCVPromptModalProps extends ModalProps {
  job: IJobResponse;
}

export default function CreateCVPromptModal({
  open,
  setOpen,
  job,
}: CreateCVPromptModalProps) {
  const [
    generateResume,
    {
      data: resumeData,
      isLoading: isResumeDataLoading,
      isSuccess: isResumeDataSuccess,
      isError: isResumeDataError,
    },
  ] = useGenerateResumeForJobMutation();

  useEffect(() => {
    if (isResumeDataSuccess) {
      toast.success("CV created successfully!");
    } else if (isResumeDataError) {
      toast.error("Unexpected error happened!");
    }
  }, [isResumeDataSuccess, isResumeDataError]);
  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="flex flex-col items-center justify-center p-12 max-w-[500px]">
        <div>
          <Background />
        </div>
        <div className="mt-6 font-semibold text-2xl text-wrap text-center">
          Would you like to create tailored <br /> CV for this job?
        </div>
        <div className="flex justify-between gap-6 mt-6 text-nowrap w-full">
          <Button
            className="mt-3 w-full flex-1 py-3 px-5 text-primary-700 text-md font-semibold"
            onClick={() => setOpen(false)}
          >
            <a
              href={job.url}
              className="flex gap-3 items-center px-6"
              target="_blank"
            >
              Goto Source
            </a>
          </Button>
          <Button
            className="mt-3 w-full flex-1 font-semibold text-md py-3 px-10 bg-primary-700 text-white hover:bg-primary-500"
            onClick={() => generateResume(job.id)}
            disabled={isResumeDataSuccess}
          >
            {isResumeDataLoading ? (
              <PulseLoader color="white" size={12} />
            ) : (
              <>
                {isResumeDataSuccess && resumeData ? (
                  <a
                    href={`${BACKEND_URL}/api/resume/getPdf/${encodeURIComponent(resumeData.pdfPath)}`}
                    className="flex gap-3 items-center px-6"
                    target="_blank"
                  >
                    Download
                  </a>
                ) : (
                  <span>Create CV</span>
                )}
              </>
            )}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
