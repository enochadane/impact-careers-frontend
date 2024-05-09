import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";

import COLORS from "@/constants/colors";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useCreateGeneralInfoMutation,
  useEditGeneralInfoMutation,
  useGetGeneralInfoQuery,
} from "@/store/onboarding/general-info-api";
import { stepForward } from "@/store/onboarding/onboarding-slice";
import { emptyGeneralInfo } from "@/types/onboarding/general-info";

import NavigationButtons from "../NavigationButtons";
import About from "./About";
import ImportCV from "./ImportCV";
import LegallyAuthorized from "./LegallyAuthorized";
import Location from "./Location";

export default function GeneralInfo() {
  const dispatch = useAppDispatch();

  const parsedResume = useAppSelector((state) => state.onboarding.parsedResume);
  const [generalInfo, setGeneralInfo] = useState(emptyGeneralInfo);
  const [isFirstTime, setIsFirstTime] = useState<boolean>(false);
  const [disableNextButton, setDisableNextButton] = useState(false);

  const {
    data: generalInfoData,
    isLoading: isGeneralInfoDataLoading,
    isSuccess: isGeneralInfoDataSuccess,
    isError: isGeneralInfoDataError,
    error: generalInfoDataError,
  } = useGetGeneralInfoQuery();

  const [
    createGeneralInfo,
    {
      isLoading: isCreateGeneralInfoLoading,
      isSuccess: isCreateGeneralInfoSuccess,
      isError: isCreateGeneralInfoError,
    },
  ] = useCreateGeneralInfoMutation();

  const [
    editGeneralInfo,
    {
      isLoading: isEditGeneralInfoLoading,
      isSuccess: isEditGeneralInfoSuccess,
      isError: isEditGeneralInfoError,
    },
  ] = useEditGeneralInfoMutation();

  useEffect(() => {
    if (isGeneralInfoDataSuccess && generalInfoData) {
      setGeneralInfo(generalInfoData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generalInfoData, isGeneralInfoDataSuccess]);

  useEffect(() => {
    if (isGeneralInfoDataError && "status" in generalInfoDataError) {
      if (generalInfoDataError.status == 404) {
        setIsFirstTime(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isGeneralInfoDataError, generalInfoDataError]);

  useEffect(() => {
    if (isFirstTime)
      setGeneralInfo({
        location: {
          country: parsedResume.generalInfo.currentCountry,
          region: parsedResume.generalInfo.currentRegion,
          city: parsedResume.generalInfo.currentCity,
        },
        legallyAuthorized: false,
        about: parsedResume.generalInfo.bio,
      });
  }, [parsedResume]);

  useEffect(() => {
    if (isCreateGeneralInfoSuccess || isEditGeneralInfoSuccess) {
      toast.success("Saved successfully!");
      dispatch(stepForward());
    } else if (isCreateGeneralInfoError || isEditGeneralInfoError) {
      toast.error("Error saving your data!");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isCreateGeneralInfoSuccess,
    isEditGeneralInfoSuccess,
    isCreateGeneralInfoError,
    isEditGeneralInfoError,
  ]);

  useEffect(() => {
    setDisableNextButton(
      !(
        generalInfo.location.country.length > 0 &&
        generalInfo.location.region.length > 0 &&
        generalInfo.location.city.length > 0 &&
        typeof generalInfo.legallyAuthorized === "boolean" &&
        generalInfo.about.length > 0
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generalInfo]);

  return (
    <div className="w-full h-full overflow-hidden flex flex-col generalinfo">
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <div className="flex-none text-xl font-semibold">General Info</div>
          <div>
            <ImportCV />
          </div>
        </div>
        {isGeneralInfoDataLoading ? (
          <div className="h-full flex items-center justify-center text-xl">
            <PropagateLoader size={15} color={COLORS.primary[500]} />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <Location
              country={generalInfo.location.country}
              region={generalInfo.location.region}
              city={generalInfo.location.city}
              onChange={(location) =>
                setGeneralInfo((prevState) => ({ ...prevState, location }))
              }
            />
            <LegallyAuthorized
              isLegallyAuthorized={generalInfo.legallyAuthorized}
              setIsLegallyAuthorized={(value) =>
                setGeneralInfo((prevState) => ({
                  ...prevState,
                  legallyAuthorized: value,
                }))
              }
            />
            <About
              about={generalInfo.about}
              onChange={(newAbout) =>
                setGeneralInfo((prevState) => ({
                  ...prevState,
                  about: newAbout,
                }))
              }
            />
          </div>
        )}
      </div>
      <div className="flex-none">
        <NavigationButtons
          isInProgress={isCreateGeneralInfoLoading || isEditGeneralInfoLoading}
          hideBackButton={true}
          disableNextButton={disableNextButton}
          onNextClick={() =>
            (isFirstTime ? createGeneralInfo : editGeneralInfo)(generalInfo)
          }
        />
      </div>
    </div>
  );
}
