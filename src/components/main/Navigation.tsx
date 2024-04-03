"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import Logo from "@/components/main/Logo";
import { useAppSelector } from "@/store/hooks";
import { cn } from "@/utils/cn";
import HumbergerMenuCloseSvgIcon from "@public/images/main/humberger-close.svg";
import HumbergerMenuSvgIcon from "@public/images/main/humberger.svg";

import NavPage from "./NavPage";
import Notification from "./Notification";
import Profile from "./Profile";

export default function Navigation() {
  const [displayHumbergerMenu, setDisplayHumbergerMenu] = useState(false);

  const pathName = usePathname();

  return (
    <>
      <div className="flex justify-between items-center h-[72px] pt-1 z-50 px-4 md:px-8 lg:px-10 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="lg:hidden mt-2 cursor-pointer">
            {!displayHumbergerMenu ? (
              <div onClick={() => setDisplayHumbergerMenu(true)}>
                <HumbergerMenuSvgIcon />
              </div>
            ) : (
              <div
                className="rotate-45"
                onClick={() => setDisplayHumbergerMenu(false)}
              >
                <HumbergerMenuCloseSvgIcon />
              </div>
            )}
          </div>

          <Logo />
        </div>

        <div className="gap-4 hidden lg:flex">
          <NavPage text="Jobs" url="/jobs" active={pathName.includes("jobs")} />
          <NavPage
            text="CV Creator"
            url="/cv-creator"
            active={pathName.includes("cv-creator")}
          />
          <NavPage
            text="About"
            url="/about"
            active={pathName.includes("about")}
          />
          <NavPage
            text="Contact"
            url="/contact"
            active={pathName.includes("contact")}
          />
        </div>
        <div className="flex items-center gap-5 md:gap-8">
          <Notification />
          <Profile />
        </div>
      </div>

      {/* Humber menu sidebar */}
      <div
        className={cn(
          "absolute z-50  h-screen pt-8 bg-slate-100 transition-all duration-500 ease-in-out overflow-hidden",
          displayHumbergerMenu ? "w-screen" : "w-0"
        )}
      >
        <div className="flex flex-col gap-4 items-center justify-center h-[80%] text-xl">
          <SidebarOptions
            url="/jobs"
            text="Jobs"
            setDisplayHumbergerMenu={setDisplayHumbergerMenu}
          />
          <SidebarOptions
            url="/cv"
            text="CV Creator"
            setDisplayHumbergerMenu={setDisplayHumbergerMenu}
          />
          <SidebarOptions
            url="/about"
            text="About"
            setDisplayHumbergerMenu={setDisplayHumbergerMenu}
          />

          <SidebarOptions
            url="/contact"
            text="Contact"
            setDisplayHumbergerMenu={setDisplayHumbergerMenu}
          />
        </div>
      </div>
    </>
  );
}

function SidebarOptions({
  text,
  url,
  setDisplayHumbergerMenu,
}: {
  text: string;
  url: string;
  setDisplayHumbergerMenu: (arg0: boolean) => void;
}) {
  return (
    <Link
      href={url}
      className="border-[1px] border-primary-500 rounded-md w-52 text-center py-2"
      onClick={() => setDisplayHumbergerMenu(false)}
    >
      {text}
    </Link>
  );
}
