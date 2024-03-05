"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useGetUserInfoQuery } from "@/store/auth/user-api";
import { getCookie } from "@/utils/cookie";

interface User {
  user: {
    id: string;
    firstName: string;
  };
}

export default function Home() {
  const router = useRouter();

  const [accessToken, setaccessToken] = useState<string>();
  const [accessTokenLoaded, setaccessTokenLoaded] = useState<boolean>(false);

  const {
    data: userInfoData,
    isLoading: isUserInfoLoading,
    isSuccess: userInfoLoadedSuccessfully,
  } = useGetUserInfoQuery({});

  useEffect(() => {
    setaccessToken(getCookie("accessToken"));
    setaccessTokenLoaded(true);
  }, []);

  useEffect(() => {
    if (accessTokenLoaded) {
      if (!accessToken) router.push("/login");
    }
  }, [accessToken, accessTokenLoaded, router]);

  return (
    <h1 className="flex justify-center min-h-full p-40 text-3xl">
      {isUserInfoLoading
        ? "Loading..."
        : userInfoLoadedSuccessfully
        ? `Hello ${(userInfoData as User).user.firstName}, Welcome!`
        : "Something happened"}
    </h1>
  );
}
