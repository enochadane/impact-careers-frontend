"use client";

import Image from "next/image";

import Logo from "@/components/common/Logo";
import DropdownIcon from "@public/images/main/dropdown.svg";
import NewNotificationIcon from "@public/images/main/notification-on.svg";

import NavPage from "./NavPage";

export default function Navigation() {
  return (
    <div className="flex justify-between items-center h-[72px] pt-1 z-50 px-10">
      <Logo />
      <div className="flex gap-4">
        <NavPage text="Jobs" url="/jobs" active={true} />
        <NavPage text="CV Creator" url="/cv" />
        <NavPage text="About" url="/about" />
        <NavPage text="Contact" url="/contact" />
      </div>
      <div className="flex items-center gap-8">
        <NewNotificationIcon />
        <div
          className="flex gap-4  items-center hover:cursor-pointer"
          onClick={() => {}}
        >
          <div className="flex flex-col items-end">
            <div className="text-base font-semibold">John Smith</div>
            <div className="text-sm font-normal text-gray-500">Employee</div>
          </div>
          <div>
            <Image
              src="/images/main/profile.png"
              alt="profile"
              width={50}
              height={50}
              className="rounded-full"
            ></Image>
          </div>
          <div>
            <DropdownIcon />
          </div>
        </div>
      </div>
    </div>
  );
}
