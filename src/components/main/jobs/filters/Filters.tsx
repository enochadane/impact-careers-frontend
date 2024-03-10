"use client";

import Slider from "rc-slider";
import { Fragment } from "react";

import Button from "@/components/common/Button";
import { cn } from "@/utils/cn";
import { Popover, Transition } from "@headlessui/react";
import FilterIcon from "@public/images/main/jobs/filter-off.svg";
import ClearAllIcon from "@public/images/main/jobs/filters/clear-all.svg";

import Checkbox from "./Checkbox";
import Filter from "./Filter";

export default function Filters() {
  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button className="outline-none ring-0 border-0">
            <FilterIcon />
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
            <Popover.Panel className="absolute mt-3 left-1/2 z-10  max-w-sm -translate-x-1/2 transform px-4 sm:px-0 lg:max-w-3xl bg-white min-w-[300px]">
              <div className="overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5 px-4 py-8">
                <div className="space-y-10">
                  <div className="flex justify-between">
                    <div className="font-semibold text-lg">Filters</div>
                    <button className="flex items-center gap-3 font-medium">
                      <div>Clear all</div> <ClearAllIcon />
                    </button>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Filter title="Location type">
                      <div className="space-y-3 text-base font-normal">
                        <Checkbox
                          label="On-site"
                          checked={true}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Remote"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Hybrid"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Relocation"
                          checked={false}
                          onClick={() => {}}
                        />
                      </div>
                    </Filter>

                    <Filter title="Employment type">
                      <div className="space-y-3 text-base font-normal">
                        <Checkbox
                          label="Full-time"
                          checked={true}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Part-time"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Hourly Job"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Flexible schedule"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Contract"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Internship"
                          checked={false}
                          onClick={() => {}}
                        />
                      </div>
                    </Filter>

                    <Filter title="Career level" selected={2}>
                      <div className="space-y-3 text-base font-normal">
                        <Checkbox
                          label="Entry-level"
                          checked={true}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Experienced"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Manager"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Senior-level manager"
                          checked={false}
                          onClick={() => {}}
                        />
                      </div>
                    </Filter>

                    <Filter title="Education">
                      <div className="space-y-3 text-base font-normal">
                        <Checkbox
                          label="No education specified"
                          checked={true}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Assosiate's degree or some college"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Bachelor's / Undergraduate degree"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Master's degree"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Doctorate degree"
                          checked={false}
                          onClick={() => {}}
                        />
                      </div>
                    </Filter>

                    <Filter title="Salary range">
                      <div className="space-y-3">
                        <Slider
                          range
                          allowCross={false}
                          min={50}
                          max={5000}
                          value={[0, 5000]} // Use an array for range sliders
                          onChange={() => {}}
                          trackStyle={{ color: "green" }}
                        />
                        <div className="flex justify-between text-gray-400">
                          <div>1000$</div>
                          <div>3000$</div>
                        </div>
                      </div>
                    </Filter>

                    <Filter title="Job Category">
                      <div className="space-y-3 text-base font-normal">
                        <Checkbox
                          label="Accounting & FInance"
                          checked={true}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Auditing"
                          checked={true}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Banking"
                          checked={true}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Operations"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Project Management"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="HR & Recruiting"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Medical & Health"
                          checked={false}
                          onClick={() => {}}
                        />
                        <Checkbox
                          label="Dental"
                          checked={false}
                          onClick={() => {}}
                        />
                      </div>
                    </Filter>
                  </div>

                  <div>
                    <Button
                      className={cn(
                        "w-full font-semibold text-md h-[48px] min-w-[170px] outline-none ",
                        true
                          ? "bg-primary-700 text-white hover:bg-primary-500"
                          : "bg-gray-100 text-gray-400"
                      )}
                      disabled={true}
                      onClick={() => {}}
                    >
                      Show Results (15)
                    </Button>
                  </div>
                </div>
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}
