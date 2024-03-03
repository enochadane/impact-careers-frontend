import Image from "next/image";

interface CheckboxProps extends React.ComponentProps<"div"> {
  checked: boolean;
}

export default function Checkbox({
  checked,
  onClick,
  ...props
}: CheckboxProps) {
  return (
    <div
      className="flex items-center gap-2 my-4"
      role="button"
      onClick={onClick}
    >
      <Image
        src={`${
          checked
            ? "/images/auth/checkbox-filled.png"
            : "/images/auth/checkbox-empty.png"
        }`}
        alt="Checkbox"
        width={22}
        height={22}
      />
      <span>{props.children}</span>
    </div>
  );
}
