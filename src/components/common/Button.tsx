import { ReactNode } from "react";

interface ButtonProps extends React.ComponentProps<"button"> {
  /**
   * Classes to modify style of the button
   */
  className?: string;

  /**
   * Optional icon preceding text
   */
  endIcon?: ReactNode;

  /**
   * Optional trailing icon
   */
  startIcon?: ReactNode;
}

export default function Button({
  className,
  startIcon,
  endIcon,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={`
        w-full h-full outline outline-1 outline-primary-900 flex justify-center items-center gap-x-3 text-md rounded-md cursor-pointer ${className}`}
    >
      {startIcon && startIcon} {props.children} {endIcon && endIcon}
    </button>
  );
}
