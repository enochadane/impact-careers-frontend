import { formatDistanceToNow } from "date-fns";

import monthsOfYear from "@/constants/months-of-year";
import { IMonthYear } from "@/types/onboarding";

/**
 * Converts a given date to a month-year format.
 * @param {Date} date - The date to convert.
 * @returns {Object} An object containing the month and year components of the date.
 */
export const dateToMonthYearFormat = (date: Date) => {
  date = new Date(date);
  return {
    month: monthsOfYear[date.getMonth()],
    year: date.getFullYear().toString(),
  };
};

/**
 * Checks if the first MonthYear is less than or equal to the second MonthYear.
 * @param first The first MonthYear object to compare.
 * @param second The second MonthYear object to compare.
 * @returns True if the first MonthYear is less than or equal to the second, otherwise false.
 */
export const isMonthYearLessThanOrEqualTo = (
  first: IMonthYear,
  second: IMonthYear,
): boolean => {
  if (
    first.year < second.year ||
    (first.year === second.year &&
      convertMonthNameToNumber(first.month) <=
        convertMonthNameToNumber(second.month))
  ) {
    return true;
  } else {
    return false;
  }
};

/**
 * Converts a month name to its corresponding numeric representation.
 * @param {string} monthName - The name of the month to convert.
 * @returns {number} The numeric representation of the month (0-indexed).
 */
export const convertMonthNameToNumber = (monthName: string): number => {
  return monthsOfYear.indexOf(monthName);
};

/**
 * Converts a numeric representation of a month to its corresponding name.
 * @param {number} monthNumber - The numeric representation of the month (0-indexed).
 * @returns {string} The name of the month.
 */
export const convertMonthNumberToName = (monthNumber: number): string => {
  return monthsOfYear[monthNumber];
};

/**
 * Converts a month-year string to a Date object.
 * @param {string} month - The month to convert (e.g., "January", "February").
 * @param {string} year - The year to convert.
 * @returns {Date} A Date object representing the first day of the specified month-year.
 */
export const stringToDate = (month: string, year: string) => {
  return new Date(parseInt(year), monthsOfYear.indexOf(month), 1);
};

/**
 * Provides a human-readable representation of the time elapsed since the given date.
 * @param {Date} date - The date to calculate the distance from.
 * @returns {string} A string indicating the time elapsed since the provided date, formatted in a user-friendly manner.
 */
export const timeAgo = (date: Date) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

/**
 * Convert "mm/yy" to IMonthYear format
 * @param date The date to be converted
 * @returns IMonthYear format of the date
 */
export const parseParsedResumeDate = (date: string): IMonthYear => {
  const monthYear = date.split("/");
  return {
    month: convertMonthNumberToName(parseInt(monthYear[0])),
    year: monthYear[1],
  };
};
