"use client";

import { Fragment } from "react";

import { Popover, Transition } from "@headlessui/react";
import NewNotificationIcon from "@public/images/main/notification-on.svg";

export default function Notification() {
  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button className="outline-none ring-0 border-0">
            <NewNotificationIcon />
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
            <Popover.Panel className="absolute mt-3 left-1/2 z-50  max-w-sm -translate-x-1/2 transform px-4 sm:px-0 lg:max-w-3xl bg-white">
              <div className="overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5 p-4">
                <div>Content</div>
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}
