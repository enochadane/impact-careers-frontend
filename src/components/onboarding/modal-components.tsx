import { PulseLoader } from "react-spinners";

import Input from "@/components/common/Input";
import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import monthsOfYear from "@/constants/months-of-year";
import { IMonthYear } from "@/types/onboarding";
import { cn } from "@/utils/cn";
import generateYearList from "@/utils/generate-year-list";

import Button from "../common/Button";

export function ChooseDate({
  title,
  date,
  onChange,
  monthOptions = monthsOfYear,
  yearOptions = generateYearList(1995).map((year) => year.toString()),
}: {
  title: string;
  date: IMonthYear;
  onChange: (newDate: IMonthYear) => void;
  monthOptions?: string[];
  yearOptions?: string[];
}) {
  return (
    <div className="flex-1 space-y-2">
      <div>{title}</div>
      <div className="flex gap-2">
        <SearchWithDropdown
          options={monthOptions}
          selectedValue={date.month}
          placeholder="Select month"
          onChoose={(month) => onChange({ ...date, month })}
        />
        <SearchWithDropdown
          options={yearOptions}
          selectedValue={date.year}
          placeholder="Select year"
          onChoose={(year) => onChange({ ...date, year })}
        />
      </div>
    </div>
  );
}

export function ChooseOption({
  title,
  selectedValue,
  placeholder,
  options,
  onChoose,
}: {
  title: string;
  selectedValue: string;
  placeholder: string;
  options: string[];
  onChoose: (value: string) => void;
}) {
  return (
    <div className="space-y-2 flex-1">
      <div>{title}</div>
      <div>
        <SearchWithDropdown
          options={options}
          selectedValue={selectedValue}
          placeholder={placeholder}
          onChoose={onChoose}
        />
      </div>
    </div>
  );
}

export function TextField({
  title,
  placeholder,
  inputValue,
  onChange,
}: {
  title: string;
  placeholder: string;
  inputValue: string;
  onChange: (newText: string) => void;
}) {
  return (
    <div className="space-y-2 flex-1">
      <div>{title}</div>
      <div>
        <Input
          placeholder={placeholder}
          value={inputValue}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
}

export function Description({
  title,
  placeholder,
  inputValue,
  onChange,
}: {
  title: string;
  placeholder: string;
  inputValue: string;
  onChange: (newText: string) => void;
}) {
  return (
    <div className="space-y-2">
      <div>{title}</div>
      <div className="flex flex-col gap-1 w-full">
        <textarea
          rows={7}
          className="border-2 border-gray-200 outline-none p-3 rounded-md w-full"
          value={inputValue}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        ></textarea>
        <div className="self-end text-gray-500">{inputValue.length}/1000</div>
      </div>
    </div>
  );
}

export function FooterButtons({
  isEditing,
  onDelete,
  onCancel,
  onSave,
  deleteButtonText = "Delete",
  formIsCompleted,
  isLoading,
}: {
  isEditing: boolean;
  onDelete: () => void;
  onCancel: () => void;
  onSave: () => void;
  deleteButtonText: string;
  formIsCompleted: boolean;
  isLoading: boolean;
}) {
  return (
    <div className="flex-none flex justify-between items-center p-4">
      <div className="flex-1">
        {isEditing && (
          <Button
            className={
              "mt-3 ml-4 font-semibold text-md hidden md:block outline-none text-primary-900"
            }
            onClick={onDelete}
          >
            {deleteButtonText}
          </Button>
        )}
      </div>

      <div className="flex-1 w-full  flex justify-between items-center gap-2 md:gap-6">
        <Button
          className="flex-1 mt-3 py-3 px-7 md:px-14 border-primary-700 text-primary-700 text-md font-semibold h-[50px]"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          className={cn(
            "flex-1 mt-3 font-semibold text-md py-3 px-7 md:px-14 text-nowrap h-[50px]",
            formIsCompleted
              ? "bg-primary-700 text-white hover:bg-primary-500"
              : "bg-gray-100 text-gray-400 outline-none cursor-auto",
          )}
          disabled={!formIsCompleted}
          onClick={onSave}
        >
          {isLoading ? (
            <PulseLoader color="white" size={13} />
          ) : (
            <>Save {isEditing && "Edits"}</>
          )}
        </Button>
      </div>
    </div>
  );
}
