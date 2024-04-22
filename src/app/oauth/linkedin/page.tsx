"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useLinkedinSigninQuery } from "@/store/auth/auth-api";
import { saveToken } from "@/utils/cookie";

export default function LinkedinOAuth() {
  const router = useRouter();
  const code = useSearchParams().get("code");

  const { data } = useLinkedinSigninQuery(code!);

  useEffect(() => {
    if (data) {
      saveToken(data);
      router.push("/jobs");
    }
  }, [data]);
}
