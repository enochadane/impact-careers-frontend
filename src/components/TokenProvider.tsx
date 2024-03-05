"use client";

import { useEffect } from "react";

import { getCookie } from "@/utils/cookie";
import { useAppDispatch } from "@/store/hooks";
import { setToken } from "@/store/auth/auth-slice";

export default function TokenProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const accessToken = getCookie("accessToken");

    if (accessToken) {
      dispatch(setToken(accessToken));
    }
  });

  return <>{children}</>;
}
