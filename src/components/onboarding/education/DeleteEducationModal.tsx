"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";
import { PulseLoader } from "react-spinners";

import Button from "@/components/common/Button";
import Modal, { ModalProps } from "@/components/common/Modal";
import { useDeleteEducationMutation } from "@/store/onboarding/education-api";
import IEducation from "@/types/onboarding/education";
import Background from "@public/images/onboarding/delete-education-modal.svg";

interface DeleteEducationModalProps extends ModalProps {
  education: IEducation;
}

export default function DeleteEducationModal({
  open,
  setOpen,
  education,
}: DeleteEducationModalProps) {
  const [
    deleteEducation,
    {
      isSuccess: isDeleteEducationSuccess,
      isError: isDeleteEducationError,
      isLoading: isDeleteEducationLoading,
    },
  ] = useDeleteEducationMutation();

  useEffect(() => {
    if (isDeleteEducationSuccess) {
      setOpen(false);
      toast.success("Education deleted");
    } else if (isDeleteEducationError) {
      setOpen(false);
      toast.error("Couldn't delete");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDeleteEducationSuccess, isDeleteEducationError]);

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="flex flex-col items-center justify-center p-12">
        <div>
          <Background />
        </div>
        <div className="mt-6 font-semibold text-2xl">
          Delete this education?
        </div>
        <div className="text-gray-500">This action cannot be undone</div>
        <div className="flex justify-between gap-6 mt-6">
          <Button
            className="mt-3 py-3 px-14 border-primary-700 text-primary-700 text-md font-semibold"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            className={`mt-3 w-full font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-500`}
            onClick={() => deleteEducation(education.id!)}
          >
            {isDeleteEducationLoading ? (
              <PulseLoader color="white" size={12} />
            ) : (
              <span>Delete</span>
            )}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
