/**
 * This module provides utility functions for accessing country-related information.
 * @module country
 */

import {
  City,
  Country,
  ICity,
  ICountry,
  IState,
  State,
} from "country-state-city";

/**
 * An array containing all countries with their respective details.
 * @type {Array<ICountry>} Array of country objects
 */
export const allCountries = Country.getAllCountries();

/**
 * Retrieves the ISO code of a country based on its name.
 * @param {string} name The name of the country
 * @returns {string} The ISO code of the country if found, otherwise throw an error
 */
export const getCountryCodeFromName = (name: string) => {
  for (let i = 0; i < allCountries.length; ++i) {
    if (allCountries[i].name == name) return allCountries[i].isoCode;
  }
  throw Error("Country not found");
};

/**
 * Retrieves the ISO code of a country based on its name.
 * @param {string} name The name of the country
 * @returns {string} The ISO code of the country if found, otherwise throw an error
 */
export const getCountryCode = (name: string) => {
  for (let i = 0; i < allCountries.length; ++i) {
    if (allCountries[i].name == name) return allCountries[i].isoCode;
  }
  throw Error("Country not found");
};
