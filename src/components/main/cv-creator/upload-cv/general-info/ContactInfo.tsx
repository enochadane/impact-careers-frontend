"use client";

import { Fragment, useState } from "react";
import { Popover, Transition } from "@headlessui/react";
import { Country, ICountry } from "country-state-city";

import Input from "@/components/common/Input";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCVDetail } from "@/store/main/cv-creator/cv-creator-slice";
import { cn } from "@/utils/cn";
import { allCountries } from "@/utils/country";
import DropdownSvgIcon from "@public/images/main/profile/dropdown.svg";

export default function ContactInfo() {
  const dispatch = useAppDispatch();

  const cvDetail = useAppSelector((state) => state.cvCreator.cvDetail);

  const [country, setCountry] = useState("US");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [linkedinUrl, setLinkedinUrl] = useState("");

  return (
    <div className="space-y-3">
      <div className="font-medium text-lg">Contact Info</div>
      <div className="space-y-2">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:gap-5">
          <div className="flex-1 space-y-2">
            <div>Phone number</div>
            <div className="flex gap-2 items-center">
              <ChooseCountry
                country={Country.getCountryByCode(country)!}
                setCountry={setCountry}
              />
              <Input
                placeholder="Enter your phone number"
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 space-y-2">
            <div>Email</div>
            <div>
              <Input
                placeholder="Enter your email"
                value={cvDetail.generalInfo.email}
                type="email"
                onChange={(event) =>
                  dispatch(
                    setCVDetail({
                      ...cvDetail,
                      generalInfo: {
                        ...cvDetail.generalInfo,
                        email: event.target.value,
                      },
                    }),
                  )
                }
              />
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-2">
          <div>LinkedIn URL</div>
          <Input
            placeholder="Enter your LinkedIn profile url"
            value={linkedinUrl}
            type="email"
            onChange={(event) => setLinkedinUrl(event.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

function ChooseCountry({
  country,
  setCountry,
}: {
  country: ICountry;
  setCountry: (country: string) => void;
}) {
  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button className="outline-none">
            <div className="flex gap-3 items-center border-[1px] h-[48px] px-2 rounded-md text-gray-500">
              <div>{country.flag}</div>
              <div
                className={cn(
                  "transition-all ease-in-out duration-500",
                  open ? "rotate-180" : "rotate-0",
                )}
              >
                <DropdownSvgIcon />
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
            <Popover.Panel className="absolute mt-3 left-0 bg-white py-4 rounded-md shadow-lg h-[200px] overflow-y-auto">
              <ul className="space-y-2 text-nowrap text-gray-500">
                {allCountries.map((country, index) => (
                  <li
                    key={index}
                    className="flex gap-2 border-b-[1px] pb-2 w-full cursor-pointer"
                    onClick={() => setCountry(country.isoCode)}
                  >
                    <div>{country.flag}</div>{" "}
                    <div>
                      {"+" + country.phonecode.split("and")[0].replace("+", "")}
                    </div>
                  </li>
                ))}
              </ul>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}
