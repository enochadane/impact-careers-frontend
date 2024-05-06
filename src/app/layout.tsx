import "rc-slider/assets/index.css";
import "./globals.css";

import { Prompt } from "next/font/google";

import type { Metadata } from "next";
import ToasterProvider from "@/components/common/ToasterProvider";
import ReduxProvider from "@/components/ReduxProvider";
import TokenProvider from "@/components/TokenProvider";

export const metadata: Metadata = {
  title: "Impact Careers",
  description: "",
};

const prompt = Prompt({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={prompt.className}>
        <ToasterProvider />
        <ReduxProvider>
          <TokenProvider>{children}</TokenProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
