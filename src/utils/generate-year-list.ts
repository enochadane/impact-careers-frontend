/**
 * Generates a list of years from startYear to the current year.
 * @returns {number[]} An array containing the years.
 */
function generateYearList(startYear: number = 1980) {
  const currentYear = new Date().getFullYear();
  const yearsList: number[] = [];
  for (let year = currentYear; year >= startYear; year--) {
    yearsList.push(year);
  }
  return yearsList;
}

export default generateYearList;
