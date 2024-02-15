"use client";

import { useRouter } from "next/navigation";

import { getCookie } from "@/utils/cookie";

export default function Home() {
  // const router = useRouter();

  const jwtToken = getCookie("jwtToken");

  // if (!jwtToken) {
  //   router.push("/role");
  // }

  return (
    <h1 className="flex justify-center min-h-full p-40 text-3xl">
      {jwtToken ? "Hello user, Welcome!" : "Please Signup"}
    </h1>
  );
}
