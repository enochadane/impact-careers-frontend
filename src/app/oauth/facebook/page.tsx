"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { useFacebookSigninQuery } from "@/store/auth/auth-api";
import { saveToken } from "@/utils/cookie";

export default function FacebookOAuth() {
  const router = useRouter();
  const code = useSearchParams().get("code");

  const { data } = useFacebookSigninQuery(code!);

  useEffect(() => {
    if (data) {
      saveToken(data);
      router.push("/jobs");
    }
  }, [data, router]);
}
