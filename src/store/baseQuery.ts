import { IRefreshTokenResponse } from "@/types/auth";
import { getCookie, removeToken, saveToken } from "@/utils/cookie";
import {
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const baseQuery = fetchBaseQuery({
  baseUrl: `${BACKEND_URL}/api/`,
  prepareHeaders: (headers) => {
    const token = getCookie("accessToken");
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 400) {
    const refreshToken = getCookie("refreshToken");
    console.log("Token expired and refreshing ...");
    const refreshResult = await baseQuery(
      {
        url: "auth/token/refresh",
        method: "PATCH",
        body: { refreshToken },
      },
      api,
      extraOptions
    );

    if (refreshResult.data) {
      const accessToken = (refreshResult.data as IRefreshTokenResponse)
        .accessToken;
      saveToken({ accessToken }, true);
      console.log("Token refreshed!");
      result = await baseQuery(args, api, extraOptions);
    } else {
      removeToken();
    }
  }
  return result;
};
