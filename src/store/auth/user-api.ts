import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQueryWithReauth } from "../baseQuery";

interface UserInfo {
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    verified: true;
    createdAt: Date;
    updatedAt: Date;
  };
}

export const userApiSlice = createApi({
  reducerPath: "user/api",
  baseQuery: baseQueryWithReauth,

  endpoints(builder) {
    return {
      getUserInfo: builder.query<UserInfo, void>({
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
