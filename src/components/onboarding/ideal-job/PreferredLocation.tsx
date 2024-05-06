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
import IIdealJob from "@/types/onboarding/ideal-job";

export default function PreferredLocation({
  idealJob,
  onCountryChange,
  onRegionChange,
  onCityChange,
}: {
  idealJob: IIdealJob;
  onCountryChange: (x: string) => void;
  onRegionChange: (x: string) => void;
  onCityChange: (x: string) => void;
}) {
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
      State.getStatesOfCountry(getCountryCode(idealJob.preferredCountry)),
    );
    // if (idealJob.jobTitle) onRegionChange("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idealJob.preferredCountry, countryOptions]);

  useEffect(() => {
    setCityOptions(
      City.getCitiesOfState(
        getCountryCode(idealJob.preferredCountry),
        getStateCode(idealJob.preferredRegion),
      ),
    );
    // if (idealJob.jobTitle) onCityChange("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idealJob.preferredCountry, idealJob.preferredRegion, regionOptions]);

  return (
    <div>
      <div className="mb-4">Preferred Location</div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5">
        <div className="flex-1">
          <div className="mb-2">Country</div>
          <SearchWithDropdown
            placeholder="Select country"
            selectedValue={idealJob.preferredCountry}
            onChoose={(value) => onCountryChange(value)}
            options={countryOptions.map((country) => country.name)}
          />
        </div>

        <div className="flex-1">
          <div className="mb-2">Region</div>
          <SearchWithDropdown
            placeholder="Select region"
            selectedValue={idealJob.preferredRegion}
            onChoose={(value) => onRegionChange(value)}
            options={regionOptions.map((region) => region.name)}
          />
        </div>

        <div className="flex-1">
          <div className="mb-2">City</div>
          <SearchWithDropdown
            placeholder="Select city"
            selectedValue={idealJob.preferredCity}
            onChoose={(value) => onCityChange(value)}
            options={cityOptions.map((city) => city.name)}
          />
        </div>
      </div>
    </div>
  );
}
