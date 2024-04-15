import Input from "@/components/common/Input";
import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import monthsOfYear from "@/constants/months-of-year";
import { IMonthYear } from "@/types/onboarding";
import generateYearList from "@/utils/generate-year-list";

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
