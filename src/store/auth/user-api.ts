import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQuery } from "../baseQuery";

export const userApiSlice = createApi({
  reducerPath: "user/api",
  baseQuery: baseQuery,

  endpoints(builder) {
    return {
      getUserInfo: builder.query({
        query: () => {
          return {
            url: "user/",
            method: "GET",
          };
        },
      }),
    };
  },
});

export const { useGetUserInfoQuery } = userApiSlice;
