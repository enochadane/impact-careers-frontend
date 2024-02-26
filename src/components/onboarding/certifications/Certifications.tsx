"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setEditingCertificationIndex,
  setIsCertificationModalEditing,
  setModalCertification,
  setShowCertificationModal,
  setShowDeleteCertificationModal,
} from "@/store/onboarding/onboarding-slice";
import Button from "@/components/common/Button";
import AddItemIcon from "@/components/onboarding/AddItemIcon";
import Background from "@/components/onboarding/certifications/Background";
import CertificationModal from "@/components/onboarding/certifications/CertificationModal";
import ICertification from "@/types/onboarding/certification";
import CertificationCard from "@/components/onboarding/certifications/CertificationCard";
import DeleteCertificationModal from "@/components/onboarding/certifications/DeleteCertificationModal";
import { emptyCertification } from "@/types/onboarding/certification";

export default function Certifications() {
  const dispatch = useAppDispatch();

  const certifications = useAppSelector(
    (state) => state.onboarding.certification.certifications
  );

  const showCertificationModal = useAppSelector(
    (state) => state.onboarding.certification.showCertificationModal
  );

  const showDeleteModal = useAppSelector(
    (state) => state.onboarding.certification.showDeleteModal
  );

  const handleAddCertification = () => {
    dispatch(setShowCertificationModal(true));
    dispatch(setModalCertification({ ...emptyCertification }));
    dispatch(setIsCertificationModalEditing(false));
  };

  const handleEditCertification =
    (certification: ICertification, index: number) => () => {
      dispatch(setEditingCertificationIndex(index));
      dispatch(setModalCertification({ ...certification }));
      dispatch(setIsCertificationModalEditing(true));
      dispatch(setShowCertificationModal(true));
    };

  return (
    <div>
      <DeleteCertificationModal
        open={showDeleteModal}
        setOpen={(value: boolean) =>
          dispatch(setShowDeleteCertificationModal(value))
        }
      />
      <CertificationModal
        open={showCertificationModal}
        setOpen={(value: boolean) => dispatch(setShowCertificationModal(value))}
      />
      <div className="w-full flex justify-between">
        <div className="text-xl font-medium">Add Certifications and Awards</div>
        <div>
          <AddItemIcon onClick={() => handleAddCertification()} />
        </div>
      </div>

      {/* Certifications */}
      {certifications.length > 0 ? (
        <div className="overflow-x-hidden overflow-y-scroll">
          {certifications.map(
            (certification: ICertification, index: number) => (
              <CertificationCard
                certification={certification}
                key={index}
                onEdit={handleEditCertification(certification, index)}
              />
            )
          )}
        </div>
      ) : (
        <div className="w-full flex flex-col items-center justify-center mt-10">
          <div>
            <Background className="w-full" />
          </div>
          <div className="font-light text-gray-600 text-lg tracking-wide">
            Please add up to 10 certifications / awards
          </div>
          <div>
            <Button
              className={`mt-3 font-semibold text-md py-3 px-14 ${"bg-primary-700 text-white hover:bg-primary-500"} w-full`}
              onClick={() => handleAddCertification()}
              endIcon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_6197_3085)">
                    <path
                      d="M23 11H13V1C13 0.734784 12.8946 0.48043 12.7071 0.292893C12.5196 0.105357 12.2652 0 12 0V0C11.7348 0 11.4804 0.105357 11.2929 0.292893C11.1054 0.48043 11 0.734784 11 1V11H1C0.734784 11 0.48043 11.1054 0.292893 11.2929C0.105357 11.4804 0 11.7348 0 12H0C0 12.2652 0.105357 12.5196 0.292893 12.7071C0.48043 12.8946 0.734784 13 1 13H11V23C11 23.2652 11.1054 23.5196 11.2929 23.7071C11.4804 23.8946 11.7348 24 12 24C12.2652 24 12.5196 23.8946 12.7071 23.7071C12.8946 23.5196 13 23.2652 13 23V13H23C23.2652 13 23.5196 12.8946 23.7071 12.7071C23.8946 12.5196 24 12.2652 24 12C24 11.7348 23.8946 11.4804 23.7071 11.2929C23.5196 11.1054 23.2652 11 23 11Z"
                      fill="white"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_6197_3085">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              }
            >
              Add Certification
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
