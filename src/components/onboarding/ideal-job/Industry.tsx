import Input from "@/components/common/Input";
import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import IIdealJob from "@/types/onboarding/ideal-job";

const industryOptions = [
  "Software Engineering",
  "Graphic Design",
  "Translation and Localization",
  "Marketing and Advertising",
  "Healthcare and Medicine",
  "Education and Training",
  "Financial Services",
  "Hospitality and Tourism",
  "Real Estate and Property Management",
  "Automotive Industry",
  "Fashion and Apparel",
  "Entertainment and Media",
  "Information Technology (IT) Consulting",
  "Environmental Services",
  "Legal Services",
  "Manufacturing and Production",
  "Renewable Energy",
  "Food and Beverage",
  "Retail and E-commerce",
  "Agriculture and Farming",
];

export default function Industry({
  idealJob,
  onChange,
}: {
  idealJob: IIdealJob;
  onChange: (x: string) => void;
}) {
  return (
    <div className="my-4">
      <div className="mb-2">Preferred Industry</div>
      <div>
        <SearchWithDropdown
          options={industryOptions}
          selectedValue={idealJob.preferredIndustry}
          placeholder="Select Industry"
          onChoose={(value) => onChange(value)}
        />
      </div>
    </div>
  );
}
