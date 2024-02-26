"use client";

interface InputProps extends React.ComponentProps<"input"> {
  /**
   * Whether the current value is valid or not
   */
  isValid?: boolean;
}

export default function Input({ isValid = true, ...props }: InputProps) {
  return (
    <input
      className={`w-full rounded-[7px] border p-3 text-base font-normal text-blue-gray-900 outline outline-0 focus:border-1 
         focus:border-primary-500 ${props.className}
         ${!isValid && "border-red-500 focus:border-red-500"}`}
      {...props}
    />
  );
}
