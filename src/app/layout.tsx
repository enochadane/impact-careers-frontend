import "./globals.css";
import type { Metadata } from "next";
import { Prompt } from "next/font/google";

import ReduxProvider from "@/components/ReduxProvider";
import TokenProvider from "@/components/TokenProvider";
import ToasterProvider from "@/components/common/ToasterProvider";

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
