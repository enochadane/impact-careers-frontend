import Image from "next/image";

export default function Checkbox({
  label,
  checked,
  onClick,
}: {
  label: string;
  checked: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className="flex-1 flex items-center gap-2"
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
      <span className="text-[#71717A]">{label}</span>
    </div>
  );
}
