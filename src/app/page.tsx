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

  const [jwtToken, setJwtToken] = useState<string>();
  const [jwtTokenLoaded, setJwtTokenLoaded] = useState<boolean>(false);

  const {
    data: userInfoData,
    isLoading: isUserInfoLoading,
    isSuccess: userInfoLoadedSuccessfully,
  } = useGetUserInfoQuery({});

  useEffect(() => {
    setJwtToken(getCookie("jwtToken"));
    setJwtTokenLoaded(true);
  }, []);

  useEffect(() => {
    if (jwtTokenLoaded) {
      if (!jwtToken) router.push("/login");
    }
  }, [jwtToken, jwtTokenLoaded, router]);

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
