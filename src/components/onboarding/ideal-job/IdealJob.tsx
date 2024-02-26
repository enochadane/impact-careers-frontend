import Input from "@/components/common/Input";
import SearchWithDropdown from "@/components/common/SearchWithDropdown";
import Checkbox from "./Checkbox";
import Chips from "../Chips";

const skills: string[] = [];

export default function IdealJob() {
  return (
    <div>
      <div className="text-xl font-medium">Ideal Job</div>
      <div className="mt-6">
        <div className="text-lg font-medium">Main Job Info</div>
        <div className="my-4">
          <div className="mb-2">Job title</div>
          <div>
            <Input
              placeholder="Enter Job Title"
              value={""}
              onChange={() => {}}
            />
          </div>
        </div>
        <div className="my-4">
          <div className="mb-2">Preferred Industry</div>
          <div>
            <SearchWithDropdown
              options={[]}
              selectedValue={""}
              placeholder="Select Industry"
              onChoose={() => {}}
            />
          </div>
        </div>

        {/* Employment Type */}
        <div className="my-4">
          <div className="">Employment Type</div>
          <div className="w-[60%] flex items-center justify-between mt-3">
            <div className="flex flex-col justify-between gap-4">
              <Checkbox label="Full-time" checked={false} onClick={() => {}} />
              <Checkbox label="Part-time" checked={false} onClick={() => {}} />
            </div>
            <div className="flex flex-col justify-between gap-4">
              <Checkbox label="Hourly Job" checked={false} onClick={() => {}} />
              <Checkbox
                label="Flexible Schedule"
                checked={false}
                onClick={() => {}}
              />
            </div>
          </div>
        </div>

        {/* Location Type */}
        <div className="my-4">
          <div className="">Location Type</div>
          <div className="w-[60%] flex items-center justify-between mt-3">
            <div className="flex flex-col justify-between gap-4">
              <Checkbox label="On-site" checked={false} onClick={() => {}} />
              <Checkbox label="Remote" checked={false} onClick={() => {}} />
            </div>
            <div className="flex flex-col justify-between gap-4">
              <Checkbox label="Hybrid" checked={false} onClick={() => {}} />
              <Checkbox label="Relocation" checked={false} onClick={() => {}} />
            </div>
          </div>
        </div>

        {/* Preferred compensation */}
        <div className="my-4">
          <div className="">Preferred Compensation</div>
          <div className="w-[50%] mt-3 flex flex-col justify-between gap-4">
            <Checkbox label="Full-time" checked={false} onClick={() => {}} />
            <Checkbox label="Part-time" checked={false} onClick={() => {}} />
          </div>
        </div>

        {/* Preferred Location */}
        <div>
          <div className="mb-4">Preferred Location</div>
          <div className="flex justify-between items-center gap-5">
            <div className="flex-1">
              <div className="mb-2">Country</div>
              <SearchWithDropdown
                placeholder="Select country"
                selectedValue={""}
                onChoose={() => {}}
                options={[]}
              />
            </div>

            <div className="flex-1">
              <div className="mb-2">Region</div>
              <SearchWithDropdown
                placeholder="Select region"
                selectedValue={""}
                onChoose={() => {}}
                options={[]}
              />
            </div>

            <div className="flex-1">
              <div className="mb-2">City</div>
              <SearchWithDropdown
                placeholder="Select city"
                selectedValue={""}
                onChoose={() => {}}
                options={[]}
              />
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="my-4">
          <div className="">Skills</div>
          <div className="mt-2">
            <div className="mb-2">Skill</div>
            <div>
              <SearchWithDropdown
                placeholder="Enter Skill"
                selectedValue=""
                onChoose={() => {}}
                options={[
                  "Software Engineer",
                  "Frontend Developer",
                  "Backend Developer",
                  "Graphics Designer",
                  "Translator",
                  "Video Editor",
                ]}
                showIcon={false}
              />
            </div>
          </div>
          <div className="mt-4">
            <div
              className={`flex flex-wrap gap-2 ${
                skills.length > 0 &&
                "rounded-md w-full bg-[#fafafa] border-[1px] p-2"
              }`}
            >
              {skills.map((skill, index) => {
                return (
                  <Chips
                    key={index}
                    showDeleteIcon={skills.length > 0}
                    deleteChip={() => {}}
                  >
                    {skill}
                  </Chips>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desired Respons.. */}
        <div className="my-4">
          <div className="">
            Desired Responsibilities: (select all that apply)
          </div>
          <div className="w-[50%] flex items-center justify-between mt-3">
            <div className="flex flex-col justify-between gap-4">
              <Checkbox
                label="Designing and creating visual assets"
                checked={true}
                onClick={() => {}}
              />
              <Checkbox
                label="Managing social media accounts"
                checked={false}
                onClick={() => {}}
              />
              <Checkbox
                label="Conducting market research"
                checked={false}
                onClick={() => {}}
              />
              <Checkbox
                label="Writing and editing content"
                checked={false}
                onClick={() => {}}
              />
            </div>
            <div className="flex flex-col justify-between gap-4">
              <Checkbox
                label="Interacting with clients/customers"
                checked={false}
                onClick={() => {}}
              />
              <Checkbox
                label="Analyzing data and generating reports"
                checked={false}
                onClick={() => {}}
              />
              <Checkbox
                label="Leading teams or projects"
                checked={false}
                onClick={() => {}}
              />
              <Checkbox
                label="Developing and implementing marketing campaigns"
                checked={false}
                onClick={() => {}}
              />
            </div>
          </div>
        </div>

        {/*  */}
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

        {/*  */}
        <div className="">
          <div className="my-4">Additional comments or preferences</div>
          <div className="flex flex-col gap-1 w-full">
            <textarea
              rows={5}
              className="border-2 border-gray-200 outline-none p-3 rounded-md w-full"
              value={""}
              onChange={(event) => {}}
              placeholder="Add info about years of experience, industry, skills, achievements or previous job experiences"
            ></textarea>
            <div className="self-end text-gray-500">{0}/2000</div>
          </div>
        </div>
      </div>
    </div>
  );
}
