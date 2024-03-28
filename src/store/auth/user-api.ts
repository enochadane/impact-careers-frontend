import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQueryWithReauth } from "../baseQuery";

export const userApiSlice = createApi({
  reducerPath: "user/api",
  baseQuery: baseQueryWithReauth,

  endpoints(builder) {
    return {
      getUserInfo: builder.query({
        query: () => {
          return {
            url: "users/me",
            method: "GET",
          };
        },
      }),
    };
  },
});

export const { useGetUserInfoQuery } = userApiSlice;
