"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";
import { PulseLoader } from "react-spinners";

import Button from "@/components/common/Button";
import Modal, { ModalProps } from "@/components/common/Modal";
import { useDeleteCertificationMutation } from "@/store/onboarding/certifications/certifications-api";
import ICertification from "@/types/onboarding/certification";
import DeleteCertificationSvg from "@public/images/onboarding/delete-certification.svg";

interface DeleteCertificationModalProps extends ModalProps {
  certification: ICertification;
}

export default function DeleteCertificationModal({
  open,
  setOpen,
  certification,
}: DeleteCertificationModalProps) {
  const [
    deleteCertification,
    {
      isSuccess: isDeleteCertificationSuccess,
      isError: isDeleteCertificationError,
      isLoading: isDeleteCertificationLoading,
    },
  ] = useDeleteCertificationMutation();

  useEffect(() => {
    if (isDeleteCertificationSuccess) {
      setOpen(false);
      toast.success("Certification deleted");
    } else if (isDeleteCertificationError) {
      setOpen(false);
      toast.error("Couldn't delete");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDeleteCertificationSuccess, isDeleteCertificationError]);

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="flex flex-col items-center justify-center p-12">
        <div>
          <DeleteCertificationSvg />
        </div>
        <div className="mt-6 font-semibold text-2xl">
          Delete this certificate/award?
        </div>
        <div className="text-gray-500">This action cannot be undone</div>
        <div className="flex justify-between gap-6 mt-6">
          <Button
            className="flex-1 mt-3 min-w-max py-3 px-14 border-primary-700 text-primary-700 text-md font-semibold"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            className={`flex-1 mt-3 min-w-max font-semibold text-md py-3 px-14 bg-primary-700 text-white hover:bg-primary-500`}
            onClick={() => deleteCertification(certification.id)}
          >
            {isDeleteCertificationLoading ? (
              <PulseLoader size={12} color="white" />
            ) : (
              <span>Delete</span>
            )}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
