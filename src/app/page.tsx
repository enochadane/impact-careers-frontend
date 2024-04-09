"use client";

import Image from "next/image";
import Link from "next/link";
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
    <div className="h-screen w-screen flex items-center justify-center text-3xl font-medium">
      <div className="flex flex-col gap-10 items-center">
        <Link
          href="/"
          className="flex gap-4 items-center justify-start w-fit h-[48px]"
        >
          <Image
            src="/images/logo.svg"
            alt="Impact Careers logo"
            width={50}
            height={50}
          ></Image>
          <div className="text-3xl font-medium text-nowrap hidden md:block">
            Impact Careers
          </div>
        </Link>
        <SyncLoader color="#4ac55e" />
      </div>
    </div>
  );
}
