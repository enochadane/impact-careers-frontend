"use client";

import { useEffect, useState } from "react";
import { PropagateLoader } from "react-spinners";

import Button from "@/components/common/Button";
import COLORS from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  stepBack,
  stepForward,
} from "@/store/main/cv-creator/cv-creator-slice";
import ICertification from "@/types/onboarding/certification";
import { dateToMonthYearFormat } from "@/utils/date-utils";
import AddIconSvg from "@public/images/onboarding/add-icon.svg";
import Background from "@public/images/onboarding/certifications-background.svg";

import AddItemIcon from "../AddItemIcon";
import NavigationButtons from "../NavigationButtons";
import CertificationCard from "./CertificationCard";
import CertificationModal from "./CertificationModal";
// import DeleteCertificationModal from "./DeleteCertificationModal";

const emptyCertification = {
  title: "",
  issuingOrganization: "",
  issueDate: "",
  expirationDate: "",
  credentialId: "",
  credentialUrl: "",
};

export default function Certifications() {
  const dispatch = useAppDispatch();

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);

  const [showCertificationModal, setShowCertificationModal] = useState(false);
  const [isCertificationModalEditing, setIsCertificationModalEditing] =
    useState(-1);
  const [modalCertification, setModalCertification] =
    useState<any>(emptyCertification);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleAddCertification = () => {
    setShowCertificationModal(true);
    setModalCertification({ ...emptyCertification });
    setIsCertificationModalEditing(-1);
  };

  const handleEditCertification = (certification: any, index: number) => () => {
    setModalCertification({ ...certification });
    setIsCertificationModalEditing(index);
    setShowCertificationModal(true);
  };

  return (
    <div className="h-full overflow-hidden flex flex-col">
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* <DeleteCertificationModal
          open={showDeleteModal}
          setOpen={(value: boolean) =>
            dispatch(setShowDeleteCertificationModal(value))
          }
        /> */}
        <CertificationModal
          open={showCertificationModal}
          setOpen={(value: boolean) => setShowCertificationModal(value)}
          isEditing={isCertificationModalEditing != -1}
          editingIndex={isCertificationModalEditing}
          certification={modalCertification}
          onDelete={() => {}}
        />
        <div className="w-full flex justify-between">
          <div className="text-xl font-medium">Certifications and Awards</div>
          <div>
            <AddItemIcon onClick={() => handleAddCertification()} />
          </div>
        </div>

        {/* Certifications */}
        {false ? (
          <div className="mt-5 h-full flex items-center justify-center text-xl">
            <PropagateLoader size={15} color={COLORS.primary[500]} />
          </div>
        ) : (
          <>
            {cvDetail.certifications.length > 0 ? (
              <div className="flex-1 overflow-y-scroll pr-2">
                {cvDetail.certifications.map(
                  (certification: any, index: number) => (
                    <CertificationCard
                      certification={certification}
                      key={index}
                      onEdit={handleEditCertification(certification, index)}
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
          disableNextButton={false}
          onBackClick={() => dispatch(stepBack())}
          onNextClick={() => dispatch(stepForward())}
        />
      </div>
    </div>
  );
}
