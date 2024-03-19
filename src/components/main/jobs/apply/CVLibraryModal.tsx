"use client";

import { useEffect, useState } from "react";

import Button from "@/components/common/Button";
import Modal, { ModalProps } from "@/components/common/Modal";
import { cn } from "@/utils/cn";

interface CVLibraryModalProps extends ModalProps {
  onSelect: () => void;
}

export default function CVLibraryModal({
  open,
  setOpen,
  onSelect,
}: CVLibraryModalProps) {
  const [picked, setPicked] = useState(-1);
  const [focused, setFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Modal open={open} setOpen={setOpen}>
      <div className="px-5 py-8 min-w-[600px] space-y-5">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg
              className="w-5 h-5 text-gray-600"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 20"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
              />
            </svg>
          </div>
          <input
            type="text"
            className={cn(
              focused ? "ring-primary-500" : "ring-gray-300",
              "pl-10 pr-10 py-3 w-full outline-none ring-[1px] rounded-md"
            )}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search by title"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="h-[350px] overflow-auto hideScrollbar">
          {Array.from({ length: 10 }, (_, index) => index + 1).map((_, key) => (
            <CVOption
              key={key}
              onClick={() => setPicked(key)}
              selected={picked == key}
            />
          ))}
        </div>
        <div className="flex-1 w-full flex justify-end items-center gap-2 md:gap-6">
          <Button
            className="mt-3 py-3 px-7 md:px-14 border-primary-700 text-primary-700 text-md font-semibold h-[50px]"
            onClick={() => {
              setOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button
            className={cn(
              "mt-3 font-semibold text-md py-3 px-7 md:px-14 text-nowrap h-[50px]",
              picked >= 0
                ? "bg-primary-700 text-white hover:bg-primary-500"
                : "bg-gray-100 text-gray-400 outline-none cursor-auto"
            )}
            disabled={picked == -1}
            onClick={onSelect}
          >
            Select
          </Button>
        </div>
      </div>
    </Modal>
  );
}

function CVOption({
  onClick,
  selected,
}: {
  onClick: () => void;
  selected: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-5 border-[1px] border-white hover:border-primary-500 py-4 px-3 rounded-md cursor-pointer",
        selected && "bg-primary-100/50"
      )}
      onClick={onClick}
    >
      <div>
        <svg
          width="40"
          height="41"
          viewBox="0 0 40 41"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M19.6397 40.5005C15.9414 40.5017 12.3259 39.3951 9.25041 37.3207C6.17491 35.2463 3.77765 32.2972 2.36183 28.8465C0.946011 25.3958 0.575253 21.5986 1.29645 17.935C2.01765 14.2715 3.79839 10.9063 6.41346 8.2651C9.02852 5.62389 12.3604 3.82532 15.9877 3.09692C19.6149 2.36851 23.3746 2.74297 26.7911 4.17295C30.2076 5.60293 33.1275 8.02418 35.1814 11.1304C37.2353 14.2367 38.3309 17.8884 38.3297 21.6236C38.3232 26.6281 36.352 31.4257 32.8484 34.9644C29.3447 38.503 24.5946 40.4939 19.6397 40.5005ZM19.6397 3.35826C16.0627 3.35704 12.5656 4.42724 9.59082 6.43352C6.61603 8.4398 4.29716 11.292 2.92744 14.6295C1.55773 17.9669 1.19872 21.6397 1.89583 25.1832C2.59293 28.7267 4.31483 31.9819 6.84375 34.537C9.37267 37.092 12.595 38.8323 16.1032 39.5375C19.6114 40.2428 23.2479 39.8815 26.5528 38.4992C29.8577 37.1169 32.6825 34.7758 34.6699 31.7719C36.6573 28.7681 37.7181 25.2364 37.7181 21.6236C37.7116 16.7824 35.8051 12.1413 32.4163 8.71745C29.0275 5.29363 24.433 3.36643 19.6397 3.35826Z"
            fill="#263238"
          />
          <path
            d="M19.552 31.181H19.4664C19.1033 31.1682 18.7496 31.0616 18.4391 30.8712C18.1285 30.6809 17.8716 30.4132 17.6928 30.0938L10.5862 17.5422C10.4468 17.2956 10.3569 17.0237 10.3216 16.742C10.2863 16.4603 10.3063 16.1744 10.3804 15.9005C10.4545 15.6266 10.5813 15.3702 10.7536 15.1458C10.9258 14.9214 11.1401 14.7334 11.3843 14.5927C11.6284 14.452 11.8977 14.3612 12.1766 14.3255C12.4555 14.2899 12.7386 14.31 13.0097 14.3849C13.2809 14.4597 13.5348 14.5878 13.757 14.7618C13.9792 14.9357 14.1653 15.1522 14.3046 15.3988L19.7049 24.9361L35.2452 1.80942C35.5639 1.33433 36.0565 1.00658 36.6144 0.898272C37.1724 0.789961 37.7502 0.909961 38.2205 1.23187C38.6909 1.55379 39.0154 2.05125 39.1227 2.61481C39.2299 3.17838 39.1111 3.76189 38.7924 4.23698L21.3195 30.2359C21.1233 30.5269 20.8597 30.765 20.5517 30.9297C20.2437 31.0944 19.9005 31.1807 19.552 31.181Z"
            fill="#86EFAC"
          />
          <path
            d="M19.5478 31.4878H19.45C19.0356 31.4725 18.6319 31.3512 18.2767 31.1351C17.9215 30.919 17.6266 30.6152 17.4195 30.2524L10.3191 17.6946C9.99465 17.1253 9.90744 16.4492 10.0766 15.8149C10.2458 15.1807 10.6575 14.6403 11.2211 14.3127C11.7848 13.985 12.4542 13.897 13.0822 14.0678C13.7101 14.2387 14.2452 14.6545 14.5696 15.2238L19.7252 24.3348L34.9781 1.61588C35.156 1.34185 35.3861 1.10629 35.655 0.922939C35.924 0.739585 36.2263 0.612094 36.5445 0.547887C36.8626 0.483681 37.1903 0.484043 37.5083 0.548951C37.8264 0.61386 38.1284 0.742018 38.397 0.925965C38.6655 1.10991 38.8951 1.34597 39.0724 1.6204C39.2498 1.89483 39.3713 2.20215 39.4299 2.52447C39.4885 2.84678 39.483 3.17765 39.4138 3.49781C39.3446 3.81798 39.213 4.12104 39.0268 4.38935L21.5722 30.4006C21.3484 30.7351 21.0468 31.009 20.6939 31.1986C20.341 31.3881 19.9475 31.4874 19.5478 31.4878ZM12.4412 14.6123C12.1231 14.6114 11.8105 14.6967 11.5361 14.8593C11.1137 15.1028 10.8044 15.5056 10.6759 15.9794C10.5475 16.4531 10.6105 16.9589 10.8511 17.3857L17.9516 29.9374C18.1061 30.2106 18.327 30.4397 18.5935 30.6029C18.8599 30.766 19.1631 30.858 19.4745 30.8701H19.5478C19.8468 30.8702 20.1413 30.7966 20.4056 30.6555C20.6699 30.5145 20.8962 30.3104 21.0646 30.0609L38.5191 4.05579C38.7915 3.65003 38.8936 3.15181 38.803 2.6702C38.7125 2.18859 38.4367 1.76284 38.036 1.48617C37.8365 1.34929 37.6122 1.25349 37.376 1.20425C37.1398 1.155 36.8963 1.15328 36.6594 1.19917C36.4225 1.24507 36.1969 1.33769 35.9955 1.47173C35.7941 1.60576 35.6209 1.7786 35.4857 1.98033L19.9515 25.107C19.925 25.1525 19.8862 25.1895 19.8396 25.2136C19.793 25.2376 19.7406 25.2478 19.6885 25.2429C19.6362 25.2415 19.5851 25.2265 19.5401 25.1995C19.4951 25.1725 19.4578 25.1342 19.4316 25.0884L14.0375 15.5759C13.8805 15.2862 13.6498 15.0441 13.3692 14.8747C13.0885 14.7053 12.7682 14.6147 12.4412 14.6123Z"
            fill="#263238"
          />
        </svg>
      </div>
      <div>
        <div className="font-medium ">DevOps Engineer</div>
        <div className="text-gray-500 text-sm">Last edit 07/12/2023</div>
      </div>
    </div>
  );
}
