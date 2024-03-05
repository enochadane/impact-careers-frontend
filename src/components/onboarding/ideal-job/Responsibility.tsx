import Input from "@/components/common/Input";

import Checkbox from "./Checkbox";

const options = [
  [
    "Designing and creating visual assets",
    "Managing social media accounts",
    "Conducting market research",
    "Writing and editing content",
  ],
  [
    "Interacting with clients/customers",
    "Analyzing data and generating reports",
    "Leading teams or projects",
    "Developing and implementing marketing campaigns",
  ],
];

export default function Responsibility({
  responsibilities,
  onChange,
}: {
  responsibilities: string[];
  onChange: (x: string[]) => void;
}) {
  return (
    <div>
      <div className="my-4">
        <div className="">
          Desired Responsibilities: (select all that apply)
        </div>
        <div className="w-[50%] flex flex-col md:flex-row items-center justify-between mt-3">
          {options.map((values, index) => (
            <div key={index} className="flex flex-col justify-between gap-4">
              {values.map((value, index) => (
                <Checkbox
                  key={index}
                  label={value}
                  checked={
                    responsibilities.find((resp) => resp == value) != undefined
                  }
                  onClick={() => {
                    if (responsibilities.find((resp) => resp == value)) {
                      onChange(
                        responsibilities.filter((resp) => resp != value)
                      );
                    } else {
                      onChange([...responsibilities, value]);
                    }
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="my-2">
        <div className="mb-2">Other: </div>
        <div>
          <Input
            placeholder="Enter responsibilities"
            value={""}
            onChange={() => {}}
          />
        </div>
      </div>
    </div>
  );
}
