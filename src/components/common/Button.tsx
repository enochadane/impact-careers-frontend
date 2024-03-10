"use client";

export default function Button({
  className,
  ...props
}: React.ComponentProps<"button">) {
  return (
    <button
      className={`
        outline outline-1 flex justify-center items-center gap-x-3 text-md rounded-md ${className} transition-colors duration-500 ease-in-out`}
      {...props}
    >
      {props.children}
    </button>
  );
}
