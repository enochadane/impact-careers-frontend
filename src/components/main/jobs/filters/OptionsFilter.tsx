import Checkbox from "./Checkbox";
import Filter from "./Filter";

export default function OptionsFilter({
  title,
  options,
  selectedOptions,
  onToggle,
}: {
  title: string;
  options: string[];
  selectedOptions: string[];
  onToggle: (x: string) => void;
}) {
  return (
    <Filter title={title} selected={selectedOptions.length}>
      <div className="space-y-3 text-base font-normal">
        {options.map((option, index) => (
          <Checkbox
            key={index}
            label={option}
            checked={selectedOptions.includes(option)}
            onClick={() => onToggle(option)}
          />
        ))}
      </div>
    </Filter>
  );
}
