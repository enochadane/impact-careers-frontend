import { useEffect, useState } from "react";
import { SyncLoader } from "react-spinners";

import COLORS from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useEditResumeMutation,
  useGetResumeQuery,
} from "@/store/main/cv-creator/cv-creator-api";
import {
  setCVDetail,
  stepForward,
} from "@/store/main/cv-creator/cv-creator-slice";

import NavigationButtons from "../NavigationButtons";
import About from "./About";
import ContactInfo from "./ContactInfo";
import Location from "./Location";
import Name from "./Name";

export default function GeneralInfo() {
  const dispatch = useAppDispatch();

  const cvDetailId = useAppSelector((state) => state.cvCreator.cvDetailId);
  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);

  const { data: resumeDetail, isSuccess: isResumeDetailSuccess } =
    useGetResumeQuery(cvDetailId);

  const [editResume, { isSuccess, isError }] = useEditResumeMutation();

  useEffect(() => {
    if (isResumeDetailSuccess && resumeDetail) {
      dispatch(setCVDetail(resumeDetail));
    }
  }, [isResumeDetailSuccess, resumeDetail]);

  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <div className="flex-none text-xl font-semibold">General Info</div>
        {false ? (
          <div className="h-full flex items-center justify-center text-xl">
            <SyncLoader size={12} color={COLORS.primary[500]} />
          </div>
        ) : (
          <div className="space-y-6">
            <Name />
            <Location />
            <About />
            <ContactInfo />
          </div>
        )}
      </div>

      <NavigationButtons
        isInProgress={false}
        hideBackButton={true}
        disableNextButton={false}
        onNextClick={() => {
          dispatch(stepForward());
          editResume({ resumeId: cvDetailId, body: cvDetail });
        }}
      />
    </div>
  );
}
