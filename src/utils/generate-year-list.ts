/**
 * Generates a list of years from startYear to the endYear.
 * @returns {number[]} An array containing the years.
 */
function generateYearList(
  startYear: number = 1980,
  endYear: number = new Date().getFullYear(),
) {
  const yearsList: number[] = [];
  for (let year = endYear; year >= startYear; year--) {
    yearsList.push(year);
  }
  return yearsList;
}

export default generateYearList;
