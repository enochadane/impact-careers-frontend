import { useEffect, useState } from "react";
import {
  City,
  Country,
  ICity,
  ICountry,
  IState,
  State,
} from "country-state-city";

import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCVDetail } from "@/store/main/cv-creator/cv-creator-slice";

export default function Location() {
  const dispatch = useAppDispatch();

  // const [country, setCountry] = useState("Ethiopia");
  // const [region, setRegion] = useState("Addis Ababa");
  // const [city, setCity] = useState("Addis Ababa");

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);

  const [countryOptions, setCountryOptions] = useState<ICountry[]>([]);
  const [regionOptions, setRegionOptions] = useState<IState[]>([]);
  const [cityOptions, setCityOptions] = useState<ICity[]>([]);

  const getCountryCode = (name: string) => {
    for (let i = 0; i < countryOptions.length; ++i) {
      if (countryOptions[i].name == name) return countryOptions[i].isoCode;
    }
    return "";
  };

  const getStateCode = (name: string) => {
    for (let i = 0; i < regionOptions.length; ++i) {
      if (regionOptions[i].name == name) return regionOptions[i].isoCode;
    }
    return "";
  };

  useEffect(() => {
    setCountryOptions(Country.getAllCountries());
  }, []);

  useEffect(() => {
    setRegionOptions(
      State.getStatesOfCountry(
        getCountryCode(cvDetail.generalInfo.currentCountry),
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cvDetail.generalInfo.currentCountry, countryOptions]);

  useEffect(() => {
    setCityOptions(
      City.getCitiesOfState(
        getCountryCode(cvDetail.generalInfo.currentCountry),
        getStateCode(cvDetail.generalInfo.currentRegion),
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    cvDetail.generalInfo.currentCountry,
    cvDetail.generalInfo.currentRegion,
    regionOptions,
  ]);

  return (
    <div className="space-y-3">
      <div className="font-medium text-lg">Location</div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:gap-5">
        <div className="flex-1 space-y-2">
          <div>Country</div>
          <SearchWithDropdown
            placeholder="Select country"
            selectedValue={cvDetail.generalInfo.currentCountry}
            onChoose={(newCountry: string) =>
              dispatch(
                setCVDetail({
                  ...cvDetail,
                  generalInfo: {
                    ...cvDetail.generalInfo,
                    currentCountry: newCountry,
                  },
                }),
              )
            }
            options={countryOptions.map((country) => country.name)}
          />
        </div>

        <div className="flex-1 space-y-2">
          <div>Region</div>
          <SearchWithDropdown
            placeholder="Select region"
            selectedValue={cvDetail.generalInfo.currentRegion}
            onChoose={(newRegion: string) =>
              dispatch(
                setCVDetail({
                  ...cvDetail,
                  generalInfo: {
                    ...cvDetail.generalInfo,
                    currentRegion: newRegion,
                  },
                }),
              )
            }
            options={regionOptions.map((region) => region.name)}
          />
        </div>

        <div className="flex-1 space-y-2">
          <div>City</div>
          <SearchWithDropdown
            placeholder="Select city"
            selectedValue={cvDetail.generalInfo.currentCity}
            onChoose={(newCity: string) =>
              dispatch(
                setCVDetail({
                  ...cvDetail,
                  generalInfo: {
                    ...cvDetail.generalInfo,
                    currentCity: newCity,
                  },
                }),
              )
            }
            options={cityOptions.map((city) => city.name)}
          />
        </div>
      </div>
    </div>
  );
}
