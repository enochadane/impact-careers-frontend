"use client";

import Image from "next/image";

import Logo from "@/components/common/Logo";
import DropdownIcon from "@public/images/main/dropdown.svg";
import Profile from "./Profile";
import NavPage from "./NavPage";
import Notification from "./Notification";

export default function Navigation() {
  return (
    <div className="flex justify-between items-center h-[72px] pt-1 z-50 px-10 shadow-sm">
      <Logo />
      <div className="flex gap-4">
        <NavPage text="Jobs" url="/jobs" active={true} />
        <NavPage text="CV Creator" url="/cv" />
        <NavPage text="About" url="/about" />
        <NavPage text="Contact" url="/contact" />
      </div>
      <div className="flex items-center gap-8">
        <Notification />
        <Profile />
      </div>
    </div>
  );
}
