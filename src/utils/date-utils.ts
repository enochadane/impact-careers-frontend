import { formatDistanceToNow } from "date-fns";

import monthsOfYear from "@/constants/months-of-year";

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
