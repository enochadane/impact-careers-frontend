export type QueryStringObj = Record<string, number | string | string[]>;

/**
 * Converts an object to a query string.
 * @param obj The object to convert to a query string.
 * @returns The query string representation of the object.
 */
export function objectToQueryString(obj: QueryStringObj): string {
  return Object.keys(obj)
    .map((key: string) =>
      Array.isArray(obj[key])
        ? `${encodeURIComponent(key)}=${encodeURIComponent((obj[key] as string[]).join(","))}`
        : `${encodeURIComponent(key)}=${encodeURIComponent(obj[key] as string)}`,
    )
    .join("&");
}
