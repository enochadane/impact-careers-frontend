"use client";

import Slider from "rc-slider";
import { Fragment } from "react";

import Button from "@/components/common/Button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateFilters as updateFiltersState } from "@/store/main/jobs/filters/filters-slice";
import IFilters, { emptyFilters } from "@/types/main/jobs/filters";
import { cn } from "@/utils/cn";
import toggleValueInArray from "@/utils/toggleValueInArray";
import { Popover, Transition } from "@headlessui/react";
import ClearAllIcon from "@public/images/main/jobs/filters/clear-all.svg";
import FilterAppliedIcon from "@public/images/main/jobs/filters/filter-applied.svg";
import FilterIcon from "@public/images/main/jobs/filters/filter.svg";

import Chip from "./Chip";
import Filter from "./Filter";
import OptionsFilter from "./OptionsFilter";

type StringFunctionPair = [string, () => void];

export default function Filters() {
  const filters = useAppSelector((state) => state.jobsfilters);
  const dispatch = useAppDispatch();

  const allSelectedOptions = (() => {
    let newAllSelectedOptions = [] as StringFunctionPair[];
    const filterKeys: (keyof IFilters)[] = [
      "locationType",
      "employmentType",
      "careerLevel",
      "education",
      "jobCategory",
    ];
    for (let key of filterKeys) {
      const selectedOptions = filters[key] as string[];
      const newSelectedOptions = selectedOptions.map(
        (option) =>
          [
            option,
            () => {
              dispatch(
                updateFiltersState({
                  ...filters,
                  [key]: toggleValueInArray(selectedOptions, option),
                })
              );
            },
          ] as StringFunctionPair
      );
      newAllSelectedOptions = [...newAllSelectedOptions, ...newSelectedOptions];
    }

    return newAllSelectedOptions;
  })();

  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button className="outline-none ring-0 border-0">
            <div className="w-fit h-fit relative">
              <FilterIcon />
              <div
                className={cn(
                  "absolute -top-1 -right-1",
                  allSelectedOptions.length > 0 ? "visible" : "invisible"
                )}
              >
                <FilterAppliedIcon />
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
            <Popover.Panel className="absolute mt-3 left-1/2 z-10  max-w-sm -translate-x-1/2 transform px-4 sm:px-0 lg:max-w-3xl bg-white min-w-[350px]">
              <div className="overflow-hidden rounded-lg shadow-lg ring-1 ring-black/5 px-4 py-8">
                <div className="space-y-5">
                  <div className="flex justify-between items-center">
                    <div className="font-semibold text-lg">Filters</div>
                    <button
                      className={cn(
                        "flex items-center gap-3 font-medium",
                        allSelectedOptions.length > 0
                          ? "text-primary-700"
                          : "text-gray-400"
                      )}
                      onClick={() => dispatch(updateFiltersState(emptyFilters))}
                    >
                      <div>Clear all</div> <ClearAllIcon />
                    </button>
                  </div>

                  {allSelectedOptions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {allSelectedOptions.map((option, index) => (
                        <Chip
                          text={option[0]}
                          onDelete={option[1]}
                          key={index}
                        />
                      ))}
                    </div>
                  )}

                  <div className="flex flex-col gap-3">
                    <OptionsFilter
                      options={["On-site", "Remote", "Hybrid", "Relocation"]}
                      selectedOptions={filters.locationType}
                      title="Location type"
                      onToggle={(value: string) =>
                        dispatch(
                          updateFiltersState({
                            ...filters,
                            locationType: toggleValueInArray(
                              filters.locationType,
                              value
                            ),
                          })
                        )
                      }
                    />
                    <OptionsFilter
                      options={[
                        "Full-time",
                        "Part-time",
                        "Hourly Job",
                        "Flexible schedule",
                        "Contract",
                        "Internship",
                      ]}
                      selectedOptions={filters.employmentType}
                      title="Employment type"
                      onToggle={(value: string) =>
                        dispatch(
                          updateFiltersState({
                            ...filters,
                            employmentType: toggleValueInArray(
                              filters.employmentType,
                              value
                            ),
                          })
                        )
                      }
                    />
                    <OptionsFilter
                      options={[
                        "Entry-level",
                        "Experienced",
                        "Manager",
                        "Senior-level manager",
                      ]}
                      selectedOptions={filters.careerLevel}
                      title="Career level"
                      onToggle={(value: string) =>
                        dispatch(
                          updateFiltersState({
                            ...filters,
                            careerLevel: toggleValueInArray(
                              filters.careerLevel,
                              value
                            ),
                          })
                        )
                      }
                    />
                    <OptionsFilter
                      options={[
                        "No education specified",
                        "Assosiate's degree or some college",
                        "Bachelor's / Undergraduate degree",
                        "Master's degree",
                        "Doctorate degree",
                      ]}
                      selectedOptions={filters.education}
                      title="Education"
                      onToggle={(value: string) =>
                        dispatch(
                          updateFiltersState({
                            ...filters,
                            education: toggleValueInArray(
                              filters.education,
                              value
                            ),
                          })
                        )
                      }
                    />
                    <Filter title="Salary range">
                      <div className="space-y-3 mt-3">
                        <Slider
                          className="text-primary-100"
                          range
                          allowCross={false}
                          min={0}
                          max={5000}
                          value={[
                            filters.salarayRange.min,
                            filters.salarayRange.max,
                          ]}
                          onChange={(values) => {
                            const range = values as number[];
                            dispatch(
                              updateFiltersState({
                                ...filters,
                                salarayRange: { min: range[0], max: range[1] },
                              })
                            );
                          }}
                        />
                        <div className="flex justify-between text-gray-400">
                          <div>${filters.salarayRange.min}</div>
                          <div>${filters.salarayRange.max}</div>
                        </div>
                      </div>
                    </Filter>
                    <OptionsFilter
                      options={[
                        "Accounting & Finance",
                        "Auditing",
                        "Banking",
                        "Operations",
                        "Project Management",
                        "HR & Recruiting",
                        "Medical & Health",
                        "Dental",
                      ]}
                      selectedOptions={filters.jobCategory}
                      title="Job Category"
                      onToggle={(value: string) =>
                        dispatch(
                          updateFiltersState({
                            ...filters,
                            jobCategory: toggleValueInArray(
                              filters.jobCategory,
                              value
                            ),
                          })
                        )
                      }
                    />
                  </div>

                  <div>
                    <Button
                      className={cn(
                        "w-full font-semibold h-[40px] outline-none",
                        allSelectedOptions.length > 0
                          ? "bg-primary-700 text-white hover:bg-primary-500"
                          : "bg-gray-100 text-gray-400"
                      )}
                      disabled={allSelectedOptions.length > 0}
                      onClick={() => {}}
                    >
                      Show Results{" "}
                      {allSelectedOptions.length
                        ? `(${allSelectedOptions.length})`
                        : ""}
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
