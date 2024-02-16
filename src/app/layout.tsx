import type { Metadata } from "next";
import "./globals.css";

import ReduxProvider from "@/components/ReduxProvider";
import TokenProvider from "@/components/TokenProvider";
import ToasterProvider from "@/components/common/ToasterProvider";

export const metadata: Metadata = {
  title: "Impact Careers",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ToasterProvider />
        <ReduxProvider>
          <TokenProvider>{children}</TokenProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
