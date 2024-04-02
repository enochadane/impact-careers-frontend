import {
  City,
  Country,
  ICity,
  ICountry,
  IState,
  State,
} from "country-state-city";
import { useEffect, useState } from "react";

import SearchWithDropdown from "@/components/common/SearchWithDropdown";

export default function Location() {
  const [country, setCountry] = useState("Ethiopia");
  const [region, setRegion] = useState("Addis Ababa");
  const [city, setCity] = useState("Addis Ababa");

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
    <div className="space-y-3">
      <div className="font-medium text-lg">Location</div>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:gap-5">
        <div className="flex-1 space-y-2">
          <div>Country</div>
          <SearchWithDropdown
            placeholder="Select country"
            selectedValue={country}
            onChoose={(newCountry: string) => {
              setCountry(newCountry);
              if (newCountry != country) {
                setRegion(""), setCity("");
              }
            }}
            options={countryOptions.map((country) => country.name)}
          />
        </div>

        <div className="flex-1 space-y-2">
          <div>Region</div>
          <SearchWithDropdown
            placeholder="Select region"
            selectedValue={region}
            onChoose={(newRegion: string) => {
              setRegion(newRegion);
              if (newRegion != region) {
                setCity("");
              }
            }}
            options={regionOptions.map((region) => region.name)}
          />
        </div>

        <div className="flex-1 space-y-2">
          <div>City</div>
          <SearchWithDropdown
            placeholder="Select city"
            selectedValue={city}
            onChoose={(newCity: string) => setCity(newCity)}
            options={cityOptions.map((city) => city.name)}
          />
        </div>
      </div>
    </div>
  );
}
