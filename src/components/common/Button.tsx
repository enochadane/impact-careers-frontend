"use client";

export default function Button({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      className={`
        outline outline-1 flex justify-center items-center gap-x-3 text-md rounded-md ${className}`}
      {...props}
    >
      {props.children}
    </button>
  );
}
