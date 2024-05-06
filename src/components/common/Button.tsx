"use client";
import { cn } from "@/utils/cn";

export default function Button({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "outline outline-1 flex justify-center items-center gap-x-3 text-md rounded-md transition-colors duration-500 ease-in-out",
        className,
      )}
      {...props}
    >
      {props.children}
    </button>
  );
}
