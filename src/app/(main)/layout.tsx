"use client";

import Footer from "@/components/main/Footer";
import Navigation from "@/components/main/Navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col overflow-x-hidden">
      <div className="flex-none fixed top-0 z-50 w-full bg-white">
        <Navigation />
      </div>
      <div className="flex-1 mt-[85px] px-10">{children}</div>
      <div className="flex-none mt-10">
        <Footer />
      </div>
    </div>
  );
}
