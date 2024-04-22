"use client";

import { ReactNode } from "react";

import Button from "@/components/common/Button";

interface SocialButtonProps extends React.ComponentProps<"button"> {
  url: string;
  icon: ReactNode;
  text: string;
}

export default function SocialButton({ url, icon, text }: SocialButtonProps) {
  return (
    <Button
      className="mt-3 w-full font-semibold text-base text-primary-900 hover:bg-primary-50 py-3 h-[48px]"
      onClick={(event) => {
        event.preventDefault();
        window.location.href = url;
      }}
    >
      <div className="flex gap-3 items-center">
        {icon}
        <span>{text}</span>
      </div>
    </Button>
  );
}
