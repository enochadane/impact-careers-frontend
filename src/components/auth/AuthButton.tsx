import { PulseLoader } from "react-spinners";

import Button from "@/components/common/Button";

interface AuthButtonProps extends React.ComponentProps<"button"> {
  loading: boolean;
  text: string;
}

export default function AuthButton({
  text,
  loading,
  disabled,
  onClick,
}: AuthButtonProps) {
  return (
    <Button
      className={`mt-3 w-full font-bold text-md h-[48px]
      ${
        !disabled
          ? "bg-primary-700 text-white hover:bg-primary-500"
          : "bg-gray-100 text-gray-400 outline-none cursor-not-allowed"
      }
      `}
      disabled={disabled}
      onClick={onClick}
    >
      {loading ? <PulseLoader color="white" /> : <>{text} </>}
    </Button>
  );
}
