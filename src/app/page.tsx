"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAppSelector } from "@/store/hooks";

export default function Home() {
  const router = useRouter();

  const jwtToken = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    if (!jwtToken) {
      router.push("/role");
    }
  }, [jwtToken, router]);

  return (
    <h1 className="flex justify-center min-h-full p-40 text-3xl">
      Hello user, Welcome!
    </h1>
  );
}
