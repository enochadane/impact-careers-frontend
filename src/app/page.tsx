"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { SyncLoader } from "react-spinners";

import { getAccessToken } from "@/utils/cookie";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const token = getAccessToken();
    if (token) {
      router.push("/jobs");
    } else {
      router.push("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  return (
    <div className="h-screen w-screen flex items-center justify-center">
      <SyncLoader color="#4ac55e" />
    </div>
  );
}
