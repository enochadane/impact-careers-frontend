"use client";

import { removeToken } from "@/utils/cookie";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { PulseLoader } from "react-spinners";
import COLORS from "@/constants/colors";

export default function Logout() {
  const router = useRouter();

  useEffect(() => {
    removeToken();
    router.push("/login");
  });

  return (
    <div className="h-full w-full flex flex-col gap-3 items-center mt-[200px]">
      <div className="text-3xl font-medium">Logging out</div>
      <PulseLoader color={COLORS.primary[500]} size={20}/>
    </div>
  );
}
