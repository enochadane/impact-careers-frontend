"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { getCookie } from "@/utils/cookie";

export default function TokenProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathName = usePathname();

  useEffect(() => {
    const accessToken = getCookie("accessToken");

    if (
      !accessToken &&
      pathName != "/login" &&
      pathName != "/signup" &&
      pathName != "/role" &&
      !pathName.startsWith("/oauth")
    ) {
      router.push("/login");
    }
  });

  return <>{children}</>;
}
