import {
  Country,
  State,
  City,
  ICountry,
  IState,
  ICity,
} from "country-state-city";

import { useAppSelector, useAppDispatch } from "@/store/hooks";

import {
  setLegallyAuthorized,
  setAbout,
  setCountry,
  setRegion,
  setCity,
} from "@/store/onboarding/onboarding-slice";

import SearchWithDropdown from "../../common/SearchWithDropdown";
import { useEffect, useState } from "react";

export default function GeneralInfo() {
  const dispatch = useAppDispatch();

  const country = useAppSelector(
    (state) => state.onboarding.generalInfo.location.country
  );
  const region = useAppSelector(
    (state) => state.onboarding.generalInfo.location.region
  );
  const city = useAppSelector(
    (state) => state.onboarding.generalInfo.location.city
  );
  const isLegallyAuthorized = useAppSelector(
    (state) => state.onboarding.generalInfo.legallyAuthorized
  );
  const about = useAppSelector((state) => state.onboarding.generalInfo.about);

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
    setRegionOptions(State.getStatesOfCountry(getCountryCode(country)));
  }, [country]);

  useEffect(() => {
    setCityOptions(
      City.getCitiesOfState(getCountryCode(country), getStateCode(region))
    );
  }, [country, region]);

  return (
    <div className="w-full">
      <div className="text-xl font-semibold mb-6">General Info</div>
      <div>
        <div className="font-medium text-lg mb-4">Location</div>
        <div className="flex justify-between items-center gap-5">
          <div className="flex-1">
            <div className="mb-2">Country</div>
            <SearchWithDropdown
              placeholder="Select country"
              selectedValue={country}
              onChoose={(newCoutry: string) => dispatch(setCountry(newCoutry))}
              options={countryOptions.map((country) => country.name)}
            />
          </div>

          <div className="flex-1">
            <div className="mb-2">Region</div>
            <SearchWithDropdown
              placeholder="Select region"
              selectedValue={region}
              onChoose={(newRegion: string) => dispatch(setRegion(newRegion))}
              options={regionOptions.map((region) => region.name)}
            />
          </div>

          <div className="flex-1">
            <div className="mb-2">City</div>
            <SearchWithDropdown
              placeholder="Select city"
              selectedValue={city}
              onChoose={(newCity: string) => dispatch(setCity(newCity))}
              options={cityOptions.map((city) => city.name)}
            />
          </div>
        </div>
      </div>

      <div className="mt-10">
        <div className="mb-2">
          Are you legally authorized to work in the country where you are
          applying?
        </div>
        <div>
          <div
            className="flex gap-2 items-center hover:cursor-pointer"
            onClick={() => {
              dispatch(setLegallyAuthorized(true));
            }}
          >
            <div>
              <div
                className={`relative flex items-center w-fit h-fit p-[3px] rounded-full m-2 border-2 border-gray-400  ${
                  isLegallyAuthorized == true && " border-primary-500"
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-full ${
                    isLegallyAuthorized == true && "bg-primary-700"
                  }`}
                ></div>
              </div>
            </div>
            <div>Yes</div>
          </div>
          <div
            className="flex gap-2 items-center hover:cursor-pointer "
            onClick={() => {
              dispatch(setLegallyAuthorized(false));
            }}
          >
            <div>
              <div
                className={`relative flex items-center w-fit h-fit p-[3px] rounded-full m-2 border-2 border-gray-400  ${
                  isLegallyAuthorized == false && " border-primary-500"
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-full ${
                    isLegallyAuthorized == false && "bg-primary-700"
                  }`}
                ></div>
              </div>
            </div>
            <div>No</div>
          </div>
        </div>
      </div>

      <div className="">
        <div className="my-4 font-medium text-lg">About you</div>
        <div className="flex flex-col gap-1 w-full">
          <textarea
            rows={5}
            className="border-2 border-gray-200 outline-none p-3 rounded-md w-full"
            value={about}
            onChange={(event) => dispatch(setAbout(event.target.value))}
            placeholder="Add info about years of experience, industry, skills, achievements or previous job experiences"
          ></textarea>
          <div className="self-end text-gray-500">{about.length}/2000</div>
        </div>
      </div>
    </div>
  );
}
