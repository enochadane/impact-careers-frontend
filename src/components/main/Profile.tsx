"use client";

import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";

import { Popover, Transition } from "@headlessui/react";
import { useGetUserInfoQuery } from "@/store/auth/user-api";
import { cn } from "@/utils/cn";
import DropdownIcon from "@public/images/main/profile/dropdown.svg";
import LogoutIcon from "@public/images/main/profile/logout.svg";
import MyJobsIcon from "@public/images/main/profile/my-jobs.svg";
import ProfileInfoIcon from "@public/images/main/profile/profile-info.svg";
import SettingsIcon from "@public/images/main/profile/settings.svg";

export default function Profile() {
  const { data: userData } = useGetUserInfoQuery();

  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button
            className={cn(
              "outline-none ring-0 border-0",
              open && "text-green-500",
            )}
          >
            <div className="flex gap-4 items-center">
              <div className="flex-col items-end hidden md:flex">
                <div className="text-base font-semibold">
                  {userData && userData.user.firstName}
                </div>
                <div
                  className={cn(
                    "text-sm font-normal text-gray-500",
                    open && "text-black",
                  )}
                >
                  Employee
                </div>
              </div>
              <div>
                <Image
                  src="/images/main/profile/profile.jpg"
                  alt="profile"
                  width={50}
                  height={50}
                  className={cn(
                    "rounded-full border-2 border-white",
                    open && " border-green-500",
                  )}
                ></Image>
              </div>
              <div>
                <DropdownIcon />
              </div>
            </div>
          </Popover.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <Popover.Panel className="absolute mt-3 z-10 right-0 sm:px-0 lg:max-w-3xl bg-white">
              <div className="px-6 py-4 overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5 p-4 min-w-[250px] flex flex-col gap-5 bg-white text-sm font-normal text-gray-500 text-nowrap">
                <Option
                  // url="/profile"
                  url=""
                  icon={<ProfileInfoIcon />}
                  text="Profile Info"
                />
                <Option
                  // url="/my-jobs"
                  url=""
                  icon={<MyJobsIcon />}
                  text="My Jobs"
                />
                <Option
                  // url="/settings"
                  url=""
                  icon={<SettingsIcon />}
                  text="Settings"
                />
                <Option url="/logout" icon={<LogoutIcon />} text="Log Out" />
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}

function Option({
  url,
  icon,
  text,
}: {
  url: string;
  icon: JSX.Element;
  text: string;
}) {
  return (
    <Link href={url}>
      <div className="flex gap-6 hover:text-primary-700">
        {icon}
        <div>{text}</div>
      </div>
    </Link>
  );
}
