"use client";

import {
  City,
  Country,
  ICity,
  ICountry,
  IState,
  State,
} from "country-state-city";
import { Fragment, useEffect, useState } from "react";

import Input from "@/components/common/Input";
import { cn } from "@/utils/cn";
import { allCountries } from "@/utils/country";
import { Popover, Transition } from "@headlessui/react";

export default function ContactInfo() {
  const [country, setCountry] = useState("US");
  const [phoneNumber, setPhoneNumber] = useState("+1 123 456 789");
  const [email, setEmail] = useState("dryeab@gmail.com");
  const [linkedinUrl, setLinkedinUrl] = useState(
    "https://linkedin.com/in/myurl"
  );

  return (
    <div className="space-y-3">
      <div className="font-medium text-lg">Contact Info</div>
      <div className="space-y-2">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 md:gap-5">
          <div className="flex-1 space-y-2">
            <div>Phone number</div>
            <div className="flex gap-2 items-center">
              <ChooseCountry country={Country.getCountryByCode(country)!} />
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
                value={email}
                type="email"
                onChange={(event) => setEmail(event.target.value)}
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

function ChooseCountry({ country }: { country: ICountry }) {
  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button>{country.flag}</Popover.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-200"
            enterFrom="opacity-0 translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-1"
          >
            <Popover.Panel className="absolute mt-3 left-1/2 -translate-x-1/2 bg-white px-6 py-4 rounded-md shadow-lg h-[200px] overflow-y-auto">
              <div>
                {allCountries.map((country, index) => (
                  <div key={index}>
                    {country.flag} {country.phonecode}
                  </div>
                ))}
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}
