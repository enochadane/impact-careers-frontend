import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { getCookie } from "@/utils/cookie";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const userApiSlice = createApi({
  reducerPath: "user/api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${BACKEND_URL}/api/user/`,
    prepareHeaders: (headers) => {
      const token = getCookie("jwtToken");
      console.log("the token is", token);
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),

  endpoints(builder) {
    return {
      getUserInfo: builder.query({
        query: () => {
          return {
            url: "",
            method: "GET",
          };
        },
      }),
    };
  },
});

export const { useGetUserInfoQuery } = userApiSlice;
