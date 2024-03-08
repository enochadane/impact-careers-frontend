"use client";

import Footer from "@/components/main/Footer";
import Navigation from "@/components/main/Navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen w-screen flex flex-col overflow-x-hidden">
      <div className="flex-1 flex flex-col mx-10">
        <div className="flex-none">
          <Navigation />
        </div>
        <div className="flex-1 flex items-center justify-center mt-24">
          {children}
        </div>
      </div>
      <Footer />
    </div>
  );
}
