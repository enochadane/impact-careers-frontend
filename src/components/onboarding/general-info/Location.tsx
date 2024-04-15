import {
  City,
  Country,
  ICity,
  ICountry,
  IState,
  State,
} from "country-state-city";
import { useEffect, useState } from "react";

import { useAppDispatch } from "@/store/hooks";

import SearchWithDropdown from "../../common/SearchWithDropdown";

export default function Location({
  country,
  region,
  city,
  onChange,
}: {
  country: string;
  region: string;
  city: string;
  onChange: (x: any) => void;
}) {
  const dispatch = useAppDispatch();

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country, countryOptions]);

  useEffect(() => {
    setCityOptions(
      City.getCitiesOfState(getCountryCode(country), getStateCode(region))
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country, region, regionOptions]);

  return (
    <div className="flex-1">
      <div className="font-medium text-lg mb-4">Location</div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5">
        <div className="flex-1">
          <div className="mb-2">Country</div>
          <SearchWithDropdown
            placeholder="Select country"
            selectedValue={country}
            onChoose={(newCountry: string) =>
              onChange({
                region: newCountry != country ? "" : region,
                city: newCountry != country ? "" : city,
                country: newCountry,
              })
            }
            options={countryOptions.map((country) => country.name)}
          />
        </div>

        <div className="flex-1">
          <div className="mb-2">Region</div>
          <SearchWithDropdown
            placeholder="Select region"
            selectedValue={region}
            onChoose={(newRegion: string) =>
              onChange({
                country: country,
                city: newRegion != region ? "" : city,
                region: newRegion,
              })
            }
            options={regionOptions.map((region) => region.name)}
          />
        </div>

        <div className="flex-1">
          <div className="mb-2">City</div>
          <SearchWithDropdown
            placeholder="Select city"
            selectedValue={city}
            onChoose={(newCity: string) =>
              onChange({
                country: country,
                city: newCity,
                region: region,
              })
            }
            options={cityOptions.map((city) => city.name)}
          />
        </div>
      </div>
    </div>
  );
}
