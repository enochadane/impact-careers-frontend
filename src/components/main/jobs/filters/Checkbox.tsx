"use client";

import { useState } from "react";

import { cn } from "@/utils/cn";
import CheckboxEmptyIcon from "@public/images/main/jobs/filters/checkbox-empty.svg";
import CheckboxFilledIcon from "@public/images/main/jobs/filters/checkbox-filled.svg";

export default function Checkbox({
  label,
  checked,
  onClick,
}: {
  label: string;
  checked: boolean;
  onClick: () => void;
}) {
  const [onHover, setOnHover] = useState(false);

  return (
    <div
      className="flex-1 flex items-center gap-2"
      role="button"
      onClick={onClick}
      onMouseEnter={() => setOnHover(true)}
      onMouseLeave={() => setOnHover(false)}
    >
      {checked ? (
        <CheckboxFilledIcon />
      ) : (
        <CheckboxEmptyIcon
          className={cn(onHover ? "text-primary-500" : "text-gray-300")}
        />
      )}
      <span
        className={cn(
          "text-nowrap",
          onHover
            ? "text-primary-500"
            : checked
              ? "text-black/75"
              : "text-gray-400",
        )}
      >
        {label}
      </span>
    </div>
  );
}
