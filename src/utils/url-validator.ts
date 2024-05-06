/**
 * Check if a string is a valid URL.
 * @param {string} url - The URL to validate.
 * @returns {boolean} Returns true if the URL is valid, false otherwise.
 */
export function isValidUrl(url: string): boolean {
  // Updated regex for URL validation
  const urlRegex: RegExp =
    /^(http|https):\/\/[\w-]+(\.[\w-]+)+([\w-.,@?^=%&:/~+#]*[\w@?^=%&/~+#])?$/;

  return urlRegex.test(url);
}
