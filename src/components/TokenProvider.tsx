"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { getCookie } from "@/utils/cookie";

export default function TokenProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const accessToken = getCookie("accessToken");

    if (!accessToken) {
      router.push("/login");
    }
  });

  return <>{children}</>;
}
