import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex gap-4 items-center justify-start w-fit h-[48px]"
    >
      <Image
        src="/images/logo.svg"
        alt="Impact Careers logo"
        width={40}
        height={40}
      ></Image>
      <div className="text-[18px] font-medium text-nowrap hidden md:block">
        Impact Careers
      </div>
    </Link>
  );
}
