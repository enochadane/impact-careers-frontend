"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { useGoogleSigninQuery } from "@/store/auth/auth-api";
import { saveToken } from "@/utils/cookie";

export default function GoogleOAuth() {
  const router = useRouter();
  const code = useSearchParams().get("code");

  const { data } = useGoogleSigninQuery(code!);

  useEffect(() => {
    if (data) {
      saveToken(data);
      router.push("/jobs");
    }
  }, [data, router]);
}
