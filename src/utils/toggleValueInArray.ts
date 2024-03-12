/**
 * Toggles the presence of a value in an array.
 * If the value is already in the array, it removes it. Otherwise, it adds it.
 * @param list The array to modify.
 * @param value The value to toggle.
 * @returns The modified array with the value toggled.
 */
const toggleValueInArray = (list: any[], value: any) => {
  if (list.includes(value)) {
    return list.filter((el) => el !== value);
  }
  return [...list, value];
};

export default toggleValueInArray;
