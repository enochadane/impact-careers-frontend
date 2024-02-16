"use client";

import { useRouter } from "next/navigation";

import { getCookie } from "@/utils/cookie";

export default function Home() {
  return (
    <h1 className="flex justify-center min-h-full p-40 text-3xl">
      Welcome!
    </h1>
  );
}
