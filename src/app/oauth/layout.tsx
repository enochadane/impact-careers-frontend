"use client";

import { Suspense } from "react";
import { PulseLoader } from "react-spinners";

export default function OAuth({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense>
      <div className="text-3xl font-medium text-center -mt-20 h-screen flex flex-col items-center justify-center">
        <div>Loading</div>
        <div>
          <PulseLoader color="#3ba34a" size={17} />
        </div>
        {children}
      </div>
    </Suspense>
  );
}
