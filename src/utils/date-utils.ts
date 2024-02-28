import monthsOfYear from "@/constants/months-of-year";

export const dateToMonthYearFormat = (date: Date) => {
  date = new Date(date);
  return {
    month: monthsOfYear[date.getMonth()],
    year: date.getFullYear().toString(),
  };
};

// Helper functions
export const stringToDate = (month: string, year: string) => {
  return new Date(parseInt(year), monthsOfYear.indexOf(month), 1);
};