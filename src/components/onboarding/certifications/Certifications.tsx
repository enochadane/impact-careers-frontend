"use client";

import { useEffect, useState } from "react";
import { PropagateLoader } from "react-spinners";

import Button from "@/components/common/Button";
import AddItemIcon from "@/components/onboarding/AddItemIcon";
import CertificationCard from "@/components/onboarding/certifications/CertificationCard";
import CertificationModal from "@/components/onboarding/certifications/CertificationModal";
import DeleteCertificationModal from "@/components/onboarding/certifications/DeleteCertificationModal";
import COLORS from "@/constants/colors";
import { useAppDispatch } from "@/store/hooks";
import { useGetAllCertificationsQuery } from "@/store/onboarding/certifications/certifications-api";
import { stepBack, stepForward } from "@/store/onboarding/onboarding-slice";
import ICertification, {
  emptyCertification,
} from "@/types/onboarding/certification";
import AddIconSvg from "@public/images/onboarding/add-icon.svg";
import Background from "@public/images/onboarding/certifications-background.svg";

import NavigationButtons from "../NavigationButtons";

export default function Certifications() {
  const dispatch = useAppDispatch();

  const [certifications, setCertifications] = useState([] as ICertification[]);
  const [showCertificationModal, setShowCertificationModal] = useState(false);
  const [isCertificationModalEditing, setIsCertificationModalEditing] =
    useState(false);
  const [modalCertification, setModalCertification] =
    useState<ICertification>(emptyCertification);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [disableNextButton, setDisableNextButton] = useState<boolean>(true);

  const {
    data: certificationsData,
    isSuccess: isCertificationsDataSuccess,
    isLoading: isCertificationsDataLoading,
  } = useGetAllCertificationsQuery();

  useEffect(() => {
    if (isCertificationsDataSuccess && certificationsData) {
      setCertifications(certificationsData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [certificationsData, isCertificationsDataSuccess]);

  useEffect(() => {
    setDisableNextButton(certifications.length == 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [certifications]);

  const handleAddCertification = () => {
    setShowCertificationModal(true);
    setModalCertification({ ...emptyCertification });
    setIsCertificationModalEditing(false);
  };

  const handleEditCertification = (certification: ICertification) => () => {
    setModalCertification({ ...certification });
    setIsCertificationModalEditing(true);
    setShowCertificationModal(true);
  };

  return (
    <div className="h-full overflow-hidden flex flex-col">
      <div className="flex-1 flex flex-col overflow-hidden">
        <DeleteCertificationModal
          open={showDeleteModal}
          setOpen={setShowDeleteModal}
          certification={modalCertification}
        />
        <CertificationModal
          open={showCertificationModal}
          setOpen={setShowCertificationModal}
          certification={modalCertification}
          isEditing={isCertificationModalEditing}
          onDelete={() => {
            setShowCertificationModal(false);
            setShowDeleteModal(true);
          }}
        />
        <div className="w-full flex justify-between">
          <div className="text-xl font-medium">
            Add Certifications and Awards
          </div>
          <div>
            <AddItemIcon onClick={() => handleAddCertification()} />
          </div>
        </div>

        {/* Certifications */}
        {isCertificationsDataLoading ? (
          <div className="mt-5 h-full flex items-center justify-center text-xl">
            <PropagateLoader size={15} color={COLORS.primary[500]} />
          </div>
        ) : (
          <>
            {certifications.length > 0 ? (
              <div className="flex-1 overflow-y-scroll pr-2">
                {certifications.map(
                  (certification: ICertification, index: number) => (
                    <CertificationCard
                      certification={certification}
                      key={index}
                      onEdit={handleEditCertification(certification)}
                    />
                  )
                )}
              </div>
            ) : (
              <div className="w-full flex-1 flex flex-col items-center justify-center">
                <div>
                  <Background className="w-full" />
                </div>
                <div className="font-light text-gray-600 text-lg tracking-wide text-center">
                  Please add up to 10 certifications / awards
                </div>
                <div>
                  <Button
                    className={`mt-3 font-semibold text-md py-3 px-14 ${"bg-primary-700 text-white hover:bg-primary-500"} w-full`}
                    onClick={() => handleAddCertification()}
                  >
                    <div className="flex gap-3 items-center justify-center">
                      <span>Add Certification</span>
                      <AddIconSvg />
                    </div>
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="flex-none">
        <NavigationButtons
          isInProgress={false}
          hideBackButton={false}
          disableNextButton={disableNextButton}
          onBackClick={() => dispatch(stepBack())}
          onNextClick={() => dispatch(stepForward())}
        />
      </div>
    </div>
  );
}
