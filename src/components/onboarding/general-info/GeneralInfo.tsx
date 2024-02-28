import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  useGetGeneralInfoQuery,
  useSetGeneralInfoMutation,
  useUpdateGeneralInfoMutation,
} from "@/store/onboarding/general-info/general-info-api";
import {
  setAbout,
  setCity,
  setCountry,
  setLegallyAuthorized,
  setRegion,
} from "@/store/onboarding/general-info/general-info-slice";
import { stepForward } from "@/store/onboarding/onboarding-slice";
import { IGeneralInfoResponse } from "@/types/onboarding/general-info";

import NavigationButtons from "../NavigationButtons";
import About from "./About";
import LegallyAuthorized from "./LegallyAuthorized";
import Location from "./Location";
import PropagateLoader from "@/components/common/PropagateLoader";

export default function GeneralInfo() {
  const dispatch = useAppDispatch();

  const country = useAppSelector((state) => state.generalInfo.location.country);
  const region = useAppSelector((state) => state.generalInfo.location.region);
  const city = useAppSelector((state) => state.generalInfo.location.city);
  const isLegallyAuthorized = useAppSelector(
    (state) => state.generalInfo.legallyAuthorized
  );
  const about = useAppSelector((state) => state.generalInfo.about);
  const [isFirstTime, setIsFirstTime] = useState<boolean>(false);
  const [disableNextButton, setDisableNextButton] = useState(false);

  const {
    data: generalInfoData,
    isLoading: isGeneralInfoLoading,
    isSuccess: generalInfoFetchedSuccesfully,
    isError: generalInfoFetchedUnsuccesfully,
    error: generalInfoLoadingError,
  } = useGetGeneralInfoQuery({});

  const [
    setGeneralInfo,
    {
      isLoading: isSettingInProgress,
      isSuccess: isSettingSuccess,
      isError: isSettingError,
    },
  ] = useSetGeneralInfoMutation();

  const [
    updateGeneralInfo,
    {
      isLoading: isUpdatingInProgress,
      isSuccess: isUpdatingSuccess,
      isError: isUpdatingError,
    },
  ] = useUpdateGeneralInfoMutation();

  useEffect(() => {
    if (
      generalInfoFetchedSuccesfully &&
      !country &&
      !about &&
      isLegallyAuthorized == undefined
    ) {
      const data = (generalInfoData as unknown as IGeneralInfoResponse)
        .generalInfo;
      dispatch(setCountry(data.currentCountry));
      dispatch(setRegion(data.currentRegion));
      dispatch(setCity(data.currentCity));
      dispatch(setLegallyAuthorized(data.legallyAuthorized));
      dispatch(setAbout(data.bio));
    }
    if (
      generalInfoFetchedUnsuccesfully &&
      "status" in generalInfoLoadingError
    ) {
      if (generalInfoLoadingError.status == 404) {
        setIsFirstTime(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    generalInfoData,
    generalInfoFetchedSuccesfully,
    generalInfoFetchedUnsuccesfully,
    generalInfoLoadingError,
  ]);

  useEffect(() => {
    if (isSettingSuccess || isUpdatingSuccess) {
      toast.success("Saved successfully!");
      dispatch(stepForward());
    }
    if (isSettingError || isUpdatingError) {
      toast.error("Error saving your data!");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSettingSuccess, isSettingError, isUpdatingSuccess, isUpdatingError]);

  useEffect(() => {
    setDisableNextButton(
      !(
        country.length > 0 &&
        region.length > 0 &&
        city.length > 0 &&
        typeof isLegallyAuthorized === "boolean" &&
        about.length > 0
      )
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country, region, city, isLegallyAuthorized, about]);

  return (
    <div className="w-full h-full overflow-hidden flex flex-col generalinfo">
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-none text-xl font-semibold mb-6">General Info</div>
        {isGeneralInfoLoading ? (
          <div className="h-full flex items-center justify-center text-xl">
            <PropagateLoader size={15} />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto overflow-x-hidden">
            <Location country={country} region={region} city={city} />
            <LegallyAuthorized
              isLegallyAuthorized={isLegallyAuthorized}
              setIsLegallyAuthorized={(value) =>
                dispatch(setLegallyAuthorized(value))
              }
            />
            <About
              about={about}
              onChange={(newAbout) => dispatch(setAbout(newAbout))}
            />
          </div>
        )}
      </div>
      <div className="flex-none">
        <NavigationButtons
          isInProgress={isSettingInProgress || isUpdatingInProgress}
          hideBackButton={true}
          disableNextButton={disableNextButton}
          onNextClick={() => {
            const data = {
              legallyAuthorized: isLegallyAuthorized!,
              bio: about,
              currentCountry: country,
              currentRegion: region,
              currentCity: city,
            };
            (isFirstTime ? setGeneralInfo : updateGeneralInfo)(data);
          }}
        />
      </div>
    </div>
  );
}
