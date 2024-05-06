"use client";

import React, { useState } from "react";
import Link from "next/link";

import { cn } from "@/utils/cn";

export default function NavPage({
  text,
  url,
  active = false,
}: {
  text: string;
  url: string;
  active?: boolean;
}) {
  const [onHover, setOnHover] = useState(false);
  return (
    <Link href={url}>
      <div
        className="flex flex-col gap-4"
        onMouseEnter={() => setOnHover(true)}
        onMouseLeave={() => setOnHover(false)}
      >
        <div
          className={cn(
            "text-base mx-2 text-gray-500 hover:text-black",
            active && "text-black font-semibold",
          )}
        >
          {text}
        </div>
        <div
          className={cn(
            "border-t-4 rounded-t-3xl bg-transparent border-white",
            onHover && "border-primary-500",
            active && " border-primary-700",
          )}
        ></div>
      </div>
    </Link>
  );
}
